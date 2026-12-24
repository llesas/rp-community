// 실리태번에 의존하지 않는 순수 로직: 글감 배정, 프롬프트 조립, 응답 해석, 중복 검사.

export const TOPICS = [
    '방금 캠퍼스에서 본 이상한 장면',
    '도서관에서 본 사람',
    '식당이나 카페에서 본 장면',
    '강의실에서 벌어진 일 목격',
    '기숙사 복도에서 보거나 들은 것',
    '파티에서 본 장면',
    '주차장이나 정문 앞에서 본 장면',
    '늦은 밤 캠퍼스에서 본 것',
    '운동장이나 체육관에서 본 사람',
    '스친 사람을 찾는 글',
    '둘이 같이 있는 걸 봤다는 커플 목격담',
    '싸우는 장면 목격',
    '교수나 조교의 뜻밖의 모습 목격',
    '레거시 학생이 규칙을 어기고도 넘어가는 장면 목격',
    '데미휴먼 학생과 관련된 웃기거나 귀여운 목격담',
    '분실물 주인 찾기',
    '시험·과제·강의에 대한 하소연',
    '룸메이트 하소연',
    '누가 누구와 사귀거나 깨졌다는 소문',
    '학교가 조용히 덮은 것 같은 일',
    '장학생으로 버티는 압박',
    '익명 고백',
    '편이 갈리는 의견',
    '웃긴 망신담',
];

// {{user}}가 주인공인 글. 목격담이 중심이다.
export const USER_ANGLES = [
    '방금 어디에서 봤다는 목격담', '이 사람 누구냐고 묻는 글', '{{user}}가 누군가와 같이 있는 걸 본 목격담', '첫인상과 실제가 달랐다는 이야기',
    '같은 수업을 듣는 사람이 본 모습', '사귀는 사람이 있는지 묻는 글', '사소한 친절이나 실수를 본 목격담', '이름도 못 물어본 사람의 짝사랑 글',
    '{{user}}의 옷차림이나 분위기에 대한 글', '{{user}}를 둘러싼 소문이 진짜인지 묻는 글', '{{user}}를 아니꼽게 보는 글', '{{user}}를 편드는 글',
    '표정이나 행동이 평소와 달랐다는 목격담', '{{user}}와 짧게 대화해 본 후기',
];

// RP 사건 글은 언제나 사정을 다 모르는 주변 사람의 시선으로 쓴다.
export const RP_ANGLES = [
    '공개된 장소에서 일부만 본 목격담',
    '사건 직전이나 직후의 모습만 본 목격담',
    '멀리서 봐서 무슨 말인지는 못 들은 장면',
    '지나가다 한두 마디만 들은 이야기',
    '사건의 여파로 불편을 겪은 사람의 불평',
    '그 뒤로 달라진 분위기나 태도를 눈치챈 글',
    '본 것만으로 잘못 넘겨짚은 추측',
    '다른 사람도 봤는지 확인하는 글',
    '남이 올린 소문을 자기가 본 것으로 반박하는 글',
];

export const RP_WITNESSES = [
    '우연히 지나가던 학생',
    '근처 자리에 앉아 있던 사람',
    '같은 건물이나 같은 층에 있던 사람',
    '같은 수업을 듣는 사람',
    '친하지 않은 지인',
    '일하던 직원이나 근로 학생',
    '친구를 기다리던 사람',
    '창밖을 보고 있던 사람',
    '그 자리에 늦게 도착한 사람',
];

export const FORMATS = [
    'Spotted: 로 시작하는 짧은 목격담',
    '소문자로 툭 던진 한 줄',
    '앞뒤 사정이 있는 긴 스토리타임',
    'AITA처럼 잘잘못을 묻는 글',
    '순위나 티어 목록',
    'Overheard: 로 들은 대화를 옮김',
    '지금 벌어지는 일을 실시간 중계',
    '본문 뒤에 EDIT나 UPDATE가 붙음',
    'hot take 한 방과 짧은 근거',
    '비꼬는 PSA 공지',
    '특정인을 향한 듯한 공개 편지',
    '둘 중 하나를 고르라는 투표',
];

export const WRITERS = [
    '특권을 당연하게 여기는 레거시 학생',
    '들키면 끝장이라 조심하는 장학생',
    '아직 이곳 규칙을 모르는 신입생',
    '다 지켜봤지만 지친 4학년',
    '파티마다 있는 사람',
    '글은 안 쓰고 구경만 하던 사람',
    '고양이나 개 계열 데미휴먼 학생',
    '밤새 도서관에 있는 사람',
    '운동부 주변 사람',
    '잠 못 자는 대학원생 조교',
    '남 일에 진심인 참견쟁이',
    '당사자의 전 룸메이트',
    '소문을 안 믿는 회의론자',
];

