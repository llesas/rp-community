import { METADATA_KEY, selected_world_info, world_info } from '../../../world-info.js';
import {
    DEFAULT_CONCEPT, DEFAULT_TEMPLATE, LANGUAGES, REACTION_TEMPLATE, buildChatLog, buildPrompt, isDuplicate, makeSlots,
    OLD_CONCEPT_HEAD, clip, dayTask, findDateClue, keepPosts, parseDay, parsePosts, parseReaction, pickLore, replyTask, splitSpeaker,
} from './core.js';

const KEY = 'rp_community';
const MAX_POSTS = 150;      // 채팅마다 보관하는 글 수
const MAX_HISTORY = 200;    // 중복 검사용 기록 수 (글을 지워도 남는다)
const PROMPT_HISTORY = 25;  // 그중 프롬프트에 넣는 수
// 요청 한 번에 보내는 글자 수 한도. 비용을 정하는 값이다.
const LIMITS = { chat: 5000, message: 1200, character: 1200, persona: 1000, scenario: 400, lore: 2500 };

const DEFAULTS = {
    board: 'DK Spotted', subtitle: 'DK University', emojis: '🐱🐶🦊🐰🐻🐼🐸🦉🐥🦝🐺🦌', nicknames: false, reactions: true, concept: DEFAULT_CONCEPT, language: 'en', lorebookMode: 'auto', lorebooks: [], saveThinking: true, count: 7, userCount: 2, rpCount: 3, comments: 3,
    messages: 8, maxTokens: 8000, profile: '', template: '',
};

const ctx = () => SillyTavern.getContext();
let busy = false;
const waiting = new Map(); // 글 ID → 기다리는 반응 요청 수
let feedEl = null;

function settings() {
    const all = ctx().extensionSettings;
    const saved = { ...all[KEY] };
    // 0.1.0에서 저장된 옛 기본값은 새 기본값으로 바꾼다.
    if (!saved.language) {
        if (saved.board === '익명 게시판') delete saved.board;
        if (!saved.concept) delete saved.concept;
    }
    // 0.3.0까지의 기본 비율을 그대로 쓰고 있었다면 새 비율로 한 번만 바꾼다.
    if (!saved.ratioVersion && (saved.count ?? 6) === 6 && (saved.userCount ?? 3) === 3 && (saved.rpCount ?? 2) === 2) {
        delete saved.count;
        delete saved.userCount;
        delete saved.rpCount;
    }
    // 0.7까지의 값을 절약형 기본값으로 한 번만 바꾼다. 직접 바꾼 값은 그대로 둔다.
    if (!saved.costVersion) {
        if (saved.messages === 20) delete saved.messages;
        if (saved.concept?.startsWith(OLD_CONCEPT_HEAD)) delete saved.concept;
        if (saved.lorebook && saved.lorebook !== 'auto') Object.assign(saved, { lorebookMode: 'pick', lorebooks: [saved.lorebook] });
        if (saved.lorebook === '') saved.lorebookMode = 'off';
        delete saved.lorebook;
    }
    all[KEY] = { ...DEFAULTS, ...saved, ratioVersion: 1, costVersion: 1 };
    return all[KEY];
}

function getData(create = false) {
    const meta = ctx().chatMetadata;
    if (!meta?.[KEY] && create) meta[KEY] = { posts: [], history: [] };
    return meta?.[KEY] ?? { posts: [], history: [] };
}

function el(tag, className = '', text = '') {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}

// ───────── 생성 ─────────

const lorebookNames = () => ctx().getWorldInfoNames?.() ?? [];

/** 이 채팅에 연결된 로어북: 채팅, 캐릭터, 페르소나, 전체 적용 */
function linkedLorebooks(c) {
    const character = c.characters?.[c.characterId];
    const file = character?.avatar?.replace(/\.[^/.]+$/, '');
    const names = [
        c.chatMetadata?.[METADATA_KEY], character?.data?.extensions?.world,
        ...(world_info.charLore?.find(x => x.name === file)?.extraBooks ?? []),
        c.powerUserSettings?.persona_description_lorebook, ...selected_world_info,
    ];
    const known = lorebookNames();
    return [...new Set(names)].filter(n => n && (!known.length || known.includes(n)));
}

function activeLorebooks(c, s) {
    if (s.lorebookMode === 'off') return [];
    return s.lorebookMode === 'pick' ? s.lorebooks : linkedLorebooks(c);
}

async function getLore(c, s, scanText) {
    const books = await Promise.all(activeLorebooks(c, s).map(name => c.loadWorldInfo(name).catch(() => null)));
    const entries = books.flatMap(b => Object.values(b?.entries ?? {}));
    return pickLore(entries, scanText, LIMITS.lore, s.lorebookMode === 'pick')
        // 변수를 바꾸는 매크로는 실제 채팅에 영향을 주므로 뺀다.
        .map(x => c.substituteParams(x.replace(/\{\{(?:set|add|inc|dec|delete)\w*var[^}]*\}\}/gi, '')).trim())
        .filter(Boolean).join('\n\n');
}

