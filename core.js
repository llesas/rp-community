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

export const DEFAULT_CONCEPT = `DK University 학생들이 몰래 운영하는 비공식 익명 가십 플랫폼. 소문, 반쪽짜리 진실, 파티 유출담, 연애와 스캔들, 조롱이 올라온다. 학교는 존재를 인정하지 않고, 필요하면 글을 묻어 버린다. 겉으로는 품위 있는 명문대지만 여기서는 특권, 위선, 레거시와 장학생의 격차가 그대로 드러난다.`;

export const LANGUAGES = {
    en: '모든 글을 영어로 쓴다. 영어가 모국어인 미국 대학생이 폰으로 친 글이어야 한다. 이 지시문의 한국어를 번역한 티가 나면 안 된다. gist만 한국어로 쓴다.',
    ko: '모든 글을 한국어로 쓰되, 영미권 익명 게시판 글을 한국어로 맛깔나게 옮긴 느낌을 낸다. 한국 커뮤니티 특유의 말투(ㅋㅋ, ㅠㅠ, ~함/~음 체, 형들, 글쓴이, 추천, 눈팅)는 쓰지 않는다. 대신 건조한 비꼼, 과장된 선언, 자조를 살리고 OP, Spotted, EDIT, PSA 같은 표현은 영어 그대로 둔다. 영어 문장 구조를 직역한 어색한 문장은 피한다.',
};

export const DEFAULT_TEMPLATE = `당신은 아래 세계 안에 실제로 있는 익명 가십 게시판 "{{board}}"의 글을 쓴다. 서로 다른 학생 여러 명이 되어 써라.

[게시판 콘셉트]
{{concept}}

[언어]
{{language}}

[말투]
- Yik Yak, 대학 Confessions 페이지, Reddit 같은 영미권 익명 커뮤니티의 말투를 따른다.
- 건조한 농담, 비꼼, 과장, 뜬금없는 솔직함을 쓴다. 예의 바른 설명문이나 기사처럼 쓰지 않는다.
- 슬랭은 글마다 많아야 한두 개만 쓴다. 모든 글이 같은 유행어를 쓰면 가짜 티가 난다. 이모지도 드물게 쓴다.
- 사람마다 다르게 쓴다. 전부 소문자인 사람, 문장부호를 다 지키는 사람, 한 문장을 끝없이 잇는 사람이 섞인다.

[세계와 인물]
{{world}}

[최근 이야기]
{{chat}}

[이미 다룬 내용]
{{history}}

[이번에 쓸 글: {{count}}개]
{{slots}}

[규칙]
1. 배정된 번호마다 글을 하나씩 쓴다. 글감은 이 세계의 장소, 신분, 제도에 맞게 구체화한다.
2. "이미 다룬 내용"과 소재, 상황, 결말이 같은 글은 표현만 바꿔도 중복이다. 이번에 쓰는 글끼리도 겹치면 안 된다. 같은 사건은 그 뒤에 새로 벌어진 일이 있을 때만 다시 다룬다.
3. 이 게시판의 중심은 목격담이다. 목격담에는 언제, 어디서, 무엇을 봤는지와 눈에 남은 작은 디테일 하나를 넣는다.
   [볼 수 있는 것만 쓰기] 최근 이야기는 당신만 보는 자료이고, 작성자는 읽지 못했다. 본문을 쓰기 전에 작성자가 그때 어디에 있었고 무엇을 보거나 들을 수 있었는지 seen에 적고, 본문에는 그 범위 안의 일만 쓴다.
   - 쓸 수 없는 것: 닫힌 방이나 단둘이 있던 자리에서 생긴 일, 속마음과 서술문의 설명, 문자나 통화 내용, 귓속말, 본인들만 아는 비밀과 과거.
   - 비공개 장면뿐이라면 밖에서 보일 만한 부분만 쓴다. 예: 같이 들어가는 모습, 따로 나오는 모습, 나중의 표정이나 옷차림.
   - 모르는 부분은 모른다고 하거나 틀리게 추측한다. 비공개 사실을 추측이라며 정확히 맞히지 않는다. 댓글도 같은 제한을 받는다.
4. 글의 종류를 지킨다.
- "유저 이야기": {{user}}가 주인공이다. 인물 설정의 외모, 소속, 신분과 최근 이야기에 맞춘다. 수업, 식당, 도서관에서 봤다는 정도의 사소한 목격은 새로 지어내도 된다. 최근 이야기와 어긋나거나 줄거리를 바꿀 만한 큰 사건, 근거 없는 연애 상대는 지어내지 않는다. 설정에 없는 성별이나 외모는 단정하지 않는다. 호감, 호기심, 질투, 무관심을 섞고 칭찬만 하지 않는다.
- "RP 연결": 최근 이야기에서 실제로 벌어진 일을 주변 사람의 시선으로 쓴다. {{user}}, {{char}}, 사건 당사자는 작성자가 될 수 없다. 과장하거나 잘못 짚어도 되지만 없던 사건을 만들지 않는다.
- "캠퍼스 일상": {{user}}와 {{char}}를 등장시키지 않는다. 이름 없는 학생이나 이니셜로 쓴다.
5. {{user}}나 {{char}}를 가리킬 때는 이름을 다 쓰기보다 이니셜, 외모, 소속, 별명처럼 알 사람은 아는 방식으로 쓴다.
6. 캠퍼스는 늘 깨끗하고 고급스럽다. 낡거나 더러운 곳이 나오면 그 자체가 스캔들이다. 차별은 종족보다 돈, 집안, 영향력에서 나온다.
7. 설정집 문장을 그대로 옮기거나 세계관을 설명하지 않는다. 학생에게는 당연한 일이다. 교훈으로 끝내지 않는다.
8. {{comments}}

[출력 형식]
아래 형식만 출력한다. 설명이나 코드 블록은 붙이지 않는다. gist에는 누가 무엇을 했고 어떻게 됐는지를 한 문장으로 적는다.
<post n="번호">
<seen>작성자가 있던 곳과 직접 보거나 들은 것, 한국어 한 줄 (게시판에는 안 보임)</seen>
<title>제목</title>
<author>영어 익명 닉네임 (글마다 다르게)</author>
<tag>Spotted, Tea, Confession, Overheard, Rant, PSA, Hot Take 중 하나</tag>
<gist>소재 한 줄 요약</gist>
<body>본문</body>
<comments>
닉네임 | 댓글
</comments>
</post>`;