export const OLD_CONCEPT_HEAD = 'DK University 학생들이 몰래 운영하는 비공식 익명 가십 플랫폼. 소문, 반쪽짜리 진실';
export const DEFAULT_CONCEPT = 'DK University 학생들의 비공식 익명 가십 게시판. 소문, 목격담, 스캔들, 조롱이 올라오고 학교는 모른 척한다. 겉은 고급스러운 명문대지만 레거시 학생은 뭘 해도 넘어가고 장학생은 작은 실수로도 쫓겨난다.';

export const LANGUAGES = {
    en: '전부 영어. 미국 대학생이 폰으로 친 글처럼 쓴다. seen과 gist만 한국어.',
    ko: '전부 한국어. 영미권 익명 게시판 글을 맛깔나게 옮긴 느낌으로 쓴다. ㅋㅋ, ㅠㅠ, 음슴체 같은 한국 커뮤 말투와 직역투는 금지. OP, Spotted, EDIT, PSA는 영어 그대로 둔다.',
};

const COMMENT_FORMAT = '한 줄에 "닉네임 | 댓글" 하나. 답글은 그 댓글 바로 아랫줄에 "-> 닉네임 | 답글", 글쓴이가 쓴 답글은 "-> OP | 답글".';

// 매번 통째로 보내는 글이라 짧게 유지한다.
export const DEFAULT_TEMPLATE = `익명 게시판 "{{board}}"에 서로 다른 학생들이 올린 글을 쓴다.
콘셉트: {{concept}}
언어: {{language}}
말투: Yik Yak, Reddit식. 건조한 농담, 비꼼, 과장. 글마다 말버릇과 길이를 다르게 하고 슬랭은 아껴 쓴다. 설명문이나 교훈은 금지.

[세계와 인물]
{{world}}

[최근 이야기]
{{chat}}

[이미 다룬 소재: 표현만 바꿔 되풀이하지 말 것]
{{history}}

[이번에 쓸 글 {{count}}개]
{{slots}}

[규칙]
1. 목격담 중심. 언제, 어디서, 무엇을 봤는지와 작은 디테일 하나를 넣는다. 글끼리 소재가 겹치지 않게 한다.
2. 작성자는 [최근 이야기]를 읽지 못했다. 먼저 seen에 작성자가 있던 곳과 보거나 들은 것을 적고, 본문은 그 안에서만 쓴다. 닫힌 방이나 단둘이 있던 일, 속마음, 문자와 통화, 비밀은 쓸 수 없다. 비공개 장면이면 드나드는 모습이나 나중의 표정처럼 밖에서 보인 것만 쓴다. 추측은 빗나가게 한다. 댓글도 같다.
3. 유저 이야기: {{user}}가 주인공. 사소한 목격은 지어내도 되지만 큰 사건이나 근거 없는 연애 상대는 안 된다. 설정에 없는 성별, 외모는 단정하지 않는다. 호감, 질투, 무관심을 섞는다.
4. RP 연결: 최근 이야기에서 실제로 벌어진 일을 주변 사람이 본 것. {{user}}, {{char}}, 당사자는 작성자가 될 수 없다.
5. 캠퍼스 일상: {{user}}와 {{char}}는 나오지 않는다.
6. {{user}}, {{char}}는 이름 대신 이니셜, 외모, 별명으로 돌려 말한다.
7. {{comments}}

아래 형식만 출력한다.
<post n="번호">
<seen>있던 곳과 본 것, 아주 짧게</seen>
<title>제목</title>
<author>영어 익명 닉네임</author>
<tag>Spotted, Tea, Confession, Overheard, Rant, PSA, Hot Take 중 하나</tag>
<gist>소재 요약, 15자 안팎</gist>
<body>본문, 1~4문장</body>
<comments>
닉네임 | 댓글
</comments>
</post>`;