async function getWorld(c, s, chat) {
    const f = c.getCharacterCardFields();
    const lore = await getLore(c, s, `${c.name1} ${c.name2}\n${chat}`);
    return [
        [c.name2, clip([f.description, f.personality].filter(Boolean).join('\n'), LIMITS.character)],
        ['시나리오', clip(f.scenario, LIMITS.scenario)], [c.name1, clip(f.persona, LIMITS.persona)], ['설정', lore],
    ].filter(([, v]) => v).map(([k, v]) => `## ${k}\n${v}`).join('\n\n');
}

// 요청이 겹치면 응답 길이 설정이 서로 섞일 수 있어 한 번에 하나씩 보낸다.
let queue = Promise.resolve();
function request(prompt, s) {
    const result = queue.then(() => sendPrompt(prompt, s));
    queue = result.catch(() => {});
    return result;
}

async function getPromptContext(c, s) {
    const chat = buildChatLog(c.chat, s.messages, LIMITS.chat, LIMITS.message);
    return { ...boardContext(s), user: c.name1, char: c.name2, world: await getWorld(c, s, chat), chat };
}

const boardContext = s => ({ board: s.board, concept: s.concept, language: LANGUAGES[s.language] ?? LANGUAGES.en });

/** 보내고 받은 글로 센 어림값. 모델이 속으로 생각한 양은 알 수 없다. */
async function describeUsage(prompt, reply) {
    try {
        const c = ctx();
        const [sent, got] = await Promise.all([c.getTokenCountAsync(prompt), c.getTokenCountAsync(reply)]);
        return `보냄 약 ${sent.toLocaleString()} · 받음 약 ${got.toLocaleString()}토큰`;
    } catch {
        return '';
    }
}

/** 생각 줄이기를 지원하는 것을 확인한 연결에만 옵션을 붙인다. */
function thinkingOverride(c, s) {
    const api = c.extensionSettings.connectionManager?.profiles?.find(p => p.id === s.profile)?.api;
    const google = ['vertexai', 'makersuite', 'google'].includes(api);
    return s.saveThinking && google ? { reasoning_effort: 'min', include_reasoning: false } : {};
}

async function sendPrompt(prompt, s) {
    const c = ctx();
    if (s.profile) {
        const res = await c.ConnectionManagerRequestService.sendRequest(
            s.profile, [{ role: 'user', content: prompt }], s.maxTokens,
            { stream: false, extractData: true, includePreset: true }, thinkingOverride(c, s));
        return typeof res === 'string' ? res : res?.content ?? '';
    }
    const params = { prompt, responseLength: s.maxTokens, trimNames: false };
    // 가능하면 후처리(정규식 스크립트 등)를 거치지 않은 원문을 받는다.
    if (c.generateRawData && c.extractMessageFromData) {
        return c.extractMessageFromData(await c.generateRawData(params));
    }
    return c.generateRaw(params);
}

/** 올라온 시간과 공감 수를 붙인다. 글은 최근 3시간 안에, 댓글은 그 뒤에 달린 것으로 한다. */
function withActivity(post) {
    const now = Date.now();
    const time = now - Math.random() * 3 * 3600e3;
    const between = (from, n) => Array.from({ length: n }, () => from + Math.random() * (now - from)).sort((a, b) => a - b);
    const likes = max => Math.floor(Math.random() ** 3 * max); // 대부분 적고 가끔 많다
    const stamp = (list, from) => {
        const times = between(from, list.length);
        return list.map((cm, i) => ({ ...cm, time: times[i], likes: likes(12), replies: stamp(cm.replies, times[i]) }));
    };
    return { ...post, time, likes: likes(60), comments: stamp(post.comments, time) };
}

/** 댓글과 답글을 화면에 나오는 순서대로 펼친다. */
const allComments = post => post.comments.flatMap(cm => [cm, ...(cm.replies ?? [])]);

function describeThread(post) {
    const line = (cm, mark) => `${mark}${cm.mine ? MY_NAME : cm.author} | ${cm.text}`;
    return [
        `제목: ${post.title}`, `글쓴이: OP (${post.author})`, `본문: ${post.body}`, '', '댓글:',
        ...(post.comments.length ? post.comments.flatMap(cm => [line(cm, ''), ...(cm.replies ?? []).map(x => line(x, '-> '))]) : ['없음']),
    ].join('\n');
}
const MY_NAME = 'anon_new';