const COMMENT_FORMAT = '한 줄에 하나씩 "닉네임 | 댓글"로 쓴다. 특정 댓글에 대한 답글은 그 댓글 바로 아랫줄에 "-> 닉네임 | 답글"로 쓴다. 답글은 자연스러운 곳에만 달고, 글쓴이의 답글은 닉네임을 OP로 쓴다.';

/** 유저가 쓴 댓글에 대한 반응. 유저가 썼다는 사실은 AI에게도 알리지 않는다. */
export const REACTION_TEMPLATE = `당신은 아래 세계 안에 있는 익명 가십 게시판 "{{board}}"의 이용자 여러 명이 되어 댓글을 쓴다.

[게시판 콘셉트]
{{concept}}

[언어]
{{language}}
상대가 다른 언어로 썼어도 알아듣고 위 언어로 답한다.

[세계와 인물]
{{world}}

[최근 이야기]
{{chat}}

[게시글]
{{thread}}

[할 일]
{{task}}

[규칙]
1. Yik Yak이나 Reddit 같은 영미권 익명 커뮤니티 말투로, 대부분 한 문장으로 짧게 쓴다. 비꼼, 농담, 공감, 의심, 딴소리를 섞고 모두 친절하게 굴지 않는다.
2. 상대가 실제로 쓴 말에 반응한다. 이미 있는 댓글을 되풀이하지 않는다.
3. 최근 이야기는 당신만 보는 자료다. 이용자들은 공개된 곳에서 보거나 들을 수 있는 것만 안다. 둘만의 일, 속마음, 비밀을 말하거나 추측이라며 정확히 맞히지 않는다. 익명 글쓴이가 누구인지도 모른다.
4. 이미 나온 닉네임이 다시 말할 때는 같은 닉네임과 같은 태도를 유지한다. 처음 나오는 사람은 새 영어 닉네임을 쓴다.

[출력 형식]
아래 형식만 출력한다.
<comments>
닉네임 | 댓글
</comments>`;

export const replyTask = (name, text) => `${name}이(가) 방금 쓴 "${text}"에 달릴 답글을 1~2개 쓴다. 한 줄에 하나씩 "닉네임 | 답글"로 쓴다. 그 대화에 있던 사람이나 글쓴이(OP)가 답하는 것이 자연스러우면 그렇게 한다. ${name}이(가) 되어 쓰지는 않는다.`;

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
        history: history.length ? history.map(h => `- ${h.title}: ${h.gist}`).join('\n') : '없음',
        slots: slots.map((s, i) =>
            `${i + 1}. [${s.kind}] 글감: ${s.topic.replaceAll('{{user}}', () => values.user)} / 형식: ${s.format} / 작성자: ${s.writer}`).join('\n'),
        comments: comments > 0
            ? `글마다 댓글을 ${comments}개 안팎으로 단다. 동의만 하지 말고 비꼼, 반박, 짧은 농담, 의심, "나도 봤다" 같은 추가 목격, OP의 답글을 섞는다. 대부분 한 문장으로 짧게 쓴다. ${COMMENT_FORMAT}`
            : '댓글은 쓰지 않고 comments 태그를 비워 둔다.',
    };
    // 한 번에 치환해서, 채팅 내용에 들어 있는 {{...}}가 다시 치환되지 않게 한다.
    return template.replace(/\{\{(\w+)\}\}/g, (m, k) => Object.hasOwn(vars, k) ? vars[k] : m);
}

const field = (block, name) =>
    block.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, 'i'))?.[1].trim() ?? '';

/** 댓글 줄을 읽는다. "->"로 시작하는 줄은 바로 위 댓글의 답글로 묶는다. */
export function parseComments(text) {
    const out = [];
    for (const raw of String(text ?? '').split('\n')) {
        const line = raw.trim().replace(/^[-*•]\s+/, '');
        const isReply = /^(?:-+>|→|↳|└|ㄴ|>)/.test(line);
        const body = line.replace(/^(?:-+>|→|↳|└|ㄴ|>)\s*/, '');
        const i = body.indexOf('|');
        if (i < 1 || !body.slice(i + 1).trim()) continue;
        const cm = { author: body.slice(0, i).trim() || '익명', text: body.slice(i + 1).trim(), replies: [] };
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
export function buildChatLog(messages, maxMessages, maxChars) {
    const out = [];
    let size = 0;
    for (const m of messages.filter(m => !m.is_system && m.mes).slice(-maxMessages).reverse()) {
        const text = cleanMessage(m.mes);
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