/** 유저 댓글에 대한 답글. 비용을 아끼려고 세계관과 채팅은 보내지 않는다. 유저가 썼다는 사실도 알리지 않는다. */
export const REACTION_TEMPLATE = `익명 게시판 "{{board}}"의 이용자가 되어 답글을 쓴다.
콘셉트: {{concept}}
언어: {{language}} 상대가 다른 언어로 썼어도 이 언어로 답한다.
말투: Yik Yak, Reddit식. 한 문장으로 짧게. 비꼼, 농담, 공감, 의심을 섞는다.

{{thread}}

{{task}}
글과 댓글에 나온 것 말고는 모른다. 이미 나온 닉네임이 다시 말하면 같은 태도를 유지한다.

아래 형식만 출력한다.
<comments>
닉네임 | 답글
</comments>`;

export const replyTask = (name, text) => `${name}이(가) 방금 쓴 "${text}"에 답글을 1~2개 쓴다. OP나 그 대화에 있던 사람이 답해도 좋다. ${name}이(가) 되어 쓰지는 않는다.`;

/** 로어북 키워드가 최근 채팅에 나왔는지 본다. "/.../i" 꼴 정규식 키워드도 읽는다. */
function keyMatches(key, text) {
    const k = String(key ?? '').trim();
    if (!k) return false;
    const re = k.match(/^\/(.+)\/([a-z]*)$/s);
    try {
        if (re) return new RegExp(re[1], re[2].replace(/[gy]/g, '')).test(text);
    } catch { return false; }
    // 영어 키워드는 단어 단위로 본다. "Al"이 "also"에 걸리지 않게.
    const escaped = k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`).test(text.toLowerCase());
}

/**
 * 채팅에 키워드가 나온 항목 → 항상 켜진 항목 순으로 한도까지 고른다.
 * fill이면 남은 자리를 나머지 항목으로 채운다.
 */
export function pickLore(entries, text, maxChars, fill = false) {
    const ranked = entries.filter(e => !e.disable && e.content?.trim()).map(e => {
        const hits = (e.key ?? []).filter(k => keyMatches(k, text)).length;
        return { e, rank: hits ? 2 + hits : e.constant ? 1 : 0 };
    }).filter(x => fill || x.rank).sort((a, b) => b.rank - a.rank || (a.e.order ?? 100) - (b.e.order ?? 100));
    const out = [];
    let left = maxChars;
    for (const { e } of ranked) {
        const content = e.content.trim();
        if (content.length > left) continue; // 큰 항목은 건너뛰고 들어갈 만한 것을 찾는다
        out.push(content);
        left -= content.length;
    }
    if (!out.length && ranked.length) out.push(clip(ranked[0].e.content, maxChars));
    return out;
}

export function clip(text, max) {
    const t = String(text ?? '').trim();
    return t.length > max ? `${t.slice(0, max)}…` : t;
}

function shuffle(list, rnd) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/** 가장 오래전에 쓴 것(또는 안 쓴 것)부터 n개를 고른다. 동률은 무작위. */
export function pickLeastRecent(pool, used, n, rnd = Math.random) {
    const order = shuffle(pool, rnd).sort((a, b) => used.lastIndexOf(a) - used.lastIndexOf(b));
    return Array.from({ length: n }, (_, i) => order[i % order.length]);
}

/** history: 오래된 것 → 최신 순서. 자리가 모자라면 유저 이야기, RP 사건, 캠퍼스 일상 순으로 채운다. */
export function makeSlots(history, count, { user, rp }, rnd = Math.random) {
    const used = key => history.map(h => h[key]).filter(Boolean);
    const users = Math.min(user, count);
    const rps = Math.min(rp, count - users);
    const pick = (kind, pool, n) => pickLeastRecent(pool, used('topic'), n, rnd).map(topic => ({ kind, topic }));
    const topics = [
        ...pick('유저 이야기', USER_ANGLES, users),
        ...pick('RP 연결', RP_ANGLES, rps),
        ...pick('캠퍼스 일상', TOPICS, count - users - rps),
    ];
    const formats = pickLeastRecent(FORMATS, used('format'), count, rnd);
    const writers = pickLeastRecent(WRITERS, used('writer'), count, rnd);
    const witnesses = pickLeastRecent(RP_WITNESSES, used('writer'), count, rnd);
    return shuffle(topics, rnd).map((t, i) => ({
        ...t, format: formats[i], writer: t.kind === 'RP 연결' ? witnesses[i] : writers[i],
    }));
}

export function buildPrompt(template, { slots, history, comments, ...values }) {
    const vars = {
        ...values,
        count: String(slots.length),
        concept: values.concept || '따로 정해지지 않음. 세계관에 어울리는 익명 게시판 형태로 알아서 정한다.',
        world: values.world || '정보 없음',
        chat: values.chat || '아직 대화 없음',
        history: history.length ? history.map(h => `- ${clip(h.gist || h.title, 45)}`).join('\n') : '없음',
        slots: slots.map((s, i) =>
            `${i + 1}. [${s.kind}] 글감: ${s.topic.replaceAll('{{user}}', () => values.user)} / 형식: ${s.format} / 작성자: ${s.writer}`).join('\n'),
        comments: comments > 0
            ? `글마다 댓글 ${comments}개 안팎, 대부분 한 문장. 반박, 농담, 의심, "나도 봤다"를 섞는다. ${COMMENT_FORMAT}`
            : '댓글은 쓰지 않고 comments 태그를 비워 둔다.',
    };
    // 한 번에 치환해서, 채팅 내용에 들어 있는 {{...}}가 다시 치환되지 않게 한다.
    return template.replace(/\{\{(\w+)\}\}/g, (m, k) => Object.hasOwn(vars, k) ? vars[k] : m);
}

const field = (block, name) =>
    block.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, 'i'))?.[1].trim() ?? '';

/** 모델이 "OP | OP | 내용"처럼 이름을 두 번 쓴 것을 정리한다. */
export function splitSpeaker(author, text) {
    const m = text.match(/^([^|\n]{1,40}?)\s*\|\s*(\S[\s\S]*)$/);
    const again = m?.[1].trim().toLowerCase();
    if (!m || !(again === 'op' || again === author.toLowerCase())) return { author, text };
    return { author: /^(닉네임|답글|댓글)$/.test(author) ? m[1].trim() : author, text: m[2] };
}

/** 댓글 줄을 읽는다. "->"로 시작하는 줄은 바로 위 댓글의 답글로 묶는다. */
export function parseComments(text) {
    const out = [];
    for (const raw of String(text ?? '').split('\n')) {
        const line = raw.trim().replace(/^[-*•]\s+/, '');
        const isReply = /^(?:-+>|→|↳|└|ㄴ|>)/.test(line);
        const body = line.replace(/^(?:-+>|→|↳|└|ㄴ|>)\s*/, '');
        const i = body.indexOf('|');
        if (i < 1 || !body.slice(i + 1).trim()) continue;
        const cm = { ...splitSpeaker(body.slice(0, i).trim(), body.slice(i + 1).trim()), replies: [] };
        if (isReply && out.length) out.at(-1).replies.push(cm);
        else out.push(cm);
    }
    return out;
}

const commentBlock = text => text.match(/<comments>([\s\S]*?)(?:<\/comments>|<\/post>|$)/i)?.[1];

export function parseReaction(text) {
    const clean = stripThinking(text);
    return parseComments(commentBlock(clean) ?? clean);
}

const stripThinking = text => String(text ?? '').replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, '');

/** 응답이 중간에 잘려도 본문까지 완성된 글은 살린다. */
export function parsePosts(text) {
    return stripThinking(text).split(/(?=<post\b)/i).filter(b => /^<post\b/i.test(b)).map(block => {
        return {
            n: Number(block.match(/^<post[^>]*\bn\s*=\s*["']?(\d+)/i)?.[1]) || 0,
            title: field(block, 'title'),
            author: field(block, 'author') || '익명',
            tag: field(block, 'tag').replace(/^\[|\]$/g, ''),
            gist: field(block, 'gist'),
            body: field(block, 'body'),
            comments: parseComments(commentBlock(block)),
        };
    }).filter(p => p.title && p.body);
}

const DATE_LINE = /\d{4}\s*[-./년]\s*\d{1,2}\s*[-./월]\s*\d{1,2}|\d{1,2}\s*월\s*\d{1,2}\s*일|\bday\s*\d+\b|\b(?:january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec)\.?\s+\d{1,2}(?:st|nd|rd|th)?\b|\b\d{1,2}(?:st|nd|rd|th)?\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\b/i;

/** 상태창의 날짜는 채팅을 줄이는 과정에서 빠질 수 있어, 날짜가 적힌 마지막 줄을 따로 찾는다. */
export function findDateClue(messages, lookback = 30) {
    const list = messages.filter(m => !m.is_system && m.mes).slice(-lookback).reverse();
    for (const [ago, m] of list.entries()) {
        const lines = m.mes.replace(/<(think(?:ing)?|style|script)\b[\s\S]*?<\/\1>/gi, '').replace(/<[^>]*>/g, ' ').split('\n');
        const line = lines.findLast(l => DATE_LINE.test(l));
        if (line) {
            const at = Math.max(0, line.search(DATE_LINE) - 20);
            return `"${line.slice(at, at + 80).trim()}" (${ago ? `${ago}개 전 메시지` : '마지막 메시지'})`;
        }
    }
    return '';
}

/** 직접 고친 프롬프트에서도 작동하도록 프롬프트 끝에 따로 붙인다. */
export const dayTask = (previous, clue) => `

[RP 날짜]
지난번 기록: ${previous || '없음'}
날짜 단서: ${clue || '없음'}
글보다 먼저 맨 첫 줄에 <day changed="yes 또는 no">날짜</day>를 출력한다. [최근 이야기]의 마지막 장면이 며칠인지 짧게 적는다(예: 6월 12일). 회상이나 약속에 나온 날짜는 무시한다. 날짜를 알 수 없으면 Day 1부터 세고 밤이 지나 다음 날이 되었을 때만 늘린다. 지난번 기록과 같은 날이면 그 표기를 그대로 적고 no, 다른 날이 되었으면 yes. 확실하지 않으면 no.`;

/** 날이 확실히 바뀐 경우에만 changed가 true다. */
export function parseDay(text, previous) {
    const m = stripThinking(text).match(/<day\b([^>]*)>([^<]{1,60})<\/day>/i);
    const day = m?.[2].trim() ?? '';
    if (!day) return { day: previous || '', changed: false };
    if (!previous) return { day, changed: false };
    const plain = x => x.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
    const changed = /changed\s*=\s*["']?yes\b/i.test(m[1]) && plain(day) !== plain(previous);
    return { day: changed ? day : previous, changed };
}

/** 날이 바뀌면 스크랩한 글만 남기고 지난 글로 표시한다. 스크랩을 푼 지난 글도 이때 지운다. */
export function keepPosts(posts, { day, changed }, max) {
    const kept = posts.filter(p => p.scrapped || !(changed || p.past));
    for (const p of kept) {
        if (changed) p.past = true;
        else if (!p.past) p.day ??= day;
    }
    let room = max;
    return kept.filter(p => p.scrapped || room-- > 0);
}

const STOPWORDS = new Set(('the and for that this with was were are but not you your his her him she they them their its has have had '
    + 'just from who what when why how all out about into than then there been did does got get like one some our can will would').split(' '));

/** 영어는 단어, 한글 등은 두 글자 단위로 나눈다. 영어를 글자로 나누면 무관한 글도 비슷하게 나온다. */
function tokens(s) {
    const t = String(s ?? '').toLowerCase().replace(/['’]/g, '');
    const set = new Set((t.match(/[a-z0-9]+/g) ?? []).filter(w => w.length > 2 && !STOPWORDS.has(w)));
    const rest = t.replace(/[a-z0-9]/g, '').replace(/[^\p{L}\p{N}]/gu, '');
    for (let i = 0; i < rest.length - 1; i++) set.add(rest.slice(i, i + 2));
    return set;
}

/** 두 문장의 겹침 정도, 0~1 */
export function similarity(a, b) {
    const x = tokens(a), y = tokens(b);
    if (!x.size || !y.size) return 0;
    let same = 0;
    for (const g of x) if (y.has(g)) same++;
    return 2 * same / (x.size + y.size);
}

export function isDuplicate(post, others) {
    return others.some(o =>
        similarity(post.title, o.title) >= 0.7
        || similarity(post.gist, o.gist) >= 0.6
        || similarity(post.body, o.body) >= 0.5);
}

/** 채팅 메시지에서 HTML, 코드 블록, 생각 태그를 걷어낸다. */
export function cleanMessage(text) {
    return String(text ?? '')
        .replace(/<(think(?:ing)?|style|script)\b[\s\S]*?<\/\1>/gi, '')
        .replace(/```[\s\S]*?```/g, '')
        .replace(/<\/?[a-z][^>]*>/gi, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

/** 최신 메시지부터 글자 수 한도까지 담는다. */
export function buildChatLog(messages, maxMessages, maxChars, maxEach = Infinity) {
    const out = [];
    let size = 0;
    for (const m of messages.filter(m => !m.is_system && m.mes).slice(-maxMessages).reverse()) {
        const text = clip(cleanMessage(m.mes), maxEach);
        if (!text) continue;
        const line = `${m.name}: ${text}`;
        if (size + line.length > maxChars) {
            if (!out.length) out.unshift(line.slice(-maxChars));
            break;
        }
        out.unshift(line);
        size += line.length;
    }
    return out.join('\n\n');
}