/** 내 댓글에 익명들의 답글을 받는다. thread는 내 댓글이 속한 묶음의 맨 위 댓글이다. */
async function react(post, thread, mine) {
    const s = { ...settings() };
    if (!s.reactions) return;
    const c = ctx();
    const chatId = c.getCurrentChatId();
    waiting.set(post.id, (waiting.get(post.id) ?? 0) + 1);
    renderFeed();
    try {
        const prompt = buildPrompt(REACTION_TEMPLATE, {
            ...boardContext(s), thread: describeThread(post), task: replyTask(MY_NAME, mine.text), slots: [], history: [], comments: 0,
        });
        const parsed = parseReaction(await request(prompt, s)).flatMap(cm => [cm, ...cm.replies])
            .filter(cm => cm.author.toLowerCase() !== MY_NAME).slice(0, 3);
        if (ctx().getCurrentChatId() !== chatId || !getData().posts.includes(post)) return;
        if (!post.comments.includes(thread) || !allComments(post).includes(mine)) return;
        if (!parsed.length) throw new Error('AI 응답에서 댓글을 찾지 못했어요.');
        let time = Date.now();
        (thread.replies ??= []).push(...parsed.map(({ author, text }) => ({ author, text, time: time++, likes: 0 })));
        await ctx().saveMetadata();
    } catch (e) {
        console.error('[DK Spotted]', e);
        toastr.error(e?.message || String(e), 'DK Spotted');
    } finally {
        const left = waiting.get(post.id) - 1;
        if (left) waiting.set(post.id, left); else waiting.delete(post.id);
        renderFeed();
    }
}

async function generatePosts() {
    if (busy) return;
    const c = ctx();
    const chatId = c.getCurrentChatId();
    if (!chatId) return void toastr.warning('먼저 채팅을 열어 주세요.', 'DK Spotted');

    busy = true;
    renderFeed();
    try {
        const s = { ...settings() };
        const { posts: oldPosts, history } = getData();
        const common = { ...await getPromptContext(c, s), comments: s.comments };
        const slots = makeSlots(history, s.count, { user: s.userCount, rp: s.rpCount });
        const prompt = buildPrompt(s.template || DEFAULT_TEMPLATE, { ...common, slots, history: history.slice(-PROMPT_HISTORY) })
            + dayTask(getData().day, findDateClue(c.chat));
        const text = await request(prompt, s);
        const parsed = parsePosts(text);
        if (!parsed.length) {
            console.warn('[DK Spotted] 글을 찾지 못한 응답:', text);
            throw new Error('AI 응답에서 글을 찾지 못했어요. 최대 토큰을 늘리거나 다른 모델을 써 보세요. 원문은 브라우저 콘솔(F12)에 있어요.');
        }
        // 비용을 아끼려고 중복으로 버린 자리는 다시 요청하지 않는다.
        const accepted = [];
        let dropped = 0;
        const filled = new Set();
        for (const p of parsed) {
            const i = p.n - 1;
            if (!slots[i] || filled.has(i)) continue;
            filled.add(i);
            if (isDuplicate(p, [...history, ...oldPosts, ...accepted])) {
                dropped++;
                continue;
            }
            const { n, ...post } = p;
            accepted.push({ ...withActivity(post), ...slots[i], id: c.uuidv4() });
        }

        if (ctx().getCurrentChatId() !== chatId) {
            toastr.warning('생성 중에 채팅이 바뀌어서 글을 저장하지 않았어요.', 'DK Spotted');
            return;
        }
        if (!accepted.length) throw new Error('나온 글이 전부 기존 글과 겹쳐서 버렸어요. 다시 시도해 주세요.');

        const data = getData(true);
        accepted.sort((a, b) => b.time - a.time);
        const today = parseDay(text, data.day);
        const before = data.posts.length;
        const kept = keepPosts(data.posts, today, MAX_POSTS - accepted.length);
        const removed = before - kept.length;
        data.day = today.day;
        data.posts = [...accepted.map(p => ({ ...p, day: today.day })), ...kept];
        data.history = [...data.history, ...accepted.map(({ title, gist, topic, format, writer }) =>
            ({ title, gist, topic, format, writer }))].slice(-MAX_HISTORY);
        await ctx().saveMetadata();
        const note = dropped ? ` (중복 ${dropped}개 걸러냄)` : '';
        const cleaned = removed ? `지난 글 ${removed}개 정리` : '';
        toastr.success([`새 글 ${accepted.length}개${note}`, cleaned, await describeUsage(prompt, text)].filter(Boolean).join(' · '), s.board);
    } catch (e) {
        console.error('[DK Spotted]', e);
        toastr.error(e?.message || String(e), 'DK Spotted');
    } finally {
        busy = false;
        renderFeed();
    }
}

// ───────── 화면 ─────────

const view = { postId: null, menu: false, search: null, scraps: false, draft: '', replyTo: null, listScroll: 0 };

const saveMeta = () => ctx().saveMetadata();
const pad = n => String(n).padStart(2, '0');

function formatTime(time, full = false) {
    const d = new Date(time);
    const date = `${pad(d.getMonth() + 1)}/${pad(d.getDate())}`;
    const clock = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    if (full) return `${date} ${clock}`;
    return d.toDateString() === new Date().toDateString() ? clock : date;
}

function icon(name, className = '') {
    const i = el('i', `fa-solid fa-${name} ${className}`);
    i.setAttribute('aria-hidden', 'true');
    return i;
}

function iconButton(name, label, onClick, className = '') {
    const b = el('button', `rpc-btn ${className}`);
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.append(icon(name));
    b.addEventListener('click', onClick);
    return b;
}

/** 글 하나 안에서 사람마다 다른 이모지를 준다. 이모지보다 사람이 많으면 다시 돌려 쓴다. */
function avatarsFor(post) {
    const text = settings().emojis.trim() || DEFAULTS.emojis;
    const list = [...new Intl.Segmenter().segment(text)].map(x => x.segment).filter(x => x.trim());
    let start = 7;
    for (const ch of post.id) start = (start * 31 + ch.codePointAt(0)) >>> 0;
    const people = [post.author];
    const pick = (who) => {
        if (!people.includes(who)) people.push(who);
        return el('span', 'rpc-avatar', list[(start + people.indexOf(who)) % list.length]);
    };
    return { post: () => pick(post.author), comment: cm => pick(isOp(post, cm) ? post.author : cm.mine ? '(나)' : cm.author) };
}

const isOp = (post, cm) => !cm.mine && (cm.author === post.author || /^(op|글쓴이)$/i.test(cm.author));

/** 댓글마다 보일 이름. 기본은 달린 시간 순서대로 익명1, 익명2 … */
function commentNames(post) {
    const seen = [];
    const names = new Map();
    for (const cm of allComments(post).sort((a, b) => (a.time ?? 0) - (b.time ?? 0))) {
        if (!cm.mine && !isOp(post, cm) && !seen.includes(cm.author)) seen.push(cm.author);
        names.set(cm, isOp(post, cm) ? `${settings().nicknames ? post.author : '익명'}(글쓴이)`
            : cm.mine ? '익명(나)' : settings().nicknames ? cm.author : `익명${seen.indexOf(cm.author) + 1}`);
    }
    return names;
}

const postName = post => settings().nicknames ? post.author : '익명';
const likeCount = x => (x.likes ?? 0) + (x.liked ? 1 : 0);

async function toggle(target, key) {
    target[key] = !target[key];
    renderFeed();
    await saveMeta();
}

function renderHeader({ back, backLabel, actions = [], menu }) {
    const bar = el('header', 'rpc-header');
    const title = el('div', 'rpc-heading');
    title.append(el('b', '', settings().board), el('span', '', settings().subtitle));
    const right = el('div', 'rpc-header-right');
    right.append(...actions, iconButton('ellipsis-vertical', '메뉴', () => { view.menu = !view.menu; renderFeed(); }));
    bar.append(iconButton('chevron-left', backLabel, back, 'rpc-back'), title, right);
    if (view.menu) {
        const box = el('div', 'rpc-menu');
        for (const [label, run] of menu) {
            const b = el('button', '', label);
            b.type = 'button';
            b.addEventListener('click', () => { view.menu = false; run(); });
            box.append(b);
        }
        bar.append(box);
    }
    return bar;
}

function openPost(id) {
    view.listScroll = feedEl.querySelector('.rpc-scroll')?.scrollTop ?? 0;
    Object.assign(view, { postId: id, menu: false, draft: '', replyTo: null });
    renderFeed(0);
}

function backToList() {
    Object.assign(view, { postId: null, menu: false });
    renderFeed(view.listScroll);
}

function renderRow(post) {
    const row = el('button', 'rpc-row');
    row.type = 'button';
    const meta = el('div', 'rpc-row-meta');
    const count = (name, className, n) => {
        const s = el('span', className);
        s.append(icon(name, 'rpc-outline'), ` ${n}`);
        return s;
    };
    const counts = el('span', 'rpc-counts');
    if (likeCount(post)) counts.append(count('thumbs-up', 'rpc-red', likeCount(post)));
    const total = allComments(post).length;
    if (total) counts.append(count('comment', 'rpc-teal', total));
    if (counts.childNodes.length) meta.append(counts);
    meta.append(el('span', '', formatTime(post.time)), el('span', '', postName(post)));
    if (post.tag) meta.append(el('span', '', post.tag));
    if (view.scraps && post.day) meta.append(el('span', '', post.day));
    row.append(el('div', 'rpc-row-title', post.title), el('div', 'rpc-row-body', post.body), meta);
    row.addEventListener('click', () => openPost(post.id));
    return row;
}

function renderList(posts) {
    const search = iconButton('magnifying-glass', '검색', () => {
        view.search = view.search === null ? '' : null;
        view.menu = false;
        renderFeed(0);
        feedEl.querySelector('.rpc-search')?.focus();
    });
    const header = renderHeader({
        back: closeBoard, backLabel: '닫기', actions: [search],
        menu: [
            ['스크랩 빼고 비우기', clearUnscrapped],
            ['전체 비우기', clearAll],
        ],
    });

    const today = getData().day;
    const tabs = el('div', 'rpc-tabs');
    for (const [scraps, label] of [[false, today ? `오늘 글 · ${today}` : '오늘 글'], [true, `스크랩 ${posts.filter(p => p.scrapped).length}`]]) {
        const tab = el('button', view.scraps === scraps ? 'rpc-on' : '', label);
        tab.type = 'button';
        tab.setAttribute('aria-pressed', view.scraps === scraps);
        tab.addEventListener('click', () => { Object.assign(view, { scraps, menu: false }); renderFeed(0); });
        tabs.append(tab);
    }

    const pool = posts.filter(p => view.scraps ? p.scrapped : !p.past);
    const scroll = el('div', 'rpc-scroll');
    const rows = el('div');
    const fillRows = () => {
        const q = (view.search ?? '').trim().toLowerCase();
        const shown = pool.filter(p => (!q || `${p.title}\n${p.body}`.toLowerCase().includes(q)));
        const empty = pool.length ? '해당하는 글이 없어요.' : view.scraps ? '스크랩한 글이 없어요.\n글을 열고 스크랩을 누르면 날이 바뀌어도 여기 남아요.' : '아직 글이 없어요.\n아래 버튼을 누르면 지금 RP에 맞춰 글이 올라와요.';
        rows.replaceChildren(...(shown.length ? shown.map(renderRow) : [el('p', 'rpc-empty', empty)]));
    };
    if (view.search !== null) {
        const input = el('input', 'rpc-search');
        input.type = 'search';
        input.placeholder = '제목이나 내용으로 검색';
        input.value = view.search;
        input.addEventListener('input', () => { view.search = input.value; fillRows(); });
        scroll.append(input);
    }
    const hot = pool.filter(p => likeCount(p) >= 10).sort((a, b) => likeCount(b) - likeCount(a)).slice(0, 3);
    if (hot.length && view.search === null && !view.scraps) {
        const strip = el('div', 'rpc-hot');
        const mark = el('span', 'rpc-hot-icon');
        mark.append(icon('bullhorn'));
        strip.append(mark, ...hot.map(p => {
            const chip = el('button', 'rpc-chip', p.title);
            chip.type = 'button';
            chip.addEventListener('click', () => openPost(p.id));
            return chip;
        }));
        scroll.append(strip);
    }
    fillRows();
    scroll.append(rows);
    if (view.scraps) return [header, tabs, scroll];

    const dock = el('div', 'rpc-dock');
    const load = el('button');
    load.type = 'button';
    load.disabled = busy;
    load.append(icon(busy ? 'spinner' : 'rotate', busy ? 'fa-spin' : ''), busy ? '불러오는 중…' : '새 글 불러오기');
    load.addEventListener('click', generatePosts);
    dock.append(load);
    return [header, tabs, scroll, dock];
}

/** parent가 있으면 그 댓글에 달린 답글이다. */
function renderComment(post, cm, names, faces, parent = null) {
    const row = el('div', parent ? 'rpc-reply' : view.replyTo === cm ? 'rpc-comment rpc-target' : 'rpc-comment');
    const box = parent ? el('div', 'rpc-reply-box') : row;
    if (parent) row.append(el('span', 'rpc-elbow'), box);

    const head = el('div', 'rpc-comment-head');
    const tools = el('div', 'rpc-tools');
    if (!parent) {
        tools.append(iconButton('comment', '답글 달기', () => {
            view.replyTo = view.replyTo === cm ? null : cm;
            renderFeed();
            feedEl.querySelector('.rpc-input input').focus();
        }));
    }
    tools.append(
        iconButton('thumbs-up', '공감', () => toggle(cm, 'liked'), cm.liked ? 'rpc-on' : ''),
        iconButton('trash-can', '댓글 삭제', async () => {
            if (parent) parent.replies = parent.replies.filter(x => x !== cm);
            else post.comments = post.comments.filter(x => x !== cm);
            if (view.replyTo === cm) view.replyTo = null;
            renderFeed();
            await saveMeta();
        }),
    );
    head.append(faces.comment(cm), el('b', cm.mine || isOp(post, cm) ? 'rpc-teal' : '', names.get(cm)), tools);
    const meta = el('div', 'rpc-comment-meta', cm.time ? formatTime(cm.time, true) : '');
    if (likeCount(cm)) {
        const like = el('span', 'rpc-red');
        like.append(icon('thumbs-up', 'rpc-outline'), ` ${likeCount(cm)}`);
        meta.append(like);
    }
    box.append(head, el('div', 'rpc-comment-text', cm.text), meta);
    for (const reply of cm.replies ?? []) row.append(renderComment(post, reply, names, faces, cm));
    return row;
}

function renderDetail(post) {
    const header = renderHeader({
        back: backToList, backLabel: '목록으로',
        menu: [['글 삭제', async () => {
            const data = getData();
            data.posts = data.posts.filter(p => p.id !== post.id);
            backToList();
            await saveMeta();
        }]],
    });
    const scroll = el('div', 'rpc-scroll');
    const article = el('article', 'rpc-article');
    const who = el('div', 'rpc-who');
    const info = el('div');
    info.append(el('b', '', postName(post)), el('span', '', formatTime(post.time, true)));
    const faces = avatarsFor(post);
    who.append(faces.post(), info);
    if (post.tag) who.append(el('span', 'rpc-tag', post.tag));
    article.append(who, el('h2', '', post.title), el('div', 'rpc-body', post.body));

    const action = (name, label, n, on, run) => {
        const b = el('button', on ? 'rpc-on' : '');
        b.type = 'button';
        b.append(icon(name), `${label}${n ? ` ${n}` : ''}`);
        b.addEventListener('click', run);
        return b;
    };
    const actions = el('div', 'rpc-actions');
    actions.append(
        action('thumbs-up', '공감', likeCount(post), post.liked, () => toggle(post, 'liked')),
        action('comment', '댓글', allComments(post).length, false, () => feedEl.querySelector('.rpc-input input').focus()),
        action('bookmark', '스크랩', post.scrapped ? 1 : 0, post.scrapped, () => toggle(post, 'scrapped')),
    );
    const names = commentNames(post);
    const comments = el('div', 'rpc-comments');
    comments.append(...post.comments.map(cm => renderComment(post, cm, names, faces)));
    if (waiting.has(post.id)) comments.append(el('p', 'rpc-waiting', '누군가 댓글을 쓰는 중…'));
    scroll.append(article, actions, el('div', 'rpc-gap'), comments);

    const drawn = waiting.get(post.id);
    const form = el('form', 'rpc-input');
    const input = el('input');
    input.type = 'text';
    input.placeholder = view.replyTo ? `${names.get(view.replyTo)}에게 답글` : '댓글을 입력하세요.';
    input.value = view.draft;
    input.addEventListener('input', () => { view.draft = input.value; });
    input.addEventListener('compositionstart', () => { input.dataset.composing = '1'; });
    input.addEventListener('compositionend', () => {
        delete input.dataset.composing;
        setTimeout(() => {
            if (!input.isConnected || input.dataset.composing) return;
            view.draft = input.value;
            if (drawn !== waiting.get(post.id)) renderFeed();
        });
    });
    const send = iconButton('paper-plane', '댓글 올리기', () => {}, 'rpc-send');
    send.type = 'submit';
    form.append(icon('square-check', 'rpc-red'), el('b', 'rpc-red', '익명'), input);
    if (view.replyTo) form.append(iconButton('xmark', '답글 취소', () => { view.replyTo = null; renderFeed(); }));
    form.append(send);
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        const mine = { author: '나', text, mine: true, likes: 0, time: Date.now(), replies: [] };
        const parent = view.replyTo;
        if (parent) (parent.replies ??= []).push(mine);
        else post.comments.push(mine);
        Object.assign(view, { draft: '', replyTo: null });
        delete input.dataset.composing;
        renderFeed(parent ? undefined : Number.MAX_SAFE_INTEGER);
        await saveMeta();
        await react(post, parent ?? mine, mine);
    });
    return [header, scroll, form];
}

function renderFeed(scrollTop) {
    if (!feedEl) return;
    if (feedEl.querySelector('[data-composing]') && scrollTop === undefined) return; // 한글 조합이 끝나면 다시 그린다
    const top = typeof scrollTop === 'number' ? scrollTop : feedEl.querySelector('.rpc-scroll')?.scrollTop ?? 0;
    const { posts } = getData();
    const post = posts.find(p => p.id === view.postId);
    if (!post) view.postId = null;
    if (!post?.comments.includes(view.replyTo)) view.replyTo = null;
    // 다시 그려도 입력 중이던 칸의 커서를 지킨다.
    const typing = feedEl.contains(document.activeElement) && document.activeElement.matches('.rpc-input input')
        ? document.activeElement.selectionStart : null;
    feedEl.replaceChildren(...(post ? renderDetail(post) : renderList(posts)));
    feedEl.querySelector('.rpc-scroll').scrollTop = top;
    const input = feedEl.querySelector('.rpc-input input');
    if (typing !== null && input) {
        input.focus();
        input.setSelectionRange(typing, typing);
    }
}

async function clearUnscrapped() {
    renderFeed();
    const c = ctx();
    const ok = await c.callGenericPopup('스크랩한 글만 남기고 모두 지울까요?', c.POPUP_TYPE.CONFIRM);
    if (ok !== c.POPUP_RESULT.AFFIRMATIVE) return;
    const data = getData();
    data.posts = data.posts.filter(p => p.scrapped);
    renderFeed(0);
    await saveMeta();
}

async function clearAll() {
    renderFeed();
    const c = ctx();
    const ok = await c.callGenericPopup('스크랩한 글까지 포함해서 이 채팅의 글과 중복 방지 기록을 모두 지울까요?', c.POPUP_TYPE.CONFIRM);
    if (ok !== c.POPUP_RESULT.AFFIRMATIVE) return;
    delete ctx().chatMetadata[KEY];
    renderFeed(0);
    await saveMeta();
}

function closeBoard() {
    feedEl?.closest('.popup')?.querySelector('.popup-button-close')?.click();
}

async function openBoard() {
    if (feedEl) return;
    const c = ctx();
    Object.assign(view, { postId: null, menu: false, search: null, scraps: false, draft: '', replyTo: null });
    // 0.8까지 "OP | 내용"으로 저장된 댓글을 고친다.
    for (const cm of getData().posts.flatMap(allComments)) {
        if (!cm.mine) Object.assign(cm, splitSpeaker(cm.author, cm.text));
    }
    feedEl = el('div', 'rpc-app');
    feedEl.tabIndex = -1;
    feedEl.autofocus = true; // 열 때 뒤로가기 버튼에 포커스 테두리가 생기지 않게 한다
    renderFeed(0);
    const closed = c.callGenericPopup(feedEl, c.POPUP_TYPE.DISPLAY, '');
    feedEl.closest('.popup')?.classList.add('rpc-popup');
    await closed;
    feedEl = null;
}

let refreshSettings = () => {};

function buildSettings() {
    const s = settings();
    const save = () => ctx().saveSettingsDebounced();
    const drawer = el('div', 'inline-drawer');
    const header = el('div', 'inline-drawer-toggle inline-drawer-header');
    header.append(el('b', '', 'DK Spotted'), el('div', 'inline-drawer-icon fa-solid fa-circle-chevron-down down'));
    const content = el('div', 'inline-drawer-content rpc-settings');
    drawer.append(header, content);

    const row = (label, input) => {
        const l = el('label');
        l.append(el('span', '', label), input);
        content.append(l);
        return input;
    };
    const text = (key, label, tag = 'input', placeholder = '') => {
        const input = row(label, el(tag, 'text_pole'));
        input.value = s[key];
        input.placeholder = placeholder;
        input.addEventListener('input', () => { settings()[key] = input.value; save(); });
    };
    const number = (key, label, min, max) => {
        const input = row(label, el('input', 'text_pole'));
        Object.assign(input, { type: 'number', min, max, value: s[key] });
        input.addEventListener('change', () => {
            const v = input.value === '' ? DEFAULTS[key] : Math.round(Number(input.value));
            input.value = settings()[key] = Math.min(max, Math.max(min, v));
            save();
        });
    };

    text('board', '게시판 이름');
    text('subtitle', '게시판 아래 작은 글씨');
    text('emojis', '프로필 이모지 (하나만 넣으면 모두 같은 프로필)');
    const nick = el('label', 'checkbox_label');
    const nickBox = el('input');
    nickBox.type = 'checkbox';
    nickBox.checked = s.nicknames;
    nickBox.addEventListener('change', () => { settings().nicknames = nickBox.checked; save(); });
    nick.append(nickBox, el('span', '', '익명1, 익명2 대신 AI가 지은 닉네임 보이기'));
    content.append(nick);
    const react = el('label', 'checkbox_label');
    const reactBox = el('input');
    reactBox.type = 'checkbox';
    reactBox.checked = s.reactions;
    reactBox.addEventListener('change', () => { settings().reactions = reactBox.checked; save(); });
    react.append(reactBox, el('span', '', '내 댓글에 익명 답글 받기 (쓸 때마다 AI 요청 1번)'));
    content.append(react);
    text('concept', '게시판 콘셉트', 'textarea');
    const language = row('글 언어', el('select', 'text_pole'));
    language.append(new Option('영어', 'en'), new Option('한국어 (외국 커뮤 느낌)', 'ko'));
    language.value = s.language;
    language.addEventListener('change', () => { settings().language = language.value; save(); });

    const mode = row('로어북', el('select', 'text_pole'));
    mode.append(new Option('자동: 이 채팅에 연결된 로어북', 'auto'), new Option('직접 고르기', 'pick'), new Option('사용 안 함', 'off'));
    const books = el('div', 'rpc-books');
    content.append(books);
    const fillBooks = () => {
        const now = settings();
        mode.value = now.lorebookMode;
        const names = [...new Set([...now.lorebooks, ...lorebookNames()])]; // 고른 것이 위로 온다
        if (now.lorebookMode === 'pick') {
            books.replaceChildren(...names.map(name => {
                const label = el('label', 'checkbox_label');
                const box = el('input');
                box.type = 'checkbox';
                box.checked = now.lorebooks.includes(name);
                box.addEventListener('change', () => {
                    const rest = settings().lorebooks.filter(n => n !== name);
                    settings().lorebooks = box.checked ? [...rest, name] : rest;
                    save();
                });
                label.append(box, el('span', '', name));
                return label;
            }));
        } else {
            const linked = activeLorebooks(ctx(), now);
            books.replaceChildren(el('small', '', now.lorebookMode === 'off' ? ''
                : linked.length ? `지금 읽는 로어북: ${linked.join(', ')}` : '이 채팅에 연결된 로어북이 없어요.'));
        }
    };
    mode.addEventListener('change', () => { settings().lorebookMode = mode.value; save(); fillBooks(); });

    number('count', '한 번에 불러올 글 수', 1, 12);
    number('userCount', '그중 유저가 주인공인 글 수', 0, 12);
    number('rpCount', '그중 RP 사건을 다루는 글 수', 0, 12);
    number('comments', '글마다 댓글 수', 0, 10);
    number('messages', '참고할 최근 메시지 수', 1, 200);
    number('maxTokens', '최대 응답 토큰', 500, 64000);

    const select = row('연결 프로필', el('select', 'text_pole'));
    const fill = () => {
        fillBooks();
        const profiles = ctx().extensionSettings.connectionManager?.profiles ?? [];
        select.replaceChildren(new Option('현재 연결 사용', ''), ...profiles.map(p => new Option(p.name, p.id)));
        const saved = settings().profile;
        if (saved && !profiles.some(p => p.id === saved)) select.append(new Option('(삭제된 프로필)', saved));
        select.value = saved;
    };
    fill();
    header.addEventListener('click', fill);
    refreshSettings = fill;
    select.addEventListener('change', () => { settings().profile = select.value; save(); });

    const think = el('label', 'checkbox_label');
    const thinkBox = el('input');
    thinkBox.type = 'checkbox';
    thinkBox.checked = s.saveThinking;
    thinkBox.addEventListener('change', () => { settings().saveThinking = thinkBox.checked; save(); });
    think.append(thinkBox, el('span', '', '모델의 생각 줄이기 (구글 연결 프로필을 고른 경우)'));
    content.append(think);

    const template = row('프롬프트', el('textarea', 'text_pole rpc-template'));
    template.value = s.template || DEFAULT_TEMPLATE;
    template.addEventListener('input', () => {
        // 기본값 그대로면 저장하지 않아야 확장 업데이트 때 새 기본 프롬프트를 받는다.
        settings().template = template.value.trim() && template.value !== DEFAULT_TEMPLATE ? template.value : '';
        save();
    });
    const reset = el('button', 'menu_button', '기본 프롬프트로 되돌리기');
    reset.addEventListener('click', () => { template.value = DEFAULT_TEMPLATE; settings().template = ''; save(); });
    content.append(reset);
    document.getElementById('extensions_settings2').append(drawer);
}

// 말풍선 속 하트. 색은 메뉴 글자색을 따른다.
const MENU_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<path d="M6 3.5h12A3.5 3.5 0 0 1 21.5 7v7a3.5 3.5 0 0 1-3.5 3.5h-6L7.5 21.5v-4H6A3.5 3.5 0 0 1 2.5 14V7A3.5 3.5 0 0 1 6 3.5z"/>
<path d="M12 14.4 8.7 11.2a2.1 2.1 0 0 1 3-3l.3.3.3-.3a2.1 2.1 0 0 1 3 3z" fill="currentColor" stroke="none"/></svg>`;

function init() {
    const c = ctx();
    buildSettings();

    const button = el('div', 'list-group-item flex-container flexGap5 interactable');
    button.id = 'rpc_open';
    button.tabIndex = 0;
    const menuIcon = el('div', 'extensionsMenuExtensionButton rpc-menu-icon');
    menuIcon.innerHTML = MENU_ICON;
    button.append(menuIcon, el('span', '', 'DK Spotted'));
    button.addEventListener('click', openBoard);
    document.getElementById('extensionsMenu').append(button);

    c.SlashCommandParser.addCommandObject(c.SlashCommand.fromProps({
        name: 'community',
        callback: () => { openBoard(); return ''; },
        helpString: 'DK Spotted 게시판을 엽니다.',
    }));
    c.eventSource.on(c.eventTypes.CHAT_CHANGED, () => { Object.assign(view, { postId: null, menu: false }); renderFeed(0); refreshSettings(); });
}

const startup = ctx();
startup.eventSource.once(startup.eventTypes.APP_READY, init);
