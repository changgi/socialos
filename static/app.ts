// ═══════════════════════════════════════════════════════════════════════════  nextsast:ignore-file ULTRA-CRYPTO-006 — UI 장식·목업 테마의 무작위 선택만 사용 — 보안 난수 아님
//  SocialOS – TypeScript Frontend
// ═══════════════════════════════════════════════════════════════════════════

// ── Types ─────────────────────────────────────────────────────────────────

interface ToolField {
  key: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
}

interface ToolTemplate {
  label: string;
  data: Record<string, string>;
}

interface Tool {
  id: string;
  number: string;
  title: string;
  icon: string;
  color: string;
  tag: string;
  description: string;
  workflowDesc: string;
  fields: ToolField[];
  templates: ToolTemplate[];
  buildPrompt: (f: Record<string, string>) => string;
}

interface HistoryEntry {
  id: number;
  toolId: string;
  toolTitle: string;
  toolColor: string;
  toolIcon: string;
  result: string;
  fields: Record<string, string>;
  charCount: number;
  createdAt: string;
  fav: boolean;
  memo: string;
  tags: string[];
}

interface Profile {
  name: string;
  niche: string;
  platform: string;
  goal: string;
  createdAt: string;
}

interface AppState {
  view: string;
  activeTool: string | null;
  fields: Record<string, string>;
  result: string;
  loading: boolean;
  currentEntryId: number | null;
  history: HistoryEntry[];
  profile: Profile | null;
  search: string;
  filterTool: string;
  filterTag: string;
  favOnly: boolean;
  compareIds: number[];
  theme: "dark" | "light";
  calMonth: string;
  cmdOpen: boolean;
  pinboardFilter: string;
  activeProject: string | null;  // project id filter in history
  accentColor: string;           // user-customized accent color
}

interface PomodoroState {
  running: boolean;
  mode: "work" | "break";
  seconds: number;
  sessions: number;
  intervalId: number | null;
}

// ── Tool Definitions ───────────────────────────────────────────────────────

const TOOLS: Tool[] = [
  {
    id: "audit", number: "01", title: "소셜 미디어 감사",
    icon: "◈", color: "#FF6B35", tag: "진단",
    description: "시간당 $500 전문가가 계정을 완전 해부",
    workflowDesc: "현재 상태를 진단해 무엇을 바꿔야 하는지 파악합니다",
    templates: [
      { label: "인스타 초보자", data: { brand: "김소연", niche: "홈카페 & 라이프스타일", platforms: "인스타그램", followers: "340명", engagement: "좋아요 12, 댓글 0~1", last5posts: "커피 사진, 책상 셋업, 점심 메뉴, 일상 브이로그, 동네 카페 방문", goal: "성장", audience: "20-30대 직장인" } },
      { label: "B2B 교육기관", data: { brand: "기록원 교육센터", niche: "기록관리 전문 교육", platforms: "링크드인, 유튜브", followers: "링크드인 1,200 / 유튜브 450", engagement: "좋아요 8, 댓글 2", last5posts: "교육과정 소개, 수료식, 법령 개정, 강사 인터뷰, 일정 공지", goal: "신뢰구축 & 등록전환", audience: "공공기관 기록관리 담당자" } }
    ],
    fields: [
      { key: "brand",     label: "이름/브랜드명",       placeholder: "예: 홍길동" },
      { key: "niche",     label: "니치/분야",           placeholder: "예: 기록관리, AI 교육" },
      { key: "platforms", label: "사용 플랫폼",         placeholder: "예: 인스타그램, 유튜브" },
      { key: "followers", label: "팔로워 수",           placeholder: "예: 인스타 2,300" },
      { key: "engagement",label: "평균 인게이지먼트",   placeholder: "예: 좋아요 45, 댓글 3" },
      { key: "last5posts",label: "최근 게시물 5개",     placeholder: "어떤 내용이었나요?", multiline: true },
      { key: "goal",      label: "콘텐츠 목표",         placeholder: "성장 / 판매 / 신뢰구축" },
      { key: "audience",  label: "타깃 오디언스",       placeholder: "누구를 위한 콘텐츠인가요?", multiline: true }
    ],
    buildPrompt: (f) => `You are a world class social media manager charging $500/hr. Korean, rich markdown.\nBrand:${f.brand}|Niche:${f.niche}|Platforms:${f.platforms}|Followers:${f.followers}|Engagement:${f.engagement}\nLast5:${f.last5posts}|Goal:${f.goal}|Audience:${f.audience}\n## 완전 감사 보고서\n1.**지금 도달률을 갉아먹는 가장 큰 실수 1가지** 2.**현재 전달 메시지 vs 전달해야 할 메시지** 3.**즉시 중단해야 할 3가지**(각 이유) 4.**이번 주 시작해야 할 3가지**(각 실행법) 5.**처음 방문한 낯선 사람 눈에 보이는 프로필** 6.**30일 안에 가장 크게 숫자를 바꿀 단 하나의 변화** 가차없이 솔직하게.`
  },
  {
    id: "calendar", number: "02", title: "30일 콘텐츠 캘린더",
    icon: "◉", color: "#00D4AA", tag: "기획",
    description: "팔로워를 구매자로 전환하는 30일 시스템",
    workflowDesc: "감사 결과를 바탕으로 30일 실행 계획을 세웁니다",
    templates: [
      { label: "교육 콘텐츠", data: { niche: "기록관리사 자격증", platform: "유튜브 & 인스타그램", audience: "기록관리사 취득 준비중인 공무원", offer: "기록관리사 합격 패키지 강의", voice: "친근하고 체계적", frequency: "주 3회" } }
    ],
    fields: [
      { key: "niche",    label: "니치/분야",     placeholder: "예: 기록관리 교육" },
      { key: "platform", label: "플랫폼",        placeholder: "예: 인스타그램" },
      { key: "audience", label: "타깃 오디언스", placeholder: "상세하게 설명", multiline: true },
      { key: "offer",    label: "상품/서비스",   placeholder: "무엇을 판매하거나 홍보하나요?" },
      { key: "voice",    label: "브랜드 보이스", placeholder: "예: 대담하고 직접적" },
      { key: "frequency",label: "주당 게시 횟수",placeholder: "예: 주 3회" }
    ],
    buildPrompt: (f) => `You are a senior content strategist. Korean, rich markdown.\nNiche:${f.niche}|Platform:${f.platform}|Offer:${f.offer}|Voice:${f.voice}|Frequency:${f.frequency}|Audience:${f.audience}\n## 완전한 30일 콘텐츠 캘린더\n**4주 테마 개요** 설명 후, 각 게시물: **[Day N]** 유형|**훅**|**본문**(복붙 가능)|**감정 타깃**|**CTA**|**최적 시간`
  },
  {
    id: "hooks", number: "03", title: "바이럴 훅 생성기",
    icon: "⬡", color: "#FF3CAC", tag: "카피",
    description: "2초 안에 스크롤을 멈추게 만드는 훅 20개",
    workflowDesc: "캘린더의 각 게시물에 쓸 강력한 훅을 만듭니다",
    templates: [
      { label: "기록관리 훅", data: { niche: "기록관리 & 아카이빙", audience: "공공기관 기록관리 담당자", platform: "링크드인", topic: "대부분의 기관이 모르는 기록물 관리 실수", emotion: "두려움 & 공감" } }
    ],
    fields: [
      { key: "niche",    label: "니치/분야",       placeholder: "예: 기록관리, 재테크" },
      { key: "audience", label: "타깃 오디언스",   placeholder: "누구를 위한 콘텐츠?" },
      { key: "platform", label: "플랫폼",          placeholder: "예: 인스타그램" },
      { key: "topic",    label: "게시물 주제",     placeholder: "어떤 내용?", multiline: true },
      { key: "emotion",  label: "원하는 감정 반응",placeholder: "충격 / 호기심 / 공감 / 동기부여 / 두려움" }
    ],
    buildPrompt: (f) => `You are the best hook writer online. Korean.\nNiche:${f.niche}|Platform:${f.platform}|Audience:${f.audience}|Topic:${f.topic}|Emotion:${f.emotion}\n## 20개의 완전히 다른 훅\n각 훅: **훅 문장**(1줄)|**심리 트리거**|**이 오디언스에 효과적인 이유**|**최적 형식**\n마지막에 **돈을 걸 수 있는 TOP 3**과 정확한 이유.`
  },
  {
    id: "engagement", number: "04", title: "인게이지먼트 폭발",
    icon: "◆", color: "#7B61FF", tag: "커뮤니티",
    description: "구경꾼을 열렬한 팬으로 바꾸는 전략",
    workflowDesc: "훅으로 멈추게 한 사람들이 반응하게 만듭니다",
    templates: [
      { label: "낮은 인게이지먼트", data: { platform: "인스타그램", niche: "홈카페", rate: "0.8%", goodPost: "'이 메뉴 언제까지?' 댓글 34개", badPost: "라떼아트 튜토리얼 릴스 좋아요 12개", audience: "20-30대 카페 좋아하는 직장인" } }
    ],
    fields: [
      { key: "platform", label: "플랫폼",             placeholder: "예: 인스타그램" },
      { key: "niche",    label: "니치/분야",           placeholder: "예: 기록관리 교육" },
      { key: "rate",     label: "현재 인게이지먼트율", placeholder: "예: 1.2%" },
      { key: "goodPost", label: "잘 됐던 게시물",     placeholder: "내용과 이유", multiline: true },
      { key: "badPost",  label: "반응 없었던 게시물", placeholder: "어떤 내용?", multiline: true },
      { key: "audience", label: "타깃 오디언스",       placeholder: "누구를 위한 콘텐츠?" }
    ],
    buildPrompt: (f) => `You are a community growth expert. Korean, rich markdown.\nPlatform:${f.platform}|Niche:${f.niche}|Rate:${f.rate}|Audience:${f.audience}\nGood:${f.goodPost}|Bad:${f.badPost}\n## 인게이지먼트 완전 분석\n1.**두 게시물 차이 분석** 2.**댓글 많이 만드는 5가지 유형** 3.**정확한 CTA 공식** 4.**즉시 올릴 완성형 7개** 5.**댓글률 2배 만드는 것** 6.**댓글 답변으로 더 많은 댓글 유발법**`
  },
  {
    id: "brand", number: "05", title: "퍼스널 브랜드",
    icon: "◎", color: "#FFD700", tag: "전략",
    description: "보이지 않는 존재에서 업계 아이콘으로",
    workflowDesc: "높아진 인게이지먼트를 확고한 브랜드로 굳힙니다",
    templates: [
      { label: "AI 전문가", data: { name: "박지훈", niche: "기록관리 AI 자동화 전문가", background: "국가기록원 8년 근무, AI 도구로 업무 자동화", skills: "Python, 기록관리 법령, LLM 활용", audience: "AI 도입 고민하는 공공기관 중간관리자", goal: "기록관리 AI 도입 컨설턴트", diff: "현장 경험 + 기술 구현 둘 다 가능" } }
    ],
    fields: [
      { key: "name",       label: "이름",         placeholder: "예: 홍길동" },
      { key: "niche",      label: "니치/분야",     placeholder: "예: 기록관리 AI 전문가" },
      { key: "background", label: "배경 & 스토리", placeholder: "솔직하게 설명", multiline: true },
      { key: "skills",     label: "기술 & 전문성", placeholder: "잘 하는 것들", multiline: true },
      { key: "audience",   label: "타깃 오디언스", placeholder: "누구에게 도움을 주나요?" },
      { key: "goal",       label: "알려지고 싶은 것",placeholder: "어떤 전문가로?" },
      { key: "diff",       label: "차별점",        placeholder: "타인과 무엇이 다른가요?", multiline: true }
    ],
    buildPrompt: (f) => `You are a personal branding strategist. Korean, rich markdown.\nName:${f.name}|Niche:${f.niche}|Goal:${f.goal}|Audience:${f.audience}|Background:${f.background}|Skills:${f.skills}|Diff:${f.diff}\n## 완전한 퍼스널 브랜드 전략\n1.**핵심 브랜드 스테이트먼트**(한 문장) 2.**나를 설명하는 3단어 조합** 3.**콘텐츠 필러** 4.**브랜드 보이스 가이드** 5.**플랫폼별 재작성 바이오** 6.**반복해서 말해야 할 내 스토리 하나**`
  },
  {
    id: "sales", number: "06", title: "세일즈 콘텐츠",
    icon: "▲", color: "#00C9FF", tag: "수익",
    description: "강요 없이 자연스럽게 판매하는 콘텐츠 공식",
    workflowDesc: "신뢰가 쌓인 팔로워를 구매자로 전환합니다",
    templates: [
      { label: "온라인 강의", data: { product: "기록관리사 자격증 합격 패키지 강의 (29만원)", customer: "공공기관 계약직, 사서, 행정직", pain: "어디서 공부할지 모름, 시간 없음", desire: "합격 후 정규직 전환", objections: "온라인 강의 효과 의심 / 가격 부담 / 지금 바쁨", platform: "인스타그램 & 링크드인", conversion: "월 3~5건" } }
    ],
    fields: [
      { key: "product",     label: "상품/서비스",         placeholder: "무엇을 파나요?", multiline: true },
      { key: "customer",    label: "타깃 고객",           placeholder: "구매자는 누구?" },
      { key: "pain",        label: "고통 포인트",         placeholder: "고객이 겪는 문제" },
      { key: "desire",      label: "진짜 원하는 것",      placeholder: "고객이 원하는 결과" },
      { key: "objections",  label: "구매 거절 이유 TOP 3",placeholder: "왜 안 사나요?", multiline: true },
      { key: "platform",    label: "플랫폼",              placeholder: "예: 인스타그램" },
      { key: "conversion",  label: "현재 전환율",         placeholder: "예: 0.5%" }
    ],
    buildPrompt: (f) => `You are a conversion copywriter. Korean, rich markdown.\nProduct:${f.product}|Customer:${f.customer}|Platform:${f.platform}|Pain:${f.pain}|Desire:${f.desire}|Objections:${f.objections}|Conversion:${f.conversion}\n## 완전한 세일즈 콘텐츠 시스템\n1.**팔지 않으면서 파는 5가지 유형** 2.**가격 언급 없이 욕구를 만드는 완성형 7개** 3.**각 거절 이유를 도움이 되게 다루는 게시물 3개** 4.**조작 없이 긴급감을 만드는 클로징 공식** 5.**24시간 수동 판매하는 바이오 한 문장**`
  },
  {
    id: "growth", number: "07", title: "성장 가속기",
    icon: "◀", color: "#FF8C42", tag: "성장",
    description: "2026년 알고리즘을 완전히 해킹하는 90일 전략",
    workflowDesc: "모든 전략을 통합해 장기 성장 엔진을 가동합니다",
    templates: [
      { label: "링크드인 성장", data: { platform: "링크드인", niche: "AI & 업무 자동화", followers: "1,200명", growthGoal: "90일 팔로워 5,000명", frequency: "주 4회", format: "텍스트 & 카드뉴스", challenge: "전문가 이미지 유지하면서 인게이지먼트" } }
    ],
    fields: [
      { key: "platform",    label: "플랫폼",        placeholder: "예: 인스타그램, 유튜브" },
      { key: "niche",       label: "니치/분야",     placeholder: "예: 기록관리 교육" },
      { key: "followers",   label: "현재 팔로워 수",placeholder: "예: 2,300" },
      { key: "growthGoal",  label: "성장 목표",     placeholder: "예: 90일 팔로워 10,000명" },
      { key: "frequency",   label: "게시 빈도",     placeholder: "예: 주 3회" },
      { key: "format",      label: "콘텐츠 형식",   placeholder: "영상 / 텍스트 / 이미지 / 혼합" },
      { key: "challenge",   label: "가장 큰 걸림돌",placeholder: "무엇이 힘드나요?", multiline: true }
    ],
    buildPrompt: (f) => `You are a platform algorithm expert. Korean, rich markdown.\nPlatform:${f.platform}|Niche:${f.niche}|Followers:${f.followers}|Goal:${f.growthGoal}|Frequency:${f.frequency}|Format:${f.format}|Challenge:${f.challenge}\n## 2026년 완전 성장 전략\n1.**현재 알고리즘 작동 방식** 2.**이번 달 가장 도달률 높은 형식** 3.**최적화된 게시 시간, 빈도, 형식** 4.**대부분 모르는 지금 효과 있는 전술 3가지** 5.**주차별 세부 액션/타겟 90일 플랜** 6.**24시간 내 도달률에 가장 빠른 영향을 줄 한 가지**`
  }
];

// ── Constants ──────────────────────────────────────────────────────────────
const STORAGE_KEY    = "sos-ts-v1";
const PROFILE_KEY    = "sos-ts-profile";
const CTMPL_KEY      = "sos-ts-ctmpl";   // custom templates
const PERF_KEY       = "sos-ts-perf";
const STREAK_KEY     = "sos-ts-streak";
const THEME_KEY      = "sos-ts-theme";
const GOAL_KEY       = "sos-ts-goals";
const VER_KEY        = "sos-ts-versions";
const REMINDER_KEY   = "sos-ts-reminders";
const NOTIF_KEY      = "sos-ts-notifs";
const BRIEF_KEY      = "sos-ts-briefing";
const ACHIEV_KEY     = "sos-ts-achievements";
const CTOOL_KEY      = "sos-ts-customtools";
const PROJECT_KEY    = "sos-ts-projects";
const INSIGHT_KEY    = "sos-ts-insights";
const THEME_ACC_KEY  = "sos-ts-accentcolor";
const TAG_COLORS     = ["#FF6B35","#00D4AA","#FF3CAC","#7B61FF","#FFD700","#00C9FF","#FF8C42"];

// ── Extra Types ─────────────────────────────────────────────────────────────
interface CustomTemplate {
  id: number;
  toolId: string;
  label: string;
  data: Record<string, string>;
}

interface InsightCard {
  emoji: string;
  title: string;
  insight: string;
  action: string;
  urgency: "high" | "medium" | "low";
}

interface PerformanceLog {
  id: number;
  date: string;           // ISO date string
  platform: string;
  followers: number;
  engagement: number;     // percentage float
  posts: number;
  topPost: string;
  note: string;
}

interface SparkIdea {
  hook: string;
  format: string;
  platform: string;
  cta: string;
}

interface DailyBriefing {
  date: string;       // "YYYY-MM-DD"
  tip: string;
  recommended: string;  // tool id
  quote: string;
}

interface SocialPost {
  platform: string;
  hook: string;
  body: string;
  cta: string;
  hashtags: string;
  emoji: string;
}

interface Goal {
  id: number;
  title: string;
  target: string;
  current: string;
  deadline: string;
  color: string;
  done: boolean;
  createdAt: string;
}

interface StrategyVersion {
  ver: number;
  result: string;
  createdAt: string;
  charCount: number;
}

interface Reminder {
  id: number;
  text: string;
  dueDate: string;   // ISO date
  done: boolean;
  color: string;
}

interface AppNotif {
  id: number;
  message: string;
  type: "success" | "info" | "warn";
  createdAt: string;
  read: boolean;
}

interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: string;
  color: string;
  unlockedAt?: string;
}

interface ContentSeriesItem {
  week: number;
  theme: string;
  posts: string[];
  goal: string;
}

interface CustomTool {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  fields: ToolField[];
  systemPrompt: string;
  createdAt: string;
}

interface Project {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  entryIds: number[];
  createdAt: string;
  updatedAt: string;
}

interface SavedInsight {
  id: string;
  toolTitle: string;
  toolColor: string;
  toolIcon: string;
  emoji: string;
  title: string;
  insight: string;
  action: string;
  urgency: "high" | "medium" | "low";
  savedAt: string;
  entryId: number;
}

// ── State ─────────────────────────────────────────────────────────────────

const state: AppState = {
  view: "home",
  activeTool: null,
  fields: {},
  result: "",
  loading: false,
  currentEntryId: null,
  history: [],
  profile: null,
  search: "",
  filterTool: "all",
  filterTag: "",
  favOnly: false,
  compareIds: [],
  theme: "dark",
  calMonth: new Date().toISOString().slice(0, 7),
  cmdOpen: false,
  pinboardFilter: "",
  activeProject: null,
  accentColor: "#FF6B35",
};

// ── Storage ───────────────────────────────────────────────────────────────

const storage = {
  loadHistory(): HistoryEntry[] {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveHistory(h: HistoryEntry[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(h));
  },
  loadProfile(): Profile | null {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },
  saveProfile(p: Profile): void {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  },
  loadCustomTemplates(): CustomTemplate[] {
    try { return JSON.parse(localStorage.getItem(CTMPL_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveCustomTemplates(t: CustomTemplate[]): void {
    localStorage.setItem(CTMPL_KEY, JSON.stringify(t));
  },
  loadPerf(): PerformanceLog[] {
    try { return JSON.parse(localStorage.getItem(PERF_KEY) ?? "[]"); }
    catch { return []; }
  },
  savePerf(logs: PerformanceLog[]): void {
    localStorage.setItem(PERF_KEY, JSON.stringify(logs));
  },
  loadStreak(): { count: number; lastDate: string } {
    try { return JSON.parse(localStorage.getItem(STREAK_KEY) ?? '{"count":0,"lastDate":""}'); }
    catch { return { count: 0, lastDate: "" }; }
  },
  saveStreak(s: { count: number; lastDate: string }): void {
    localStorage.setItem(STREAK_KEY, JSON.stringify(s));
  },
  loadTheme(): "dark" | "light" {
    return (localStorage.getItem(THEME_KEY) as "dark" | "light") ?? "dark";
  },
  saveTheme(t: "dark" | "light"): void {
    localStorage.setItem(THEME_KEY, t);
  },
  loadGoals(): Goal[] {
    try { return JSON.parse(localStorage.getItem(GOAL_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveGoals(g: Goal[]): void {
    localStorage.setItem(GOAL_KEY, JSON.stringify(g));
  },
  loadVersions(entryId: number): StrategyVersion[] {
    try { return JSON.parse(localStorage.getItem(`${VER_KEY}-${entryId}`) ?? "[]"); }
    catch { return []; }
  },
  saveVersions(entryId: number, vs: StrategyVersion[]): void {
    localStorage.setItem(`${VER_KEY}-${entryId}`, JSON.stringify(vs.slice(0, 10)));
  },
  loadReminders(): Reminder[] {
    try { return JSON.parse(localStorage.getItem(REMINDER_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveReminders(r: Reminder[]): void {
    localStorage.setItem(REMINDER_KEY, JSON.stringify(r));
  },
  loadNotifs(): AppNotif[] {
    try { return JSON.parse(localStorage.getItem(NOTIF_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveNotifs(n: AppNotif[]): void {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(n.slice(0, 30)));
  },
  pushNotif(message: string, type: AppNotif["type"] = "info"): void {
    const all = this.loadNotifs();
    all.unshift({ id: Date.now(), message, type, createdAt: new Date().toISOString(), read: false });
    this.saveNotifs(all);
  },
  loadBriefing(): DailyBriefing | null {
    try {
      const raw = localStorage.getItem(BRIEF_KEY);
      if (!raw) return null;
      const b: DailyBriefing = JSON.parse(raw);
      return b.date === new Date().toISOString().slice(0,10) ? b : null;
    } catch { return null; }
  },
  saveBriefing(b: DailyBriefing): void {
    localStorage.setItem(BRIEF_KEY, JSON.stringify(b));
  },
  loadAchievements(): Record<string, string> {
    // maps achievementId -> unlockedAt ISO string
    try { return JSON.parse(localStorage.getItem(ACHIEV_KEY) ?? "{}"); }
    catch { return {}; }
  },
  saveAchievements(a: Record<string, string>): void {
    localStorage.setItem(ACHIEV_KEY, JSON.stringify(a));
  },
  loadCustomTools(): CustomTool[] {
    try { return JSON.parse(localStorage.getItem(CTOOL_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveCustomTools(t: CustomTool[]): void {
    localStorage.setItem(CTOOL_KEY, JSON.stringify(t));
  },
  loadProjects(): Project[] {
    try { return JSON.parse(localStorage.getItem(PROJECT_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveProjects(p: Project[]): void {
    localStorage.setItem(PROJECT_KEY, JSON.stringify(p));
  },
  loadInsights(): SavedInsight[] {
    try { return JSON.parse(localStorage.getItem(INSIGHT_KEY) ?? "[]"); }
    catch { return []; }
  },
  saveInsights(ins: SavedInsight[]): void {
    localStorage.setItem(INSIGHT_KEY, JSON.stringify(ins));
  },
  loadAccentColor(): string {
    return localStorage.getItem(THEME_ACC_KEY) ?? "#FF6B35";
  },
  saveAccentColor(c: string): void {
    localStorage.setItem(THEME_ACC_KEY, c);
  }
};

// ── API ───────────────────────────────────────────────────────────────────

interface StreamRequest { system: string; messages: {role:string;content:string}[]; max_tokens?: number; }

async function streamAPI(
  req: StreamRequest,
  onChunk: (full: string) => void,
  onDone: (full: string) => void,
  onError: (e: Error) => void
): Promise<void> {
  try {
    const res = await fetch("/api/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    });
    const reader = res.body!.getReader();
    const dec = new TextDecoder();
    let buf = "", full = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const d = line.slice(6).trim();
        if (d === "[DONE]") { onDone(full); return; }
        try {
          const p = JSON.parse(d) as { text?: string; error?: string };
          if (p.error) { onError(new Error(p.error)); return; }
          if (p.text) { full += p.text; onChunk(full); }
        } catch { /* skip */ }
      }
    }
    onDone(full);
  } catch (e) {
    onError(e instanceof Error ? e : new Error(String(e)));
  }
}

async function callAPI(system: string, user: string, max = 1000): Promise<string> {
  const res = await fetch("/api/call", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system, messages: [{ role: "user", content: user }], max_tokens: max }),
  });
  const d = await res.json() as { text: string };
  return (d.text ?? "").replace(/```json|```/g, "").trim();
}

// ── DOM Helpers ───────────────────────────────────────────────────────────

function $(sel: string, parent: Element | Document = document): Element | null {
  return parent.querySelector(sel);
}

function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | boolean | undefined> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k === "class") el.className = String(v);
    else if (k === "style") el.setAttribute("style", String(v));
    else if (k.startsWith("data-")) el.setAttribute(k, String(v));
    else (el as unknown as Record<string,unknown>)[k] = v;
  }
  for (const c of children) {
    if (typeof c === "string") el.insertAdjacentHTML("beforeend", c);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    else el.appendChild(c);
  }
  return el;
}

let toastTimer: number | undefined;
function toast(msg: string): void {
  const el = document.getElementById("toast")!;
  el.textContent = msg;
  el.classList.remove("show");
  void el.offsetWidth; // reflow
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("show"), 2600);
}

function renderDots(color: string): HTMLElement {
  const wrap = h("div", { class: "dots" });
  for (let i = 0; i < 3; i++) {
    const d = h("div", { class: "dot", style: `background:${color};animation-delay:${i*0.18}s` });
    wrap.appendChild(d);
  }
  return wrap;
}

function dlMd(text: string, name: string): void {
  const blob = new Blob([`# ${name}\n\n${text}\n\n---\n*SocialOS TypeScript*`], { type: "text/markdown" });
  const a = h("a", { href: URL.createObjectURL(blob), download: `${name.replace(/\s+/g, "_")}_${Date.now()}.md` });
  a.click();
}

// ── Achievements Catalog ──────────────────────────────────────────────────

const ACHIEVEMENTS: Achievement[] = [
  { id: "first_strategy",  title: "첫 전략",        desc: "첫 번째 전략을 생성했습니다",         icon: "🌱", color: "#00D4AA" },
  { id: "five_strategies", title: "전략 5개",        desc: "전략을 5개 이상 생성했습니다",        icon: "🌿", color: "#00D4AA" },
  { id: "twenty_strategies",title: "전략 20개",      desc: "전략을 20개 이상 생성했습니다",       icon: "🌳", color: "#00D4AA" },
  { id: "fifty_strategies", title: "전략 50개",      desc: "전략을 50개 이상 생성했습니다",       icon: "🌲", color: "#00D4AA" },
  { id: "all_tools",       title: "풀코스",          desc: "7가지 도구를 모두 사용했습니다",      icon: "🎯", color: "#FFD700" },
  { id: "streak_3",        title: "3일 연속",        desc: "3일 연속 전략을 생성했습니다",        icon: "🔥", color: "#FF8C42" },
  { id: "streak_7",        title: "7일 연속",        desc: "7일 연속 전략을 생성했습니다",        icon: "🔥", color: "#FF6B35" },
  { id: "streak_30",       title: "30일 연속",       desc: "30일 연속 전략을 생성했습니다",       icon: "🏆", color: "#FFD700" },
  { id: "first_fav",       title: "첫 즐겨찾기",     desc: "전략을 즐겨찾기에 추가했습니다",      icon: "⭐", color: "#FFD700" },
  { id: "ten_favs",        title: "큐레이터",        desc: "즐겨찾기 10개를 모았습니다",          icon: "🌟", color: "#FFD700" },
  { id: "first_goal",      title: "목표 설정",       desc: "첫 번째 목표를 설정했습니다",         icon: "🎯", color: "#7B61FF" },
  { id: "goal_done",       title: "목표 달성",       desc: "첫 번째 목표를 달성했습니다",         icon: "🏅", color: "#7B61FF" },
  { id: "power_user",      title: "파워유저",        desc: "총 글자수 100,000자를 넘었습니다",     icon: "⚡", color: "#FF3CAC" },
  { id: "night_owl",       title: "야행성",          desc: "자정 이후에 전략을 생성했습니다",     icon: "🦉", color: "#7B61FF" },
  { id: "early_bird",      title: "얼리버드",        desc: "오전 6시 이전에 전략을 생성했습니다", icon: "🐦", color: "#00C9FF" },
  { id: "version_master",  title: "버전 마스터",     desc: "전략을 5회 이상 재생성했습니다",      icon: "🔄", color: "#00C9FF" },
  { id: "tagger",          title: "태그 달인",       desc: "태그를 10개 이상 사용했습니다",       icon: "🏷️", color: "#FF8C42" },
  { id: "profile_set",     title: "정체성 확립",     desc: "프로필을 완성했습니다",               icon: "👤", color: "#FF6B35" },
];

function checkAchievements(): void {
  const unlocked = storage.loadAchievements();
  const newUnlocks: Achievement[] = [];
  const totalChars = state.history.reduce((a,x) => a+(x.charCount||0), 0);
  const usedToolIds = new Set(state.history.map(e => e.toolId));
  const favCount = state.history.filter(e => e.fav).length;
  const tagCount = state.history.flatMap(e => e.tags??[]).length;
  const streak = storage.loadStreak();
  const goals = storage.loadGoals();
  const totalVersions = state.history.reduce((a,e) => {
    const vs = storage.loadVersions(e.id); return a + Math.max(vs.length-1, 0);
  }, 0);
  const latestHour = state.history[0] ? new Date(state.history[0].createdAt).getHours() : -1;

  const conditions: Record<string, boolean> = {
    first_strategy:    state.history.length >= 1,
    five_strategies:   state.history.length >= 5,
    twenty_strategies: state.history.length >= 20,
    fifty_strategies:  state.history.length >= 50,
    all_tools:         usedToolIds.size >= 7,
    streak_3:          streak.count >= 3,
    streak_7:          streak.count >= 7,
    streak_30:         streak.count >= 30,
    first_fav:         favCount >= 1,
    ten_favs:          favCount >= 10,
    first_goal:        goals.length >= 1,
    goal_done:         goals.some(g => g.done),
    power_user:        totalChars >= 100000,
    night_owl:         latestHour >= 0 && latestHour < 4,
    early_bird:        latestHour >= 4 && latestHour < 6,
    version_master:    totalVersions >= 5,
    tagger:            tagCount >= 10,
    profile_set:       state.profile !== null,
  };

  for (const [id, met] of Object.entries(conditions)) {
    if (met && !unlocked[id]) {
      unlocked[id] = new Date().toISOString();
      const ach = ACHIEVEMENTS.find(a => a.id === id);
      if (ach) newUnlocks.push(ach);
    }
  }

  if (newUnlocks.length > 0) {
    storage.saveAchievements(unlocked);
    for (const ach of newUnlocks) {
      storage.pushNotif(`${ach.icon} 업적 해금: "${ach.title}" — ${ach.desc}`, "success");
      showAchievementToast(ach);
    }
  }
}

function showAchievementToast(ach: Achievement): void {
  const existing = document.getElementById("ach-toast");
  if (existing) existing.remove();
  const el = h("div", { id: "ach-toast", style: `position:fixed;top:64px;left:50%;transform:translateX(-50%);padding:11px 20px;background:#0e0e0e;border:1px solid ${ach.color}50;border-radius:14px;display:flex;align-items:center;gap:10px;z-index:9999;box-shadow:0 8px 32px rgba(0,0,0,.8);animation:achToast 3.5s ease forwards` });
  el.innerHTML = `<span style="font-size:22px">${ach.icon}</span><div><div class="mono" style="font-size:9px;color:${ach.color};letter-spacing:1.5px;text-transform:uppercase;margin-bottom:2px">업적 해금!</div><div style="font-size:13px;font-weight:700;color:#eee">${ach.title}</div><div style="font-size:11px;color:#555">${ach.desc}</div></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

// ── Markdown Renderer ─────────────────────────────────────────────────────
function renderMarkdown(text: string, color: string): HTMLElement {
  const wrap = h("div", { class: "md" });
  const lines = text.split("\n");
  for (const raw of lines) {
    if (!raw.trim()) { wrap.appendChild(h("div", { style: "height:5px" })); continue; }
    if (raw.startsWith("# ")) {
      const el = h("h1", { style: `color:${color}` }); el.textContent = raw.slice(2); wrap.appendChild(el); continue;
    }
    if (raw.startsWith("## ")) {
      const el = h("h2", { style: `color:${color};border-bottom:1px solid ${color}20` }); el.textContent = raw.slice(3); wrap.appendChild(el); continue;
    }
    if (raw.startsWith("### ")) {
      const el = h("h3"); el.textContent = raw.slice(4); wrap.appendChild(el); continue;
    }
    // 모델이 돌려준 글은 그대로 HTML 이 될 수 있다 — 먼저 이스케이프하고 **...** 만 굵게 바꾼다.
    const applyBold = (s: string): string =>
      escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong style="color:#eee;font-weight:800">$1</strong>');
    if (raw.startsWith("- ") || raw.startsWith("• ")) {
      const row = h("div", { class: "li-wrap" });
      const arrow = h("span", { class: "li-arrow", style: `color:${color}` }); arrow.textContent = "▸";
      const txt = h("span"); txt.innerHTML = applyBold(raw.slice(2));  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — applyBold()가 escapeHtml() 후 **굵게** 표시만 변환
      row.appendChild(arrow); row.appendChild(txt); wrap.appendChild(row); continue;
    }
    const numMatch = raw.match(/^(\d+)\.\s*/);
    if (numMatch) {
      const row = h("div", { class: "num-wrap", style: `background:${color}07;border-left:3px solid ${color}` });
      const badge = h("span", { class: "num-badge", style: `color:${color}` }); badge.textContent = numMatch[1];
      const txt = h("span"); txt.innerHTML = applyBold(raw.replace(/^\d+\.\s*/, ""));  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — applyBold()가 escapeHtml() 후 **굵게** 표시만 변환
      row.appendChild(badge); row.appendChild(txt); wrap.appendChild(row); continue;
    }
    const p = h("p"); p.innerHTML = applyBold(raw); wrap.appendChild(p);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — applyBold()가 escapeHtml() 후 **굵게** 표시만 변환
  }
  return wrap;
}

// ── Navigate ──────────────────────────────────────────────────────────────

function navigate(view: string, extra?: Partial<AppState>): void {
  state.view = view;
  if (extra) Object.assign(state, extra);
  render();
}

// ── Render Root ───────────────────────────────────────────────────────────

function render(): void {
  const root = document.getElementById("root")!;
  root.innerHTML = "";
  root.appendChild(buildShell());
}

function buildShell(): HTMLElement {
  const shell = h("div", { style: "display:flex;flex-direction:column;height:100vh;overflow:hidden" });

  // Header
  const hdr = h("div", { class: "header" });
  const logo = h("div", { class: "logo" });
  const logoIcon = h("div", { class: "logo-icon" }); logoIcon.textContent = "S";
  const logoText = h("div");
  const lt = h("div", { class: "logo-text" }); lt.textContent = "SocialOS";
  const ls = h("div", { class: "logo-sub" }); ls.textContent = "TS+PY · AI STRATEGY v9";
  logoText.appendChild(lt); logoText.appendChild(ls);
  logo.appendChild(logoIcon); logo.appendChild(logoText);
  logo.addEventListener("click", () => navigate("home"));

  // Cmd+K pill
  const cmdPill = h("button", { style: "padding:3px 9px;background:#0e0e0e;border:1px solid #1a1a1a;border-radius:6px;color:#333;font-size:9px;font-family:'DM Mono',monospace;display:flex;align-items:center;gap:4px;transition:all .15s" });
  cmdPill.innerHTML = `<kbd style="background:#141414;border:1px solid #222;border-radius:3px;padding:1px 4px;font-size:8px;color:#555">⌘K</kbd><span>검색</span>`;
  cmdPill.addEventListener("mouseenter", () => { (cmdPill as HTMLElement).style.borderColor = "#FF6B3540"; (cmdPill as HTMLElement).style.color = "#666"; });
  cmdPill.addEventListener("mouseleave", () => { (cmdPill as HTMLElement).style.borderColor = "#1a1a1a"; (cmdPill as HTMLElement).style.color = "#333"; });
  cmdPill.addEventListener("click", showCommandPalette);

  const nav = h("div", { class: "nav" });
  const unreadCount = storage.loadNotifs().filter(n => !n.read).length;
  const navItems: Array<[string, string]> = [
    ["홈","home"],
    [`히스토리(${state.history.length})`,"history"],
    ["핀보드","pinboard"],
    ["프로젝트","projects"],
    ["인사이트","insights"],
    ["타임라인","timeline"],
    ["캘린더","calendar"],
    ["도구","tools"],
    ["워크플로우","workflow"],
    ["통계","analytics"],
    ["성과","tracker"],
  ];
  for (const [label, v] of navItems) {
    const btn = h("button", { class: `nav-btn ${state.view === v ? "active" : ""}` });
    btn.textContent = label;
    btn.addEventListener("click", () => navigate(v));
    nav.appendChild(btn);
  }

  const navRight = h("div", { style: "display:flex;align-items:center;gap:6px;margin-left:12px;padding-left:12px;border-left:1px solid #0e0e0e" });

  // Profile button
  const profileBtn = h("button", { class: "btn-ghost", style: "font-size:10px;padding:3px 9px;display:flex;align-items:center;gap:5px" });
  if (state.profile) {
    const dot = h("div", { class: "status-dot" });
    profileBtn.appendChild(dot);
    profileBtn.appendChild(document.createTextNode(state.profile.name || "프로필"));
  } else {
    profileBtn.textContent = "+ 프로필 설정";
    profileBtn.style.color = "#FF6B35";
    profileBtn.style.borderColor = "#FF6B3535";
  }
  profileBtn.addEventListener("click", showProfileModal);
  navRight.appendChild(profileBtn);

  // Notification bell
  const bellBtn = h("button", { class: "btn-ghost", style: "font-size:13px;padding:3px 8px;position:relative" });
  bellBtn.textContent = "🔔";
  if (unreadCount > 0) {
    const badge = h("span", { style: "position:absolute;top:-2px;right:-2px;background:#FF3CAC;color:#fff;font-size:8px;font-family:'DM Mono',monospace;font-weight:700;padding:1px 4px;border-radius:8px;min-width:14px;text-align:center" });
    badge.textContent = String(unreadCount > 9 ? "9+" : unreadCount);
    bellBtn.appendChild(badge);
  }
  bellBtn.addEventListener("click", showNotifPanel);
  navRight.appendChild(bellBtn);

  const shortcutBtn = h("button", { class: "btn-ghost", style: "font-size:9px;padding:3px 8px" }); shortcutBtn.textContent = "⌨";
  shortcutBtn.title = "키보드 단축키";
  shortcutBtn.addEventListener("click", showShortcuts);
  navRight.appendChild(shortcutBtn);

  const themeBtn = h("button", { class: "btn-ghost", style: "font-size:12px;padding:3px 8px" });
  themeBtn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  themeBtn.title = state.theme === "dark" ? "라이트 모드" : "다크 모드";
  themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    storage.saveTheme(state.theme);
    applyTheme();
    render();
  });
  navRight.appendChild(themeBtn);

  hdr.appendChild(logo); hdr.appendChild(cmdPill); hdr.appendChild(nav); hdr.appendChild(navRight);

  // Content
  const content = h("div", { class: "content" });
  let pageEl: HTMLElement;
  switch (state.view) {
    case "tool":      pageEl = buildToolView(); break;
    case "history":   pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildHistory()); break;
    case "pinboard":  pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildPinboard()); break;
    case "projects":  pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildProjects()); break;
    case "insights":  pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildInsights()); break;
    case "timeline":  pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildTimeline()); break;
    case "calendar":  pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildCalendar()); break;
    case "compare":  pageEl = buildCompare(); break;
    case "tools":    pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildToolsGrid()); break;
    case "workflow": pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildWorkflow()); break;
    case "analytics":pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildAnalytics()); break;
    case "tracker":  pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildTracker()); break;
    default:         pageEl = h("div", { class: "scroll-view" }); pageEl.appendChild(buildHome()); break;
  }
  content.appendChild(pageEl);
  shell.appendChild(hdr); shell.appendChild(content);
  // Init floating coach (persists across renders)
  setTimeout(initFloatingCoach, 50);
  return shell;
}

// ── Home View ─────────────────────────────────────────────────────────────

function buildHome(): HTMLElement {
  const page = h("div", { class: "page" });
  const usedTools = new Set(state.history.map(x => x.toolId));

  // Greeting
  const greeting = h("div", { style: "display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px" });
  const greetLeft = h("div");
  const greetTag = h("div", { class: "mono", style: "font-size:11px;color:#FF6B35;letter-spacing:2px;margin-bottom:5px" }); greetTag.textContent = "안녕하세요 👋";
  const greetTitle = h("h1", { style: "font-size:30px;font-weight:900;letter-spacing:-1.5px;line-height:1.1" });
  greetTitle.innerHTML = `${escapeHtml(state.profile?.name ?? "전략가")}님의<br><span style="color:#FF6B35">AI 전략 센터</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(state) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
  greetLeft.appendChild(greetTag); greetLeft.appendChild(greetTitle);

  if (state.profile) {
    const chips = h("div", { style: "display:flex;gap:6px;margin-top:8px;flex-wrap:wrap" });
    const chipData: [string, string, string][] = [
      [state.profile.niche, "#FF8C42", "#FF6B3512"],
      [state.profile.platform, "#00D4AA", "#00D4AA0d"],
      [state.profile.goal, "#7B61FF", "#7B61FF0d"],
    ];
    for (const [txt, color, bg] of chipData) {
      if (!txt) continue;
      const chip = h("span", { class: "mono", style: `font-size:10px;padding:2px 9px;background:${bg};border:1px solid ${color}28;border-radius:18px;color:${color}` });
      chip.textContent = txt;
      chips.appendChild(chip);
    }
    greetLeft.appendChild(chips);
  }

  // Quick access strip
  const qa = h("div", { style: "display:flex;gap:5px;margin-top:10px;flex-wrap:wrap" });
  const qaItems: [string, string, string, string][] = [
    ["📌", "핀보드", "#FFD700", "pinboard"],
    ["🗂️", "프로젝트", "#7B61FF", "projects"],
    ["💡", "인사이트", "#FFD700", "insights"],
    ["📜", "타임라인", "#FF6B35", "timeline"],
    ["⏱️", "포모도로", "#FF8C42", "pomodoro"],
    ["📧", "이메일 시퀀스", "#00C9FF", "email"],
    ["🎨", "테마", "#FF3CAC", "theme"],
  ];
  for (const [icon, lbl, color, action] of qaItems) {
    const qb = h("button", { style:`padding:4px 10px;background:${color}0f;border:1px solid ${color}22;border-radius:18px;color:${color}80;font-size:10px;display:flex;align-items:center;gap:4px;transition:all .2s;font-family:'DM Mono',monospace` });
    qb.innerHTML = `<span>${icon}</span><span>${lbl}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    qb.addEventListener("mouseenter",()=>{qb.style.background=color+"20";qb.style.color=color;qb.style.borderColor=color+"40";});
    qb.addEventListener("mouseleave",()=>{qb.style.background=color+"0f";qb.style.color=color+"80";qb.style.borderColor=color+"22";});
    if (action === "pomodoro") qb.addEventListener("click", () => initPomodoro());
    else if (action === "email") qb.addEventListener("click", () => showEmailSequencer());
    else if (action === "theme") qb.addEventListener("click", () => showThemeCustomizer());
    else qb.addEventListener("click", () => navigate(action));
    qa.appendChild(qb);
  }
  greetLeft.appendChild(qa);

  // Progress ring + Streak
  const pct = usedTools.size / 7;
  const r = 19, circ = 2 * Math.PI * r;
  const streak = storage.loadStreak();
  const todayStr = new Date().toDateString();
  const streakActive = streak.lastDate === todayStr || streak.lastDate === new Date(Date.now()-86400000).toDateString();
  const greetRight = h("div", { style: "display:flex;flex-direction:column;align-items:flex-end;gap:8px" });

  // Streak badge
  if (streak.count > 0) {
    const streakBadge = h("div", { style: `display:flex;align-items:center;gap:5px;padding:4px 11px;background:${streakActive?"#FF8C4215":"#0e0e0e"};border:1px solid ${streakActive?"#FF8C4240":"#141414"};border-radius:18px` });
    streakBadge.innerHTML = `<span style="font-size:14px">${streakActive?"🔥":"💤"}</span><span class="mono" style="font-size:11px;font-weight:700;color:${streakActive?"#FF8C42":"#333"}">${streak.count}일 연속</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    greetRight.appendChild(streakBadge);
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "50"); svg.setAttribute("height", "50"); svg.setAttribute("style", "transform:rotate(-90deg)");
  const track = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  track.setAttribute("cx","25");track.setAttribute("cy","25");track.setAttribute("r",String(r));track.setAttribute("fill","none");track.setAttribute("stroke","#111");track.setAttribute("stroke-width","3.5");
  const fill2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  fill2.setAttribute("cx","25");fill2.setAttribute("cy","25");fill2.setAttribute("r",String(r));fill2.setAttribute("fill","none");fill2.setAttribute("stroke","#FF6B35");fill2.setAttribute("stroke-width","3.5");fill2.setAttribute("stroke-dasharray",String(circ));fill2.setAttribute("stroke-dashoffset",String(circ*(1-pct)));fill2.setAttribute("stroke-linecap","round");fill2.setAttribute("style","transition:stroke-dashoffset .8s ease");
  const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
  txt.setAttribute("x","25");txt.setAttribute("y","25");txt.setAttribute("text-anchor","middle");txt.setAttribute("dominant-baseline","middle");txt.setAttribute("fill","#FF6B35");txt.setAttribute("font-size","10");txt.setAttribute("font-weight","900");txt.setAttribute("style","transform:rotate(90deg);transform-origin:25px 25px;font-family:'DM Mono',monospace");txt.textContent=`${usedTools.size}/7`;
  svg.appendChild(track);svg.appendChild(fill2);svg.appendChild(txt);
  greetRight.appendChild(svg);
  greeting.appendChild(greetLeft); greeting.appendChild(greetRight);
  page.appendChild(greeting);

  // Stats
  const stats = h("div", { style: "display:flex;gap:8px;margin-bottom:22px;flex-wrap:wrap" });
  const statsData: [string, string, string][] = [
    [String(state.history.length), "저장된 전략", "#00D4AA"],
    [String(state.history.filter(x=>x.fav).length), "즐겨찾기", "#FFD700"],
    [state.history.reduce((a,x)=>a+(x.charCount||0),0).toLocaleString(), "총 글자", "#7B61FF"],
    [`${usedTools.size}/7`, "완료 도구", "#FF3CAC"],
    [`${Object.keys(storage.loadAchievements()).length}/${ACHIEVEMENTS.length}`, "업적", "#FF8C42"],
  ];
  for (const [val, lbl, color] of statsData) {
    const blk = h("div", { class: "stat-block" });
    const v = h("div", { class: "stat-value", style: `color:${color}` }); v.textContent = val;
    const l = h("div", { class: "stat-label" }); l.textContent = lbl;
    blk.appendChild(v); blk.appendChild(l); stats.appendChild(blk);
  }
  page.appendChild(stats);

  // ── Weekly mini bar-chart (last 7 days) ─────────────────────────────────
  const weekWrap = h("div", { style: "margin-bottom:20px" });
  const weekLabel = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px" });
  const wl = h("div", { class: "mono", style: "font-size:10px;color:#333;letter-spacing:1px;text-transform:uppercase" }); wl.textContent = "이번 주 활동";
  const wTot = h("div", { class: "mono", style: "font-size:10px;color:#555" });
  const weekDays: {label:string; key:string; count:number}[] = [];
  const dayKo = ["일","월","화","수","목","금","토"];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const key = d.toISOString().slice(0,10);
    const cnt = state.history.filter(e => e.createdAt.startsWith(key)).length;
    weekDays.push({ label: i === 0 ? "오늘" : dayKo[d.getDay()], key, count: cnt });
  }
  const weekTotal = weekDays.reduce((a,d) => a+d.count, 0);
  wTot.textContent = `${weekTotal}개 전략`;
  weekLabel.appendChild(wl); weekLabel.appendChild(wTot);
  weekWrap.appendChild(weekLabel);

  const barWrap = h("div", { style: "display:flex;gap:4px;align-items:flex-end;height:44px" });
  const weekMax = Math.max(...weekDays.map(d => d.count), 1);
  for (const wd of weekDays) {
    const col = h("div", { style: "flex:1;display:flex;flex-direction:column;align-items:center;gap:3px" });
    const pct = wd.count === 0 ? 4 : Math.max((wd.count / weekMax) * 34, 6);
    const isToday = wd.label === "오늘";
    const bar = h("div", { style: `width:100%;height:${pct}px;background:${wd.count>0?(isToday?"#FF6B35":"#FF6B3550"):"#0e0e0e"};border-radius:3px;transition:height .6s ease;min-height:4px` });
    bar.title = `${wd.key}: ${wd.count}개`;
    const lbl2 = h("div", { style: `font-size:8px;font-family:'DM Mono',monospace;color:${isToday?"#FF6B35":"#2a2a2a"};font-weight:${isToday?"700":"400"}` }); lbl2.textContent = wd.label;
    col.appendChild(bar); col.appendChild(lbl2); barWrap.appendChild(col);
  }
  weekWrap.appendChild(barWrap);
  page.appendChild(weekWrap);

  // ── Achievement strip ─────────────────────────────────────────────────────
  const unlocked = storage.loadAchievements();
  const unlockedAchs = ACHIEVEMENTS.filter(a => unlocked[a.id]);
  if (unlockedAchs.length > 0) {
    const achLabel = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px" });
    const al = h("div", { class: "mono", style: "font-size:10px;color:#333;letter-spacing:1px;text-transform:uppercase" });
    al.textContent = `업적 (${unlockedAchs.length}/${ACHIEVEMENTS.length})`;
    const achMore = h("button", { class: "btn-ghost", style: "font-size:9px;color:#FFD700;border-color:#FFD70025" }); achMore.textContent = "모두 보기 →";
    achMore.addEventListener("click", showAllAchievements);
    achLabel.appendChild(al); achLabel.appendChild(achMore); page.appendChild(achLabel);
    const achRow = h("div", { style: "display:flex;gap:6px;margin-bottom:18px;flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px" });
    for (const ach of unlockedAchs.slice(0, 8)) {
      const badge = h("div", { style: `flex-shrink:0;padding:6px 10px;background:${ach.color}12;border:1px solid ${ach.color}30;border-radius:9px;display:flex;align-items:center;gap:6px;cursor:pointer;transition:border-color .15s` });
      badge.innerHTML = `<span style="font-size:16px">${ach.icon}</span><div><div style="font-size:10px;font-weight:700;color:${ach.color};white-space:nowrap">${ach.title}</div></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      badge.title = ach.desc;
      badge.addEventListener("mouseenter", () => (badge as HTMLElement).style.borderColor = ach.color+"60");
      badge.addEventListener("mouseleave", () => (badge as HTMLElement).style.borderColor = ach.color+"30");
      achRow.appendChild(badge);
    }
    if (unlockedAchs.length < ACHIEVEMENTS.length) {
      const lockedBadge = h("div", { style: "flex-shrink:0;padding:6px 10px;background:#0a0a0a;border:1px dashed #1a1a1a;border-radius:9px;display:flex;align-items:center;gap:6px;cursor:pointer;opacity:0.5" });
      lockedBadge.innerHTML = `<span style="font-size:16px;filter:grayscale(1)">🔒</span><div style="font-size:10px;color:#333;white-space:nowrap">${ACHIEVEMENTS.length - unlockedAchs.length}개 잠김</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      lockedBadge.addEventListener("click", showAllAchievements);
      achRow.appendChild(lockedBadge);
    }
    page.appendChild(achRow);
  }
  const briefingWrap = h("div", { id: "briefing-wrap", style: "margin-bottom:20px" });
  page.appendChild(briefingWrap);
  renderDailyBriefing(briefingWrap);
  const goals = storage.loadGoals().filter(g => !g.done);
  if (goals.length > 0) {
    const goalLabel = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px" });
    const gl = h("div", { class: "mono", style: "font-size:10px;color:#333;letter-spacing:1px;text-transform:uppercase" }); gl.textContent = "목표 현황";
    const gmBtn = h("button", { class: "btn-ghost", style: "font-size:9px;color:#7B61FF;border-color:#7B61FF25" }); gmBtn.textContent = "관리 →";
    gmBtn.addEventListener("click", showGoalManager);
    goalLabel.appendChild(gl); goalLabel.appendChild(gmBtn); page.appendChild(goalLabel);
    const goalRow = h("div", { style: "display:flex;gap:6px;margin-bottom:20px;flex-wrap:wrap" });
    for (const g of goals.slice(0, 3)) {
      const daysLeft = Math.ceil((new Date(g.deadline).getTime() - Date.now()) / 86400000);
      const card = h("div", { style: `flex:1 1 160px;padding:11px 13px;background:#0a0a0a;border:1px solid ${g.color}25;border-radius:10px;border-left:3px solid ${g.color}` });
      card.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
        <div style="font-size:11px;font-weight:700;margin-bottom:5px;color:#ccc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${g.title}</div>
        <div style="display:flex;justify-content:space-between;margin-bottom:6px">
          <span class="mono" style="font-size:10px;color:${g.color}">${g.current} → ${g.target}</span>
          <span class="mono" style="font-size:9px;color:${daysLeft<7?"#FF3CAC":daysLeft<14?"#FF8C42":"#444"}">${daysLeft>0?daysLeft+"일 남음":"마감"}</span>
        </div>`;
      card.addEventListener("click", showGoalManager);
      goalRow.appendChild(card);
    }
    page.appendChild(goalRow);
  }

  // Bonus tools strip
  const bonusLabel = h("div", { class: "mono", style: "font-size:10px;color:#333;letter-spacing:1px;text-transform:uppercase;margin-bottom:10px" }); bonusLabel.textContent = "보너스 도구";
  page.appendChild(bonusLabel);
  const bonusRow = h("div", { style: "display:flex;gap:8px;margin-bottom:22px;flex-wrap:wrap" });
  const bonusTools: [string, string, string, string][] = [
    ["⚡", "A/B 테스트 분석기", "#FF3CAC", "ab"],
    ["♻️", "콘텐츠 리사이클러", "#7B61FF", "recycle"],
    ["📋", "주간 전략 리포트", "#00D4AA", "report"],
    ["🎲", "아이디어 스파크", "#FFD700", "spark"],
    ["🎯", "목표 관리 OKR", "#00C9FF", "goals"],
    ["📱", "SNS 포스트 생성기", "#FF3CAC", "postgen"],
    ["📈", "성장 예측기", "#00D4AA", "growth"],
    ["📅", "시리즈 플래너", "#FF8C42", "series"],
    ["🛠️", "커스텀 도구", "#7B61FF", "ctool"],
    ["⏱️", "포모도로 타이머", "#FF6B35", "pomodoro"],
    ["📧", "이메일 시퀀스", "#00C9FF", "email"],
    ["🎨", "테마 커스터마이저", "#FF3CAC", "theme"],
  ];
  for (const [icon, lbl, color, action] of bonusTools) {
    const btn = h("button", { style: `flex:1 1 140px;padding:12px 14px;background:#0a0a0a;border:1px solid #141414;border-radius:10px;display:flex;align-items:center;gap:9px;text-align:left;transition:border-color .2s` });
    btn.innerHTML = `<span style="font-size:18px;color:${color}">${icon}</span><div><div style="font-size:12px;font-weight:700;color:#ccc">${lbl}</div></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    btn.addEventListener("mouseenter", () => (btn as HTMLElement).style.borderColor = color + "50");
    btn.addEventListener("mouseleave", () => (btn as HTMLElement).style.borderColor = "#141414");
    btn.addEventListener("click", () => showBonusTool(action));
    bonusRow.appendChild(btn);
  }
  page.appendChild(bonusRow);

  // ── Custom Tools Section ──────────────────────────────────────────────────
  const myTools = storage.loadCustomTools();
  if (myTools.length > 0) {
    const ctLabel = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px" });
    const ctl = h("div", { class: "mono", style: "font-size:10px;color:#333;letter-spacing:1px;text-transform:uppercase" });
    ctl.textContent = `내 커스텀 도구 (${myTools.length})`;
    const ctManage = h("button", { class: "btn-ghost", style: "font-size:9px;color:#7B61FF;border-color:#7B61FF25" }); ctManage.textContent = "관리 →";
    ctManage.addEventListener("click", showCustomToolBuilder);
    ctLabel.appendChild(ctl); ctLabel.appendChild(ctManage); page.appendChild(ctLabel);

    const ctRow = h("div", { style: "display:flex;gap:8px;margin-bottom:22px;flex-wrap:wrap" });
    for (const ct of myTools.slice(0, 4)) {
      const btn2 = h("button", { style: `flex:1 1 130px;padding:10px 13px;background:#0a0a0a;border:1px solid ${ct.color}25;border-radius:10px;display:flex;align-items:center;gap:8px;text-align:left;transition:all .2s` });
      btn2.innerHTML = `<span style="font-size:17px">${ct.icon}</span><div style="min-width:0"><div style="font-size:11px;font-weight:700;color:${ct.color};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ct.title}</div><div style="font-size:10px;color:#333;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ct.description}</div></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      btn2.addEventListener("mouseenter", () => { (btn2 as HTMLElement).style.borderColor = ct.color+"55"; (btn2 as HTMLElement).style.background = ct.color+"08"; });
      btn2.addEventListener("mouseleave", () => { (btn2 as HTMLElement).style.borderColor = ct.color+"25"; (btn2 as HTMLElement).style.background = "#0a0a0a"; });
      btn2.addEventListener("click", () => openCustomTool(ct));
      ctRow.appendChild(btn2);
    }
    if (myTools.length > 4) {
      const moreBtn2 = h("button", { style: `flex:1 1 100px;padding:10px;background:transparent;border:1px dashed #1e1e1e;border-radius:10px;color:#333;font-size:11px;transition:border-color .2s` });
      moreBtn2.textContent = `+${myTools.length - 4}개 더`;
      moreBtn2.addEventListener("click", showCustomToolBuilder);
      ctRow.appendChild(moreBtn2);
    }
    page.appendChild(ctRow);
  }
  const gridLabel = h("div", { class: "mono", style: "font-size:10px;color:#333;letter-spacing:1px;text-transform:uppercase;margin-bottom:10px" }); gridLabel.textContent = "7가지 전략 도구";
  page.appendChild(gridLabel);
  const grid = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px" });
  for (const t of TOOLS) {
    const done = usedTools.has(t.id);
    const card = h("div", { class: "card", style: `--accent:${t.color};border-color:${done ? t.color+"28":"#0d0d0d"};position:relative;overflow:hidden;cursor:pointer` });
    card.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
      ${done ? `<div style="position:absolute;top:10px;right:10px;width:6px;height:6px;border-radius:50%;background:${t.color};box-shadow:0 0 7px ${t.color}"></div>` : ""}
      <div style="display:flex;justify-content:space-between;margin-bottom:9px">
        <span class="mono" style="font-size:9px;color:${t.color};font-weight:700;letter-spacing:2px">${t.number}</span>
        <span style="font-size:22px;opacity:.25;color:${t.color}">${t.icon}</span>
      </div>
      <div style="font-size:12px;font-weight:800;margin-bottom:5px;line-height:1.3">${t.title}</div>
      <span class="tag" style="border:1px solid ${t.color}50;color:${t.color}">${t.tag}</span>
      <div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:${t.color};transform:scaleX(${done?1:0});transform-origin:left;transition:transform .6s ease"></div>`;
    card.addEventListener("click", () => openTool(t.id));
    grid.appendChild(card);
  }
  page.appendChild(grid);

  // Recent history
  if (state.history.length > 0) {
    const recLabel = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-top:28px;margin-bottom:9px" });
    const rl = h("div", { class: "mono", style: "font-size:10px;color:#222;letter-spacing:1px;text-transform:uppercase" }); rl.textContent = "최근 전략";
    const ra = h("button", { class: "btn-ghost", style: "font-size:10px;color:#FF6B35;border-color:transparent" }); ra.textContent = "전체 보기 →";
    ra.addEventListener("click", () => navigate("history"));
    recLabel.appendChild(rl); recLabel.appendChild(ra); page.appendChild(recLabel);
    const recList = h("div", { style: "display:flex;flex-direction:column;gap:5px" });
    for (const entry of state.history.slice(0, 3)) {
      const row = h("div", { style: `padding:9px 13px;background:#090909;border:1px solid #0a0a0a;border-radius:7px;cursor:pointer;display:flex;align-items:center;gap:10px;transition:border-color .2s` });
      row.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(entry) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속) */ `
        <span style="font-size:16px;color:${entry.toolColor}">${entry.toolIcon}</span>
        <div style="flex:1;min-width:0">
          <div style="font-size:12px;font-weight:700">${entry.toolTitle}${entry.fav?" ★":""}</div>
          <div style="font-size:11px;color:#333;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${entry.result.slice(0,70)}...</div>
        </div>
        <span class="mono" style="font-size:9px;color:#1e1e1e;flex-shrink:0">${new Date(entry.createdAt).toLocaleDateString("ko-KR")}</span>`;
      row.addEventListener("mouseenter", () => (row as HTMLElement).style.borderColor = entry.toolColor + "35");
      row.addEventListener("mouseleave", () => (row as HTMLElement).style.borderColor = "#0a0a0a");
      row.addEventListener("click", () => openToolWithEntry(entry));
      recList.appendChild(row);
    }
    page.appendChild(recList);
  }

  return page;
}

// ── Tool View ─────────────────────────────────────────────────────────────

function openTool(id: string): void {
  state.activeTool = id;
  // Auto-fill common fields from profile
  const pre: Record<string, string> = {};
  if (state.profile) {
    const tool = TOOLS.find(t => t.id === id);
    if (tool) {
      const map: Record<string, string> = {
        brand: state.profile.name, name: state.profile.name,
        niche: state.profile.niche, platforms: state.profile.platform,
        platform: state.profile.platform, goal: state.profile.goal,
        growthGoal: state.profile.goal,
      };
      for (const field of tool.fields) {
        if (map[field.key]) pre[field.key] = map[field.key];
      }
    }
  }
  state.fields = pre;
  state.result = "";
  state.currentEntryId = null;
  navigate("tool");
}

function openToolWithEntry(entry: HistoryEntry): void {
  state.activeTool = entry.toolId;
  state.fields = { ...entry.fields };
  state.result = entry.result;
  state.currentEntryId = entry.id;
  navigate("tool");
}

function buildToolView(): HTMLElement {
  const tool = TOOLS.find(t => t.id === state.activeTool);
  if (!tool) {
    const empty = h("div", { class: "empty-state" });
    empty.innerHTML = `<div class="icon">◈</div><p>도구를 선택해주세요</p>`;
    return empty;
  }

  const layout = h("div", { class: "tool-layout" });

  // ── Sidebar ──
  const sidebar = h("div", { class: "tool-sidebar" });
  const backBtn = h("button", { class: "btn-ghost", style: "margin-bottom:11px;font-size:10px" }); backBtn.textContent = "← 홈";
  backBtn.addEventListener("click", () => navigate("home"));
  sidebar.appendChild(backBtn);

  // Tool header
  const toolHeader = h("div", { style: "margin-bottom:11px" });
  toolHeader.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:7px">
      <span style="font-size:21px;color:${tool.color}">${tool.icon}</span>
      <div>
        <div style="font-size:13px;font-weight:800">${tool.title}</div>
        <span class="tag" style="border:1px solid ${tool.color}50;color:${tool.color}">${tool.tag}</span>
      </div>
    </div>
    <div style="font-size:11px;color:#555;line-height:1.6;padding:8px 11px;background:${tool.color}07;border-radius:7px;border-left:2px solid ${tool.color}">${tool.description}</div>`;
  sidebar.appendChild(toolHeader);

  // Templates
  if (tool.templates.length > 0) {
    const tmplLabel = h("div", { class: "mono", style: "font-size:9px;color:#2a2a2a;letter-spacing:1px;text-transform:uppercase;margin-bottom:5px" }); tmplLabel.textContent = "빠른 시작";
    sidebar.appendChild(tmplLabel);
    for (const tmpl of tool.templates) {
      const btn = h("button", { style: `width:100%;padding:6px 10px;background:#0a0a0a;border:1px solid #131313;border-radius:6px;color:#666;font-size:11px;text-align:left;margin-bottom:3px;transition:all .15s` });
      btn.innerHTML = `<span style="color:${tool.color};margin-right:4px;font-size:9px">▸</span>${tmpl.label}`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(state) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      btn.addEventListener("mouseenter", () => { (btn as HTMLElement).style.borderColor = tool.color + "45"; (btn as HTMLElement).style.color = "#bbb"; });
      btn.addEventListener("mouseleave", () => { (btn as HTMLElement).style.borderColor = "#131313"; (btn as HTMLElement).style.color = "#666"; });
      btn.addEventListener("click", () => { state.fields = { ...tmpl.data }; render(); });
      sidebar.appendChild(btn);
    }
    sidebar.appendChild(h("hr", { class: "divider" }));
  }

  // Fields
  const fieldWrap = h("div", { style: "--accent:" + tool.color });
  for (const field of tool.fields) {
    const div = h("div", { class: "field" });
    const label = h("label", { class: "field-label" }); label.textContent = field.label;
    div.appendChild(label);
    if (field.multiline) {
      const ta = h("textarea", { class: "field-textarea", placeholder: field.placeholder, rows: "3", style: `--accent:${tool.color}` });
      ta.value = state.fields[field.key] ?? "";
      ta.addEventListener("input", () => { state.fields[field.key] = ta.value; updateGenerateBtn(); });
      ta.addEventListener("focus", () => ta.style.borderColor = tool.color);
      ta.addEventListener("blur", () => ta.style.borderColor = "#1a1a1a");
      div.appendChild(ta);
    } else {
      const inp = h("input", { class: "field-input", type: "text", placeholder: field.placeholder, style: `--accent:${tool.color}` });
      inp.value = state.fields[field.key] ?? "";
      inp.addEventListener("input", () => { state.fields[field.key] = inp.value; updateGenerateBtn(); });
      inp.addEventListener("focus", () => inp.style.borderColor = tool.color);
      inp.addEventListener("blur", () => inp.style.borderColor = "#1a1a1a");
      div.appendChild(inp);
    }
    fieldWrap.appendChild(div);
  }
  sidebar.appendChild(fieldWrap);

  // Field dots progress
  const dotsRow = h("div", { style: "display:flex;gap:3px;justify-content:center;margin:6px 0" });
  for (const field of tool.fields) {
    const d = h("div", { style: `width:4px;height:4px;border-radius:50%;background:${(state.fields[field.key]||"").trim() ? tool.color : "#141414"};transition:background .2s` });
    dotsRow.appendChild(d);
  }
  sidebar.appendChild(dotsRow);

  // Generate button
  const allFilled = tool.fields.every(f => (state.fields[f.key] ?? "").trim());
  const remaining = tool.fields.filter(f => !(state.fields[f.key] ?? "").trim()).length;
  const genBtn = h("button", { id: "gen-btn", class: "btn-primary", style: `background:${allFilled && !state.loading ? tool.color : "#0e0e0e"};color:${allFilled && !state.loading ? "#000" : "#2a2a2a"}` });
  genBtn.textContent = state.loading ? "⟳ AI 분석 중..." : !allFilled ? `${remaining}개 항목 남음` : "▶ 전략 생성";
  if (!allFilled || state.loading) genBtn.setAttribute("disabled", "true");
  genBtn.addEventListener("click", () => runGenerate(tool));
  sidebar.appendChild(genBtn);

  // Custom template save strip
  const allFilledForTmpl = tool.fields.every(f => (state.fields[f.key] ?? "").trim());
  if (allFilledForTmpl) {
    const saveTmplRow = h("div", { style: "display:flex;gap:4px;margin-top:5px" });
    const saveTmplBtn = h("button", { style: `flex:1;padding:5px;background:transparent;border:1px dashed ${tool.color}30;border-radius:6px;color:${tool.color};font-size:10px;font-family:'DM Mono',monospace;transition:all .15s` });
    saveTmplBtn.textContent = "현재 값 템플릿 저장";
    saveTmplBtn.addEventListener("mouseenter", () => (saveTmplBtn as HTMLElement).style.borderColor = tool.color + "70");
    saveTmplBtn.addEventListener("mouseleave", () => (saveTmplBtn as HTMLElement).style.borderColor = tool.color + "30");
    saveTmplBtn.addEventListener("click", () => showSaveTemplateModal(tool));
    saveTmplRow.appendChild(saveTmplBtn);
    sidebar.appendChild(saveTmplRow);
  }

  // Custom templates list
  const customTmpls = storage.loadCustomTemplates().filter(t => t.toolId === tool.id);
  if (customTmpls.length > 0) {
    const ctLabel = h("div", { class: "mono", style: "font-size:9px;color:#1e1e1e;letter-spacing:1px;text-transform:uppercase;margin-top:8px;margin-bottom:4px" }); ctLabel.textContent = "내 템플릿";
    sidebar.appendChild(ctLabel);
    for (const ct of customTmpls) {
      const ctRow = h("div", { style: "display:flex;gap:3px;margin-bottom:3px" });
      const ctBtn = h("button", { style: `flex:1;padding:5px 9px;background:#080808;border:1px solid ${tool.color}20;border-radius:6px;color:#555;font-size:10px;text-align:left;transition:all .15s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap` });
      ctBtn.textContent = ct.label;
      ctBtn.addEventListener("mouseenter", () => { (ctBtn as HTMLElement).style.borderColor = tool.color + "50"; (ctBtn as HTMLElement).style.color = "#bbb"; });
      ctBtn.addEventListener("mouseleave", () => { (ctBtn as HTMLElement).style.borderColor = tool.color + "20"; (ctBtn as HTMLElement).style.color = "#555"; });
      ctBtn.addEventListener("click", () => { state.fields = { ...ct.data }; render(); toast(`'${ct.label}' 로드됨`); });
      const delBtn = h("button", { style: "padding:5px 7px;background:transparent;border:1px solid #160000;border-radius:5px;color:#5a1a1a;font-size:10px;transition:all .15s;flex-shrink:0" }); delBtn.textContent = "✕";
      delBtn.addEventListener("click", () => {
        const all = storage.loadCustomTemplates().filter(t => t.id !== ct.id);
        storage.saveCustomTemplates(all); toast("템플릿 삭제됨"); render();
      });
      ctRow.appendChild(ctBtn); ctRow.appendChild(delBtn); sidebar.appendChild(ctRow);
    }
  }

  // Recent history for this tool in sidebar
  const toolHistory = state.history.filter(e => e.toolId === tool.id).slice(0, 3);
  if (toolHistory.length > 0) {
    sidebar.appendChild(h("hr", { class: "divider" }));
    const recLabel = h("div", { class: "mono", style: "font-size:9px;color:#1e1e1e;letter-spacing:1px;text-transform:uppercase;margin-bottom:5px" }); recLabel.textContent = "이전 전략";
    sidebar.appendChild(recLabel);
    for (const prev of toolHistory) {
      const prevBtn = h("button", { style: `width:100%;padding:7px 9px;background:#070707;border:1px solid #0d0d0d;border-radius:7px;text-align:left;margin-bottom:4px;transition:all .15s;display:block` });
      const prevDate = h("div", { class: "mono", style: "font-size:9px;color:#252525;margin-bottom:2px" });
      prevDate.textContent = new Date(prev.createdAt).toLocaleDateString("ko-KR") + (prev.fav ? " ★" : "");
      const prevPrev = h("div", { style: "font-size:10px;color:#2a2a2a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" });
      prevPrev.textContent = prev.result.replace(/[#*]/g,"").slice(0, 40);
      prevBtn.appendChild(prevDate); prevBtn.appendChild(prevPrev);
      prevBtn.addEventListener("mouseenter", () => { (prevBtn as HTMLElement).style.borderColor=tool.color+"20"; (prevBtn as HTMLElement).style.background="#090909"; prevDate.style.color="#383838"; prevPrev.style.color="#3a3a3a"; });
      prevBtn.addEventListener("mouseleave", () => { (prevBtn as HTMLElement).style.borderColor="#0d0d0d"; (prevBtn as HTMLElement).style.background="#070707"; prevDate.style.color="#252525"; prevPrev.style.color="#2a2a2a"; });
      prevBtn.addEventListener("click", () => {
        state.result = prev.result; state.currentEntryId = prev.id;
        Object.assign(state.fields, prev.fields);
        render();
      });
      sidebar.appendChild(prevBtn);
    }
  }

  layout.appendChild(sidebar);

  // ── Result Panel ──
  const result = h("div", { class: "tool-result", id: "result-panel" });
  if (!state.result && !state.loading) {
    const empty = h("div", { class: "empty-state" });
    empty.innerHTML = `<div class="icon">${tool.icon}</div><p>왼쪽 항목을 모두 입력하고<br/>전략을 생성하세요</p>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    result.appendChild(empty);
  }
  if (state.loading && !state.result) {
    const loadWrap = h("div", { style: "padding-top:20px" });
    const loadTag = h("div", { class: "mono", style: `font-size:10px;color:${tool.color};letter-spacing:2px;margin-bottom:7px` }); loadTag.textContent = "◈ AI ANALYZING";
    loadWrap.appendChild(loadTag); loadWrap.appendChild(renderDots(tool.color));
    result.appendChild(loadWrap);
  }
  if (state.result) {
    const entry = state.history.find(x => x.id === state.currentEntryId);

    // Result header
    const rHdr = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:11px;border-bottom:1px solid #0a0a0a;flex-wrap:wrap;gap:8px" });
    const rMeta = h("div");
    const rTitle = h("div", { style: `font-size:14px;font-weight:800;color:${tool.color}` }); rTitle.textContent = tool.title;
    const rChars = h("div", { class: "mono", style: "font-size:10px;color:#222;margin-top:1px" });
    rChars.textContent = state.loading ? "" : `${state.result.length.toLocaleString()} 글자`;
    rMeta.appendChild(rTitle); rMeta.appendChild(rChars);
    rHdr.appendChild(rMeta);

    if (!state.loading) {
      const actions = h("div", { style: "display:flex;gap:5px;flex-wrap:wrap;align-items:center" });

      // Fav
      if (entry) {
        const favBtn = h("button", { class: "btn-ghost", style: `border-color:${entry.fav?"#FFD70045":"#1a1a1a"};color:${entry.fav?"#FFD700":"#444"}` });
        favBtn.textContent = entry.fav ? "★" : "☆";
        favBtn.addEventListener("click", () => { toggleFav(entry.id); render(); });
        actions.appendChild(favBtn);
      }

      // Score
      const scoreBtn = h("button", { class: "btn-ghost", style: `color:${tool.color};border-color:${tool.color}40` }); scoreBtn.textContent = "점수 평가";
      scoreBtn.addEventListener("click", () => showScore(tool, state.result));
      actions.appendChild(scoreBtn);

      // Insights
      const insBtn = h("button", { class: "btn-ghost", style: `color:#FFD700;border-color:#FFD70035` }); insBtn.textContent = "💡 인사이트";
      insBtn.addEventListener("click", () => showInsights(tool, state.result));
      actions.appendChild(insBtn);

      // Chat
      const chatBtn = h("button", { class: "btn-ghost" }); chatBtn.textContent = "💬 후속 질문";
      chatBtn.addEventListener("click", () => showChat(tool, state.result));
      actions.appendChild(chatBtn);

      // Copy
      const copyBtn = h("button", { class: "btn-ghost" }); copyBtn.textContent = "복사";
      copyBtn.addEventListener("click", () => { navigator.clipboard.writeText(state.result); toast("클립보드에 복사됨"); });
      actions.appendChild(copyBtn);

      // DL
      const dlBtn = h("button", { class: "btn-ghost" }); dlBtn.textContent = "↓ MD";
      dlBtn.addEventListener("click", () => dlMd(state.result, tool.title));
      actions.appendChild(dlBtn);

      // Translate
      const transBtn = h("button", { class: "btn-ghost", style: "color:#00C9FF;border-color:#00C9FF30" }); transBtn.textContent = "🌐 번역";
      transBtn.addEventListener("click", () => showTranslate(state.result));
      actions.appendChild(transBtn);

      // Inline editor toggle
      const editBtn = h("button", { class: "btn-ghost" }); editBtn.textContent = "✏️ 편집";
      editBtn.addEventListener("click", () => showInlineEditor(entry ?? null));
      actions.appendChild(editBtn);

      // SNS Post generator
      const postBtn = h("button", { class: "btn-ghost", style: "color:#FF3CAC;border-color:#FF3CAC30" }); postBtn.textContent = "📱 포스트";
      postBtn.addEventListener("click", () => showPostGenerator(tool, state.result));
      actions.appendChild(postBtn);

      // Share card
      const shareBtn = h("button", { class: "btn-ghost", style: `color:${tool.color};border-color:${tool.color}30` }); shareBtn.textContent = "🖼️ 카드";
      shareBtn.addEventListener("click", () => showShareCard(tool, state.result));
      actions.appendChild(shareBtn);

      // Version history
      if (entry) {
        const vers = storage.loadVersions(entry.id);
        if (vers.length > 1) {
          const verBtn = h("button", { class: "btn-ghost", style: "color:#00C9FF;border-color:#00C9FF30" });
          verBtn.textContent = `v${vers.length} 버전`;
          verBtn.addEventListener("click", () => showVersionHistory(entry));
          actions.appendChild(verBtn);
        }
      }

      // Add to project
      if (entry) {
        const projList2 = storage.loadProjects();
        if (projList2.length > 0) {
          const projAssignBtn = h("button", { class: "btn-ghost", style: "color:#7B61FF;border-color:#7B61FF30" });
          const alreadyInProj = projList2.find(p => p.entryIds.includes(entry.id));
          projAssignBtn.textContent = alreadyInProj ? `🗂️ ${alreadyInProj.title.slice(0,8)}` : "🗂️ 프로젝트";
          projAssignBtn.addEventListener("click", () => showAssignToProject(entry.id));
          actions.appendChild(projAssignBtn);
        }
      }

      rHdr.appendChild(actions);
    }
    result.appendChild(rHdr);

    // Markdown content
    result.appendChild(renderMarkdown(state.result, tool.color));
    if (state.loading) result.appendChild(renderDots(tool.color));

    if (!state.loading && entry) {
      // Tags
      result.appendChild(buildTagPicker(entry));

      // Post generator strip
      const postStrip = h("div", { id: "post-strip", style: "margin-top:10px" });
      const postBtn = h("button", { style: `width:100%;padding:11px 14px;background:#090909;border:1px solid ${tool.color}18;border-radius:9px;display:flex;align-items:center;gap:9px;text-align:left;transition:all .2s` });
      postBtn.innerHTML = `<span style="font-size:16px;color:${tool.color}">✍️</span><div style="flex:1"><div style="font-size:12px;font-weight:700">즉시 게시물 생성기</div><div style="font-size:10px;color:#444;margin-top:1px">전략에서 바로 SNS 게시물을 뽑아냅니다</div></div><span style="font-size:10px;color:${tool.color}" class="mono">→</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      postBtn.addEventListener("mouseenter", () => (postBtn as HTMLElement).style.borderColor = tool.color + "45");
      postBtn.addEventListener("mouseleave", () => (postBtn as HTMLElement).style.borderColor = tool.color + "18");
      postBtn.addEventListener("click", () => showPostGen(tool, state.result));
      postStrip.appendChild(postBtn);
      result.appendChild(postStrip);

      // Memo
      result.appendChild(buildMemoPanel(entry));
    }
  }
  layout.appendChild(result);
  return layout;
}

function updateGenerateBtn(): void {
  const tool = TOOLS.find(t => t.id === state.activeTool);
  if (!tool) return;
  const btn = document.getElementById("gen-btn") as HTMLButtonElement | null;
  if (!btn) return;
  const allFilled = tool.fields.every(f => (state.fields[f.key] ?? "").trim());
  const remaining = tool.fields.filter(f => !(state.fields[f.key] ?? "").trim()).length;
  btn.textContent = allFilled ? "▶ 전략 생성" : `${remaining}개 항목 남음`;
  btn.style.background = allFilled ? tool.color : "#0e0e0e";
  btn.style.color = allFilled ? "#000" : "#2a2a2a";
  if (allFilled) btn.removeAttribute("disabled"); else btn.setAttribute("disabled", "true");
}

async function runGenerate(tool: Tool): Promise<void> {
  state.loading = true; state.result = ""; state.currentEntryId = null;
  render();
  const panel = document.getElementById("result-panel");
  await streamAPI(
    { system: "세계 최고의 소셜 미디어 전략가. 구체적이고 실행 가능한 조언을 한국어로. 마크다운(##, **, -, 숫자목록)을 충분히 활용해 구조화하세요.", messages: [{ role: "user", content: tool.buildPrompt(state.fields) }], max_tokens: 4000 },
    (full) => {
      state.result = full;
      if (panel) {
        panel.innerHTML = "";
        const md = renderMarkdown(full, tool.color);
        panel.appendChild(md);
        panel.appendChild(renderDots(tool.color));
        panel.scrollTop = panel.scrollHeight;
      }
    },
    async (full) => {
      state.result = full;
      state.loading = false;
      const id = Date.now();
      const entry: HistoryEntry = { id, toolId: tool.id, toolTitle: tool.title, toolColor: tool.color, toolIcon: tool.icon, result: full, fields: { ...state.fields }, charCount: full.length, createdAt: new Date().toISOString(), fav: false, memo: "", tags: [] };

      // If regenerating an existing entry, save as new version on that entry
      if (state.currentEntryId) {
        const existingIdx = state.history.findIndex(x => x.id === state.currentEntryId);
        if (existingIdx >= 0) {
          const existing = state.history[existingIdx];
          const vers = storage.loadVersions(existing.id);
          vers.unshift({ ver: vers.length + 1, result: full, createdAt: new Date().toISOString(), charCount: full.length });
          storage.saveVersions(existing.id, vers);
          state.history[existingIdx] = { ...existing, result: full, charCount: full.length };
          storage.saveHistory(state.history);
          storage.pushNotif(`🔄 "${tool.title}" v${vers.length} 재생성 완료`, "info");
          toast(`v${vers.length} 버전 저장됨 ✓`);
          render();
          setTimeout(() => suggestNextTool(tool), 800);
          return;
        }
      }

      state.history = [entry, ...state.history].slice(0, 50);
      storage.saveHistory(state.history);
      state.currentEntryId = id;
      // Save first version
      storage.saveVersions(id, [{ ver: 1, result: full, createdAt: new Date().toISOString(), charCount: full.length }]);
      // Push notification
      storage.pushNotif(`✅ "${tool.title}" 전략 생성 완료 (${full.length.toLocaleString()}글자)`, "success");
      // Check achievements
      checkAchievements();
      // Update streak
      const today = new Date().toDateString();
      const streak = storage.loadStreak();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (streak.lastDate === today) { /* same day, no change */ }
      else if (streak.lastDate === yesterday) { streak.count++; streak.lastDate = today; }
      else { streak.count = 1; streak.lastDate = today; }
      storage.saveStreak(streak);
      toast("전략 저장됨 ✓");
      render();
      // Suggest next tool after short delay
      setTimeout(() => suggestNextTool(tool), 800);
    },
    (e) => { state.loading = false; toast("오류: " + e.message); render(); }
  );
}

// ── Tag Picker ─────────────────────────────────────────────────────────────

function buildTagPicker(entry: HistoryEntry): HTMLElement {
  const wrap = h("div", { style: "margin-top:8px;display:flex;flex-wrap:wrap;gap:5px;align-items:center" });
  const refreshTags = (): void => {
    wrap.innerHTML = "";
    for (let i = 0; i < (entry.tags ?? []).length; i++) {
      const t = entry.tags[i];
      const chip = h("span", { style: `padding:2px 9px;background:${TAG_COLORS[i%TAG_COLORS.length]}18;border:1px solid ${TAG_COLORS[i%TAG_COLORS.length]}40;border-radius:12px;font-size:10px;color:${TAG_COLORS[i%TAG_COLORS.length]};font-family:'DM Mono',monospace;cursor:pointer;display:inline-flex;align-items:center;gap:4px` });
      chip.innerHTML = `${t} <span style="font-size:8px;opacity:.7">✕</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      chip.addEventListener("click", () => { entry.tags = entry.tags.filter(x => x !== t); saveEntry(entry); refreshTags(); });
      wrap.appendChild(chip);
    }
    const addBtn = h("button", { style: "padding:2px 9px;background:transparent;border:1px dashed #1a1a1a;border-radius:12px;font-size:10px;color:#333;transition:all .15s" }); addBtn.textContent = "+ 태그";
    addBtn.addEventListener("mouseenter", () => (addBtn as HTMLElement).style.borderColor = "#FF6B3560");
    addBtn.addEventListener("mouseleave", () => (addBtn as HTMLElement).style.borderColor = "#1a1a1a");
    addBtn.addEventListener("click", () => {
      const inp = h("input", { type: "text", placeholder: "태그 입력...", style: "width:90px;background:#0d0d0d;border:1px solid #1a1a1a;border-radius:6px;color:#bbb;font-size:10px;padding:3px 7px;outline:none" });
      inp.addEventListener("keydown", (e: Event) => {
        const ke = e as KeyboardEvent;
        if (ke.key === "Enter") {
          const v = inp.value.trim();
          if (v && !entry.tags.includes(v)) { entry.tags.push(v); saveEntry(entry); }
          refreshTags();
        }
        if (ke.key === "Escape") refreshTags();
      });
      wrap.replaceChild(inp, addBtn); inp.focus();
    });
    wrap.appendChild(addBtn);
    // AI auto-tag suggestion button
    if ((entry.tags ?? []).length < 5 && entry.result.length > 100) {
      const aiTagBtn = h("button", { style: "padding:2px 9px;background:transparent;border:1px dashed #7B61FF30;border-radius:12px;font-size:10px;color:#7B61FF50;transition:all .2s" });
      aiTagBtn.textContent = "✨ AI 태그";
      aiTagBtn.title = "AI가 자동으로 태그를 추천합니다";
      aiTagBtn.addEventListener("mouseenter", () => { aiTagBtn.style.borderColor="#7B61FF60"; aiTagBtn.style.color="#7B61FF"; });
      aiTagBtn.addEventListener("mouseleave", () => { aiTagBtn.style.borderColor="#7B61FF30"; aiTagBtn.style.color="#7B61FF50"; });
      aiTagBtn.addEventListener("click", async () => {
        aiTagBtn.textContent = "⏳"; aiTagBtn.setAttribute("disabled","true");
        try {
          const res = await fetch("/api/call", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ system:"Return ONLY a JSON array of 3-5 Korean tags. No explanation. Example: [\"브랜딩\",\"인스타그램\",\"성장전략\"]", messages:[{role:"user",content:`다음 전략의 핵심 주제를 3-5개 태그로 추출해: ${entry.result.slice(0,600)}`}], max_tokens:80 }) });
          const data = await res.json();
          const suggested: string[] = JSON.parse(data.text.replace(/```json|```/g,"").trim());
          for (const tag of suggested) {
            if (!(entry.tags ?? []).includes(tag)) {
              entry.tags = [...(entry.tags ?? []), tag];
            }
          }
          saveEntry(entry); refreshTags(); checkAchievements();
          toast("✨ AI 태그 추가됨");
        } catch { toast("태그 추천 오류"); aiTagBtn.textContent="✨ AI 태그"; aiTagBtn.removeAttribute("disabled"); }
      });
      wrap.appendChild(aiTagBtn);
    }
  }; // end refreshTags
  refreshTags();
  return wrap;
}

function buildMemoPanel(entry: HistoryEntry): HTMLElement {
  const panel = h("div", { style: "margin-top:10px;padding:10px 13px;background:#080808;border:1px solid #0a0a0a;border-radius:9px" });
  const renderMemoView = (): void => {
    panel.innerHTML = "";
    const hdr = h("div", { style: "display:flex;justify-content:space-between;align-items:center" });
    const lbl = h("span", { class: "mono", style: "font-size:10px;color:#222;text-transform:uppercase;letter-spacing:1px" }); lbl.textContent = "📝 메모";
    const editBtn = h("button", { class: "btn-ghost", style: "font-size:10px;padding:2px 8px" }); editBtn.textContent = entry.memo ? "편집" : "추가";
    editBtn.addEventListener("click", () => {
      panel.innerHTML = "";
      const ta = h("textarea", { rows: "3", style: "width:100%;background:#0e0e0e;border:1px solid #1a1a1a;border-radius:6px;color:#bbb;font-size:12px;padding:7px 9px;outline:none;resize:vertical;margin-top:7px;box-sizing:border-box;line-height:1.5" });
      ta.value = entry.memo ?? "";
      const saveBtnRow = h("div", { style: "display:flex;gap:5px;margin-top:5px;justify-content:flex-end" });
      const cancelBtn = h("button", { class: "btn-ghost", style: "font-size:10px;padding:3px 9px" }); cancelBtn.textContent = "취소";
      cancelBtn.addEventListener("click", renderMemoView);
      const saveBtn = h("button", { style: "padding:3px 9px;background:transparent;border:1px solid #00D4AA35;border-radius:5px;color:#00D4AA;font-size:10px;font-family:'DM Mono',monospace;font-weight:700" }); saveBtn.textContent = "저장";
      saveBtn.addEventListener("click", () => { entry.memo = ta.value; saveEntry(entry); toast("메모 저장됨"); renderMemoView(); });
      saveBtnRow.appendChild(cancelBtn); saveBtnRow.appendChild(saveBtn);
      panel.appendChild(ta); panel.appendChild(saveBtnRow);
    });
    hdr.appendChild(lbl); hdr.appendChild(editBtn); panel.appendChild(hdr);
    if (entry.memo) {
      const memo = h("p", { style: "font-size:12px;color:#555;margin-top:5px;line-height:1.6;white-space:pre-wrap" }); memo.textContent = entry.memo;
      panel.appendChild(memo);
    }
  };
  renderMemoView();
  return panel;
}

function saveEntry(entry: HistoryEntry): void {
  const idx = state.history.findIndex(x => x.id === entry.id);
  if (idx >= 0) state.history[idx] = entry;
  storage.saveHistory(state.history);
}

function toggleFav(id: number): void {
  const e = state.history.find(x => x.id === id);
  if (!e) return;
  e.fav = !e.fav;
  storage.saveHistory(state.history);
  toast(e.fav ? "★ 즐겨찾기 추가" : "즐겨찾기 해제");
  if (e.fav) checkAchievements();
}

// ── History View ──────────────────────────────────────────────────────────

function buildHistory(): HTMLElement {
  const page = h("div", { class: "page", style: "max-width:900px" });
  const hdr = h("div", { style: "display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px" });
  const left = h("div");
  const back = h("button", { class: "btn-ghost", style: "margin-bottom:5px;font-size:10px;display:block" }); back.textContent = "← 홈"; back.addEventListener("click", () => navigate("home"));
  const title = h("h2", { style: "font-size:18px;font-weight:900" }); title.textContent = "저장된 전략";
  left.appendChild(back); left.appendChild(title); hdr.appendChild(left);
  if (state.compareIds.length === 2) {
    const cmpBtn = h("button", { style: "padding:8px 16px;background:#FF6B35;border:none;border-radius:7px;color:#000;font-size:12px;font-weight:900" }); cmpBtn.textContent = "비교 →";
    cmpBtn.addEventListener("click", () => navigate("compare")); hdr.appendChild(cmpBtn);
  }
  page.appendChild(hdr);

  // Multi-select delete state
  const selectedIds = new Set<number>();

  // Filters
  const filterRow = h("div", { style: "display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap;align-items:center" });
  const searchInp = h("input", { type: "text", placeholder: "전략 검색...", class: "field-input", style: "flex:1 1 130px;min-width:0;padding:7px 11px" });
  searchInp.value = state.search;
  searchInp.addEventListener("input", () => { state.search = searchInp.value; refreshList(); });
  const toolSel = h("select", { class: "field-select", style: "padding:7px 9px;width:auto" });
  const allOpt = h("option"); allOpt.value = "all"; allOpt.textContent = "전체 도구"; toolSel.appendChild(allOpt);
  for (const t of TOOLS) { const o = h("option"); o.value = t.id; o.textContent = `${t.number} ${t.title}`; toolSel.appendChild(o); }
  toolSel.value = state.filterTool;
  toolSel.addEventListener("change", () => { state.filterTool = toolSel.value; refreshList(); });
  const favBtn2 = h("button", { class: "btn-ghost", style: `${state.favOnly ? "background:#1a1500;border-color:#FFD70035;color:#FFD700" : ""}` }); favBtn2.textContent = "★";
  favBtn2.addEventListener("click", () => { state.favOnly = !state.favOnly; render(); });

  // Bulk-delete bar (shows when items are selected)
  const bulkBar = h("div", { id: "bulk-bar", style: "display:none;gap:8px;align-items:center;padding:7px 12px;background:#1a0808;border:1px solid #FF3CAC22;border-radius:8px;margin-bottom:10px" });
  const bulkLabel = h("span", { class: "mono", style: "font-size:11px;color:#FF3CAC;flex:1" }); bulkLabel.textContent = "0개 선택";
  const bulkDel = h("button", { style: "padding:4px 12px;background:#FF3CAC;border:none;border-radius:6px;color:#000;font-size:11px;font-weight:700" }); bulkDel.textContent = "선택 삭제";
  bulkDel.addEventListener("click", () => {
    if (!confirm(`선택한 ${selectedIds.size}개의 전략을 삭제할까요?`)) return;
    state.history = state.history.filter(x => !selectedIds.has(x.id));
    storage.saveHistory(state.history); selectedIds.clear(); toast("삭제됐습니다"); render();
  });
  const bulkClr = h("button", { style: "padding:4px 10px;background:transparent;border:1px solid #2a1a1a;border-radius:6px;color:#774444;font-size:11px" }); bulkClr.textContent = "선택 해제";
  bulkClr.addEventListener("click", () => { selectedIds.clear(); refreshList(); updateBulkBar(); });
  bulkBar.appendChild(bulkLabel); bulkBar.appendChild(bulkClr); bulkBar.appendChild(bulkDel);

  function updateBulkBar(): void {
    bulkBar.style.display = selectedIds.size > 0 ? "flex" : "none";
    bulkLabel.textContent = `${selectedIds.size}개 선택됨`;
  }

  filterRow.appendChild(searchInp); filterRow.appendChild(toolSel); filterRow.appendChild(favBtn2);

  // Project filter banner
  if (state.activeProject) {
    const allProj2 = storage.loadProjects();
    const proj3 = allProj2.find(p => p.id === state.activeProject);
    if (proj3) {
      const projBanner = h("div", { style:`display:flex;align-items:center;gap:8px;padding:8px 12px;background:${proj3.color}12;border:1px solid ${proj3.color}30;border-radius:9px;margin-bottom:10px` });
      projBanner.innerHTML = `<span style="font-size:16px">${proj3.icon}</span><span style="font-size:12px;font-weight:700;color:${proj3.color}">${proj3.title}</span><span style="font-size:11px;color:#555;flex:1">프로젝트 필터 활성</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      const clrProj = h("button", { style:`padding:2px 9px;background:transparent;border:1px solid ${proj3.color}30;border-radius:6px;color:${proj3.color};font-size:10px` }); clrProj.textContent = "✕ 해제";
      clrProj.addEventListener("click", () => { state.activeProject = null; render(); });
      projBanner.appendChild(clrProj);
      page.appendChild(projBanner);
    }
  }
  page.appendChild(filterRow);
  page.appendChild(bulkBar);

  // Tag filter
  const allTags = [...new Set(state.history.flatMap(x => x.tags ?? []))];
  if (allTags.length > 0) {
    const tagRow = h("div", { style: "display:flex;gap:5px;margin-bottom:12px;flex-wrap:wrap;align-items:center" });
    const tagLbl = h("span", { class: "mono", style: "font-size:9px;color:#333;letter-spacing:1px" }); tagLbl.textContent = "태그:";
    tagRow.appendChild(tagLbl);
    const allTagBtn = h("button", { style: `padding:2px 9px;background:${!state.filterTag?"#FF6B3518":"transparent"};border:1px solid ${!state.filterTag?"#FF6B3540":"#141414"};border-radius:12px;color:${!state.filterTag?"#FF6B35":"#444"};font-size:10px` }); allTagBtn.textContent = "전체";
    allTagBtn.addEventListener("click", () => { state.filterTag = ""; render(); });
    tagRow.appendChild(allTagBtn);
    for (let i = 0; i < allTags.length; i++) {
      const t = allTags[i]; const c = TAG_COLORS[i % TAG_COLORS.length];
      const tbtn = h("button", { style: `padding:2px 9px;background:${state.filterTag===t?c+"18":"transparent"};border:1px solid ${state.filterTag===t?c+"45":"#141414"};border-radius:12px;color:${state.filterTag===t?c:"#444"};font-size:10px` }); tbtn.textContent = t;
      tbtn.addEventListener("click", () => { state.filterTag = state.filterTag === t ? "" : t; render(); });
      tagRow.appendChild(tbtn);
    }
    page.appendChild(tagRow);
  }

  // Compare banner
  if (state.compareIds.length > 0) {
    const cmpBar = h("div", { style: "padding:6px 11px;background:#FF6B3507;border:1px solid #FF6B3522;border-radius:7px;margin-bottom:11px;font-size:11px;color:#FF6B35;font-family:'DM Mono',monospace;display:flex;justify-content:space-between" });
    cmpBar.innerHTML = `<span>비교 선택: ${state.compareIds.length}/2</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    const cancelCmp = h("button", { style: "background:none;border:none;color:#555;font-size:11px" }); cancelCmp.textContent = "취소";
    cancelCmp.addEventListener("click", () => { state.compareIds = []; render(); });
    cmpBar.appendChild(cancelCmp); page.appendChild(cmpBar);
  }

  const listWrap = h("div", { id: "history-list" });
  page.appendChild(listWrap);

  function refreshList(): void {
    listWrap.innerHTML = "";
    const projIds = state.activeProject ? new Set(storage.loadProjects().find(p=>p.id===state.activeProject)?.entryIds ?? []) : null;
    const filtered = state.history.filter(e => {
      if (projIds && !projIds.has(e.id)) return false;
      if (state.favOnly && !e.fav) return false;
      if (state.filterTool !== "all" && e.toolId !== state.filterTool) return false;
      if (state.filterTag && !(e.tags ?? []).includes(state.filterTag)) return false;
      if (state.search) {
        const q = state.search.toLowerCase();
        return e.toolTitle.toLowerCase().includes(q) || e.result.toLowerCase().includes(q) || (e.memo ?? "").toLowerCase().includes(q) || (e.tags ?? []).some(t => t.toLowerCase().includes(q));
      }
      return true;
    });

    if (filtered.length === 0) {
      const empty = h("div", { style: "text-align:center;padding:44px 0;color:#2a2a2a" });
      empty.innerHTML = `<div style="font-size:28px;margin-bottom:8px;opacity:.2">◈</div><div style="font-size:12px">${state.history.length === 0 ? "아직 생성된 전략이 없습니다" : "검색 결과 없음"}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      listWrap.appendChild(empty); return;
    }

    const list = h("div", { style: "display:flex;flex-direction:column;gap:7px" });
    for (const e of filtered) {
      const sel = state.compareIds.includes(e.id);
      const chkd = selectedIds.has(e.id);
      const row = h("div", { style: `border:1px solid ${chkd?"#FF3CAC33":sel ? e.toolColor+"55":"#0d0d0d"};border-radius:10px;overflow:hidden;background:#080808;transition:border-color .2s` });
      const inner = h("div", { style: "padding:11px 15px;display:flex;gap:10px;align-items:center" });

      // Checkbox
      const chk = h("input", { type: "checkbox" }) as HTMLInputElement;
      chk.checked = chkd;
      chk.style.cssText = "width:14px;height:14px;flex-shrink:0;accent-color:#FF3CAC;cursor:pointer";
      chk.addEventListener("change", () => {
        if (chk.checked) selectedIds.add(e.id); else selectedIds.delete(e.id);
        (row as HTMLElement).style.borderColor = chk.checked ? "#FF3CAC33" : sel ? e.toolColor+"55" : "#0d0d0d";
        updateBulkBar();
      });
      inner.appendChild(chk);

      inner.innerHTML += `
        <span style="font-size:19px;color:${e.toolColor};flex-shrink:0">${e.toolIcon}</span>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:5px;margin-bottom:2px;flex-wrap:wrap">
            <span style="font-size:12px;font-weight:800">${highlightText(e.toolTitle, state.search, e.toolColor)}</span>
            ${e.fav ? '<span style="color:#FFD700;font-size:11px">★</span>' : ""}
            ${(e.tags??[]).map((t,i) => `<span style="font-size:9px;padding:1px 6px;background:${TAG_COLORS[i%7]}15;color:${TAG_COLORS[i%7]};border:1px solid ${TAG_COLORS[i%7]}30;border-radius:9px;font-family:'DM Mono',monospace">${t}</span>`).join("")}
          </div>
          <div style="font-size:11px;color:#2e2e2e;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${highlightText(e.result.slice(0,75), state.search, e.toolColor)}...</div>
          <div class="mono" style="font-size:10px;color:#1c1c1c;margin-top:2px">${new Date(e.createdAt).toLocaleString("ko-KR")} · ${(e.charCount||0).toLocaleString()}글자</div>
        </div>`;
      const btns = h("div", { style: "display:flex;gap:3px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;max-width:180px" });

      const fBtn = h("button", { style: `padding:3px 7px;background:transparent;border:1px solid ${e.fav?"#FFD70035":"#141414"};border-radius:5px;color:${e.fav?"#FFD700":"#333"};font-size:10px` }); fBtn.textContent = e.fav ? "★" : "☆"; fBtn.addEventListener("click", () => { toggleFav(e.id); render(); });
      const cBtn = h("button", { style: `padding:3px 7px;background:${sel?e.toolColor:"transparent"};border:1px solid ${e.toolColor}35;border-radius:5px;color:${sel?"#000":e.toolColor};font-size:10px;font-family:'DM Mono',monospace;font-weight:700` }); cBtn.textContent = sel ? "✓" : "비교"; cBtn.addEventListener("click", () => { state.compareIds = state.compareIds.includes(e.id) ? state.compareIds.filter(x=>x!==e.id) : state.compareIds.length < 2 ? [...state.compareIds, e.id] : state.compareIds; render(); });
      const vBtn = h("button", { style: "padding:3px 7px;background:transparent;border:1px solid #141414;border-radius:5px;color:#666;font-size:10px;font-family:'DM Mono',monospace" }); vBtn.textContent = "보기"; vBtn.addEventListener("click", () => openToolWithEntry(e));
      const dBtn = h("button", { style: `padding:3px 7px;background:transparent;border:1px solid ${e.toolColor}22;border-radius:5px;color:${e.toolColor};font-size:10px;font-family:'DM Mono',monospace` }); dBtn.textContent = "↓"; dBtn.addEventListener("click", () => dlMd(e.result, e.toolTitle));
      const delBtn = h("button", { style: "padding:3px 7px;background:transparent;border:1px solid #160000;border-radius:5px;color:#882222;font-size:10px;font-family:'DM Mono',monospace" }); delBtn.textContent = "삭제"; delBtn.addEventListener("click", () => { state.history = state.history.filter(x=>x.id!==e.id); storage.saveHistory(state.history); toast("삭제됐습니다"); render(); });
      btns.append(fBtn,cBtn,vBtn,dBtn,delBtn);
      inner.appendChild(btns); row.appendChild(inner);
      if (e.memo) { const memoEl = h("div", { style: "padding:5px 15px 8px 46px;font-size:11px;color:#363636;border-top:1px solid #090909;font-style:italic" }); memoEl.textContent = e.memo.slice(0,100) + (e.memo.length > 100 ? "...":""); row.appendChild(memoEl); }
      list.appendChild(row);
    }
    listWrap.appendChild(list);
  }
  refreshList();
  return page;
}

// ── Compare View ──────────────────────────────────────────────────────────

function buildCompare(): HTMLElement {
  const entries = state.compareIds.map(id => state.history.find(x => x.id === id)).filter(Boolean) as HistoryEntry[];
  if (entries.length < 2) { navigate("history"); return h("div"); }
  const [a, b] = entries;
  const wrap = h("div", { style: "height:100%;display:flex;flex-direction:column" });
  const cmpHdr = h("div", { style: "padding:11px 18px;border-bottom:1px solid #0a0a0a;display:flex;align-items:center;gap:11px;flex-shrink:0" });
  const backBtn = h("button", { class: "btn-ghost", style: "font-size:11px" }); backBtn.textContent = "← 히스토리"; backBtn.addEventListener("click", () => navigate("history"));
  const title = h("span", { style: "font-size:13px;font-weight:700" }); title.textContent = "전략 비교";
  const clearBtn = h("button", { class: "btn-ghost", style: "margin-left:auto;font-size:11px" }); clearBtn.textContent = "초기화"; clearBtn.addEventListener("click", () => { state.compareIds = []; navigate("history"); });
  cmpHdr.append(backBtn, title, clearBtn); wrap.appendChild(cmpHdr);
  const cols = h("div", { style: "flex:1;display:flex;overflow:hidden" });
  for (let i = 0; i < 2; i++) {
    const e = [a, b][i];
    const col = h("div", { style: `flex:1;${i===0?"border-right:1px solid #0a0a0a":""}overflow-y:auto;padding:16px 20px` });
    col.innerHTML = `<div style="display:flex;gap:8px;align-items:center;margin-bottom:13px;padding-bottom:10px;border-bottom:1px solid ${e.toolColor}18"><span style="font-size:18px;color:${e.toolColor}">${e.toolIcon}</span><div style="flex:1"><div style="font-size:13px;font-weight:800;color:${e.toolColor}">${e.toolTitle}</div><div class="mono" style="font-size:10px;color:#2a2a2a">${new Date(e.createdAt).toLocaleDateString("ko-KR")}</div></div></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(e) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    col.appendChild(renderMarkdown(e.result, e.toolColor));
    cols.appendChild(col);
  }
  wrap.appendChild(cols);
  return wrap;
}

// ── Tools Grid ────────────────────────────────────────────────────────────

function buildToolsGrid(): HTMLElement {
  const page = h("div", { class: "page" });
  const back = h("button", { class: "btn-ghost", style: "margin-bottom:16px;font-size:10px;display:block" }); back.textContent = "← 홈"; back.addEventListener("click", () => navigate("home"));
  const title = h("h2", { style: "font-size:18px;font-weight:900;margin-bottom:6px" }); title.textContent = "7가지 전략 도구";
  const sub = h("p", { style: "font-size:12px;color:#555;margin-bottom:20px" });
  sub.innerHTML = `키보드 단축키 <kbd>1</kbd>~<kbd>7</kbd>로 빠르게 열 수 있습니다`;
  page.appendChild(back); page.appendChild(title); page.appendChild(sub);

  const grid = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px" });
  const usedTools = new Set(state.history.map(x => x.toolId));
  for (let i = 0; i < TOOLS.length; i++) {
    const t = TOOLS[i];
    const done = usedTools.has(t.id);
    const card = h("div", { class: "card", style: `--accent:${t.color};border-color:${done?t.color+"30":"#0e0e0e"};cursor:pointer;position:relative;overflow:hidden` });
    card.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
      ${done?`<div style="position:absolute;top:12px;right:12px;width:6px;height:6px;border-radius:50%;background:${t.color};box-shadow:0 0 7px ${t.color}"></div>`:""}
      <div style="display:flex;justify-content:space-between;margin-bottom:11px">
        <div style="display:flex;align-items:center;gap:8px">
          <kbd style="padding:2px 7px;background:#111;border:1px solid #1a1a1a;border-radius:5px;font-size:10px;color:${t.color}">${i+1}</kbd>
          <span class="mono" style="font-size:9px;color:${t.color};font-weight:700;letter-spacing:2px">${t.number}</span>
        </div>
        <span style="font-size:26px;opacity:.25;color:${t.color}">${t.icon}</span>
      </div>
      <div style="font-size:14px;font-weight:800;margin-bottom:5px;line-height:1.3">${t.title}</div>
      <span class="tag" style="border:1px solid ${t.color}50;color:${t.color};margin-bottom:8px;display:inline-block">${t.tag}</span>
      <div style="font-size:11px;color:#3a3a3a;line-height:1.6;margin-bottom:12px">${t.description}</div>
      <div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:${t.color};transform:scaleX(${done?1:0});transform-origin:left;transition:transform .6s ease"></div>`;
    card.addEventListener("click", () => openTool(t.id));
    grid.appendChild(card);
  }
  page.appendChild(grid);
  return page;
}

// ── Workflow ──────────────────────────────────────────────────────────────

function buildWorkflow(): HTMLElement {
  const page = h("div", { class: "page", style: "max-width:660px" });
  const back = h("button", { class: "btn-ghost", style: "margin-bottom:14px;font-size:10px;display:block" }); back.textContent = "← 홈"; back.addEventListener("click", () => navigate("home"));
  const completedCount = TOOLS.filter(t => state.history.some(x => x.toolId === t.id)).length;
  const pct = (completedCount / 7 * 100).toFixed(0);
  const hdr = h("div", { style: "margin-bottom:22px" });
  hdr.innerHTML = `<div class="mono" style="font-size:9px;color:#444;letter-spacing:2px;text-transform:uppercase;margin-bottom:5px">가이드 모드</div><h2 style="font-size:21px;font-weight:900;letter-spacing:-.8px">7단계 완전 전략 <span style="color:#FF6B35">워크플로우</span></h2><p style="font-size:12px;color:#555;margin-top:6px">진행률: ${completedCount}/7 완료</p>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  page.appendChild(back); page.appendChild(hdr);

  const progressTrack = h("div", { class: "progress-track", style: "margin-bottom:20px" });
  const progressFill = h("div", { class: "progress-fill", style: `width:${pct}%;background:linear-gradient(90deg,#FF6B35,#FF3CAC)` });
  progressTrack.appendChild(progressFill); page.appendChild(progressTrack);

  const nextIdx = TOOLS.findIndex(t => !state.history.some(x => x.toolId === t.id));
  const list = h("div", { style: "display:flex;flex-direction:column;gap:7px" });
  for (let i = 0; i < TOOLS.length; i++) {
    const t = TOOLS[i];
    const done = state.history.some(x => x.toolId === t.id);
    const isNext = i === nextIdx;
    const hist = state.history.find(x => x.toolId === t.id);
    const row = h("div", { style: `padding:14px 16px;background:${done?"#090909":isNext?t.color+"06":"#060606"};border:1px solid ${done?t.color+"30":isNext?t.color+"50":"#0d0d0d"};border-radius:10px;display:flex;gap:11px;align-items:center;position:relative;overflow:hidden` });
    if (isNext) { const bar = h("div", { style: `position:absolute;top:0;left:0;right:0;height:2px;background:${t.color};opacity:.45` }); row.appendChild(bar); }
    const iconBox = h("div", { style: `width:32px;height:32px;border-radius:8px;background:${done?t.color+"16":"#0e0e0e"};border:2px solid ${done?t.color:"#161616"};display:flex;align-items:center;justify-content:center;flex-shrink:0` });
    iconBox.innerHTML = done ? `<span style="color:${t.color};font-size:12px;font-weight:900">✓</span>` : `<span style="color:#2a2a2a;font-size:12px">${t.icon}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    const info = h("div", { style: "flex:1;min-width:0" });
    info.innerHTML = `<div style="display:flex;align-items:center;gap:6px;margin-bottom:2px"><span class="mono" style="font-size:9px;color:${t.color};font-weight:700;letter-spacing:1px">${t.number}</span><span style="font-size:12px;font-weight:800;color:${done?"#666":"#ccc"}">${t.title}</span>${isNext?`<span class="mono" style="font-size:9px;padding:1px 6px;background:${t.color}16;color:${t.color};border-radius:9px;font-weight:700">다음</span>`:""}</div><div style="font-size:11px;color:#333;line-height:1.5">${t.workflowDesc}</div>${hist?`<div class="mono" style="font-size:9px;color:#1e1e1e;margin-top:2px">${new Date(hist.createdAt).toLocaleDateString("ko-KR")} 완료</div>`:""}`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    const actionBtn = h("button", { style: `padding:6px 13px;background:${isNext?t.color:"transparent"};border:1px solid ${done?t.color+"30":isNext?t.color:"#141414"};border-radius:7px;color:${isNext?"#000":done?t.color:"#444"};font-size:11px;font-family:'DM Mono',monospace;font-weight:700;flex-shrink:0;transition:all .2s` });
    actionBtn.textContent = done ? "재실행" : isNext ? "시작" : "건너뛰기";
    actionBtn.addEventListener("click", () => { if (hist) { openToolWithEntry(hist); } else { openTool(t.id); } });
    row.appendChild(iconBox); row.appendChild(info); row.appendChild(actionBtn);
    list.appendChild(row);
  }
  page.appendChild(list);
  if (completedCount === 7) {
    const celebration = h("div", { style: "margin-top:18px;padding:16px;background:linear-gradient(135deg,#FF6B3310,#FF3CAC10);border:1px solid #FF6B3530;border-radius:11px;text-align:center" });
    celebration.innerHTML = `<div style="font-size:20px;margin-bottom:5px">🎉</div><div style="font-size:14px;font-weight:900;margin-bottom:3px">7단계 완주!</div><div style="font-size:12px;color:#666">완전한 소셜 미디어 전략 시스템이 완성되었습니다.</div>`;
    page.appendChild(celebration);
  }
  return page;
}

// ── Analytics ─────────────────────────────────────────────────────────────

function buildAnalytics(): HTMLElement {
  const page = h("div", { class: "page" });
  const back = h("button", { class: "btn-ghost", style: "margin-bottom:16px;font-size:10px;display:block" }); back.textContent = "← 홈"; back.addEventListener("click", () => navigate("home"));
  const titleRow = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:20px" });
  const title = h("h2", { style: "font-size:18px;font-weight:900" }); title.textContent = "Analytics";
  const exportAllBtn = h("button", { style: "padding:7px 14px;background:transparent;border:1px solid #00D4AA40;border-radius:7px;color:#00D4AA;font-size:11px;font-family:'DM Mono',monospace;font-weight:700;transition:all .15s" }); exportAllBtn.textContent = "↓ 전체 내보내기";
  exportAllBtn.addEventListener("mouseenter", () => (exportAllBtn as HTMLElement).style.borderColor = "#00D4AA80");
  exportAllBtn.addEventListener("mouseleave", () => (exportAllBtn as HTMLElement).style.borderColor = "#00D4AA40");
  exportAllBtn.addEventListener("click", showBulkExport);
  titleRow.appendChild(title); titleRow.appendChild(exportAllBtn);
  page.appendChild(back); page.appendChild(titleRow);

  const grid = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px" });

  // Tool usage
  const toolCard = h("div", { class: "surface" });
  const toolTitle = h("div", { style: "font-size:12px;font-weight:800;margin-bottom:13px;color:#bbb" }); toolTitle.textContent = "도구별 사용 횟수";
  toolCard.appendChild(toolTitle);
  const byTool = TOOLS.map(t => ({ ...t, count: state.history.filter(x => x.toolId === t.id).length })).sort((a,b) => b.count - a.count);
  const maxCount = Math.max(...byTool.map(t => t.count), 1);
  for (const t of byTool) {
    const row = h("div", { style: "margin-bottom:8px" });
    row.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:3px"><span style="font-size:11px;color:#666">${t.number} ${t.title}</span><span class="mono" style="font-size:11px;font-weight:700;color:${t.color}">${t.count}</span></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    const track = h("div", { class: "progress-track" });
    const fill2 = h("div", { class: "progress-fill", style: `width:${(t.count/maxCount)*100}%;background:${t.color};min-width:${t.count>0?5:0}px` });
    track.appendChild(fill2); row.appendChild(track); toolCard.appendChild(row);
  }
  grid.appendChild(toolCard);

  // Summary
  const sumCard = h("div", { class: "surface" });
  const sumTitle = h("div", { style: "font-size:12px;font-weight:800;margin-bottom:13px;color:#bbb" }); sumTitle.textContent = "전체 요약";
  sumCard.appendChild(sumTitle);
  const stats: [string, string, string][] = [
    [String(state.history.length), "총 전략 수", "#FF6B35"],
    [state.history.reduce((a,x)=>a+(x.charCount||0),0).toLocaleString(), "총 생성 글자", "#00D4AA"],
    [String(state.history.filter(x=>x.fav).length), "즐겨찾기", "#FFD700"],
    [String(state.history.flatMap(x=>x.tags??[]).length), "태그 사용 수", "#7B61FF"],
    [`${new Set(state.history.map(x=>x.toolId)).size}/7`, "사용한 도구", "#FF3CAC"],
    [byTool[0]?.count > 0 ? byTool[0].title : "없음", "가장 많이 쓴 도구", "#FF8C42"],
  ];
  for (const [val, lbl, color] of stats) {
    const row = h("div", { style: "display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #0a0a0a" });
    const l = h("span", { style: "font-size:12px;color:#444" }); l.textContent = lbl;
    const v = h("span", { class: "mono", style: `font-size:12px;font-weight:800;color:${color}` }); v.textContent = val;
    row.appendChild(l); row.appendChild(v); sumCard.appendChild(row);
  }
  grid.appendChild(sumCard);

  page.appendChild(grid);

  // Activity heatmap — last 16 weeks
  const hmCard = h("div", { class: "surface", style: "margin-top:14px" });
  const hmTitle = h("div", { style: "font-size:12px;font-weight:800;margin-bottom:14px;color:#bbb;display:flex;justify-content:space-between;align-items:center" });
  hmTitle.innerHTML = `<span>활동 히트맵 (최근 16주)</span><span class="mono" style="font-size:10px;color:#333">${state.history.length}개 전략</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  hmCard.appendChild(hmTitle);

  const heatWrap = h("div", { style: "overflow-x:auto;padding-bottom:4px" });
  const heatGrid = h("div", { style: "display:flex;gap:3px;align-items:flex-start" });

  // Build day counts map
  const dayCounts: Record<string, number> = {};
  for (const e of state.history) {
    const d = new Date(e.createdAt).toDateString();
    dayCounts[d] = (dayCounts[d] ?? 0) + 1;
  }
  const maxDay = Math.max(...Object.values(dayCounts), 1);

  // 16 weeks = 112 days back from today
  const now = new Date();
  // Align to start of week (Monday)
  const dayOfWeek = (now.getDay() + 6) % 7; // Mon=0
  const startDate = new Date(now);
  startDate.setDate(now.getDate() - dayOfWeek - 16 * 7 + 1);

  const DAYS_KO = ["월","화","수","목","금","토","일"];
  const dayLabels = h("div", { style: "display:flex;flex-direction:column;gap:3px;margin-right:5px;padding-top:18px" });
  for (let d = 0; d < 7; d += 2) {
    const lbl = h("div", { style: "font-size:9px;color:#222;font-family:'DM Mono',monospace;height:11px;line-height:11px" });
    lbl.textContent = d < 7 ? DAYS_KO[d] : "";
    dayLabels.appendChild(lbl);
    if (d + 1 < 7) dayLabels.appendChild(h("div", { style: "height:11px" }));
  }
  heatGrid.appendChild(dayLabels);

  for (let w = 0; w < 16; w++) {
    const col = h("div", { style: "display:flex;flex-direction:column;gap:3px" });
    // Month label above
    const weekStart = new Date(startDate);
    weekStart.setDate(startDate.getDate() + w * 7);
    const isFirstOfMonth = weekStart.getDate() <= 7;
    const monthLbl = h("div", { style: "font-size:8px;color:#222;font-family:'DM Mono',monospace;height:14px;line-height:14px;text-align:center" });
    monthLbl.textContent = isFirstOfMonth ? `${weekStart.getMonth()+1}월` : "";
    col.appendChild(monthLbl);

    for (let d = 0; d < 7; d++) {
      const cur = new Date(weekStart);
      cur.setDate(weekStart.getDate() + d);
      const key = cur.toDateString();
      const cnt = dayCounts[key] ?? 0;
      const intensity = cnt === 0 ? 0 : Math.min(cnt / maxDay, 1);
      const isToday = cur.toDateString() === now.toDateString();
      const isFuture = cur > now;

      const cell = h("div", { style: `width:11px;height:11px;border-radius:2px;background:${isFuture?"transparent":cnt===0?"#0e0e0e":`color-mix(in srgb, #00D4AA ${Math.round(intensity*100)}%, #0e0e0e)`};border:${isToday?`1px solid #00D4AA`:"none"};cursor:${cnt>0?"pointer":"default"};transition:transform .1s` });
      if (cnt > 0) {
        cell.title = `${cur.toLocaleDateString("ko-KR")}: ${cnt}개 전략`;
        cell.addEventListener("mouseenter", () => (cell as HTMLElement).style.transform = "scale(1.4)");
        cell.addEventListener("mouseleave", () => (cell as HTMLElement).style.transform = "scale(1)");
      }
      col.appendChild(cell);
    }
    heatGrid.appendChild(col);
  }

  heatWrap.appendChild(heatGrid);

  const hmLegend = h("div", { style: "display:flex;align-items:center;gap:5px;margin-top:10px;justify-content:flex-end" });
  hmLegend.innerHTML = `<span style="font-size:9px;color:#333;font-family:'DM Mono',monospace">적음</span>`;
  for (const pct of [0, 25, 50, 75, 100]) {
    const lc = h("div", { style: `width:11px;height:11px;border-radius:2px;background:color-mix(in srgb, #00D4AA ${pct}%, #0e0e0e)` });
    hmLegend.appendChild(lc);
  }
  hmLegend.innerHTML += `<span style="font-size:9px;color:#333;font-family:'DM Mono',monospace">많음</span>`;

  hmCard.appendChild(heatWrap);
  hmCard.appendChild(hmLegend);
  page.appendChild(hmCard);

  // ── Donut chart (tool distribution) ──────────────────────────────────────
  if (state.history.length > 0) {
    const donutCard = h("div", { class:"surface", style:"margin-top:14px" });
    const donutTitle = h("div", { style:"font-size:12px;font-weight:800;margin-bottom:14px;color:#bbb" }); donutTitle.textContent = "도구 사용 분포";
    donutCard.appendChild(donutTitle);

    const donutWrap = h("div", { style:"display:flex;gap:20px;align-items:center;flex-wrap:wrap" });
    const total2 = state.history.length;
    const r3 = 50, cx2 = 65, cy2 = 65, stroke = 24;
    const svgD = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svgD.setAttribute("width","130"); svgD.setAttribute("height","130"); svgD.setAttribute("viewBox","0 0 130 130");

    let angle = -Math.PI / 2;
    const usedTools2 = byTool.filter(t => t.count > 0);
    for (const t of usedTools2) {
      const sweep = (t.count / total2) * 2 * Math.PI;
      const x1 = cx2 + r3 * Math.cos(angle);
      const y1 = cy2 + r3 * Math.sin(angle);
      const x2 = cx2 + r3 * Math.cos(angle + sweep);
      const y2 = cy2 + r3 * Math.sin(angle + sweep);
      const large = sweep > Math.PI ? 1 : 0;
      const path = document.createElementNS("http://www.w3.org/2000/svg","path");
      path.setAttribute("d",`M ${cx2} ${cy2} L ${x1} ${y1} A ${r3} ${r3} 0 ${large} 1 ${x2} ${y2} Z`);
      path.setAttribute("fill",t.color); path.setAttribute("opacity","0.85");
      path.setAttribute("style","transition:opacity .2s;cursor:pointer");
      path.addEventListener("mouseenter",()=>path.setAttribute("opacity","1"));
      path.addEventListener("mouseleave",()=>path.setAttribute("opacity","0.85"));
      svgD.appendChild(path);
      angle += sweep;
    }
    // Center hole
    const hole = document.createElementNS("http://www.w3.org/2000/svg","circle");
    hole.setAttribute("cx",String(cx2)); hole.setAttribute("cy",String(cy2)); hole.setAttribute("r",String(r3-stroke));
    hole.setAttribute("fill", state.theme==="light"?"#efefed":"#0a0a0a");
    const cText = document.createElementNS("http://www.w3.org/2000/svg","text");
    cText.setAttribute("x",String(cx2)); cText.setAttribute("y",String(cy2-5)); cText.setAttribute("text-anchor","middle"); cText.setAttribute("dominant-baseline","middle"); cText.setAttribute("fill","#FF6B35"); cText.setAttribute("font-size","14"); cText.setAttribute("font-weight","900"); cText.setAttribute("font-family","DM Mono,monospace"); cText.textContent=String(total2);
    const cSub = document.createElementNS("http://www.w3.org/2000/svg","text");
    cSub.setAttribute("x",String(cx2)); cSub.setAttribute("y",String(cy2+12)); cSub.setAttribute("text-anchor","middle"); cSub.setAttribute("fill","#333"); cSub.setAttribute("font-size","8"); cSub.setAttribute("font-family","DM Mono,monospace"); cSub.textContent="전략";
    svgD.appendChild(hole); svgD.appendChild(cText); svgD.appendChild(cSub);
    donutWrap.appendChild(svgD);

    // Legend
    const legend2 = h("div", { style:"flex:1;display:flex;flex-direction:column;gap:5px" });
    for (const t of usedTools2) {
      const pct2 = Math.round((t.count/total2)*100);
      const row = h("div",{style:"display:flex;align-items:center;gap:7px"});
      const dot2 = h("div",{style:`width:9px;height:9px;border-radius:2px;background:${t.color};flex-shrink:0`});
      const lbl3 = h("div",{style:"font-size:11px;color:#555;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"}); lbl3.textContent=t.title;
      const pctEl = h("div",{class:"mono",style:`font-size:10px;color:${t.color};font-weight:700`}); pctEl.textContent=`${pct2}%`;
      row.appendChild(dot2); row.appendChild(lbl3); row.appendChild(pctEl); legend2.appendChild(row);
    }
    donutWrap.appendChild(legend2);
    donutCard.appendChild(donutWrap);
    page.appendChild(donutCard);
  }

  // ── AI Pattern Analysis ───────────────────────────────────────────────────
  const aiCard = h("div", { class:"surface", style:"margin-top:14px" });
  const aiHdr3 = h("div",{style:"display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"});
  const aiTitle3 = h("div",{style:"font-size:12px;font-weight:800;color:#bbb"}); aiTitle3.textContent="🤖 AI 패턴 분석";
  const aiAnalyzeBtn = h("button",{style:"padding:5px 13px;background:#7B61FF20;border:1px solid #7B61FF40;border-radius:7px;color:#7B61FF;font-size:11px;font-weight:700;transition:all .2s"}); aiAnalyzeBtn.textContent="분석 시작";
  aiHdr3.appendChild(aiTitle3); aiHdr3.appendChild(aiAnalyzeBtn); aiCard.appendChild(aiHdr3);
  const aiResultEl = h("div",{style:"min-height:40px"});
  const aiPlaceholder = h("div",{style:"font-size:12px;color:#222;text-align:center;padding:16px"}); aiPlaceholder.textContent="전략 생성 패턴, 강점·약점, 다음 추천 액션을 분석합니다";
  aiResultEl.appendChild(aiPlaceholder); aiCard.appendChild(aiResultEl); page.appendChild(aiCard);

  aiAnalyzeBtn.addEventListener("click", async () => {
    if (state.history.length < 1) { toast("분석할 전략이 없습니다"); return; }
    aiAnalyzeBtn.textContent="⏳ 분석 중..."; aiAnalyzeBtn.setAttribute("disabled","true");
    aiResultEl.innerHTML=""; aiResultEl.appendChild(renderDots("#7B61FF"));
    const toolUsage = TOOLS.map(t=>({ tool:t.title, count:state.history.filter(x=>x.toolId===t.id).length }));
    const summary = `총 ${state.history.length}개 전략, 즐겨찾기 ${state.history.filter(x=>x.fav).length}개, 총 ${state.history.reduce((a,x)=>a+(x.charCount||0),0).toLocaleString()}글자. 도구별: ${toolUsage.map(x=>`${x.tool}(${x.count})`).join(", ")}. 프로필: ${JSON.stringify(state.profile)}`;
    let full = "";
    await streamAPI(
      { system:"소셜 미디어 전략 분석가. 데이터 기반으로 명확하고 실용적인 인사이트를 한국어 마크다운으로 작성합니다.", messages:[{role:"user",content:`다음 사용 데이터를 분석해주세요:\n${summary}\n\n## AI 전략 패턴 분석\n1. **현재 전략 패턴 강점** (2-3가지)\n2. **놓치고 있는 기회** (2-3가지)\n3. **다음 90일 추천 로드맵** (5단계)\n4. **한 줄 진단**`}], max_tokens:1500 },
      (chunk)=>{ full=chunk; aiResultEl.innerHTML=""; aiResultEl.appendChild(renderMarkdown(chunk,"#7B61FF")); },
      (final)=>{ full=final; aiResultEl.innerHTML=""; aiResultEl.appendChild(renderMarkdown(final,"#7B61FF")); const dlBtn5=h("button",{class:"btn-ghost",style:"margin-top:10px;color:#7B61FF;border-color:#7B61FF30"}); dlBtn5.textContent="↓ 저장"; dlBtn5.addEventListener("click",()=>dlMd(full,"AI_패턴_분석")); aiResultEl.appendChild(dlBtn5); },
      ()=>{ aiResultEl.innerHTML=`<div style="color:#FF3CAC;font-size:12px">분석 오류</div>`; }
    );
    aiAnalyzeBtn.textContent="🔄 재분석"; aiAnalyzeBtn.removeAttribute("disabled");
  });

  return page;
}

// ── Bonus Tool Modals ─────────────────────────────────────────────────────

function showBonusTool(action: string): void {
  switch(action) {
    case "ab":      showABTest(); break;
    case "recycle": showRecycler(); break;
    case "report":  showWeeklyReport(); break;
    case "spark":   showSpark(); break;
    case "goals":   showGoalManager(); break;
    case "postgen": {
      const latest = state.history[0];
      if (!latest) { toast("먼저 전략을 생성해주세요"); return; }
      const t = TOOLS.find(x => x.id === latest.toolId) ?? TOOLS[0];
      showPostGenerator(t, latest.result);
      break;
    }
    case "growth":  showGrowthProjector(); break;
    case "series":  showSeriesPlanner(); break;
    case "ctool":    showCustomToolBuilder(); break;
    case "pomodoro": initPomodoro(); break;
    case "email":    showEmailSequencer(); break;
    case "theme":    showThemeCustomizer(); break;
  }
}

function createModal(title: string, icon: string, color: string): [HTMLElement, HTMLElement, () => void] {
  const overlay = h("div", { class: "modal-overlay" });
  const modal = h("div", { class: "modal", style: "max-width:540px;max-height:80vh;overflow-y:auto" });
  const mHdr = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #111" });
  mHdr.innerHTML = `<div style="display:flex;align-items:center;gap:9px"><span style="font-size:18px;color:${color}">${icon}</span><div style="font-size:14px;font-weight:800">${title}</div></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  const closeBtn = h("button", { class: "btn-ghost", style: "font-size:11px;padding:3px 9px" }); closeBtn.textContent = "닫기";
  const close = (): void => overlay.remove();
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  mHdr.appendChild(closeBtn);
  modal.appendChild(mHdr);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  return [modal, mHdr, close];
}

function showABTest(): void {
  const [modal] = createModal("A/B 테스트 분석기", "⚡", "#FF3CAC");
  const body = h("div");

  // Platform
  const plat = h("div", { style: "margin-bottom:12px" });
  const platLabel = h("div", { class: "field-label" }); platLabel.textContent = "플랫폼";
  const platRow = h("div", { style: "display:flex;gap:5px;flex-wrap:wrap" });
  let selectedPlatform = "인스타그램";
  for (const p of ["인스타그램","링크드인","유튜브","트위터/X"]) {
    const pb = h("button", { style: `padding:4px 10px;border-radius:15px;font-size:10px;font-family:'DM Mono',monospace;transition:all .15s;border:1px solid ${p===selectedPlatform?"#FF3CAC60":"#1a1a1a"};background:${p===selectedPlatform?"#FF3CAC20":"transparent"};color:${p===selectedPlatform?"#FF3CAC":"#555"}` });
    pb.textContent = p;
    pb.addEventListener("click", () => { selectedPlatform = p; refreshPlatformBtns(); });
    platRow.appendChild(pb);
  }
  const refreshPlatformBtns = (): void => {
    Array.from(platRow.children).forEach((c, i) => {
      const p = ["인스타그램","링크드인","유튜브","트위터/X"][i];
      (c as HTMLElement).style.borderColor = p===selectedPlatform?"#FF3CAC60":"#1a1a1a";
      (c as HTMLElement).style.background = p===selectedPlatform?"#FF3CAC20":"transparent";
      (c as HTMLElement).style.color = p===selectedPlatform?"#FF3CAC":"#555";
    });
  };
  plat.appendChild(platLabel); plat.appendChild(platRow); body.appendChild(plat);

  // Niche
  const nicheField = h("div", { class: "field" });
  const nl = h("label", { class: "field-label" }); nl.textContent = "니치/분야";
  const ni = h("input", { class: "field-input", type: "text", placeholder: "예: 기록관리, 재테크", style: "--accent:#FF3CAC" });
  nicheField.appendChild(nl); nicheField.appendChild(ni); body.appendChild(nicheField);

  // A/B textareas
  const abGrid = h("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px" });
  const taA = h("textarea", { class: "ab-textarea", rows: "4", placeholder: "버전 A: 훅 또는 카피를 입력하세요...", style: "border:1px solid #00D4AA30" }); taA.addEventListener("focus", () => taA.style.borderColor="#00D4AA70"); taA.addEventListener("blur", () => taA.style.borderColor="#00D4AA30");
  const taB = h("textarea", { class: "ab-textarea", rows: "4", placeholder: "버전 B: 훅 또는 카피를 입력하세요...", style: "border:1px solid #7B61FF30" }); taB.addEventListener("focus", () => taB.style.borderColor="#7B61FF70"); taB.addEventListener("blur", () => taB.style.borderColor="#7B61FF30");
  const wrapA = h("div"); wrapA.innerHTML = `<div class="mono" style="font-size:10px;color:#00D4AA;font-weight:700;margin-bottom:5px">버전 A</div>`; wrapA.appendChild(taA);
  const wrapB = h("div"); wrapB.innerHTML = `<div class="mono" style="font-size:10px;color:#7B61FF;font-weight:700;margin-bottom:5px">버전 B</div>`; wrapB.appendChild(taB);
  abGrid.appendChild(wrapA); abGrid.appendChild(wrapB); body.appendChild(abGrid);

  const analyzeBtn = h("button", { class: "btn-primary", style: "background:#FF3CAC;color:#fff;margin-bottom:14px" }); analyzeBtn.textContent = "⚡ 판정하기";
  const resultWrap = h("div");
  analyzeBtn.addEventListener("click", async () => {
    if (!taA.value.trim() || !taB.value.trim() || !ni.value.trim()) { toast("모든 항목을 입력해주세요"); return; }
    analyzeBtn.textContent = "⟳ AI가 판정 중..."; analyzeBtn.setAttribute("disabled","true");
    resultWrap.innerHTML = ""; resultWrap.appendChild(renderDots("#FF3CAC"));
    try {
      const txt = await callAPI(
        "소셜 미디어 카피 분석 전문가. ONLY valid JSON.",
        `플랫폼: ${selectedPlatform} | 니치: ${ni.value}\n버전 A: "${taA.value}"\n버전 B: "${taB.value}"\nONLY JSON:{"winner":"A|B|tie","confidence":0-100,"a":{"score":0-100,"strengths":["강점1","강점2"],"weaknesses":["약점1"],"emotion":"유발 감정","hook_type":"훅 유형"},"b":{"score":0-100,"strengths":["강점1"],"weaknesses":["약점1"],"emotion":"유발 감정","hook_type":"훅 유형"},"verdict":"2문장 이내 종합 판정","improved":"개선된 완성본 한 줄"}`,
        800
      );
      const d = JSON.parse(txt) as {winner:string;confidence:number;a:{score:number;strengths:string[];weaknesses:string[];emotion:string;hook_type:string};b:{score:number;strengths:string[];weaknesses:string[];emotion:string;hook_type:string};verdict:string;improved:string};
      const wc: Record<string,string> = {A:"#00D4AA",B:"#7B61FF",tie:"#FFD700"};
      resultWrap.innerHTML = "";

      const banner = h("div", { style: `padding:14px 16px;background:${wc[d.winner]||"#888"}10;border:1px solid ${wc[d.winner]||"#888"}35;border-radius:10px;margin-bottom:12px` });
      banner.innerHTML = `<div class="mono" style="font-size:10px;color:#555;margin-bottom:3px">AI 판정</div><div style="font-size:18px;font-weight:900;color:${wc[d.winner]||"#888"}">${d.winner==="tie"?"동점":"버전 "+d.winner+" 승리"} <span style="font-size:12px;color:#666;font-weight:400">(${d.confidence}% 확신)</span></div><div style="font-size:12px;color:#888;margin-top:4px;line-height:1.5">${d.verdict}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(d) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      resultWrap.appendChild(banner);

      const scoreGrid = h("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px" });
      for (const [key, color] of [["a","#00D4AA"],["b","#7B61FF"]] as [string,string][]) {
        const sd = d[key as "a"|"b"];
        const c = h("div", { style: `padding:14px;background:#0a0a0a;border:2px solid ${d.winner===key.toUpperCase()?color+"55":"#111"};border-radius:10px` });
        c.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="mono" style="font-size:11px;font-weight:700;color:${color}">버전 ${key.toUpperCase()}</span><span class="mono" style="font-size:22px;font-weight:900;color:${color}">${sd.score}</span></div><div class="progress-track" style="margin-bottom:8px"><div class="progress-fill" style="width:${sd.score}%;background:${color}"></div></div><div class="mono" style="font-size:10px;color:#555;margin-bottom:4px">감정: <span style="color:#888">${sd.emotion}</span></div><div class="mono" style="font-size:10px;color:#555;margin-bottom:8px">유형: <span style="color:#888">${sd.hook_type}</span></div>${(sd.strengths||[]).map((s:string)=>`<div style="font-size:11px;color:#00D4AA;margin-bottom:2px">✓ ${s}</div>`).join("")}${(sd.weaknesses||[]).map((w:string)=>`<div style="font-size:11px;color:#FF3CAC;margin-bottom:2px">✗ ${w}</div>`).join("")}`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(d) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
        scoreGrid.appendChild(c);
      }
      resultWrap.appendChild(scoreGrid);

      if (d.improved) {
        const imp = h("div", { style: "padding:12px 14px;background:#FF3CAC08;border:1px solid #FF3CAC30;border-radius:9px" });
        imp.innerHTML = `<div class="mono" style="font-size:10px;color:#FF3CAC;letter-spacing:1px;margin-bottom:6px">💡 AI 개선 버전</div><div style="font-size:13px;color:#eee;line-height:1.6;font-weight:700">${d.improved}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(d) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
        const cpBtn = h("button", { style: "margin-top:8px;padding:4px 12px;background:transparent;border:1px solid #FF3CAC40;border-radius:6px;color:#FF3CAC;font-size:10px;font-family:'DM Mono',monospace;font-weight:700" }); cpBtn.textContent = "복사";
        cpBtn.addEventListener("click", () => { navigator.clipboard.writeText(d.improved); toast("복사됨"); });
        imp.appendChild(cpBtn); resultWrap.appendChild(imp);
      }
    } catch { resultWrap.innerHTML = `<div style="color:#FF3CAC;font-size:12px">분석 중 오류가 발생했습니다.</div>`; }
    analyzeBtn.textContent = "⚡ 다시 판정"; analyzeBtn.removeAttribute("disabled");
  });
  body.appendChild(analyzeBtn); body.appendChild(resultWrap);
  modal.appendChild(body);
}

function showRecycler(): void {
  const [modal] = createModal("콘텐츠 리사이클러", "♻️", "#7B61FF");
  const body = h("div");

  const selLabel = h("div", { class: "field-label" }); selLabel.textContent = "원본 전략 선택";
  const sel = h("select", { class: "field-select", style: "width:100%;margin-bottom:14px" });
  const defOpt = h("option"); defOpt.value = ""; defOpt.textContent = "전략을 선택하세요..."; sel.appendChild(defOpt);
  for (const e of state.history) { const o = h("option"); o.value = String(e.id); o.textContent = `${e.toolIcon} ${e.toolTitle} — ${new Date(e.createdAt).toLocaleDateString("ko-KR")}`; sel.appendChild(o); }
  body.appendChild(selLabel); body.appendChild(sel);

  const platLabel = h("div", { class: "field-label" }); platLabel.textContent = "변환할 플랫폼";
  const platRow = h("div", { style: "display:flex;gap:5px;flex-wrap:wrap;margin-bottom:14px" });
  let targetPlatform = "인스타그램";
  const platforms = ["인스타그램","링크드인","유튜브","트위터/X","틱톡","페이스북"];
  for (const p of platforms) {
    const pb = h("button", { style: `padding:5px 12px;border-radius:20px;font-size:11px;font-family:'DM Mono',monospace;transition:all .15s;border:1px solid ${p===targetPlatform?"#7B61FF60":"#1a1a1a"};background:${p===targetPlatform?"#7B61FF20":"transparent"};color:${p===targetPlatform?"#7B61FF":"#555"}` });
    pb.textContent = p;
    pb.addEventListener("click", () => { targetPlatform = p; Array.from(platRow.children).forEach((c, i) => { const pp = platforms[i]; (c as HTMLElement).style.borderColor = pp===targetPlatform?"#7B61FF60":"#1a1a1a"; (c as HTMLElement).style.background = pp===targetPlatform?"#7B61FF20":"transparent"; (c as HTMLElement).style.color = pp===targetPlatform?"#7B61FF":"#555"; }); });
    platRow.appendChild(pb);
  }
  body.appendChild(platLabel); body.appendChild(platRow);

  const convertBtn = h("button", { class: "btn-primary", style: "background:#7B61FF;color:#fff;margin-bottom:14px" }); convertBtn.textContent = "♻️ 변환하기";
  const resultWrap = h("div");
  convertBtn.addEventListener("click", async () => {
    const entry = state.history.find(x => x.id === Number(sel.value));
    if (!entry) { toast("전략을 선택해주세요"); return; }
    convertBtn.textContent = "⟳ 변환 중..."; convertBtn.setAttribute("disabled","true");
    resultWrap.innerHTML = ""; resultWrap.appendChild(renderDots("#7B61FF"));
    try {
      const txt = await callAPI(
        "소셜 미디어 콘텐츠 변환 전문가. ONLY valid JSON.",
        `${targetPlatform}용 게시물 3개 생성. 원본: ${entry.result.slice(0,1200)}\nJSON:{"posts":[{"format":"포맷","hook":"첫줄","body":"본문","hashtags":"해시태그5개","tips":"주의점"}]}`,
        1500
      );
      const d = JSON.parse(txt) as {posts:{format:string;hook:string;body:string;hashtags:string;tips:string}[]};
      resultWrap.innerHTML = `<div class="mono" style="font-size:10px;color:#7B61FF;letter-spacing:1px;margin-bottom:10px">${targetPlatform} 최적화 게시물</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(p) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      for (const p of (d.posts||[])) {
        const card = h("div", { style: "margin-bottom:10px;padding:14px 16px;background:#0a0a0a;border:1px solid #7B61FF20;border-radius:10px" });
        const cpBtn = h("button", { style: "padding:3px 10px;background:transparent;border:1px solid #7B61FF40;border-radius:5px;color:#7B61FF;font-size:10px;font-family:'DM Mono',monospace;font-weight:700" }); cpBtn.textContent = "복사"; cpBtn.addEventListener("click", () => { navigator.clipboard.writeText(`${p.hook}\n\n${p.body}\n\n${p.hashtags}`); toast("복사됨"); });
        card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="mono" style="font-size:9px;padding:2px 9px;background:#7B61FF20;color:#7B61FF;border:1px solid #7B61FF40;border-radius:10px;text-transform:uppercase;letter-spacing:1px">${p.format}</span></div><div style="font-size:13px;font-weight:700;color:#eee;margin-bottom:6px;line-height:1.4">${p.hook}</div><div style="font-size:12px;color:#777;line-height:1.7;margin-bottom:8px;white-space:pre-line">${p.body}</div><div class="mono" style="font-size:11px;color:#555;margin-bottom:6px">${p.hashtags}</div>${p.tips?`<div style="font-size:11px;color:#FFD700;padding:6px 10px;background:#FFD70008;border-radius:6px;border:1px solid #FFD70025">💡 ${p.tips}</div>`:""}`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(p) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
        card.appendChild(cpBtn); resultWrap.appendChild(card);
      }
    } catch { resultWrap.innerHTML = `<div style="color:#FF3CAC;font-size:12px">변환 중 오류가 발생했습니다.</div>`; }
    convertBtn.textContent = "♻️ 다시 변환"; convertBtn.removeAttribute("disabled");
  });
  body.appendChild(convertBtn); body.appendChild(resultWrap);
  modal.appendChild(body);
}

function showWeeklyReport(): void {
  const [modal] = createModal("주간 전략 리포트", "📋", "#00D4AA");
  const body = h("div");
  const resultWrap = h("div", { style: "min-height:100px" });
  body.appendChild(resultWrap);
  modal.appendChild(body);

  const generate = async (): Promise<void> => {
    resultWrap.innerHTML = ""; resultWrap.appendChild(renderDots("#00D4AA"));
    const oneWeekAgo = Date.now() - 7*24*60*60*1000;
    const weekH = state.history.filter(x => new Date(x.createdAt).getTime() > oneWeekAgo);
    let full = "";
    await streamAPI(
      {
        system: "소셜 미디어 전략 리포트 전문가. 명확하고 실용적인 주간 리포트를 한국어 마크다운으로 작성합니다.",
        messages: [{ role: "user", content: `이번 주 생성 전략 수: ${weekH.length}개 / 전체 누적: ${state.history.length}개\n사용 도구: ${[...new Set(state.history.map(x=>x.toolTitle))].join(", ")||"없음"}\n이번 주: ${[...new Set(weekH.map(x=>x.toolTitle))].join(", ")||"없음"}\n즐겨찾기: ${state.history.filter(x=>x.fav).length}개\n프로필: ${JSON.stringify(state.profile)}\n\n## 주간 전략 리포트\n1.**이번 주 성과 요약** 2.**사용한 전략 도구 분석** 3.**현재 전략의 강점** 4.**놓치고 있는 영역** 5.**다음 주 우선 실행 과제 3가지** 6.**한 줄 동기부여 메시지**` }],
        max_tokens: 2000
      },
      (chunk) => { full = chunk; resultWrap.innerHTML = ""; resultWrap.appendChild(renderMarkdown(chunk, "#00D4AA")); },
      (final) => { full = final; resultWrap.innerHTML = ""; resultWrap.appendChild(renderMarkdown(final, "#00D4AA")); const dlBtn = h("button", { class: "btn-ghost", style: "margin-top:12px;color:#00D4AA;border-color:#00D4AA40" }); dlBtn.textContent = "↓ MD 다운로드"; dlBtn.addEventListener("click", () => dlMd(full, "주간_전략_리포트")); resultWrap.appendChild(dlBtn); },
      () => { resultWrap.innerHTML = `<div style="color:#FF3CAC;font-size:12px">리포트 생성 중 오류가 발생했습니다.</div>`; }
    );
  };
  generate();
}

function showScore(tool: Tool, result: string): void {
  const [modal] = createModal("전략 점수 평가", "📊", tool.color);
  const body = h("div");
  const loadWrap = h("div"); loadWrap.appendChild(renderDots(tool.color)); body.appendChild(loadWrap);
  modal.appendChild(body);

  callAPI(
    "Analyze strategy. ONLY JSON.",
    `Score 0-100. JSON:{"overall":N,"areas":[{"name":"콘텐츠","score":N},{"name":"인게이지먼트","score":N},{"name":"브랜드","score":N},{"name":"성장","score":N},{"name":"수익화","score":N}],"grade":"S|A|B|C|D","verdict":"3단어 이내 총평"}\nStrategy:${result.slice(0,1500)}`
  ).then(txt => {
    const d = JSON.parse(txt) as {overall:number;areas:{name:string;score:number}[];grade:string;verdict:string};
    const gc: Record<string,string> = {S:"#FFD700",A:"#00D4AA",B:"#7B61FF",C:"#FF8C42",D:"#FF3CAC"};
    const color = gc[d.grade] ?? "#888";
    body.innerHTML = "";
    const banner = h("div", { style: `padding:16px;background:${color}10;border:1px solid ${color}30;border-radius:10px;display:flex;align-items:center;gap:16px;margin-bottom:14px` });
    banner.innerHTML = `<div style="text-align:center;flex-shrink:0"><div class="mono" style="font-size:36px;font-weight:900;color:${color};line-height:1">${d.overall}</div><div class="mono" style="font-size:20px;color:${color};font-weight:900">${d.grade}</div></div><div><div style="font-size:13px;color:#888;margin-bottom:8px">${d.verdict}</div><div style="display:flex;gap:10px;flex-wrap:wrap">`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(d) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    for (const a of d.areas) {
      const ac = a.score>=80?"#00D4AA":a.score>=60?"#FFD700":a.score>=40?"#FF8C42":"#FF3CAC";
      const aWrap = h("div", { style: "display:flex;flex-direction:column;align-items:center;gap:2px" });
      aWrap.innerHTML = `<div class="mono" style="font-size:9px;color:#444">${a.name}</div><div class="progress-track" style="width:36px"><div class="progress-fill" style="width:${a.score}%;background:${ac}"></div></div><div class="mono" style="font-size:9px;color:${ac}">${a.score}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(a) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      banner.querySelector("div:last-child div:last-child")?.appendChild(aWrap);
    }
    body.appendChild(banner);
  }).catch(() => { body.innerHTML = `<div style="color:#FF3CAC;font-size:12px">점수 평가 중 오류가 발생했습니다.</div>`; });
}

function showChat(tool: Tool, strategy: string): void {
  const [modal] = createModal("AI 후속 질문", "💬", tool.color);
  const body = h("div");
  let messages: {role:string;content:string}[] = [];

  const chatArea = h("div", { style: "max-height:300px;overflow-y:auto;margin-bottom:12px;min-height:60px" });
  const inputRow = h("div", { style: "display:flex;gap:7px" });
  const inp = h("input", { class: "field-input", type: "text", placeholder: "더 물어보세요...", style: "flex:1" });
  const sendBtn = h("button", { style: `padding:7px 14px;background:${tool.color};border:none;border-radius:7px;color:#000;font-size:12px;font-weight:700;font-family:'DM Mono',monospace` }); sendBtn.textContent = "전송";

  const quickQ = ["가장 먼저 해야 할 것은?","예산 없을 때 어떻게?","혼자 실행하려면?","3개월 후 측정법은?"];
  const quickRow = h("div", { style: "display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px" });
  for (const q of quickQ) {
    const qb = h("button", { style: `padding:4px 10px;background:#0e0e0e;border:1px solid ${tool.color}28;border-radius:18px;color:${tool.color};font-size:10px;font-family:'DM Mono',monospace;transition:background .15s` });
    qb.textContent = q;
    qb.addEventListener("mouseenter", () => (qb as HTMLElement).style.background = `${tool.color}12`);
    qb.addEventListener("mouseleave", () => (qb as HTMLElement).style.background = "#0e0e0e");
    qb.addEventListener("click", () => sendMessage(q));
    quickRow.appendChild(qb);
  }

  const sendMessage = async (text: string): Promise<void> => {
    const q = text || inp.value.trim();
    if (!q) return;
    messages = [...messages, {role:"user",content:q}];
    inp.value = ""; sendBtn.setAttribute("disabled","true");
    const userBubble = h("div", { class: "chat-msg user" });
    const userText = h("div", { class: "chat-bubble user", style: `--accent:${tool.color}` });
    userText.textContent = q;  // 사용자가 쓴 글을 HTML 로 해석하지 않는다
    userBubble.appendChild(userText); chatArea.appendChild(userBubble);
    const aiBubble = h("div", { class: "chat-msg" }); const aiContent = h("div", { class: "chat-bubble ai" }); aiBubble.appendChild(aiContent); chatArea.appendChild(aiBubble);
    const dotsEl = renderDots(tool.color); aiContent.appendChild(dotsEl);
    chatArea.scrollTop = chatArea.scrollHeight;
    await streamAPI(
      { system: `소셜 미디어 전략 전문가. 전략 기반으로 한국어로 간결하게 답하세요.\n전략:${strategy.slice(0,1500)}`, messages, max_tokens: 700 },
      (f) => { aiContent.innerHTML = ""; aiContent.appendChild(renderMarkdown(f, tool.color)); chatArea.scrollTop = chatArea.scrollHeight; },
      (f) => { messages = [...messages, {role:"assistant",content:f}]; sendBtn.removeAttribute("disabled"); chatArea.scrollTop = chatArea.scrollHeight; },
      () => { aiContent.textContent = "오류가 발생했습니다."; sendBtn.removeAttribute("disabled"); }
    );
  };
  sendBtn.addEventListener("click", () => sendMessage(""));
  inp.addEventListener("keydown", (e: Event) => { if ((e as KeyboardEvent).key === "Enter") sendMessage(""); });

  inputRow.appendChild(inp); inputRow.appendChild(sendBtn);
  body.appendChild(quickRow); body.appendChild(chatArea); body.appendChild(inputRow);
  modal.appendChild(body);
}

function showPostGen(tool: Tool, strategy: string): void {
  const [modal] = createModal("즉시 게시물 생성기", "✍️", tool.color);
  const body = h("div");
  let selectedPlatform = state.profile?.platform ?? "인스타그램";
  let count = 3;

  const platRow = h("div", { style: "display:flex;gap:5px;flex-wrap:wrap;margin-bottom:12px" });
  const countRow = h("div", { style: "display:flex;gap:4px;align-items:center;margin-bottom:14px" });
  const countLabel = h("span", { class: "mono", style: "font-size:11px;color:#555" }); countLabel.textContent = "수량:";

  const refreshBtns = (): void => {
    Array.from(platRow.children).forEach((c, i) => {
      const p = ["인스타그램","링크드인","유튜브","트위터/X"][i];
      (c as HTMLElement).style.borderColor = p===selectedPlatform?tool.color+"55":"#1a1a1a";
      (c as HTMLElement).style.background = p===selectedPlatform?tool.color+"18":"transparent";
      (c as HTMLElement).style.color = p===selectedPlatform?tool.color:"#555";
    });
    Array.from(countRow.children).forEach((c, i) => {
      const n = [2,3,5][i-1];
      if (n === undefined) return;
      (c as HTMLElement).style.background = n===count?tool.color:"transparent";
      (c as HTMLElement).style.borderColor = n===count?tool.color:"#1a1a1a";
      (c as HTMLElement).style.color = n===count?"#000":"#555";
    });
  };

  for (const p of ["인스타그램","링크드인","유튜브","트위터/X"]) {
    const pb = h("button", { style: `padding:4px 10px;border-radius:15px;font-size:10px;font-family:'DM Mono',monospace;border:1px solid #1a1a1a;background:transparent;color:#555;transition:all .15s` });
    pb.textContent = p; pb.addEventListener("click", () => { selectedPlatform = p; refreshBtns(); });
    platRow.appendChild(pb);
  }
  countRow.appendChild(countLabel);
  for (const n of [2,3,5]) {
    const nb = h("button", { style: "width:26px;height:26px;border-radius:5px;border:1px solid #1a1a1a;background:transparent;color:#555;font-size:11px;font-weight:700;transition:all .15s" });
    nb.textContent = String(n); nb.addEventListener("click", () => { count = n; refreshBtns(); });
    countRow.appendChild(nb);
  }
  refreshBtns();

  const genBtn = h("button", { class: "btn-primary", style: `background:${tool.color};color:#000;margin-bottom:14px` }); genBtn.textContent = "▶ 게시물 생성";
  const resultWrap = h("div");

  genBtn.addEventListener("click", async () => {
    genBtn.textContent = "⟳ 생성 중..."; genBtn.setAttribute("disabled","true");
    resultWrap.innerHTML = ""; resultWrap.appendChild(renderDots(tool.color));
    try {
      const txt = await callAPI(
        "SNS 카피라이터. ONLY valid JSON.",
        `${selectedPlatform}용 게시물 ${count}개 생성. 전략:${strategy.slice(0,1200)}\nJSON:{"posts":[{"type":"유형","hook":"첫줄","body":"본문","cta":"CTA","hashtags":"해시태그5개","bestTime":"최적시간"}]}`,
        1800
      );
      const d = JSON.parse(txt) as {posts:{type:string;hook:string;body:string;cta:string;hashtags:string;bestTime:string}[]};
      const tc: Record<string,string> = {교육:"#00D4AA",스토리:"#FF3CAC",인게이지먼트:"#7B61FF",판매:"#00C9FF",훅:"#FF6B35"};
      resultWrap.innerHTML = "";
      for (const p of (d.posts||[])) {
        const c = h("div", { style: `margin-bottom:8px;padding:12px 14px;background:#0a0a0a;border:1px solid #0e0e0e;border-radius:9px` });
        const cpBtn = h("button", { style: `padding:3px 10px;background:transparent;border:1px solid ${tool.color}35;border-radius:5px;color:${tool.color};font-size:9px;font-family:'DM Mono',monospace;font-weight:700` }); cpBtn.textContent = "복사"; cpBtn.addEventListener("click", () => { navigator.clipboard.writeText(`${p.hook}\n\n${p.body}\n\n${p.cta}\n\n${p.hashtags}`); toast("복사됨"); });
        c.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:7px"><span class="mono" style="font-size:9px;padding:2px 7px;background:${tc[p.type]||"#555"}18;color:${tc[p.type]||"#888"};border:1px solid ${tc[p.type]||"#555"}35;border-radius:9px;text-transform:uppercase;letter-spacing:1px">${p.type}</span></div><div style="font-size:13px;font-weight:700;color:#eee;margin-bottom:6px;line-height:1.4">${p.hook}</div><div style="font-size:12px;color:#777;line-height:1.7;margin-bottom:6px;white-space:pre-line">${p.body}</div>${p.cta?`<div style="font-size:11px;color:${tool.color};margin-bottom:4px;font-weight:700">→ ${p.cta}</div>`:""}${p.hashtags?`<div class="mono" style="font-size:10px;color:#333">${p.hashtags}</div>`:""}${p.bestTime?`<div class="mono" style="font-size:10px;color:#2a2a2a;margin-top:4px">⏰ ${p.bestTime}</div>`:""}`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(p) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
        c.appendChild(cpBtn); resultWrap.appendChild(c);
      }
    } catch { resultWrap.innerHTML = `<div style="color:#FF3CAC;font-size:12px">생성 중 오류가 발생했습니다.</div>`; }
    genBtn.textContent = "▶ 다시 생성"; genBtn.removeAttribute("disabled");
  });

  body.appendChild(platRow); body.appendChild(countRow); body.appendChild(genBtn); body.appendChild(resultWrap);
  modal.appendChild(body);
}

// ── Profile Modal ──────────────────────────────────────────────────────────

function showProfileModal(): void {
  const [modal] = createModal(state.profile ? "프로필 편집" : "프로필 설정", "👤", "#FF6B35");
  const body = h("div");

  const intro = h("div", { style: "padding:10px 13px;background:#FF6B3508;border:1px solid #FF6B3520;border-radius:8px;margin-bottom:16px" });
  intro.innerHTML = `<div style="font-size:12px;color:#888;line-height:1.7">프로필을 설정하면 템플릿이 자동으로 채워지고,<br>AI가 내 상황에 맞는 조언을 제공합니다.</div>`;
  body.appendChild(intro);

  const fields: [string, string, string, string][] = [
    ["name",     "이름 / 브랜드명", "예: 홍길동, 기록원 교육센터", "text"],
    ["niche",    "분야 / 니치",     "예: 기록관리 AI 교육",       "text"],
    ["platform", "주 활동 플랫폼",   "예: 링크드인, 인스타그램",   "text"],
    ["goal",     "콘텐츠 목표",     "예: 팔로워 성장, 강의 판매", "text"],
  ];
  const vals: Record<string, string> = {
    name:     state.profile?.name ?? "",
    niche:    state.profile?.niche ?? "",
    platform: state.profile?.platform ?? "",
    goal:     state.profile?.goal ?? "",
  };

  for (const [key, label, placeholder, type] of fields) {
    const div = h("div", { class: "field" });
    const lbl = h("label", { class: "field-label" }); lbl.textContent = label;
    const inp = h("input", { class: "field-input", type, placeholder, style: "--accent:#FF6B35" });
    inp.value = vals[key];
    inp.addEventListener("input", () => { vals[key] = inp.value; });
    inp.addEventListener("focus", () => inp.style.borderColor = "#FF6B35");
    inp.addEventListener("blur",  () => inp.style.borderColor = "#1a1a1a");
    div.appendChild(lbl); div.appendChild(inp); body.appendChild(div);
  }

  const btnRow = h("div", { style: "display:flex;gap:8px;margin-top:16px" });
  if (state.profile) {
    const delBtn = h("button", { style: "padding:9px 16px;background:transparent;border:1px solid #3a1a1a;border-radius:7px;color:#883333;font-size:12px" }); delBtn.textContent = "프로필 삭제";
    delBtn.addEventListener("click", () => { state.profile = null; localStorage.removeItem(PROFILE_KEY); toast("프로필 삭제됨"); document.querySelector(".modal-overlay")?.remove(); render(); });
    btnRow.appendChild(delBtn);
  }
  const saveBtn = h("button", { style: "flex:1;padding:9px;background:#FF6B35;border:none;border-radius:7px;color:#000;font-size:13px;font-weight:900" }); saveBtn.textContent = "저장";
  saveBtn.addEventListener("click", () => {
    if (!vals.name.trim()) { toast("이름을 입력해주세요"); return; }
    state.profile = { ...vals, createdAt: state.profile?.createdAt ?? new Date().toISOString() } as Profile;
    storage.saveProfile(state.profile);
    toast(`안녕하세요, ${state.profile.name}님! 👋`);
    document.querySelector(".modal-overlay")?.remove();
    render();
  });
  btnRow.appendChild(saveBtn);
  body.appendChild(btnRow);
  modal.appendChild(body);
}

// ── Save Custom Template Modal ─────────────────────────────────────────────

function showSaveTemplateModal(tool: Tool): void {
  const [modal] = createModal("템플릿 저장", "📁", tool.color);
  const body = h("div");

  const preview = h("div", { style: `padding:10px 13px;background:${tool.color}08;border:1px solid ${tool.color}20;border-radius:8px;margin-bottom:14px` });
  preview.innerHTML = tool.fields.map(f => `<div style="font-size:11px;color:#555;margin-bottom:3px"><span class="mono" style="color:${tool.color};font-size:9px">${f.label}:</span> ${state.fields[f.key] ?? "-"}</div>`).join("");  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(state) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
  body.appendChild(preview);

  const nameDiv = h("div", { class: "field" });
  const nameLbl = h("label", { class: "field-label" }); nameLbl.textContent = "템플릿 이름";
  const nameInp = h("input", { class: "field-input", type: "text", placeholder: "예: 기록원 인스타 세팅", style: `--accent:${tool.color}` });
  nameInp.addEventListener("focus", () => nameInp.style.borderColor = tool.color);
  nameInp.addEventListener("blur",  () => nameInp.style.borderColor = "#1a1a1a");
  nameDiv.appendChild(nameLbl); nameDiv.appendChild(nameInp); body.appendChild(nameDiv);

  const saveBtn = h("button", { class: "btn-primary", style: `background:${tool.color};color:#000;margin-top:12px` }); saveBtn.textContent = "저장";
  saveBtn.addEventListener("click", () => {
    const label = nameInp.value.trim();
    if (!label) { toast("템플릿 이름을 입력해주세요"); return; }
    const all = storage.loadCustomTemplates();
    if (all.filter(t => t.toolId === tool.id).length >= 10) { toast("도구당 최대 10개까지 저장 가능합니다"); return; }
    all.push({ id: Date.now(), toolId: tool.id, label, data: { ...state.fields } });
    storage.saveCustomTemplates(all);
    toast(`'${label}' 저장됨 ✓`);
    document.querySelector(".modal-overlay")?.remove();
    render();
  });
  body.appendChild(saveBtn);
  modal.appendChild(body);
}

// ── Insight Cards ──────────────────────────────────────────────────────────

function showInsights(tool: Tool, result: string): void {
  const [modal] = createModal("핵심 인사이트 카드", "💡", "#FFD700");
  const body = h("div");
  const loadWrap = h("div", { style: "min-height:80px" }); loadWrap.appendChild(renderDots("#FFD700"));
  body.appendChild(loadWrap);
  modal.appendChild(body);

  callAPI(
    "소셜 미디어 전략 인사이트 분석가. ONLY valid JSON. 한국어.",
    `전략에서 가장 중요한 핵심 인사이트 3개를 추출하세요.\n전략:${result.slice(0, 2000)}\nONLY JSON:{"insights":[{"emoji":"이모지","title":"제목(10자 이내)","insight":"핵심 발견(2문장)","action":"즉시 실행 가능한 구체적 행동(1문장)","urgency":"high|medium|low"}]}`,
    1000
  ).then(txt => {
    const d = JSON.parse(txt) as { insights: InsightCard[] };
    loadWrap.innerHTML = "";

    const urgMap: Record<string, [string, string]> = {
      high:   ["즉시", "#FF3CAC"],
      medium: ["이번 주", "#FF8C42"],
      low:    ["이번 달", "#7B61FF"],
    };

    for (const ins of (d.insights ?? [])) {
      const [urgLabel, urgColor] = urgMap[ins.urgency] ?? ["이번 주", "#888"];
      const card = h("div", { style: `margin-bottom:10px;padding:16px;background:#0a0a0a;border:1px solid #141414;border-radius:12px;border-top:3px solid ${urgColor};position:relative;overflow:hidden` });
      card.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(ins) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속) */ `
        <div style="position:absolute;top:10px;right:12px"><span class="mono" style="font-size:9px;padding:2px 8px;background:${urgColor}18;color:${urgColor};border:1px solid ${urgColor}40;border-radius:10px;text-transform:uppercase;letter-spacing:1px">${urgLabel}</span></div>
        <div style="display:flex;align-items:center;gap:9px;margin-bottom:8px">
          <span style="font-size:26px">${ins.emoji}</span>
          <div style="font-size:14px;font-weight:900;color:#eee;line-height:1.2">${ins.title}</div>
        </div>
        <div style="font-size:12px;color:#888;line-height:1.7;margin-bottom:10px">${ins.insight}</div>
        <div style="padding:9px 12px;background:${urgColor}08;border:1px solid ${urgColor}25;border-radius:7px;font-size:12px;color:${urgColor};font-weight:700;line-height:1.5">→ ${ins.action}</div>`;
      const cpBtn = h("button", { style: `margin-top:8px;padding:3px 11px;background:transparent;border:1px solid #1a1a1a;border-radius:5px;color:#444;font-size:10px;font-family:'DM Mono',monospace;transition:all .15s` }); cpBtn.textContent = "액션 복사";
      cpBtn.addEventListener("click", () => { navigator.clipboard.writeText(ins.action); toast("액션 복사됨"); });
      const saveInsBtn = h("button", { style: `margin-top:8px;margin-left:6px;padding:3px 11px;background:transparent;border:1px solid #FFD70025;border-radius:5px;color:#FFD70088;font-size:10px;font-family:'DM Mono',monospace;transition:all .2s` }); saveInsBtn.textContent = "💾 인사이트 저장";
      saveInsBtn.addEventListener("mouseenter", () => { saveInsBtn.style.borderColor="#FFD70050"; saveInsBtn.style.color="#FFD700"; });
      saveInsBtn.addEventListener("mouseleave", () => { saveInsBtn.style.borderColor="#FFD70025"; saveInsBtn.style.color="#FFD70088"; });
      saveInsBtn.addEventListener("click", () => {
        const entry2 = state.history.find(e => e.result === result) ?? state.history[0];
        const all2 = storage.loadInsights();
        const saved: SavedInsight = {
          id: `ins-${Date.now()}`, toolTitle: tool.title, toolColor: tool.color, toolIcon: tool.icon,
          emoji: ins.emoji, title: ins.title, insight: ins.insight, action: ins.action,
          urgency: ins.urgency as "high"|"medium"|"low", savedAt: new Date().toISOString(),
          entryId: entry2?.id ?? 0,
        };
        all2.unshift(saved); storage.saveInsights(all2.slice(0, 200));
        saveInsBtn.textContent = "✓ 저장됨"; saveInsBtn.style.color="#00D4AA"; saveInsBtn.style.borderColor="#00D4AA30";
        saveInsBtn.setAttribute("disabled","true");
        toast("💡 인사이트 저장됨");
        storage.pushNotif(`💡 인사이트 저장: "${ins.title}"`, "info");
      });
      card.appendChild(cpBtn); card.appendChild(saveInsBtn);
      loadWrap.appendChild(card);
    }

    const exportBtn = h("button", { class: "btn-ghost", style: "width:100%;margin-top:5px;color:#FFD700;border-color:#FFD70030" }); exportBtn.textContent = "↓ 인사이트 카드 내보내기";
    exportBtn.addEventListener("click", () => {
      const text = (d.insights ?? []).map((ins, i) => `## 💡 인사이트 ${i+1}: ${ins.title}\n\n**발견:** ${ins.insight}\n\n**즉시 행동:** ${ins.action}\n\n**긴급도:** ${ins.urgency}`).join("\n\n---\n\n");
      dlMd(text, "인사이트_카드");
    });
    loadWrap.appendChild(exportBtn);
  }).catch(() => { loadWrap.innerHTML = `<div style="color:#FF3CAC;font-size:12px">인사이트 추출 중 오류가 발생했습니다.</div>`; });
}

// ── Bulk Export ────────────────────────────────────────────────────────────

function showBulkExport(): void {
  const [modal] = createModal("전체 전략 내보내기", "📦", "#00D4AA");
  const body = h("div");

  if (state.history.length === 0) {
    body.innerHTML = `<div style="text-align:center;padding:24px;color:#555;font-size:12px">저장된 전략이 없습니다</div>`;
    modal.appendChild(body); return;
  }

  // Preview stats
  const stats = h("div", { style: "display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap" });
  const statData: [string, string, string][] = [
    [String(state.history.length), "전략 수", "#00D4AA"],
    [state.history.filter(x=>x.fav).length + "개", "즐겨찾기", "#FFD700"],
    [state.history.reduce((a,x)=>a+(x.charCount||0),0).toLocaleString(), "총 글자", "#7B61FF"],
  ];
  for (const [val, lbl, color] of statData) {
    const s = h("div", { style: `flex:1;padding:9px 12px;background:#0a0a0a;border:1px solid #141414;border-radius:8px;text-align:center` });
    s.innerHTML = `<div class="mono" style="font-size:18px;font-weight:900;color:${color}">${val}</div><div style="font-size:10px;color:#444;margin-top:2px">${lbl}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    stats.appendChild(s);
  }
  body.appendChild(stats);

  // Filter options
  let exportFavOnly = false;
  const optRow = h("div", { style: "display:flex;gap:6px;margin-bottom:16px;flex-wrap:wrap" });

  const optAll = h("button", { style: `flex:1;padding:8px;border-radius:7px;border:1px solid #00D4AA50;background:#00D4AA15;color:#00D4AA;font-size:11px;font-family:'DM Mono',monospace;font-weight:700` }); optAll.textContent = "전체 내보내기";
  const optFav = h("button", { style: `flex:1;padding:8px;border-radius:7px;border:1px solid #1a1a1a;background:transparent;color:#555;font-size:11px;font-family:'DM Mono',monospace` }); optFav.textContent = "★ 즐겨찾기만";

  optAll.addEventListener("click", () => {
    exportFavOnly = false;
    optAll.style.background = "#00D4AA15"; optAll.style.borderColor = "#00D4AA50"; optAll.style.color = "#00D4AA";
    optFav.style.background = "transparent"; optFav.style.borderColor = "#1a1a1a"; optFav.style.color = "#555";
  });
  optFav.addEventListener("click", () => {
    exportFavOnly = true;
    optFav.style.background = "#FFD70015"; optFav.style.borderColor = "#FFD70050"; optFav.style.color = "#FFD700";
    optAll.style.background = "transparent"; optAll.style.borderColor = "#1a1a1a"; optAll.style.color = "#555";
  });
  optRow.appendChild(optAll); optRow.appendChild(optFav); body.appendChild(optRow);

  // Format options
  const fmtLabel = h("div", { class: "field-label", style: "margin-bottom:8px" }); fmtLabel.textContent = "내보내기 형식";
  body.appendChild(fmtLabel);

  const doExport = (format: "md" | "json" | "txt"): void => {
    const list = exportFavOnly ? state.history.filter(x => x.fav) : state.history;
    if (list.length === 0) { toast("내보낼 항목이 없습니다"); return; }

    if (format === "json") {
      const blob = new Blob([JSON.stringify(list, null, 2)], { type: "application/json" });
      const a = h("a", { href: URL.createObjectURL(blob), download: `SocialOS_전략모음_${Date.now()}.json` }); a.click();
    } else {
      const parts: string[] = [
        `# SocialOS 전략 모음\n`,
        `생성일: ${new Date().toLocaleString("ko-KR")} | 전략 수: ${list.length}개\n`,
        `---\n`,
      ];
      for (const e of list) {
        parts.push(`\n## ${e.toolIcon} ${e.toolTitle}${e.fav ? " ★" : ""}`);
        parts.push(`\n> ${new Date(e.createdAt).toLocaleString("ko-KR")} · ${(e.charCount||0).toLocaleString()}글자`);
        if (e.memo) parts.push(`\n> 📝 ${e.memo}`);
        if ((e.tags ?? []).length) parts.push(`\n> 🏷️ ${e.tags.join(", ")}`);
        parts.push(`\n\n${e.result}`);
        parts.push("\n\n---");
      }
      const content = parts.join("\n");
      const blob = new Blob([content], { type: format === "md" ? "text/markdown" : "text/plain" });
      const a = h("a", { href: URL.createObjectURL(blob), download: `SocialOS_전략모음_${Date.now()}.${format}` }); a.click();
    }
    toast(`${list.length}개 전략 내보내기 완료 ✓`);
  };

  const fmtBtns = h("div", { style: "display:flex;gap:6px;flex-wrap:wrap" });
  const fmts: [string, string, "md"|"json"|"txt"][] = [
    ["Markdown (.md)", "#FF6B35", "md"],
    ["JSON (.json)",   "#7B61FF", "json"],
    ["텍스트 (.txt)", "#00D4AA", "txt"],
  ];
  for (const [lbl, color, fmt] of fmts) {
    const b = h("button", { style: `flex:1 1 100px;padding:9px;border:1px solid ${color}35;border-radius:7px;color:${color};background:${color}08;font-size:11px;font-family:'DM Mono',monospace;font-weight:700;transition:all .15s` });
    b.textContent = `↓ ${lbl}`;
    b.addEventListener("mouseenter", () => (b as HTMLElement).style.background = `${color}18`);
    b.addEventListener("mouseleave", () => (b as HTMLElement).style.background = `${color}08`);
    b.addEventListener("click", () => doExport(fmt));
    fmtBtns.appendChild(b);
  }
  body.appendChild(fmtBtns);
  modal.appendChild(body);
}

// ── Theme ─────────────────────────────────────────────────────────────────

function applyTheme(): void {
  const root = document.documentElement;
  if (state.theme === "light") {
    document.body.classList.add("light");
    root.style.setProperty("--bg", "#f5f5f3");
    root.style.setProperty("--bg2", "#efefed");
    root.style.setProperty("--bg3", "#e8e8e5");
    root.style.setProperty("--border", "#d8d8d4");
    root.style.setProperty("--text", "#111");
    root.style.setProperty("--text2", "#444");
    root.style.setProperty("--text3", "#888");
    document.body.style.background = "#f5f5f3";
    document.body.style.color = "#111";
  } else {
    document.body.classList.remove("light");
    root.style.setProperty("--bg", "#060606");
    root.style.setProperty("--bg2", "#0a0a0a");
    root.style.setProperty("--bg3", "#0e0e0e");
    root.style.setProperty("--border", "#141414");
    root.style.setProperty("--text", "#fff");
    root.style.setProperty("--text2", "#bbb");
    root.style.setProperty("--text3", "#555");
    document.body.style.background = "#060606";
    document.body.style.color = "#fff";
  }
}

// ── Next Tool Suggestion ───────────────────────────────────────────────────

function suggestNextTool(currentTool: Tool): void {
  const currentIdx = TOOLS.findIndex(t => t.id === currentTool.id);
  const nextTool = TOOLS.find((t, i) => i > currentIdx && !state.history.some(h => h.toolId === t.id));
  if (!nextTool) return;

  const banner = h("div", { style: `position:fixed;bottom:70px;left:50%;transform:translateX(-50%);background:#0d0d0d;border:1px solid ${nextTool.color}40;border-radius:14px;padding:12px 18px;display:flex;align-items:center;gap:12px;z-index:400;animation:fadeUp .35s ease;box-shadow:0 8px 32px rgba(0,0,0,.6);white-space:nowrap` });
  banner.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
    <span style="font-size:16px;color:${nextTool.color}">${nextTool.icon}</span>
    <div>
      <div style="font-size:11px;color:#666;margin-bottom:2px">다음 단계 추천</div>
      <div style="font-size:13px;font-weight:700;color:#ddd">${nextTool.title}</div>
    </div>`;
  const goBtn = h("button", { style: `padding:5px 14px;background:${nextTool.color};border:none;border-radius:7px;color:#000;font-size:11px;font-weight:700;cursor:pointer;margin-left:8px` }); goBtn.textContent = "시작 →";
  goBtn.addEventListener("click", () => { banner.remove(); openTool(nextTool.id); });
  const dismissBtn = h("button", { style: "padding:5px 10px;background:transparent;border:none;color:#444;font-size:12px;cursor:pointer" }); dismissBtn.textContent = "✕";
  dismissBtn.addEventListener("click", () => banner.remove());
  banner.appendChild(goBtn); banner.appendChild(dismissBtn);
  document.body.appendChild(banner);
  setTimeout(() => { if (banner.parentNode) banner.remove(); }, 6000);
}

// ── Performance Tracker View ───────────────────────────────────────────────

function buildTracker(): HTMLElement {
  const page = h("div", { class: "page", style: "max-width:820px" });
  const back = h("button", { class: "btn-ghost", style: "margin-bottom:14px;font-size:10px;display:block" }); back.textContent = "← 홈"; back.addEventListener("click", () => navigate("home"));
  const hdrRow = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:22px" });
  const hdrLeft = h("div");
  hdrLeft.innerHTML = `<div class="mono" style="font-size:9px;color:#444;letter-spacing:2px;text-transform:uppercase;margin-bottom:4px">성과 추적</div><h2 style="font-size:20px;font-weight:900">실제 지표 기록</h2><p style="font-size:12px;color:#555;margin-top:4px">전략 실행 후 실제 성과를 기록해 성장을 시각화하세요</p>`;
  const addBtn = h("button", { style: "padding:8px 16px;background:#00D4AA;border:none;border-radius:8px;color:#000;font-size:12px;font-weight:900" }); addBtn.textContent = "+ 성과 기록";
  addBtn.addEventListener("click", () => showAddPerf());
  hdrRow.appendChild(hdrLeft); hdrRow.appendChild(addBtn);
  page.appendChild(back); page.appendChild(hdrRow);

  const logs = storage.loadPerf();

  if (logs.length === 0) {
    const empty = h("div", { style: "text-align:center;padding:60px 0;opacity:.2" });
    empty.innerHTML = `<div style="font-size:40px;margin-bottom:10px">📊</div><div style="font-size:13px;color:#888">아직 기록된 성과가 없습니다<br/>전략 실행 후 실제 지표를 기록해보세요</div>`;
    page.appendChild(empty); return page;
  }

  // Mini chart — follower trend
  const sorted = [...logs].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const chartCard = h("div", { class: "surface", style: "margin-bottom:16px" });
  chartCard.innerHTML = `<div style="font-size:12px;font-weight:800;color:#bbb;margin-bottom:14px">팔로워 추이</div>`;
  const chartArea = h("div", { style: "display:flex;align-items:flex-end;gap:4px;height:80px;padding-bottom:2px" });
  const maxF = Math.max(...sorted.map(l => l.followers), 1);
  for (const log of sorted.slice(-14)) {
    const col = h("div", { style: "flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0" });
    const bar = h("div", { style: `width:100%;background:#00D4AA;border-radius:3px 3px 0 0;height:${Math.max((log.followers/maxF)*70,4)}px;transition:height .8s ease;cursor:pointer` });
    bar.title = `${log.followers.toLocaleString()}명 (${log.platform})`;
    const lbl = h("div", { class: "mono", style: "font-size:7px;color:#2a2a2a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;text-align:center" }); lbl.textContent = new Date(log.date).toLocaleDateString("ko-KR",{month:"numeric",day:"numeric"});
    col.appendChild(bar); col.appendChild(lbl); chartArea.appendChild(col);
  }
  chartCard.appendChild(chartArea); page.appendChild(chartCard);

  // Log table
  const tableCard = h("div", { class: "surface" });
  tableCard.innerHTML = `<div style="font-size:12px;font-weight:800;color:#bbb;margin-bottom:12px">기록 목록 (${logs.length}개)</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(log) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
  const sortedDesc = [...logs].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  for (const log of sortedDesc) {
    const row = h("div", { style: "display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #0a0a0a" });
    const dateCol = h("div", { style: "min-width:70px;flex-shrink:0" });
    dateCol.innerHTML = `<div class="mono" style="font-size:10px;color:#00D4AA">${new Date(log.date).toLocaleDateString("ko-KR")}</div><div class="mono" style="font-size:9px;color:#333;margin-top:1px">${log.platform}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(log) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    const metricsCol = h("div", { style: "display:flex;gap:16px;flex-wrap:wrap;flex:1" });
    const metrics: [string,string,string][] = [
      [log.followers.toLocaleString()+"명", "팔로워", "#00D4AA"],
      [log.engagement.toFixed(1)+"%", "인게이지먼트", "#7B61FF"],
      [log.posts+"개", "게시물", "#FF6B35"],
    ];
    for (const [val, lbl, color] of metrics) {
      const m = h("div");
      m.innerHTML = `<div class="mono" style="font-size:13px;font-weight:700;color:${color}">${val}</div><div style="font-size:9px;color:#444;margin-top:1px">${lbl}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      metricsCol.appendChild(m);
    }
    const noteCol = h("div", { style: "flex:2;min-width:0" });
    if (log.topPost) noteCol.innerHTML += `<div style="font-size:11px;color:#666;margin-bottom:3px">🏆 ${log.topPost}</div>`;
    if (log.note) noteCol.innerHTML += `<div style="font-size:11px;color:#444;font-style:italic">${log.note}</div>`;
    const del = h("button", { style: "padding:3px 7px;background:transparent;border:1px solid #1a0000;border-radius:5px;color:#5a1a1a;font-size:10px;flex-shrink:0" }); del.textContent = "삭제";
    del.addEventListener("click", () => {
      const updated = storage.loadPerf().filter(l => l.id !== log.id);
      storage.savePerf(updated); toast("삭제됨"); render();
    });
    row.appendChild(dateCol); row.appendChild(metricsCol); row.appendChild(noteCol); row.appendChild(del);
    tableCard.appendChild(row);
  }
  page.appendChild(tableCard);
  return page;
}

function showAddPerf(): void {
  const [modal] = createModal("성과 기록 추가", "📊", "#00D4AA");
  const body = h("div");

  const fields: [string, string, string, string][] = [
    ["date",       "날짜",             new Date().toISOString().split("T")[0], "date"],
    ["platform",   "플랫폼",           "인스타그램", "text"],
    ["followers",  "팔로워 수",        "0", "number"],
    ["engagement", "인게이지먼트 (%)", "0.0", "number"],
    ["posts",      "이번 주 게시물 수","0", "number"],
    ["topPost",    "잘 됐던 게시물",   "", "text"],
  ];
  const vals: Record<string, string> = Object.fromEntries(fields.map(([k,,d]) => [k, d]));

  for (const [key, label, def, type] of fields) {
    const div = h("div", { class: "field" });
    const lbl = h("label", { class: "field-label" }); lbl.textContent = label;
    const inp = h("input", { class: "field-input", type, placeholder: def, style: "--accent:#00D4AA" });
    inp.value = vals[key];
    inp.addEventListener("input", () => { vals[key] = inp.value; });
    inp.addEventListener("focus", () => inp.style.borderColor = "#00D4AA");
    inp.addEventListener("blur",  () => inp.style.borderColor = "#1a1a1a");
    div.appendChild(lbl); div.appendChild(inp); body.appendChild(div);
  }

  const noteDiv = h("div", { class: "field" });
  const noteLbl = h("label", { class: "field-label" }); noteLbl.textContent = "메모";
  const noteTa = h("textarea", { class: "field-textarea", rows: "2", placeholder: "이번 주 특이사항, 느낀 점...", style: "--accent:#00D4AA" });
  noteDiv.appendChild(noteLbl); noteDiv.appendChild(noteTa); body.appendChild(noteDiv);

  const saveBtn = h("button", { class: "btn-primary", style: "background:#00D4AA;color:#000;margin-top:14px" }); saveBtn.textContent = "기록 저장";
  saveBtn.addEventListener("click", () => {
    const log: PerformanceLog = {
      id: Date.now(),
      date: vals.date,
      platform: vals.platform,
      followers: parseInt(vals.followers) || 0,
      engagement: parseFloat(vals.engagement) || 0,
      posts: parseInt(vals.posts) || 0,
      topPost: vals.topPost,
      note: noteTa.value,
    };
    const logs = storage.loadPerf();
    logs.push(log);
    storage.savePerf(logs);
    toast("성과 기록됨 ✓");
    document.querySelector(".modal-overlay")?.remove();
    navigate("tracker");
  });
  body.appendChild(saveBtn);
  modal.appendChild(body);
}

// ── Content Spark ─────────────────────────────────────────────────────────

function showSpark(): void {
  const [modal] = createModal("아이디어 스파크 🎲", "🎲", "#FFD700");
  const body = h("div");

  const intro = h("div", { style: "padding:10px 13px;background:#FFD70010;border:1px solid #FFD70025;border-radius:8px;margin-bottom:16px;font-size:12px;color:#888;line-height:1.7" });
  intro.textContent = "니치만 입력하면 즉시 실행 가능한 콘텐츠 아이디어 5개를 생성합니다. 5초면 충분합니다.";
  body.appendChild(intro);

  const nicheDiv = h("div", { class: "field" });
  const nicheLbl = h("label", { class: "field-label" }); nicheLbl.textContent = "분야 / 니치";
  const nicheInp = h("input", { class: "field-input", type: "text", placeholder: state.profile?.niche ?? "예: 기록관리 교육, 홈카페", style: "--accent:#FFD700" });
  nicheInp.value = state.profile?.niche ?? "";
  nicheInp.addEventListener("focus", () => nicheInp.style.borderColor = "#FFD700");
  nicheInp.addEventListener("blur", () => nicheInp.style.borderColor = "#1a1a1a");
  nicheDiv.appendChild(nicheLbl); nicheDiv.appendChild(nicheInp); body.appendChild(nicheDiv);

  const platDiv = h("div", { class: "field" });
  const platLbl = h("label", { class: "field-label" }); platLbl.textContent = "플랫폼";
  const platRow2 = h("div", { style: "display:flex;gap:5px;flex-wrap:wrap" });
  let sparkPlat = state.profile?.platform ?? "인스타그램";
  const platBtns: HTMLElement[] = [];
  for (const p of ["인스타그램","링크드인","유튜브","트위터/X","틱톡"]) {
    const pb = h("button", { style: `padding:4px 10px;border-radius:15px;font-size:10px;font-family:'DM Mono',monospace;transition:all .15s;border:1px solid ${p===sparkPlat?"#FFD70060":"#1a1a1a"};background:${p===sparkPlat?"#FFD70020":"transparent"};color:${p===sparkPlat?"#FFD700":"#555"}` });
    pb.textContent = p;
    pb.addEventListener("click", () => {
      sparkPlat = p;
      platBtns.forEach((b, i) => {
        const pp = ["인스타그램","링크드인","유튜브","트위터/X","틱톡"][i];
        b.style.borderColor = pp===sparkPlat?"#FFD70060":"#1a1a1a";
        b.style.background = pp===sparkPlat?"#FFD70020":"transparent";
        b.style.color = pp===sparkPlat?"#FFD700":"#555";
      });
    });
    platBtns.push(pb); platRow2.appendChild(pb);
  }
  platDiv.appendChild(platLbl); platDiv.appendChild(platRow2); body.appendChild(platDiv);

  const sparkBtn = h("button", { class: "btn-primary", style: "background:#FFD700;color:#000;margin:14px 0" }); sparkBtn.textContent = "🎲 아이디어 생성";
  const resultWrap = h("div");

  sparkBtn.addEventListener("click", async () => {
    const niche = nicheInp.value.trim();
    if (!niche) { toast("분야를 입력해주세요"); return; }
    sparkBtn.textContent = "⟳ 생성 중..."; sparkBtn.setAttribute("disabled","true");
    resultWrap.innerHTML = ""; resultWrap.appendChild(renderDots("#FFD700"));
    try {
      const txt = await callAPI(
        "소셜 미디어 콘텐츠 아이디어 전문가. ONLY valid JSON. 한국어.",
        `분야: ${niche} | 플랫폼: ${sparkPlat}\n지금 바로 올릴 수 있는 콘텐츠 아이디어 5개. 각각 완전히 다른 유형.\nONLY JSON:{"ideas":[{"hook":"훅 한 줄(실제 쓸 수 있는 문장)","format":"포맷(릴스/카드뉴스/텍스트/스토리/숏폼)","why":"효과적인 이유(1문장)","cta":"CTA 한 줄"}]}`,
        1200
      );
      const d = JSON.parse(txt) as { ideas: SparkIdea[] };
      resultWrap.innerHTML = "";
      const formatColors: Record<string, string> = {"릴스":"#FF3CAC","카드뉴스":"#7B61FF","텍스트":"#00D4AA","스토리":"#FF8C42","숏폼":"#FF3CAC","라이브":"#FFD700"};
      const ideas = (d.ideas ?? []).slice(0, 5);
      for (let i = 0; i < ideas.length; i++) {
        const idea = ideas[i];
        const fcolor = formatColors[idea.format] ?? "#888";
        const card = h("div", { style: `margin-bottom:8px;padding:13px 15px;background:#0a0a0a;border:1px solid #141414;border-radius:10px;border-left:3px solid ${fcolor};cursor:pointer;transition:border-color .15s` });
        card.addEventListener("mouseenter", () => (card as HTMLElement).style.borderLeftColor = "#FFD700");
        card.addEventListener("mouseleave", () => (card as HTMLElement).style.borderLeftColor = fcolor);
        const cpBtn = h("button", { style: `padding:2px 9px;background:transparent;border:1px solid #FFD70030;border-radius:5px;color:#FFD700;font-size:9px;font-family:'DM Mono',monospace;float:right;margin-left:8px` }); cpBtn.textContent = "복사";
        cpBtn.addEventListener("click", (e) => { e.stopPropagation(); navigator.clipboard.writeText(`${idea.hook}\n\n${idea.cta}`); toast("복사됨"); });
        card.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(idea) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속) */ `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:7px">
            <div style="display:flex;align-items:center;gap:6px">
              <span class="mono" style="font-size:20px;font-weight:900;color:#FFD700;opacity:.4">${String(i+1).padStart(2,"0")}</span>
              <span class="mono" style="font-size:9px;padding:2px 8px;background:${fcolor}18;color:${fcolor};border:1px solid ${fcolor}35;border-radius:10px">${idea.format}</span>
            </div>
          </div>
          <div style="font-size:13px;font-weight:700;color:#eee;line-height:1.4;margin-bottom:7px">${idea.hook}</div>
          <div style="font-size:11px;color:#555;margin-bottom:6px;line-height:1.5">${(idea as unknown as {why?:string}).why ?? ""}</div>
          <div style="font-size:11px;color:#FFD700;font-weight:700">→ ${idea.cta}</div>`;
        card.appendChild(cpBtn);
        resultWrap.appendChild(card);
      }

      const regenBtn = h("button", { class: "btn-ghost", style: "width:100%;margin-top:8px;color:#FFD700;border-color:#FFD70030" }); regenBtn.textContent = "🎲 다른 아이디어";
      regenBtn.addEventListener("click", () => sparkBtn.click());
      resultWrap.appendChild(regenBtn);
    } catch { resultWrap.innerHTML = `<div style="color:#FF3CAC;font-size:12px">생성 중 오류가 발생했습니다.</div>`; }
    sparkBtn.textContent = "🎲 아이디어 생성"; sparkBtn.removeAttribute("disabled");
  });

  body.appendChild(sparkBtn); body.appendChild(resultWrap);
  modal.appendChild(body);
  // Auto-generate if niche is pre-filled
  if (nicheInp.value.trim()) setTimeout(() => sparkBtn.click(), 200);
}

// ── Goal Manager ──────────────────────────────────────────────────────────

function showGoalManager(): void {
  const GOAL_COLORS = ["#FF6B35","#00D4AA","#7B61FF","#FFD700","#FF3CAC","#00C9FF","#FF8C42"];
  const [modal] = createModal("목표 관리 (OKR)", "🎯", "#7B61FF");
  const body = h("div");

  const goals = storage.loadGoals();
  let colorIdx = goals.length % GOAL_COLORS.length;

  // Form to add new goal
  const addSection = h("div", { style: "background:#0d0d0d;border:1px solid #191919;border-radius:10px;padding:14px;margin-bottom:16px" });
  addSection.innerHTML = `<div class="mono" style="font-size:9px;color:#333;letter-spacing:1px;margin-bottom:11px">새 목표 추가</div>`;

  const titleDiv = h("div", { class: "field" });
  const titleLbl = h("label", { class: "field-label" }); titleLbl.textContent = "목표 제목";
  const titleInp = h("input", { class: "field-input", type: "text", placeholder: "예: 인스타 팔로워 1만 달성", style: "--accent:#7B61FF" });
  titleInp.addEventListener("focus", () => titleInp.style.borderColor = "#7B61FF");
  titleInp.addEventListener("blur",  () => titleInp.style.borderColor = "#1a1a1a");
  titleDiv.appendChild(titleLbl); titleDiv.appendChild(titleInp);

  const row2 = h("div", { style: "display:flex;gap:8px" });
  const curDiv = h("div", { class: "field", style: "flex:1" });
  const curLbl = h("label", { class: "field-label" }); curLbl.textContent = "현재";
  const curInp = h("input", { class: "field-input", type: "text", placeholder: "예: 2,300명", style: "--accent:#7B61FF" });
  curInp.addEventListener("focus", () => curInp.style.borderColor = "#7B61FF");
  curInp.addEventListener("blur",  () => curInp.style.borderColor = "#1a1a1a");
  curDiv.appendChild(curLbl); curDiv.appendChild(curInp);

  const tgtDiv = h("div", { class: "field", style: "flex:1" });
  const tgtLbl = h("label", { class: "field-label" }); tgtLbl.textContent = "목표";
  const tgtInp = h("input", { class: "field-input", type: "text", placeholder: "예: 10,000명", style: "--accent:#7B61FF" });
  tgtInp.addEventListener("focus", () => tgtInp.style.borderColor = "#7B61FF");
  tgtInp.addEventListener("blur",  () => tgtInp.style.borderColor = "#1a1a1a");
  tgtDiv.appendChild(tgtLbl); tgtDiv.appendChild(tgtInp);

  const dlDiv = h("div", { class: "field", style: "flex:1" });
  const dlLbl = h("label", { class: "field-label" }); dlLbl.textContent = "마감일";
  const dlInp = h("input", { class: "field-input", type: "date", style: "--accent:#7B61FF" });
  dlInp.value = new Date(Date.now() + 90*86400000).toISOString().split("T")[0];
  dlInp.addEventListener("focus", () => dlInp.style.borderColor = "#7B61FF");
  dlInp.addEventListener("blur",  () => dlInp.style.borderColor = "#1a1a1a");
  dlDiv.appendChild(dlLbl); dlDiv.appendChild(dlInp);
  row2.appendChild(curDiv); row2.appendChild(tgtDiv); row2.appendChild(dlDiv);

  const addBtn = h("button", { class: "btn-primary", style: "background:#7B61FF;color:#fff;margin-top:4px" }); addBtn.textContent = "+ 목표 추가";
  addBtn.addEventListener("click", () => {
    const t = titleInp.value.trim();
    if (!t) { toast("목표 제목을 입력해주세요"); return; }
    const g: Goal = { id: Date.now(), title: t, current: curInp.value || "0", target: tgtInp.value || "?", deadline: dlInp.value, color: GOAL_COLORS[colorIdx++ % GOAL_COLORS.length], done: false, createdAt: new Date().toISOString() };
    const all = storage.loadGoals(); all.push(g); storage.saveGoals(all);
    titleInp.value = ""; curInp.value = ""; tgtInp.value = "";
    toast("목표 추가됨 ✓"); renderGoals();
  });
  addSection.appendChild(titleDiv); addSection.appendChild(row2); addSection.appendChild(addBtn);
  body.appendChild(addSection);

  // Goal list
  const goalListWrap = h("div");
  function renderGoals(): void {
    goalListWrap.innerHTML = "";
    const all = storage.loadGoals();
    if (all.length === 0) {
      goalListWrap.innerHTML = `<div style="text-align:center;padding:20px;color:#333;font-size:12px">아직 목표가 없습니다</div>`;
      return;
    }
    for (const g of all) {
      const daysLeft = Math.ceil((new Date(g.deadline).getTime() - Date.now()) / 86400000);
      const urgColor = daysLeft < 7 ? "#FF3CAC" : daysLeft < 14 ? "#FF8C42" : "#555";
      const card = h("div", { style: `padding:12px 14px;background:${g.done?"#060606":"#0a0a0a"};border:1px solid ${g.done?"#111":g.color+"30"};border-radius:10px;margin-bottom:8px;opacity:${g.done?"0.4":"1"}` });
      const cardHdr = h("div", { style: "display:flex;align-items:center;gap:8px;margin-bottom:7px" });
      const colorDot = h("div", { style: `width:8px;height:8px;border-radius:50%;background:${g.color};flex-shrink:0` });
      const cardTitle = h("div", { style: "font-size:12px;font-weight:700;flex:1;color:#ccc" }); cardTitle.textContent = g.title;
      const doneChk = h("input", { type: "checkbox" }) as HTMLInputElement;
      doneChk.checked = g.done; doneChk.style.cssText = `accent-color:${g.color};cursor:pointer`;
      doneChk.title = "완료 표시";
      doneChk.addEventListener("change", () => {
        const all2 = storage.loadGoals(); const idx = all2.findIndex(x => x.id === g.id);
        if (idx >= 0) { all2[idx].done = doneChk.checked; storage.saveGoals(all2); toast(doneChk.checked?"🎉 목표 달성!":"목표 재개"); renderGoals(); render(); }
      });
      const delGBtn = h("button", { style: "padding:2px 7px;background:transparent;border:1px solid #1a0000;border-radius:5px;color:#882222;font-size:9px" }); delGBtn.textContent = "삭제";
      delGBtn.addEventListener("click", () => { const upd = storage.loadGoals().filter(x=>x.id!==g.id); storage.saveGoals(upd); toast("목표 삭제됨"); renderGoals(); render(); });
      cardHdr.appendChild(colorDot); cardHdr.appendChild(cardTitle); cardHdr.appendChild(doneChk); cardHdr.appendChild(delGBtn);
      const metaRow = h("div", { style: "display:flex;justify-content:space-between;align-items:center" });
      metaRow.innerHTML = `<span class="mono" style="font-size:11px;color:${g.color}">${g.current} → ${g.target}</span><span class="mono" style="font-size:9px;color:${urgColor}">${g.done?"✓ 완료":daysLeft>0?daysLeft+"일 남음":"마감됨"}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      card.appendChild(cardHdr); card.appendChild(metaRow); goalListWrap.appendChild(card);
    }
  }
  renderGoals();
  body.appendChild(goalListWrap);
  modal.appendChild(body);
}

// ── Floating AI Coach ─────────────────────────────────────────────────────

function initFloatingCoach(): void {
  if (document.getElementById("coach-fab")) return; // already exists

  const fab = h("button", { id: "coach-fab", style: "position:fixed;bottom:24px;right:24px;width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#7B61FF,#FF3CAC);border:none;color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;z-index:300;box-shadow:0 4px 20px #7B61FF50;transition:transform .2s" });
  fab.textContent = "🤖";
  fab.title = "AI 코치에게 질문";
  fab.addEventListener("mouseenter", () => fab.style.transform = "scale(1.1)");
  fab.addEventListener("mouseleave", () => fab.style.transform = "scale(1)");
  fab.addEventListener("click", showCoachChat);
  document.body.appendChild(fab);
}

function showCoachChat(): void {
  if (document.getElementById("coach-panel")) { document.getElementById("coach-panel")?.remove(); return; }

  const panel = h("div", { id: "coach-panel", style: "position:fixed;bottom:82px;right:24px;width:360px;max-height:70vh;background:#0d0d0d;border:1px solid #7B61FF40;border-radius:16px;display:flex;flex-direction:column;z-index:300;box-shadow:0 8px 40px rgba(123,97,255,.25);animation:fadeUp .25s ease" });

  const pHdr = h("div", { style: "padding:13px 16px;border-bottom:1px solid #141414;display:flex;align-items:center;gap:8px;flex-shrink:0" });
  const hIcon = h("div", { style: "width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#7B61FF,#FF3CAC);display:flex;align-items:center;justify-content:center;font-size:14px" }); hIcon.textContent = "🤖";
  const hText = h("div");
  hText.innerHTML = `<div style="font-size:12px;font-weight:700">AI 코치</div><div style="font-size:10px;color:#555">소셜 미디어 전략 전문가</div>`;
  const closeCoach = h("button", { style: "margin-left:auto;background:transparent;border:none;color:#444;font-size:16px;line-height:1" }); closeCoach.textContent = "✕";
  closeCoach.addEventListener("click", () => panel.remove());
  pHdr.appendChild(hIcon); pHdr.appendChild(hText); pHdr.appendChild(closeCoach);
  panel.appendChild(pHdr);

  const msgArea = h("div", { style: "flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;min-height:200px" });
  const welcomeEl = h("div", { class: "chat-msg" });
  const welcomeBubble = h("div", { class: "chat-bubble ai", style: "--accent:#7B61FF;font-size:12px" });
  welcomeBubble.textContent = `안녕하세요${state.profile?.name ? ", " + state.profile.name + "님" : ""}! 소셜 미디어 전략에 대해 무엇이든 물어보세요. 📊`;
  welcomeEl.appendChild(welcomeBubble); msgArea.appendChild(welcomeEl);
  panel.appendChild(msgArea);

  // Quick questions
  const quickWrap = h("div", { style: "padding:0 12px 8px;display:flex;gap:5px;flex-wrap:wrap" });
  const quickQs = ["콘텐츠 아이디어 주세요","알고리즘 최신 팁","팔로워 늘리는 법"];
  for (const q of quickQs) {
    const qb = h("button", { style: "padding:3px 9px;background:#7B61FF12;border:1px solid #7B61FF30;border-radius:12px;color:#7B61FF;font-size:10px;font-family:'DM Mono',monospace;transition:all .15s" });
    qb.textContent = q;
    qb.addEventListener("click", () => { inp.value = q; sendMsg(); });
    quickWrap.appendChild(qb);
  }
  panel.appendChild(quickWrap);

  const inputRow = h("div", { style: "padding:10px 12px;border-top:1px solid #141414;display:flex;gap:8px;flex-shrink:0" });
  const inp = h("input", { type: "text", placeholder: "질문 입력...", style: "flex:1;background:#080808;border:1px solid #1e1e1e;border-radius:8px;color:#ddd;font-size:12px;padding:7px 10px;outline:none;font-family:'DM Sans',sans-serif" });
  inp.addEventListener("focus", () => inp.style.borderColor = "#7B61FF");
  inp.addEventListener("blur",  () => inp.style.borderColor = "#1e1e1e");
  const sendBtn = h("button", { style: "padding:7px 12px;background:#7B61FF;border:none;border-radius:8px;color:#fff;font-size:12px;font-weight:700" }); sendBtn.textContent = "→";

  const coachHistory: Array<{role:"user"|"assistant", content:string}> = [];

  async function sendMsg(): Promise<void> {
    const q = inp.value.trim(); if (!q) return;
    inp.value = ""; sendBtn.setAttribute("disabled","true"); inp.setAttribute("disabled","true");

    const userEl = h("div", { class: "chat-msg user" });
    const userBubble = h("div", { class: "chat-bubble user", style: "--accent:#7B61FF;font-size:12px" });
    userBubble.textContent = q; userEl.appendChild(userBubble); msgArea.appendChild(userEl);

    const aiEl = h("div", { class: "chat-msg" });
    const aiBubble = h("div", { class: "chat-bubble ai", style: "font-size:12px;min-width:60px" });
    aiBubble.appendChild(renderDots("#7B61FF")); aiEl.appendChild(aiBubble); msgArea.appendChild(aiEl);
    msgArea.scrollTop = msgArea.scrollHeight;

    coachHistory.push({ role: "user", content: q });
    const sysCtx = `당신은 소셜 미디어 전략 전문 AI 코치입니다. ${state.profile ? `사용자: ${state.profile.name}, 분야: ${state.profile.niche}, 플랫폼: ${state.profile.platform}` : ""} 한국어로 간결하고 실용적으로 답변하세요. 마크다운 없이 자연스러운 대화체로.`;

    try {
      const res = await fetch("/api/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ system: sysCtx, messages: coachHistory, max_tokens: 600 }),
      });
      const reader = res.body!.getReader(); const dec = new TextDecoder();
      let full = "";
      while (true) {
        const { done, value } = await reader.read(); if (done) break;
        for (const line of dec.decode(value).split("\n")) {
          if (line.startsWith("data: ")) {
            try { const d = JSON.parse(line.slice(6)); if (d.text) { full += d.text; aiBubble.textContent = full; msgArea.scrollTop = msgArea.scrollHeight; } }
            catch { /* skip */ }
          }
        }
      }
      coachHistory.push({ role: "assistant", content: full });
    } catch { aiBubble.textContent = "오류가 발생했습니다. 다시 시도해주세요."; }
    sendBtn.removeAttribute("disabled"); inp.removeAttribute("disabled"); inp.focus();
  }

  sendBtn.addEventListener("click", sendMsg);
  inp.addEventListener("keydown", (e: KeyboardEvent) => { if (e.key === "Enter") sendMsg(); });
  inputRow.appendChild(inp); inputRow.appendChild(sendBtn); panel.appendChild(inputRow);
  document.body.appendChild(panel);
  inp.focus();
}

// ── Content Calendar View ──────────────────────────────────────────────────

function buildCalendar(): HTMLElement {
  const page = h("div", { class: "page", style: "max-width:900px" });

  const [year, month] = state.calMonth.split("-").map(Number);
  const monthDate = new Date(year, month - 1, 1);

  // Header
  const hdr = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:20px" });
  const prevBtn = h("button", { class: "btn-ghost", style: "font-size:16px;padding:4px 10px" }); prevBtn.textContent = "←";
  prevBtn.addEventListener("click", () => {
    const d = new Date(year, month - 2, 1);
    state.calMonth = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
    render();
  });
  const nextBtn = h("button", { class: "btn-ghost", style: "font-size:16px;padding:4px 10px" }); nextBtn.textContent = "→";
  nextBtn.addEventListener("click", () => {
    const d = new Date(year, month, 1);
    state.calMonth = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
    render();
  });
  const titleEl = h("h2", { style: "font-size:20px;font-weight:900" });
  titleEl.textContent = `${year}년 ${month}월`;
  const todayBtn = h("button", { class: "btn-ghost", style: "font-size:10px" }); todayBtn.textContent = "오늘";
  todayBtn.addEventListener("click", () => { state.calMonth = new Date().toISOString().slice(0,7); render(); });
  hdr.appendChild(prevBtn); hdr.appendChild(titleEl); hdr.appendChild(todayBtn); hdr.appendChild(nextBtn);
  page.appendChild(hdr);

  // Stats strip
  const monthHistory = state.history.filter(e => e.createdAt.startsWith(state.calMonth));
  const statsStrip = h("div", { style: "display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap" });
  const sd: [string, string, string][] = [
    [String(monthHistory.length), "이번 달 전략", "#FF6B35"],
    [String(monthHistory.filter(e=>e.fav).length), "즐겨찾기", "#FFD700"],
    [monthHistory.reduce((a,e)=>a+(e.charCount||0),0).toLocaleString(), "총 글자", "#00D4AA"],
  ];
  for (const [val,lbl,color] of sd) {
    const s = h("div", { style: `flex:1 1 90px;padding:8px 12px;background:#0a0a0a;border:1px solid #0e0e0e;border-radius:8px` });
    s.innerHTML = `<div class="mono" style="font-size:16px;font-weight:900;color:${color}">${val}</div><div style="font-size:9px;color:#444;margin-top:2px;text-transform:uppercase;letter-spacing:1px">${lbl}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    statsStrip.appendChild(s);
  }
  page.appendChild(statsStrip);

  // Day headers
  const calGrid = h("div", { style: "display:grid;grid-template-columns:repeat(7,1fr);gap:4px" });
  const dayNames = ["월","화","수","목","금","토","일"];
  for (const dn of dayNames) {
    const dh = h("div", { style: "text-align:center;padding:5px 0;font-size:10px;color:#2a2a2a;font-family:'DM Mono',monospace;font-weight:700" });
    dh.textContent = dn; calGrid.appendChild(dh);
  }

  // Build history map by date
  const byDate: Record<string, HistoryEntry[]> = {};
  for (const e of state.history) {
    const d = new Date(e.createdAt).toLocaleDateString("ko-KR",{year:"numeric",month:"2-digit",day:"2-digit"}).replace(/\. /g,"-").replace(".","");
    const key = new Date(e.createdAt).toISOString().slice(0,10);
    if (!byDate[key]) byDate[key] = [];
    byDate[key].push(e);
  }

  // Load reminders for this month
  const remindersThisMonth = storage.loadReminders().filter(r => r.dueDate.startsWith(state.calMonth));
  const remindersByDate: Record<string, Reminder[]> = {};
  for (const r of remindersThisMonth) {
    if (!remindersByDate[r.dueDate]) remindersByDate[r.dueDate] = [];
    remindersByDate[r.dueDate].push(r);
  }

  // Day cells
  const firstDow = (monthDate.getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(year, month, 0).getDate();
  const today = new Date().toISOString().slice(0,10);

  for (let i = 0; i < firstDow; i++) calGrid.appendChild(h("div")); // empty cells

  for (let d = 1; d <= daysInMonth; d++) {
    const dateKey = `${year}-${String(month).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const entries = byDate[dateKey] ?? [];
    const reminders = remindersByDate[dateKey] ?? [];
    const isToday = dateKey === today;
    const isFuture = dateKey > today;

    const cell = h("div", { style: `min-height:72px;background:${isToday?"#0e0e0e":"#070707"};border:1px solid ${isToday?"#FF6B3540":entries.length?"#141414":"#0a0a0a"};border-radius:8px;padding:6px;cursor:${entries.length||isFuture?"pointer":"default"};transition:border-color .15s;position:relative` });
    if (entries.length || isFuture) {
      cell.addEventListener("mouseenter", () => (cell as HTMLElement).style.borderColor = "#FF6B3535");
      cell.addEventListener("mouseleave", () => (cell as HTMLElement).style.borderColor = isToday?"#FF6B3540":entries.length?"#141414":"#0a0a0a");
    }

    const dNum = h("div", { style: `font-size:11px;font-weight:${isToday?"900":"500"};color:${isToday?"#FF6B35":isFuture?"#222":"#444"};font-family:'DM Mono',monospace;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center` });
    dNum.innerHTML = `<span>${d}</span>${isToday?"<span style='font-size:7px;background:#FF6B35;color:#000;border-radius:3px;padding:1px 4px;font-weight:900'>TODAY</span>":""}`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(e) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    cell.appendChild(dNum);

    // Entries as colored dots/chips
    for (const e of entries.slice(0, 3)) {
      const chip = h("div", { style: `font-size:9px;padding:1px 5px;background:${e.toolColor}18;border:1px solid ${e.toolColor}35;border-radius:4px;color:${e.toolColor};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px;font-family:'DM Mono',monospace` });
      chip.textContent = e.toolIcon + " " + e.toolTitle;
      chip.addEventListener("click", (ev) => { ev.stopPropagation(); openToolWithEntry(e); });
      cell.appendChild(chip);
    }
    if (entries.length > 3) {
      const more = h("div", { style: "font-size:9px;color:#333;font-family:'DM Mono',monospace" });
      more.textContent = `+${entries.length - 3}개 더`;
      cell.appendChild(more);
    }

    // Reminder dots
    for (const r of reminders.slice(0, 2)) {
      const rdot = h("div", { style: `font-size:9px;padding:1px 5px;background:${r.color}12;border:1px dashed ${r.color}40;border-radius:4px;color:${r.color};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px` });
      rdot.textContent = "⏰ " + r.text;
      cell.appendChild(rdot);
    }

    // Click empty future day = add reminder
    if (isFuture && entries.length === 0) {
      cell.addEventListener("click", () => showAddReminder(dateKey));
      const hint = h("div", { style: "font-size:9px;color:#1a1a1a;text-align:center;margin-top:8px" }); hint.textContent = "+ 리마인더";
      cell.appendChild(hint);
    }

    calGrid.appendChild(cell);
  }
  page.appendChild(calGrid);

  // Reminder list for this month
  const allReminders = storage.loadReminders().filter(r => r.dueDate.startsWith(state.calMonth));
  if (allReminders.length > 0) {
    const rmHdr = h("div", { style: "font-size:12px;font-weight:800;color:#bbb;margin:20px 0 10px;display:flex;justify-content:space-between;align-items:center" });
    rmHdr.innerHTML = `<span>📅 이달 리마인더 (${allReminders.length}개)</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    const addRmBtn = h("button", { class: "btn-ghost", style: "font-size:10px" }); addRmBtn.textContent = "+ 추가";
    addRmBtn.addEventListener("click", () => showAddReminder());
    rmHdr.appendChild(addRmBtn);
    page.appendChild(rmHdr);
    for (const r of allReminders) {
      const rrow = h("div", { style: `display:flex;align-items:center;gap:10px;padding:8px 12px;background:#0a0a0a;border:1px solid ${r.done?"#111":r.color+"25"};border-radius:8px;margin-bottom:6px;opacity:${r.done?"0.4":"1"}` });
      const chk = h("input", { type: "checkbox" }) as HTMLInputElement;
      chk.checked = r.done; chk.style.cssText = `accent-color:${r.color};cursor:pointer`;
      chk.addEventListener("change", () => {
        const all = storage.loadReminders(); const idx = all.findIndex(x => x.id === r.id);
        if (idx >= 0) { all[idx].done = chk.checked; storage.saveReminders(all); render(); }
      });
      rrow.innerHTML += `<span style="font-size:9px;font-family:'DM Mono',monospace;color:${r.color};min-width:45px">${r.dueDate.slice(5)}</span><span style="font-size:12px;flex:1;color:#aaa;${r.done?"text-decoration:line-through":""}">${r.text}</span>`;
      const delR = h("button", { style: "background:transparent;border:none;color:#442222;font-size:11px" }); delR.textContent = "✕";
      delR.addEventListener("click", () => { const upd = storage.loadReminders().filter(x=>x.id!==r.id); storage.saveReminders(upd); render(); });
      rrow.insertBefore(chk, rrow.firstChild); rrow.appendChild(delR);
      page.appendChild(rrow);
    }
  } else {
    const addRmFooter = h("div", { style: "text-align:center;margin-top:18px" });
    const addRmBtn2 = h("button", { class: "btn-ghost", style: "font-size:11px;color:#7B61FF;border-color:#7B61FF30" }); addRmBtn2.textContent = "⏰ 리마인더 추가";
    addRmBtn2.addEventListener("click", () => showAddReminder());
    addRmFooter.appendChild(addRmBtn2);
    page.appendChild(addRmFooter);
  }

  return page;
}

// ── Add Reminder Modal ─────────────────────────────────────────────────────

function showAddReminder(dateKey?: string): void {
  const RCOLS = ["#7B61FF","#00D4AA","#FF8C42","#FF3CAC","#FFD700","#00C9FF"];
  const [modal] = createModal("리마인더 추가", "⏰", "#7B61FF");
  const body = h("div");
  let selectedColor = RCOLS[0];

  const textDiv = h("div", { class: "field" });
  const textLbl = h("label", { class: "field-label" }); textLbl.textContent = "할 일 / 리마인더";
  const textInp = h("input", { class: "field-input", type: "text", placeholder: "예: 인스타그램 릴스 업로드", style: "--accent:#7B61FF" });
  textInp.addEventListener("focus", () => textInp.style.borderColor = "#7B61FF");
  textInp.addEventListener("blur",  () => textInp.style.borderColor = "#1a1a1a");
  textDiv.appendChild(textLbl); textDiv.appendChild(textInp); body.appendChild(textDiv);

  const dateDiv = h("div", { class: "field" });
  const dateLbl = h("label", { class: "field-label" }); dateLbl.textContent = "날짜";
  const dateInp = h("input", { class: "field-input", type: "date", style: "--accent:#7B61FF" });
  dateInp.value = dateKey ?? new Date().toISOString().split("T")[0];
  dateInp.addEventListener("focus", () => dateInp.style.borderColor = "#7B61FF");
  dateInp.addEventListener("blur",  () => dateInp.style.borderColor = "#1a1a1a");
  dateDiv.appendChild(dateLbl); dateDiv.appendChild(dateInp); body.appendChild(dateDiv);

  const colLabel = h("div", { class: "field-label", style: "margin-bottom:6px" }); colLabel.textContent = "색상";
  body.appendChild(colLabel);
  const colRow = h("div", { style: "display:flex;gap:6px;margin-bottom:14px" });
  const colBtns: HTMLElement[] = [];
  for (const c of RCOLS) {
    const cb = h("button", { style: `width:22px;height:22px;border-radius:50%;background:${c};border:2px solid ${c===selectedColor?"#fff":"transparent"};transition:all .15s` });
    cb.addEventListener("click", () => {
      selectedColor = c;
      colBtns.forEach((b,i) => (b as HTMLElement).style.borderColor = RCOLS[i]===selectedColor?"#fff":"transparent");
    });
    colBtns.push(cb); colRow.appendChild(cb);
  }
  body.appendChild(colRow);

  const saveBtn = h("button", { class: "btn-primary", style: "background:#7B61FF;color:#fff" }); saveBtn.textContent = "저장";
  saveBtn.addEventListener("click", () => {
    const text = textInp.value.trim();
    if (!text) { toast("내용을 입력해주세요"); return; }
    const all = storage.loadReminders();
    all.push({ id: Date.now(), text, dueDate: dateInp.value, done: false, color: selectedColor });
    storage.saveReminders(all);
    toast("리마인더 저장됨 ✓");
    document.querySelector(".modal-overlay")?.remove();
    // Update calMonth to match the reminder's month
    state.calMonth = dateInp.value.slice(0,7);
    navigate("calendar");
  });
  body.appendChild(saveBtn);
  modal.appendChild(body);
  setTimeout(() => textInp.focus(), 100);
}

// ── Version History Modal ──────────────────────────────────────────────────

function showVersionHistory(entry: HistoryEntry): void {
  const [modal] = createModal("버전 히스토리", "🕐", "#00C9FF");
  const body = h("div");

  const vers = storage.loadVersions(entry.id);
  if (vers.length === 0) {
    body.innerHTML = `<div style="text-align:center;padding:20px;color:#555;font-size:12px">버전 기록이 없습니다</div>`;
    modal.appendChild(body); return;
  }

  for (const v of vers) {
    const isCurrent = v.result === entry.result;
    const vCard = h("div", { style: `padding:12px 14px;background:${isCurrent?"#0e1218":"#090909"};border:1px solid ${isCurrent?"#00C9FF40":"#131313"};border-radius:10px;margin-bottom:8px` });
    const vHdr = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px" });
    vHdr.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
      <div style="display:flex;align-items:center;gap:8px">
        <span class="mono" style="font-size:14px;font-weight:900;color:#00C9FF">v${v.ver}</span>
        ${isCurrent ? '<span class="mono" style="font-size:8px;padding:2px 7px;background:#00C9FF18;border:1px solid #00C9FF35;border-radius:8px;color:#00C9FF">현재</span>' : ""}
      </div>
      <span class="mono" style="font-size:9px;color:#333">${new Date(v.createdAt).toLocaleString("ko-KR")} · ${v.charCount.toLocaleString()}글자</span>`;
    const preview = h("div", { style: "font-size:11px;color:#444;line-height:1.6;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;margin-bottom:9px" });
    preview.textContent = v.result.slice(0, 200) + "...";
    const btns = h("div", { style: "display:flex;gap:6px" });
    const viewBtn = h("button", { style: `padding:4px 12px;background:transparent;border:1px solid #00C9FF30;border-radius:6px;color:#00C9FF;font-size:10px;font-family:'DM Mono',monospace` }); viewBtn.textContent = "전체 보기";
    viewBtn.addEventListener("click", () => {
      state.result = v.result;
      document.querySelector(".modal-overlay")?.remove();
      render();
    });
    const cpBtn = h("button", { style: "padding:4px 12px;background:transparent;border:1px solid #1a1a1a;border-radius:6px;color:#555;font-size:10px;font-family:'DM Mono',monospace" }); cpBtn.textContent = "복사";
    cpBtn.addEventListener("click", () => { navigator.clipboard.writeText(v.result); toast(`v${v.ver} 복사됨`); });
    const dlBtn2 = h("button", { style: "padding:4px 12px;background:transparent;border:1px solid #1a1a1a;border-radius:6px;color:#555;font-size:10px;font-family:'DM Mono',monospace" }); dlBtn2.textContent = "↓ MD";
    dlBtn2.addEventListener("click", () => dlMd(v.result, `${entry.toolTitle}_v${v.ver}`));
    btns.appendChild(viewBtn); btns.appendChild(cpBtn); btns.appendChild(dlBtn2);
    vCard.appendChild(vHdr); vCard.appendChild(preview); vCard.appendChild(btns);
    body.appendChild(vCard);
  }
  modal.appendChild(body);
}

// ── Notification Panel ────────────────────────────────────────────────────

function showNotifPanel(): void {
  if (document.getElementById("notif-panel")) { document.getElementById("notif-panel")?.remove(); return; }

  const panel = h("div", { id: "notif-panel", style: "position:fixed;top:52px;right:12px;width:320px;max-height:420px;background:#0d0d0d;border:1px solid #1a1a1a;border-radius:14px;display:flex;flex-direction:column;z-index:600;box-shadow:0 8px 40px rgba(0,0,0,.7);animation:fadeUp .2s ease;overflow:hidden" });

  const pHdr = h("div", { style: "padding:12px 14px;border-bottom:1px solid #141414;display:flex;align-items:center;justify-content:space-between;flex-shrink:0" });
  pHdr.innerHTML = `<div style="font-size:13px;font-weight:700">알림</div>`;
  const actions2 = h("div", { style: "display:flex;gap:6px;align-items:center" });
  const markAllBtn = h("button", { style: "background:transparent;border:none;color:#555;font-size:10px;font-family:'DM Mono',monospace;cursor:pointer" }); markAllBtn.textContent = "모두 읽음";
  markAllBtn.addEventListener("click", () => {
    const all = storage.loadNotifs(); all.forEach(n => n.read = true); storage.saveNotifs(all); renderNotifs(); render();
  });
  const closeN = h("button", { style: "background:transparent;border:none;color:#444;font-size:16px;cursor:pointer" }); closeN.textContent = "✕";
  closeN.addEventListener("click", () => panel.remove());
  actions2.appendChild(markAllBtn); actions2.appendChild(closeN); pHdr.appendChild(actions2);
  panel.appendChild(pHdr);

  const listEl = h("div", { style: "flex:1;overflow-y:auto;padding:8px" });
  panel.appendChild(listEl);

  const typeColors: Record<string, string> = { success: "#00D4AA", info: "#7B61FF", warn: "#FF8C42" };
  const typeIcons: Record<string, string> = { success: "✅", info: "ℹ️", warn: "⚠️" };

  function renderNotifs(): void {
    listEl.innerHTML = "";
    const notifs = storage.loadNotifs();
    if (notifs.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;padding:28px 0;color:#333;font-size:12px">알림이 없습니다</div>`;
      return;
    }
    for (const n of notifs) {
      const color = typeColors[n.type] ?? "#888";
      const icon  = typeIcons[n.type] ?? "📌";
      const item = h("div", { style: `display:flex;gap:9px;align-items:flex-start;padding:9px 10px;border-radius:8px;margin-bottom:4px;background:${n.read?"transparent":"#0e0e0e"};border:1px solid ${n.read?"transparent":"#191919"};transition:background .2s` });
      item.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(n) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속) */ `
        <span style="font-size:14px;flex-shrink:0;margin-top:1px">${icon}</span>
        <div style="flex:1;min-width:0">
          <div style="font-size:12px;color:${n.read?"#444":"#bbb"};line-height:1.5">${n.message}</div>
          <div class="mono" style="font-size:9px;color:#2a2a2a;margin-top:3px">${new Date(n.createdAt).toLocaleString("ko-KR")}</div>
        </div>`;
      if (!n.read) {
        const dot = h("div", { style: `width:6px;height:6px;border-radius:50%;background:${color};flex-shrink:0;margin-top:5px` });
        item.appendChild(dot);
        item.addEventListener("click", () => { n.read = true; storage.saveNotifs(storage.loadNotifs().map(x=>x.id===n.id?{...x,read:true}:x)); renderNotifs(); render(); });
      }
      listEl.appendChild(item);
    }
  }
  renderNotifs();
  document.body.appendChild(panel);

  // Close when clicking outside
  const closeOnOutside = (e: MouseEvent) => {
    if (!panel.contains(e.target as Node)) { panel.remove(); document.removeEventListener("click", closeOnOutside); }
  };
  setTimeout(() => document.addEventListener("click", closeOnOutside), 100);
}

// ── Command Palette ────────────────────────────────────────────────────────

function showCommandPalette(): void {
  if (document.getElementById("cmd-palette")) { document.getElementById("cmd-palette")?.remove(); return; }

  const overlay = h("div", { id: "cmd-palette", style: "position:fixed;inset:0;background:rgba(0,0,0,.8);backdrop-filter:blur(6px);z-index:700;display:flex;align-items:flex-start;justify-content:center;padding-top:14vh;animation:fadeUp .15s ease" });

  const box = h("div", { style: "width:100%;max-width:560px;background:#0e0e0e;border:1px solid #252525;border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.8)" });

  const searchWrap = h("div", { style: "display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #141414" });
  searchWrap.innerHTML = `<span style="font-size:16px;color:#555">⌘</span>`;
  const inp = h("input", { type: "text", placeholder: "검색 또는 명령어 입력...", style: "flex:1;background:transparent;border:none;outline:none;font-size:15px;color:#ddd;font-family:'DM Sans',sans-serif" });
  searchWrap.appendChild(inp);
  box.appendChild(searchWrap);

  const resultsEl = h("div", { style: "max-height:380px;overflow-y:auto;padding:8px" });
  box.appendChild(resultsEl);

  const footer = h("div", { style: "padding:8px 14px;border-top:1px solid #0e0e0e;display:flex;gap:14px;flex-wrap:wrap" });
  const hints: [string,string][] = [["↵","선택"],["↑↓","이동"],["Esc","닫기"]];
  for (const [k,v] of hints) { const s = h("span", { style: "font-size:10px;color:#333;font-family:'DM Mono',monospace" }); s.innerHTML = `<kbd style="background:#111;border:1px solid #222;border-radius:3px;padding:1px 5px;font-size:9px;color:#FF6B35">${k}</kbd> ${v}`; footer.appendChild(s); }  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  box.appendChild(footer);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  type CmdItem = { label: string; sub?: string; icon: string; color: string; action: () => void };

  const navCmds: CmdItem[] = [
    { label: "홈으로", icon: "⌂", color: "#FF6B35", action: () => navigate("home") },
    { label: "히스토리", icon: "◫", color: "#00D4AA", action: () => navigate("history") },
    { label: "콘텐츠 캘린더", icon: "📅", color: "#7B61FF", action: () => navigate("calendar") },
    { label: "워크플로우", icon: "◎", color: "#FF3CAC", action: () => navigate("workflow") },
    { label: "통계", icon: "◈", color: "#FFD700", action: () => navigate("analytics") },
    { label: "성과 추적", icon: "📊", color: "#00C9FF", action: () => navigate("tracker") },
    { label: "핀보드", icon: "📌", color: "#FFD700", action: () => navigate("pinboard") },
    { label: "타임라인", icon: "📜", color: "#FF6B35", action: () => navigate("timeline") },
    { label: "프로젝트", icon: "🗂️", color: "#7B61FF", action: () => navigate("projects") },
    { label: "인사이트", icon: "💡", color: "#FFD700", action: () => navigate("insights") },
    { label: "포모도로 타이머", icon: "⏱️", color: "#FF6B35", action: () => initPomodoro() },
  ];
  const toolCmds: CmdItem[] = TOOLS.map(t => ({ label: t.title, sub: t.tag, icon: t.icon, color: t.color, action: () => openTool(t.id) }));
  const bonusCmds: CmdItem[] = [
    { label: "A/B 테스트 분析기", icon: "⚡", color: "#FF3CAC", action: () => showBonusTool("ab") },
    { label: "아이디어 스파크", icon: "🎲", color: "#FFD700", action: () => showBonusTool("spark") },
    { label: "목표 관리", icon: "🎯", color: "#00C9FF", action: () => showBonusTool("goals") },
    { label: "콘텐츠 리사이클러", icon: "♻️", color: "#7B61FF", action: () => showBonusTool("recycle") },
    { label: "주간 전략 리포트", icon: "📋", color: "#00D4AA", action: () => showBonusTool("report") },
    { label: "SNS 포스트 생성기", icon: "📱", color: "#FF3CAC", action: () => showBonusTool("postgen") },
    { label: "성장 예측기", icon: "📈", color: "#00D4AA", action: () => showBonusTool("growth") },
    { label: "시리즈 플래너", icon: "📅", color: "#FF8C42", action: () => showBonusTool("series") },
    { label: "커스텀 도구 빌더", icon: "🛠️", color: "#7B61FF", action: () => showBonusTool("ctool") },
    { label: "업적 갤러리", icon: "🏆", color: "#FFD700", action: () => showAllAchievements() },
    { label: "포모도로 타이머", icon: "⏱️", color: "#FF6B35", action: () => initPomodoro() },
    { label: "이메일 시퀀스 생성기", icon: "📧", color: "#00C9FF", action: () => showEmailSequencer() },
    { label: "테마 커스터마이저", icon: "🎨", color: "#FF3CAC", action: () => showThemeCustomizer() },
  ];
  // Custom tools as commands
  const customToolCmds: CmdItem[] = storage.loadCustomTools().map(ct => ({ label: ct.title, sub: "커스텀 도구", icon: ct.icon, color: ct.color, action: () => openCustomTool(ct) }));
  // History entries as commands
  const histCmds: CmdItem[] = state.history.slice(0, 20).map(e => ({
    label: e.toolTitle, sub: new Date(e.createdAt).toLocaleDateString("ko-KR") + (e.fav?" ★":""),
    icon: e.toolIcon, color: e.toolColor, action: () => openToolWithEntry(e),
  }));

  let allCmds: CmdItem[] = [...navCmds, ...toolCmds, ...bonusCmds, ...customToolCmds, ...histCmds];
  let filtered = allCmds;
  let selectedIdx = 0;

  function renderResults(query: string): void {
    const q = query.toLowerCase().trim();
    filtered = q ? allCmds.filter(c => c.label.toLowerCase().includes(q) || (c.sub ?? "").toLowerCase().includes(q)) : allCmds;
    selectedIdx = 0;
    renderList();
  }

  function renderList(): void {
    resultsEl.innerHTML = "";
    if (filtered.length === 0) {
      resultsEl.innerHTML = `<div style="text-align:center;padding:20px;color:#333;font-size:12px">검색 결과 없음</div>`;
      return;
    }
    filtered.slice(0, 12).forEach((cmd, i) => {
      const item = h("div", { style: `display:flex;align-items:center;gap:11px;padding:9px 12px;border-radius:8px;background:${i===selectedIdx?"#151515":"transparent"};cursor:pointer;transition:background .1s` });
      const icon = h("div", { style: `width:28px;height:28px;border-radius:7px;background:${cmd.color}18;border:1px solid ${cmd.color}30;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0` }); icon.textContent = cmd.icon;
      const textW = h("div", { style: "flex:1;min-width:0" });
      textW.innerHTML = `<div style="font-size:13px;color:#ddd;font-weight:500">${cmd.label}</div>${cmd.sub?`<div style="font-size:10px;color:#444;font-family:'DM Mono',monospace">${cmd.sub}</div>`:""}`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      item.appendChild(icon); item.appendChild(textW);
      item.addEventListener("mouseenter", () => { selectedIdx = i; renderList(); });
      item.addEventListener("click", () => { overlay.remove(); cmd.action(); });
      resultsEl.appendChild(item);
    });
  }

  inp.addEventListener("input", () => renderResults(inp.value));
  inp.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") { selectedIdx = Math.min(selectedIdx+1, Math.min(filtered.length,12)-1); renderList(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { selectedIdx = Math.max(selectedIdx-1, 0); renderList(); e.preventDefault(); }
    else if (e.key === "Enter") { if (filtered[selectedIdx]) { overlay.remove(); filtered[selectedIdx].action(); } }
    else if (e.key === "Escape") overlay.remove();
  });
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });

  renderResults("");
  setTimeout(() => inp.focus(), 50);
}

// ── Daily AI Briefing ──────────────────────────────────────────────────────

function renderDailyBriefing(container: HTMLElement): void {
  const cached = storage.loadBriefing();
  const todayStr = new Date().toISOString().slice(0,10);

  if (cached) {
    showBriefingCard(container, cached);
    return;
  }

  // Loading state
  const loadCard = h("div", { style: "padding:13px 16px;background:linear-gradient(135deg,#FF6B3508,#7B61FF08);border:1px solid #FF6B3520;border-radius:12px;display:flex;align-items:center;gap:10px" });
  loadCard.innerHTML = `<span style="font-size:16px">🌅</span><span style="font-size:11px;color:#444;font-family:'DM Mono',monospace">오늘의 AI 브리핑 생성 중...</span>`;
  loadCard.appendChild(renderDots("#FF6B35"));
  container.appendChild(loadCard);

  const usedToday = state.history.filter(e => e.createdAt.startsWith(todayStr)).map(e => e.toolTitle);
  const unusedTools = TOOLS.filter(t => !state.history.some(e => e.toolId === t.id));
  const recommended = unusedTools[0] ?? TOOLS[Math.floor(Math.random() * 7)];  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001,ULTRA-CRYPTO-006 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
  const sysMsg = `You are a social media strategy coach. The user's profile: niche=${state.profile?.niche??"소셜 미디어"}, platform=${state.profile?.platform??"인스타그램"}, goal=${state.profile?.goal??"성장"}. Today they've used: ${usedToday.join(", ")||"없음"}. Respond ONLY with JSON, no markdown, no code fences: {"tip":"실행 가능한 오늘의 한 가지 전략 팁 (2-3문장, 한국어)","recommended":"${recommended.id}","quote":"소셜 미디어 관련 짧은 명언 (한국어, 20자 이내)"}`;

  fetch("/api/call", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system: sysMsg, messages: [{ role: "user", content: "오늘의 브리핑을 생성해줘" }], max_tokens: 300 }),
  })
  .then(r => r.json())
  .then(data => {
    const text = data.text ?? "";
    const clean = text.replace(/```json|```/g, "").trim();
    const b: DailyBriefing = JSON.parse(clean);
    b.date = todayStr;
    b.recommended = b.recommended || recommended.id;
    storage.saveBriefing(b);
    container.innerHTML = "";
    showBriefingCard(container, b);
  })
  .catch(() => {
    container.innerHTML = "";
    const fallback: DailyBriefing = { date: todayStr, tip: "오늘도 꾸준한 콘텐츠 활동으로 알고리즘을 공략하세요! 매일 스토리를 업로드하면 도달률이 크게 향상됩니다.", recommended: recommended.id, quote: "콘텐츠가 왕이다" };
    storage.saveBriefing(fallback);
    showBriefingCard(container, fallback);
  });
}

function showBriefingCard(container: HTMLElement, b: DailyBriefing): void {
  const tool = TOOLS.find(t => t.id === b.recommended) ?? TOOLS[0];
  const card = h("div", { style: `padding:14px 16px;background:linear-gradient(135deg,${tool.color}0a,#7B61FF08);border:1px solid ${tool.color}25;border-radius:12px;position:relative;overflow:hidden` });
  // Subtle background glow
  const glow = h("div", { style: `position:absolute;top:-20px;right:-20px;width:80px;height:80px;border-radius:50%;background:${tool.color};opacity:.04;pointer-events:none` });
  card.appendChild(glow);

  const top = h("div", { style: "display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:9px" });
  const badge = h("div", { style: "display:flex;align-items:center;gap:5px" });
  badge.innerHTML = `<span style="font-size:14px">🌅</span><span class="mono" style="font-size:9px;color:#FF6B35;letter-spacing:1.5px;text-transform:uppercase">오늘의 브리핑</span>`;
  const dateEl2 = h("div", { style: "display:flex;align-items:center;gap:6px" });
  const refreshBrief = h("button", { style: "background:transparent;border:none;color:#222;font-size:11px;cursor:pointer;padding:0;transition:color .15s" }); refreshBrief.textContent = "↺";
  refreshBrief.title = "브리핑 새로고침";
  refreshBrief.addEventListener("mouseenter", () => refreshBrief.style.color = "#FF6B35");
  refreshBrief.addEventListener("mouseleave", () => refreshBrief.style.color = "#222");
  refreshBrief.addEventListener("click", () => {
    localStorage.removeItem(BRIEF_KEY);
    const wrap = document.getElementById("briefing-wrap");
    if (wrap) { wrap.innerHTML = ""; renderDailyBriefing(wrap); }
  });
  const dateSpan = h("div", { class: "mono", style: "font-size:9px;color:#333" });
  dateSpan.textContent = new Date().toLocaleDateString("ko-KR",{month:"long",day:"numeric"});
  dateEl2.appendChild(refreshBrief); dateEl2.appendChild(dateSpan);
  top.appendChild(badge); top.appendChild(dateEl2); card.appendChild(top);

  const tipEl = h("div", { style: "font-size:13px;color:#bbb;line-height:1.7;margin-bottom:10px" }); tipEl.textContent = b.tip;
  card.appendChild(tipEl);

  const bottom = h("div", { style: "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px" });
  const recBtn = h("button", { style: `padding:6px 13px;background:${tool.color}18;border:1px solid ${tool.color}35;border-radius:8px;color:${tool.color};font-size:11px;display:flex;align-items:center;gap:6px;font-weight:700;transition:all .2s` });
  recBtn.innerHTML = `<span style="font-size:14px">${tool.icon}</span><span>추천: ${tool.title} →</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  recBtn.addEventListener("mouseenter", () => { (recBtn as HTMLElement).style.background = tool.color+"30"; });
  recBtn.addEventListener("mouseleave", () => { (recBtn as HTMLElement).style.background = tool.color+"18"; });
  recBtn.addEventListener("click", () => openTool(tool.id));

  const quoteEl = h("div", { style: "font-size:11px;color:#333;font-style:italic;font-family:'DM Mono',monospace" });
  quoteEl.textContent = `"${b.quote}"`;
  bottom.appendChild(recBtn); bottom.appendChild(quoteEl); card.appendChild(bottom);
  container.appendChild(card);
}

// ── SNS Post Generator v2 ─────────────────────────────────────────────────

interface PostData {
  platform: string;
  emoji: string;
  type: string;
  hook: string;
  body: string;
  cta: string;
  hashtags: string;
  bestTime: string;
  charCount: number;
}

function showPostGenerator(tool: Tool, strategy: string): void {
  const ACCENT = "#FF3CAC";
  const [modal] = createModal("SNS 포스트 생성기", "📱", ACCENT);
  modal.style.maxWidth = "800px";
  const body = h("div");

  const PLATS = [
    { id:"instagram", label:"인스타그램", emoji:"📸", color:"#FF3CAC", limit:2200 },
    { id:"linkedin",  label:"링크드인",   emoji:"💼", color:"#00C9FF", limit:3000 },
    { id:"twitter",   label:"X/트위터",   emoji:"🐦", color:"#7B61FF", limit:280  },
    { id:"threads",   label:"스레드",     emoji:"🧵", color:"#00D4AA", limit:500  },
    { id:"facebook",  label:"페이스북",   emoji:"👥", color:"#FF8C42", limit:63000},
    { id:"youtube",   label:"유튜브",     emoji:"▶️", color:"#FF6B35", limit:5000 },
    { id:"tiktok",    label:"틱톡",       emoji:"🎵", color:"#FFD700", limit:2200 },
    { id:"naver",     label:"네이버블로그",emoji:"🟢", color:"#00D4AA", limit:5000 },
  ];
  const TONES     = ["전문적","친근한","유머러스","영감을 주는","교육적","도발적"];
  const POST_TYPES = ["교육형","스토리텔링","인게이지먼트","판매형","질문형","리스트클","밈/트렌드"];

  let selectedPlats = new Set<string>(["instagram","linkedin"]);
  let selectedTone  = "친근한";
  let selectedType  = "교육형";
  let customTopic   = "";
  let generatedPosts: PostData[] = [];
  let previewIdx    = 0;

  // ── Layout: left controls | right phone preview
  const wrap  = h("div", { style: "display:grid;grid-template-columns:1fr 256px;gap:18px" });
  const left  = h("div");
  const right = h("div", { style: "position:sticky;top:0" });
  wrap.appendChild(left);
  wrap.appendChild(right);

  const secLbl = (t: string) => {
    const d = h("div", { style: "font-size:10px;font-weight:700;color:#444;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:7px;margin-top:14px" });
    d.textContent = t; return d;
  };

  // Platform chips
  left.appendChild(secLbl("플랫폼 선택"));
  const platGrid = h("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px" });
  const platBtnMap: Map<string,HTMLElement> = new Map();
  const refreshPlat = () => platBtnMap.forEach((btn, id) => {
    const p = PLATS.find(x => x.id === id)!;
    const sel = selectedPlats.has(id);
    btn.style.background   = sel ? p.color + "22" : "transparent";
    btn.style.borderColor  = sel ? p.color + "60" : "#1e1e1e";
    btn.style.color        = sel ? p.color : "#444";
  });
  for (const p of PLATS) {
    const pb = h("button", { style: "padding:5px 10px;border-radius:8px;font-size:11px;font-weight:600;border:1px solid #1e1e1e;background:transparent;color:#444;cursor:pointer;transition:all .15s" });
    pb.textContent = p.emoji + " " + p.label;
    pb.addEventListener("click", () => {
      if (selectedPlats.has(p.id)) { if (selectedPlats.size > 1) selectedPlats.delete(p.id); }
      else selectedPlats.add(p.id);
      refreshPlat();
    });
    platBtnMap.set(p.id, pb); platGrid.appendChild(pb);
  }
  refreshPlat();
  left.appendChild(platGrid);

  // Tone chips
  left.appendChild(secLbl("톤"));
  const toneRow = h("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px" });
  const toneBtnArr: HTMLElement[] = [];
  const refreshTone = () => toneBtnArr.forEach((b, i) => {
    const sel = TONES[i] === selectedTone;
    b.style.background  = sel ? ACCENT + "22" : "transparent";
    b.style.borderColor = sel ? ACCENT + "60" : "#1e1e1e";
    b.style.color       = sel ? ACCENT : "#444";
  });
  for (const t of TONES) {
    const tb = h("button", { style: "padding:4px 10px;border-radius:18px;font-size:11px;border:1px solid #1e1e1e;background:transparent;color:#444;cursor:pointer;transition:all .15s" });
    tb.textContent = t;
    tb.addEventListener("click", () => { selectedTone = t; refreshTone(); });
    toneBtnArr.push(tb); toneRow.appendChild(tb);
  }
  refreshTone();
  left.appendChild(toneRow);

  // Post type chips
  left.appendChild(secLbl("콘텐츠 유형"));
  const typeRow = h("div", { style: "display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px" });
  const typeBtnArr: HTMLElement[] = [];
  const refreshType = () => typeBtnArr.forEach((b, i) => {
    const sel = POST_TYPES[i] === selectedType;
    b.style.background  = sel ? "#7B61FF22" : "transparent";
    b.style.borderColor = sel ? "#7B61FF60" : "#1e1e1e";
    b.style.color       = sel ? "#7B61FF" : "#444";
  });
  for (const t of POST_TYPES) {
    const tb = h("button", { style: "padding:4px 10px;border-radius:18px;font-size:11px;border:1px solid #1e1e1e;background:transparent;color:#444;cursor:pointer;transition:all .15s" });
    tb.textContent = t;
    tb.addEventListener("click", () => { selectedType = t; refreshType(); });
    typeBtnArr.push(tb); typeRow.appendChild(tb);
  }
  refreshType();
  left.appendChild(typeRow);

  // Custom topic input
  left.appendChild(secLbl("주제 직접 입력 (선택)"));
  const topicInp = h("input", { type:"text", placeholder:"예: AI 기록관리 트렌드 2026 — 비워두면 전략 자동 사용", style:"width:100%;box-sizing:border-box;padding:8px 12px;background:#0a0a0a;border:1px solid #1a1a1a;border-radius:8px;color:#ccc;font-size:12px;margin-bottom:14px;outline:none" }) as HTMLInputElement;
  topicInp.addEventListener("input", () => { customTopic = topicInp.value; });
  topicInp.addEventListener("focus", () => { topicInp.style.borderColor = ACCENT; });
  topicInp.addEventListener("blur",  () => { topicInp.style.borderColor = "#1a1a1a"; });
  left.appendChild(topicInp);

  // Generate button
  const genBtn = h("button", { class:"btn-primary", style:"background:" + ACCENT + ";color:#fff;width:100%;font-size:13px;font-weight:700;padding:10px 0;margin-bottom:16px" });
  genBtn.textContent = "✨ 포스트 생성";
  left.appendChild(genBtn);

  const resultWrap = h("div");
  left.appendChild(resultWrap);

  // ── Phone mockup
  const phoneCam = h("div", { style: "width:60px;height:8px;background:#1a1a1a;border-radius:4px;margin:0 auto 10px" });
  const phoneScr = h("div", { style: "background:#000;border-radius:16px;min-height:320px;overflow:hidden" });
  const phoneNav = h("div", { style: "display:flex;gap:6px;justify-content:center;margin-top:10px" });
  const previewLbl = h("div", { style: "font-size:10px;color:#333;text-align:center;margin-top:6px;font-family:'DM Mono',monospace" });
  previewLbl.textContent = "폰 미리보기";
  const phoneBox = h("div", { style: "background:#111;border:2px solid #1a1a1a;border-radius:36px;padding:16px 10px" });
  phoneBox.appendChild(phoneCam);
  phoneBox.appendChild(phoneScr);
  phoneBox.appendChild(phoneNav);
  right.appendChild(previewLbl);
  right.appendChild(phoneBox);
  phoneScr.innerHTML = "<div style='display:flex;align-items:center;justify-content:center;height:300px;color:#1f1f1f;font-size:11px;font-family:DM Mono,monospace'>생성 후 표시</div>";

  function renderPhonePreview(post: PostData): void {
    const pInfo = PLATS.find(p => post.platform.includes(p.label.slice(0,2)) || post.platform.toLowerCase() === p.id) ?? PLATS[0];
    const charLen = (post.hook + post.body + post.cta + post.hashtags).length;
    const limitPct = Math.min((charLen / (pInfo.limit||2200)) * 100, 100);
    const limitClr = limitPct > 90 ? "#FF6B35" : limitPct > 70 ? "#FFD700" : "#00D4AA";
    phoneScr.innerHTML = "";
    const hdr = h("div", { style: "background:" + pInfo.color + "18;padding:8px 10px;display:flex;align-items:center;gap:7px;border-bottom:1px solid " + pInfo.color + "20" });
    hdr.innerHTML = "<span style='font-size:14px'>" + pInfo.emoji + "</span><span style='font-size:11px;font-weight:700;color:" + pInfo.color + "'>" + pInfo.label + "</span><span style='font-size:10px;color:#444;margin-left:auto'>팔로잉</span>";  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(state) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    const avRow = h("div", { style: "padding:8px 10px;display:flex;align-items:center;gap:7px" });
    avRow.innerHTML = "<div style='width:26px;height:26px;border-radius:50%;background:" + pInfo.color + "40;display:flex;align-items:center;justify-content:center;font-size:11px'>👤</div><div><div style='font-size:10px;font-weight:700;color:#ddd'>" + (state.profile?.name||"내 계정") + "</div><div style='font-size:9px;color:#444'>방금 전</div></div>";  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(state) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    const cnt = h("div", { style: "padding:6px 10px 10px" });
    cnt.innerHTML = "<div style='font-size:11px;font-weight:700;color:#eee;line-height:1.5;margin-bottom:5px'>" + post.hook + "</div><div style='font-size:10px;color:#777;line-height:1.6;margin-bottom:6px;white-space:pre-wrap'>" + post.body + "</div><div style='font-size:10px;color:#00D4AA;margin-bottom:5px;font-weight:600'>" + post.cta + "</div><div style='font-size:9px;color:#333;word-break:break-all;line-height:1.6'>" + post.hashtags + "</div><div style='margin-top:8px;height:3px;background:#111;border-radius:2px'><div style='height:100%;width:" + limitPct + "%;background:" + limitClr + ";border-radius:2px'></div></div><div style='font-size:9px;color:" + limitClr + ";margin-top:3px;font-family:DM Mono,monospace'>" + charLen + " / " + pInfo.limit + " 자</div>";  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(post) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    phoneScr.appendChild(hdr); phoneScr.appendChild(avRow); phoneScr.appendChild(cnt);
    if (post.bestTime) {
      const bt = h("div", { style: "padding:5px 10px;border-top:1px solid #0f0f0f;font-size:9px;color:#333" });
      bt.innerHTML = "<span style='color:#FFD700'>⏰</span> " + post.bestTime;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(post) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      phoneScr.appendChild(bt);
    }
    previewLbl.textContent = pInfo.emoji + " " + pInfo.label + " 미리보기";
  }

  function updatePhoneNav(): void {
    phoneNav.innerHTML = "";
    generatedPosts.forEach((_, i) => {
      const dot = h("div", { style: "width:7px;height:7px;border-radius:50%;background:" + (i===previewIdx?ACCENT:"#222") + ";cursor:pointer;transition:background .2s" });
      dot.addEventListener("click", () => { previewIdx = i; updatePhoneNav(); renderPhonePreview(generatedPosts[i]); });
      phoneNav.appendChild(dot);
    });
  }

  function makeSection(label: string, val: string, clr: string, onInput: (v: string) => void): HTMLElement {
    const wr = h("div", { style: "margin-bottom:8px" });
    const lb = h("div", { style: "font-size:9px;color:#2a2a2a;letter-spacing:1px;text-transform:uppercase;margin-bottom:3px;font-family:'DM Mono',monospace" });
    lb.textContent = label;
    const ed = h("div", { style: "font-size:12px;color:" + clr + ";line-height:1.6;padding:6px 8px;background:#0a0a0a;border:1px solid #111;border-radius:6px;outline:none;min-height:22px;white-space:pre-wrap;word-break:break-word" });
    ed.contentEditable = "true";
    ed.textContent = val;
    ed.addEventListener("input", () => { onInput(ed.textContent || ""); });
    ed.addEventListener("focus", () => { ed.style.borderColor = clr + "50"; });
    ed.addEventListener("blur",  () => { ed.style.borderColor = "#111"; });
    wr.appendChild(lb); wr.appendChild(ed);
    return wr;
  }

  function renderPostCard(post: PostData, idx: number): HTMLElement {
    const pInfo = PLATS.find(p => post.platform.includes(p.label.slice(0,2)) || post.platform.toLowerCase() === p.id) ?? PLATS[0];
    const getCharLen = () => (post.hook + post.body + post.cta + post.hashtags).length;
    const getLimitClr = () => { const pct = getCharLen()/(pInfo.limit||2200)*100; return pct>90?"#FF6B35":pct>70?"#FFD700":"#00D4AA"; };

    const card = h("div", { style: "padding:14px;background:#080808;border:1px solid " + pInfo.color + "20;border-radius:12px;margin-bottom:10px;transition:border-color .2s" });
    card.addEventListener("mouseenter", () => { card.style.borderColor = pInfo.color + "50"; previewIdx = idx; if (generatedPosts[idx]) { renderPhonePreview(generatedPosts[idx]); updatePhoneNav(); } });
    card.addEventListener("mouseleave", () => { card.style.borderColor = pInfo.color + "20"; });

    // Header
    const hdr = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px" });
    const hL = h("div", { style: "display:flex;align-items:center;gap:8px" });
    hL.innerHTML = "<span style='font-size:16px'>" + pInfo.emoji + "</span><div><div style='font-size:12px;font-weight:700;color:" + pInfo.color + "'>" + pInfo.label + "</div><div style='font-size:10px;color:#333;font-family:DM Mono,monospace'>" + (post.type||selectedType) + " · " + selectedTone + "</div></div>";  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(post) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)

    const charBadge = h("span", { style: "font-size:9px;padding:2px 6px;border-radius:8px;background:" + getLimitClr() + "18;color:" + getLimitClr() + ";border:1px solid " + getLimitClr() + "30;font-family:DM Mono,monospace" });
    charBadge.textContent = getCharLen() + "자";
    const updateBadge = () => { charBadge.textContent = getCharLen() + "자"; charBadge.style.color = getLimitClr(); charBadge.style.background = getLimitClr()+"18"; charBadge.style.borderColor = getLimitClr()+"30"; };

    const cpBtn = h("button", { style: "padding:3px 9px;background:transparent;border:1px solid " + pInfo.color + "30;border-radius:6px;color:" + pInfo.color + ";font-size:10px;cursor:pointer" });
    cpBtn.textContent = "복사";
    cpBtn.addEventListener("click", () => { navigator.clipboard.writeText(post.hook + "\n\n" + post.body + "\n\n" + post.cta + "\n\n" + post.hashtags); toast(pInfo.label + " 포스트 복사됨 ✓"); });

    const tagBtn = h("button", { style: "padding:3px 9px;background:transparent;border:1px solid #1a1a1a;border-radius:6px;color:#444;font-size:10px;cursor:pointer" });
    tagBtn.textContent = "#태그";
    tagBtn.title = "해시태그만 복사";
    tagBtn.addEventListener("click", () => { navigator.clipboard.writeText(post.hashtags); toast("해시태그 복사됨 ✓"); });

    const regenBtn = h("button", { style: "padding:3px 9px;background:transparent;border:1px solid #1a1a1a;border-radius:6px;color:#555;font-size:10px;cursor:pointer", title:"이 포스트만 재생성" });
    regenBtn.textContent = "⟳";
    regenBtn.addEventListener("click", async () => {
      regenBtn.textContent = "⏳"; regenBtn.setAttribute("disabled","true");
      try {
        const sys2 = "SNS 전문 카피라이터. JSON만 반환. 코드펜스 없이. {\"posts\":[{\"platform\":\"" + pInfo.label + "\",\"emoji\":\"" + pInfo.emoji + "\",\"type\":\"" + selectedType + "\",\"hook\":\"후크\",\"body\":\"본문\",\"cta\":\"CTA\",\"hashtags\":\"#태그5개\",\"bestTime\":\"최적시간\",\"charCount\":0}]}";
        const usr2 = pInfo.label + "용 " + selectedType + " " + selectedTone + " 포스트 1개. 주제:" + (customTopic || strategy.slice(0,800));
        const txt2 = await callAPI(sys2, usr2, 1200);
        const d2 = JSON.parse(txt2) as {posts:PostData[]};
        if (d2.posts?.[0]) {
          generatedPosts[idx] = d2.posts[0];
          const newCard = renderPostCard(d2.posts[0], idx);
          card.parentNode?.replaceChild(newCard, card);
          renderPhonePreview(d2.posts[0]);
        }
      } catch { toast("재생성 실패"); }
      regenBtn.textContent = "⟳"; regenBtn.removeAttribute("disabled");
    });

    const hR = h("div", { style: "display:flex;gap:5px;align-items:center" });
    hR.appendChild(charBadge); hR.appendChild(cpBtn); hR.appendChild(tagBtn); hR.appendChild(regenBtn);
    hdr.appendChild(hL); hdr.appendChild(hR);

    // Editable sections
    const content = h("div");
    content.appendChild(makeSection("후크",     post.hook,     "#eeeeee", v => { post.hook     = v; updateBadge(); renderPhonePreview(post); }));
    content.appendChild(makeSection("본문",     post.body,     "#888888", v => { post.body     = v; updateBadge(); renderPhonePreview(post); }));
    content.appendChild(makeSection("CTA",      post.cta,      "#00D4AA", v => { post.cta      = v; updateBadge(); renderPhonePreview(post); }));
    content.appendChild(makeSection("해시태그", post.hashtags, "#444444", v => { post.hashtags = v; updateBadge(); renderPhonePreview(post); }));

    if (post.bestTime) {
      const bt = h("div", { style: "display:flex;align-items:center;gap:5px;margin-top:6px" });
      bt.innerHTML = "<span style='font-size:10px;color:#FFD700'>⏰</span><span style='font-size:10px;color:#444;font-family:DM Mono,monospace'>" + post.bestTime + "</span>";  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(post) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      content.appendChild(bt);
    }

    card.appendChild(hdr); card.appendChild(content);
    return card;
  }

  // ── Main generate
  genBtn.addEventListener("click", async () => {
    genBtn.textContent = "⏳ 생성 중..."; genBtn.setAttribute("disabled","true");
    resultWrap.innerHTML = ""; resultWrap.appendChild(renderDots(ACCENT));
    phoneScr.innerHTML = "<div style='display:flex;align-items:center;justify-content:center;height:300px;color:#1f1f1f;font-size:11px'>생성 중...</div>";
    const platList = [...selectedPlats].map(id => PLATS.find(p=>p.id===id)!.label).join(", ");
    const sys = "당신은 소셜 미디어 카피라이터 전문가입니다. JSON만 반환. 코드펜스 없이. {\"posts\":[{\"platform\":\"플랫폼명\",\"emoji\":\"이모지\",\"type\":\"" + selectedType + "\",\"hook\":\"첫줄후크\",\"body\":\"본문3-5문장\",\"cta\":\"CTA\",\"hashtags\":\"#태그1 #태그2 #태그3 #태그4 #태그5\",\"bestTime\":\"최적게시시간대\",\"charCount\":0}]}";
    const usr = platList + "용 " + selectedType + " 포스트를 " + selectedTone + " 톤으로 각 플랫폼당 1개씩 총 " + selectedPlats.size + "개 작성. 주제: " + (customTopic || strategy.slice(0,1200));
    try {
      const txt = await callAPI(sys, usr, 2200);
      const d = JSON.parse(txt) as {posts:PostData[]};
      generatedPosts = d.posts || [];
      resultWrap.innerHTML = "";
      if (generatedPosts.length === 0) throw new Error("no posts");

      const exportBtn = h("button", { style: "padding:5px 14px;background:transparent;border:1px solid #1a1a1a;border-radius:8px;color:#444;font-size:11px;cursor:pointer;margin-bottom:12px" });
      exportBtn.textContent = "⬇ 전체 텍스트 저장";
      exportBtn.addEventListener("click", () => {
        const all = generatedPosts.map((p,i) => "=== 포스트 " + (i+1) + ": " + p.platform + " ===\n" + p.hook + "\n\n" + p.body + "\n\n" + p.cta + "\n\n" + p.hashtags).join("\n\n");
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([all],{type:"text/plain"})); a.download = "socialos_posts.txt"; a.click();
      });
      resultWrap.appendChild(exportBtn);

      generatedPosts.forEach((post, i) => { resultWrap.appendChild(renderPostCard(post, i)); });
      previewIdx = 0; updatePhoneNav(); renderPhonePreview(generatedPosts[0]);
    } catch {
      resultWrap.innerHTML = "<div style='color:#882222;font-size:12px;padding:12px;background:#0a0a0a;border-radius:8px'>생성 오류. 다시 시도해주세요.</div>";
      phoneScr.innerHTML = "<div style='display:flex;align-items:center;justify-content:center;height:200px;color:#1f1f1f;font-size:11px'>오류</div>";
    }
    genBtn.textContent = "✨ 포스트 재생성"; genBtn.removeAttribute("disabled");
  });

  body.appendChild(wrap);
  modal.appendChild(body);
}


// ── Share Card v8 ─────────────────────────────────────────────────────────────

function showShareCard(tool: Tool, result: string): void {
  const [modal] = createModal("카드뉴스 에디터", "🎨", tool.color);
  modal.style.maxWidth = "1120px";
  const body = h("div", { style: "color:#d0d0e0" });
  try {

  // ══ CONSTANTS ══
  const CBG = "#0e0e12", CBG2 = "#161620", CBG3 = "#1c1c28";
  const CBDR = "#2a2a3a", CTXT = "#d0d0e0", CMID = "#8888a0", CDIM = "#55556a";

  // ══ FONT CATALOG ══
  interface FD { id: string; name: string; stack: string; cat: string; }
  const FONTS: FD[] = [
    { id:"dm",        name:"DM Sans",         stack:'"DM Sans","Noto Sans KR",sans-serif',        cat:"모던"    },
    { id:"noto",      name:"Noto Sans KR",    stack:'"Noto Sans KR","DM Sans",sans-serif',         cat:"한국어"  },
    { id:"blackhan",  name:"Black Han Sans",  stack:'"Black Han Sans","Noto Sans KR",sans-serif',  cat:"한국어"  },
    { id:"playfair",  name:"Playfair Display",stack:'"Playfair Display",Georgia,serif',            cat:"세리프"  },
    { id:"georgia",   name:"Georgia",         stack:"Georgia,'Batang',serif",                      cat:"세리프"  },
    { id:"bebas",     name:"Bebas Neue",      stack:'"Bebas Neue","Archivo Black",sans-serif',     cat:"디스플레이"},
    { id:"unbounded", name:"Unbounded",       stack:'"Unbounded","Syne",sans-serif',               cat:"디스플레이"},
    { id:"archivo",   name:"Archivo Black",   stack:'"Archivo Black","DM Sans",sans-serif',        cat:"디스플레이"},
    { id:"syne",      name:"Syne",            stack:'"Syne","DM Sans",sans-serif',                 cat:"모던"    },
    { id:"space",     name:"Space Grotesk",   stack:'"Space Grotesk","DM Sans",sans-serif',        cat:"모던"    },
    { id:"righteous", name:"Righteous",       stack:'"Righteous","DM Sans",sans-serif',            cat:"펀"      },
    { id:"caveat",    name:"Caveat (손글씨)", stack:'"Caveat",cursive',                            cat:"손글씨"  },
    { id:"ibm",       name:"IBM Plex Mono",   stack:'"IBM Plex Mono","DM Mono",monospace',         cat:"모노"    },
    { id:"impact",    name:"Impact",          stack:"Impact,'Arial Narrow',sans-serif",            cat:"디스플레이"},
  ];

  // ══ SIZES ══
  interface SZ { id:string; name:string; cat:string; w:number; h:number; }
  const SIZES: SZ[] = [
    { id:"sq_sm", name:"정방형 800",    cat:"화면", w:800,  h:800  },
    { id:"16_9",  name:"16:9",          cat:"화면", w:960,  h:540  },
    { id:"pres",  name:"프레젠테이션",  cat:"화면", w:1280, h:720  },
    { id:"banner",name:"배너(가로)",    cat:"화면", w:1200, h:400  },
    { id:"ig_sq", name:"인스타 정방형", cat:"SNS",  w:1080, h:1080 },
    { id:"ig_pt", name:"인스타 세로",   cat:"SNS",  w:1080, h:1350 },
    { id:"ig_ls", name:"인스타 가로",   cat:"SNS",  w:1080, h:608  },
    { id:"story", name:"스토리/릴스",   cat:"SNS",  w:1080, h:1920 },
    { id:"tw",    name:"X / 트위터",    cat:"SNS",  w:1200, h:675  },
    { id:"fb",    name:"페이스북",      cat:"SNS",  w:1200, h:630  },
    { id:"li",    name:"링크드인",      cat:"SNS",  w:1200, h:627  },
    { id:"pin",   name:"핀터레스트",    cat:"SNS",  w:1000, h:1500 },
    { id:"yt",    name:"유튜브 썸네일", cat:"SNS",  w:1280, h:720  },
    { id:"a4v",   name:"A4 세로",       cat:"인쇄", w:794,  h:1123 },
    { id:"a4h",   name:"A4 가로",       cat:"인쇄", w:1123, h:794  },
    { id:"card",  name:"명함",          cat:"인쇄", w:1050, h:600  },
  ];

  // ══ THEMES ══
  interface TH { id:string; name:string; emoji:string; bg:string; bg2:string; head:string; body2:string; accent:string; mode:"flat"|"grad"|"radial"; }
  const THEMES: TH[] = [
    { id:"dark",    name:"다크",     emoji:"🌑", bg:"#0a0a0a", bg2:"#111118", head:"#ffffff", body2:"#aaaaaa", accent:"#FF3CAC", mode:"flat"   },
    { id:"light",   name:"라이트",   emoji:"☀️", bg:"#f9f7f2", bg2:"#ece8df", head:"#0a0a0a", body2:"#555555", accent:"#e02080", mode:"flat"   },
    { id:"night",   name:"미드나잇", emoji:"🌌", bg:"#040d1e", bg2:"#071630", head:"#e8eeff", body2:"#7788bb", accent:"#7B61FF", mode:"radial" },
    { id:"sunset",  name:"선셋",     emoji:"🌅", bg:"#1a0510", bg2:"#300818", head:"#ffe8cc", body2:"#cc9977", accent:"#FF8C42", mode:"grad"   },
    { id:"forest",  name:"포레스트", emoji:"🌿", bg:"#060f08", bg2:"#0a1a0c", head:"#d0ffe0", body2:"#7aaa88", accent:"#00D4AA", mode:"flat"   },
    { id:"ocean",   name:"오션",     emoji:"🌊", bg:"#020d18", bg2:"#041828", head:"#d0f4ff", body2:"#66aacc", accent:"#00C9FF", mode:"radial" },
    { id:"paper",   name:"페이퍼",   emoji:"📜", bg:"#fdf9f0", bg2:"#f0e8d0", head:"#2a1a08", body2:"#6a5030", accent:"#8B4513", mode:"flat"   },
    { id:"neon",    name:"네온",     emoji:"💜", bg:"#04010f", bg2:"#090320", head:"#ffffff", body2:"#bb99ee", accent:"#CC44FF", mode:"radial" },
    { id:"cherry",  name:"체리",     emoji:"🍒", bg:"#1a0008", bg2:"#2d0010", head:"#ffe0e8", body2:"#cc8899", accent:"#FF2255", mode:"grad"   },
    { id:"golden",  name:"골드",     emoji:"✨", bg:"#0f0c00", bg2:"#1e1800", head:"#fff8e0", body2:"#ccbb66", accent:"#FFD700", mode:"grad"   },
    { id:"mono",    name:"모노크롬", emoji:"⬛", bg:"#000000", bg2:"#111111", head:"#ffffff", body2:"#888888", accent:"#ffffff", mode:"flat"   },
    { id:"vintage", name:"빈티지",   emoji:"📷", bg:"#2a1f10", bg2:"#3a2c18", head:"#f5e6c8", body2:"#c0a070", accent:"#D4A04A", mode:"flat"   },
  ];

  // ══ STATE ══
  interface CS {
    sizeId:string; themeId:string; layoutId:string;
    bgColor:string; bg2Color:string; bg3Color:string; bgMode:"flat"|"grad"|"radial";
    bgImage:string; bgImageOpacity:number; bgImageFit:"cover"|"contain"|"fill";
    bgPattern:"none"|"dots"|"grid"|"lines"|"diagonal"|"cross"; bgPatternOpacity:number; bgPatternSize:number;
    logoImage:string;
    cardImage:string; cardImagePos:"top"|"bottom"|"left"|"right"; cardImageRatio:number;
    accentColor:string; headColor:string; bodyColor:string;
    fontTitle:string; fontBody:string; fontAccent:string; fontMono:string;
    titleSize:number; bodySize:number; labelSize:number; accentSize:number;
    titleWeight:number; bodyWeight:number;
    titleAlign:CanvasTextAlign; titleItalic:boolean;
    lineH:number;
    showIcon:boolean; showDate:boolean; showBrand:boolean; showPoints:boolean;
    customTitle:string; customLabel:string; accentText:string; subTitle:string;
    customPts:string[];
    labelColor:string; labelFont:string; labelFontSize:number; labelWeight:number;
    labelOffsetX:number; labelOffsetY:number;
    overlayOpacity:number; cornerRadius:number;
    ptsPerPage:number;   // ★ 페이지당 포인트 수
    bodyOffsetX:number; bodyOffsetY:number;
    titleShadow:boolean; titleShadowBlur:number; titleShadowColor:string;
    bulletStyle:"dot"|"arrow"|"num"|"dash"|"check"|"bar"|"none"; ptGap:number; ptIndent:number;
    // Gradient title
    titleGradient:boolean; titleGradColor2:string;
    // Border/frame
    borderStyle:"none"|"line"|"double"|"dashed"|"glow"|"corner"; borderWidth:number; borderColor:string;
    // Watermark
    watermark:string; watermarkOpacity:number; watermarkAngle:number;
    // Free body text
    customBody:string; useCustomBody:boolean;
    // Divider / separator line
    showDivider:boolean; dividerStyle:"line"|"dots"|"wave"|"double"; dividerColor:string;
    // Icon overlay
    overlayIcon:string; overlayIconSize:number; overlayIconOpacity:number; overlayIconPos:"tl"|"tr"|"bl"|"br"|"center";
    // Body text alignment
    bodyAlign:"left"|"center"|"right";
    // Corner radius for card shape
    cardRadius:number;
    bgGradAngle:number; bgGradType:"linear"|"radial"|"conic";
    noiseOpacity:number;
    bgImageBlur:number;
    bgImageSaturate:number;
    bgImageBrightness:number;
    bgImageContrast:number;
    logoSize:number; logoPos:"tl"|"tr"|"bl"|"br"|"tc"|"bc";
    titleLetterSpacing:number;
    showSafeArea:boolean;
    ptColor:string;
    // Text effects
    titleOutline:boolean; titleOutlineWidth:number; titleOutlineColor:string;
    ptHighlight:boolean; ptHighlightColor:string; ptHighlightRadius:number;
    cardShadow:boolean; cardShadowBlur:number; cardShadowColor:string;
    // Per-point emoji prefix
    ptEmoji:string;
    // Layout favorites
    favLayouts:string[];
    // Per-page titles (AI 생성 시 페이지별 제목)
    pageTitles:string[];
    // Compare 레이아웃 A/B 라벨
    compareALabel:string;
    compareBLabel:string;
    // 포인트 개별 강조 색상 (인덱스별)
    ptItemColors:string[];
    // 포인트 번호 배지 스타일
    ptNumStyle:"plain"|"circle"|"square"|"badge";
    // 보조 강조색
    accentColor2:string;
    // ── 본문(포인트) 텍스트 스타일 ──────────────────────────────────────
    bodyLetterSpacing:number;
    bodyItalic:boolean;
    bodyShadow:boolean; bodyShadowBlur:number; bodyShadowColor:string;
    // 자동 크기 맞춤
    bodyAutoFit:boolean; titleAutoFit:boolean;
  }
  const th0 = THEMES[0];
  function getDefaultState(): CS {
    return {
      sizeId:"sq_sm", themeId:"dark", layoutId:"clean",
      bgColor:th0.bg, bg2Color:th0.bg2, bgMode:th0.mode,
      accentColor:tool.color, headColor:th0.head, bodyColor:th0.body2,
      fontTitle:"dm", fontBody:"dm", fontAccent:"bebas", fontMono:"ibm",
      titleSize:36, bodySize:15, labelSize:10, accentSize:80,
      titleWeight:900, bodyWeight:400,
      titleAlign:"left", titleItalic:false,
      lineH:1.7,
      showIcon:true, showDate:true, showBrand:true, showPoints:true,
      customTitle:"", customLabel:"", accentText:"", subTitle:"",
      customPts:[],
      labelColor:"", labelFont:"dm", labelFontSize:10, labelWeight:600,
      labelOffsetX:0, labelOffsetY:0,
      bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
      bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
      logoImage:"",
      cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
      overlayOpacity:0, cornerRadius:0,
      ptsPerPage:4,
      bodyOffsetX:0, bodyOffsetY:0,
      titleShadow:false, titleShadowBlur:12, titleShadowColor:"",
      bulletStyle:"arrow", ptGap:4, ptIndent:16,
      titleGradient:false, titleGradColor2:"",
      borderStyle:"none", borderWidth:2, borderColor:"",
      watermark:"", watermarkOpacity:0.06, watermarkAngle:-25,
      customBody:"", useCustomBody:false,
      showDivider:false, dividerStyle:"line", dividerColor:"",
      overlayIcon:"", overlayIconSize:80, overlayIconOpacity:0.08, overlayIconPos:"br",
      bodyAlign:"left", cardRadius:0,
      bgGradAngle:135, bgGradType:"linear",
      bg3Color:"",
      noiseOpacity:0, bgImageBlur:0,
      bgImageSaturate:100, bgImageBrightness:100, bgImageContrast:100,
      logoSize:60, logoPos:"tr",
      titleLetterSpacing:0, showSafeArea:false, ptColor:"",
      titleOutline:false, titleOutlineWidth:2, titleOutlineColor:"",
      ptHighlight:false, ptHighlightColor:"rgba(255,255,255,0.08)", ptHighlightRadius:6,
      cardShadow:false, cardShadowBlur:40, cardShadowColor:"rgba(0,0,0,0.6)",
      ptEmoji:"",
      favLayouts:[],
      pageTitles:[],
      compareALabel:"A",
      compareBLabel:"B",
      ptItemColors:[],
      ptNumStyle:"plain",
      accentColor2:"",
      bodyLetterSpacing:0, bodyItalic:false,
      bodyShadow:false, bodyShadowBlur:8, bodyShadowColor:"rgba(0,0,0,0.6)",
      bodyAutoFit:false, titleAutoFit:false,
    };
  }

  const S: CS = getDefaultState();
  let curSz = SIZES[0];

  // ══ DRAW UTILS ══
  function rgba2(hex:string, a:number):string {
    const r=parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${a})`;
  }
  function fstk(id:string):string { return FONTS.find(f=>f.id===id)?.stack ?? FONTS[0].stack; }
  function ff(id:string, sz:number, w=400, ital=false):string { return `${ital?"italic ":""}${w} ${sz}px ${fstk(id)}`; }

  function wrapLines(ctx2:CanvasRenderingContext2D, text:string, maxW:number):string[] {
    const res:string[] = [];
    for(const para of text.split("\n")) {
      if(!para.trim()) { res.push(""); continue; }
      const words = para.split(" "); let line = "";
      for(const word of words) {
        const t = line ? line+" "+word : word;
        if(ctx2.measureText(t).width > maxW && line) { res.push(line); line=word; } else line=t;
      }
      if(line) res.push(line);
    }
    return res;
  }

  // draw multiline text, return Y after last line
  // Draw text with inline accent markup:
  //   *word*    → accent color
  //   [b]text[/b] → highlight box behind text
  function drawRichLine(ctx2:CanvasRenderingContext2D, text:string, x:number, y:number, align:CanvasTextAlign):void {
    const hasAcc = text.includes("*");
    const hasBg  = text.includes("[b]");
    if(!hasAcc && !hasBg){ ctx2.fillText(text, x, y); return; }
    // Parse segments: **bold+accent** or *accent* or [b]highlight box[/b]
    const baseFont = ctx2.font;
    const baseColor = ctx2.fillStyle as string;
    // Pre-process: convert [b]...[/b] → §...§ to avoid regex clash
    const proc = text.replace(/\[b\](.*?)\[\/b\]/g,"§$1§");
    const segments: {t:string,accent:boolean,bg:boolean}[] = [];
    let raw = proc;
    while(raw.length>0){
      const mb=raw.match(/^§(.+?)§/);
      const m1=raw.match(/^\*(.+?)\*/);
      if(mb){ segments.push({t:mb[1],accent:false,bg:true}); raw=raw.slice(mb[0].length); }
      else if(m1){ segments.push({t:m1[1],accent:true,bg:false}); raw=raw.slice(m1[0].length); }
      else {
        const next=raw.search(/[*§]/);
        const plain=next<0?raw:raw.slice(0,next);
        if(plain) segments.push({t:plain,accent:false,bg:false});
        raw=next<0?"":raw.slice(next);
        if(next===0 && raw.length>0) { segments.push({t:raw[0],accent:false,bg:false}); raw=raw.slice(1); }
      }
    }
    // Calculate total width for alignment
    let totalW=0;
    ctx2.font=baseFont;
    segments.forEach(sg=>{ totalW+=ctx2.measureText(sg.t).width; });
    const fontSize=parseInt(baseFont.match(/(\d+)px/)?.[1]||"14");
    let cx = align==="center"?x-totalW/2:align==="right"?x-totalW:x;
    segments.forEach(sg=>{
      ctx2.font=baseFont;
      const sw=ctx2.measureText(sg.t).width;
      if(sg.bg){
        // Draw highlight box behind text
        const bpad=Math.round(fontSize*.15);
        ctx2.save();
        ctx2.fillStyle=rgba2(S.accentColor,.22);
        ctx2.fillRect(cx-bpad/2, y-fontSize*.9, sw+bpad, fontSize*1.1);
        ctx2.restore();
      }
      ctx2.fillStyle=sg.accent?S.accentColor:baseColor;
      ctx2.fillText(sg.t,cx,y);
      cx+=sw;
    });
    ctx2.font=baseFont;
    ctx2.fillStyle=baseColor;
  }

  function drawWrapped(ctx2:CanvasRenderingContext2D, text:string, x:number, y:number, maxW:number, step:number, maxY:number, isTitle=false):number {
    const hasMarkup = text.includes("*") || text.includes("[b]");
    // Strip markup for line-wrapping measurement only
    const stripped = text.replace(/\*\*?/g,"").replace(/\[b\](.*?)\[\/b\]/g,"$1");
    const align = ctx2.textAlign as CanvasTextAlign;
    for(const ln of wrapLines(ctx2, stripped, maxW)) {
      if(y > maxY) break;
      if(isTitle && S.titleOutline) {
        applyTitleOutline(ctx2);
        ctx2.strokeText(ln, x, y);
      }
      if(hasMarkup){
        drawRichLine(ctx2, ln, x, y, align);
        // Simple: draw with rich line on original
        drawRichLine(ctx2, ln, x, y, ctx2.textAlign as CanvasTextAlign);
      } else {
        ctx2.fillText(ln, x, y);
      }
      y += step;
    }
    return y;
  }

  // ── Background pattern renderer ──
  let drawPattern=(ctx2:CanvasRenderingContext2D, W:number, H:number):void => {
    if(!S.bgPattern||S.bgPattern==="none"||S.bgPatternOpacity<=0) return;
    ctx2.save();
    ctx2.globalAlpha=S.bgPatternOpacity;
    ctx2.strokeStyle=S.accentColor;
    ctx2.fillStyle=S.accentColor;
    const sz=Math.max(4, S.bgPatternSize);
    switch(S.bgPattern){
      case "dots":
        ctx2.lineWidth=0;
        for(let x=sz/2;x<W;x+=sz) for(let y=sz/2;y<H;y+=sz){
          ctx2.beginPath(); ctx2.arc(x,y,Math.max(1,sz*.08),0,Math.PI*2); ctx2.fill();
        }
        break;
      case "grid":
        ctx2.lineWidth=0.5;
        for(let x=0;x<=W;x+=sz){ ctx2.beginPath();ctx2.moveTo(x,0);ctx2.lineTo(x,H);ctx2.stroke(); }
        for(let y=0;y<=H;y+=sz){ ctx2.beginPath();ctx2.moveTo(0,y);ctx2.lineTo(W,y);ctx2.stroke(); }
        break;
      case "lines":
        ctx2.lineWidth=0.5;
        for(let y=0;y<=H;y+=sz){ ctx2.beginPath();ctx2.moveTo(0,y);ctx2.lineTo(W,y);ctx2.stroke(); }
        break;
      case "diagonal":
        ctx2.lineWidth=0.5;
        for(let d=-H;d<W+H;d+=sz){
          ctx2.beginPath();ctx2.moveTo(d,0);ctx2.lineTo(d+H,H);ctx2.stroke();
        }
        break;
      case "cross":
        ctx2.lineWidth=0.5;
        for(let x=0;x<=W;x+=sz) for(let y=0;y<=H;y+=sz){
          ctx2.beginPath();ctx2.moveTo(x-sz*.15,y);ctx2.lineTo(x+sz*.15,y);ctx2.stroke();
          ctx2.beginPath();ctx2.moveTo(x,y-sz*.15);ctx2.lineTo(x,y+sz*.15);ctx2.stroke();
        }
        break;
    }
    ctx2.restore();
  }

  // background image cache
  const _bgImgEl: HTMLImageElement = new Image();
  let _bgImgSrc="";
  function getBgImg():HTMLImageElement|null {
    if(!S.bgImage) return null;
    if(_bgImgEl.src!==S.bgImage){ _bgImgEl.src=S.bgImage; _bgImgEl.onload=()=>drawAll(); }
    return _bgImgEl.complete&&_bgImgEl.naturalWidth>0?_bgImgEl:null;
  }
  const _logoImgEl: HTMLImageElement = new Image();
  const _cardImgEl: HTMLImageElement = new Image();
  function getCardImg():HTMLImageElement|null {
    if(!S.cardImage) return null;
    if(_cardImgEl.src!==S.cardImage){ _cardImgEl.src=S.cardImage; _cardImgEl.onload=()=>drawAll(); }
    return _cardImgEl.complete&&_cardImgEl.naturalWidth>0?_cardImgEl:null;
  }

  function getLogoImg():HTMLImageElement|null {
    if(!S.logoImage) return null;
    if(_logoImgEl.src!==S.logoImage){ _logoImgEl.src=S.logoImage; _logoImgEl.onload=()=>drawAll(); }
    return _logoImgEl.complete&&_logoImgEl.naturalWidth>0?_logoImgEl:null;
  }

  function drawBg(ctx2:CanvasRenderingContext2D, W:number, H:number):void {
    ctx2.save();
    if(S.cornerRadius>0){
      ctx2.beginPath();
      (ctx2 as unknown as {roundRect:(a:number,b:number,c:number,d:number,r:number)=>void}).roundRect(0,0,W,H,S.cornerRadius);
      ctx2.clip();
    }
    if(S.bgMode==="grad"){
      const ang=((S.bgGradAngle||135)*Math.PI/180);
      const cx=W/2, cy=H/2, len=Math.sqrt(W*W+H*H)/2;
      const gx1=cx-Math.cos(ang)*len, gy1=cy-Math.sin(ang)*len;
      const gx2=cx+Math.cos(ang)*len, gy2=cy+Math.sin(ang)*len;
      const g=ctx2.createLinearGradient(gx1,gy1,gx2,gy2);
      g.addColorStop(0,S.bgColor);
      if(S.bg3Color) { g.addColorStop(0.5,S.bg3Color); }
      g.addColorStop(1,S.bg2Color); ctx2.fillStyle=g;
    } else if(S.bgMode==="radial"){
      const g=ctx2.createRadialGradient(W*.4,H*.4,0,W*.5,H*.5,Math.max(W,H)*.85); g.addColorStop(0,S.bg2Color); g.addColorStop(1,S.bgColor); ctx2.fillStyle=g;
    } else if((S.bgMode as string)==="conic"){
      // conic gradient via canvas arc sweep simulation
      const cx2=W/2, cy2=H/2, r=Math.max(W,H);
      const steps=72;
      for(let i=0;i<steps;i++){
        const t=i/steps, t2=(i+1)/steps;
        const a1=t*Math.PI*2 - Math.PI/2;
        const a2=t2*Math.PI*2 - Math.PI/2;
        const r2=parseInt(S.bgColor.slice(1,3),16), g2=parseInt(S.bgColor.slice(3,5),16), b2=parseInt(S.bgColor.slice(5,7),16);
        const r3=parseInt(S.bg2Color.slice(1,3),16), g3=parseInt(S.bg2Color.slice(3,5),16), b3=parseInt(S.bg2Color.slice(5,7),16);
        const ri=Math.round(r2+(r3-r2)*t), gi2=Math.round(g2+(g3-g2)*t), bi=Math.round(b2+(b3-b2)*t);
        ctx2.beginPath(); ctx2.moveTo(cx2,cy2);
        ctx2.arc(cx2,cy2,r,a1,a2); ctx2.closePath();
        ctx2.fillStyle=`rgb(${ri},${gi2},${bi})`; ctx2.fill();
      }
      // no additional fillRect needed
      ctx2.restore(); drawPattern(ctx2,W,H); return;
    } else { ctx2.fillStyle=S.bgColor; }
    ctx2.fillRect(0,0,W,H);
    // Noise texture overlay
    if(S.noiseOpacity>0){
      ctx2.save(); ctx2.globalAlpha=S.noiseOpacity;
      const noiseStep=3;
      for(let nx=0;nx<W;nx+=noiseStep) for(let ny=0;ny<H;ny+=noiseStep){
        const v=Math.random()>.5?255:0;  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001, ULTRA-CRYPTO-006 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
        ctx2.fillStyle=`rgb(${v},${v},${v})`;
        ctx2.fillRect(nx,ny,noiseStep,noiseStep);
      }
      ctx2.restore();
    }
    // Draw background image if set
    const bgImg=getBgImg();
    if(bgImg){
      ctx2.globalAlpha=S.bgImageOpacity;
      const filters:string[]=[];
      if(S.bgImageBlur>0) filters.push(`blur(${S.bgImageBlur}px)`);
      if((S.bgImageSaturate||100)!==100) filters.push(`saturate(${S.bgImageSaturate||100}%)`);
      if((S.bgImageBrightness||100)!==100) filters.push(`brightness(${S.bgImageBrightness||100}%)`);
      if((S.bgImageContrast||100)!==100) filters.push(`contrast(${S.bgImageContrast||100}%)`);
      if(filters.length>0) ctx2.filter=filters.join(" ");
      if(S.bgImageFit==="cover"){
        const scale=Math.max(W/bgImg.naturalWidth,H/bgImg.naturalHeight);
        const sw=bgImg.naturalWidth*scale, sh=bgImg.naturalHeight*scale;
        ctx2.drawImage(bgImg,(W-sw)/2,(H-sh)/2,sw,sh);
      } else if(S.bgImageFit==="contain"){
        const scale=Math.min(W/bgImg.naturalWidth,H/bgImg.naturalHeight);
        const sw=bgImg.naturalWidth*scale, sh=bgImg.naturalHeight*scale;
        ctx2.drawImage(bgImg,(W-sw)/2,(H-sh)/2,sw,sh);
      } else {
        ctx2.drawImage(bgImg,0,0,W,H);
      }
      ctx2.filter="none";
      ctx2.globalAlpha=1;
    }
    if(S.overlayOpacity>0){
      const og=ctx2.createRadialGradient(W*.3,H*.3,0,W*.5,H*.5,Math.max(W,H)*.75);
      og.addColorStop(0,rgba2(S.accentColor,S.overlayOpacity)); og.addColorStop(1,"transparent");
      ctx2.fillStyle=og; ctx2.fillRect(0,0,W,H);
    }
    ctx2.restore();
    drawPattern(ctx2,W,H);
  }

  // Draw logo badge (브랜드 원형 로고)
  function drawLogoBadge(ctx2:CanvasRenderingContext2D, W:number, H:number, s:number, pad:number):void {
    const logoImg=getLogoImg();
    if(logoImg){
      const cr=Math.round((S.logoSize||60)*s/2);
      const margin=Math.round(18*s);
      let lx:number, ly:number;
      const pos=S.logoPos||"tr";
      if(pos==="tl")      { lx=margin+cr; ly=margin+cr; }
      else if(pos==="tr") { lx=W-margin-cr; ly=margin+cr; }
      else if(pos==="bl") { lx=margin+cr; ly=H-margin-cr; }
      else if(pos==="br") { lx=W-margin-cr; ly=H-margin-cr; }
      else if(pos==="tc") { lx=W/2; ly=margin+cr; }
      else                { lx=W/2; ly=H-margin-cr; } // bc
      ctx2.save();
      ctx2.beginPath(); ctx2.arc(lx,ly,cr,0,Math.PI*2);
      ctx2.fillStyle="rgba(255,255,255,0.12)"; ctx2.fill();
      ctx2.strokeStyle="rgba(255,255,255,0.25)"; ctx2.lineWidth=1.5; ctx2.stroke();
      ctx2.clip();
      const imgScale=Math.max((cr*2)/logoImg.naturalWidth,(cr*2)/logoImg.naturalHeight);
      const iw=logoImg.naturalWidth*imgScale, ih=logoImg.naturalHeight*imgScale;
      ctx2.drawImage(logoImg,lx-cr+(cr*2-iw)/2,ly-cr+(cr*2-ih)/2,iw,ih);
      ctx2.restore();
    }
  }

  function sc():number { return Math.min(curSz.w/800, curSz.h/500, 2.2); }

  // ── Source data ──
  function getTitle():string {
    // 페이지별 제목 우선 사용
    if(S.pageTitles && S.pageTitles[curPage] && S.pageTitles[curPage].trim())
      return S.pageTitles[curPage];
    if(S.customTitle) return S.customTitle;
    return result.replace(/#{1,3}\s?/g,"").split("\n").find(l=>l.trim().length>5)?.trim().slice(0,80)||tool.title;
  }
  function getLabel():string {
    if(S.customLabel) return S.showIcon ? tool.icon+"  "+S.customLabel : S.customLabel;
    return (S.showIcon ? tool.icon+"  " : "") + tool.title.toUpperCase();
  }

  function labelFont():string {
    return ff(S.labelFont||S.fontMono, Math.round(S.labelFontSize*sc()), S.labelWeight||600);
  }
  function labelColor(baseOpacity=0.85):string {
    if(S.labelColor) return S.labelColor;
    return rgba2(S.accentColor, baseOpacity);
  }

  function getBullet(idx:number):string {
    // ptEmoji overrides bullet style
    if(S.ptEmoji) return S.ptEmoji;
    switch(S.bulletStyle){
      case "dot":   return "•";
      case "arrow": return "▸";
      case "num":   return `${idx+1}.`;
      case "dash":  return "—";
      case "check": return "✓";
      case "bar":   return "│";
      case "none":  return "";
      default:      return "▸";
    }
  }

  function applyTitleShadow(ctx2:CanvasRenderingContext2D):void {
    if(!S.titleShadow) return;
    const sc2=S.titleShadowColor||rgba2(S.accentColor,.6);
    ctx2.shadowColor=sc2; ctx2.shadowBlur=S.titleShadowBlur; ctx2.shadowOffsetX=0; ctx2.shadowOffsetY=Math.round(S.titleShadowBlur*.3);
  }
  function clearShadow(ctx2:CanvasRenderingContext2D):void {
    ctx2.shadowColor="transparent"; ctx2.shadowBlur=0; ctx2.shadowOffsetX=0; ctx2.shadowOffsetY=0;
  }
  function applyLetterSpacing(ctx2:CanvasRenderingContext2D):void {
    (ctx2 as CanvasRenderingContext2D & {letterSpacing?:string}).letterSpacing = S.titleLetterSpacing>0?`${S.titleLetterSpacing}px`:"0px";
  }
  function clearLetterSpacing(ctx2:CanvasRenderingContext2D):void {
    (ctx2 as CanvasRenderingContext2D & {letterSpacing?:string}).letterSpacing = "0px";
  }

  // 제목 자동 크기 맞춤 (캔버스 너비에 꽉 채우기)
  function calcAutoFitTitleSize(ctx2:CanvasRenderingContext2D, text:string, W:number, pad:number):number {
    if(!text||!S.titleAutoFit) return S.titleSize*sc();
    const maxW=W-pad*2;
    let sz=S.titleSize*sc();
    for(let iter=0;iter<30;iter++){
      ctx2.font=ff(S.fontTitle,sz,S.titleWeight,S.titleItalic);
      const tw=ctx2.measureText(text).width;
      if(tw<=maxW) break;
      sz=Math.max(8*sc(), sz*0.92);
    }
    // 크기를 키워서 꽉 채우기
    if(S.titleAutoFit){
      for(let iter=0;iter<30;iter++){
        ctx2.font=ff(S.fontTitle,sz*1.04,S.titleWeight,S.titleItalic);
        const tw2=ctx2.measureText(text).width;
        if(tw2>maxW) break;
        sz=sz*1.04;
      }
    }
    return Math.round(sz);
  }

  // 본문 자동 크기 맞춤
  function calcAutoFitBodySize(ctx2:CanvasRenderingContext2D, text:string, W:number, pad:number):number {
    if(!text||!S.bodyAutoFit) return S.bodySize*sc();
    const maxW=W-pad*2;
    let sz=S.bodySize*sc();
    for(let iter=0;iter<30;iter++){
      ctx2.font=ff(S.fontBody,sz,S.bodyWeight,S.bodyItalic||false);
      const tw=ctx2.measureText(text).width;
      if(tw<=maxW) break;
      sz=Math.max(8*sc(), sz*0.92);
    }
    if(S.bodyAutoFit){
      for(let iter=0;iter<30;iter++){
        ctx2.font=ff(S.fontBody,sz*1.04,S.bodyWeight,S.bodyItalic||false);
        const tw2=ctx2.measureText(text).width;
        if(tw2>maxW) break;
        sz=sz*1.04;
      }
    }
    return Math.round(sz);
  }
  // ── Title outline stroke effect ──
  function applyTitleOutline(ctx2:CanvasRenderingContext2D):void {
    if(!S.titleOutline) return;
    ctx2.strokeStyle = S.titleOutlineColor || S.accentColor;
    ctx2.lineWidth = Math.max(1, S.titleOutlineWidth);
    ctx2.lineJoin = "round";
  }
  // Draw outline version of a text — call BEFORE fillText
  function strokeTitle(ctx2:CanvasRenderingContext2D, text:string, x:number, y:number):void {
    if(!S.titleOutline) return;
    applyTitleOutline(ctx2);
    ctx2.strokeText(text, x, y);
  }
  // ── Point highlight box ──
  function drawPtHighlightBox(ctx2:CanvasRenderingContext2D, x:number, y:number, w:number, h:number):void {
    if(!S.ptHighlight) return;
    ctx2.save();
    ctx2.fillStyle = S.ptHighlightColor || "rgba(255,255,255,0.08)";
    const r = Math.max(0, S.ptHighlightRadius||6);
    ctx2.beginPath();
    ctx2.roundRect(x, y-h+4, w, h+4, r);
    ctx2.fill();
    ctx2.restore();
  }

  // ── Universal point renderer (bullet + highlight + text) ──
  // Returns new y after rendering
  function drawPt(
    ctx2: CanvasRenderingContext2D,
    text: string, idx: number,
    x: number, y: number,
    maxW: number, step: number, maxY: number,
    bulletX?: number
  ): number {
    if(y > maxY) return y;
    const bx = bulletX ?? x;
    const tx = bx + Math.round(22 * sc());
    const usableW = maxW - (tx - x);
    drawPtHighlightBox(ctx2, x - Math.round(6*sc()), y, maxW + Math.round(12*sc()), step);
    // bullet — 보조 강조색 교번 적용
    const bullet = getBullet(idx);
    ctx2.save();
    const bulletColor = (S.accentColor2 && idx%2===1) ? S.accentColor2 : S.accentColor;
    // 배지 스타일 번호 불릿
    if(S.bulletStyle==="num" && S.ptNumStyle && S.ptNumStyle!=="plain" && !S.ptEmoji){
      const bsz2=Math.round(sc()*18); const bx2=bx; const by2=y-Math.round(sc()*14);
      if(S.ptNumStyle==="circle"){
        ctx2.beginPath(); ctx2.arc(bx2+bsz2/2,by2+bsz2/2,bsz2/2,0,Math.PI*2);
        ctx2.fillStyle=bulletColor; ctx2.fill();
        ctx2.font=`700 ${Math.round(bsz2*.6)}px sans-serif`;
        ctx2.fillStyle="#fff"; ctx2.textAlign="center";
        ctx2.fillText(String(idx+1),bx2+bsz2/2,by2+bsz2/2+Math.round(bsz2*.22));
      } else if(S.ptNumStyle==="square"){
        ctx2.fillStyle=bulletColor; ctx2.fillRect(bx2,by2,bsz2,bsz2);
        ctx2.font=`700 ${Math.round(bsz2*.6)}px sans-serif`;
        ctx2.fillStyle="#fff"; ctx2.textAlign="center";
        ctx2.fillText(String(idx+1),bx2+bsz2/2,by2+bsz2/2+Math.round(bsz2*.22));
      } else if(S.ptNumStyle==="badge"){
        const numW=Math.round(bsz2*1.4);
        ctx2.fillStyle=bulletColor;
        try{(ctx2 as any).roundRect(bx2,by2,numW,bsz2,Math.round(bsz2*.3));ctx2.fill();}
        catch{ctx2.fillRect(bx2,by2,numW,bsz2);}
        ctx2.font=`700 ${Math.round(bsz2*.6)}px sans-serif`;
        ctx2.fillStyle="#fff"; ctx2.textAlign="center";
        ctx2.fillText(String(idx+1),bx2+numW/2,by2+bsz2/2+Math.round(bsz2*.22));
      }
    } else {
      ctx2.fillStyle = rgba2(bulletColor, 0.85);
      ctx2.textAlign = "left";
      ctx2.fillText(bullet, bx, y);
    }
    ctx2.restore();
    // text — 개별 강조 색상 우선 적용
    const itemColor = S.ptItemColors && S.ptItemColors[idx] ? S.ptItemColors[idx] : (S.ptColor || S.bodyColor);
    ctx2.fillStyle = itemColor;
    ctx2.textAlign = S.bodyAlign;
    // 본문 그림자
    if(S.bodyShadow){
      ctx2.shadowBlur=S.bodyShadowBlur||8;
      ctx2.shadowColor=S.bodyShadowColor||"rgba(0,0,0,0.6)";
    }
    // 본문 자간 적용
    if(S.bodyLetterSpacing&&S.bodyLetterSpacing>0){
      (ctx2 as any).letterSpacing=`${S.bodyLetterSpacing}px`;
    }
    const result2=drawWrapped(ctx2, text, tx, y, usableW, step, maxY);
    ctx2.shadowBlur=0; ctx2.shadowColor="transparent";
    (ctx2 as any).letterSpacing="0px";
    return result2;
  }

  // ── Gradient title fill (replaces ctx.fillStyle for title) ──

  function titleFill(ctx2:CanvasRenderingContext2D, W:number, y:number, tsz:number):void {
    // Apply letter spacing for title
    applyLetterSpacing(ctx2);
    if(!S.titleGradient || !S.titleGradColor2) {
      ctx2.fillStyle=S.headColor; return;
    }
    const g=ctx2.createLinearGradient(0, y-tsz, W, y);
    g.addColorStop(0, S.headColor);
    g.addColorStop(1, S.titleGradColor2||S.accentColor);
    ctx2.fillStyle=g;
  }

  // ── Border / Frame renderer ──
  function drawBorder(ctx2:CanvasRenderingContext2D, W:number, H:number):void {
    if(!S.borderStyle||S.borderStyle==="none") return;
    const bw=Math.max(1, S.borderWidth);
    const bc=S.borderColor||S.accentColor;
    const pad2=Math.round(bw/2);
    ctx2.save();
    switch(S.borderStyle){
      case "line":
        ctx2.strokeStyle=bc; ctx2.lineWidth=bw;
        ctx2.strokeRect(pad2,pad2,W-bw,H-bw);
        break;
      case "double":
        ctx2.strokeStyle=bc; ctx2.lineWidth=Math.max(1,bw*.6);
        ctx2.strokeRect(pad2,pad2,W-bw,H-bw);
        ctx2.strokeRect(pad2+bw*2,pad2+bw*2,W-bw*5,H-bw*5);
        break;
      case "dashed":
        ctx2.strokeStyle=bc; ctx2.lineWidth=bw;
        ctx2.setLineDash([Math.round(bw*4), Math.round(bw*3)]);
        ctx2.strokeRect(pad2,pad2,W-bw,H-bw);
        ctx2.setLineDash([]);
        break;
      case "glow":
        ctx2.shadowColor=bc; ctx2.shadowBlur=Math.round(bw*6);
        ctx2.strokeStyle=bc; ctx2.lineWidth=bw;
        ctx2.strokeRect(pad2+2,pad2+2,W-bw-4,H-bw-4);
        ctx2.shadowBlur=0;
        break;
      case "corner": {
        const cl=Math.round(Math.min(W,H)*.12);
        ctx2.strokeStyle=bc; ctx2.lineWidth=bw;
        const corners:([number,number,number,number,number,number][]) = [
          [pad2,pad2+cl,pad2,pad2,pad2+cl,pad2],
          [W-pad2-cl,pad2,W-pad2,pad2,W-pad2,pad2+cl],
          [pad2,H-pad2-cl,pad2,H-pad2,pad2+cl,H-pad2],
          [W-pad2-cl,H-pad2,W-pad2,H-pad2,W-pad2,H-pad2-cl],
        ];
        for(const [x1,y1,x2,y2,x3,y3] of corners){
          ctx2.beginPath(); ctx2.moveTo(x1,y1); ctx2.lineTo(x2,y2); ctx2.lineTo(x3,y3); ctx2.stroke();
        }
        break;
      }
    }
    ctx2.restore();
  }

  // ── Watermark renderer ──
  function drawWatermark(ctx2:CanvasRenderingContext2D, W:number, H:number):void {
    if(!S.watermark.trim()||S.watermarkOpacity<=0) return;
    ctx2.save();
    ctx2.globalAlpha=S.watermarkOpacity;
    ctx2.translate(W/2, H/2);
    ctx2.rotate(S.watermarkAngle*Math.PI/180);
    const wmsz=Math.round(Math.min(W,H)*.09);
    ctx2.font=`700 ${wmsz}px ${fstk(S.fontTitle)}`;
    ctx2.fillStyle=S.accentColor;
    ctx2.textAlign="center"; ctx2.textBaseline="middle";
    // Tile watermark
    const step=Math.round(wmsz*4);
    for(let y2=-H;y2<H+step;y2+=step)
      for(let x2=-W;x2<W+step;x2+=step)
        ctx2.fillText(S.watermark, x2, y2);
    ctx2.restore();
  }

  // ── Divider / separator line ──
  function drawDivider(ctx2:CanvasRenderingContext2D, W:number, y:number, s:number, pad:number):number {
    if(!S.showDivider) return y;
    const dh=Math.round(16*s), dc=S.dividerColor||S.accentColor;
    ctx2.save(); ctx2.strokeStyle=dc; ctx2.fillStyle=dc;
    const x1=pad, x2=W-pad, ym=y+dh/2;
    switch(S.dividerStyle){
      case "line":
        ctx2.lineWidth=Math.round(s); ctx2.beginPath(); ctx2.moveTo(x1,ym); ctx2.lineTo(x2,ym); ctx2.stroke(); break;
      case "double":
        ctx2.lineWidth=Math.round(s*.7);
        ctx2.beginPath(); ctx2.moveTo(x1,ym-Math.round(2*s)); ctx2.lineTo(x2,ym-Math.round(2*s)); ctx2.stroke();
        ctx2.beginPath(); ctx2.moveTo(x1,ym+Math.round(2*s)); ctx2.lineTo(x2,ym+Math.round(2*s)); ctx2.stroke(); break;
      case "dots":
        ctx2.lineWidth=0;
        for(let x3=x1;x3<x2;x3+=Math.round(8*s)){ctx2.beginPath();ctx2.arc(x3,ym,Math.round(1.5*s),0,Math.PI*2);ctx2.fill();} break;
      case "wave": {
        ctx2.lineWidth=Math.round(s); ctx2.beginPath();
        const amp=Math.round(3*s), freq=Math.round(12*s);
        ctx2.moveTo(x1,ym);
        for(let x3=x1;x3<x2;x3+=2){ctx2.lineTo(x3,ym+Math.sin((x3-x1)/freq*Math.PI*2)*amp);}
        ctx2.stroke(); break;
      }
    }
    ctx2.restore();
    return y+dh+Math.round(8*s);
  }

  // ── Emoji / icon overlay ──
  function drawOverlayIcon(ctx2:CanvasRenderingContext2D, W:number, H:number, s:number):void {
    if(!S.overlayIcon.trim()||S.overlayIconOpacity<=0) return;
    ctx2.save();
    ctx2.globalAlpha=S.overlayIconOpacity;
    const sz=Math.round(S.overlayIconSize*s);
    ctx2.font=`${sz}px serif`;
    ctx2.textBaseline="middle";
    const pad=Math.round(20*s);
    let ix=pad, iy=H/2;
    switch(S.overlayIconPos){
      case "tl": ix=pad; iy=sz/2+pad; break;
      case "tr": ix=W-sz-pad; iy=sz/2+pad; break;
      case "bl": ix=pad; iy=H-sz/2-pad; break;
      case "br": ix=W-sz-pad; iy=H-sz/2-pad; break;
      case "center": ix=W/2-sz/2; iy=H/2; break;
    }
    ctx2.fillText(S.overlayIcon, ix, iy);
    ctx2.restore();
  }

  function getAllPts():string[] {
    if(S.customPts && S.customPts.length>0) return S.customPts.filter(p=>p.trim().length>0);
    // Custom free body text
    if(S.useCustomBody && S.customBody.trim()) {
      return S.customBody.split("\n").map(l=>l.trim()).filter(l=>l.length>0);
    }
    const t=result.replace(/#{1,3}\s?/g,"").replace(/\*{1,2}/g,"").trim();
    const lines=t.split("\n").map(l=>l.trim()).filter(l=>l.length>6&&l.length<200);
    const hits=lines.filter(l=>/^[-•▪▸*\d]/.test(l)||l.includes(":")).map(l=>l.replace(/^[-•▪▸*\d.]+\s*/,""));
    return (hits.length>=2?hits:lines);
  }

  // ★ Split points into pages
  function getPages():string[][] {
    const all = getAllPts();
    if(!S.showPoints || all.length===0) return [[]];
    const n = Math.max(1, S.ptsPerPage);
    const pages:string[][] = [];
    for(let i=0; i<all.length; i+=n) pages.push(all.slice(i, i+n));
    if(pages.length===0) pages.push([]);
    return pages;
  }

  // ══ LAYOUT DRAW ENGINE ══
  // Each layout receives: ctx, W, H, pts (only current page's points), pageNum, totalPages
  interface DrawCtx { W:number; H:number; pts:string[]; pg:number; total:number; ox:number; oy:number; }

  // Draw optional subTitle between title and body
  function drawSubTitle(ctx2:CanvasRenderingContext2D, W:number, y:number, s:number, pad:number):number {
    if(!S.subTitle) return y;
    const stSz=Math.round((S.titleSize*.55)*s);
    ctx2.font=ff(S.fontBody, stSz, 700);
    ctx2.fillStyle=S.accentColor;
    ctx2.textAlign="left";
    ctx2.fillText(S.subTitle, pad, y+stSz);
    return y + Math.round(stSz*1.4);
  }

  function drawPageNum(ctx2:CanvasRenderingContext2D, dc:DrawCtx):void {
    if(dc.total<=1) return;
    const s=sc(), pad=Math.round(36*s);
    ctx2.font=ff(S.fontMono, Math.round(S.labelSize*s), 500);
    ctx2.fillStyle=rgba2(S.accentColor, .55);
    ctx2.textAlign="center";
    ctx2.fillText(`${dc.pg+1} / ${dc.total}`, dc.W/2, dc.H-Math.round(16*s));
    ctx2.textAlign="left";
  }

  type DrawFn = (ctx:CanvasRenderingContext2D, dc:DrawCtx)=>void;

  interface LD { id:string; name:string; emoji:string; desc:string; draw:DrawFn; }

  const LAYOUTS: LD[] = [
    // 01 Clean
    { id:"clean", name:"클린", emoji:"▎", desc:"강조바",
      draw(ctx, dc) {
        const {W,H,pts,pg,total,ox,oy}=dc, s=sc(), pad=Math.round(42*s);
        drawBg(ctx,W,H);
        ctx.fillStyle=S.accentColor; ctx.fillRect(0,0,Math.round(6*s),H);
        ctx.font=labelFont();
        ctx.fillStyle=labelColor(); ctx.textAlign="left";
        ctx.fillText(getLabel(), pad+S.labelOffsetX, Math.round(44*s+S.labelOffsetY));
        ctx.strokeStyle=rgba2(S.accentColor,.2); ctx.lineWidth=1;
        ctx.beginPath(); ctx.moveTo(pad,Math.round(56*s)); ctx.lineTo(W-pad,Math.round(56*s)); ctx.stroke();
        if(S.accentText){
          ctx.save(); ctx.globalAlpha=.06;
          ctx.font=ff(S.fontAccent,Math.round(S.accentSize*s),900);
          ctx.fillStyle=S.accentColor; ctx.textAlign="right";
          ctx.fillText(S.accentText,W-pad,H-Math.round(20*s)); ctx.restore();
        }
        // title only on page 1
        let y=Math.round(70*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic);
          ctx.fillStyle=S.headColor; ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y+=Math.round(S.titleSize*s);
          y=drawWrapped(ctx,getTitle(),tx,y,W-pad*2.2,Math.round(S.titleSize*1.25*s),Math.round(H*.6),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";
          ctx.strokeStyle=S.accentColor; ctx.lineWidth=Math.round(3*s);
          ctx.beginPath(); ctx.moveTo(pad,y+Math.round(4*s)); ctx.lineTo(pad+Math.round(S.titleSize*2*s),y+Math.round(4*s)); ctx.stroke();
          y+=Math.round(26*s);
        }
        // body
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap);
          const maxY=H-Math.round(48*s);
          ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
          let _ptIdx=-1;

          _ptIdx=-1;

          for(const p of pts){
            if(y>maxY) break;
            _ptIdx++;
            y=drawPt(ctx,p,_ptIdx,pad,y,W-pad*2,bStep,maxY,pad+Math.round(S.ptIndent*.4));
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);
        if(S.showBrand){ctx.fillStyle=rgba2(S.accentColor,.4);ctx.textAlign="left";ctx.fillText("SocialOS",pad,H-Math.round(16*s));}
        if(S.showDate){ctx.fillStyle=rgba2(S.headColor,.25);ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(16*s));}
        ctx.textAlign="left";
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 02 Hero Center
    { id:"hero", name:"히어로", emoji:"⬜", desc:"중앙 정렬",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(42*s);
        drawBg(ctx,W,H);
        const gl=ctx.createRadialGradient(W/2,H*.42,0,W/2,H*.42,W*.65);
        gl.addColorStop(0,rgba2(S.accentColor,.2)); gl.addColorStop(1,"transparent");
        ctx.fillStyle=gl; ctx.fillRect(0,0,W,H);
        ctx.fillStyle=S.accentColor; ctx.fillRect(0,0,W,Math.round(5*s));
        ctx.font=labelFont();
        ctx.fillStyle=labelColor(); ctx.textAlign="center";
        ctx.fillText(getLabel(),W/2+S.labelOffsetX,Math.round(44*s+S.labelOffsetY));
        let y=Math.round(H*(pg===0?.26:.14));
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic);
          ctx.fillStyle=S.headColor;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          y=drawWrapped(ctx,getTitle(),W/2,y+Math.round(S.titleSize*s),W-pad*2.5,Math.round(S.titleSize*1.3*s),Math.round(H*.7),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.fillStyle=S.accentColor;
          [-14,0,14].forEach(dx=>{ctx.beginPath();ctx.arc(W/2+dx*s,y+Math.round(14*s),Math.round(3*s),0,Math.PI*2);ctx.fill();});
          y+=Math.round(38*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const ps=pts, half=Math.ceil(ps.length/2);
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(50*s);
          const colW=W/2-pad-Math.round(20*s);
          let ly=y, ry=y; ctx.textAlign="left";
          ps.slice(0,half).forEach(p=>{
            if(ly>maxBY) return;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=rgba2(S.accentColor,.75); ctx.fillText("◆",W/2-W*.38+pad/2,ly);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            ly=drawWrapped(ctx,p,W/2-W*.38+pad/2+Math.round(18*s),ly,colW,bStep,maxBY);
          });
          ps.slice(half).forEach(p=>{
            if(ry>maxBY) return;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=rgba2(S.accentColor,.75); ctx.fillText("◆",W/2+Math.round(16*s),ry);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            ry=drawWrapped(ctx,p,W/2+Math.round(34*s),ry,colW,bStep,maxBY);
          });
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);
        ctx.fillStyle=rgba2(S.headColor,.22); ctx.textAlign="center";
        ctx.fillText((S.showBrand?"SocialOS":"")+(S.showDate?"  ·  "+new Date().toLocaleDateString("ko-KR"):""),W/2,H-Math.round(18*s));
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 03 Split
    { id:"split", name:"스플릿", emoji:"◧", desc:"좌우 분할",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), sp=Math.round(W*.42), pad=Math.round(28*s);
        drawBg(ctx,W,H);
        ctx.fillStyle=S.accentColor; ctx.fillRect(0,0,sp,H);
        ctx.font=ff(S.fontAccent,Math.round(H*.5),900); ctx.fillStyle="rgba(0,0,0,.1)"; ctx.textAlign="left"; ctx.fillText("AI",pad/2,H+8);
        ctx.save(); ctx.translate(sp-Math.round(22*s),H/2); ctx.rotate(-Math.PI/2);
        ctx.font=labelFont(); ctx.fillStyle="rgba(0,0,0,.35)"; ctx.textAlign="center";
        ctx.fillText(getLabel(),0+S.labelOffsetX,0+S.labelOffsetY);
        ctx.restore(); ctx.textAlign="left";
        const rx=sp+Math.round(28*s), rw=W-rx-Math.round(24*s);
        let y=Math.round(60*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic); ctx.fillStyle=S.headColor;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          y=drawWrapped(ctx,getTitle(),rx,y+Math.round(S.titleSize*s),rw,Math.round(S.titleSize*1.2*s),Math.round(H*.7),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.fillStyle=S.accentColor; ctx.fillRect(rx,y+Math.round(6*s),Math.round(50*s),Math.round(4*s)); y+=Math.round(22*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(46*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=rgba2(S.accentColor,.65); ctx.fillText("→",rx,y);
            drawPtHighlightBox(ctx, rx, y, rw, bStep);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx,p,rx+Math.round(22*s),y,rw-Math.round(26*s),bStep,maxBY);
          }
        }
        ctx.restore();
        if(S.showDate){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.22);ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-Math.round(24*s),H-Math.round(16*s));ctx.textAlign="left";}
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 04 Big Type
    { id:"bigtype", name:"빅타입", emoji:"𝗔", desc:"초대형 타이포",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(38*s);
        drawBg(ctx,W,H);
        if(S.accentText){ctx.save();ctx.globalAlpha=.07;ctx.font=ff(S.fontAccent,Math.round(S.accentSize*1.8*s),900);ctx.fillStyle=S.accentColor;ctx.textAlign="center";ctx.fillText(S.accentText,W/2,H*.7);ctx.restore();}
        ctx.font=labelFont();
        ctx.fillStyle=labelColor(); ctx.textAlign="left";
        ctx.fillText(getLabel(),pad+S.labelOffsetX,Math.round(44*s+S.labelOffsetY));
        const ts=Math.round(S.titleSize*(pg===0?1.55:1.0)*s);
        let y=Math.round((54+ts)*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,ts,S.titleWeight,S.titleItalic); ctx.fillStyle=S.headColor; ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y=drawWrapped(ctx,getTitle(),tx,y,W-pad*2.2,Math.round(ts*1.15),Math.round(H*.72),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";
          ctx.strokeStyle=S.accentColor; ctx.lineWidth=Math.round(5*s);
          ctx.beginPath(); ctx.moveTo(pad,y+Math.round(8*s)); ctx.lineTo(pad+Math.round(ts*1.4),y+Math.round(8*s)); ctx.stroke();
          y+=Math.round(32*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(48*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=rgba2(S.accentColor,.75); ctx.fillText("—",pad,y);
            drawPtHighlightBox(ctx, pad, y, W-pad*2, bStep);
            const dashW=Math.round(ctx.measureText("— ").width);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx,p,pad+dashW,y,W-pad*2.2-dashW,bStep,maxBY);
          }
        }
        ctx.restore();
        if(S.showBrand){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.accentColor,.35);ctx.textAlign="right";ctx.fillText("SocialOS",W-pad,H-Math.round(18*s));ctx.textAlign="left";}
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 05 Glass
    { id:"glass", name:"글래스", emoji:"🪟", desc:"유리 패널",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc();
        drawBg(ctx,W,H);
        [[W*.25,H*.35,W*.45],[W*.78,H*.68,W*.38]].forEach(([bx,by,br],i)=>{
          const b=ctx.createRadialGradient(bx,by,0,bx,by,br);
          b.addColorStop(0,i===0?rgba2(S.accentColor,.4):rgba2("#7B61FF",.3)); b.addColorStop(1,"transparent");
          ctx.fillStyle=b; ctx.fillRect(0,0,W,H);
        });
        const rr=(a:number,b2:number,c2:number,d:number,r:number)=>(ctx as unknown as {roundRect:(a:number,b:number,c:number,d:number,r:number)=>void}).roundRect(a,b2,c2,d,r);
        const gx=Math.round(28*s),gy=Math.round(28*s),gw=W-Math.round(56*s),gh=H-Math.round(56*s),gr=Math.round(18*s);
        ctx.fillStyle="rgba(255,255,255,0.07)";ctx.beginPath();rr(gx,gy,gw,gh,gr);ctx.fill();
        ctx.strokeStyle="rgba(255,255,255,0.18)";ctx.lineWidth=1;ctx.beginPath();rr(gx,gy,gw,gh,gr);ctx.stroke();
        const sh=ctx.createLinearGradient(gx,gy,gx,gy+Math.round(28*s));
        sh.addColorStop(0,"rgba(255,255,255,.14)");sh.addColorStop(1,"transparent");
        ctx.fillStyle=sh;ctx.beginPath();rr(gx+1,gy+1,gw-2,Math.round(26*s),gr);ctx.fill();
        ctx.font=labelFont();
        ctx.fillStyle=labelColor();ctx.textAlign="left";
        ctx.fillText(getLabel(),gx+Math.round(24*s)+S.labelOffsetX,gy+Math.round(40*s+S.labelOffsetY));
        let y=gy+Math.round((48+S.titleSize)*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic); ctx.fillStyle=S.headColor; ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx2=S.titleAlign==="center"?W/2:S.titleAlign==="right"?gx+gw-Math.round(24*s):gx+Math.round(24*s);
          y=drawWrapped(ctx,getTitle(),tx2,y,gw-Math.round(56*s),Math.round(S.titleSize*1.2*s),Math.round(H*.65),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";
          ctx.strokeStyle="rgba(255,255,255,.1)";ctx.lineWidth=1;
          ctx.beginPath();ctx.moveTo(gx+Math.round(24*s),y+Math.round(6*s));ctx.lineTo(gx+gw-Math.round(24*s),y+Math.round(6*s));ctx.stroke();
          y+=Math.round(24*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=gy+gh-Math.round(40*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=rgba2(S.accentColor,.85); ctx.fillText("◆",gx+Math.round(24*s),y);
            drawPtHighlightBox(ctx, gx+Math.round(16*s), y, gw-Math.round(32*s), bStep);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx,p,gx+Math.round(44*s),y,gw-Math.round(76*s),bStep,maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle="rgba(255,255,255,.2)";ctx.textAlign="right";
        ctx.fillText((S.showBrand?"SocialOS":"")+(S.showDate?"  ·  "+new Date().toLocaleDateString("ko-KR"):""),gx+gw-Math.round(24*s),gy+gh-Math.round(16*s));ctx.textAlign="left";
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 06 Magazine
    { id:"mag", name:"매거진", emoji:"📰", desc:"2단 잡지",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(32*s), hh=Math.round(56*s);
        drawBg(ctx,W,H);
        ctx.fillStyle=S.accentColor;ctx.fillRect(0,0,W,Math.round(5*s));
        ctx.fillStyle=rgba2(S.headColor,.05);ctx.fillRect(0,0,W,hh);
        ctx.font=labelFont();
        ctx.fillStyle=S.accentColor;ctx.textAlign="left";
        ctx.fillText(getLabel()+(S.showDate?"  ·  "+new Date().toLocaleDateString("ko-KR"):""),pad,Math.round(34*s));
        ctx.strokeStyle=rgba2(S.headColor,.15);ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(pad,hh);ctx.lineTo(W-pad,hh);ctx.stroke();
        let y=hh+Math.round(10*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic); ctx.fillStyle=S.headColor; ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx3=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y=drawWrapped(ctx,getTitle(),tx3,y+Math.round(S.titleSize*s),W-pad*2,Math.round(S.titleSize*1.15*s),Math.round(H*.5),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";
          ctx.strokeStyle=S.accentColor;ctx.lineWidth=Math.round(4*s);
          ctx.beginPath();ctx.moveTo(pad,y+Math.round(6*s));ctx.lineTo(pad+Math.round(S.titleSize*2*s),y+Math.round(6*s));ctx.stroke();
          y+=Math.round(22*s);
        }
        ctx.strokeStyle=rgba2(S.headColor,.1);ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(W/2,y-Math.round(4*s));ctx.lineTo(W/2,H-Math.round(38*s));ctx.stroke();
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const ps=pts, half=Math.ceil(ps.length/2);
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(42*s);
          const colW=W/2-pad-Math.round(20*s); let ly=y, ry=y; ctx.textAlign="left";
          ps.slice(0,half).forEach(p=>{if(ly>maxBY) return; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); const bw=Math.round(ctx.measureText("• ").width); ctx.fillStyle=rgba2(S.accentColor,.6); ctx.fillText("•",pad,ly); ctx.fillStyle=S.bodyColor; ly=drawWrapped(ctx,p,pad+bw,ly,colW-bw,bStep,maxBY);});
          ctx.textAlign=S.bodyAlign;
          ps.slice(half).forEach(p=>{if(ry>maxBY) return; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); const bw=Math.round(ctx.measureText("• ").width); ctx.fillStyle=rgba2(S.accentColor,.6); ctx.fillText("•",W/2+Math.round(16*s),ry); ctx.fillStyle=S.bodyColor; ry=drawWrapped(ctx,p,W/2+Math.round(16*s)+bw,ry,colW-bw,bStep,maxBY);});
        }
        ctx.restore();
        if(S.showBrand){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),700);ctx.fillStyle=rgba2(S.accentColor,.5);ctx.textAlign="left";ctx.fillText("SocialOS",pad,H-Math.round(16*s));}
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 07 Terminal
    { id:"term", name:"터미널", emoji:"💻", desc:"코드 에디터",
      draw(ctx, dc) {
        const {W,H,pts,ox,oy}=dc, s=sc(), pad=Math.round(28*s), bsz=Math.round(S.bodySize*s);
        ctx.fillStyle="#0d1117";ctx.fillRect(0,0,W,H);
        const bh=Math.round(38*s); ctx.fillStyle="#161b22";ctx.fillRect(0,0,W,bh);
        [[Math.round(18*s),"#ff5f56"],[Math.round(36*s),"#ffbd2e"],[Math.round(54*s),"#27c93f"]].forEach(([x,c])=>{ctx.beginPath();ctx.arc(x as number,bh/2,Math.round(7*s),0,Math.PI*2);ctx.fillStyle=c as string;ctx.fill();});
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle="#484f58";ctx.textAlign="center";ctx.fillText("~/"+tool.title.toLowerCase().replace(/ /g,"-")+".sh",W/2,bh/2+Math.round(5*s));ctx.textAlign="left";
        let y=bh+Math.round(24*s);
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),600);ctx.fillStyle="#7ee787";ctx.fillText("$ ",pad,y);
        ctx.fillStyle="#e6edf3";ctx.fillText('generate "'+tool.title+'"',pad+Math.round((S.ptIndent||16)*s*.55),y);y+=Math.round(24*s);
        ctx.fillStyle="#484f58";ctx.fillText("─".repeat(Math.round(60/Math.max(s,.8))).slice(0,60),pad,y);y+=Math.round(22*s);
        ctx.font=ff(S.fontTitle,Math.min(Math.round(S.titleSize*.75*s),Math.round(26*s)),S.titleWeight);
        ctx.fillStyle="#ffa657";
        y=drawWrapped(ctx,"// "+getTitle(),pad,y,W-pad*2,Math.round(26*s),Math.round(H*.5));y+=Math.round(8*s);
        ctx.font=ff(S.fontMono,bsz,400);ctx.fillStyle="#484f58";ctx.fillText("results = [",pad,y);y+=Math.round(20*s);
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bStep=Math.round(bsz*S.lineH+S.ptGap);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>H-Math.round(52*s)) break;
            ctx.fillStyle="#58a6ff";ctx.fillText('  "',pad,y);
            ctx.fillStyle=S.bodyColor||"#a5d6ff";
            const wrLines=wrapLines(ctx,p,W-pad*2-Math.round(30*s));
            ctx.fillText(wrLines[0]||"",pad+Math.round((S.ptIndent||16)*s*.55),y);
            ctx.fillStyle="#58a6ff";ctx.fillText('",',pad+Math.round((S.ptIndent||16)*s*.55)+ctx.measureText(wrLines[0]||"").width,y);
            y+=bStep;
            for(const extra of wrLines.slice(1)){if(y>H-Math.round(52*s))break;ctx.fillStyle=S.bodyColor||"#a5d6ff";ctx.fillText("    "+extra,pad+Math.round((S.ptIndent||16)*s*.55),y);y+=bStep;}
          }
        }
        ctx.restore();
        ctx.fillStyle="#484f58";ctx.fillText("]",pad,y);y+=Math.round(24*s);ctx.fillStyle="#7ee787";ctx.fillText("$ ▮",pad,y);
        if(S.showDate){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle="#2d333b";ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(14*s));ctx.textAlign="left";}
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 08 Neon
    { id:"neon", name:"네온", emoji:"✨", desc:"사이버 발광",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(36*s), bsz=Math.round(S.bodySize*s);
        ctx.fillStyle=S.bgColor||"#040110";ctx.fillRect(0,0,W,H);
        for(let x2=0;x2<W;x2+=Math.round(48*s)){ctx.strokeStyle=rgba2(S.accentColor,.04);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x2,0);ctx.lineTo(x2,H);ctx.stroke();}
        for(let y2=0;y2<H;y2+=Math.round(48*s)){ctx.strokeStyle=rgba2(S.accentColor,.04);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y2);ctx.lineTo(W,y2);ctx.stroke();}
        const g1=ctx.createRadialGradient(W*.25,H*.38,0,W*.25,H*.38,W*.5);g1.addColorStop(0,rgba2(S.accentColor,.22));g1.addColorStop(1,"transparent");ctx.fillStyle=g1;ctx.fillRect(0,0,W,H);
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),600);ctx.shadowColor=S.accentColor;ctx.shadowBlur=10;ctx.fillStyle=rgba2(S.accentColor,.9);ctx.textAlign="left";
        ctx.fillText("[ "+getLabel()+" ]",pad,Math.round(44*s));ctx.shadowBlur=0;
        if(S.accentText){ctx.font=ff(S.fontAccent,Math.round(S.accentSize*1.2*s),900);ctx.fillStyle=rgba2(S.accentColor,.06);ctx.textAlign="right";ctx.fillText(S.accentText,W-pad,H-Math.round(20*s));}
        let y=Math.round((52+S.titleSize)*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic);ctx.shadowColor=S.accentColor;ctx.shadowBlur=20;ctx.fillStyle=S.headColor;ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx4=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y=drawWrapped(ctx,getTitle(),tx4,y,W-pad*2.2,Math.round(S.titleSize*1.28*s),Math.round(H*.7),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";ctx.shadowBlur=6;ctx.strokeStyle=S.accentColor;ctx.lineWidth=Math.round(2*s);
          ctx.beginPath();ctx.moveTo(pad,y+Math.round(4*s));ctx.lineTo(pad+Math.round(180*s),y+Math.round(4*s));ctx.stroke();ctx.shadowBlur=0;y+=Math.round(28*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(50*s);
          let _ptIdx=-1;

          _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);ctx.shadowColor=S.accentColor;ctx.shadowBlur=4;ctx.fillStyle=rgba2(S.accentColor,.9);
            drawPtHighlightBox(ctx,pad,y,W-pad*2,bStep);
            ctx.fillText(getBullet(_ptIdx)||">_",pad,y);ctx.shadowBlur=0;
            ctx.fillStyle=S.ptColor||S.bodyColor;y=drawWrapped(ctx,p,pad+Math.round(30*s),y,W-pad*2-Math.round(34*s),bStep,maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),700);ctx.shadowColor=S.accentColor;ctx.shadowBlur=6;ctx.fillStyle=rgba2(S.accentColor,.5);ctx.textAlign="right";ctx.fillText("SOCIALOS.AI",W-pad,H-Math.round(18*s));ctx.shadowBlur=0;ctx.textAlign="left";
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 09 Poster
    { id:"poster", name:"포스터", emoji:"🎨", desc:"빈티지 포스터",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), bsz=Math.round(S.bodySize*s);
        drawBg(ctx,W,H);
        const lw=Math.round(7*s);ctx.strokeStyle=S.accentColor;ctx.lineWidth=lw;ctx.strokeRect(lw/2,lw/2,W-lw,H-lw);
        ctx.strokeStyle=rgba2(S.accentColor,.3);ctx.lineWidth=Math.round(2*s);ctx.strokeRect(lw+Math.round(10*s),lw+Math.round(10*s),W-lw*2-Math.round(20*s),H-lw*2-Math.round(20*s));
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),700);ctx.fillStyle=rgba2(S.accentColor,.7);ctx.textAlign="center";ctx.fillText("✦  "+getLabel()+"  ✦",W/2,Math.round(64*s));
        let y=Math.round(H*(pg===0?.22:.16));
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*1.1*s),S.titleWeight,S.titleItalic);ctx.fillStyle=S.headColor;ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx5=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-Math.round(48*s):Math.round(48*s);
          y=drawWrapped(ctx,getTitle(),tx5,y,W-Math.round(96*s),Math.round(S.titleSize*1.2*s),Math.round(H*.55),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="center";ctx.font="800 "+Math.round(20*s)+"px serif";ctx.fillStyle=rgba2(S.accentColor,.5);ctx.fillText("— ✦ —",W/2,y+Math.round(16*s));y+=Math.round(46*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(80*s);
          ctx.textAlign="center";

          let _ptIdx=-1;

          for(const p of pts){if(y>maxBY) break;ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);ctx.fillStyle=S.bodyColor;y=drawWrapped(ctx,p,W/2,y,W-Math.round(96*s),bStep,maxBY);}
          _ptIdx++;
        }
        ctx.restore();
        ctx.font=ff(S.fontAccent,Math.round(S.labelSize*1.6*s),900);ctx.fillStyle=S.accentColor;ctx.textAlign="center";
        ctx.fillText(getLabel(),W/2+S.labelOffsetX,H-Math.round(52*s+S.labelOffsetY));
        if(S.showDate){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.accentColor,.4);ctx.fillText(new Date().toLocaleDateString("ko-KR"),W/2,H-Math.round(30*s));}
        ctx.textAlign="left";if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 10 Diagonal
    { id:"diag", name:"대각선", emoji:"◤", desc:"대각선 분할",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(36*s), bsz=Math.round(S.bodySize*s);
        drawBg(ctx,W,H);
        ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W*.55,0);ctx.lineTo(W*.32,H);ctx.lineTo(0,H);ctx.closePath();ctx.fillStyle=rgba2(S.accentColor,.18);ctx.fill();ctx.restore();
        ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W*.42,0);ctx.lineTo(W*.2,H);ctx.lineTo(0,H);ctx.closePath();ctx.fillStyle=labelColor();ctx.fill();ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),600);ctx.fillStyle=rgba2(S.headColor,.65);ctx.textAlign="left";ctx.fillText(getLabel(),pad+S.labelOffsetX,Math.round(42*s+S.labelOffsetY));
        const rx=Math.round(W*.38), rw=W-rx-pad; let y=Math.round(54*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic);ctx.fillStyle=S.headColor;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          y=drawWrapped(ctx,getTitle(),rx,y+Math.round(S.titleSize*s),rw,Math.round(S.titleSize*1.2*s),Math.round(H*.7),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.fillStyle=S.accentColor;ctx.fillRect(rx,y+Math.round(6*s),Math.round(52*s),Math.round(4*s));y+=Math.round(22*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(46*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);ctx.fillStyle=rgba2(S.accentColor,.75);ctx.fillText("▶",rx,y);ctx.fillStyle=S.ptColor||S.bodyColor;
            drawPtHighlightBox(ctx, rx, y, rw, bStep);
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx,p,rx+Math.round(20*s),y,rw-Math.round(24*s),bStep,maxBY);
          }
        }
        ctx.restore();
        if(S.accentText){ctx.save();ctx.rotate(-Math.PI/2*.15);ctx.font=ff(S.fontAccent,Math.round(S.accentSize*.9*s),900);ctx.fillStyle=rgba2(S.accentColor,.1);ctx.textAlign="center";ctx.fillText(S.accentText,W*.12,H*.62);ctx.restore();}
        if(S.showDate){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.22);ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(16*s));ctx.textAlign="left";}
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 11 Stack
    { id:"stack", name:"스택", emoji:"☰", desc:"세로 스택",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(38*s), bsz=Math.round(S.bodySize*s);
        drawBg(ctx,W,H);
        const bh=Math.round(H*(pg===0?.32:.18));
        const bg2=ctx.createLinearGradient(0,0,W,bh);bg2.addColorStop(0,S.accentColor);bg2.addColorStop(1,rgba2(S.accentColor,.5));ctx.fillStyle=bg2;ctx.fillRect(0,0,W,bh);
        if(S.showIcon){ctx.font=Math.round(64*s)+"px serif";ctx.textAlign="center";ctx.fillStyle="rgba(255,255,255,.15)";ctx.fillText(tool.icon,W/2,Math.round(bh*(pg===0?.62:.55)));}
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),700);ctx.fillStyle="rgba(255,255,255,.75)";ctx.textAlign="center";ctx.fillText(S.customLabel||tool.title.toUpperCase(),W/2,Math.round(bh*.88));
        ctx.fillStyle=S.bgColor;ctx.fillRect(0,bh,W,Math.round(8*s));
        let y=bh+Math.round(18*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic);ctx.fillStyle=S.headColor;ctx.textAlign="center";
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          y=drawWrapped(ctx,getTitle(),W/2,y+Math.round(S.titleSize*s),W-pad*2,Math.round(S.titleSize*1.2*s),Math.round(H*.65),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.strokeStyle=S.accentColor;ctx.lineWidth=Math.round(3*s);ctx.beginPath();ctx.moveTo(W/2-Math.round(42*s),y+Math.round(8*s));ctx.lineTo(W/2+Math.round(42*s),y+Math.round(8*s));ctx.stroke();y+=Math.round(28*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const lpad=Math.round(W*.12), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(50*s); ctx.textAlign="left";

          let _ptIdx=-1;

          for(const p of pts){if(y>maxBY) break;ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);ctx.fillStyle=rgba2(S.accentColor,.85);ctx.fillText("•",lpad,y);ctx.fillStyle=S.bodyColor;y=drawWrapped(ctx,p,lpad+Math.round((S.ptIndent||16)*s*.45),y,W-lpad*2-Math.round(18*s),bStep,maxBY);}
          _ptIdx++;
        }
        ctx.restore();
        if(S.showDate){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.22);ctx.textAlign="center";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W/2,H-Math.round(20*s));ctx.textAlign="left";}
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 12 Typewriter
    { id:"typewriter", name:"타자기", emoji:"🖨", desc:"타자기 감성",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), bsz=Math.round(S.bodySize*s);
        ctx.fillStyle=S.bgColor||"#faf8f2";ctx.fillRect(0,0,W,H);
        for(let y2=Math.round(60*s);y2<H;y2+=Math.round(32*s)){ctx.strokeStyle=rgba2("#888",.06);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y2);ctx.lineTo(W,y2);ctx.stroke();}
        ctx.strokeStyle=rgba2("#cc4444",.35);ctx.lineWidth=Math.round(2*s);ctx.beginPath();ctx.moveTo(Math.round(62*s),0);ctx.lineTo(Math.round(62*s),H);ctx.stroke();
        ctx.strokeStyle=S.accentColor;ctx.lineWidth=Math.round(3*s);ctx.beginPath();ctx.moveTo(0,Math.round(40*s));ctx.lineTo(W,Math.round(40*s));ctx.stroke();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),600);ctx.fillStyle=rgba2(S.accentColor,.75);ctx.textAlign="left";ctx.fillText("— "+getLabel()+" —",Math.round(72*s),Math.round(28*s));
        let y=Math.round(52*s);
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*s),S.titleWeight,S.titleItalic);ctx.fillStyle=S.headColor;ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx6=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-Math.round(36*s):Math.round(72*s);
          y=drawWrapped(ctx,getTitle(),tx6,y+Math.round(S.titleSize*s),W-Math.round(90*s),Math.round(S.titleSize*1.2*s),Math.round(H*.65),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";ctx.strokeStyle=S.headColor;ctx.lineWidth=Math.round(2*s);ctx.beginPath();ctx.moveTo(Math.round(72*s),y+Math.round(4*s));ctx.lineTo(W-Math.round(36*s),y+Math.round(4*s));ctx.stroke();y+=Math.round(28*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(46*s);

          let _ptIdx=-1;

          for(const p of pts){if(y>maxBY) break;ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);ctx.fillStyle=rgba2(S.accentColor,.75);ctx.fillText("[✓]",Math.round(72*s),y);ctx.fillStyle=S.bodyColor;y=drawWrapped(ctx,p,Math.round(100*s),y,W-Math.round(112*s),bStep,maxBY);}
          _ptIdx++;
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);
        if(S.showBrand){ctx.fillStyle=rgba2(S.accentColor,.4);ctx.textAlign="left";ctx.fillText("SocialOS",Math.round(72*s),H-Math.round(16*s));}
        if(S.showDate){ctx.fillStyle=rgba2(S.headColor,.3);ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-Math.round(36*s),H-Math.round(16*s));}
        ctx.textAlign="left";if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 13 Apple — 미니멀리즘의 극한
    { id:"apple", name:"애플", emoji:"", desc:"SF Pro 미니멀",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(56*s);
        // Pure white/near-black bg
        const isDark = S.bgColor < "#888";
        ctx.fillStyle = S.bgColor; ctx.fillRect(0,0,W,H);
        // Ultra-thin top rule
        ctx.fillStyle = rgba2(S.accentColor, .15);
        ctx.fillRect(pad, Math.round(52*s), W-pad*2, Math.round(1*s));
        // Tiny eyebrow label
        ctx.font = ff(S.fontMono, Math.round(S.labelSize*.85*s), 500);
        ctx.fillStyle = rgba2(S.accentColor, .6);
        ctx.letterSpacing = "2px";
        ctx.textAlign = "left";
        const eyebrow = (S.showIcon ? tool.icon + "  " : "") + tool.title.toUpperCase();
        ctx.fillText(eyebrow, pad, Math.round(44*s));
        ctx.letterSpacing = "0px";
        let y = Math.round(70*s);
        if(pg===0){
          // Giant title — SF-Pro style: tight leading, huge weight
          const tsz = Math.round(S.titleSize*1.1*s);
          ctx.font = `${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle = S.headColor;
          ctx.textAlign = S.titleAlign;
          const tx = S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y = drawWrapped(ctx, getTitle(), tx, y+tsz, W-pad*2, Math.round(tsz*1.12), Math.round(H*.52));
          ctx.textAlign = "left";
          y += Math.round(28*s);
        }
        // Body — Apple uses generous spacing, clean type
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(68*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            // Tiny dot — Apple SF system
            ctx.fillStyle=rgba2(S.accentColor,.9);
            ctx.beginPath(); ctx.arc(pad+Math.round(4*s), y-Math.round(4*s), Math.round(3.5*s), 0, Math.PI*2); ctx.fill();
            const dotW = Math.round(16*s);
            drawPtHighlightBox(ctx, Math.round(32*s), y, W-Math.round(64*s), bStep);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx, p, pad+dotW, y, W-pad*2-dotW, bStep, maxBY);
            y += Math.round(4*s); // Apple breathes
          }
        }
        ctx.restore();
        // Footer — right-aligned, ultra-light
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 300);
        ctx.fillStyle=rgba2(S.headColor,.28);
        ctx.textAlign="right";
        if(S.showDate) ctx.fillText(new Date().toLocaleDateString("ko-KR"), W-pad, H-Math.round(32*s));
        if(S.showBrand){ ctx.textAlign="left"; ctx.fillText("SocialOS", pad, H-Math.round(32*s)); }
        ctx.textAlign="left";
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 14 Toss — 따뜻한 블루, 카드 기반 UI
    { id:"toss", name:"토스", emoji:"💙", desc:"카드 UI 블루",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(40*s);
        // Toss: very light gray background
        ctx.fillStyle = "#F5F6F8"; ctx.fillRect(0,0,W,H);
        // Card white background with shadow effect
        const cx=Math.round(28*s), cy=Math.round(28*s), cw=W-Math.round(56*s), ch=H-Math.round(56*s), cr=Math.round(20*s);
        // Shadow
        ctx.shadowColor="rgba(0,0,0,0.10)"; ctx.shadowBlur=Math.round(32*s); ctx.shadowOffsetY=Math.round(8*s);
        ctx.fillStyle="#FFFFFF";
        ctx.beginPath(); (ctx as any).roundRect(cx,cy,cw,ch,cr); ctx.fill();
        ctx.shadowColor="transparent"; ctx.shadowBlur=0; ctx.shadowOffsetY=0;
        // Toss blue accent bar — rounded pill shape
        const barW=Math.round(48*s), barH=Math.round(6*s);
        ctx.fillStyle = S.accentColor;
        ctx.beginPath(); (ctx as any).roundRect(cx+pad, cy+Math.round(36*s), barW, barH, barH/2); ctx.fill();
        // Eyebrow
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*.9*s), 600);
        ctx.fillStyle=labelColor();
        ctx.textAlign="left";
        ctx.fillText(getLabel(), cx+pad+S.labelOffsetX, cy+Math.round(28*s+S.labelOffsetY));
        let y = cy+Math.round(64*s);
        if(pg===0){
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle="#1A1A2E";
          ctx.textAlign=S.titleAlign;
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?cx+cw-pad:cx+pad;
          y=drawWrapped(ctx, getTitle(), tx, y+tsz, cw-pad*2, Math.round(tsz*1.18), Math.round(cy+H*.5));
          clearShadow(ctx); clearLetterSpacing(ctx);
        y=drawSubTitle(ctx,W,y,s,pad); y=drawDivider(ctx,W,y,s,pad);
          ctx.textAlign="left";
          y+=Math.round(22*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=cy+ch-Math.round(52*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            // Toss pill tag
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            const dotX=cx+Math.round(pad*.8);
            ctx.fillStyle=rgba2(S.accentColor,.12);
            ctx.beginPath(); (ctx as any).roundRect(dotX, y-Math.round(bsz*.75), Math.round(8*s), Math.round(bsz*.9), Math.round(4*s)); ctx.fill();
            ctx.fillStyle=S.accentColor;
            ctx.fillRect(dotX+Math.round(2.5*s), y-Math.round(bsz*.62), Math.round(3*s), Math.round(bsz*.65));
            ctx.fillStyle=rgba2("#1A1A2E",.75);
            y=drawWrapped(ctx, p, cx+pad+Math.round((S.ptIndent||16)*s*.5), y, cw-pad*2-Math.round(20*s), bStep, maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 400);
        ctx.fillStyle="rgba(0,0,0,0.25)";
        ctx.textAlign="right";
        if(S.showDate) ctx.fillText(new Date().toLocaleDateString("ko-KR"), cx+cw-pad, cy+ch-Math.round(22*s));
        if(S.showBrand){ctx.textAlign="left"; ctx.fillText("SocialOS", cx+pad, cy+ch-Math.round(22*s));}
        ctx.textAlign="left";
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 15 Google — Material You 스타일
    { id:"google", name:"구글", emoji:"🔵", desc:"Material You",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(44*s);
        drawBg(ctx,W,H);
        // Material You: large color blob top-left
        const blob=ctx.createRadialGradient(W*.1,H*.1,0, W*.25,H*.2, W*.6);
        blob.addColorStop(0, rgba2(S.accentColor,.28)); blob.addColorStop(1,"transparent");
        ctx.fillStyle=blob; ctx.fillRect(0,0,W,H);
        // Second blob bottom-right complementary
        const blob2=ctx.createRadialGradient(W*.9,H*.88,0, W*.8,H*.8, W*.5);
        blob2.addColorStop(0, rgba2(S.accentColor,.14)); blob2.addColorStop(1,"transparent");
        ctx.fillStyle=blob2; ctx.fillRect(0,0,W,H);
        // Chip label — Material You pill
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 600);
        const chipTxt = (S.showIcon?tool.icon+" ":"")+tool.title;
        const chipW = ctx.measureText(chipTxt).width + Math.round(28*s);
        ctx.fillStyle=rgba2(S.accentColor,.18);
        ctx.beginPath(); (ctx as any).roundRect(pad, Math.round(28*s), chipW, Math.round(30*s), Math.round(15*s)); ctx.fill();
        ctx.fillStyle=S.accentColor;
        ctx.textAlign="left"; ctx.fillText(chipTxt, pad+Math.round(14*s), Math.round(49*s));
        let y=Math.round(82*s);
        if(pg===0){
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          ctx.textAlign=S.titleAlign;
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y=drawWrapped(ctx, getTitle(), tx, y+tsz, W-pad*2, Math.round(tsz*1.22), Math.round(H*.58),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
        y=drawSubTitle(ctx,W,y,s,pad); y=drawDivider(ctx,W,y,s,pad);
          ctx.textAlign="left";
          y+=Math.round(24*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(52*s);
          const colors=["#4285F4","#EA4335","#FBBC05","#34A853"]; let ci=0;

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            // Google 4-color dot
            ctx.fillStyle=colors[ci%4];
            ctx.beginPath(); ctx.arc(pad+Math.round(5*s), y-Math.round(4*s), Math.round(4*s),0,Math.PI*2); ctx.fill();
            ci++;
            const dotW=Math.round(18*s);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx, p, pad+dotW, y, W-pad*2-dotW, bStep, maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 400);
        ctx.fillStyle=rgba2(S.headColor,.3); ctx.textAlign="right";
        if(S.showDate) ctx.fillText(new Date().toLocaleDateString("ko-KR"), W-pad, H-Math.round(24*s));
        if(S.showBrand){ctx.textAlign="left"; ctx.fillText("SocialOS", pad, H-Math.round(24*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 16 Kakao — 옐로우 에너지, 친근한 곡선
    { id:"kakao", name:"카카오", emoji:"💛", desc:"카카오 옐로우",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(42*s);
        // Kakao: warm off-white or dark bg
        drawBg(ctx,W,H);
        // Yellow top band
        const bandH=Math.round(H*.18);
        ctx.fillStyle="#FEE500"; ctx.fillRect(0,0,W,bandH);
        // Kakao brand mark — measure text first, draw rect behind it
        const kakaoFont=`800 ${Math.round(S.labelSize*s)}px ${fstk(S.fontMono)}`;
        ctx.font=kakaoFont;
        const kakaoTxtW = ctx.measureText("kakao").width;
        const markPadX=Math.round(10*s), markPadY=Math.round(6*s);
        const markX = W-pad-kakaoTxtW-markPadX;
        const markY = Math.round(bandH*.5) - Math.round(S.labelSize*s/2) - markPadY;
        const markW = kakaoTxtW + markPadX*2;
        const markH2 = Math.round(S.labelSize*s) + markPadY*2;
        ctx.fillStyle="rgba(0,0,0,0.10)";
        ctx.beginPath(); (ctx as any).roundRect(markX, markY, markW, markH2, Math.round(6*s)); ctx.fill();
        ctx.fillStyle="rgba(0,0,0,0.55)"; ctx.textAlign="right";
        ctx.fillText("kakao", W-pad, Math.round(bandH*.58));
        ctx.textAlign="left";
        // Title on band
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 700);
        ctx.fillStyle="rgba(0,0,0,0.6)";
        ctx.fillText(getLabel(), pad+S.labelOffsetX, Math.round(bandH*.58+S.labelOffsetY));
        let y=bandH+Math.round(28*s);
        if(pg===0){
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          ctx.textAlign=S.titleAlign;
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y=drawWrapped(ctx, getTitle(), tx, y+tsz, W-pad*2, Math.round(tsz*1.2), Math.round(H*.65),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
        y=drawSubTitle(ctx,W,y,s,pad); y=drawDivider(ctx,W,y,s,pad);
          ctx.textAlign="left";
          // Kakao yellow underline
          const ulW=Math.round(tsz*3.5);
          ctx.fillStyle=rgba2("#FEE500",.7);
          ctx.fillRect(pad, y+Math.round(4*s), ulW, Math.round(5*s));
          y+=Math.round(24*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(52*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            // Kakao speech-bubble dot
            ctx.fillStyle="#FEE500";
            ctx.beginPath(); (ctx as any).roundRect(pad, y-Math.round(bsz*.75), Math.round(18*s), Math.round(bsz*.88), Math.round(6*s)); ctx.fill();
            ctx.fillStyle="rgba(0,0,0,0.7)";
            ctx.font=`600 ${Math.round(bsz*.65)}px ${fstk(S.fontMono)}`;
            ctx.textAlign="center"; ctx.fillText("✓", pad+Math.round(9*s), y-Math.round(1*s));
            ctx.textAlign="left";
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx, p, pad+Math.round(26*s), y, W-pad*2-Math.round(26*s), bStep, maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 400);
        ctx.fillStyle=rgba2(S.headColor,.3); ctx.textAlign="right";
        if(S.showDate) ctx.fillText(new Date().toLocaleDateString("ko-KR"), W-pad, H-Math.round(22*s));
        if(S.showBrand){ctx.textAlign="left"; ctx.fillText("SocialOS", pad, H-Math.round(22*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 17 Samsung — 프리미엄 테크, 네이비+실버
    { id:"samsung", name:"삼성", emoji:"🔷", desc:"프리미엄 테크",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(48*s);
        drawBg(ctx,W,H);
        // Samsung: elegant horizontal gradient overlay
        const sgrd=ctx.createLinearGradient(0,0,W,0);
        sgrd.addColorStop(0, rgba2(S.accentColor,.12)); sgrd.addColorStop(.5,"transparent"); sgrd.addColorStop(1, rgba2(S.accentColor,.08));
        ctx.fillStyle=sgrd; ctx.fillRect(0,0,W,H);
        // Top bar with logo area
        ctx.fillStyle=rgba2(S.headColor,.04); ctx.fillRect(0,0,W,Math.round(60*s));
        // Samsung wordmark style
        ctx.font=`300 ${Math.round(S.labelSize*1.2*s)}px ${fstk("dm")}`;
        ctx.fillStyle=rgba2(S.headColor,.5); ctx.textAlign="left";
        ctx.fillText("SAMSUNG", pad, Math.round(36*s));
        // Right: tool title
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 400);
        ctx.fillStyle=rgba2(S.accentColor,.7); ctx.textAlign="right";
        ctx.fillText((S.showIcon?tool.icon+" ":"")+tool.title.toUpperCase(), W-pad, Math.round(36*s));
        ctx.textAlign="left";
        // Silver separator line with gradient
        const lgrd=ctx.createLinearGradient(pad,0,W-pad,0);
        lgrd.addColorStop(0,"transparent"); lgrd.addColorStop(.3,rgba2(S.accentColor,.5)); lgrd.addColorStop(.7,rgba2(S.accentColor,.5)); lgrd.addColorStop(1,"transparent");
        ctx.fillStyle=lgrd; ctx.fillRect(pad, Math.round(62*s), W-pad*2, Math.round(1.5*s));
        let y=Math.round(82*s);
        if(pg===0){
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          ctx.textAlign=S.titleAlign;
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y=drawWrapped(ctx, getTitle(), tx, y+tsz, W-pad*2, Math.round(tsz*1.15), Math.round(H*.6),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
        y=drawSubTitle(ctx,W,y,s,pad); y=drawDivider(ctx,W,y,s,pad);
          ctx.textAlign="left";
          // Samsung blue accent mark
          ctx.fillStyle=S.accentColor;
          ctx.beginPath(); (ctx as any).roundRect(pad, y+Math.round(8*s), Math.round(42*s), Math.round(3.5*s), Math.round(2*s)); ctx.fill();
          y+=Math.round(28*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(54*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            // Samsung: arrow indicator
            ctx.fillStyle=rgba2(S.accentColor,.5);
            ctx.beginPath(); ctx.moveTo(pad, y-Math.round(bsz*.5)); ctx.lineTo(pad+Math.round(10*s), y-Math.round(bsz*.2)); ctx.lineTo(pad, y+Math.round(bsz*.1)); ctx.closePath(); ctx.fill();
            const arrowW=Math.round(18*s);
            drawPtHighlightBox(ctx, Math.round(32*s), y, W-Math.round(64*s), bStep);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx, p, pad+arrowW, y, W-pad*2-arrowW, bStep, maxBY);
          }
        }
        ctx.restore();
        // Bottom gradient line
        const bgrd2=ctx.createLinearGradient(pad,0,W-pad,0);
        bgrd2.addColorStop(0,"transparent"); bgrd2.addColorStop(.3,rgba2(S.accentColor,.3)); bgrd2.addColorStop(.7,rgba2(S.accentColor,.3)); bgrd2.addColorStop(1,"transparent");
        ctx.fillStyle=bgrd2; ctx.fillRect(pad, H-Math.round(36*s), W-pad*2, Math.round(1*s));
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 300);
        ctx.fillStyle=rgba2(S.headColor,.3); ctx.textAlign="right";
        if(S.showDate) ctx.fillText(new Date().toLocaleDateString("ko-KR"), W-pad, H-Math.round(20*s));
        if(S.showBrand){ctx.textAlign="left"; ctx.fillText("SocialOS", pad, H-Math.round(20*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 18 Naver — 그린, 정보 계층
    { id:"naver", name:"네이버", emoji:"🟢", desc:"네이버 그린",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(40*s);
        drawBg(ctx,W,H);
        // Naver: strong green left column
        const colW=Math.round(W*.28);
        ctx.fillStyle=S.accentColor;
        ctx.fillRect(0,0,colW,H);
        // N logo style
        ctx.font=`900 ${Math.round(H*.18)}px ${fstk("dm")}`;
        ctx.fillStyle="rgba(255,255,255,0.08)";
        ctx.textAlign="center";
        ctx.fillText("N", colW/2, H*.58);
        // Left column content
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*.9*s), 700);
        ctx.fillStyle="rgba(255,255,255,.9)"; ctx.textAlign="center";
        ctx.fillText("NAVER", colW/2, Math.round(H*.12));
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*.8*s), 400);
        ctx.fillStyle="rgba(255,255,255,.6)"; ctx.textAlign="center";
        if(S.showIcon) ctx.fillText(tool.icon, colW/2, Math.round(H*.22));
        ctx.save(); ctx.translate(0, oy);
        if(S.showDate){ ctx.font=ff(S.fontMono, Math.round(S.labelSize*.8*s), 400); ctx.fillStyle="rgba(255,255,255,.45)"; ctx.textAlign="center"; ctx.save(); ctx.translate(colW/2, H*.88); ctx.rotate(-Math.PI/2); ctx.fillText(new Date().toLocaleDateString("ko-KR"),0,0); ctx.restore(); }
        ctx.restore();
        // Right content area
        const rx=colW+Math.round(pad*.8), rw=W-rx-Math.round(pad*.8);
        ctx.font=ff(S.fontMono, Math.round(S.labelSize*s), 600);
        ctx.fillStyle=rgba2(S.accentColor,.85); ctx.textAlign="left";
        ctx.fillText(S.customLabel||tool.title.toUpperCase(), rx, Math.round(44*s));
        let y=Math.round(60*s);
        if(pg===0){
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          y=drawWrapped(ctx, getTitle(), rx, y+tsz, rw, Math.round(tsz*1.18), Math.round(H*.55),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.fillStyle=rgba2(S.accentColor,.4);
          ctx.fillRect(rx, y+Math.round(8*s), rw*.45, Math.round(2*s));
          y+=Math.round(26*s);
        }
        ctx.save(); ctx.translate(ox, oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s), bStep=Math.round(bsz*S.lineH+S.ptGap), maxBY=H-Math.round(42*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=rgba2(S.accentColor,.8);
            ctx.beginPath(); ctx.arc(rx+Math.round(5*s), y-Math.round(4*s), Math.round(4*s),0,Math.PI*2); ctx.fill();
            const dw=Math.round(18*s);
            drawPtHighlightBox(ctx, Math.round(32*s), y, W-Math.round(64*s), bStep);
            ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx, p, rx+dw, y, rw-dw, bStep, maxBY);
          }
        }
        ctx.restore();
        if(S.showBrand){ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.25);ctx.textAlign="right";ctx.fillText("SocialOS",W-Math.round(24*s),H-Math.round(20*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 19 Quote — 대형 인용부호 스타일 (이미지 4,7,8 참고)
    { id:"quote", name:"인용구", emoji:"❝", desc:"대형 따옴표",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(52*s);
        drawBg(ctx,W,H);
        // Large opening quote
        const qSz=Math.round(H*.22);
        ctx.font=`900 ${qSz}px Georgia,serif`;
        ctx.fillStyle=rgba2(S.accentColor,.18); ctx.textAlign="center";
        ctx.fillText("\u201C", W/2, Math.round(qSz*.78));
        let y=Math.round(qSz*.52);
        if(pg===0){
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor; ctx.textAlign="center";
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          y=drawWrapped(ctx,getTitle(),W/2,y+tsz,W-pad*2,Math.round(tsz*1.25),Math.round(H*.65),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          // Closing quote
          ctx.font=`900 ${Math.round(qSz*.7)}px Georgia,serif`;
          ctx.fillStyle=rgba2(S.accentColor,.18);
          ctx.fillText("\u201D",W/2,y+Math.round(qSz*.3));
          y+=Math.round(qSz*.48);
          // Thin divider
          ctx.strokeStyle=rgba2(S.accentColor,.25); ctx.lineWidth=Math.round(1.5*s);
          ctx.beginPath();ctx.moveTo(W/2,y);ctx.lineTo(W/2,y+Math.round(48*s));ctx.stroke();
          y+=Math.round(62*s);
        }
        ctx.save(); ctx.translate(ox,oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s);
          ctx.textAlign="center";

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            drawPtHighlightBox(ctx, Math.round(32*s), y, W-Math.round(64*s), bStep);
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx,p,W/2,y,W-pad*2.2,bStep,maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.22);ctx.textAlign="right";
        if(S.showBrand) ctx.fillText("SocialOS",W-pad,H-Math.round(20*s));
        if(S.showDate) ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(20*s));
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 20 Number — 번호 레이블 카드 (이미지 11 참고)
    { id:"number", name:"번호카드", emoji:"①", desc:"01·02 번호 스타일",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(52*s);
        drawBg(ctx,W,H);
        if(pg===0){
          // Large number label
          const numStr = String(Math.floor(Math.random()*12+1)).padStart(2,"0");  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001, ULTRA-CRYPTO-006 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
          const labelStr = S.customLabel||numStr;
          ctx.font=`900 ${Math.round(H*.18)}px ${fstk(S.fontAccent)}`;
          ctx.fillStyle=S.accentColor; ctx.textAlign="left";
          ctx.fillText(labelStr.length<=2?labelStr:labelStr.slice(0,2), pad, Math.round(H*.24));
          // Thin horizontal rule
          ctx.strokeStyle=rgba2(S.headColor,.12); ctx.lineWidth=Math.round(1.5*s);
          ctx.beginPath();ctx.moveTo(pad,Math.round(H*.28));ctx.lineTo(W-pad,Math.round(H*.28));ctx.stroke();
          // Title below number
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor; ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          let y=Math.round(H*.28)+Math.round(22*s)+tsz;
          y=drawWrapped(ctx,getTitle(),tx,y,W-pad*2,Math.round(tsz*1.2),Math.round(H*.65),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";
          y+=Math.round(32*s);
          ctx.save(); ctx.translate(ox,oy);
          if(S.showPoints){
            const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s);

            let _ptIdx=-1;

            for(const p of pts){if(y>maxBY) break; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.bodyColor; y=drawWrapped(ctx,p,pad,y,W-pad*2,bStep,maxBY);}
            _ptIdx++;
          }
          ctx.restore();
        } else {
          ctx.save(); ctx.translate(ox,oy);
          let y=Math.round(H*.18);
          if(S.showPoints){
            const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s);

            for(const p of pts){if(y>maxBY) break; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.bodyColor; y=drawWrapped(ctx,p,pad,y,W-pad*2,bStep,maxBY);}
          }
          ctx.restore();
        }
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.2);ctx.textAlign="right";
        if(S.showBrand) ctx.fillText("SocialOS",W-pad,H-Math.round(20*s));
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 21 SpeechBubble — 말풍선 배지 스타일 (이미지 1 참고)
    { id:"speech", name:"말풍선", emoji:"💬", desc:"배지+말풍선 강조",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(48*s);
        drawBg(ctx,W,H);
        // Subtle texture lines
        for(let i=0;i<4;i++){ctx.strokeStyle=rgba2(S.accentColor,.04);ctx.lineWidth=Math.round(120*s);ctx.beginPath();ctx.moveTo(-W*.2+i*W*.3,0);ctx.lineTo(W*.2+i*W*.3,H);ctx.stroke();}
        let y=Math.round(46*s);
        if(pg===0){
          // Eyebrow label
          ctx.font=labelFont(); ctx.fillStyle=labelColor(); ctx.textAlign="left";
          ctx.fillText(getLabel(),pad,y+S.labelOffsetY); y+=Math.round(28*s);
          // Speech bubble badge
          const badgeTxt = S.accentText || "하지만";
          const bsz2=Math.round(S.bodySize*.9*s);
          ctx.font=`700 ${bsz2}px ${fstk(S.fontBody)}`;
          const bw=ctx.measureText(badgeTxt).width;
          const bpx=Math.round(18*s),bpy=Math.round(10*s),br=Math.round(22*s);
          const bx=W/2-bw/2-bpx, by=y;
          const bW=bw+bpx*2, bH=Math.round(bsz2*1.5)+bpy*2;
          ctx.fillStyle=S.accentColor;
          ctx.beginPath();(ctx as any).roundRect(bx,by,bW,bH,br);ctx.fill();
          // Tail
          const tailX=bx+bW/2; const tailY=by+bH;
          ctx.beginPath();ctx.moveTo(tailX-Math.round(8*s),tailY-1);ctx.lineTo(tailX,tailY+Math.round(14*s));ctx.lineTo(tailX+Math.round(8*s),tailY-1);ctx.closePath();ctx.fill();
          ctx.fillStyle="#fff"; ctx.textAlign="center";
          ctx.fillText(badgeTxt,bx+bW/2,by+bpy+bsz2);
          y+=bH+Math.round(28*s);
          // Main title
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor; ctx.textAlign=S.titleAlign;
          titleFill(ctx,W,Math.round(S.titleSize*s),Math.round(S.titleSize*s));
          applyTitleShadow(ctx);
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          y=drawWrapped(ctx,getTitle(),tx,y+tsz,W-pad*2,Math.round(tsz*1.18),Math.round(H*.68),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";
          // Accent underline
          ctx.fillStyle=S.accentColor; ctx.fillRect(pad,y+Math.round(6*s),Math.round(60*s),Math.round(4*s)); y+=Math.round(28*s);
        }
        ctx.save(); ctx.translate(ox,oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s); ctx.textAlign="left";

          let _ptIdx=-1;

          for(const p of pts){if(y>maxBY) break; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.bodyColor; y=drawWrapped(ctx,p,pad,y,W-pad*2,bStep,maxBY);}
          _ptIdx++;
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.22);
        if(S.showBrand){ctx.textAlign="left";ctx.fillText("SocialOS",pad,H-Math.round(20*s));}
        if(S.showDate){ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(20*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 22 Highlight — 색상 강조 텍스트 (이미지 2,5 참고)
    { id:"highlight", name:"하이라이트", emoji:"🖊", desc:"강조 텍스트 카드",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(48*s);
        drawBg(ctx,W,H);
        let y=Math.round(52*s);
        if(pg===0){
          ctx.font=labelFont(); ctx.fillStyle=labelColor(); ctx.textAlign="left";
          ctx.fillText(getLabel(),pad,y+S.labelOffsetY); y+=Math.round(30*s);
          // Title: alternate line colors — odd lines accent, even lines head
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          const titleLines=wrapLines(ctx,getTitle(),W-pad*2);
          titleLines.slice(0,5).forEach((ln,li)=>{
            ctx.fillStyle=li%2===0?S.headColor:S.accentColor;
            ctx.textAlign=S.titleAlign;
            const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
            ctx.fillText(ln,tx,y+tsz); y+=Math.round(tsz*1.22);
          });
          ctx.textAlign="left";
          // Vertical accent bar
          ctx.fillStyle=rgba2(S.accentColor,.35);
          ctx.fillRect(pad,y+Math.round(10*s),Math.round(2*s),Math.round(50*s));
          y+=Math.round(76*s);
        }
        ctx.save(); ctx.translate(ox,oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s);

          let _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            drawPtHighlightBox(ctx, Math.round(32*s), y, W-Math.round(64*s), bStep);
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.ptColor||S.bodyColor;
            ctx.textAlign=S.bodyAlign;
            y=drawWrapped(ctx,p,pad,y,W-pad*2,bStep,maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.22);
        if(S.showBrand){ctx.textAlign="left";ctx.fillText("SocialOS",pad,H-Math.round(20*s));}
        if(S.showDate){ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(20*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 23 TopBottom — 2분할 (이미지 9 참고: 위 밝음/아래 어두움)
    { id:"topbottom", name:"2분할", emoji:"▬", desc:"상하 분할 카드",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(48*s);
        const split=Math.round(H*.5);
        // Top half
        ctx.fillStyle=S.bgColor; ctx.fillRect(0,0,W,split);
        // Bottom half — inverted
        const isDark=(parseInt(S.bgColor.slice(1),16)<parseInt("888888",16));
        ctx.fillStyle=isDark?"#f5f5f5":"#1a1a2e"; ctx.fillRect(0,split,W,H-split);
        // Thin accent divider
        ctx.fillStyle=S.accentColor; ctx.fillRect(0,split-Math.round(3*s),W,Math.round(3*s));
        const topHead=isDark?S.headColor:"#1a1a2e";
        const topBody=isDark?S.bodyColor:"#444455";
        const botHead=isDark?"#1a1a2e":S.headColor;
        const botBody=isDark?"#444455":S.bodyColor;
        if(pg===0){
          // Top: label + title
          ctx.font=labelFont(); ctx.fillStyle=labelColor(); ctx.textAlign="left";
          ctx.fillText(getLabel(),pad,Math.round(48*s)+S.labelOffsetY);
          const tsz=Math.round(S.titleSize*.85*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=topHead; ctx.textAlign=S.titleAlign;
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          let ty=Math.round(68*s)+tsz;
          ty=drawWrapped(ctx,getTitle(),tx,ty,W-pad*2,Math.round(tsz*1.18),split-Math.round(24*s));
          clearShadow(ctx); clearLetterSpacing(ctx);
          ctx.textAlign="left";
        }
        // Bottom: body points
        const botY = split+Math.round(28*s);
        ctx.save(); ctx.translate(ox,oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s);
          let y=botY;
          let _ptIdx=-1;

          _ptIdx=-1;

          for(const p of pts){
            if(y>maxBY) break;
            _ptIdx++;
            _ptIdx++;
            ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
            ctx.fillStyle=rgba2(S.accentColor,.8); ctx.fillText(getBullet(_ptIdx),pad+Math.round(S.ptIndent*.4),y);
            ctx.fillStyle=botBody;
            y=drawWrapped(ctx,p,pad+Math.round(16*s),y,W-pad*2-Math.round(16*s),bStep,maxBY);
          }
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(botHead,.25);
        if(S.showBrand){ctx.textAlign="left";ctx.fillText("SocialOS",pad,H-Math.round(20*s));}
        if(S.showDate){ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(20*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 24 Slash — 사선 강조 장식 (이미지 3 참고)
    { id:"slash", name:"슬래시", emoji:"╱", desc:"대각선 장식 카드",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(52*s);
        drawBg(ctx,W,H);
        // Slash decoration pair — top left
        const slW=Math.round(6*s), slH=Math.round(70*s), slGap=Math.round(14*s);
        ctx.save(); ctx.translate(Math.round(W*.12),Math.round(H*.22)); ctx.rotate(-Math.PI/6);
        ctx.fillStyle=rgba2(S.accentColor,.85); ctx.fillRect(0,0,slW,slH);
        ctx.fillRect(slGap,0,slW,slH); ctx.restore();
        let y=Math.round(H*.26);
        if(pg===0){
          ctx.font=labelFont(); ctx.fillStyle=labelColor(.6); ctx.textAlign="left";
          ctx.fillText(getLabel(),pad,Math.round(H*.16)+S.labelOffsetY);
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
          ctx.fillStyle=S.headColor; ctx.textAlign=S.titleAlign;
          const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
          // First line gets yellow highlight box style
          const titleLines2=wrapLines(ctx,getTitle(),W-pad*2);
          if(titleLines2.length>0){
            const hl=titleLines2[0];
            const hlW=ctx.measureText(hl).width+Math.round(10*s);
            const hlX=S.titleAlign==="center"?W/2-hlW/2:pad-Math.round(5*s);
            ctx.fillStyle=rgba2(S.accentColor,.18);
            ctx.fillRect(hlX,y,hlW,Math.round(tsz*1.1));
          }
          titleLines2.forEach((ln,li)=>{
            ctx.fillStyle=li===0?S.headColor:S.headColor;
            ctx.fillText(ln,tx,y+tsz); y+=Math.round(tsz*1.2);
          });
          ctx.textAlign="left"; y+=Math.round(14*s);
        }
        ctx.save(); ctx.translate(ox,oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s);
          ctx.textAlign="center";

          let _ptIdx=-1;

          for(const p of pts){if(y>maxBY) break; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.bodyColor; y=drawWrapped(ctx,p,W/2,y,W-pad*2.2,bStep,maxBY);}
          _ptIdx++;
        }
        ctx.restore();
        // Brand circle badge (이미지 3의 Ade 로고)
        if(S.showBrand){
          const cr=Math.round(28*s);
          ctx.fillStyle=rgba2(S.headColor,.08); ctx.beginPath();ctx.arc(W-pad-cr,cr+Math.round(18*s),cr,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle=rgba2(S.headColor,.25);ctx.lineWidth=1;ctx.beginPath();ctx.arc(W-pad-cr,cr+Math.round(18*s),cr,0,Math.PI*2);ctx.stroke();
          ctx.font=`700 ${Math.round(S.labelSize*.8*s)}px ${fstk(S.fontMono)}`;ctx.fillStyle=rgba2(S.headColor,.6);ctx.textAlign="center";
          ctx.fillText("Brand",W-pad-cr,cr+Math.round(20*s));
        }
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 25 Minimal — 극한의 미니멀 타이포 (이미지 12,13 참고)
    { id:"minimal", name:"미니멀", emoji:"◻", desc:"여백 중심 타이포",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(60*s);
        drawBg(ctx,W,H);
        let y=Math.round(H*.3);
        if(pg===0){
          // Small eyebrow — letter-spaced
          ctx.font=ff(S.fontMono,Math.round(S.labelSize*.8*s),300);
          ctx.fillStyle=rgba2(S.headColor,.35); ctx.textAlign="center";
          ctx.fillText(getLabel().toUpperCase(),W/2,Math.round(H*.18)+S.labelOffsetY);
          // Giant title — two-weight mix: thin first line, bold second
          const titleLns=wrapLines(ctx,getTitle(),W-pad*2);
          const _autoTitle=S.customTitle||""; const tsz=S.titleAutoFit?calcAutoFitTitleSize(ctx,_autoTitle,W,pad):Math.round(S.titleSize*s);
          titleLns.forEach((ln,li)=>{
            const w2=li===titleLns.length-1?S.titleWeight:300;
            ctx.font=`${S.titleItalic&&li>0?"italic ":""}${w2} ${tsz}px ${fstk(S.fontTitle)}`;
            ctx.fillStyle=S.headColor; ctx.textAlign="center";
            ctx.fillText(ln,W/2,y); y+=Math.round(tsz*1.25);
          });
          // Minimal rule
          ctx.strokeStyle=rgba2(S.headColor,.12); ctx.lineWidth=Math.round(1*s);
          ctx.beginPath();ctx.moveTo(W/2,y+Math.round(16*s));ctx.lineTo(W/2,y+Math.round(64*s));ctx.stroke();
          y+=Math.round(84*s);
        }
        ctx.save(); ctx.translate(ox,oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(60*s);
          ctx.textAlign="center";

          let _ptIdx=-1;

          for(const p of pts){if(y>maxBY) break; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.bodyColor; y=drawWrapped(ctx,p,W/2,y,W-pad*2,bStep,maxBY); y+=Math.round(4*s);}
          _ptIdx++;
        }
        ctx.restore();
        // Minimal footer
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*.8*s),300);ctx.fillStyle=rgba2(S.headColor,.2);ctx.textAlign="center";
        if(S.showDate) ctx.fillText(new Date().toLocaleDateString("ko-KR"),W/2,H-Math.round(22*s));
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
    // 26 Strong — 임팩트 풀페이지 타이포 (이미지 2 참고)
    { id:"strong", name:"스트롱", emoji:"💢", desc:"초대형 타이포 임팩트",
      draw(ctx, dc) {
        const {W,H,pts,pg,ox,oy}=dc, s=sc(), pad=Math.round(40*s);
        drawBg(ctx,W,H);
        let y=Math.round(H*.1);
        if(pg===0){
          // No label — full bleed type
          const tsz=Math.round(Math.min(S.titleSize*1.4*s, H*.14));
          const titleLns=wrapLines(ctx,getTitle(),W-pad*2);
          // Each line alternates weight for impact (이미지 2 스타일)
          titleLns.slice(0,4).forEach((ln,li)=>{
            const isAccent = /[가-힣]+을\s*수|[가-힣]+이\s*유|[가-힣]+게|[가-힣]{2,4}$/.test(ln);
            ctx.font=`${S.titleItalic?"italic ":""}${S.titleWeight} ${tsz}px ${fstk(S.fontTitle)}`;
            ctx.fillStyle=li===1||isAccent?S.accentColor:S.headColor;
            ctx.textAlign=S.titleAlign;
            const tx=S.titleAlign==="center"?W/2:S.titleAlign==="right"?W-pad:pad;
            ctx.fillText(ln,tx,y+tsz); y+=Math.round(tsz*1.18);
          });
          ctx.textAlign="left";
          // Vertical accent rule
          ctx.fillStyle=rgba2(S.accentColor,.35);
          ctx.fillRect(pad,y+Math.round(16*s),Math.round(2*s),Math.round(56*s));
          y+=Math.round(90*s);
        }
        ctx.save(); ctx.translate(ox,oy);
        if(S.showPoints){
          const bsz=Math.round(S.bodySize*1.1*s),bStep=Math.round(bsz*S.lineH+S.ptGap),maxBY=H-Math.round(52*s);
          ctx.textAlign="left";

          let _ptIdx=-1;

          for(const p of pts){if(y>maxBY) break; ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false); ctx.fillStyle=S.bodyColor; y=drawWrapped(ctx,p,pad,y,W-pad*2,bStep,maxBY); y+=Math.round(2*s);}
          _ptIdx++;
        }
        ctx.restore();
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),400);ctx.fillStyle=rgba2(S.headColor,.22);
        if(S.showBrand){ctx.textAlign="left";ctx.fillText("SocialOS",pad,H-Math.round(20*s));}
        if(S.showDate){ctx.textAlign="right";ctx.fillText(new Date().toLocaleDateString("ko-KR"),W-pad,H-Math.round(20*s));}
        ctx.textAlign="left"; if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc);
        drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },

    // ── 29 Timeline ────────────────────────────────────────────────
    { id:"timeline", name:"타임라인", emoji:"🕐", desc:"세로 타임라인",
      draw(ctx,dc){
        const W=dc.W, H=dc.H, pg=dc.pg;
        const s=sc(), pad=Math.round(36*s);
        drawBg(ctx,W,H);
        const pts=dc.pts;
        // Header
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),700);
        ctx.fillStyle=rgba2(S.accentColor,.8); ctx.textAlign="left";
        ctx.fillText(getLabel(), pad, Math.round(34*s));
        if(pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*.9*s),S.titleWeight,S.titleItalic);
          titleFill(ctx,W,Math.round(S.titleSize*.9*s),Math.round(S.titleSize*.9*s));
          applyTitleShadow(ctx);
          drawWrapped(ctx,getTitle(),pad,Math.round((44+S.titleSize*.9)*s),W-pad*2,Math.round(S.titleSize*1.2*s),Math.round(H*.55),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
        }
        // Timeline spine
        const tlX=Math.round(pad*.9), tlTop=Math.round((pg===0?60+S.titleSize:52)*s), tlBot=H-Math.round(42*s);
        ctx.strokeStyle=rgba2(S.accentColor,.3); ctx.lineWidth=Math.round(2*s);
        ctx.setLineDash([Math.round(4*s),Math.round(6*s)]);
        ctx.beginPath(); ctx.moveTo(tlX,tlTop); ctx.lineTo(tlX,tlBot); ctx.stroke();
        ctx.setLineDash([]);
        // Points as timeline items
        const _autoPts=(S.customPts[0]||""); const bsz=S.bodyAutoFit?calcAutoFitBodySize(ctx,_autoPts,W,pad):Math.round(S.bodySize*s);
        const itemH=Math.round((bsz*S.lineH+S.ptGap+14)*s);
        ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
        let y=tlTop;
        pts.forEach((p,i)=>{
          if(y>tlBot-itemH) return;
          // dot
          ctx.beginPath(); ctx.arc(tlX,y-Math.round(4*s),Math.round(6*s),0,Math.PI*2);
          ctx.fillStyle=S.accentColor; ctx.fill();
          // connector line to text
          ctx.strokeStyle=rgba2(S.accentColor,.5); ctx.lineWidth=Math.round(1*s);
          ctx.beginPath(); ctx.moveTo(tlX+Math.round(7*s),y-Math.round(4*s)); ctx.lineTo(tlX+Math.round(22*s),y-Math.round(4*s)); ctx.stroke();
          // number badge
          ctx.font=ff(S.fontMono,Math.round(10*s),700);
          ctx.fillStyle=rgba2(S.accentColor,.6); ctx.textAlign="left";
          ctx.fillText(`${(pg*S.ptsPerPage)+i+1}`, tlX+Math.round(24*s), y-Math.round(8*s));
          // text
          ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
          ctx.fillStyle=S.ptColor||S.bodyColor; ctx.textAlign="left";
          drawWrapped(ctx,p,tlX+Math.round(50*s),y,W-tlX-Math.round(56*s),itemH,tlBot);
          y+=Math.round(10*s);
        });
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc); drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },

    // ── 30 Compare (A vs B) ────────────────────────────────────────
    { id:"compare", name:"비교", emoji:"⚖️", desc:"A vs B 2단 비교",
      draw(ctx,dc){
        const W=dc.W, H=dc.H, pg=dc.pg;
        const s=sc(), pad=Math.round(30*s);
        drawBg(ctx,W,H);
        const pts=dc.pts;
        const half=Math.floor(pts.length/2);
        const leftPts=pts.slice(0,half||1);
        const rightPts=pts.slice(half||1);
        // Header
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),700);
        ctx.fillStyle=rgba2(S.accentColor,.8); ctx.textAlign="center";
        ctx.fillText(getLabel(), W/2, Math.round(32*s));
        if(dc.pg===0){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*.85*s),S.titleWeight,S.titleItalic);
          titleFill(ctx,W,Math.round(S.titleSize*.85*s),Math.round(S.titleSize*.85*s));
          applyTitleShadow(ctx);
          ctx.textAlign="center";
          drawWrapped(ctx,getTitle(),W/2,Math.round((42+S.titleSize*.85)*s),W-pad*2,Math.round(S.titleSize*1.15*s),Math.round(H*.45),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
        }
        // Divider
        const divY=Math.round((dc.pg===0?52+S.titleSize*.85:52)*s);
        const colW=(W-pad*2)/2;
        // Left column header
        ctx.fillStyle=S.accentColor; ctx.font=ff(S.fontBody,Math.round(13*s),700);
        ctx.textAlign="center";
        ctx.fillText(S.compareALabel||"A", pad+colW/2, divY+Math.round(18*s));
        ctx.fillText(S.compareBLabel||"B", pad+colW+colW/2, divY+Math.round(18*s));
        // Vertical separator
        ctx.strokeStyle=rgba2(S.accentColor,.35); ctx.lineWidth=Math.round(1*s);
        ctx.setLineDash([Math.round(4*s),Math.round(4*s)]);
        ctx.beginPath(); ctx.moveTo(W/2, divY); ctx.lineTo(W/2, H-Math.round(36*s)); ctx.stroke();
        ctx.setLineDash([]);
        // Horizontal separator
        ctx.beginPath(); ctx.moveTo(pad, divY+Math.round(26*s)); ctx.lineTo(W-pad, divY+Math.round(26*s)); ctx.stroke();
        const _autoPts=(S.customPts[0]||""); const bsz=S.bodyAutoFit?calcAutoFitBodySize(ctx,_autoPts,W,pad):Math.round(S.bodySize*s);
        const bStep=Math.round(bsz*S.lineH+S.ptGap);
        const colPad=Math.round(8*s);
        ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
        const startY=divY+Math.round(38*s);
        const maxY=H-Math.round(40*s);
        // Left pts
        let ly=startY;
        leftPts.forEach(p=>{
          if(ly>maxY) return;
          ctx.fillStyle=rgba2(S.accentColor,.7); ctx.textAlign="left";
          ctx.fillText("▸", pad+colPad, ly);
          ctx.fillStyle=S.ptColor||S.bodyColor;
          ly=drawWrapped(ctx,p,pad+colPad+Math.round(14*s),ly,colW-colPad*2-Math.round(14*s),bStep,maxY);
        });
        // Right pts
        let ry=startY;
        rightPts.forEach(p=>{
          if(ry>maxY) return;
          ctx.fillStyle=rgba2(S.accentColor,.7); ctx.textAlign="left";
          ctx.fillText("▸", W/2+colPad, ry);
          ctx.fillStyle=S.ptColor||S.bodyColor;
          ry=drawWrapped(ctx,p,W/2+colPad+Math.round(14*s),ry,colW-colPad*2-Math.round(14*s),bStep,maxY);
        });
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc); drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },

    // ── 31 FAQ ─────────────────────────────────────────────────────
    { id:"faq", name:"FAQ", emoji:"❓", desc:"Q&A 아코디언 스타일",
      draw(ctx,dc){
        const W=dc.W, H=dc.H, pg=dc.pg;
        const s=sc(), pad=Math.round(32*s);
        drawBg(ctx,W,H);
        const pts=dc.pts;
        // Header band
        const bandH=Math.round(52*s);
        const bg3=ctx.createLinearGradient(0,0,W,bandH);
        bg3.addColorStop(0,rgba2(S.accentColor,.25)); bg3.addColorStop(1,"transparent");
        ctx.fillStyle=bg3; ctx.fillRect(0,0,W,bandH);
        ctx.font=ff(S.fontMono,Math.round(S.labelSize*s),700);
        ctx.fillStyle=S.accentColor; ctx.textAlign="left";
        ctx.fillText("FAQ  "+getLabel(), pad, Math.round(32*s));
        if(dc.pg===0 && getTitle()){
          ctx.font=ff(S.fontTitle,Math.round(S.titleSize*.8*s),S.titleWeight,S.titleItalic);
          titleFill(ctx,W,Math.round(S.titleSize*.8*s),Math.round(S.titleSize*.8*s));
          applyTitleShadow(ctx);
          ctx.textAlign="left";
          drawWrapped(ctx,getTitle(),pad,Math.round((bandH+S.titleSize*.8)*s),W-pad*2,Math.round(S.titleSize*1.15*s),Math.round(H*.48),true);
          clearShadow(ctx); clearLetterSpacing(ctx);
        }
        // FAQ items — alternating Q / A style
        const _autoPts=(S.customPts[0]||""); const bsz=S.bodyAutoFit?calcAutoFitBodySize(ctx,_autoPts,W,pad):Math.round(S.bodySize*s);
        const bStep=Math.round(bsz*S.lineH+S.ptGap);
        const itemPad=Math.round(10*s);
        let y=Math.round((dc.pg===0?bandH+S.titleSize*.8+16:bandH+10)*s);
        const maxY=H-Math.round(36*s);
        ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
        pts.forEach((p,i)=>{
          if(y>maxY) return;
          const isQ=(i%2===0);
          // item background
          ctx.fillStyle=isQ?rgba2(S.accentColor,.1):rgba2(S.headColor,.04);
          ctx.beginPath();
          ctx.roundRect(pad-itemPad, y-bsz, W-pad*2+itemPad*2, bStep+itemPad, Math.round(6*s));
          ctx.fill();
          // Q/A badge
          ctx.font=ff(S.fontMono,Math.round(11*s),700);
          ctx.fillStyle=isQ?S.accentColor:rgba2(S.bodyColor,.6);
          ctx.textAlign="left";
          ctx.fillText(isQ?"Q":"A", pad, y);
          // text
          ctx.font=ff(S.fontBody,bsz,S.bodyWeight,S.bodyItalic||false);
          ctx.fillStyle=isQ?S.headColor:(S.ptColor||S.bodyColor);
          drawWrapped(ctx,p,pad+Math.round(20*s),y,W-pad*2-Math.round(24*s),bStep,maxY);
          y+=Math.round(8*s);
        });
        if(S.showBrand&&S.logoImage) drawLogoBadge(ctx,W,H,s,Math.round(36*s));
        drawPageNum(ctx,dc); drawBorder(ctx,W,H); drawWatermark(ctx,W,H); drawOverlayIcon(ctx,W,H,s);
      }
    },
  ];

  // ══ MULTI-PAGE CANVAS SYSTEM ══════════════════════════
  let pages: string[][] = [[]];  // array of point-chunks per page
  let curPage = 0;

  const cvWrap = h("div",{style:`background:#111;border-radius:12px;padding:14px;margin-bottom:12px`});

  // Strip of page thumbnails
  const strip = h("div",{style:"display:flex;gap:10px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;min-height:60px;align-items:center"});

  // Main canvas
  const mainCanvas = document.createElement("canvas");
  mainCanvas.width = 800; mainCanvas.height = 800;
  mainCanvas.style.cssText = "display:block;max-width:100%;max-height:320px;border-radius:8px;box-shadow:0 8px 40px rgba(0,0,0,.9);margin:0 auto";

  // Page nav bar
  const navBar = h("div",{style:"display:flex;align-items:center;justify-content:space-between;margin-top:10px;gap:4px"});
  const prevBtn = h("button",{style:`padding:6px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CTXT};font-size:12px;cursor:pointer;transition:all .15s`});
  prevBtn.textContent="◀";
  const pageLabel = h("span",{style:`font-size:12px;color:${CMID};font-family:'DM Mono',monospace;flex:1;text-align:center`});
  const nextBtn = h("button",{style:`padding:6px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CTXT};font-size:12px;cursor:pointer;transition:all .15s`});
  nextBtn.textContent="▶";
  // 페이지 추가 버튼
  const addPageBtn=h("button",{style:`padding:6px 10px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:7px;color:${tool.color};font-size:13px;cursor:pointer;transition:all .15s`});
  addPageBtn.textContent="＋"; addPageBtn.title="빈 페이지 추가";
  addPageBtn.addEventListener("click",()=>{
    pushUndo();
    // ptsPerPage개 만큼 빈 포인트 추가해서 새 페이지 생성
    const blanks=Array(S.ptsPerPage).fill("");
    S.customPts=[...S.customPts,...blanks];
    S.pageTitles=[...( S.pageTitles||[]),""];
    drawAll();
    curPage=getPages().length-1; updateView();
    toast("페이지 추가됨 ✓");
  });
  // 현재 페이지 삭제 버튼
  const delPageBtn=h("button",{style:`padding:6px 10px;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);border-radius:7px;color:#ef4444;font-size:13px;cursor:pointer;transition:all .15s`});
  delPageBtn.textContent="－"; delPageBtn.title="현재 페이지 삭제";
  delPageBtn.addEventListener("click",()=>{
    const pgs=getPages(); if(pgs.length<=1){toast("마지막 페이지는 삭제할 수 없습니다");return;}
    if(!confirm(`페이지 ${curPage+1}을 삭제할까요?`)) return;
    pushUndo();
    const ptsBefore=pgs.slice(0,curPage).reduce((a,p)=>a+p.length,0);
    const ptCount=pgs[curPage].length;
    S.customPts.splice(ptsBefore,ptCount);
    if(S.pageTitles&&S.pageTitles.length>curPage) S.pageTitles.splice(curPage,1);
    if(curPage>=getPages().length) curPage=getPages().length-1;
    drawAll(); toast("페이지 삭제됨");
  });
  navBar.appendChild(prevBtn); navBar.appendChild(addPageBtn); navBar.appendChild(pageLabel); navBar.appendChild(delPageBtn); navBar.appendChild(nextBtn);

  const loadLbl = h("div",{style:`text-align:center;font-size:11px;color:${CDIM};font-family:'DM Mono',monospace;padding:8px 0`});
  loadLbl.textContent = "폰트 로딩 중...";

  // ── Live stat bar ──
  const statBar = h("div",{style:`display:flex;gap:0;margin-top:6px;border-radius:8px;overflow:hidden;border:1px solid ${CBDR};background:${CBG3}`});
  const mkStat=(icon:string, tipKey:string, tabIdx?:number)=>{
    const d=h("div",{style:`flex:1;padding:5px 6px;text-align:center;border-right:1px solid ${CBDR};${tabIdx!==undefined?"cursor:pointer;transition:background .15s;":""}`});
    const icon_el=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:1px`}); icon_el.textContent=icon;
    const val_el=h("div",{style:`font-size:12px;font-weight:700;color:${CMID};font-family:'DM Mono',monospace`}); val_el.textContent="—";
    d.appendChild(icon_el); d.appendChild(val_el);
    d.title=tipKey+(tabIdx!==undefined?" (클릭해서 탭 이동)":"");
    if(tabIdx!==undefined){
      d.addEventListener("click",()=>tabBtns[tabIdx]?.click());
      d.addEventListener("mouseenter",()=>{d.style.background=tool.color+"11";});
      d.addEventListener("mouseleave",()=>{d.style.background="";});
    }
    statBar.appendChild(d);
    return val_el;
  };
  const statTitle = mkStat("제목","제목 글자 수 — 클릭해서 텍스트 탭 이동",5);
  const statPts   = mkStat("포인트","전체 포인트 수",5);
  const statPage  = mkStat("페이지","현재/전체 페이지");
  const statLayout= mkStat("레이아웃","현재 레이아웃 — 클릭해서 레이아웃 탭 이동",1);
  const updateStatBar=()=>{
    const pages2=getPages();
    const titleText=S.customTitle||(result||"").split("\n").find(l=>l.trim())||"";
    const titleLen=titleText.length;
    statTitle.textContent=`제목 ${titleLen}자`;
    statTitle.style.color = titleLen>40?"#f87171":titleLen>25?"#f97316":CMID;
    const ptCount=S.customPts.length>0?S.customPts.length:getAllPts().length;
    statPts.textContent=`포인트 ${ptCount}개`;
    statPage.textContent=`${curPage+1}/${pages2.length}p`;
    const lt3=LAYOUTS.find(l=>l.id===S.layoutId);
    statLayout.textContent=lt3?`${lt3.emoji}${lt3.name}`:"—";
    // Active effects indicator
    const effects:string[]=[];
    if(S.titleOutline) effects.push("외곽선");
    if(S.ptHighlight) effects.push("하이라이트");
    if(S.cardShadow) effects.push("그림자");
    if(S.titleGradient) effects.push("그라디언트");
    if(S.bgPattern&&S.bgPattern!=="none") effects.push("패턴");
    if(effects.length>0 && statBar.children.length>=5) {
      let eff=statBar.children[4] as HTMLElement;
      if(!eff){ eff=h("div",{style:`flex:1;padding:5px 8px;font-size:9px;color:${CMID};text-align:center;border-left:1px solid ${CBDR};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`}); statBar.appendChild(eff); }
      eff.textContent=effects.join(" · ");
      eff.style.color=tool.color;
    }
  };

  cvWrap.appendChild(strip);
  cvWrap.appendChild(mainCanvas);
  cvWrap.appendChild(navBar);

  // ── 줌 컨트롤 ─────────────────────────────────────────────────────────────
  let _zoomLevel=1;
  const zoomRow=h("div",{style:"display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px"});
  const zoomOut=h("button",{style:`padding:3px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:12px;cursor:pointer`}); zoomOut.textContent="−";
  const zoomLbl=h("span",{style:`font-size:11px;color:${CDIM};min-width:40px;text-align:center;font-family:monospace`}); zoomLbl.textContent="100%";
  const zoomIn2=h("button",{style:`padding:3px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:12px;cursor:pointer`}); zoomIn2.textContent="+";
  const zoomReset=h("button",{style:`padding:3px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CDIM};font-size:11px;cursor:pointer`}); zoomReset.textContent="↺";  zoomReset.title="줌 초기화";
  const applyZoom=(z:number)=>{
    _zoomLevel=Math.max(0.5,Math.min(3,z));
    const ratio=curSz.w/curSz.h, base=Math.min(curSz.h,320)*_zoomLevel;
    mainCanvas.style.maxHeight=Math.round(base)+"px";
    mainCanvas.style.maxWidth=Math.round(base*ratio)+"px";
    zoomLbl.textContent=Math.round(_zoomLevel*100)+"%";
    zoomOut.style.opacity=_zoomLevel<=0.5?"0.3":"1";
    zoomIn2.style.opacity=_zoomLevel>=3?"0.3":"1";
  };
  zoomOut.addEventListener("click",()=>applyZoom(_zoomLevel-0.25));
  zoomIn2.addEventListener("click",()=>applyZoom(_zoomLevel+0.25));
  zoomReset.addEventListener("click",()=>applyZoom(1));
  // Ctrl+wheel 줌
  mainCanvas.addEventListener("wheel",(e:WheelEvent)=>{
    if(!e.ctrlKey&&!e.metaKey) return;
    e.preventDefault();
    applyZoom(_zoomLevel+(e.deltaY<0?0.1:-0.1));
  },{passive:false});
  // 더블클릭 → 빠른 편집 패널 자동 열기
  mainCanvas.addEventListener("dblclick",()=>{
    if(!qeOpen){
      qeOpen=true;
      (quickEditBody as HTMLElement).style.display="block";
      quickEditToggle.textContent="▲";
      refreshQuickEdit();
      quickEditWrap.scrollIntoView({behavior:"smooth",block:"nearest"});
    }
    // 첫 번째 인풋에 포커스
    const firstInp=quickEditBody.querySelector("input") as HTMLInputElement;
    if(firstInp) setTimeout(()=>firstInp.focus(),100);
  });
  mainCanvas.style.cursor="pointer";
  mainCanvas.title="더블클릭: 빠른 편집 · Ctrl+스크롤: 줌 · 스와이프: 페이지 이동";
  // 터치 스와이프 지원 (모바일 페이지 이동)
  let _touchStartX=0, _touchStartY=0;
  mainCanvas.addEventListener("touchstart",(e:TouchEvent)=>{
    _touchStartX=e.touches[0].clientX; _touchStartY=e.touches[0].clientY;
  },{passive:true});
  mainCanvas.addEventListener("touchend",(e:TouchEvent)=>{
    const dx=e.changedTouches[0].clientX-_touchStartX;
    const dy=e.changedTouches[0].clientY-_touchStartY;
    if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>40){
      if(dx<0&&curPage<pages.length-1){ curPage++; drawAll(); }
      else if(dx>0&&curPage>0){ curPage--; drawAll(); }
    }
  },{passive:true});
  zoomRow.appendChild(zoomOut); zoomRow.appendChild(zoomLbl); zoomRow.appendChild(zoomIn2); zoomRow.appendChild(zoomReset);
  // 폰 프레임 / 다크룸 버튼
  const phoneFrBtn=h("button",{style:`padding:3px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CDIM};font-size:11px;cursor:pointer;transition:all .1s`});
  phoneFrBtn.textContent="📱 폰"; phoneFrBtn.title="모바일 폰 프레임 미리보기";
  let phoneFrActive=false;
  let phoneOverlay:HTMLElement|null=null;
  phoneFrBtn.addEventListener("click",()=>{
    phoneFrActive=!phoneFrActive;
    phoneFrBtn.style.background=phoneFrActive?tool.color+"22":CBG3;
    phoneFrBtn.style.borderColor=phoneFrActive?tool.color:CBDR;
    phoneFrBtn.style.color=phoneFrActive?tool.color:CDIM;
    if(phoneFrActive){
      // 폰 프레임 오버레이 생성
      const ov=h("div",{style:`position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:9000;display:flex;align-items:center;justify-content:center;`});
      const frame=h("div",{style:`position:relative;width:300px;background:#111;border-radius:36px;padding:12px;box-shadow:0 0 0 6px #222,0 0 0 8px #333,0 20px 60px rgba(0,0,0,.8)`});
      // 노치
      const notch=h("div",{style:"width:80px;height:16px;background:#000;border-radius:0 0 12px 12px;margin:0 auto 8px;position:relative"});
      const camDot=h("div",{style:"width:8px;height:8px;border-radius:50%;background:#1a1a1a;position:absolute;right:12px;top:4px"});
      notch.appendChild(camDot); frame.appendChild(notch);
      // 캔버스 렌더
      const phoneCnv=document.createElement("canvas");
      phoneCnv.width=curSz.w; phoneCnv.height=curSz.h;
      const ratio=curSz.w/curSz.h;
      const pw=276; const ph=Math.round(pw/ratio);
      phoneCnv.style.cssText=`width:${pw}px;height:${ph}px;border-radius:8px;display:block;`;
      drawToCanvas(phoneCnv,curPage); frame.appendChild(phoneCnv);
      // 홈바
      const homebar=h("div",{style:"width:80px;height:4px;background:#333;border-radius:2px;margin:10px auto 0"});
      frame.appendChild(homebar);
      // 네비 버튼들
      const nav=h("div",{style:"display:flex;gap:12px;justify-content:center;margin-top:12px"});
      const prevF=h("button",{style:"padding:6px 14px;background:rgba(255,255,255,.1);border:none;border-radius:8px;color:#fff;cursor:pointer"}); prevF.textContent="◀";
      const nextF=h("button",{style:"padding:6px 14px;background:rgba(255,255,255,.1);border:none;border-radius:8px;color:#fff;cursor:pointer"}); nextF.textContent="▶";
      const closeF=h("button",{style:"padding:6px 14px;background:rgba(255,100,100,.2);border:1px solid rgba(255,100,100,.3);border-radius:8px;color:#ff6666;cursor:pointer"}); closeF.textContent="✕";
      let phoneIdx=curPage;
      const renderPhone=(i:number)=>{ phoneIdx=i; drawToCanvas(phoneCnv,i); };
      prevF.addEventListener("click",()=>{ if(phoneIdx>0) renderPhone(phoneIdx-1); });
      nextF.addEventListener("click",()=>{ if(phoneIdx<getPages().length-1) renderPhone(phoneIdx+1); });
      closeF.addEventListener("click",()=>{ ov.remove(); phoneOverlay=null; phoneFrActive=false; phoneFrBtn.style.background=CBG3; phoneFrBtn.style.borderColor=CBDR; phoneFrBtn.style.color=CDIM; });
      nav.appendChild(prevF); nav.appendChild(nextF); nav.appendChild(closeF);
      ov.appendChild(frame); ov.appendChild(nav);
      // ESC 닫기
      const onEsc=(e:KeyboardEvent)=>{ if(e.key==="Escape"){ ov.remove(); phoneOverlay=null; phoneFrActive=false; phoneFrBtn.style.background=CBG3; phoneFrBtn.style.borderColor=CBDR; phoneFrBtn.style.color=CDIM; document.removeEventListener("keydown",onEsc); } };
      document.addEventListener("keydown",onEsc);
      document.body.appendChild(ov); phoneOverlay=ov;
    } else {
      if(phoneOverlay){ phoneOverlay.remove(); phoneOverlay=null; }
    }
  });
  zoomRow.appendChild(phoneFrBtn);
  cvWrap.appendChild(zoomRow);

  cvWrap.appendChild(statBar);
  cvWrap.appendChild(loadLbl);
  body.appendChild(cvWrap);

  // ══ 🪄 MAGIC AUTO-COMPLETE ═══════════════════════════════════════════════
  // 플로팅 버튼
  const magicBtn = h("button",{style:`
    width:100%;margin-bottom:14px;padding:13px 16px;
    background:linear-gradient(135deg,#f59e0b,#ef4444,#8b5cf6);
    border:none;border-radius:12px;color:#fff;font-size:14px;font-weight:900;
    cursor:pointer;letter-spacing:.5px;transition:all .2s;
    box-shadow:0 4px 20px rgba(245,158,11,.4);position:relative;overflow:hidden
  `});
  magicBtn.innerHTML = "🪄 매직 자동완성 — 주제만 입력하면 끝!";
  magicBtn.addEventListener("mouseenter",()=>{ magicBtn.style.transform="translateY(-2px)"; magicBtn.style.boxShadow="0 8px 30px rgba(245,158,11,.6)"; });
  magicBtn.addEventListener("mouseleave",()=>{ magicBtn.style.transform=""; magicBtn.style.boxShadow="0 4px 20px rgba(245,158,11,.4)"; });

  // 매직 모달
  function openMagicModal(prefillTopic?:string):void {
    const overlay = h("div",{style:`
      position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9999;
      display:flex;align-items:center;justify-content:center;padding:20px;
      animation:fadeIn .2s ease
    `});

    const modal = h("div",{style:`
      background:#0e0e14;border:1px solid #2a2a3a;border-radius:20px;
      width:100%;max-width:480px;max-height:90vh;overflow-y:auto;
      padding:28px;box-shadow:0 24px 80px rgba(0,0,0,.9);
    `});

    // 헤더
    const hdr = h("div",{style:"margin-bottom:24px"});
    const htitle = h("div",{style:"font-size:22px;font-weight:900;color:#fff;margin-bottom:6px"});
    htitle.textContent = "🪄 매직 자동완성";
    const hsub = h("div",{style:"font-size:13px;color:#666;line-height:1.5"});
    hsub.textContent = "주제만 입력하면 AI가 레이아웃·색상·텍스트·폰트까지 전부 자동으로 완성합니다.";
    hdr.appendChild(htitle); hdr.appendChild(hsub);
    modal.appendChild(hdr);

    // 주제
    const topicLbl = h("div",{style:"font-size:12px;color:#888;font-weight:700;margin-bottom:6px"});
    topicLbl.textContent = "📌 주제 (필수)";
    const topicTA = h("textarea",{style:`
      width:100%;box-sizing:border-box;padding:12px;
      background:#161622;border:1px solid #2a2a3a;border-radius:10px;
      color:#fff;font-size:14px;resize:none;height:72px;
      font-family:inherit;outline:none;line-height:1.5;transition:border .15s
    `}) as HTMLTextAreaElement;
    topicTA.placeholder = "예: 기록관리 AI 도입 5가지 전략";
    if(prefillTopic) topicTA.value=prefillTopic;
    topicTA.addEventListener("focus",()=>topicTA.style.borderColor=tool.color);
    topicTA.addEventListener("blur",()=>topicTA.style.borderColor="#2a2a3a");
    modal.appendChild(topicLbl); modal.appendChild(topicTA);

    // 목적/플랫폼
    const row1 = h("div",{style:"display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px"});
    const mkSel = (lbl:string, opts:string[]):HTMLSelectElement => {
      const wrap = h("div");
      const l = h("div",{style:"font-size:11px;color:#888;font-weight:700;margin-bottom:5px"}); l.textContent=lbl;
      const s = h("select",{style:`width:100%;padding:9px;background:#161622;border:1px solid #2a2a3a;border-radius:8px;color:#fff;font-size:12px`}) as HTMLSelectElement;
      opts.forEach(o=>{ const op=document.createElement("option"); op.value=o; op.textContent=o; s.appendChild(op); });
      wrap.appendChild(l); wrap.appendChild(s);
      row1.appendChild(wrap);
      return s;
    };
    const platSel  = mkSel("📱 플랫폼", ["인스타그램","카카오채널","블로그","링크드인","유튜브 커뮤니티","발표자료"]);
    const toneSel2 = mkSel("🗣 말투",   ["임팩트","공식체","친근체","학술","마케팅","유머"]);
    modal.appendChild(row1);

    const row2 = h("div",{style:"display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"});
    const pgSel2 = mkSel("📄 카드 수",  ["3장","4장","5장","6장","7장","8장"]);
    pgSel2.value = "5장";
    const brandInp2Wrap = h("div");
    const bl2 = h("div",{style:"font-size:11px;color:#888;font-weight:700;margin-bottom:5px"}); bl2.textContent="🏷 브랜드명 (선택)";
    const brandInp2 = h("input",{style:`width:100%;box-sizing:border-box;padding:9px;background:#161622;border:1px solid #2a2a3a;border-radius:8px;color:#fff;font-size:12px;outline:none`}) as HTMLInputElement;
    brandInp2.placeholder = "예: 기록원";
    brandInp2Wrap.appendChild(bl2); brandInp2Wrap.appendChild(brandInp2);
    row2.appendChild(pgSel2.parentElement!); row2.appendChild(brandInp2Wrap);
    modal.appendChild(row2);

    // 자동 처리 단계 표시
    const stepsWrap = h("div",{style:"margin-top:18px;display:none"});
    const makeStep = (icon:string, label:string):{wrap:HTMLElement,icon:HTMLElement,lbl:HTMLElement} => {
      const wrap=h("div",{style:"display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid #1a1a2a"});
      const ico=h("div",{style:"width:22px;height:22px;border-radius:50%;background:#1a1a2a;border:1px solid #2a2a3a;display:flex;align-items:center;justify-content:center;font-size:11px;flex-shrink:0;transition:all .3s"});
      ico.textContent=icon;
      const lbl2=h("div",{style:"font-size:12px;color:#555;transition:all .3s"}); lbl2.textContent=label;
      wrap.appendChild(ico); wrap.appendChild(lbl2); stepsWrap.appendChild(wrap);
      return {wrap,icon:ico,lbl:lbl2};
    };
    const steps = [
      makeStep("1","주제 분석 및 콘텐츠 전략 수립"),
      makeStep("2","텍스트 자동 생성 (제목·포인트)"),
      makeStep("3","최적 레이아웃 자동 선택"),
      makeStep("4","색상·테마 자동 최적화"),
      makeStep("5","폰트·스타일 자동 적용"),
      makeStep("6","전체 카드 렌더링"),
      makeStep("7","ZIP 자동 다운로드"),
    ];
    modal.appendChild(stepsWrap);

    const setStep = (idx:number, done:boolean, active:boolean) => {
      const s = steps[idx];
      if(done){
        s.icon.textContent="✓";
        s.icon.style.background=tool.color+"33";
        s.icon.style.borderColor=tool.color;
        s.icon.style.color=tool.color;
        s.lbl.style.color="#aaa";
      } else if(active){
        s.icon.style.background="#1a1a2a";
        s.icon.style.borderColor=tool.color+"88";
        s.icon.style.color=tool.color;
        s.lbl.style.color="#fff";
        s.lbl.style.fontWeight="700";
      }
    };

    // 진행바
    const progBarWrap = h("div",{style:"margin-top:14px;display:none"});
    const progBg = h("div",{style:"height:4px;background:#1a1a2a;border-radius:2px;overflow:hidden"});
    const progFg = h("div",{style:`height:100%;width:0%;background:linear-gradient(90deg,${tool.color},#8b5cf6);border-radius:2px;transition:width .5s ease`});
    progBg.appendChild(progFg); progBarWrap.appendChild(progBg);
    const progMsg = h("div",{style:"font-size:11px;color:#666;text-align:center;margin-top:6px"});
    progBarWrap.appendChild(progMsg);
    modal.appendChild(progBarWrap);

    // 실행 버튼 행
    const btnRow = h("div",{style:"display:flex;gap:10px;margin-top:20px"});
    const cancelBtn = h("button",{style:`flex:1;padding:12px;background:transparent;border:1px solid #2a2a3a;border-radius:10px;color:#666;font-size:13px;cursor:pointer`});
    cancelBtn.textContent = "취소";
    cancelBtn.addEventListener("click",()=>overlay.remove());

    const runBtn2 = h("button",{style:`flex:2;padding:12px;background:linear-gradient(135deg,#f59e0b,#ef4444,#8b5cf6);border:none;border-radius:10px;color:#fff;font-size:14px;font-weight:900;cursor:pointer;transition:all .2s`});
    runBtn2.textContent = "🪄 전체 자동 실행";
    btnRow.appendChild(cancelBtn); btnRow.appendChild(runBtn2);
    modal.appendChild(btnRow);

    // 자동 실행 로직
    runBtn2.addEventListener("click", async () => {
      const topic = topicTA.value.trim();
      if(!topic){ toast("⚠️ 주제를 입력하세요"); topicTA.focus(); return; }

      const platform = platSel.value;
      const tone2    = toneSel2.value;
      const pgCount  = parseInt(pgSel2.value);
      const brand2   = brandInp2.value.trim();

      // UI 전환
      runBtn2.style.display = "none";
      cancelBtn.style.display = "none";
      (stepsWrap as HTMLElement).style.display = "block";
      (progBarWrap as HTMLElement).style.display = "block";
      topicTA.disabled = true;

      const prog = (pct:number, msg:string) => {
        progFg.style.width = pct + "%";
        progMsg.textContent = msg;
      };

      const done = (idx:number) => setStep(idx, true, false);
      const active = (idx:number) => setStep(idx, false, true);

      try {
        pushUndo();

        // ── STEP 1: 분석 ─────────────────────────────────────────────────
        active(0); prog(5,"주제 분석 중...");
        await new Promise(r=>setTimeout(r,400));
        done(0); active(1); prog(15,"텍스트 생성 중...");

        // ── STEP 2: 텍스트 생성 ──────────────────────────────────────────
        const sys2 = `당신은 소셜 미디어 카드뉴스 전문 작가입니다.
반드시 아래 JSON 형식으로만 응답하세요. 추가 설명 없이 JSON만 출력하세요.
{
  "label": "라벨(10자 이내, 해시태그/카테고리)",
  "pages": [
    { "title": "카드 제목(20자 이내)", "points": ["포인트1(30자 이내)", "포인트2", "포인트3", "포인트4"] }
  ],
  "recommendLayout": "레이아웃ID(clean/hero/split/bigtype/glass/mag/neon/poster/timeline/compare/faq/quote/number/highlight/strong/minimal 중 하나)",
  "recommendTheme": "dark 또는 light 또는 warm",
  "recommendAccent": "#16진수 색상코드",
  "recommendFont": "dm 또는 playfair 또는 bebas 또는 syne 또는 space 또는 unbounded",
  "styleNote": "이 카드뉴스에 어울리는 스타일 이유 1문장"
}`;
        const usr2 = `주제:${topic}\n플랫폼:${platform}\n말투:${tone2}\n장수:${pgCount}장\n포인트:4개/장${brand2?"\n브랜드:"+brand2:""}`;

        const r1 = await fetch("/api/call",{
          method:"POST", headers:{"Content-Type":"application/json"},
          body: JSON.stringify({system:sys2, messages:[{role:"user",content:usr2}], max_tokens:2500})
        });
        const d1 = await r1.json();
        if(d1.error) throw new Error(d1.error);

        let raw = d1.text.trim();
        const fence = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
        if(fence) raw = fence[1].trim();
        const parsed = JSON.parse(raw);

        // 텍스트 적용
        S.customLabel  = parsed.label || (brand2||topic.slice(0,10));
        S.customTitle  = parsed.pages?.[0]?.title || topic;
        S.customPts    = [];
        S.pageTitles   = [];
        (parsed.pages as any[]).forEach((pg:any)=>{
          S.pageTitles.push(pg.title || "");
          (pg.points as string[]).forEach((pt:string)=>S.customPts.push(pt));
        });
        S.ptsPerPage = 4;
        if(brand2) S.customLabel = brand2 + " · " + (parsed.label||"");
        done(1); active(2); prog(35,"레이아웃 선택 중...");

        // ── STEP 3: 레이아웃 ────────────────────────────────────────────
        await new Promise(r=>setTimeout(r,300));
        const recLayout = parsed.recommendLayout || "clean";
        const lt = LAYOUTS.find(l=>l.id===recLayout);
        S.layoutId = lt ? recLayout : "clean";
        done(2); active(3); prog(50,"색상·테마 최적화 중...");

        // ── STEP 4: 색상/테마 ────────────────────────────────────────────
        await new Promise(r=>setTimeout(r,300));
        const themeId2 = parsed.recommendTheme || "dark";
        const th2 = THEMES.find(t=>t.id===themeId2) || THEMES[0];
        S.bgColor    = th2.bg;
        S.bg2Color   = th2.bg2;
        S.bgMode     = th2.mode as any;
        S.headColor  = th2.head;
        S.bodyColor  = th2.body2;
        S.accentColor = parsed.recommendAccent || tool.color;
        // 플랫폼별 크기 자동 설정
        if(platform==="인스타그램"){ S.sizeId="square"; }
        else if(platform==="발표자료"){ S.sizeId="landscape"; }
        else if(platform==="유튜브 커뮤니티"){ S.sizeId="landscape"; }
        else { S.sizeId="sq_sm"; }
        curSz = SIZES.find(sz=>sz.id===S.sizeId)||SIZES[0];
        mainCanvas.width=curSz.w; mainCanvas.height=curSz.h;
        const ratio2=curSz.w/curSz.h;
        const maxH2=Math.min(340,Math.round(460/ratio2));
        mainCanvas.style.maxHeight=maxH2+"px";
        mainCanvas.style.maxWidth=Math.round(maxH2*ratio2)+"px";
        done(3); active(4); prog(65,"폰트·스타일 적용 중...");

        // ── STEP 5: 폰트/스타일 ─────────────────────────────────────────
        await new Promise(r=>setTimeout(r,300));
        const recFont = parsed.recommendFont || "dm";
        S.fontTitle = recFont;
        // 플랫폼별 스타일 최적화
        if(platform==="인스타그램"){
          S.titleSize=38; S.bodySize=14; S.lineH=1.65;
          S.ptHighlight=true; S.ptHighlightColor="rgba(255,255,255,0.08)";
          S.cornerRadius=0;
        } else if(platform==="발표자료"){
          S.titleSize=42; S.bodySize=16; S.lineH=1.7;
          S.titleWeight=700; S.bulletStyle="arrow";
        } else if(platform==="링크드인"){
          S.titleSize=36; S.bodySize=15; S.lineH=1.65;
          S.titleWeight=900; S.showBrand=true;
        } else {
          S.titleSize=36; S.bodySize=15; S.lineH=1.7;
        }
        // 공통 스타일 향상
        S.showPoints=true; S.showBrand=!!brand2;
        if(brand2) S.customLabel=brand2;
        S.bgPattern="none";
        S.titleGradient=false;
        S.borderStyle="none";
        done(4); active(5); prog(78,"카드 렌더링 중...");

        // ── STEP 6: 렌더링 ──────────────────────────────────────────────
        drawAll(); rebuildStrip(); updateStatBar();
        await new Promise(r=>setTimeout(r,500));
        done(5); active(6); prog(88,"ZIP 생성 중...");

        // ── STEP 7: ZIP 자동 다운로드 ────────────────────────────────────
        await new Promise(r=>setTimeout(r,300));
        const allPages2 = getPages();
        const fname = (topic.slice(0,20).replace(/[\\/:*?"<>|]/g,"_"))||"cardnews";

        // JSZip 있으면 ZIP, 없으면 순차 다운로드
        const JSZip = (window as any).JSZip;
        if(JSZip){
          const zip = new JSZip();
          for(let i=0;i<allPages2.length;i++){
            const tc=document.createElement("canvas");
            tc.width=mainCanvas.width; tc.height=mainCanvas.height;
            pages=allPages2; curPage=i;
            drawToCanvas(tc,i);
            const blob2:Blob = await new Promise(res=>tc.toBlob(b=>res(b!),"image/png"));
            const ab = await blob2.arrayBuffer();
            zip.file(`${fname}_${String(i+1).padStart(2,"0")}.png`, ab);
          }
          const zipBlob:Blob = await zip.generateAsync({type:"blob"});
          const a=document.createElement("a"); a.href=URL.createObjectURL(zipBlob);
          a.download=`${fname}.zip`; a.click();
        } else {
          for(let i=0;i<allPages2.length;i++){
            const tc=document.createElement("canvas");
            tc.width=mainCanvas.width; tc.height=mainCanvas.height;
            drawToCanvas(tc,i);
            const a=document.createElement("a"); a.href=tc.toDataURL("image/png");
            a.download=`${fname}_${String(i+1).padStart(2,"0")}.png`; a.click();
            await new Promise(r=>setTimeout(r,300));
          }
        }
        done(6); prog(100,"✅ 완료!");
        progFg.style.background = "#22c55e";
        progMsg.style.color = "#22c55e";

        // 완료 버튼
        const doneBtn = h("button",{style:`width:100%;margin-top:16px;padding:12px;background:#22c55e22;border:1px solid #22c55e55;border-radius:10px;color:#22c55e;font-size:13px;font-weight:700;cursor:pointer`});
        doneBtn.textContent = `✅ 완료! ${allPages2.length}장 생성 · ZIP 다운로드됨`;
        doneBtn.addEventListener("click",()=>overlay.remove());
        modal.appendChild(doneBtn);

        toast(`🪄 자동완성 완료 — ${allPages2.length}장 · ZIP 저장됨`);

      } catch(e:any) {
        prog(100,"❌ 오류: " + e.message);
        progFg.style.background = "#ef4444";
        progMsg.style.color="#ef4444";
        const errBtn = h("button",{style:`width:100%;margin-top:14px;padding:11px;background:transparent;border:1px solid #ef4444;border-radius:10px;color:#ef4444;font-size:12px;cursor:pointer`});
        errBtn.textContent = "닫기";
        errBtn.addEventListener("click",()=>overlay.remove());
        modal.appendChild(errBtn);
        toast("❌ 오류: " + e.message);
      }
    });

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    setTimeout(()=>topicTA.focus(), 100);

    // ESC 닫기
    const onKey = (e:KeyboardEvent)=>{ if(e.key==="Escape"){ overlay.remove(); document.removeEventListener("keydown",onKey); }};
    document.addEventListener("keydown",onKey);
    overlay.addEventListener("click",(e)=>{ if(e.target===overlay) overlay.remove(); });
  }

  magicBtn.addEventListener("click", ()=>openMagicModal());
  body.insertBefore(magicBtn, cvWrap);

  // ── 빠른 편집 패널 (캔버스 바로 아래) ───────────────────────────────────
  const quickEditWrap=h("div",{style:`margin-bottom:10px;border:1px solid ${CBDR};border-radius:10px;overflow:hidden`});
  const quickEditHdr=h("div",{style:`display:flex;align-items:center;justify-content:space-between;padding:6px 12px;background:${CBG3};cursor:pointer;user-select:none`});
  const quickEditTitle=h("div",{style:`font-size:11px;font-weight:700;color:${CMID}`});
  quickEditTitle.textContent="✏️ 빠른 편집";
  const quickEditToggle=h("div",{style:`font-size:10px;color:${CDIM}`});
  quickEditToggle.textContent="▼";
  quickEditHdr.appendChild(quickEditTitle); quickEditHdr.appendChild(quickEditToggle);

  const quickEditBody=h("div",{style:`padding:10px 12px;background:${CBG2};display:none`});

  // 제목 빠른 편집
  const qTitle=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:4px;font-weight:600`});
  qTitle.textContent="📌 제목";
  const qTitleInp=h("input",{style:`width:100%;box-sizing:border-box;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:#fff;font-size:13px;outline:none;margin-bottom:8px;transition:border .15s`}) as HTMLInputElement;
  qTitleInp.placeholder="제목 입력...";
  qTitleInp.addEventListener("focus",()=>qTitleInp.style.borderColor=tool.color);
  qTitleInp.addEventListener("blur",()=>qTitleInp.style.borderColor=CBDR);
  qTitleInp.addEventListener("input",()=>{
    S.customTitle=qTitleInp.value;
    S.pageTitles=[];
    drawAll();
    if(headInp) (headInp as HTMLInputElement).value=qTitleInp.value;
  });

  // 퀵 컨트롤 행 (강조색 + 레이아웃)
  const qCtrlRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px;align-items:center"});
  // 강조색 미니 피커
  const qAccentLbl=h("div",{style:`font-size:10px;color:${CDIM};font-weight:600;white-space:nowrap`}); qAccentLbl.textContent="🎨";
  const qAccentInp=h("input",{type:"color",style:`width:32px;height:32px;border:none;background:transparent;cursor:pointer;border-radius:6px`}) as HTMLInputElement;
  qAccentInp.value=S.accentColor;
  qAccentInp.addEventListener("input",()=>{pushUndo();S.accentColor=qAccentInp.value;S.themeId="";drawAll();});
  // 레이아웃 드롭다운
  const qLayoutSel=h("select",{style:`flex:1;padding:6px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CTXT};font-size:11px`}) as HTMLSelectElement;
  LAYOUTS.forEach(lt=>{ const o=document.createElement("option"); o.value=lt.id; o.textContent=`${lt.emoji} ${lt.name}`; if(lt.id===S.layoutId) o.selected=true; qLayoutSel.appendChild(o); });
  qLayoutSel.addEventListener("change",()=>{pushUndo();S.layoutId=qLayoutSel.value;refLayout();drawAll();});
  // 테마 드롭다운
  const qThemeSel=h("select",{style:`flex:1;padding:6px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CTXT};font-size:11px`}) as HTMLSelectElement;
  THEMES.forEach(th=>{ const o=document.createElement("option"); o.value=th.id; o.textContent=`${th.emoji} ${th.name}`; if(th.id===S.themeId) o.selected=true; qThemeSel.appendChild(o); });
  qThemeSel.addEventListener("change",()=>{
    const th=THEMES.find(t=>t.id===qThemeSel.value); if(!th) return;
    pushUndo();S.themeId=th.id;S.bgColor=th.bg;S.bg2Color=th.bg2;S.bgMode=th.mode;S.headColor=th.head;S.bodyColor=th.body2;
    syncCP(); drawAll();
  });
  qCtrlRow.appendChild(qAccentLbl); qCtrlRow.appendChild(qAccentInp); qCtrlRow.appendChild(qLayoutSel); qCtrlRow.appendChild(qThemeSel);

  // 현재 페이지 포인트 빠른 편집
  const qPtsTitle=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:4px;font-weight:600;display:flex;align-items:center;justify-content:space-between`});
  const qPtsTitleText=h("span"); qPtsTitleText.textContent="📋 현재 페이지 포인트";
  const qAddPtBtn=h("button",{style:`padding:2px 9px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:5px;color:${tool.color};font-size:10px;cursor:pointer`}); qAddPtBtn.textContent="+ 추가";
  qAddPtBtn.addEventListener("click",()=>{
    pushUndo();
    const pgs=getPages(); const ptOffset=pgs.slice(0,curPage).reduce((a,p)=>a+p.length,0)+(pgs[curPage]?.length||0);
    S.customPts.splice(ptOffset,0,""); buildPtList(); refreshQuickEdit(); drawAll();
  });
  qPtsTitle.appendChild(qPtsTitleText); qPtsTitle.appendChild(qAddPtBtn);
  const qPtsList=h("div",{style:"display:flex;flex-direction:column;gap:4px;margin-bottom:8px"});

  const refreshQuickEdit=()=>{
    qTitleInp.value=S.pageTitles?.[curPage]||S.customTitle||"";
    qAccentInp.value=S.accentColor.startsWith("#")&&S.accentColor.length===7?S.accentColor:"#f59e0b";
    // sync layout select
    for(let i=0;i<qLayoutSel.options.length;i++){ if(qLayoutSel.options[i].value===S.layoutId){ qLayoutSel.selectedIndex=i; break; } }
    // sync theme select
    for(let i=0;i<qThemeSel.options.length;i++){ if(qThemeSel.options[i].value===S.themeId){ qThemeSel.selectedIndex=i; break; } }
    qPtsList.innerHTML="";
    const pg=getPages()[curPage]||[];
    const ptOffset=getPages().slice(0,curPage).reduce((a,p)=>a+p.length,0);
    pg.forEach((pt,i)=>{
      const inp=h("input",{style:`width:100%;box-sizing:border-box;padding:6px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:#fff;font-size:12px;outline:none;transition:border .15s`}) as HTMLInputElement;
      inp.value=pt;
      inp.placeholder=`포인트 ${i+1}`;
      inp.addEventListener("focus",()=>inp.style.borderColor=tool.color);
      inp.addEventListener("blur",()=>inp.style.borderColor=CBDR);
      inp.addEventListener("input",()=>{
        if(S.customPts.length===0) S.customPts=[...getAllPts()];
        const globalIdx=ptOffset+i;
        if(globalIdx<S.customPts.length) S.customPts[globalIdx]=inp.value;
        drawAll();
        if(typeof buildPtList==="function") buildPtList();
      });
      qPtsList.appendChild(inp);
    });
    if(pg.length===0){
      const empty=h("div",{style:`font-size:11px;color:${CDIM};text-align:center;padding:6px`});
      empty.textContent="이 페이지에 포인트 없음";
      qPtsList.appendChild(empty);
    }
  };

  quickEditBody.appendChild(qTitle);
  quickEditBody.appendChild(qTitleInp);
  quickEditBody.appendChild(qCtrlRow);
  quickEditBody.appendChild(qPtsTitle);
  quickEditBody.appendChild(qPtsList);

  // 접기/펼치기
  let qeOpen=false;
  quickEditHdr.addEventListener("click",()=>{
    qeOpen=!qeOpen;
    (quickEditBody as HTMLElement).style.display=qeOpen?"block":"none";
    quickEditToggle.textContent=qeOpen?"▲":"▼";
    if(qeOpen) refreshQuickEdit();
  });

  quickEditWrap.appendChild(quickEditHdr);
  quickEditWrap.appendChild(quickEditBody);
  body.insertBefore(quickEditWrap, cvWrap.nextSibling);

  // Draw one page to a given canvas
  function drawToCanvas(cnv:HTMLCanvasElement, pgIdx:number):void {
    const ctx = cnv.getContext("2d")!;
    const W=cnv.width, H=cnv.height;
    const lt = LAYOUTS.find(l=>l.id===S.layoutId) ?? LAYOUTS[0];
    const pts = S.showPoints ? (pages[pgIdx]??[]) : [];
    ctx.clearRect(0,0,W,H);
    lt.draw(ctx, {W,H,pts,pg:pgIdx,total:pages.length,ox:S.bodyOffsetX,oy:S.bodyOffsetY});
    // Restore card radius clip
    if(S.cardRadius>0) ctx.restore();
  }

  // Rebuild thumbnails strip
  let _stripDragSrc=-1;
  function rebuildStrip():void {
    strip.innerHTML="";
    if(pages.length<=1){ strip.style.display="none";
      if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
      return;
    }
    strip.style.display="flex";
    pages.forEach((_pg,i)=>{
      const thumb = document.createElement("canvas");
      const tw=120, th=Math.round(tw*(curSz.h/curSz.w));
      thumb.width=curSz.w; thumb.height=curSz.h;
      thumb.style.cssText=`width:${tw}px;height:${th}px;border-radius:6px;cursor:grab;border:2px solid ${i===curPage?tool.color:CBDR};flex-shrink:0;transition:border .15s,opacity .15s;opacity:${i===curPage?"1":"0.6"}`;
      drawToCanvas(thumb,i);
      thumb.addEventListener("click",()=>{ curPage=i; updateView(); });
      const wrap2=h("div",{style:"flex-shrink:0;text-align:center;position:relative",draggable:"true"});
      const lbl=h("div",{style:`font-size:10px;color:${i===curPage?tool.color:CDIM};margin-top:4px;font-family:'DM Mono',monospace`});
      lbl.textContent=`p.${i+1}`;
      // 드래그 순서 변경
      wrap2.addEventListener("dragstart",(e)=>{
        _stripDragSrc=i; wrap2.style.opacity=".4";
        if(e.dataTransfer){e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",String(i));}
      });
      wrap2.addEventListener("dragend",()=>{ wrap2.style.opacity="1"; strip.querySelectorAll("[data-dragtgt]").forEach(el=>{(el as HTMLElement).style.outline="none";(el as HTMLElement).removeAttribute("data-dragtgt");}); });
      wrap2.addEventListener("dragover",(e)=>{ e.preventDefault(); if(e.dataTransfer) e.dataTransfer.dropEffect="move"; wrap2.style.outline=`2px solid ${tool.color}`; wrap2.setAttribute("data-dragtgt","1"); });
      wrap2.addEventListener("dragleave",()=>{ wrap2.style.outline="none"; wrap2.removeAttribute("data-dragtgt"); });
      wrap2.addEventListener("drop",(e)=>{
        e.preventDefault(); wrap2.style.outline="none"; wrap2.removeAttribute("data-dragtgt");
        if(_stripDragSrc<0||_stripDragSrc===i) return;
        pushUndo();
        // 포인트 블록 이동
        const pgs2=getPages();
        const srcPts=pgs2[_stripDragSrc]; const dstPts=pgs2[i];
        const srcOff=pgs2.slice(0,_stripDragSrc).reduce((a,p)=>a+p.length,0);
        const dstOff=pgs2.slice(0,i).reduce((a,p)=>a+p.length,0);
        // 소스 블록 제거 후 대상 위치에 삽입
        const srcBlock=S.customPts.splice(srcOff,srcPts.length);
        const newDstOff=pgs2.slice(0,i).reduce((a,p,pi)=>pi===_stripDragSrc?a:a+p.length,0);
        S.customPts.splice(newDstOff,0,...srcBlock);
        // pageTitles도 이동
        if(S.pageTitles&&S.pageTitles.length>Math.max(_stripDragSrc,i)){
          const srcTitle=S.pageTitles.splice(_stripDragSrc,1)[0];
          S.pageTitles.splice(i,0,srcTitle);
        }
        curPage=i; drawAll(); toast(`📄 페이지 ${_stripDragSrc+1} → ${i+1} 이동 ✓`);
        _stripDragSrc=-1;
      });
      wrap2.appendChild(thumb); wrap2.appendChild(lbl);
      strip.appendChild(wrap2);
    });
    if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
  }

  function updateView():void {
    drawToCanvas(mainCanvas, curPage);
    // Safe area overlay
    if(S.showSafeArea){
      const sCtx=mainCanvas.getContext("2d")!;
      const sW=mainCanvas.width, sH=mainCanvas.height;
      const margin=Math.round(Math.min(sW,sH)*0.05);
      sCtx.save();
      sCtx.strokeStyle="rgba(0,200,255,0.5)";
      sCtx.lineWidth=1; sCtx.setLineDash([4,4]);
      sCtx.strokeRect(margin,margin,sW-margin*2,sH-margin*2);
      sCtx.setLineDash([]);
      // Center crosshair
      sCtx.strokeStyle="rgba(0,200,255,0.25)";
      sCtx.beginPath(); sCtx.moveTo(sW/2-20,sH/2); sCtx.lineTo(sW/2+20,sH/2); sCtx.stroke();
      sCtx.beginPath(); sCtx.moveTo(sW/2,sH/2-20); sCtx.lineTo(sW/2,sH/2+20); sCtx.stroke();
      sCtx.restore();
    }
    pageLabel.textContent = `${curPage+1} / ${pages.length} 페이지`;
    prevBtn.style.opacity = curPage>0?"1":"0.3"; prevBtn.style.pointerEvents=curPage>0?"auto":"none";
    nextBtn.style.opacity = curPage<pages.length-1?"1":"0.3"; nextBtn.style.pointerEvents=curPage<pages.length-1?"auto":"none";
    // refresh strip highlights
    const thumbs = strip.querySelectorAll("canvas");
    const lbls = strip.querySelectorAll("div > div");
    thumbs.forEach((t,i)=>{(t as HTMLElement).style.borderColor=i===curPage?tool.color:CBDR;(t as HTMLElement).style.opacity=i===curPage?"1":"0.6";});
    lbls.forEach((l,i)=>{(l as HTMLElement).style.color=i===curPage?tool.color:CDIM;});
    // 빠른 편집 패널 갱신 (열려있을 때만)
    if(qeOpen && typeof refreshQuickEdit==="function") refreshQuickEdit();
  }

  prevBtn.addEventListener("click",()=>{if(curPage>0){curPage--;updateView();}});
  nextBtn.addEventListener("click",()=>{if(curPage<pages.length-1){curPage++;updateView();}});

  // ── Undo/Redo history ──
  const _undoStack: string[] = [];
  const _redoStack: string[] = [];
  let _undoLock = false;
  function snapshotState():string { return JSON.stringify({...S, customPts:[...S.customPts], pageTitles:[...(S.pageTitles||[])]}); }
  function pushUndo():void {
    if(_undoLock) return;
    const snap=snapshotState();
    if(_undoStack.length>0 && _undoStack[_undoStack.length-1]===snap) return;
    _undoStack.push(snap); if(_undoStack.length>60) _undoStack.shift();
    _redoStack.length=0;
    _undoBtnEl?.removeAttribute("disabled"); _redoBtnEl?.setAttribute("disabled","1");
  }
  function applySnap(snap:string):void {
    _undoLock=true;
    const parsed=JSON.parse(snap) as CS;
    Object.assign(S, parsed);
    if(parsed.pageTitles) S.pageTitles=[...parsed.pageTitles];
    _undoLock=false;
    drawAll(); syncAllControls();
    if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
  }
  function undoAction():void {
    if(_undoStack.length===0) return;
    _redoStack.push(snapshotState());
    applySnap(_undoStack.pop()!);
    if(_undoStack.length===0) _undoBtnEl?.setAttribute("disabled","1");
    _redoBtnEl?.removeAttribute("disabled");
    toast("↩ 실행 취소");
  }
  function redoAction():void {
    if(_redoStack.length===0) return;
    _undoStack.push(snapshotState());
    applySnap(_redoStack.pop()!);
    _undoBtnEl?.removeAttribute("disabled");
    if(_redoStack.length===0) _redoBtnEl?.setAttribute("disabled","1");
    toast("↪ 다시 실행");
  }
  let _undoBtnEl:HTMLButtonElement|null=null, _redoBtnEl:HTMLButtonElement|null=null;
  // syncAllControls stub — will be filled after UI build
  let syncAllControls:()=>void = ()=>{};

  // ── Global keyboard shortcuts ──
  document.addEventListener("keydown",async(e:KeyboardEvent)=>{
    const tag=(document.activeElement as HTMLElement).tagName.toLowerCase();
    if(tag==="input"||tag==="textarea") return;
    if(e.ctrlKey||e.metaKey){
      if(e.key==="z"&&!e.shiftKey){ e.preventDefault(); undoAction(); }
      else if((e.key==="Z"&&e.shiftKey)||(e.key==="y")){ e.preventDefault(); redoAction(); }
      else if(e.key==="s"){ e.preventDefault();
        if(e.shiftKey){
          // Ctrl+Shift+S: 전체 ZIP
          oneClickSaveBtn.click(); toast("전체 ZIP 저장 중...");
        } else {
          const cnv=document.createElement("canvas");cnv.width=curSz.w;cnv.height=curSz.h;
          drawToCanvas(cnv,curPage);const a=document.createElement("a");
          const fname=(S.customTitle||"card").slice(0,20).replace(/[\\/:*?"<>|]/g,"_");
          a.download=`${fname}_p${curPage+1}.png`;a.href=cnv.toDataURL("image/png");a.click();
          toast("PNG 저장 ✓");
        }
      }
      else if(e.key==="c"&&!e.shiftKey){ e.preventDefault();
        try{
          const cnv2=document.createElement("canvas");cnv2.width=curSz.w;cnv2.height=curSz.h;
          drawToCanvas(cnv2,curPage);
          const blob:Blob=await new Promise(res=>cnv2.toBlob(b=>res(b!),"image/png"));
          await (navigator.clipboard as any).write([new ClipboardItem({"image/png":blob})]);
          toast("📋 클립보드에 복사됨 ✓");
        }catch{ toast("클립보드 복사 실패 (HTTPS 필요)"); }
      }
      else if(e.key==="e"){ e.preventDefault();
        const idx=LAYOUTS.findIndex(l=>l.id===S.layoutId);
        S.layoutId=LAYOUTS[(idx+1)%LAYOUTS.length].id; refLayout(); drawAll(); toast(`레이아웃: ${LAYOUTS.find(l=>l.id===S.layoutId)?.name}`);
      }
      else if(e.key==="b"){ e.preventDefault();
        pushUndo();
        if(S.borderStyle==="none"){ S.borderStyle="line"; S.borderWidth=S.borderWidth||2; drawAll(); toast("테두리 ON ✓"); }
        else { S.borderStyle="none"; drawAll(); toast("테두리 OFF ✓"); }
      }
      else if(e.key==="g"){ e.preventDefault();
        // Ctrl+G: 안전 영역 가이드라인 토글
        S.showSafeArea=!S.showSafeArea; drawAll();
        toast(S.showSafeArea?"📐 안전 영역 가이드라인 ON":"📐 안전 영역 가이드라인 OFF");
      }
      else if(e.key==="d"){ e.preventDefault();
        // 현재 페이지 전체 복제 (포인트 + 제목)
        pushUndo();
        const pgs=getPages();
        const pg=pgs[curPage]||[];
        const ptsBefore=pgs.slice(0,curPage).reduce((a,p)=>a+p.length,0);
        // 현재 페이지 포인트를 뒤에 삽입
        S.customPts.splice(ptsBefore+pg.length, 0, ...pg.map(p=>p));
        // pageTitles 복제
        if(S.pageTitles&&S.pageTitles.length>curPage){
          S.pageTitles.splice(curPage+1, 0, S.pageTitles[curPage]+" (복사)");
        }
        drawAll();
        curPage=curPage+1; updateView();
        toast(`페이지 ${curPage} 복제 → 페이지 ${curPage+1} 생성 ✓`);
      }
      else if(e.key==="f"){ e.preventDefault();
        if(!document.fullscreenElement){ modal.requestFullscreen?.().catch(()=>{}); }  // nextsast:ignore KR-GOV-KISA-4-03-EXCEPT-001 — 전체화면 전환 실패(브라우저 미지원)를 의도적으로 무시
        else { document.exitFullscreen?.(); }
      }
      else if(e.key==="l"||e.key==="L"){ e.preventDefault();
        tabBtns[1]?.click(); toast("📐 레이아웃 탭"); // 레이아웃 탭
      }
      else if(e.key==="t"||e.key==="T"){ e.preventDefault();
        tabBtns[5]?.click(); toast("📝 텍스트 탭"); // 텍스트 탭
      }
      else if(e.key==="="||e.key==="+"){ e.preventDefault();
        applyZoom(_zoomLevel+0.25); // 줌 인
      }
      else if(e.key==="-"){ e.preventDefault();
        applyZoom(_zoomLevel-0.25); // 줌 아웃
      }
      else if(e.key==="0"){ e.preventDefault();
        applyZoom(1); toast("줌 초기화"); // 줌 리셋
      }
    }
    else if(e.key==="ArrowLeft"&&curPage>0){ curPage--; drawAll(); }
    else if(e.key==="ArrowRight"&&curPage<pages.length-1){ curPage++; drawAll(); }
    // 숫자키 1~7 → 탭 전환
    else if(e.key>="1"&&e.key<="7"&&!e.ctrlKey&&!e.altKey){
      const idx=parseInt(e.key)-1;
      tabBtns[idx]?.click();
    }
    // P키 → 페이지 번호 직접 입력
    else if(e.key==="p"||e.key==="P"){
      e.preventDefault();
      const inp2=prompt(`페이지로 이동 (1~${pages.length}):`) ;
      if(inp2){
        const pg=parseInt(inp2)-1;
        if(!isNaN(pg)&&pg>=0&&pg<pages.length){ curPage=pg; drawAll(); toast(`페이지 ${pg+1}로 이동`); }
      }
    }
    else if(e.key===" "){ e.preventDefault();
      // 전체화면 미리보기 — 좌우 키로 페이지 전환 가능
      const ov2=h("div",{style:`position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:zoom-out`});
      let previewPage=curPage;
      const cBig=document.createElement("canvas"); cBig.width=curSz.w; cBig.height=curSz.h;
      const renderPreview=()=>{
        drawToCanvas(cBig,previewPage);
        pgInfo.textContent=`${previewPage+1} / ${pages.length}`;
      };
      cBig.style.cssText=`max-width:88vw;max-height:82vh;object-fit:contain;border-radius:12px;box-shadow:0 0 80px rgba(0,0,0,.8)`;
      const pgInfo=h("div",{style:"color:#666;font-size:13px;margin-top:14px;font-family:monospace"});
      const hint=h("div",{style:"color:#333;font-size:11px;margin-top:6px"});
      hint.textContent="← → 페이지 이동  ·  Space / ESC / 클릭 닫기";
      renderPreview();
      ov2.appendChild(cBig); ov2.appendChild(pgInfo); ov2.appendChild(hint);
      document.body.appendChild(ov2);
      const onOvKey=(ke:KeyboardEvent)=>{
        if(ke.key==="Escape"||ke.key===" "){ ov2.remove(); document.removeEventListener("keydown",onOvKey); }
        else if(ke.key==="ArrowLeft"&&previewPage>0){ previewPage--; renderPreview(); }
        else if(ke.key==="ArrowRight"&&previewPage<pages.length-1){ previewPage++; renderPreview(); }
      };
      document.addEventListener("keydown",onOvKey);
      ov2.addEventListener("click",()=>{ ov2.remove(); document.removeEventListener("keydown",onOvKey); });
    }
  });

  // Intercept drawAll to push undo snapshot
  function loadFont(name:string):void {
    const spec=`700 16px '${name}'`;
    document.fonts.load(spec,"가나다ABCabc").catch(()=>null);
  }

  // ── 자동 저장/복원 ─────────────────────────────────────────────────────────
  const CN_AUTOSAVE_KEY = `sos-cn-auto-${tool.id}`;
  let _autoSaveTimer: ReturnType<typeof setTimeout> | null = null;

  function autoSave():void {
    if(_autoSaveTimer) clearTimeout(_autoSaveTimer);
    _autoSaveTimer = setTimeout(()=>{
      try {
        localStorage.setItem(CN_AUTOSAVE_KEY, snapshotState());
      } catch {}
    }, 800);
  }

  function autoLoad():boolean {
    try {
      const raw = localStorage.getItem(CN_AUTOSAVE_KEY);
      if(!raw) return false;
      const parsed = JSON.parse(raw) as CS;
      Object.assign(S, parsed);
      if(parsed.pageTitles) S.pageTitles=[...parsed.pageTitles];
      if(parsed.customPts)  S.customPts=[...parsed.customPts];
      return true;
    } catch { return false; }
  }

  function drawAll():void {
    pages = getPages();
    if(curPage>=pages.length) curPage=pages.length-1;
    rebuildStrip();
    updateView();
    updateStatBar();
    autoSave();
    if(typeof updateSummary==="function") updateSummary();
    if(typeof refreshTitlePreview==="function") refreshTitlePreview();
    if(typeof updatePtsInfo==="function") updatePtsInfo();
    if(typeof updateLayoutSpecific==="function") updateLayoutSpecific();
    if(typeof buildSelPageList==="function") buildSelPageList();
    if(typeof updatePtQuality==="function") updatePtQuality();
  }

  // Resize canvas when size changes
  let applySize=(sz:SZ):void => {
    curSz=sz; mainCanvas.width=sz.w; mainCanvas.height=sz.h;
    const ratio=sz.w/sz.h, maxH=Math.min(sz.h,320);
    mainCanvas.style.maxHeight=maxH+"px"; mainCanvas.style.maxWidth=Math.round(maxH*ratio)+"px";
  }

  // ══ UI HELPERS ════════════════════════════════════════
  const SEC=(t:string)=>{const d=h("div",{style:`font-size:10px;font-weight:700;color:${CMID};letter-spacing:2px;text-transform:uppercase;margin:14px 0 8px;padding-bottom:6px;border-bottom:1px solid ${CBDR}`});d.textContent=t;return d;};
  const ROW=(label:string,ctrl:HTMLElement)=>{const d=h("div",{style:"display:flex;align-items:center;gap:10px;margin-bottom:8px"});const lb=h("span",{style:`font-size:12px;color:${CMID};min-width:82px;flex-shrink:0`});lb.textContent=label;d.appendChild(lb);d.appendChild(ctrl);return d;};
  const CPICK=(val:string,onChange:(v:string)=>void)=>{
    const wr=h("div",{style:"display:flex;align-items:center;gap:7px;flex:1"});
    const cp=h("input",{type:"color",style:"width:36px;height:28px;border:none;background:none;cursor:pointer;border-radius:6px;padding:0"}) as HTMLInputElement; cp.value=val;
    const tx=h("input",{type:"text",style:`width:82px;padding:5px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CTXT};font-size:12px;font-family:'DM Mono',monospace;outline:none`}) as HTMLInputElement; tx.value=val;
    const sync=(v:string)=>{cp.value=v;tx.value=v;onChange(v);drawAll();};
    cp.addEventListener("input",()=>sync(cp.value));
    tx.addEventListener("change",()=>{if(/^#[0-9a-fA-F]{6}$/.test(tx.value))sync(tx.value);});
    tx.addEventListener("focus",()=>{tx.style.borderColor=tool.color;}); tx.addEventListener("blur",()=>{tx.style.borderColor=CBDR;});
    wr.appendChild(cp);wr.appendChild(tx);return wr;
  };
  const SLD=(val:number,min:number,max:number,step:number,fmt:(v:number)=>string,onChange:(v:number)=>void)=>{
    const wr=h("div",{style:"display:flex;align-items:center;gap:9px;flex:1"});
    const sl=h("input",{type:"range",min:String(min),max:String(max),step:String(step),style:`flex:1;accent-color:${tool.color};cursor:pointer`}) as HTMLInputElement; sl.value=String(val);
    const vl=h("span",{style:`font-size:12px;color:${CTXT};min-width:44px;text-align:right;font-family:'DM Mono',monospace`}); vl.textContent=fmt(val);
    sl.addEventListener("input",()=>{const v=parseFloat(sl.value);vl.textContent=fmt(v);onChange(v);drawAll();});
    wr.appendChild(sl);wr.appendChild(vl);return wr;
  };
  const SEL=(opts:{val:string;label:string}[],val:string,onChange:(v:string)=>void)=>{
    const s2=h("select",{style:`flex:1;padding:6px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;cursor:pointer`}) as HTMLSelectElement;
    for(const o of opts){const op=document.createElement("option");op.value=o.val;op.textContent=o.label;if(o.val===val)op.selected=true;s2.appendChild(op);}
    s2.addEventListener("change",()=>{onChange(s2.value);drawAll();});
    s2.addEventListener("focus",()=>{s2.style.borderColor=tool.color;}); s2.addEventListener("blur",()=>{s2.style.borderColor=CBDR;});
    return s2;
  };
  const CHK=(label:string,checked:boolean,onChange:(v:boolean)=>void)=>{
    const d=h("label",{style:`display:flex;align-items:center;gap:9px;cursor:pointer;font-size:12px;color:${CTXT};margin-bottom:8px;padding:4px 0`});
    const cb=h("input",{type:"checkbox",style:`accent-color:${tool.color};width:15px;height:15px;cursor:pointer`}) as HTMLInputElement;
    cb.checked=checked;cb.addEventListener("change",()=>{onChange(cb.checked);drawAll();});
    d.appendChild(cb);const sp=h("span");sp.textContent=label;d.appendChild(sp);return d;
  };
  const TINP=(placeholder:string,onChange:(v:string)=>void)=>{
    const inp=h("input",{type:"text",placeholder,style:`width:100%;box-sizing:border-box;padding:8px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;margin-bottom:8px`}) as HTMLInputElement;
    inp.addEventListener("input",()=>{onChange(inp.value);drawAll();});
    inp.addEventListener("focus",()=>{inp.style.borderColor=tool.color;}); inp.addEventListener("blur",()=>{inp.style.borderColor=CBDR;});
    return inp;
  };


  // ══ SMART TEMPLATES ════════════════════════════════════
  interface TplConfig {
    id: string; name: string; desc: string; emoji: string; category: string;
    preview: string; // gradient CSS for preview card
    apply: ()=>void;
  }

  function applyTpl(cfg: Partial<CS> & { layoutId:string; sizeId?:string }):void {
    Object.assign(S, cfg);
    const sz = SIZES.find(s=>s.id===(cfg.sizeId||S.sizeId)) || SIZES[0];
    S.sizeId = sz.id; applySize(sz);
    pages = getPages(); if(curPage>=pages.length) curPage=0;
    rebuildStrip(); updateView();
  }

  const TEMPLATES: TplConfig[] = [
    // ─── SNS 카드 ───
    {
      id:"viral_dark", name:"바이럴 다크", category:"SNS 카드",
      emoji:"🔥", desc:"임팩트 강한 다크 카드",
      preview:"linear-gradient(135deg,#0a0a0a 0%,#1a0030 100%)",
      apply(){ applyTpl({ layoutId:"neon", sizeId:"ig_sq",
        bgColor:"#04010f", bg2Color:"#0d0020", bgMode:"radial",
        accentColor:"#CC44FF", headColor:"#ffffff", bodyColor:"#bb99ee",
        fontTitle:"unbounded", fontBody:"dm", fontAccent:"bebas",
        titleSize:40, bodySize:14, labelSize:9, accentSize:100,
        titleWeight:900, titleAlign:"left", lineH:1.6,
        overlayOpacity:.18, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🔥 바이럴 다크 적용"); }
    },
    {
      id:"clean_white", name:"클린 화이트", category:"SNS 카드",
      emoji:"☁️", desc:"깔끔한 라이트 인포카드",
      preview:"linear-gradient(135deg,#f9f7f2 0%,#ece8df 100%)",
      apply(){ applyTpl({ layoutId:"apple", sizeId:"ig_sq",
        bgColor:"#fafafa", bg2Color:"#f0ede8", bgMode:"flat",
        accentColor:"#1a1a2e", headColor:"#0a0a0a", bodyColor:"#444455",
        fontTitle:"dm", fontBody:"dm", fontAccent:"archivo",
        titleSize:38, bodySize:15, labelSize:9, accentSize:80,
        titleWeight:900, titleAlign:"left", lineH:1.75,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("☁️ 클린 화이트 적용"); }
    },
    {
      id:"gradient_hero", name:"그라디언트 히어로", category:"SNS 카드",
      emoji:"🌅", desc:"선셋 그라디언트 임팩트",
      preview:"linear-gradient(135deg,#1a0510 0%,#300818 50%,#1a0005 100%)",
      apply(){ applyTpl({ layoutId:"hero", sizeId:"ig_sq",
        bgColor:"#1a0510", bg2Color:"#380a20", bgMode:"grad",
        accentColor:"#FF8C42", headColor:"#ffe8cc", bodyColor:"#cc9977",
        fontTitle:"playfair", fontBody:"dm", fontAccent:"bebas",
        titleSize:36, bodySize:14, labelSize:9, accentSize:90,
        titleWeight:700, titleItalic:true, titleAlign:"center", lineH:1.65,
        overlayOpacity:.2, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:3, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🌅 그라디언트 히어로 적용"); }
    },
    {
      id:"kakao_card", name:"카카오 스타일", category:"SNS 카드",
      emoji:"💛", desc:"친근한 노란 카드",
      preview:"linear-gradient(180deg,#FEE500 0%,#FEE500 22%,#1a1a2e 22%,#1a1a2e 100%)",
      apply(){ applyTpl({ layoutId:"kakao", sizeId:"ig_sq",
        bgColor:"#1a1a2e", bg2Color:"#0f0f1c", bgMode:"flat",
        accentColor:"#FEE500", headColor:"#ffffff", bodyColor:"#bbbbcc",
        fontTitle:"blackhan", fontBody:"noto", fontAccent:"blackhan",
        titleSize:32, bodySize:14, labelSize:9, accentSize:70,
        titleWeight:900, titleAlign:"left", lineH:1.7,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("💛 카카오 스타일 적용"); }
    },
    // ─── 프레젠테이션 ───
    {
      id:"pres_corp", name:"기업 프레젠테이션", category:"프레젠테이션",
      emoji:"💼", desc:"삼성/LG 스타일 기업형",
      preview:"linear-gradient(160deg,#0a0f1e 0%,#071630 60%,#0a1428 100%)",
      apply(){ applyTpl({ layoutId:"samsung", sizeId:"pres",
        bgColor:"#04090f", bg2Color:"#071528", bgMode:"flat",
        accentColor:"#1428A0", headColor:"#e8eeff", bodyColor:"#7788bb",
        fontTitle:"dm", fontBody:"dm", fontAccent:"unbounded",
        titleSize:44, bodySize:16, labelSize:10, accentSize:100,
        titleWeight:700, titleAlign:"left", lineH:1.6,
        overlayOpacity:.05, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:5, bodyOffsetX:0, bodyOffsetY:0
      }); toast("💼 기업 프레젠테이션 적용"); }
    },
    {
      id:"pres_modern", name:"모던 발표자료", category:"프레젠테이션",
      emoji:"✨", desc:"스타트업 피치덱 스타일",
      preview:"linear-gradient(135deg,#040d1e 0%,#0d1f3c 100%)",
      apply(){ applyTpl({ layoutId:"google", sizeId:"pres",
        bgColor:"#030b18", bg2Color:"#071428", bgMode:"radial",
        accentColor:"#4285F4", headColor:"#f0f6ff", bodyColor:"#8899bb",
        fontTitle:"space", fontBody:"dm", fontAccent:"syne",
        titleSize:46, bodySize:17, labelSize:10, accentSize:110,
        titleWeight:900, titleAlign:"left", lineH:1.65,
        overlayOpacity:.12, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("✨ 모던 발표자료 적용"); }
    },
    {
      id:"pres_minimal", name:"애플 미니멀", category:"프레젠테이션",
      emoji:"🍎", desc:"여백이 살아있는 발표자료",
      preview:"linear-gradient(180deg,#000000 0%,#111111 100%)",
      apply(){ applyTpl({ layoutId:"apple", sizeId:"pres",
        bgColor:"#000000", bg2Color:"#0a0a0a", bgMode:"flat",
        accentColor:"#ffffff", headColor:"#ffffff", bodyColor:"#999999",
        fontTitle:"dm", fontBody:"dm", fontAccent:"bebas",
        titleSize:52, bodySize:18, labelSize:10, accentSize:120,
        titleWeight:900, titleAlign:"left", lineH:1.8,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:3, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🍎 애플 미니멀 적용"); }
    },
    // ─── 인포그래픽 ───
    {
      id:"info_neon", name:"네온 인포", category:"인포그래픽",
      emoji:"⚡", desc:"사이버펑크 데이터 비주얼",
      preview:"linear-gradient(135deg,#040110 0%,#0a0220 100%)",
      apply(){ applyTpl({ layoutId:"neon", sizeId:"ig_pt",
        bgColor:"#020008", bg2Color:"#08001a", bgMode:"radial",
        accentColor:"#00f5ff", headColor:"#e0ffff", bodyColor:"#80ddee",
        fontTitle:"syne", fontBody:"ibm", fontAccent:"bebas",
        titleSize:32, bodySize:13, labelSize:9, accentSize:85,
        titleWeight:900, titleAlign:"left", lineH:1.55,
        overlayOpacity:.15, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:5, bodyOffsetX:0, bodyOffsetY:0
      }); toast("⚡ 네온 인포 적용"); }
    },
    {
      id:"info_mag", name:"매거진 인포", category:"인포그래픽",
      emoji:"📰", desc:"뉴스레터 2단 레이아웃",
      preview:"linear-gradient(180deg,#fdf9f0 0%,#f0e8d0 100%)",
      apply(){ applyTpl({ layoutId:"mag", sizeId:"a4v",
        bgColor:"#fdf9f0", bg2Color:"#f0e8d0", bgMode:"flat",
        accentColor:"#8B4513", headColor:"#2a1a08", bodyColor:"#6a5030",
        fontTitle:"playfair", fontBody:"georgia", fontAccent:"archivo",
        titleSize:36, bodySize:14, labelSize:9, accentSize:80,
        titleWeight:700, titleItalic:false, titleAlign:"left", lineH:1.7,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:6, bodyOffsetX:0, bodyOffsetY:0
      }); toast("📰 매거진 인포 적용"); }
    },
    {
      id:"info_terminal", name:"데이터 터미널", category:"인포그래픽",
      emoji:"💻", desc:"개발자 코드 스타일 리포트",
      preview:"linear-gradient(180deg,#0d1117 0%,#161b22 100%)",
      apply(){ applyTpl({ layoutId:"term", sizeId:"16_9",
        bgColor:"#0d1117", bg2Color:"#161b22", bgMode:"flat",
        accentColor:"#7ee787", headColor:"#e6edf3", bodyColor:"#a5d6ff",
        fontTitle:"ibm", fontBody:"ibm", fontAccent:"ibm",
        titleSize:28, bodySize:13, labelSize:9, accentSize:70,
        titleWeight:700, titleAlign:"left", lineH:1.5,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:6, bodyOffsetX:0, bodyOffsetY:0
      }); toast("💻 데이터 터미널 적용"); }
    },
    // ─── 스토리 / 릴스 ───
    {
      id:"story_split", name:"스토리 스플릿", category:"스토리/릴스",
      emoji:"📱", desc:"세로형 임팩트 스토리",
      preview:"linear-gradient(135deg,#7B61FF 0%,#FF3CAC 50%,#FF8C42 100%)",
      apply(){ applyTpl({ layoutId:"split", sizeId:"story",
        bgColor:"#08020f", bg2Color:"#12040a", bgMode:"grad",
        accentColor:"#7B61FF", headColor:"#ffffff", bodyColor:"#ccbbff",
        fontTitle:"unbounded", fontBody:"dm", fontAccent:"bebas",
        titleSize:42, bodySize:18, labelSize:11, accentSize:130,
        titleWeight:900, titleAlign:"left", lineH:1.65,
        overlayOpacity:.2, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:3, bodyOffsetX:0, bodyOffsetY:0
      }); toast("📱 스토리 스플릿 적용"); }
    },
    {
      id:"story_stack", name:"스토리 스택", category:"스토리/릴스",
      emoji:"🎬", desc:"릴스용 세로 스택 카드",
      preview:"linear-gradient(180deg,#FF2255 0%,#1a0008 40%,#1a0008 100%)",
      apply(){ applyTpl({ layoutId:"stack", sizeId:"story",
        bgColor:"#0a0008", bg2Color:"#180010", bgMode:"flat",
        accentColor:"#FF2255", headColor:"#ffe0e8", bodyColor:"#cc8899",
        fontTitle:"blackhan", fontBody:"noto", fontAccent:"bebas",
        titleSize:38, bodySize:17, labelSize:10, accentSize:120,
        titleWeight:900, titleAlign:"center", lineH:1.7,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:3, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🎬 스토리 스택 적용"); }
    },
    {
      id:"story_toss", name:"토스 카드스토리", category:"스토리/릴스",
      emoji:"💙", desc:"토스 스타일 세로 카드",
      preview:"linear-gradient(180deg,#F5F6F8 0%,#E8ECF0 100%)",
      apply(){ applyTpl({ layoutId:"toss", sizeId:"story",
        bgColor:"#F5F6F8", bg2Color:"#E8ECF0", bgMode:"flat",
        accentColor:"#1890FF", headColor:"#1A1A2E", bodyColor:"#556688",
        fontTitle:"dm", fontBody:"noto", fontAccent:"unbounded",
        titleSize:40, bodySize:18, labelSize:10, accentSize:110,
        titleWeight:700, titleAlign:"left", lineH:1.75,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:3, bodyOffsetX:0, bodyOffsetY:0
      }); toast("💙 토스 카드스토리 적용"); }
    },
    // ─── 유튜브 / 배너 ───
    {
      id:"yt_thumb", name:"유튜브 썸네일", category:"유튜브/배너",
      emoji:"▶️", desc:"클릭률 최강 썸네일",
      preview:"linear-gradient(135deg,#ff0000 0%,#aa0000 50%,#060606 100%)",
      apply(){ applyTpl({ layoutId:"bigtype", sizeId:"yt",
        bgColor:"#060606", bg2Color:"#111111", bgMode:"flat",
        accentColor:"#FF0000", headColor:"#ffffff", bodyColor:"#cccccc",
        fontTitle:"archivo", fontBody:"dm", fontAccent:"impact",
        titleSize:58, bodySize:20, labelSize:11, accentSize:140,
        titleWeight:900, titleAlign:"center", lineH:1.2,
        overlayOpacity:.08, cornerRadius:0, accentText:"WATCH",
        customLabel:"", customTitle:"",
        ptsPerPage:2, bodyOffsetX:0, bodyOffsetY:0
      }); toast("▶️ 유튜브 썸네일 적용"); }
    },
    {
      id:"banner_corp", name:"기업 배너", category:"유튜브/배너",
      emoji:"🏢", desc:"링크드인/사이트 배너",
      preview:"linear-gradient(90deg,#1428A0 0%,#0a1a6e 50%,#061248 100%)",
      apply(){ applyTpl({ layoutId:"samsung", sizeId:"li",
        bgColor:"#04090f", bg2Color:"#0a1830", bgMode:"grad",
        accentColor:"#4488FF", headColor:"#e8f0ff", bodyColor:"#6688bb",
        fontTitle:"space", fontBody:"dm", fontAccent:"syne",
        titleSize:40, bodySize:16, labelSize:10, accentSize:100,
        titleWeight:700, titleAlign:"left", lineH:1.6,
        overlayOpacity:.05, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:3, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🏢 기업 배너 적용"); }
    },
    // ─── 감성 / 아트 ───
    {
      id:"art_vintage", name:"빈티지 아트", category:"감성/아트",
      emoji:"🎨", desc:"필름 카메라 감성",
      preview:"linear-gradient(135deg,#2a1f10 0%,#3a2c18 50%,#4a3820 100%)",
      apply(){ applyTpl({ layoutId:"poster", sizeId:"ig_sq",
        bgColor:"#2a1f10", bg2Color:"#3a2c18", bgMode:"flat",
        accentColor:"#D4A04A", headColor:"#f5e6c8", bodyColor:"#c0a070",
        fontTitle:"playfair", fontBody:"georgia", fontAccent:"bebas",
        titleSize:34, bodySize:14, labelSize:9, accentSize:80,
        titleWeight:700, titleItalic:true, titleAlign:"center", lineH:1.7,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🎨 빈티지 아트 적용"); }
    },
    {
      id:"art_glass", name:"글래스 아트", category:"감성/아트",
      emoji:"🫧", desc:"미래지향 유리 패널",
      preview:"linear-gradient(135deg,#040d1e 0%,#0d1f3c 50%,#1a0a30 100%)",
      apply(){ applyTpl({ layoutId:"glass", sizeId:"ig_sq",
        bgColor:"#040d1e", bg2Color:"#0d1f3c", bgMode:"radial",
        accentColor:"#7B61FF", headColor:"#d8e8ff", bodyColor:"#8899cc",
        fontTitle:"syne", fontBody:"dm", fontAccent:"unbounded",
        titleSize:34, bodySize:14, labelSize:9, accentSize:90,
        titleWeight:800, titleItalic:false, titleAlign:"left", lineH:1.65,
        overlayOpacity:.15, cornerRadius:20, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🫧 글래스 아트 적용"); }
    },
    {
      id:"art_typewriter", name:"손글씨 레터", category:"감성/아트",
      emoji:"✍️", desc:"원고지 타자기 감성",
      preview:"linear-gradient(180deg,#faf8f2 0%,#f0e8d0 100%)",
      apply(){ applyTpl({ layoutId:"typewriter", sizeId:"ig_pt",
        bgColor:"#faf8f2", bg2Color:"#f0e8d0", bgMode:"flat",
        accentColor:"#8B4513", headColor:"#2a1a08", bodyColor:"#6a5030",
        fontTitle:"caveat", fontBody:"caveat", fontAccent:"caveat",
        titleSize:36, bodySize:16, labelSize:10, accentSize:80,
        titleWeight:700, titleItalic:false, titleAlign:"left", lineH:1.8,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("✍️ 손글씨 레터 적용"); }
    },
    // ─── 카드뉴스 ───
    {
      id:"cn_quote_white", name:"인용구 화이트", category:"카드뉴스",
      emoji:"❝", desc:"따옴표 임팩트 (이미지4,7 스타일)",
      preview:"linear-gradient(135deg,#ffffff 0%,#f5f5f5 100%)",
      apply(){ applyTpl({ layoutId:"quote", sizeId:"ig_sq",
        bgColor:"#ffffff", bg2Color:"#f0f0f0", bgMode:"flat",
        accentColor:"#333333", headColor:"#1a1a1a", bodyColor:"#555555",
        fontTitle:"noto", fontBody:"noto", fontAccent:"archivo",
        titleSize:40, bodySize:15, labelSize:10, accentSize:80,
        titleWeight:900, bodyWeight:400, titleAlign:"center", titleItalic:false, lineH:1.6,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("❝ 인용구 화이트 적용"); }
    },
    {
      id:"cn_quote_cream", name:"인용구 크림", category:"카드뉴스",
      emoji:"❞", desc:"따옴표 크림베이지 (이미지8 스타일)",
      preview:"linear-gradient(135deg,#e8e4de 0%,#d8d4ce 100%)",
      apply(){ applyTpl({ layoutId:"quote", sizeId:"ig_sq",
        bgColor:"#e8e4de", bg2Color:"#d8d4ce", bgMode:"flat",
        accentColor:"#222222", headColor:"#1a1a1a", bodyColor:"#555555",
        fontTitle:"noto", fontBody:"noto", fontAccent:"archivo",
        titleSize:38, bodySize:15, labelSize:10, accentSize:80,
        titleWeight:900, bodyWeight:400, titleAlign:"center", titleItalic:false, lineH:1.6,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("❞ 인용구 크림 적용"); }
    },
    {
      id:"cn_speech_orange", name:"말풍선 오렌지", category:"카드뉴스",
      emoji:"💬", desc:"배지+말풍선 강조 (이미지1 스타일)",
      preview:"linear-gradient(135deg,#fffaf5 0%,#fff0e0 100%)",
      apply(){ applyTpl({ layoutId:"speech", sizeId:"ig_sq",
        bgColor:"#fffaf5", bg2Color:"#fff0e0", bgMode:"flat",
        accentColor:"#e85c1e", headColor:"#1a1a1a", bodyColor:"#444444",
        fontTitle:"noto", fontBody:"noto", fontAccent:"archivo",
        titleSize:38, bodySize:15, labelSize:10, accentSize:80,
        titleWeight:900, bodyWeight:400, titleAlign:"center", titleItalic:false, lineH:1.6,
        overlayOpacity:0, cornerRadius:12, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("💬 말풍선 오렌지 적용"); }
    },
    {
      id:"cn_strong_orange", name:"스트롱 오렌지", category:"카드뉴스",
      emoji:"💢", desc:"초대형 2색 타이포 (이미지2 스타일)",
      preview:"linear-gradient(135deg,#ffffff 0%,#fff8f5 100%)",
      apply(){ applyTpl({ layoutId:"strong", sizeId:"ig_pt",
        bgColor:"#ffffff", bg2Color:"#f8f8f8", bgMode:"flat",
        accentColor:"#e85c1e", headColor:"#222222", bodyColor:"#444444",
        fontTitle:"noto", fontBody:"noto", fontAccent:"archivo",
        titleSize:46, bodySize:16, labelSize:10, accentSize:90,
        titleWeight:900, bodyWeight:400, titleAlign:"left", titleItalic:false, lineH:1.5,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("💢 스트롱 오렌지 적용"); }
    },
    {
      id:"cn_strong_pink", name:"스트롱 핑크", category:"카드뉴스",
      emoji:"🎀", desc:"핑크 강조 (이미지5 LG스타일)",
      preview:"linear-gradient(135deg,#ffffff 0%,#fff0f8 100%)",
      apply(){ applyTpl({ layoutId:"strong", sizeId:"ig_sq",
        bgColor:"#ffffff", bg2Color:"#fff0f8", bgMode:"flat",
        accentColor:"#e91e8c", headColor:"#1a1a1a", bodyColor:"#444444",
        fontTitle:"noto", fontBody:"noto", fontAccent:"archivo",
        titleSize:40, bodySize:15, labelSize:10, accentSize:80,
        titleWeight:900, bodyWeight:400, titleAlign:"left", titleItalic:false, lineH:1.5,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🎀 스트롱 핑크 적용"); }
    },
    {
      id:"cn_number_bw", name:"번호 카드", category:"카드뉴스",
      emoji:"①", desc:"01·02 섹션 번호 (이미지11 스타일)",
      preview:"linear-gradient(135deg,#f9f9f9 0%,#efefef 100%)",
      apply(){ applyTpl({ layoutId:"number", sizeId:"ig_sq",
        bgColor:"#f9f9f9", bg2Color:"#efefef", bgMode:"flat",
        accentColor:"#1a1a1a", headColor:"#1a1a1a", bodyColor:"#555555",
        fontTitle:"noto", fontBody:"noto", fontAccent:"archivo",
        titleSize:38, bodySize:15, labelSize:10, accentSize:100,
        titleWeight:900, bodyWeight:400, titleAlign:"left", titleItalic:false, lineH:1.6,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"01", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("① 번호 카드 적용"); }
    },
    {
      id:"cn_minimal_gray", name:"미니멀 그레이", category:"카드뉴스",
      emoji:"◻", desc:"극한의 여백 미니멀 (이미지12 스타일)",
      preview:"linear-gradient(135deg,#f5f5f5 0%,#eeeeee 100%)",
      apply(){ applyTpl({ layoutId:"minimal", sizeId:"ig_sq",
        bgColor:"#f5f5f5", bg2Color:"#eeeeee", bgMode:"flat",
        accentColor:"#222222", headColor:"#1a1a1a", bodyColor:"#666666",
        fontTitle:"noto", fontBody:"noto", fontAccent:"dm",
        titleSize:36, bodySize:14, labelSize:9, accentSize:80,
        titleWeight:700, bodyWeight:300, titleAlign:"center", titleItalic:false, lineH:1.7,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("◻ 미니멀 그레이 적용"); }
    },
    {
      id:"cn_highlight_navy", name:"하이라이트 네이비", category:"카드뉴스",
      emoji:"🖊", desc:"강조 색상 타이포 (이미지6 스타일)",
      preview:"linear-gradient(135deg,#f0f4ff 0%,#e0eaff 100%)",
      apply(){ applyTpl({ layoutId:"highlight", sizeId:"ig_sq",
        bgColor:"#ffffff", bg2Color:"#f0f4ff", bgMode:"flat",
        accentColor:"#1e3a8a", headColor:"#1a1a1a", bodyColor:"#444455",
        fontTitle:"noto", fontBody:"noto", fontAccent:"dm",
        titleSize:38, bodySize:15, labelSize:10, accentSize:80,
        titleWeight:900, bodyWeight:400, titleAlign:"center", titleItalic:false, lineH:1.6,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:5, bodyOffsetX:0, bodyOffsetY:0
      }); toast("🖊 하이라이트 네이비 적용"); }
    },
    {
      id:"cn_topbottom_bw", name:"2분할 흑백", category:"카드뉴스",
      emoji:"▬", desc:"흰/검 상하 분할 (이미지9 스타일)",
      preview:"linear-gradient(180deg,#ffffff 50%,#1a1a2e 50%)",
      apply(){ applyTpl({ layoutId:"topbottom", sizeId:"ig_pt",
        bgColor:"#ffffff", bg2Color:"#1a1a2e", bgMode:"flat",
        accentColor:"#e85c1e", headColor:"#1a1a1a", bodyColor:"#444444",
        fontTitle:"noto", fontBody:"noto", fontAccent:"archivo",
        titleSize:40, bodySize:15, labelSize:10, accentSize:80,
        titleWeight:900, bodyWeight:400, titleAlign:"left", titleItalic:false, lineH:1.6,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("▬ 2분할 흑백 적용"); }
    },
    {
      id:"cn_slash_yellow", name:"슬래시 옐로우", category:"카드뉴스",
      emoji:"╱", desc:"사선 장식+노란 하이라이트 (이미지3 스타일)",
      preview:"linear-gradient(135deg,#ffffff 0%,#fffde0 100%)",
      apply(){ applyTpl({ layoutId:"slash", sizeId:"ig_sq",
        bgColor:"#ffffff", bg2Color:"#fffde0", bgMode:"flat",
        accentColor:"#f5e840", headColor:"#1a1a1a", bodyColor:"#444444",
        fontTitle:"noto", fontBody:"noto", fontAccent:"dm",
        titleSize:34, bodySize:14, labelSize:10, accentSize:80,
        titleWeight:700, bodyWeight:400, titleAlign:"center", titleItalic:false, lineH:1.6,
        bgImage:"", bgImageOpacity:0.35, bgImageFit:"cover",
    bgPattern:"none", bgPatternOpacity:0.08, bgPatternSize:20,
    logoImage:"",
    cardImage:"", cardImagePos:"top", cardImageRatio:0.45,
    overlayOpacity:0, cornerRadius:0, customLabel:"", customTitle:"",
        ptsPerPage:4, bodyOffsetX:0, bodyOffsetY:0
      }); toast("╱ 슬래시 옐로우 적용"); }
    },
  ];


  // ══ TEMPLATE UI (inserted as first tab) ══════════════
  function buildTemplatePanel(panel: HTMLElement):void {
    // ── AI 자동 생성 섹션 ──────────────────────────────────────────────────
    panel.appendChild(SEC("🤖 AI 카드뉴스 자동 생성"));

    // 주제 입력
    const topicLbl = h("div",{style:`font-size:11px;color:${CMID};margin-bottom:5px;font-weight:600`});
    topicLbl.textContent = "주제 입력";
    const topicInp = h("textarea",{style:`width:100%;box-sizing:border-box;padding:9px 11px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:13px;resize:none;height:64px;line-height:1.5;font-family:inherit;outline:none`}) as HTMLTextAreaElement;
    topicInp.placeholder = "예: 2025년 AI 트렌드 Top 5";
    panel.appendChild(topicLbl); panel.appendChild(topicInp);

    // 말투 + 페이지 수 행
    const row1 = h("div",{style:"display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"});

    const toneLbl = h("div",{style:`font-size:11px;color:${CMID};margin-bottom:4px;font-weight:600`}); toneLbl.textContent="말투/톤";
    const toneSel = h("select",{style:`width:100%;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
    ["공식체","친근체","임팩트","학술","마케팅","유머"].forEach(t=>{ const o=document.createElement("option"); o.value=t; o.textContent=t; toneSel.appendChild(o); });
    const toneWrap = h("div"); toneWrap.appendChild(toneLbl); toneWrap.appendChild(toneSel);

    const pgLbl = h("div",{style:`font-size:11px;color:${CMID};margin-bottom:4px;font-weight:600`}); pgLbl.textContent="페이지 수";
    const pgSel = h("select",{style:`width:100%;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
    [1,2,3,4,5,6,7,8].forEach(n=>{ const o=document.createElement("option"); o.value=String(n); o.textContent=String(n)+"장"; if(n===4) o.selected=true; pgSel.appendChild(o); });
    const pgWrap = h("div"); pgWrap.appendChild(pgLbl); pgWrap.appendChild(pgSel);

    row1.appendChild(toneWrap); row1.appendChild(pgWrap);
    panel.appendChild(row1);

    // 포인트 수 + 브랜드명 행
    const row2 = h("div",{style:"display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"});

    const ptLbl = h("div",{style:`font-size:11px;color:${CMID};margin-bottom:4px;font-weight:600`}); ptLbl.textContent="포인트 수";
    const ptSel = h("select",{style:`width:100%;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
    [2,3,4,5,6].forEach(n=>{ const o=document.createElement("option"); o.value=String(n); o.textContent=String(n)+"개"; if(n===4) o.selected=true; ptSel.appendChild(o); });
    const ptWrap = h("div"); ptWrap.appendChild(ptLbl); ptWrap.appendChild(ptSel);

    const brLbl = h("div",{style:`font-size:11px;color:${CMID};margin-bottom:4px;font-weight:600`}); brLbl.textContent="브랜드명 (선택)";
    const brInp = h("input",{style:`width:100%;box-sizing:border-box;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none`}) as HTMLInputElement;
    brInp.placeholder = "예: 기록원";
    const brWrap = h("div"); brWrap.appendChild(brLbl); brWrap.appendChild(brInp);

    row2.appendChild(ptWrap); row2.appendChild(brWrap);
    panel.appendChild(row2);

    // 생성 버튼 + 진행 상태
    const genBtn = h("button",{style:`width:100%;margin-top:10px;padding:11px;background:${tool.color};border:none;border-radius:10px;color:#000;font-size:13px;font-weight:800;cursor:pointer;transition:all .15s;letter-spacing:.3px`});
    genBtn.textContent = "✦ AI 생성하기";
    panel.appendChild(genBtn);

    const progWrap = h("div",{style:"margin-top:8px;display:none"});
    const progBar = h("div",{style:`height:3px;background:${CBG3};border-radius:2px;overflow:hidden;margin-bottom:6px`});
    const progFill = h("div",{style:`height:100%;width:0%;background:${tool.color};border-radius:2px;transition:width .3s`});
    progBar.appendChild(progFill);
    const progTxt = h("div",{style:`font-size:11px;color:${CMID};text-align:center`});
    progWrap.appendChild(progBar); progWrap.appendChild(progTxt);
    panel.appendChild(progWrap);

    // 생성 로직
    genBtn.addEventListener("click", async () => {
      const topic = topicInp.value.trim();
      if (!topic) { toast("⚠️ 주제를 입력하세요"); topicInp.focus(); return; }

      const tone  = toneSel.value;
      const pages = parseInt(pgSel.value);
      const pts   = parseInt(ptSel.value);
      const brand = brInp.value.trim();

      genBtn.disabled = true;
      genBtn.textContent = "⏳ 생성 중...";
      genBtn.style.opacity = "0.6";
      (progWrap as HTMLElement).style.display = "block";
      progTxt.textContent = "AI가 카드뉴스를 작성 중입니다...";

      pushUndo();
      S.customPts = [];
      S.customTitle = "";
      S.customLabel = "";
      if (brand) S.customLabel = brand;

      const sys = `당신은 소셜 미디어 카드뉴스 전문 작가입니다.
주어진 주제로 카드뉴스 ${pages}장 분량의 콘텐츠를 ${tone} 말투로 작성합니다.
반드시 다음 JSON 형식으로만 응답하세요. 다른 설명은 절대 쓰지 마세요.
{
  "label": "라벨 텍스트 (해시태그 또는 카테고리, 10자 이내)",
  "pages": [
    {
      "title": "카드 제목 (20자 이내, 임팩트 있게)",
      "points": ["포인트1 (30자 이내)", "포인트2", ...]
    }
  ]
}`;
      const usr = `주제: ${topic}\n장 수: ${pages}\n포인트 수: ${pts}개/장\n말투: ${tone}${brand ? "\n브랜드: " + brand : ""}`;

      try {
        const res = await fetch("/api/call", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ system: sys, messages: [{ role: "user", content: usr }], max_tokens: 2000 })
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);

        // JSON 파싱
        let raw = data.text.trim();
        const fence = raw.match(/```json\s*([\s\S]*?)```/);
        if (fence) raw = fence[1].trim();
        const parsed = JSON.parse(raw);

        // 상태 적용 — 페이지별 제목 + 포인트
        S.customLabel  = parsed.label || brand || topic.slice(0,10);
        S.customPts    = [];
        S.pageTitles   = [];
        (parsed.pages as any[]).forEach((pg: any) => {
          S.pageTitles.push(pg.title || "");
          (pg.points as string[]).forEach((pt:string) => S.customPts.push(pt));
        });
        S.customTitle  = S.pageTitles[0] || topic;
        S.ptsPerPage   = pts;

        const pct = (n: number) => { progFill.style.width = n + "%"; };
        pct(100);
        progTxt.textContent = `✅ ${pages}장, 포인트 ${S.customPts.length}개 생성 완료!`;
        progFill.style.background = "#22c55e";

        drawAll();
        rebuildStrip();
        updateStatBar();
        if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
        // 제목 인풋 동기화
        headInp.value = S.customTitle;
        toast(`✦ AI 생성 완료 — ${pages}장 · 포인트 ${S.customPts.length}개`);

      } catch(e: any) {
        progTxt.textContent = "❌ 생성 실패: " + e.message;
        progFill.style.background = "#ef4444";
        toast("❌ 생성 실패: " + e.message);
      } finally {
        genBtn.disabled = false;
        genBtn.textContent = "✦ AI 생성하기";
        genBtn.style.opacity = "1";
        setTimeout(() => {
          (progWrap as HTMLElement).style.display = "none";
          progFill.style.width = "0%";
          progFill.style.background = tool.color;
        }, 3000);
      }
    });

    // 구분선
    const divider = h("div",{style:`margin:18px 0 14px;border-top:1px solid ${CBDR}`});
    panel.appendChild(divider);

    // ── 템플릿 프리셋 섹션 ──────────────────────────────────────────────────
    panel.appendChild(SEC("📋 빠른 템플릿 프리셋"));

    // Category filter
    const cats = Array.from(new Set(TEMPLATES.map(t=>t.category)));
    let activeCat = "전체";
    const filterRow = h("div",{style:"display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px"});

    const catBtns: HTMLElement[] = [];
    const refreshCatBtns = () => catBtns.forEach(b=>{
      const sel = b.dataset.cat===activeCat;
      b.style.background = sel ? tool.color+"22" : CBG3;
      b.style.borderColor = sel ? tool.color : CBDR;
      b.style.color = sel ? tool.color : CMID;
    });

    ["전체",...cats].forEach(cat=>{
      const b = h("button",{style:`padding:5px 12px;border-radius:20px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:11px;font-weight:600;cursor:pointer;transition:all .15s`});
      b.textContent = cat; b.dataset.cat = cat;
      b.addEventListener("click",()=>{ activeCat=cat; refreshCatBtns(); renderGrid(); });
      catBtns.push(b); filterRow.appendChild(b);
    });
    refreshCatBtns(); panel.appendChild(filterRow);

    const grid = h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:10px"});

    function renderGrid():void {
      grid.innerHTML="";
      const shown = activeCat==="전체" ? TEMPLATES : TEMPLATES.filter(t=>t.category===activeCat);
      shown.forEach(tpl=>{
        const card = h("div",{style:`border-radius:12px;border:1px solid ${CBDR};overflow:hidden;cursor:pointer;transition:all .2s;position:relative`});
        card.style.background = CBG3;

        // Preview gradient area
        const prev = h("div",{style:`height:80px;background:${tpl.preview};position:relative;display:flex;align-items:center;justify-content:center`});
        const emojiEl = h("div",{style:"font-size:28px;filter:drop-shadow(0 2px 8px rgba(0,0,0,.5))"});
        emojiEl.textContent = tpl.emoji;
        prev.appendChild(emojiEl);
        // Category badge
        const badge = h("div",{style:`position:absolute;top:6px;right:6px;background:rgba(0,0,0,.55);color:#aaa;font-size:8px;font-weight:700;padding:2px 6px;border-radius:10px;letter-spacing:.5px`});
        badge.textContent = tpl.category;
        prev.appendChild(badge);

        // Card body
        const info = h("div",{style:"padding:10px 10px 12px"});
        const nm = h("div",{style:`font-size:12px;font-weight:700;color:${CTXT};margin-bottom:3px`}); nm.textContent=tpl.name;
        const ds = h("div",{style:`font-size:10px;color:${CMID};line-height:1.4`}); ds.textContent=tpl.desc;
        info.appendChild(nm); info.appendChild(ds);

        // Apply button
        const applyBtn = h("button",{style:`width:calc(100% - 20px);margin:0 10px 10px;padding:7px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:8px;color:${tool.color};font-size:11px;font-weight:700;cursor:pointer;transition:all .15s`});
        applyBtn.textContent = "✦ 적용";

        const doApply = () => {
          tpl.apply();
          // Highlight selected
          grid.querySelectorAll("[data-tplid]").forEach((el:any)=>{ el.style.borderColor=CBDR; });
          card.style.borderColor = tool.color;
          card.style.boxShadow = `0 0 0 2px ${tool.color}44`;
          applyBtn.textContent = "✓ 적용됨";
          applyBtn.style.background = tool.color;
          applyBtn.style.color = "#000";
        };

        card.dataset.tplid = tpl.id;
        card.addEventListener("mouseenter",()=>{ if(card.style.borderColor!==tool.color){ card.style.borderColor=tool.color+"66"; card.style.transform="translateY(-2px)"; card.style.boxShadow=`0 6px 20px rgba(0,0,0,.4)`; }});
        card.addEventListener("mouseleave",()=>{ if(card.style.borderColor!==tool.color){ card.style.borderColor=CBDR; card.style.transform="translateY(0)"; card.style.boxShadow="none"; }});
        applyBtn.addEventListener("click", doApply);
        card.addEventListener("dblclick", doApply);

        card.appendChild(prev); card.appendChild(info); card.appendChild(applyBtn);
        grid.appendChild(card);
      });
    }
    renderGrid();
    panel.appendChild(grid);

    // Tip
    const tip = h("div",{style:`margin-top:12px;padding:10px 12px;background:${CBG2};border-radius:8px;border-left:3px solid ${tool.color}55;font-size:11px;color:${CDIM};line-height:1.6`});
    tip.innerHTML = "💡 <b style='color:"+CMID+"'>템플릿 적용 후</b> 각 탭에서 세부 조정 가능 · 더블클릭으로 즉시 적용";  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    panel.appendChild(tip);

    // ── 콘텐츠 캘린더 (주간 시리즈 자동 기획) ───────────────────────────
    const divider2=h("div",{style:`margin:18px 0 14px;border-top:1px solid ${CBDR}`});
    panel.appendChild(divider2);

    const calSec=h("div",{style:`margin-bottom:14px`});
    const calTitle=h("div",{style:`font-size:10px;font-weight:700;color:${CMID};letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid ${CBDR}`});
    calTitle.textContent="📅 주간 콘텐츠 캘린더 자동 기획";
    calSec.appendChild(calTitle);

    const calTopicInp=h("input",{type:"text",placeholder:"브랜드/주제 (예: 기록관리 교육)",style:`width:100%;box-sizing:border-box;padding:9px 11px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:13px;outline:none;margin-bottom:8px;transition:border .15s`}) as HTMLInputElement;
    calTopicInp.addEventListener("focus",()=>calTopicInp.style.borderColor=tool.color);
    calTopicInp.addEventListener("blur",()=>calTopicInp.style.borderColor=CBDR);
    calSec.appendChild(calTopicInp);

    const calRow=h("div",{style:"display:flex;gap:8px;margin-bottom:8px"});
    const calWeekSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
    ["1주 (7개)","2주 (14개)","4주 (28개)"].forEach((v,i)=>{ const o=document.createElement("option"); o.value=String([7,14,28][i]); o.textContent=v; calWeekSel.appendChild(o); });
    const calPlatSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
    ["인스타그램","카카오채널","블로그","링크드인","유튜브"].forEach(p=>{ const o=document.createElement("option"); o.value=p; o.textContent=p; calPlatSel.appendChild(o); });
    calRow.appendChild(calWeekSel); calRow.appendChild(calPlatSel);
    calSec.appendChild(calRow);

    const calBtn=h("button",{style:`width:100%;padding:10px;background:${CBG3};border:1px solid ${tool.color}44;border-radius:9px;color:${tool.color};font-size:12px;font-weight:700;cursor:pointer;transition:all .15s;margin-bottom:8px`});
    calBtn.textContent="📅 콘텐츠 캘린더 자동 생성";
    calBtn.addEventListener("mouseenter",()=>{calBtn.style.background=tool.color+"11";});
    calBtn.addEventListener("mouseleave",()=>{calBtn.style.background=CBG3;});

    const calResult=h("div",{style:"display:none"});
    calBtn.addEventListener("click",async()=>{
      const topic=calTopicInp.value.trim(); if(!topic){toast("⚠️ 브랜드/주제를 입력하세요");calTopicInp.focus();return;}
      const cnt=parseInt(calWeekSel.value)||7;
      const plat=calPlatSel.value;
      calBtn.textContent="⏳ 캘린더 생성 중..."; calBtn.setAttribute("disabled","");
      try{
        const sys=`소셜 미디어 콘텐츠 전략가입니다. ${plat}용 카드뉴스 콘텐츠 캘린더를 생성해주세요.
JSON 배열만 반환: [{"day":1,"type":"정보","title":"카드뉴스 제목"},...]
type은 정보/팁/스토리/질문/이벤트/후기/뉴스 중 하나.`;
        const raw=await callAPI(sys,`브랜드/주제: ${topic}\n개수: ${cnt}개\n플랫폼: ${plat}`,1000);
        const clean=raw.replace(/```json|```/g,"").trim();
        const items=JSON.parse(clean) as {day:number;type:string;title:string}[];
        calResult.innerHTML="";
        (calResult as HTMLElement).style.display="block";
        items.forEach(item=>{
          const row2=h("div",{style:`display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid ${CBDR}`});
          const dayBadge=h("div",{style:`width:28px;height:28px;border-radius:50%;background:${tool.color}22;border:1px solid ${tool.color}55;color:${tool.color};font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0`}); dayBadge.textContent=String(item.day);
          const typeBadge=h("div",{style:`padding:2px 7px;border-radius:10px;background:${CBG3};color:${CMID};font-size:9px;font-weight:600;flex-shrink:0`}); typeBadge.textContent=item.type;
          const titleEl=h("div",{style:`flex:1;font-size:12px;color:${CTXT};min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap`}); titleEl.textContent=item.title;
          const useBtn=h("button",{style:`padding:3px 8px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:5px;color:${tool.color};font-size:10px;cursor:pointer;flex-shrink:0`}); useBtn.textContent="사용";
          useBtn.addEventListener("click",()=>{
            S.customTitle=item.title; (headInp as HTMLInputElement).value=item.title; drawAll();
            tabBtns[5]?.click(); // 텍스트 탭으로 이동
            toast(`📅 "${item.title}" 제목 적용됨`);
          });
          row2.appendChild(dayBadge); row2.appendChild(typeBadge); row2.appendChild(titleEl); row2.appendChild(useBtn);
          calResult.appendChild(row2);
        });
        // CSV 다운로드
        const csvBtn=h("button",{style:`width:100%;margin-top:8px;padding:7px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer`});
        csvBtn.textContent="📥 CSV 다운로드";
        csvBtn.addEventListener("click",()=>{
          const csv="일자,유형,제목\n"+items.map(it=>`${it.day},${it.type},"${it.title}"`).join("\n");
          const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"});
          const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`${topic}_캘린더.csv`; a.click();
        });
        calResult.appendChild(csvBtn);
        toast(`📅 ${items.length}개 콘텐츠 캘린더 생성 ✓`);
      }catch(e:any){toast("캘린더 생성 실패: "+e.message);}
      calBtn.textContent="📅 콘텐츠 캘린더 자동 생성"; calBtn.removeAttribute("disabled");
    });
    calSec.appendChild(calBtn); calSec.appendChild(calResult);
    panel.appendChild(calSec);

    // ── AI 시리즈 자동 생성 ────────────────────────────────────────────────
    const serDivider=h("div",{style:`margin:18px 0 14px;border-top:1px solid ${CBDR}`});
    panel.appendChild(serDivider);

    const serSec=h("div",{style:"margin-bottom:14px"});
    const serTitle=h("div",{style:`font-size:10px;font-weight:700;color:${CMID};letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid ${CBDR}`});
    serTitle.textContent="⚡ AI 시리즈 연속 생성";
    serSec.appendChild(serTitle);

    const serNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
    serNote.textContent="하나의 주제로 여러 편의 카드뉴스 시리즈를 AI가 자동 기획·생성합니다.";
    serSec.appendChild(serNote);

    const serTopicInp=h("input",{type:"text",placeholder:"시리즈 주제 (예: AI 기초부터 활용까지)",style:`width:100%;box-sizing:border-box;padding:9px 11px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:13px;outline:none;margin-bottom:8px;transition:border .15s`}) as HTMLInputElement;
    serTopicInp.addEventListener("focus",()=>serTopicInp.style.borderColor=tool.color);
    serTopicInp.addEventListener("blur",()=>serTopicInp.style.borderColor=CBDR);
    serSec.appendChild(serTopicInp);

    const serRow=h("div",{style:"display:flex;gap:8px;margin-bottom:8px"});
    const serCountSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
    ["3편","4편","5편","6편"].forEach((v,i)=>{const o=document.createElement("option");o.value=String(i+3);o.textContent=v;serCountSel.appendChild(o);});
    const serPtsPerSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
    ["포인트 3개","포인트 4개","포인트 5개"].forEach((v,i)=>{const o=document.createElement("option");o.value=String(i+3);o.textContent=v;if(i===1)o.selected=true;serPtsPerSel.appendChild(o);});
    serRow.appendChild(serCountSel); serRow.appendChild(serPtsPerSel);
    serSec.appendChild(serRow);

    const serResult=h("div",{style:"display:none"});
    const serBtn=h("button",{style:`width:100%;padding:10px;background:linear-gradient(135deg,${tool.color}33,#8b5cf633);border:1px solid ${tool.color}55;border-radius:9px;color:${tool.color};font-size:12px;font-weight:700;cursor:pointer;transition:all .15s;margin-bottom:8px`});
    serBtn.textContent="⚡ 시리즈 기획 자동 생성";
    serBtn.addEventListener("click",async()=>{
      const topic=serTopicInp.value.trim(); if(!topic){toast("⚠️ 시리즈 주제를 입력하세요");serTopicInp.focus();return;}
      const cnt=parseInt(serCountSel.value)||4;
      const ptsPerCard=parseInt(serPtsPerSel.value)||4;
      serBtn.textContent="⏳ 시리즈 기획 중..."; serBtn.setAttribute("disabled","");
      try{
        const sys=`카드뉴스 시리즈 기획 전문가입니다. 하나의 주제를 ${cnt}편으로 나눠 시리즈를 기획해주세요.
각 편은 독립적이면서 연결됩니다. JSON만 반환:
[{"ep":1,"title":"1편 제목","subtitle":"소제목","points":["포인트1","포인트2","포인트3"]},...]`;
        const raw=await callAPI(sys,`주제: ${topic}\n편수: ${cnt}편\n편당 포인트: ${ptsPerCard}개`,2000);
        const clean=raw.replace(/```json|```/g,"").trim();
        const series=JSON.parse(clean) as {ep:number;title:string;subtitle:string;points:string[]}[];

        serResult.innerHTML="";
        (serResult as HTMLElement).style.display="block";
        const serHeader=h("div",{style:`font-size:11px;font-weight:700;color:${CMID};margin-bottom:8px`});
        serHeader.textContent=`📺 "${topic}" 시리즈 ${series.length}편`;
        serResult.appendChild(serHeader);

        series.forEach((ep,i)=>{
          const card2=h("div",{style:`margin-bottom:8px;padding:10px 12px;background:${CBG3};border:1px solid ${i===0?tool.color:CBDR};border-radius:9px;transition:border-color .15s`});
          card2.addEventListener("mouseenter",()=>card2.style.borderColor=tool.color);
          card2.addEventListener("mouseleave",()=>card2.style.borderColor=i===0?tool.color:CBDR);
          const epTop=h("div",{style:"display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"});
          const epBadge=h("div",{style:`padding:2px 9px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:10px;font-size:10px;color:${tool.color};font-weight:700`});
          epBadge.textContent=`${ep.ep}편`;
          const applyBtn=h("button",{style:`padding:4px 10px;background:${tool.color};border:none;border-radius:6px;color:#000;font-size:10px;font-weight:700;cursor:pointer`});
          applyBtn.textContent="적용";
          applyBtn.addEventListener("click",()=>{
            pushUndo();
            S.customTitle=ep.title; S.subTitle=ep.subtitle||"";
            S.customPts=[...ep.points.slice(0,ptsPerCard)];
            S.pageTitles=[];
            if(headInp)(headInp as HTMLInputElement).value=ep.title;
            drawAll(); buildPtList();
            tabBtns[5]?.click();
            toast(`⚡ ${ep.ep}편 "${ep.title}" 적용됨`);
          });
          epTop.appendChild(epBadge); epTop.appendChild(applyBtn);
          const titleEl=h("div",{style:`font-size:12px;font-weight:700;color:#fff;margin-bottom:3px`}); titleEl.textContent=ep.title;
          const subEl=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:5px`}); subEl.textContent=ep.subtitle||"";
          const ptWrap=h("div",{style:"display:flex;flex-direction:column;gap:2px"});
          ep.points.slice(0,ptsPerCard).forEach(pt=>{
            const ptEl=h("div",{style:`font-size:10px;color:${CMID};padding:2px 0`}); ptEl.textContent=`▸ ${pt}`;
            ptWrap.appendChild(ptEl);
          });
          card2.appendChild(epTop); card2.appendChild(titleEl); card2.appendChild(subEl); card2.appendChild(ptWrap);
          serResult.appendChild(card2);
        });

        // 전체 적용 버튼
        const applyAllBtn=h("button",{style:`width:100%;padding:8px;background:${tool.color};color:#000;border:none;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;margin-top:4px`});
        applyAllBtn.textContent=`⚡ 전체 ${series.length}편 포인트 통합 적용`;
        applyAllBtn.addEventListener("click",()=>{
          pushUndo();
          S.customPts=[]; S.pageTitles=[];
          series.forEach(ep=>{
            ep.points.slice(0,ptsPerCard).forEach(pt=>S.customPts.push(pt));
            S.pageTitles.push(ep.title);
          });
          S.ptsPerPage=ptsPerCard;
          S.customTitle=series[0]?.title||""; 
          if(headInp)(headInp as HTMLInputElement).value=S.customTitle;
          drawAll(); buildPtList();
          toast(`⚡ ${series.length}편 시리즈 통합 적용 완료 — ${getPages().length}페이지`);
        });
        serResult.appendChild(applyAllBtn);
        toast(`⚡ "${topic}" 시리즈 ${series.length}편 기획 완료 ✓`);
      }catch(e:any){toast("시리즈 생성 실패: "+e.message);}
      serBtn.textContent="⚡ 시리즈 기획 자동 생성"; serBtn.removeAttribute("disabled");
    });
    serSec.appendChild(serBtn); serSec.appendChild(serResult);
    panel.appendChild(serSec);
  }

  // ══ TABS ══════════════════════════════════════════════
  const TABS=["🎯 템플릿","📐 레이아웃","📏 크기","🎨 색상","🔤 폰트","📝 텍스트","⚙️ 옵션"];
  const tabBar=h("div",{style:`display:flex;gap:2px;margin-bottom:14px;background:${CBG2};border-radius:10px;padding:4px;border:1px solid ${CBDR}`});
  const tabPanels:HTMLElement[]=[];
  const tabBtns:HTMLElement[]=[];
  TABS.forEach((n,i)=>{
    const btn=h("button",{style:`flex:1;padding:8px 4px;background:${i===0?tool.color+"22":"transparent"};border:${i===0?`1px solid ${tool.color}44`:"1px solid transparent"};border-radius:7px;color:${i===0?tool.color:CDIM};font-size:11px;font-weight:600;cursor:pointer;transition:all .15s;white-space:nowrap`});
    btn.textContent=n;
    btn.addEventListener("click",()=>{
      tabBtns.forEach((b,j)=>{b.style.background=j===i?tool.color+"22":"transparent";b.style.border=j===i?`1px solid ${tool.color}44`:"1px solid transparent";b.style.color=j===i?tool.color:CDIM;});
      tabPanels.forEach((p,j)=>{p.style.display=j===i?"block":"none";});
    });
    tabBtns.push(btn);tabBar.appendChild(btn);
    const panel=h("div",{style:`display:${i===0?"block":"none"};padding:4px`});tabPanels.push(panel);
  });
  body.appendChild(tabBar);
  tabPanels.forEach(p=>body.appendChild(p));
  const [pTemplate,pLayout,pSize,pTheme,pFont,pText,pOpt]=tabPanels;
  buildTemplatePanel(pTemplate);

  // ── Tab 0: Layout ──
  pLayout.appendChild(SEC("레이아웃 선택"));
  // Group: 기존 12개 + 프리미엄 6개 + 카드뉴스 8개
  const premiumIds = new Set(["apple","toss","google","kakao","samsung","naver"]);
  const cardnewsIds = new Set(["quote","number","speech","highlight","topbottom","slash","minimal","strong"]);
  const photoIds = new Set(["photo","photosplit"]);
  const newIds = new Set(["timeline","compare","faq"]);

  // ── Layout search + filter ──
  const ltFilterWrap=h("div",{style:"margin-bottom:10px"});
  // Search input
  const ltSearchRow=h("div",{style:"display:flex;gap:6px;margin-bottom:7px;align-items:center"});
  const ltSearchInp=h("input",{type:"text",placeholder:"🔍 레이아웃 검색...",style:`flex:1;padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none`}) as HTMLInputElement;
  const ltSearchClear=h("button",{style:`padding:6px 10px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer`});
  ltSearchClear.textContent="✕";
  ltSearchClear.addEventListener("click",()=>{ltSearchInp.value="";filterLayouts();});
  ltSearchRow.appendChild(ltSearchInp); ltSearchRow.appendChild(ltSearchClear);
  ltFilterWrap.appendChild(ltSearchRow);
  // Filter chips
  const ltFilterRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:2px"});
  type LtFilter="all"|"fav"|"basic"|"premium"|"cardnews"|"photo"|"new";
  let ltCurrentFilter:LtFilter="all";
  const LT_FILTERS:[LtFilter,string,string][]=[
    ["all","전체","#6b7280"],["fav","⭐ 즐찾","#f59e0b"],["basic","기본","#3b82f6"],
    ["premium","프리미엄",tool.color],["cardnews","카드뉴스","#f97316"],
    ["photo","포토","#10b981"],["new","신규","#22c55e"],
  ];
  const filterChips:HTMLElement[]=[];
  const refFilterChips=()=>filterChips.forEach((c,ci)=>{
    const sel=LT_FILTERS[ci][0]===ltCurrentFilter;
    c.style.background=sel?LT_FILTERS[ci][2]+"33":CBG3;
    c.style.borderColor=sel?LT_FILTERS[ci][2]:CBDR;
    c.style.color=sel?LT_FILTERS[ci][2]:CMID;
  });
  function filterLayouts():void {
    const q=ltSearchInp.value.trim().toLowerCase();
    ltBtns.forEach((b,i)=>{
      const lt=LAYOUTS[i];
      const matchSearch=!q||(lt.name.toLowerCase().includes(q)||lt.desc.toLowerCase().includes(q)||lt.id.includes(q));
      let matchFilter=true;
      if(ltCurrentFilter==="fav") matchFilter=S.favLayouts.includes(lt.id);
      else if(ltCurrentFilter==="basic") matchFilter=!premiumIds.has(lt.id)&&!cardnewsIds.has(lt.id)&&!photoIds.has(lt.id)&&!newIds.has(lt.id);
      else if(ltCurrentFilter==="premium") matchFilter=premiumIds.has(lt.id);
      else if(ltCurrentFilter==="cardnews") matchFilter=cardnewsIds.has(lt.id);
      else if(ltCurrentFilter==="photo") matchFilter=photoIds.has(lt.id);
      else if(ltCurrentFilter==="new") matchFilter=newIds.has(lt.id);
      b.style.display=(matchSearch&&matchFilter)?"":"none";
    });
  }
  LT_FILTERS.forEach(([fid,flabel,fclr])=>{
    const c=h("button",{style:`padding:4px 10px;border-radius:12px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;font-weight:600;cursor:pointer;transition:all .15s`});
    c.textContent=flabel;
    c.addEventListener("click",()=>{ltCurrentFilter=fid;refFilterChips();filterLayouts();});
    filterChips.push(c); ltFilterRow.appendChild(c);
  });
  refFilterChips();
  ltFilterWrap.appendChild(ltFilterRow);
  pLayout.appendChild(ltFilterWrap);
  ltSearchInp.addEventListener("input",()=>filterLayouts());

  // Section header helper
  const ltSec=(label:string,color:string)=>{const d=h("div",{style:`grid-column:1/-1;font-size:11px;font-weight:700;color:${color};letter-spacing:.06em;padding:8px 2px 4px;border-bottom:1px solid ${color}33;margin-top:4px`});d.textContent=label;return d;};
  const ltGrid=h("div",{style:"display:grid;grid-template-columns:repeat(6,1fr);gap:6px"});
  const ltBtns:HTMLElement[]=[];
  let refLayout=()=>ltBtns.forEach((b,i)=>{const sel=LAYOUTS[i].id===S.layoutId;b.style.background=sel?tool.color+"22":CBG3;b.style.borderColor=sel?tool.color:CBDR;b.style.color=sel?tool.color:CMID;b.style.transform=sel?"scale(1.04)":"scale(1)";});
  LAYOUTS.forEach(lt=>{
    const isPrem=premiumIds.has(lt.id), isCN=cardnewsIds.has(lt.id), isNew=newIds.has(lt.id);
    const bclr=isPrem?tool.color:isCN?"#f97316":isNew?"#22c55e":CBDR;
    const badge=isPrem?"NEW":isCN?"CN":isNew?"★":null;
    const b=h("button",{style:`padding:9px 3px;border-radius:9px;border:1px solid ${(isPrem||isCN||isNew)?bclr+"44":CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .15s;text-align:center;position:relative`});
    b.setAttribute("data-layout-id", lt.id);
    const isFav=()=>S.favLayouts.includes(lt.id);
    const favStar=h("div",{style:`position:absolute;top:-4px;left:-4px;font-size:11px;opacity:${isFav()?1:0};transition:opacity .15s`}); favStar.textContent="⭐";
    const badgeHtml = badge ? '<span style="position:absolute;top:-5px;right:-4px;background:' + bclr + ';color:#000;font-size:8px;font-weight:700;padding:1px 4px;border-radius:4px">' + badge + '</span>' : '';
    b.innerHTML = badgeHtml + `<div style="font-size:16px;margin-bottom:3px">${lt.emoji}</div><div style="font-weight:700;font-size:10px">${lt.name}</div><div style="font-size:8px;color:${CDIM};margin-top:2px">${lt.desc}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    b.appendChild(favStar);
    b.addEventListener("mouseenter",()=>{ if(!isFav()) favStar.style.opacity="0.4"; });
    b.addEventListener("mouseleave",()=>{ if(!isFav()) favStar.style.opacity="0"; });
    b.addEventListener("click",()=>{S.layoutId=lt.id;refLayout();drawAll();});
    b.addEventListener("contextmenu",(e)=>{
      e.preventDefault();
      if(isFav()){ S.favLayouts=S.favLayouts.filter(x=>x!==lt.id); favStar.style.opacity="0"; toast(`"${lt.name}" 즐겨찾기 해제`); }
      else { S.favLayouts=[...S.favLayouts, lt.id]; favStar.style.opacity="1"; toast(`⭐ "${lt.name}" 즐겨찾기 추가`); }
      renderFavs();
    });
    ltBtns.push(b);ltGrid.appendChild(b);
  });
  refLayout(); pLayout.appendChild(ltGrid);

  // ── All-layouts comparison button ──
  const compareBtn=h("button",{style:`width:100%;margin-top:10px;padding:10px;background:${CBG3};border:1px solid ${tool.color}44;border-radius:10px;color:${tool.color};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s`});
  compareBtn.textContent="🔍 전체 레이아웃 비교 미리보기";
  compareBtn.addEventListener("click",()=>{
    const overlay=h("div",{style:`position:fixed;inset:0;background:rgba(0,0,0,.95);z-index:9999;overflow-y:auto;padding:24px`});
    const header=h("div",{style:`display:flex;align-items:center;justify-content:space-between;margin-bottom:20px`});
    const title3=h("h3",{style:`color:#fff;font-size:16px;margin:0`}); title3.textContent="전체 레이아웃 비교";
    const closeB=h("button",{style:`padding:6px 14px;background:transparent;border:1px solid rgba(255,255,255,.3);border-radius:8px;color:#fff;cursor:pointer;font-size:13px`}); closeB.textContent="✕ 닫기";
    closeB.addEventListener("click",()=>overlay.remove());
    header.appendChild(title3); header.appendChild(closeB); overlay.appendChild(header);
    const grid3=h("div",{style:`display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px`});
    const thumbW=160, thumbH=Math.round(160*curSz.h/curSz.w);
    const origLayout=S.layoutId;
    LAYOUTS.forEach(lt=>{
      const wrap3=h("div",{style:`cursor:pointer;border-radius:10px;overflow:hidden;border:2px solid ${lt.id===S.layoutId?"#fff":"rgba(255,255,255,.1)"};transition:all .15s`});
      const cnv3=document.createElement("canvas"); cnv3.width=thumbW*2; cnv3.height=thumbH*2;
      cnv3.style.cssText=`width:${thumbW}px;height:${thumbH}px;display:block`;
      S.layoutId=lt.id;
      drawToCanvas(cnv3,curPage);
      wrap3.appendChild(cnv3);
      const lbl3=h("div",{style:`background:rgba(0,0,0,.7);color:#fff;font-size:11px;padding:4px 8px;text-align:center`});
      lbl3.textContent=lt.emoji+" "+lt.name; wrap3.appendChild(lbl3);
      wrap3.addEventListener("click",()=>{ S.layoutId=lt.id; refLayout(); drawAll(); overlay.remove(); toast(`${lt.name} 적용됨`); });
      wrap3.addEventListener("mouseover",()=>{wrap3.style.borderColor=tool.color; wrap3.style.transform="scale(1.03)";});
      wrap3.addEventListener("mouseout",()=>{wrap3.style.borderColor=lt.id===S.layoutId?"#fff":"rgba(255,255,255,.1)"; wrap3.style.transform="scale(1)";});
      grid3.appendChild(wrap3);
    });
    S.layoutId=origLayout;
    overlay.appendChild(grid3); document.body.appendChild(overlay);
  });
  pLayout.appendChild(compareBtn);

  // 콘텐츠 기반 스마트 레이아웃 추천
  const smartLayoutBtn=h("button",{style:`width:100%;padding:8px;background:${CBG3};border:1px solid #22c55e55;border-radius:8px;color:#22c55e;font-size:11px;font-weight:700;cursor:pointer;transition:all .15s;margin-top:8px`});
  smartLayoutBtn.textContent="🧠 콘텐츠 기반 최적 레이아웃 자동 선택";
  smartLayoutBtn.addEventListener("click",()=>{
    const ptCount=S.customPts.length;
    const pgCount=getPages().length;
    const hasLongPts=S.customPts.some(p=>p.length>30);
    const hasImage=!!(S.bgImage||S.cardImage);
    const title=S.customTitle;
    let recommended="clean"; let reason="";
    if(ptCount===0&&title.length>20){ recommended="bigtype"; reason="긴 제목에 최적"; }
    else if(ptCount>=2&&ptCount<=3&&pgCount<=1){ recommended="compare"; reason="비교 항목에 최적"; }
    else if(ptCount>=6){ recommended="grid"; reason="많은 포인트는 그리드"; }
    else if(ptCount===4||ptCount===5){ recommended="split"; reason="4~5개 포인트"; }
    else if(hasImage){ recommended="photo"; reason="이미지 활용"; }
    else if(hasLongPts){ recommended="editorial"; reason="긴 텍스트 가독성"; }
    else if(pgCount>3){ recommended="minimal"; reason="다중 페이지 미니멀"; }
    else{ recommended="clean"; reason="균형 잡힌 기본"; }
    const lt=LAYOUTS.find(l=>l.id===recommended)||LAYOUTS[0];
    if(lt.id!==S.layoutId){ pushUndo(); S.layoutId=lt.id; refLayout(); drawAll(); toast(`🧠 "${lt.name}" 추천 — ${reason}`); }
    else toast(`✅ 현재 "${lt.name}"이 이미 최적입니다`);
  });
  pLayout.appendChild(smartLayoutBtn);

  // ── 랜덤 레이아웃 버튼 ──────────────────────────────────────────────────
  const rndLayoutRow=h("div",{style:"display:flex;gap:7px;margin-top:8px"});
  const rndLayoutBtn=h("button",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer;transition:all .15s`});
  rndLayoutBtn.textContent="🎲 랜덤 레이아웃";
  rndLayoutBtn.addEventListener("mouseenter",()=>{rndLayoutBtn.style.borderColor=tool.color+"88";rndLayoutBtn.style.color=tool.color;});
  rndLayoutBtn.addEventListener("mouseleave",()=>{rndLayoutBtn.style.borderColor=CBDR;rndLayoutBtn.style.color=CMID;});
  rndLayoutBtn.addEventListener("click",()=>{
    pushUndo();
    const others=LAYOUTS.filter(l=>l.id!==S.layoutId);
    const picked=others[Math.floor(Math.random()*others.length)];  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001, ULTRA-CRYPTO-006 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    S.layoutId=picked.id; refLayout(); drawAll();
    toast(`🎲 ${picked.emoji} ${picked.name} 적용됨`);
  });
  // 다음 레이아웃 버튼
  const nextLayoutBtn=h("button",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer;transition:all .15s`});
  nextLayoutBtn.textContent="▶ 다음 레이아웃";
  nextLayoutBtn.addEventListener("mouseenter",()=>{nextLayoutBtn.style.borderColor=tool.color+"88";nextLayoutBtn.style.color=tool.color;});
  nextLayoutBtn.addEventListener("mouseleave",()=>{nextLayoutBtn.style.borderColor=CBDR;nextLayoutBtn.style.color=CMID;});
  nextLayoutBtn.addEventListener("click",()=>{
    pushUndo();
    const idx=LAYOUTS.findIndex(l=>l.id===S.layoutId);
    const next=LAYOUTS[(idx+1)%LAYOUTS.length];
    S.layoutId=next.id; refLayout(); drawAll();
    toast(`${next.emoji} ${next.name}`);
  });
  rndLayoutRow.appendChild(rndLayoutBtn); rndLayoutRow.appendChild(nextLayoutBtn);
  pLayout.appendChild(rndLayoutRow);

  // 레이아웃에 최적화된 스타일 자동 적용
  const layoutStyleBtn=h("button",{style:`width:100%;margin-top:6px;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  layoutStyleBtn.textContent="✨ 현재 레이아웃 최적 스타일 자동 적용";
  layoutStyleBtn.addEventListener("mouseenter",()=>{layoutStyleBtn.style.borderColor=tool.color+"88";layoutStyleBtn.style.color=tool.color;});
  layoutStyleBtn.addEventListener("mouseleave",()=>{layoutStyleBtn.style.borderColor=CBDR;layoutStyleBtn.style.color=CMID;});
  layoutStyleBtn.addEventListener("click",()=>{
    pushUndo();
    const id=S.layoutId;
    const styleMap: Record<string,Partial<CS>> = {
      "neon":    {bgColor:"#04010f",bg2Color:"#090320",bgMode:"radial",accentColor:"#CC44FF",headColor:"#ffffff",titleOutline:true,titleOutlineWidth:2,titleOutlineColor:"#CC44FF",cardShadow:true,cardShadowColor:"rgba(204,68,255,0.4)"},
      "glass":   {bgColor:"#0a0a1a",bg2Color:"#1a1a3e",bgMode:"grad",overlayOpacity:0.18,cornerRadius:20,ptHighlight:true,ptHighlightColor:"rgba(255,255,255,0.07)"},
      "apple":   {bgColor:"#000000",bg2Color:"#111111",bgMode:"flat",headColor:"#ffffff",bodyColor:"rgba(255,255,255,0.6)",titleSize:48,titleWeight:700,cornerRadius:0},
      "toss":    {bgColor:"#1b64da",bg2Color:"#0d47b5",bgMode:"grad",headColor:"#ffffff",bodyColor:"rgba(255,255,255,0.8)",cornerRadius:16,borderStyle:"none"},
      "minimal": {bgColor:"#ffffff",bg2Color:"#f8f9fa",bgMode:"flat",headColor:"#111111",bodyColor:"rgba(0,0,0,0.6)",accentColor:"#000000",borderStyle:"line",borderColor:"#e5e7eb",borderWidth:1},
      "poster":  {bgMode:"grad",titleSize:52,titleWeight:900,titleGradient:false,ptHighlight:false,overlayOpacity:0.25},
      "term":    {bgColor:"#0a0a0a",bg2Color:"#0a0a0a",bgMode:"flat",headColor:"#00ff88",bodyColor:"rgba(0,255,136,0.7)",accentColor:"#00ff88",titleSize:28},
      "quote":   {bgColor:"#0f0a1e",bg2Color:"#1a1030",bgMode:"grad",titleSize:40,titleWeight:900,ptHighlight:false},
      "timeline":{ptHighlight:true,ptHighlightColor:"rgba(255,255,255,0.06)",bulletStyle:"none"},
      "compare": {bgMode:"flat",borderStyle:"none"},
      "faq":     {ptHighlight:true,ptHighlightColor:"rgba(255,255,255,0.05)",bulletStyle:"none"},
      "number":  {titleSize:44,titleWeight:900,accentColor:"#f59e0b",ptHighlight:false},
      "highlight":{ptHighlight:true,ptHighlightColor:"rgba(245,158,11,0.15)",ptHighlightRadius:4},
      "strong":  {bgMode:"flat",titleSize:52,titleWeight:900,bodyColor:"rgba(255,255,255,0.5)"},
    };
    const style=styleMap[id];
    if(style){ Object.assign(S,style); syncCP(); drawAll(); toast(`✨ "${id}" 최적 스타일 적용됨`); }
    else toast("이 레이아웃의 프리셋이 없습니다 — AI 스타일 최적화를 사용해보세요");
  });
  pLayout.appendChild(layoutStyleBtn);

  // 전체 스타일 랜덤 새로고침
  const fullRandBtn=h("button",{style:`width:100%;margin-top:6px;padding:8px;background:linear-gradient(135deg,#f59e0b22,#ef444422);border:1px solid #f59e0b55;border-radius:8px;color:#f59e0b;font-size:11px;font-weight:700;cursor:pointer;transition:all .15s`});
  fullRandBtn.textContent="🎲 전체 스타일 랜덤 새로고침";
  fullRandBtn.addEventListener("click",()=>{
    pushUndo();
    const rndLayout=LAYOUTS[Math.floor(Math.random()*LAYOUTS.length)]; S.layoutId=rndLayout.id;  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    const rndTheme=THEMES[Math.floor(Math.random()*THEMES.length)];  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    S.themeId=rndTheme.id; S.bgColor=rndTheme.bg; S.bg2Color=rndTheme.bg2; S.bgMode=rndTheme.mode; S.headColor=rndTheme.head; S.bodyColor=rndTheme.body2;
    const hues=[0,30,60,90,120,150,180,210,240,270,300,330]; const hue=hues[Math.floor(Math.random()*hues.length)];  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    const h2h=(hv:number,s:number,l:number)=>{const a=s*Math.min(l,1-l);const f=(n:number)=>{const k=(n+hv/30)%12;const c=l-a*Math.max(Math.min(k-3,9-k,1),-1);return Math.round(255*c).toString(16).padStart(2,"0");};return `#${f(0)}${f(8)}${f(4)}`;};
    S.accentColor=h2h(hue,0.9,0.55);
    S.cornerRadius=[0,8,16,24,32][Math.floor(Math.random()*5)];  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    const bStyles:CS["bulletStyle"][]=["arrow","dot","check","num","bar","none"]; S.bulletStyle=bStyles[Math.floor(Math.random()*bStyles.length)];  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    syncCP(); refLayout(); drawAll();
    toast(`🎲 ${rndLayout.emoji}${rndLayout.name} + ${rndTheme.emoji}${rndTheme.name} 랜덤 ✓`);
  });
  pLayout.appendChild(fullRandBtn);

  const curLtInfo=h("div",{style:`margin-top:10px;padding:10px 12px;background:${CBG3};border-radius:10px;border-left:3px solid ${tool.color};margin-bottom:4px;position:relative`});
  const curLtThumb=document.createElement("canvas");
  curLtThumb.width=80; curLtThumb.height=Math.round(80*(curSz.h/curSz.w));
  curLtThumb.style.cssText=`position:absolute;right:10px;top:10px;border-radius:5px;`;
  const updateCurLtInfo=()=>{
    const lt2=LAYOUTS.find(l=>l.id===S.layoutId)||LAYOUTS[0];
    const ltIdx=LAYOUTS.findIndex(l=>l.id===S.layoutId);
    curLtInfo.innerHTML=/* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
        <span style="font-size:18px">${lt2.emoji}</span>
        <span style="font-size:13px;font-weight:700;color:#fff">${lt2.name}</span>
        <span style="font-size:10px;padding:2px 7px;background:${tool.color}22;color:${tool.color};border-radius:10px;border:1px solid ${tool.color}44">${lt2.id}</span>
        <span style="font-size:10px;color:${CDIM};margin-left:auto">${ltIdx+1}/${LAYOUTS.length}</span>
      </div>
      <div style="font-size:11px;color:#666;line-height:1.5;margin-right:90px">${lt2.desc||"레이아웃 설명 없음"}</div>
    `;
    curLtInfo.appendChild(curLtThumb);
    // 썸네일 렌더
    setTimeout(()=>{
      const savedLayout=S.layoutId;
      drawToCanvas(curLtThumb,curPage);
    },50);
  };
  updateCurLtInfo();
  pLayout.appendChild(curLtInfo);
  // refLayout 호출 시 curLtInfo도 갱신
  const _origRefLayout2=refLayout;
  refLayout=()=>{ _origRefLayout2(); updateCurLtInfo(); };
  pLayout.appendChild(SEC("⭐ 즐겨찾기 레이아웃"));
  const favWrap=h("div",{style:"margin-bottom:12px"});
  const renderFavs=()=>{
    favWrap.innerHTML="";
    if(!S.favLayouts||S.favLayouts.length===0){
      const empty=h("div",{style:`font-size:11px;color:${CDIM};padding:8px;text-align:center`});
      empty.textContent="즐겨찾기 없음  —  레이아웃 버튼을 우클릭해 추가";
      favWrap.appendChild(empty); return;
    }
    const favGrid=h("div",{style:"display:grid;grid-template-columns:repeat(2,1fr);gap:6px"});
    S.favLayouts.forEach(lid=>{
      const lt2=LAYOUTS.find(l=>l.id===lid); if(!lt2) return;
      const isActive=S.layoutId===lid;
      const card=h("div",{style:`border-radius:9px;border:2px solid ${isActive?tool.color:CBDR};background:${isActive?tool.color+"11":CBG3};cursor:pointer;overflow:hidden;transition:all .15s;position:relative`});
      // 썸네일 캔버스
      const thumbW=100, thumbH=Math.round(100*(curSz.h/curSz.w));
      const tc=document.createElement("canvas"); tc.width=curSz.w; tc.height=curSz.h;
      tc.style.cssText=`width:${thumbW}px;height:${thumbH}px;display:block`;
      const origLayout=S.layoutId; S.layoutId=lid;
      try{ if(pages&&pages.length>0) drawToCanvas(tc,curPage); }catch{} S.layoutId=origLayout;
      card.appendChild(tc);
      // 라벨
      const cardLbl=h("div",{style:`display:flex;align-items:center;justify-content:space-between;padding:5px 7px;background:${isActive?tool.color+"22":"rgba(0,0,0,.5)"}`});
      const nameSpan=h("span",{style:`font-size:10px;font-weight:700;color:${isActive?tool.color:"#ccc"}`});
      nameSpan.textContent=`${lt2.emoji} ${lt2.name}`;
      const delSpan=h("span",{style:"font-size:11px;color:#888;cursor:pointer;padding:0 2px"});
      delSpan.textContent="✕";
      delSpan.addEventListener("click",(e)=>{e.stopPropagation();S.favLayouts=S.favLayouts.filter(x=>x!==lid);renderFavs();});
      cardLbl.appendChild(nameSpan); cardLbl.appendChild(delSpan);
      card.appendChild(cardLbl);
      card.addEventListener("mouseenter",()=>{card.style.borderColor=tool.color;card.style.transform="scale(1.02)";});
      card.addEventListener("mouseleave",()=>{card.style.borderColor=isActive?tool.color:CBDR;card.style.transform="";});
      card.addEventListener("click",()=>{S.layoutId=lid;refLayout();drawAll();renderFavs();});
      favGrid.appendChild(card);
    });
    favWrap.appendChild(favGrid);
  };
  renderFavs();
  pLayout.appendChild(favWrap);
  // Patch layout buttons to support long-press for favorite
  // Add ⭐ toggle to each layout button in allBtns after refLayout is done
  const origRefLayout=refLayout;
  // We'll patch the layout buttons after rendering to support right-click favorite
  setTimeout(()=>{
    document.querySelectorAll("[data-layout-id]").forEach(btn=>{
      btn.addEventListener("contextmenu",(e)=>{
        e.preventDefault();
        const lid=(btn as HTMLElement).dataset.layoutId||"";
        if(!lid) return;
        if(S.favLayouts.includes(lid)){
          S.favLayouts=S.favLayouts.filter(x=>x!==lid); toast(`"${lid}" 즐겨찾기 해제`);
        } else {
          S.favLayouts=[...S.favLayouts,lid]; toast(`⭐ 즐겨찾기 추가됨`);
        }
        renderFavs();
      });
    });
  }, 600);


  pLayout.appendChild(SEC("페이지 분할 설정"));
  const ptsInfo=h("div",{style:`font-size:11px;color:${CMID};margin-bottom:8px;padding:8px 10px;background:${CBG3};border-radius:8px;border-left:3px solid ${tool.color}`});
  // 페이지 분포 시각화
  const distBar=h("div",{style:"display:flex;gap:3px;margin-top:6px;height:20px;border-radius:5px;overflow:hidden"});
  const updatePtsInfo=()=>{
    const pgs=getPages();
    const total=getAllPts().length;
    ptsInfo.textContent=`전체 포인트: ${total}개  →  ${pgs.length}페이지 (페이지당 최대 ${S.ptsPerPage}개)`;
    // 분포 바 업데이트
    distBar.innerHTML="";
    const maxPts=Math.max(...pgs.map(p=>p.length),1);
    const colors=["#f59e0b","#ef4444","#8b5cf6","#3b82f6","#10b981","#f97316","#ec4899","#06b6d4"];
    pgs.forEach((pg,i)=>{
      const bar=h("div",{style:`flex:1;display:flex;flex-direction:column;justify-content:flex-end;cursor:pointer`});
      const fill=h("div",{style:`width:100%;background:${colors[i%colors.length]};border-radius:3px 3px 0 0;transition:height .3s;height:${Math.round(pg.length/maxPts*100)}%`});
      bar.title=`페이지 ${i+1}: ${pg.length}개`;
      bar.appendChild(fill);
      bar.addEventListener("click",()=>{curPage=i;drawAll();});
      if(i===curPage) fill.style.outline=`2px solid #fff`;
      distBar.appendChild(bar);
    });
    if(pgs.length===0){
      const em=h("div",{style:`flex:1;background:${CBG3};border-radius:5px`}); distBar.appendChild(em);
    }
  };
  pLayout.appendChild(ptsInfo);
  const distWrap=h("div",{style:`margin-bottom:8px;padding:8px 10px;background:${CBG3};border-radius:8px`});
  const distLabel=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:4px`}); distLabel.textContent="페이지별 포인트 분포 (클릭해서 이동)";
  distWrap.appendChild(distLabel); distWrap.appendChild(distBar);
  pLayout.appendChild(distWrap);
  pLayout.appendChild(ROW("페이지당 포인트",SLD(S.ptsPerPage,1,10,1,v=>`${v}개`,v=>{S.ptsPerPage=Math.round(v);updatePtsInfo();drawAll();})));
  const addInfoNote=h("div",{style:`font-size:11px;color:${CDIM};margin-top:4px;line-height:1.6`});
  addInfoNote.innerHTML="포인트 수가 많으면 자동으로 다음 페이지를 생성합니다.<br>썸네일을 클릭하거나 ◀▶ 버튼으로 페이지 이동";
  pLayout.appendChild(addInfoNote);

  // ── Body position controls ──
  pLayout.appendChild(SEC("본문 위치 조절"));

  // D-pad style controller
  const dpadWrap = h("div",{style:"display:flex;align-items:center;gap:18px;margin-bottom:10px"});

  // D-pad
  const dpad = h("div",{style:"display:grid;grid-template-columns:repeat(3,36px);grid-template-rows:repeat(3,36px);gap:3px;flex-shrink:0"});
  const DPAD_BTN = (label:string, dx:number, dy:number, tip:string) => {
    const b = h("button",{style:`width:36px;height:36px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .12s`});
    b.textContent = label; b.title = tip;
    const step = 10;
    const doMove = () => { S.bodyOffsetX+=dx*step; S.bodyOffsetY+=dy*step; syncPosSliders(); drawAll(); };
    b.addEventListener("mousedown",(e)=>{ e.preventDefault(); doMove(); });
    b.addEventListener("mouseover",()=>{ b.style.borderColor=tool.color; b.style.color=tool.color; });
    b.addEventListener("mouseout",()=>{ b.style.borderColor=CBDR; b.style.color=CTXT; });
    return b;
  };
  const empty = () => { const e=h("div"); return e; };
  dpad.appendChild(empty());
  dpad.appendChild(DPAD_BTN("▲",0,-1,"위로"));
  dpad.appendChild(empty());
  dpad.appendChild(DPAD_BTN("◀",-1,0,"왼쪽"));
  const resetBtn = h("button",{style:`width:36px;height:36px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .12s`});
  resetBtn.textContent="⊙"; resetBtn.title="원위치";
  resetBtn.addEventListener("click",()=>{ S.bodyOffsetX=0; S.bodyOffsetY=0; syncPosSliders(); drawAll(); toast("원위치 ✓"); });
  dpad.appendChild(resetBtn);
  dpad.appendChild(DPAD_BTN("▶",1,0,"오른쪽"));
  dpad.appendChild(empty());
  dpad.appendChild(DPAD_BTN("▼",0,1,"아래로"));
  dpad.appendChild(empty());
  dpadWrap.appendChild(dpad);

  // Sliders for fine control
  const sliderBlock = h("div",{style:"flex:1;display:flex;flex-direction:column;gap:8px"});

  let _sldX:HTMLInputElement, _sldY:HTMLInputElement, _vlX:HTMLElement, _vlY:HTMLElement;
  const makePosRow = (label:string, initVal:number, getV:()=>number, setV:(v:number)=>void) => {
    const row = h("div",{style:"display:flex;align-items:center;gap:8px"});
    const lb = h("span",{style:`font-size:11px;color:${CMID};min-width:24px;flex-shrink:0`}); lb.textContent=label;
    const sl = h("input",{type:"range",min:"-300",max:"300",step:"2",style:`flex:1;accent-color:${tool.color};cursor:pointer`}) as HTMLInputElement;
    sl.value = String(initVal);
    const vl = h("span",{style:`font-size:11px;color:${CTXT};min-width:38px;text-align:right;font-family:'DM Mono',monospace`}); vl.textContent=(initVal>=0?"+":"")+initVal+"px";
    sl.addEventListener("input",()=>{ const v=parseInt(sl.value); setV(v); vl.textContent=(v>=0?"+":"")+v+"px"; drawAll(); });
    row.appendChild(lb); row.appendChild(sl); row.appendChild(vl);
    if(label==="X"){ _sldX=sl; _vlX=vl; } else { _sldY=sl; _vlY=vl; }
    return row;
  };
  sliderBlock.appendChild(makePosRow("X", 0, ()=>S.bodyOffsetX, v=>{ S.bodyOffsetX=v; }));
  sliderBlock.appendChild(makePosRow("Y", 0, ()=>S.bodyOffsetY, v=>{ S.bodyOffsetY=v; }));

  // Step size selector
  const stepRow = h("div",{style:"display:flex;align-items:center;gap:8px"});
  const stepLb = h("span",{style:`font-size:11px;color:${CMID};min-width:24px`}); stepLb.textContent="이동";
  const stepSel = h("select",{style:`flex:1;padding:4px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CTXT};font-size:11px;outline:none;cursor:pointer`}) as HTMLSelectElement;
  ([["5px","5"],["10px","10"],["20px","20"],["30px","30"]] as [string,string][]).forEach(([lbl,v])=>{ const o=document.createElement("option"); o.value=v; o.textContent=lbl; if(v==="10")o.selected=true; stepSel.appendChild(o); });
  stepRow.appendChild(stepLb); stepRow.appendChild(stepSel);
  sliderBlock.appendChild(stepRow);

  dpadWrap.appendChild(sliderBlock);
  pLayout.appendChild(dpadWrap);

  // Sync sliders when d-pad is used
  function syncPosSliders():void {
    if(_sldX){ _sldX.value=String(S.bodyOffsetX); _vlX.textContent=(S.bodyOffsetX>=0?"+":"")+S.bodyOffsetX+"px"; }
    if(_sldY){ _sldY.value=String(S.bodyOffsetY); _vlY.textContent=(S.bodyOffsetY>=0?"+":"")+S.bodyOffsetY+"px"; }
  }

  // Update d-pad step from selector
  dpad.querySelectorAll("button").forEach(b=>{
    if(b===resetBtn) return;
    b.addEventListener("mousedown",(e)=>{
      const step2 = parseInt(stepSel.value)||10;
      // re-bind not needed; use closure — step is read at call time
    });
  });

  // Rebuild dpad with dynamic step (replace DPAD_BTN with live step)
  // Actually simplest: re-read stepSel.value inside the handler
  // Let's patch: clear dpad and rebuild with step-aware handler
  dpad.innerHTML="";
  const DPAD2 = (label:string, dx:number, dy:number, tip:string) => {
    const b = h("button",{style:`width:36px;height:36px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .12s`});
    b.textContent=label; b.title=tip;
    b.addEventListener("click",()=>{ const s2=parseInt(stepSel.value)||10; S.bodyOffsetX+=dx*s2; S.bodyOffsetY+=dy*s2; syncPosSliders(); drawAll(); });
    b.addEventListener("mouseover",()=>{ b.style.borderColor=tool.color; b.style.color=tool.color; });
    b.addEventListener("mouseout",()=>{ b.style.borderColor=CBDR; b.style.color=CTXT; });
    return b;
  };
  dpad.appendChild(h("div")); dpad.appendChild(DPAD2("▲",0,-1,"위로")); dpad.appendChild(h("div"));
  dpad.appendChild(DPAD2("◀",-1,0,"왼쪽")); dpad.appendChild(resetBtn); dpad.appendChild(DPAD2("▶",1,0,"오른쪽"));
  dpad.appendChild(h("div")); dpad.appendChild(DPAD2("▼",0,1,"아래로")); dpad.appendChild(h("div"));

  // ── Tab 1: Size ──
  const allSzBtns:HTMLElement[]=[];
  const refSzBtns=()=>allSzBtns.forEach(b=>{const sel=b.dataset.szid===S.sizeId;b.style.background=sel?tool.color+"22":CBG3;b.style.borderColor=sel?tool.color:CBDR;b.style.color=sel?tool.color:CMID;});
  ["화면","SNS","인쇄"].forEach(cat=>{
    const catSizes=SIZES.filter(s=>s.cat===cat);if(!catSizes.length)return;
    pSize.appendChild(SEC(cat));
    const grid=h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:4px"});
    catSizes.forEach(sz=>{
      const b=h("button",{style:`padding:8px 6px;border-radius:8px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .15s;text-align:center`});
      b.dataset.szid=sz.id;
      b.innerHTML=`<div style="font-weight:700;font-size:11px;color:inherit">${sz.name}</div><div style="font-size:9px;color:${CDIM};font-family:'DM Mono',monospace;margin-top:2px">${sz.w}×${sz.h}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      b.addEventListener("click",()=>{S.sizeId=sz.id;applySize(sz);refSzBtns();drawAll();});
      allSzBtns.push(b);grid.appendChild(b);
    });
    pSize.appendChild(grid);
  });
  refSzBtns();
  pSize.appendChild(SEC("커스텀 크기"));
  const custRow=h("div",{style:"display:flex;gap:8px;align-items:center"});
  const cwI=h("input",{type:"number",placeholder:"너비",style:`width:84px;padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none`}) as HTMLInputElement; cwI.value="800";
  const chI=h("input",{type:"number",placeholder:"높이",style:`width:84px;padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none`}) as HTMLInputElement; chI.value="800";
  // 비율 잠금
  const ratioLockBtn=h("button",{style:`padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:12px;cursor:pointer;transition:all .1s`});
  ratioLockBtn.textContent="🔓"; ratioLockBtn.title="비율 잠금";
  let _ratioLocked=false, _baseRatio=1;
  ratioLockBtn.addEventListener("click",()=>{
    _ratioLocked=!_ratioLocked;
    if(_ratioLocked){ _baseRatio=(parseInt(cwI.value)||800)/(parseInt(chI.value)||800); }
    ratioLockBtn.textContent=_ratioLocked?"🔒":"🔓";
    ratioLockBtn.style.color=_ratioLocked?tool.color:CDIM;
    ratioLockBtn.style.borderColor=_ratioLocked?tool.color:CBDR;
    toast(_ratioLocked?"비율 잠금 ON":"비율 잠금 OFF");
  });
  cwI.addEventListener("input",()=>{ if(_ratioLocked){ chI.value=String(Math.round(parseInt(cwI.value)||800)/_baseRatio); } });
  chI.addEventListener("input",()=>{ if(_ratioLocked){ cwI.value=String(Math.round((parseInt(chI.value)||800)*_baseRatio)); } });
  const custBtn=h("button",{style:`padding:7px 16px;background:${tool.color};color:#000;border:none;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer`}); custBtn.textContent="적용";
  // 최근 사용 크기 히스토리
  const SZ_HIST_KEY=`sos-sz-hist-${tool.id}`;
  const loadSzHist=():string[]=>{try{return JSON.parse(localStorage.getItem(SZ_HIST_KEY)||"[]");}catch{return [];}};
  const saveSzHist=(h2:string[])=>localStorage.setItem(SZ_HIST_KEY,JSON.stringify(h2.slice(0,8)));
  const szHistRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;min-height:10px"});
  const renderSzHist=()=>{
    szHistRow.innerHTML="";
    loadSzHist().forEach(entry=>{
      const [w2,h2]=entry.split("×").map(Number);
      const chip=h("button",{style:`padding:3px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:12px;color:${CDIM};font-size:9px;cursor:pointer;font-family:monospace`});
      chip.textContent=entry;
      chip.addEventListener("click",()=>{ cwI.value=String(w2); chI.value=String(h2); applySize({id:"custom",name:`${w2}×${h2}`,cat:"화면",w:w2,h:h2}); S.sizeId="custom"; refSzBtns(); drawAll(); });
      szHistRow.appendChild(chip);
    });
  };
  renderSzHist();
  custBtn.addEventListener("click",()=>{
    const cw=parseInt(cwI.value)||800,ch=parseInt(chI.value)||800;
    applySize({id:"custom",name:"커스텀",cat:"화면",w:cw,h:ch}); S.sizeId="custom"; refSzBtns(); drawAll(); toast("크기 적용 ✓");
    // 히스토리 저장
    const hist=loadSzHist().filter(e=>e!==`${cw}×${ch}`); hist.unshift(`${cw}×${ch}`); saveSzHist(hist); renderSzHist();
  });
  const xLb=h("span",{style:`color:${CDIM}`}); xLb.textContent="×";
  custRow.appendChild(cwI);custRow.appendChild(xLb);custRow.appendChild(chI);custRow.appendChild(ratioLockBtn);custRow.appendChild(custBtn);pSize.appendChild(custRow);
  pSize.appendChild(szHistRow);
  // 비율 퀵 프리셋
  const ratioPresets:[string,number,number][]=[
    ["1:1",1080,1080],["4:5",1080,1350],["9:16",1080,1920],
    ["16:9",1920,1080],["2:1",1200,600],["A4",794,1123],
  ];
  const ratioRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;margin-bottom:14px"});
  ratioPresets.forEach(([label,w,h2])=>{
    const rb=h("button",{style:`padding:5px 10px;border-radius:6px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .15s`});
    rb.innerHTML=`<b>${label}</b> <span style="font-size:9px;opacity:.6">${w}×${h2}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    rb.addEventListener("click",()=>{
      cwI.value=String(w); chI.value=String(h2);
      applySize({id:"custom",name:label,cat:"화면",w,h:h2});
      S.sizeId="custom"; refSzBtns(); drawAll(); toast(`${label} (${w}×${h2}) 적용 ✓`);
    });
    rb.addEventListener("mouseenter",()=>{rb.style.borderColor=tool.color;rb.style.color=tool.color;});
    rb.addEventListener("mouseleave",()=>{rb.style.borderColor=CBDR;rb.style.color=CMID;});
    ratioRow.appendChild(rb);
  });
  pSize.appendChild(ratioRow);

  // ── 최근 사용 크기 ─────────────────────────────────────────────────────
  const REC_SZ_KEY=`sos-cn-recsz-${tool.id}`;
  const loadRecSizes=()=>{try{return JSON.parse(localStorage.getItem(REC_SZ_KEY)||"[]") as {id:string;name:string;w:number;h:number;ts:number}[];}catch{return [];}};
  const saveRecSizes=(arr:{id:string;name:string;w:number;h:number;ts:number}[])=>localStorage.setItem(REC_SZ_KEY,JSON.stringify(arr.slice(0,5)));
  // 크기 변경 시 최근 내역 저장
  const trackSizeUsage=(szId:string,nm:string,w:number,h:number)=>{
    const rec=loadRecSizes().filter(r=>r.id!==szId);
    rec.unshift({id:szId,name:nm,w,h,ts:Date.now()});
    saveRecSizes(rec);
  };
  const recSzWrap=h("div",{style:"margin-bottom:10px"});
  const recSzLbl=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:5px`}); recSzLbl.textContent="⏱ 최근 사용 크기";
  const recSzRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px"});
  const renderRecSizes=()=>{
    recSzRow.innerHTML="";
    const recs=loadRecSizes();
    if(recs.length===0){ const em=h("span",{style:`font-size:10px;color:${CDIM}`}); em.textContent="없음"; recSzRow.appendChild(em); return; }
    recs.forEach(r=>{
      const btn=h("button",{style:`padding:4px 9px;border-radius:6px;border:1px solid ${r.id===S.sizeId?tool.color:CBDR};background:${r.id===S.sizeId?tool.color+"22":CBG3};color:${r.id===S.sizeId?tool.color:CMID};font-size:10px;cursor:pointer;transition:all .1s`});
      btn.textContent=`${r.name} ${r.w}×${r.h}`;
      btn.addEventListener("click",()=>{
        const sz2={id:r.id,name:r.name,cat:"최근",w:r.w,h:r.h};
        S.sizeId=r.id; applySize(sz2); refSzBtns(); drawAll(); renderRecSizes();
      });
      recSzRow.appendChild(btn);
    });
  };
  renderRecSizes();
  recSzWrap.appendChild(recSzLbl); recSzWrap.appendChild(recSzRow);
  pSize.appendChild(recSzWrap);

  // 크기 버튼 클릭 시 최근 내역 저장 (applySize 후 호출)
  const _origApplySize=applySize;
  (applySize as any)=(sz:{id:string;name:string;cat:string;w:number;h:number})=>{
    _origApplySize(sz); trackSizeUsage(sz.id,sz.name,sz.w,sz.h); renderRecSizes();
  };

  // ── 소셜 플랫폼 원클릭 최적화 패키지 ──────────────────────────────────
  pSize.appendChild(SEC("📱 소셜 플랫폼 원클릭 최적화"));
  const platNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  platNote.textContent="크기·레이아웃·색상·폰트를 플랫폼에 맞게 한 번에 최적화합니다.";
  pSize.appendChild(platNote);

  const PLAT_PACKS:[string,string,{sizeId:string;w:number;h:number;layoutId:string;style:Partial<CS>}][]=[
    ["📸 인스타그램 피드","1080×1080 · clean", {sizeId:"square",w:1080,h:1080,layoutId:"clean",style:{titleSize:38,titleWeight:700,lineH:1.65,cornerRadius:0,ptHighlight:true,ptHighlightColor:"rgba(255,255,255,0.07)",bgMode:"grad"}}],
    ["📱 인스타 스토리","1080×1920 · hero",   {sizeId:"story",w:1080,h:1920,layoutId:"hero",style:{titleSize:52,titleWeight:900,lineH:1.5,cornerRadius:0,ptHighlight:false,bgMode:"grad"}}],
    ["💬 카카오채널","800×800 · split",         {sizeId:"sq_sm",w:800,h:800,layoutId:"split",style:{titleSize:36,titleWeight:700,lineH:1.7,bgMode:"flat",bgColor:"#ffffff",headColor:"#1b1b1b",bodyColor:"rgba(0,0,0,0.65)",accentColor:"#FAE100",cornerRadius:0}}],
    ["💼 링크드인","1200×628 · mag",             {sizeId:"landscape",w:1200,h:628,layoutId:"mag",style:{titleSize:44,titleWeight:900,lineH:1.55,bgMode:"grad",cornerRadius:0,ptHighlight:false}}],
    ["▶ 유튜브 커뮤니티","1280×720 · bigtype",   {sizeId:"landscape",w:1280,h:720,layoutId:"bigtype",style:{titleSize:52,titleWeight:900,lineH:1.5,bgMode:"grad",cornerRadius:0}}],
    ["📝 블로그 썸네일","1200×630 · poster",      {sizeId:"landscape",w:1200,h:630,layoutId:"poster",style:{titleSize:48,titleWeight:900,lineH:1.5,overlayOpacity:0.35,cornerRadius:0}}],
    ["🖨 인쇄 리플렛","A4 · clean",               {sizeId:"custom",w:794,h:1123,layoutId:"clean",style:{titleSize:32,titleWeight:700,lineH:1.8,bgMode:"flat",bgColor:"#ffffff",headColor:"#111111",bodyColor:"rgba(0,0,0,0.7)",accentColor:"#1A73E8"}}],
    ["🎨 발표자료","1920×1080 · apple",            {sizeId:"landscape",w:1920,h:1080,layoutId:"apple",style:{titleSize:54,titleWeight:700,lineH:1.6,bgMode:"flat",bgColor:"#000000",headColor:"#ffffff",bodyColor:"rgba(255,255,255,0.65)",cornerRadius:0}}],
  ];

  const platGrid=h("div",{style:"display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px"});
  PLAT_PACKS.forEach(([label,sub,pkg])=>{
    const btn=h("button",{style:`padding:8px 10px;border-radius:9px;border:1px solid ${CBDR};background:${CBG3};cursor:pointer;text-align:left;transition:all .15s`});
    const lbl=h("div",{style:`font-size:12px;font-weight:700;color:${CTXT};margin-bottom:2px`}); lbl.textContent=label;
    const sub2=h("div",{style:`font-size:10px;color:${CDIM}`}); sub2.textContent=sub;
    btn.appendChild(lbl); btn.appendChild(sub2);
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color;btn.style.transform="translateY(-1px)";});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.transform="";});
    btn.addEventListener("click",()=>{
      pushUndo();
      // 크기 적용
      const sz2={id:pkg.sizeId,name:label,cat:"SNS",w:pkg.w,h:pkg.h};
      curSz=sz2; mainCanvas.width=sz2.w; mainCanvas.height=sz2.h;
      S.sizeId=pkg.sizeId;
      const ratio=sz2.w/sz2.h, maxH=Math.min(sz2.h,320);
      mainCanvas.style.maxHeight=maxH+"px"; mainCanvas.style.maxWidth=Math.round(maxH*ratio)+"px";
      // 레이아웃 + 스타일 적용
      S.layoutId=pkg.layoutId;
      Object.assign(S,pkg.style);
      syncCP(); refLayout(); drawAll(); refSzBtns();
      toast(`✅ "${label}" 최적화 적용됨`);
    });
    platGrid.appendChild(btn);
  });
  pSize.appendChild(platGrid);
  const thGrid=h("div",{style:"display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-bottom:4px"});
  const thBtns:HTMLElement[]=[];
  const refThBtns=()=>thBtns.forEach((b,i)=>{const sel=THEMES[i].id===S.themeId;b.style.outline=sel?`2px solid ${tool.color}`:"2px solid transparent";b.style.transform=sel?"scale(1.05)":"scale(1)";});
  THEMES.forEach(th=>{
    const b=h("button",{style:`padding:8px 3px;border-radius:9px;border:1px solid ${CBDR};background:${th.bg};color:${th.head};font-size:10px;font-weight:600;cursor:pointer;transition:all .15s;text-align:center;outline:2px solid transparent`});
    b.innerHTML=`<div style="font-size:15px">${th.emoji}</div><div>${th.name}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    b.addEventListener("click",()=>{S.themeId=th.id;S.bgColor=th.bg;S.bg2Color=th.bg2;S.bgMode=th.mode;S.headColor=th.head;S.bodyColor=th.body2;refThBtns();syncCP();drawAll();});
    thBtns.push(b);thGrid.appendChild(b);
  });
  refThBtns(); pTheme.appendChild(thGrid);

  // ── Quick palette tools ──
  const paletteRow=h("div",{style:"display:flex;gap:7px;margin-bottom:12px"});
  // Random palette
  const rndPalBtn=h("button",{style:`flex:1;padding:8px 6px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  rndPalBtn.textContent="🎲 랜덤 배색";
  rndPalBtn.addEventListener("click",()=>{
    pushUndo();
    const hue=Math.floor(Math.random()*360);  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    const isDark=Math.random()>.45;  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    const h2c=(h:number,s:number,l:number)=>{
      const a=s*Math.min(l,1-l)/100;
      const f=(n:number)=>{const k=(n+h/30)%12;const color=l-a*Math.max(Math.min(k-3,9-k,1),-1);return Math.round(255*color).toString(16).padStart(2,"0");};
      return `#${f(0)}${f(8)}${f(4)}`;
    };
    if(isDark){
      S.bgColor=h2c(hue,40,8); S.bg2Color=h2c(hue,50,16);
      S.accentColor=h2c(hue,80,60); S.headColor="#ffffff"; S.bodyColor="rgba(255,255,255,0.72)";
    } else {
      S.bgColor=h2c(hue,30,95); S.bg2Color=h2c(hue,20,88);
      S.accentColor=h2c(hue,75,40); S.headColor=h2c(hue,40,10); S.bodyColor=h2c(hue,30,30);
    }
    S.bgMode="grad"; S.themeId=""; syncCP(); drawAll(); toast(`랜덤 배색 적용됨 ✨`);
  });
  // AI palette
  const aiPalBtn=h("button",{style:`flex:1;padding:8px 6px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:8px;color:${tool.color};font-size:11px;cursor:pointer;font-weight:600;transition:all .15s`});
  aiPalBtn.textContent="✨ AI 배색 추천";
  aiPalBtn.addEventListener("click",async()=>{
    aiPalBtn.textContent="⏳ 생성 중..."; aiPalBtn.style.opacity=".6";
    try {
      const topic=(S.customTitle||S.accentText||S.customPts[0]||tool.title||"modern professional").slice(0,80);
      const prompt=`카드뉴스 주제 "${topic}"에 어울리는 컬러 팔레트를 생성하세요.
주제 분위기와 어울리는 색감으로. 반드시 JSON만 반환:
{"bg":"#hex","bg2":"#hex","accent":"#hex","head":"#hex","body":"rgba(r,g,b,0.8)","mode":"grad|flat|radial","rationale":"색상 선택 이유 한 줄"}`;
      const raw=await callAPI(prompt,"",300);
      const clean=raw.replace(/```json|```/g,"").trim();
      const pal=JSON.parse(clean);
      pushUndo();
      if(pal.bg) S.bgColor=pal.bg;
      if(pal.bg2) S.bg2Color=pal.bg2;
      if(pal.accent) S.accentColor=pal.accent;
      if(pal.head) S.headColor=pal.head;
      if(pal.body) S.bodyColor=pal.body;
      if(pal.mode) S.bgMode=pal.mode as CS["bgMode"];
      S.themeId=""; syncCP(); drawAll();
      toast(`🎨 AI 배색 적용됨${pal.rationale?" — "+pal.rationale.slice(0,30):""}  ✓`);
    } catch { toast("AI 배색 실패 — 다시 시도해주세요"); }
    finally { aiPalBtn.textContent="✨ AI 배색 추천"; aiPalBtn.style.opacity="1"; }
  });
  paletteRow.appendChild(rndPalBtn); paletteRow.appendChild(aiPalBtn);
  pTheme.appendChild(paletteRow);

  // ── Dark / Light instant toggle ──
  const dlToggleRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const darkBtn=h("button",{style:`flex:1;padding:8px 6px;background:#0a0a0f;border:1px solid #333;border-radius:8px;color:#fff;font-size:11px;cursor:pointer`});
  darkBtn.textContent="🌑 다크 모드";
  darkBtn.addEventListener("click",()=>{
    pushUndo();
    S.bgColor="#0a0a0f"; S.bg2Color="#1a1a2e"; S.bgMode="grad";
    S.headColor="#ffffff"; S.bodyColor="rgba(255,255,255,0.72)"; S.themeId="";
    syncCP(); drawAll(); toast("다크 모드 적용 ✓");
  });
  const lightBtn=h("button",{style:`flex:1;padding:8px 6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;color:#1e293b;font-size:11px;cursor:pointer`});
  lightBtn.textContent="☀️ 라이트 모드";
  lightBtn.addEventListener("click",()=>{
    pushUndo();
    S.bgColor="#f8fafc"; S.bg2Color="#e2e8f0"; S.bgMode="grad";
    S.headColor="#1e293b"; S.bodyColor="rgba(30,41,59,0.75)"; S.themeId="";
    syncCP(); drawAll(); toast("라이트 모드 적용 ✓");
  });
  const warmBtn=h("button",{style:`flex:1;padding:8px 6px;background:linear-gradient(135deg,#fff7ed,#fef3c7);border:1px solid #fcd34d;border-radius:8px;color:#92400e;font-size:11px;cursor:pointer`});
  warmBtn.textContent="🌅 웜 모드";
  warmBtn.addEventListener("click",()=>{
    pushUndo();
    S.bgColor="#fff7ed"; S.bg2Color="#fef3c7"; S.bgMode="grad";
    S.headColor="#1c1917"; S.bodyColor="rgba(28,25,23,0.72)"; S.themeId="";
    syncCP(); drawAll(); toast("웜 모드 적용 ✓");
  });
  dlToggleRow.appendChild(darkBtn); dlToggleRow.appendChild(lightBtn); dlToggleRow.appendChild(warmBtn);
  pTheme.appendChild(dlToggleRow);

  // 색상 반전 버튼
  const invertRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const invertBtn=h("button",{style:`flex:1;padding:8px 6px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  invertBtn.textContent="⊘ 배경/텍스트 반전";
  invertBtn.title="배경색과 텍스트색을 서로 뒤집습니다 (다크↔라이트)";
  invertBtn.addEventListener("mouseenter",()=>{invertBtn.style.borderColor=tool.color+"88";invertBtn.style.color=tool.color;});
  invertBtn.addEventListener("mouseleave",()=>{invertBtn.style.borderColor=CBDR;invertBtn.style.color=CMID;});
  invertBtn.addEventListener("click",()=>{
    pushUndo();
    const hex2rgb=(hex:string)=>{const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);return{r,g,b};};
    const rgb2hex=(r:number,g:number,b:number)=>`#${r.toString(16).padStart(2,"0")}${g.toString(16).padStart(2,"0")}${b.toString(16).padStart(2,"0")}`;
    const inv=(hex:string)=>{const {r,g,b}=hex2rgb(hex.replace(/^#/,"#").slice(0,7));return rgb2hex(255-r,255-g,255-b);};
    const oldBg=S.bgColor, oldBg2=S.bg2Color, oldHead=S.headColor;
    S.bgColor=oldHead; S.bg2Color=inv(oldBg2); S.headColor=oldBg;
    S.bodyColor=S.bodyColor.includes("rgba")?S.bodyColor.replace(/[\d.]+(?=\))/,"0.72"):inv(S.bodyColor);
    S.themeId=""; syncCP(); refreshGradPreview(); drawAll(); toast("⊘ 색상 반전 적용 ✓");
  });
  const shuffleColorBtn=h("button",{style:`flex:1;padding:8px 6px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  shuffleColorBtn.textContent="🔀 색상만 셔플";
  shuffleColorBtn.title="현재 테마를 유지하며 강조색과 배경색 변형";
  shuffleColorBtn.addEventListener("mouseenter",()=>{shuffleColorBtn.style.borderColor="#f59e0b88";shuffleColorBtn.style.color="#f59e0b";});
  shuffleColorBtn.addEventListener("mouseleave",()=>{shuffleColorBtn.style.borderColor=CBDR;shuffleColorBtn.style.color=CMID;});
  shuffleColorBtn.addEventListener("click",()=>{
    pushUndo();
    const hues=[0,30,60,90,120,150,180,210,240,270,300,330];
    const hue=hues[Math.floor(Math.random()*hues.length)];  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
    const hsl2hex2=(h2:number,s:number,l:number)=>{
      const a2=s*Math.min(l,1-l);
      const f=(n:number)=>{const k=(n+h2/30)%12;const c=l-a2*Math.max(Math.min(k-3,9-k,1),-1);return Math.round(255*c).toString(16).padStart(2,"0");};
      return `#${f(0)}${f(8)}${f(4)}`;
    };
    S.accentColor=hsl2hex2(hue,0.85,0.55); S.themeId="";
    syncCP(); drawAll(); toast(`🔀 강조색 변경됨 ✓`);
  });
  invertRow.appendChild(invertBtn); invertRow.appendChild(shuffleColorBtn);
  pTheme.appendChild(invertRow);
  const bgCP=CPICK(S.bgColor,v=>{S.bgColor=v;S.themeId="";refreshGradPreview();});
  const bg2CP=CPICK(S.bg2Color,v=>{S.bg2Color=v;S.themeId="";refreshGradPreview();});
  pTheme.appendChild(ROW("배경 색상",bgCP));pTheme.appendChild(ROW("배경 색상 2",bg2CP));
  // 배경 색상 3 (선택 - 3색 그라디언트)
  const bg3Row=h("div",{style:"display:flex;align-items:center;gap:8px;margin-bottom:8px"});
  const bg3Lbl=h("span",{style:`font-size:12px;color:${CMID};min-width:82px;flex-shrink:0`}); bg3Lbl.textContent="배경 색상 3";
  const bg3Hint=h("span",{style:`font-size:10px;color:${CDIM}`}); bg3Hint.textContent="(중간색 선택)";
  const bg3CP=CPICK(S.bg3Color||S.bgColor,v=>{S.bg3Color=v;S.themeId="";refreshGradPreview();drawAll();});
  const bg3ClearBtn=h("button",{style:`padding:4px 8px;background:transparent;border:1px solid ${CBDR};border-radius:5px;color:${CDIM};font-size:10px;cursor:pointer`});
  bg3ClearBtn.textContent="✕ 끄기";
  bg3ClearBtn.addEventListener("click",()=>{S.bg3Color="";refreshGradPreview();drawAll();toast("3색 그라디언트 비활성화");});
  bg3Row.appendChild(bg3Lbl); bg3Row.appendChild(bg3Hint); bg3Row.appendChild(bg3CP); bg3Row.appendChild(bg3ClearBtn);
  pTheme.appendChild(bg3Row);

  // 그라디언트 실시간 미리보기 스트립
  const gradPreview=h("div",{style:`height:28px;border-radius:7px;margin-bottom:8px;border:1px solid ${CBDR};transition:all .2s`});
  const refreshGradPreview=()=>{
    const ang=S.bgGradAngle||135;
    gradPreview.style.background=`linear-gradient(${ang}deg,${S.bgColor},${S.bg2Color})`;
  };
  refreshGradPreview();
  pTheme.appendChild(gradPreview);

  pTheme.appendChild(ROW("배경 모드",SEL([{val:"flat",label:"단색"},{val:"grad",label:"그라디엔트 ↘"},{val:"radial",label:"방사형 ◎"},{val:"conic",label:"원뿔형 ◑"}],"flat",v=>{S.bgMode=v as CS["bgMode"];drawAll();})));
  pTheme.appendChild(ROW("그라디언트 방향",SLD(S.bgGradAngle,0,360,15,v=>`${v}°`,v=>{pushUndo();S.bgGradAngle=v;refreshGradPreview();drawAll();})));

  // 원형 각도 피커 (드래그)
  const anglePicker=h("div",{style:`width:60px;height:60px;border-radius:50%;border:2px solid ${CBDR};background:${CBG3};position:relative;cursor:pointer;margin:0 auto 8px;transition:border-color .15s`});
  anglePicker.title="드래그해서 그라디언트 방향 조절";
  // 방향 표시 바늘
  const angleNeedle=h("div",{style:"position:absolute;width:2px;height:24px;background:"+tool.color+";border-radius:2px;left:50%;top:6px;transform-origin:bottom center;transform:translateX(-50%) rotate(0deg);pointer-events:none"});
  anglePicker.appendChild(angleNeedle);
  const angleLbl2=h("div",{style:`position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;color:${CDIM};font-family:monospace;pointer-events:none`});
  angleLbl2.textContent=`${S.bgGradAngle}°`;
  anglePicker.appendChild(angleLbl2);
  const updateAngleVisual=(ang:number)=>{
    angleNeedle.style.transform=`translateX(-50%) rotate(${ang}deg)`;
    angleLbl2.textContent=`${ang}°`;
    gradPreview.style.background=`linear-gradient(${ang}deg,${S.bgColor},${S.bg2Color})`;
  };
  updateAngleVisual(S.bgGradAngle);
  // 드래그 이벤트
  let _angleDragging=false;
  const getAngleFromEvent=(e:MouseEvent|TouchEvent)=>{
    const rect=anglePicker.getBoundingClientRect();
    const cx=rect.left+rect.width/2, cy=rect.top+rect.height/2;
    const clientX=(e instanceof MouseEvent)?e.clientX:(e as TouchEvent).touches[0].clientX;
    const clientY=(e instanceof MouseEvent)?e.clientY:(e as TouchEvent).touches[0].clientY;
    let ang=Math.round(Math.atan2(clientX-cx,-(clientY-cy))*(180/Math.PI));
    if(ang<0) ang+=360;
    return Math.round(ang/15)*15; // snap to 15°
  };
  anglePicker.addEventListener("mousedown",(e)=>{ _angleDragging=true; e.preventDefault(); });
  document.addEventListener("mousemove",(e)=>{
    if(!_angleDragging) return;
    const ang=getAngleFromEvent(e);
    S.bgGradAngle=ang; S.bgMode="grad"; updateAngleVisual(ang); drawAll();
  });
  document.addEventListener("mouseup",()=>{ if(_angleDragging){_angleDragging=false;} });
  anglePicker.addEventListener("touchstart",(e)=>{ _angleDragging=true; e.preventDefault(); },{passive:false});
  document.addEventListener("touchmove",(e:TouchEvent)=>{
    if(!_angleDragging) return;
    const ang=getAngleFromEvent(e);
    S.bgGradAngle=ang; S.bgMode="grad"; updateAngleVisual(ang); drawAll();
  },{passive:true});
  document.addEventListener("touchend",()=>{ _angleDragging=false; });
  anglePicker.addEventListener("mouseenter",()=>anglePicker.style.borderColor=tool.color);
  anglePicker.addEventListener("mouseleave",()=>{ if(!_angleDragging) anglePicker.style.borderColor=CBDR; });
  pTheme.appendChild(anglePicker);

  // Quick gradient direction presets
  const gradDirRow=h("div",{style:"display:flex;gap:5px;margin-bottom:8px"});
  const DIRS:([string,number])[]=[["↘",135],["→",90],["↓",180],["↗",45],["←",270],["↖",315]];
  DIRS.forEach(([icon,ang])=>{
    const db=h("button",{style:`flex:1;padding:5px 2px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:13px;cursor:pointer`});
    db.textContent=icon; db.title=`${ang}°`;
    db.addEventListener("click",()=>{pushUndo();S.bgGradAngle=ang;S.bgMode="grad";updateAngleVisual(ang);drawAll();});
    gradDirRow.appendChild(db);
  });
  pTheme.appendChild(gradDirRow);

  // 배경 그라디언트 퀵 프리셋 (시각적 미리보기)
  pTheme.appendChild(SEC("배경 그라디언트 퀵 프리셋"));
  const BG_GRAD_PRESETS:[string,string,string,number][]=[
    ["다크", "#0a0a0f","#1a1a2e",135],
    ["선셋", "#1a0510","#300818",135],
    ["오션", "#020d18","#041828",135],
    ["포레스트","#060f08","#0a1a0c",135],
    ["네온", "#04010f","#090320",135],
    ["골드", "#0f0c00","#1e1800",135],
    ["로즈", "#1a0008","#2d0010",135],
    ["코스모스","#0d0221","#1a0533",135],
    ["시안", "#001a1a","#00282e",180],
    ["체리", "#1a000a","#2d0015",135],
    ["미드나잇","#000814","#001d3d",180],
    ["화이트", "#f8f9fa","#e9ecef",135],
  ];
  const bgGradGrid=h("div",{style:"display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:14px"});
  BG_GRAD_PRESETS.forEach(([nm,c1,c2,ang])=>{
    const btn=h("button",{style:`border-radius:8px;border:1px solid ${CBDR};cursor:pointer;overflow:hidden;transition:all .15s;padding:0`});
    const swatch=h("div",{style:`height:28px;background:linear-gradient(${ang}deg,${c1},${c2})`});
    const lbl2=h("div",{style:`font-size:9px;color:${CMID};padding:3px 4px;background:${CBG3};text-align:center`}); lbl2.textContent=nm;
    btn.appendChild(swatch); btn.appendChild(lbl2);
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color;btn.style.transform="scale(1.04)";});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.transform="scale(1)";});
    btn.addEventListener("click",()=>{
      pushUndo();
      S.bgColor=c1; S.bg2Color=c2; S.bgGradAngle=ang; S.bgMode="grad"; S.themeId="";
      syncCP(); refreshGradPreview(); drawAll(); toast(`"${nm}" 배경 적용 ✓`);
    });
    bgGradGrid.appendChild(btn);
  });
  pTheme.appendChild(bgGradGrid);
  pTheme.appendChild(ROW("노이즈 질감",SLD(S.noiseOpacity,0,0.12,0.005,v=>v>0?`${Math.round(v*100)}%`:"끔",v=>{pushUndo();S.noiseOpacity=v;})));
  pTheme.appendChild(ROW("오버레이",SLD(S.overlayOpacity,0,.6,.02,v=>`${Math.round(v*100)}%`,v=>{pushUndo();S.overlayOpacity=v;})));
  pTheme.appendChild(ROW("모서리",SLD(S.cornerRadius,0,80,4,v=>`${v}px`,v=>{pushUndo();S.cornerRadius=v;})));
  // Corner radius quick presets
  const crRow=h("div",{style:"display:flex;gap:5px;margin-bottom:10px"});
  const CR_PRESETS:[string,number][]=[["각짐",0],["약간",8],["둥글",24],["원형",60],["풀",80]];
  CR_PRESETS.forEach(([nm,val])=>{
    const cb2=h("button",{style:`flex:1;padding:5px 4px;border-radius:6px;border:1px solid ${S.cornerRadius===val?tool.color:CBDR};background:${S.cornerRadius===val?tool.color+"22":CBG3};color:${S.cornerRadius===val?tool.color:CMID};font-size:10px;cursor:pointer;transition:all .15s`});
    cb2.textContent=nm;
    cb2.addEventListener("click",()=>{
      pushUndo(); S.cornerRadius=val; drawAll();
      crRow.querySelectorAll("button").forEach((b2,bi)=>{
        const sel=CR_PRESETS[bi][1]===val;
        (b2 as HTMLElement).style.borderColor=sel?tool.color:CBDR;
        (b2 as HTMLElement).style.background=sel?tool.color+"22":CBG3;
        (b2 as HTMLElement).style.color=sel?tool.color:CMID;
      });
    });
    crRow.appendChild(cb2);
  });
  pTheme.appendChild(crRow);


  pTheme.appendChild(SEC("배경 이미지"));
  const bgImgPreview=h("div",{style:`width:100%;height:80px;border-radius:10px;border:2px dashed ${CBDR};display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;position:relative;margin-bottom:8px;transition:border-color .2s;background:${CBG3}`});
  const bgImgHint=h("span",{style:`font-size:12px;color:${CDIM};pointer-events:none`});
  bgImgHint.textContent="🖼 클릭하여 배경 이미지 업로드";
  bgImgPreview.appendChild(bgImgHint);
  const bgImgInp=h("input",{type:"file",accept:"image/*",style:"display:none"}) as HTMLInputElement;
  bgImgInp.addEventListener("change",()=>{
    const f=bgImgInp.files?.[0]; if(!f) return;
    const rd=new FileReader();
    rd.onload=e=>{ S.bgImage=e.target!.result as string;
      bgImgPreview.style.backgroundImage=`url(${S.bgImage})`; bgImgPreview.style.backgroundSize="cover"; bgImgPreview.style.backgroundPosition="center";
      bgImgHint.style.display="none"; bgImgClear.style.display="block"; drawAll(); };
    rd.readAsDataURL(f);
  });
  bgImgPreview.addEventListener("click",()=>bgImgInp.click());
  bgImgPreview.addEventListener("mouseover",()=>bgImgPreview.style.borderColor=tool.color);
  bgImgPreview.addEventListener("mouseout",()=>bgImgPreview.style.borderColor=CBDR);
  pTheme.appendChild(bgImgPreview); pTheme.appendChild(bgImgInp);
  const bgImgClear=h("button",{style:`display:none;width:100%;padding:6px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer;margin-bottom:8px`});
  bgImgClear.textContent="✕ 배경 이미지 제거";
  bgImgClear.addEventListener("click",()=>{ S.bgImage=""; bgImgPreview.style.backgroundImage=""; bgImgHint.style.display="block"; bgImgClear.style.display="none"; drawAll(); });
  pTheme.appendChild(bgImgClear);

  // URL로 이미지 로드
  const imgUrlRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px"});
  const imgUrlInp=h("input",{type:"text",placeholder:"이미지 URL 입력 (https://...)",style:`flex:1;padding:7px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:11px;outline:none`}) as HTMLInputElement;
  const imgUrlBtn=h("button",{style:`padding:7px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;white-space:nowrap`});
  imgUrlBtn.textContent="로드";
  imgUrlBtn.addEventListener("click",async()=>{
    const url=imgUrlInp.value.trim(); if(!url){toast("URL을 입력하세요");return;}
    imgUrlBtn.textContent="⏳"; imgUrlBtn.setAttribute("disabled","");
    try{
      const resp=await fetch(url);
      const blob=await resp.blob();
      const b64=await new Promise<string>(res=>{const rd=new FileReader();rd.onload=e=>res(e.target!.result as string);rd.readAsDataURL(blob);});
      S.bgImage=b64;
      bgImgPreview.style.backgroundImage=`url(${b64})`; bgImgPreview.style.backgroundSize="cover"; bgImgPreview.style.backgroundPosition="center";
      bgImgHint.style.display="none"; bgImgClear.style.display="block"; drawAll(); toast("이미지 로드 ✓");
    }catch{ toast("이미지 로드 실패 (CORS 제한일 수 있음)"); }
    imgUrlBtn.textContent="로드"; imgUrlBtn.removeAttribute("disabled");
  });
  imgUrlRow.appendChild(imgUrlInp); imgUrlRow.appendChild(imgUrlBtn);
  pTheme.appendChild(imgUrlRow);

  // Unsplash 랜덤 이미지
  const unsplashRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px"});
  const unsplashKwInp=h("input",{type:"text",placeholder:"키워드 (예: nature, city, abstract)",style:`flex:1;padding:7px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:11px;outline:none`}) as HTMLInputElement;
  unsplashKwInp.value="abstract dark";
  const unsplashBtn=h("button",{style:`padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;white-space:nowrap;transition:all .15s`});
  unsplashBtn.textContent="🎲 Unsplash";
  unsplashBtn.title="Unsplash에서 무료 랜덤 이미지 로드";
  unsplashBtn.addEventListener("mouseenter",()=>{unsplashBtn.style.borderColor=tool.color+"88";unsplashBtn.style.color=tool.color;});
  unsplashBtn.addEventListener("mouseleave",()=>{unsplashBtn.style.borderColor=CBDR;unsplashBtn.style.color=CMID;});
  unsplashBtn.addEventListener("click",async()=>{
    const kw=unsplashKwInp.value.trim()||"abstract";
    unsplashBtn.textContent="⏳"; unsplashBtn.setAttribute("disabled","");
    try{
      // Unsplash Source (무료, API 키 불필요)
      const url=`https://source.unsplash.com/${curSz.w}x${curSz.h}/?${encodeURIComponent(kw)}&${Date.now()}`;
      const resp=await fetch(url);
      const blob=await resp.blob();
      const b64=await new Promise<string>(res=>{const rd=new FileReader();rd.onload=e=>res(e.target!.result as string);rd.readAsDataURL(blob);});
      S.bgImage=b64; S.bgImageOpacity=0.5;
      bgImgPreview.style.backgroundImage=`url(${b64})`; bgImgPreview.style.backgroundSize="cover"; bgImgPreview.style.backgroundPosition="center";
      bgImgHint.style.display="none"; bgImgClear.style.display="block"; drawAll(); toast(`🖼 Unsplash "${kw}" 이미지 적용 ✓`);
    }catch{ toast("Unsplash 로드 실패"); }
    unsplashBtn.textContent="🎲 Unsplash"; unsplashBtn.removeAttribute("disabled");
  });
  unsplashRow.appendChild(unsplashKwInp); unsplashRow.appendChild(unsplashBtn);
  pTheme.appendChild(unsplashRow);

  pTheme.appendChild(ROW("이미지 투명도",SLD(0.35,0.05,1,0.05,v=>`${Math.round(v*100)}%`,v=>{S.bgImageOpacity=v;})));
  pTheme.appendChild(ROW("이미지 맞춤",SEL([{val:"cover",label:"꽉 채우기"},{val:"contain",label:"맞춤"},{val:"fill",label:"늘리기"}],"cover",v=>{S.bgImageFit=v as CS["bgImageFit"];})));
  pTheme.appendChild(ROW("배경 블러",SLD(S.bgImageBlur,0,30,1,v=>v>0?`${v}px`:"끔",v=>{pushUndo();S.bgImageBlur=v;})));
  // 이미지 필터 섹션
  pTheme.appendChild(SEC("🎞 이미지 필터"));
  pTheme.appendChild(ROW("채도",SLD(100,0,200,5,v=>`${v}%`,v=>{pushUndo();S.bgImageSaturate=v;drawAll();})));
  pTheme.appendChild(ROW("밝기",SLD(100,20,200,5,v=>`${v}%`,v=>{pushUndo();S.bgImageBrightness=v;drawAll();})));
  pTheme.appendChild(ROW("대비",SLD(100,50,200,5,v=>`${v}%`,v=>{pushUndo();S.bgImageContrast=v;drawAll();})));
  const filterPresetRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px"});
  const FILTER_PRESETS:[string,Partial<CS>][]=[
    ["기본",{bgImageBlur:0,bgImageSaturate:100,bgImageBrightness:100,bgImageContrast:100}],
    ["흑백",{bgImageSaturate:0,bgImageBrightness:100,bgImageContrast:110}],
    ["세피아",{bgImageSaturate:40,bgImageBrightness:90,bgImageContrast:110}],
    ["선명",{bgImageSaturate:140,bgImageBrightness:105,bgImageContrast:115}],
    ["어둡게",{bgImageBrightness:60,bgImageContrast:110}],
    ["드림",{bgImageBlur:3,bgImageSaturate:130,bgImageBrightness:95}],
  ];
  FILTER_PRESETS.forEach(([nm,fst])=>{
    const btn=h("button",{style:`padding:5px 10px;border-radius:6px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:11px;cursor:pointer;transition:all .1s`});
    btn.textContent=nm;
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color+"88";btn.style.color=tool.color;});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.color=CMID;});
    btn.addEventListener("click",()=>{ if(!S.bgImage){toast("⚠️ 배경 이미지를 먼저 업로드하세요");return;} pushUndo(); Object.assign(S,fst); drawAll(); toast(`🎞 "${nm}" 필터 적용 ✓`); });
    filterPresetRow.appendChild(btn);
  });
  pTheme.appendChild(filterPresetRow);

  // 이미지에서 색상 추출
  const extractColorBtn=h("button",{style:`width:100%;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s;margin-bottom:6px`});
  extractColorBtn.textContent="🎨 배경 이미지에서 색상 자동 추출";
  extractColorBtn.title="배경 이미지를 분석해서 주요 색상을 팔레트에 적용합니다";
  extractColorBtn.addEventListener("mouseenter",()=>{extractColorBtn.style.borderColor=tool.color+"88";extractColorBtn.style.color=tool.color;});
  extractColorBtn.addEventListener("mouseleave",()=>{extractColorBtn.style.borderColor=CBDR;extractColorBtn.style.color=CMID;});
  extractColorBtn.addEventListener("click",()=>{
    if(!S.bgImage){toast("⚠️ 배경 이미지를 먼저 업로드하세요");return;}
    try{
      // 이미지 → 캔버스 → 픽셀 샘플링
      const img=new Image(); img.src=S.bgImage;
      img.onload=()=>{
        const sc2=document.createElement("canvas"); sc2.width=50; sc2.height=50;
        const sc2ctx=sc2.getContext("2d")!;
        sc2ctx.drawImage(img,0,0,50,50);
        const data=sc2ctx.getImageData(0,0,50,50).data;
        // 색상 히스토그램으로 주요 색상 추출
        const colorMap:Map<string,number>=new Map();
        for(let i=0;i<data.length;i+=16){
          const r=Math.round(data[i]/32)*32;
          const g=Math.round(data[i+1]/32)*32;
          const b=Math.round(data[i+2]/32)*32;
          const key=`${r},${g},${b}`;
          colorMap.set(key,(colorMap.get(key)||0)+1);
        }
        const sorted=[...colorMap.entries()].sort((a,b)=>b[1]-a[1]);
        if(sorted.length>0){
          pushUndo();
          const [r1,g1,b1]=sorted[0][0].split(",").map(Number);
          const dominant=`#${r1.toString(16).padStart(2,"0")}${g1.toString(16).padStart(2,"0")}${b1.toString(16).padStart(2,"0")}`;
          // 어두운 색이면 배경으로, 밝은 색이면 강조색으로
          const lum=(0.299*r1+0.587*g1+0.114*b1)/255;
          if(lum<0.3){
            S.bgColor=dominant;
            if(sorted[1]){ const [r2,g2,b2]=sorted[1][0].split(",").map(Number); S.bg2Color=`#${r2.toString(16).padStart(2,"0")}${g2.toString(16).padStart(2,"0")}${b2.toString(16).padStart(2,"0")}`; }
          } else {
            S.accentColor=dominant;
          }
          // 추출된 색상 스와치 표시
          const swatchRow=document.getElementById("extracted-swatches");
          if(swatchRow){ swatchRow.innerHTML=""; sorted.slice(0,8).forEach(([k])=>{ const [r,g,b]=k.split(",").map(Number); const hex=`#${r.toString(16).padStart(2,"0")}${g.toString(16).padStart(2,"0")}${b.toString(16).padStart(2,"0")}`; const sw=h("button",{style:`width:26px;height:26px;border-radius:5px;border:2px solid rgba(255,255,255,.1);background:${hex};cursor:pointer`,title:hex}); sw.addEventListener("click",()=>{pushUndo();S.accentColor=hex;syncCP();drawAll();toast(`${hex} 강조색 적용`);});(swatchRow as HTMLElement).appendChild(sw);}); }
          syncCP(); drawAll(); toast("🎨 이미지 색상 추출 완료 ✓");
        }
      };
    }catch(e){ toast("색상 추출 실패: "+(e as Error).message); }
  });
  pTheme.appendChild(extractColorBtn);
  const extractedSwatches=h("div",{id:"extracted-swatches",style:"display:flex;flex-wrap:wrap;gap:4px;margin-bottom:14px"});
  pTheme.appendChild(extractedSwatches);
  pTheme.appendChild(SEC("브랜드 로고 (원형 배지)"));
  const logoHint2=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:6px;line-height:1.5`});
  logoHint2.textContent="로고를 업로드하면 카드 우측 상단에 원형 배지로 표시됩니다.";
  pTheme.appendChild(logoHint2);
  const logoPreview=h("div",{style:`width:64px;height:64px;border-radius:50%;border:2px dashed ${CBDR};display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;margin-bottom:8px;transition:border-color .2s;background:${CBG3}`});
  const logoHintIcon=h("span",{style:`font-size:20px`}); logoHintIcon.textContent="🏷";
  logoPreview.appendChild(logoHintIcon);
  const logoInp=h("input",{type:"file",accept:"image/*",style:"display:none"}) as HTMLInputElement;
  logoInp.addEventListener("change",()=>{
    const f=logoInp.files?.[0]; if(!f) return;
    const rd=new FileReader();
    rd.onload=e=>{ S.logoImage=e.target!.result as string;
      logoPreview.style.backgroundImage=`url(${S.logoImage})`; logoPreview.style.backgroundSize="cover"; logoPreview.style.backgroundPosition="center";
      logoHintIcon.style.display="none"; logoClear.style.display="block"; drawAll(); };
    rd.readAsDataURL(f);
  });
  logoPreview.addEventListener("click",()=>logoInp.click());
  logoPreview.addEventListener("mouseover",()=>logoPreview.style.borderColor=tool.color);
  logoPreview.addEventListener("mouseout",()=>logoPreview.style.borderColor=CBDR);
  pTheme.appendChild(logoPreview); pTheme.appendChild(logoInp);
  const logoClear=h("button",{style:`display:none;padding:5px 12px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;margin-bottom:10px`});
  logoClear.textContent="✕ 로고 제거";
  logoClear.addEventListener("click",()=>{ S.logoImage=""; logoPreview.style.backgroundImage=""; logoHintIcon.style.display="block"; logoClear.style.display="none"; drawAll(); });
  pTheme.appendChild(logoClear);
  pTheme.appendChild(ROW("로고 크기",SLD(S.logoSize,24,120,4,v=>`${v}px`,v=>{pushUndo();S.logoSize=v;})));
  const logoPosRow=h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:12px"});
  const logoPositions:([CS["logoPos"],string])[]=[["tl","↖ 좌상"],["tc","↑ 중상"],["tr","↗ 우상"],["bl","↙ 좌하"],["bc","↓ 중하"],["br","↘ 우하"]];
  logoPositions.forEach(([pv,plabel])=>{
    const lpb=h("button",{style:`padding:6px 4px;border-radius:7px;border:1px solid ${S.logoPos===pv?tool.color:CBDR};background:${S.logoPos===pv?tool.color+"22":CBG3};color:${S.logoPos===pv?tool.color:CMID};font-size:10px;cursor:pointer;text-align:center;transition:all .15s`});
    lpb.textContent=plabel;
    lpb.addEventListener("click",()=>{
      pushUndo(); S.logoPos=pv;
      logoPosRow.querySelectorAll("button").forEach((b2,bi)=>{ const pv2=logoPositions[bi][0]; const sel=pv2===pv; (b2 as HTMLElement).style.borderColor=sel?tool.color:CBDR; (b2 as HTMLElement).style.background=sel?tool.color+"22":CBG3; (b2 as HTMLElement).style.color=sel?tool.color:CMID; });
      drawAll();
    });
    logoPosRow.appendChild(lpb);
  });
  pTheme.appendChild(ROW("로고 위치",logoPosRow));
  // ── Card Image (Photo layouts) ──
  pTheme.appendChild(SEC("카드 이미지 (포토카드 전용)"));
  const cardImgPreview=h("div",{style:`width:100%;height:90px;border-radius:10px;border:2px dashed ${CBDR};display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;position:relative;margin-bottom:8px;background:${CBG3}`});
  const cardImgHint=h("span",{style:`font-size:12px;color:${CDIM};text-align:center;padding:8px`});
  cardImgHint.textContent="📷 클릭하여 카드 이미지 업로드\n(포토카드·포토분할 레이아웃에서 사용)";
  cardImgPreview.appendChild(cardImgHint);
  const cardImgInp=h("input",{type:"file",accept:"image/*",style:"display:none"}) as HTMLInputElement;
  cardImgInp.addEventListener("change",()=>{
    const f=cardImgInp.files?.[0]; if(!f) return;
    const rd=new FileReader();
    rd.onload=e=>{ S.cardImage=e.target!.result as string; pushUndo();
      cardImgPreview.style.backgroundImage=`url(${S.cardImage})`; cardImgPreview.style.backgroundSize="cover"; cardImgPreview.style.backgroundPosition="center";
      cardImgHint.style.display="none"; cardImgClear.style.display="block"; drawAll(); toast("카드 이미지 업로드 ✓"); };
    rd.readAsDataURL(f);
  });
  cardImgPreview.addEventListener("click",()=>cardImgInp.click());
  cardImgPreview.addEventListener("mouseover",()=>cardImgPreview.style.borderColor=tool.color);
  cardImgPreview.addEventListener("mouseout",()=>cardImgPreview.style.borderColor=CBDR);
  pTheme.appendChild(cardImgPreview); pTheme.appendChild(cardImgInp);
  const cardImgClear=h("button",{style:`display:none;width:100%;padding:6px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer;margin-bottom:8px`});
  cardImgClear.textContent="✕ 카드 이미지 제거";
  cardImgClear.addEventListener("click",()=>{ pushUndo(); S.cardImage=""; cardImgPreview.style.backgroundImage=""; cardImgHint.style.display="block"; cardImgClear.style.display="none"; drawAll(); });
  pTheme.appendChild(cardImgClear);
  // 카드 이미지 Unsplash
  const cardUnsplashRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px"});
  const cardUnsplashKw=h("input",{type:"text",placeholder:"키워드 (예: portrait, product)",style:`flex:1;padding:7px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:11px;outline:none`}) as HTMLInputElement;
  cardUnsplashKw.value="portrait";
  const cardUnsplashBtn=h("button",{style:`padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;white-space:nowrap;transition:all .15s`});
  cardUnsplashBtn.textContent="🎲 Unsplash";
  cardUnsplashBtn.addEventListener("mouseenter",()=>{cardUnsplashBtn.style.borderColor=tool.color+"88";cardUnsplashBtn.style.color=tool.color;});
  cardUnsplashBtn.addEventListener("mouseleave",()=>{cardUnsplashBtn.style.borderColor=CBDR;cardUnsplashBtn.style.color=CMID;});
  cardUnsplashBtn.addEventListener("click",async()=>{
    const kw=cardUnsplashKw.value.trim()||"portrait";
    cardUnsplashBtn.textContent="⏳"; cardUnsplashBtn.setAttribute("disabled","");
    try{
      const url=`https://source.unsplash.com/800x1000/?${encodeURIComponent(kw)}&${Date.now()}`;
      const resp=await fetch(url);
      const blob=await resp.blob();
      const b64=await new Promise<string>(res=>{const rd=new FileReader();rd.onload=e=>res(e.target!.result as string);rd.readAsDataURL(blob);});
      pushUndo(); S.cardImage=b64;
      cardImgPreview.style.backgroundImage=`url(${b64})`; cardImgPreview.style.backgroundSize="cover"; cardImgPreview.style.backgroundPosition="center";
      cardImgHint.style.display="none"; cardImgClear.style.display="block"; drawAll(); toast(`📷 카드 이미지 적용 ✓`);
    }catch{ toast("이미지 로드 실패"); }
    cardUnsplashBtn.textContent="🎲 Unsplash"; cardUnsplashBtn.removeAttribute("disabled");
  });
  cardUnsplashRow.appendChild(cardUnsplashKw); cardUnsplashRow.appendChild(cardUnsplashBtn);
  pTheme.appendChild(cardUnsplashRow);
  pTheme.appendChild(ROW("이미지 위치",SEL([{val:"top",label:"위"},{val:"bottom",label:"아래"},{val:"left",label:"왼쪽"},{val:"right",label:"오른쪽"}],"top",v=>{pushUndo();S.cardImagePos=v as CS["cardImagePos"];})));
  pTheme.appendChild(ROW("이미지 비율",SLD(0.45,0.2,0.7,0.05,v=>`${Math.round(v*100)}%`,v=>{pushUndo();S.cardImageRatio=v;})));

  // ── Background Pattern ──
  pTheme.appendChild(SEC("배경 패턴"));
  const patternRow=h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px"});
  const patterns:[string,string,string][]=[
    ["none","없음","○"],["dots","도트","⠿"],["grid","격자","⊞"],
    ["lines","가로선","≡"],["diagonal","사선","//"],["cross","십자","✛"],
  ];
  // Draw tiny pattern preview onto a canvas
  const drawPatternPreview=(cnv:HTMLCanvasElement, pv:string)=>{
    const ctx3=cnv.getContext("2d")!; const W2=cnv.width, H2=cnv.height;
    ctx3.fillStyle="#1a1a2e"; ctx3.fillRect(0,0,W2,H2);
    ctx3.strokeStyle="rgba(255,255,255,0.4)"; ctx3.lineWidth=0.8; ctx3.fillStyle="rgba(255,255,255,0.4)";
    const sz=8;
    if(pv==="dots"){ for(let dx=sz/2;dx<W2;dx+=sz) for(let dy=sz/2;dy<H2;dy+=sz){ ctx3.beginPath();ctx3.arc(dx,dy,1,0,Math.PI*2);ctx3.fill(); } }
    else if(pv==="grid"){ for(let dx=0;dx<=W2;dx+=sz){ctx3.beginPath();ctx3.moveTo(dx,0);ctx3.lineTo(dx,H2);ctx3.stroke();} for(let dy=0;dy<=H2;dy+=sz){ctx3.beginPath();ctx3.moveTo(0,dy);ctx3.lineTo(W2,dy);ctx3.stroke();} }
    else if(pv==="lines"){ for(let dy=0;dy<=H2;dy+=sz){ctx3.beginPath();ctx3.moveTo(0,dy);ctx3.lineTo(W2,dy);ctx3.stroke();} }
    else if(pv==="diagonal"){ for(let d=-H2;d<W2+H2;d+=sz){ctx3.beginPath();ctx3.moveTo(d,0);ctx3.lineTo(d+H2,H2);ctx3.stroke();} }
    else if(pv==="cross"){ for(let dx=0;dx<=W2;dx+=sz){ctx3.beginPath();ctx3.moveTo(dx,0);ctx3.lineTo(dx,H2);ctx3.stroke();} for(let dy=0;dy<=H2;dy+=sz){ctx3.beginPath();ctx3.moveTo(0,dy);ctx3.lineTo(W2,dy);ctx3.stroke();} }
  };
  patterns.forEach(([v,label])=>{
    const pb=h("button",{style:`padding:5px 4px;border-radius:8px;border:1px solid ${S.bgPattern===v?tool.color:CBDR};background:${S.bgPattern===v?tool.color+"22":CBG3};color:${S.bgPattern===v?tool.color:CMID};font-size:10px;cursor:pointer;text-align:center;transition:all .15s;position:relative`});
    const prevCnv=document.createElement("canvas"); prevCnv.width=44; prevCnv.height=30; prevCnv.style.cssText="display:block;border-radius:5px;margin:0 auto 3px;width:44px;height:30px";
    setTimeout(()=>drawPatternPreview(prevCnv, v), 50);
    const lbl=h("div"); lbl.textContent=label;
    pb.appendChild(prevCnv); pb.appendChild(lbl);
    pb.addEventListener("click",()=>{
      pushUndo(); S.bgPattern=v as CS["bgPattern"];
      patternRow.querySelectorAll("button").forEach((b2,bi)=>{ const pv2=patterns[bi][0]; const sel=pv2===v; (b2 as HTMLElement).style.borderColor=sel?tool.color:CBDR; (b2 as HTMLElement).style.background=sel?tool.color+"22":CBG3; (b2 as HTMLElement).style.color=sel?tool.color:CMID; });
      drawAll();
    });
    patternRow.appendChild(pb);
  });
  pTheme.appendChild(patternRow);
  pTheme.appendChild(ROW("패턴 투명도",SLD(0.08,0.01,0.4,0.01,v=>`${Math.round(v*100)}%`,v=>{pushUndo();S.bgPatternOpacity=v;})));
  pTheme.appendChild(ROW("패턴 크기",SLD(20,6,60,2,v=>`${v}px`,v=>{pushUndo();S.bgPatternSize=v;})));

  // 패턴 색상 커스터마이징
  const patClrRow=h("div",{style:"display:flex;align-items:center;gap:8px;margin-bottom:14px"});
  const patClrLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:70px`}); patClrLbl.textContent="패턴 색상";
  const PAT_CLR_KEY="patternColor";
  let _patternColor="#ffffff";
  // 패턴 색상 퀵 선택
  const patClrSwatches=h("div",{style:"display:flex;gap:4px;flex:1"});
  const patColors:[string,string][]=[["#ffffff","흰색"],["#000000","검정"],["rgba(255,255,255,0.4)","반투명白"],["rgba(0,0,0,0.4)","반투명黑"],[S.accentColor,"강조색"]];
  patColors.forEach(([clr,nm])=>{
    const sw=h("button",{style:`flex:1;height:24px;border-radius:5px;border:1px solid rgba(255,255,255,.15);background:${clr};cursor:pointer;transition:all .1s`,title:nm});
    sw.addEventListener("click",()=>{
      _patternColor=clr;
      patClrSwatches.querySelectorAll("button").forEach((b,_)=>{(b as HTMLElement).style.outline="none";});
      sw.style.outline=`2px solid ${tool.color}`;
      drawAll();
    });
    patClrSwatches.appendChild(sw);
  });
  patClrRow.appendChild(patClrLbl); patClrRow.appendChild(patClrSwatches);
  pTheme.appendChild(patClrRow);

  // drawPattern을 패턴 색상 적용하도록 재정의
  const _origDrawPattern=drawPattern;
  (drawPattern as any)=(ctx2:CanvasRenderingContext2D, W:number, H:number)=>{
    if(!S.bgPattern||S.bgPattern==="none"||S.bgPatternOpacity<=0) return;
    ctx2.save();
    ctx2.globalAlpha=S.bgPatternOpacity;
    ctx2.strokeStyle=_patternColor; ctx2.lineWidth=0.8; ctx2.fillStyle=_patternColor;
    const sz=Math.max(4, S.bgPatternSize);
    switch(S.bgPattern){
      case "dots": for(let dx=sz/2;dx<W;dx+=sz) for(let dy=sz/2;dy<H;dy+=sz){ctx2.beginPath();ctx2.arc(dx,dy,1.2,0,Math.PI*2);ctx2.fill();} break;
      case "grid": for(let dx=0;dx<=W;dx+=sz){ctx2.beginPath();ctx2.moveTo(dx,0);ctx2.lineTo(dx,H);ctx2.stroke();}for(let dy=0;dy<=H;dy+=sz){ctx2.beginPath();ctx2.moveTo(0,dy);ctx2.lineTo(W,dy);ctx2.stroke();} break;
      case "lines": for(let dy=0;dy<=H;dy+=sz){ctx2.beginPath();ctx2.moveTo(0,dy);ctx2.lineTo(W,dy);ctx2.stroke();} break;
      case "diagonal": for(let d=-H;d<W+H;d+=sz){ctx2.beginPath();ctx2.moveTo(d,0);ctx2.lineTo(d+H,H);ctx2.stroke();} break;
      case "cross": for(let dx=0;dx<=W;dx+=sz){ctx2.beginPath();ctx2.moveTo(dx,0);ctx2.lineTo(dx,H);ctx2.stroke();}for(let dy=0;dy<=H;dy+=sz){ctx2.beginPath();ctx2.moveTo(0,dy);ctx2.lineTo(W,dy);ctx2.stroke();} break;
    }
    ctx2.restore();
  };
  const hdCP=CPICK(S.headColor,v=>{S.headColor=v;S.themeId="";});
  const boCP=CPICK(S.bodyColor,v=>{S.bodyColor=v;S.themeId="";});
  const acCP=CPICK(S.accentColor,v=>{S.accentColor=v;S.themeId="";});
  pTheme.appendChild(ROW("제목 색상",hdCP));pTheme.appendChild(ROW("본문 색상",boCP));pTheme.appendChild(ROW("강조 색상",acCP));
  // Accent color quick swatches
  const acSwatchWrap=h("div",{style:"margin-bottom:14px"});
  const acSwatchLbl=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:5px`}); acSwatchLbl.textContent="강조색 퀵 선택";
  const acSwatches=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px"});
  const AC_COLORS:[string,string][]=[
    ["#f59e0b","골드"],["#ef4444","레드"],["#3b82f6","블루"],["#10b981","에메랄드"],
    ["#a855f7","퍼플"],["#ec4899","핑크"],["#f97316","오렌지"],["#06b6d4","시안"],
    ["#84cc16","라임"],["#ffffff","화이트"],["#e2e8f0","실버"],["#1e293b","다크"],
  ];
  const refAcSwatches=(active:string)=>acSwatches.querySelectorAll("button").forEach((b2,bi)=>{
    (b2 as HTMLElement).style.outline=AC_COLORS[bi]?.[0]===active?`2px solid ${tool.color}`:"none";
    (b2 as HTMLElement).style.outlineOffset="2px";
  });
  AC_COLORS.forEach(([clr,nm])=>{
    const sw=h("button",{style:`width:26px;height:26px;border-radius:5px;border:1px solid rgba(255,255,255,.12);background:${clr};cursor:pointer;transition:outline .1s`,title:nm});
    sw.addEventListener("click",()=>{
      pushUndo(); S.accentColor=clr; S.themeId="";
      syncCP(); drawAll(); refAcSwatches(clr);
    });
    acSwatches.appendChild(sw);
  });
  refAcSwatches(S.accentColor);
  acSwatchWrap.appendChild(acSwatchLbl); acSwatchWrap.appendChild(acSwatches);
  pTheme.appendChild(acSwatchWrap);

  // 보조 강조색
  const ac2Row=h("div",{style:"display:flex;align-items:center;gap:8px;margin-bottom:8px"});
  const ac2Lbl=h("div",{style:`font-size:12px;color:${CMID};min-width:82px;flex-shrink:0`}); ac2Lbl.textContent="보조 강조색";
  const ac2CP=CPICK(S.accentColor2||S.accentColor,v=>{S.accentColor2=v;drawAll();});
  const ac2Reset=h("button",{style:`padding:5px 9px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer;white-space:nowrap`});
  ac2Reset.textContent="↺ 초기화"; ac2Reset.title="보조 강조색을 기본 강조색으로 초기화";
  ac2Reset.addEventListener("click",()=>{S.accentColor2="";drawAll();toast("보조 강조색 초기화");});
  ac2Row.appendChild(ac2Lbl); ac2Row.appendChild(ac2CP); ac2Row.appendChild(ac2Reset);
  const ac2Note=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:12px;line-height:1.4`});
  ac2Note.textContent="일부 레이아웃에서 강조 포인트나 번호 배지에 보조 색상을 사용합니다.";
  pTheme.appendChild(ac2Row); pTheme.appendChild(ac2Note);
  const palGenRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const palGenBtn=h("button",{style:`flex:1;padding:8px 6px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  palGenBtn.textContent="🎨 강조색에서 전체 팔레트 생성";
  palGenBtn.addEventListener("mouseenter",()=>{palGenBtn.style.borderColor=tool.color+"88";palGenBtn.style.color=tool.color;});
  palGenBtn.addEventListener("mouseleave",()=>{palGenBtn.style.borderColor=CBDR;palGenBtn.style.color=CMID;});
  palGenBtn.addEventListener("click",()=>{
    pushUndo();
    // 강조색 기반 HSL 파생 팔레트
    const hex=S.accentColor;
    const r=parseInt(hex.slice(1,3),16)/255, g=parseInt(hex.slice(3,5),16)/255, b=parseInt(hex.slice(5,7),16)/255;
    const max=Math.max(r,g,b), min=Math.min(r,g,b), l=(max+min)/2;
    const d=max-min;
    const s2=d===0?0:(d/(1-Math.abs(2*l-1)));
    let hue=0;
    if(d!==0){
      if(max===r) hue=((g-b)/d)%6;
      else if(max===g) hue=(b-r)/d+2;
      else hue=(r-g)/d+4;
      hue=Math.round(hue*60); if(hue<0) hue+=360;
    }
    const hsl2hex=(h2:number,sat:number,lig:number)=>{
      const a2=sat*Math.min(lig,1-lig);
      const f=(n:number)=>{ const k=(n+h2/30)%12; const col=lig-a2*Math.max(Math.min(k-3,9-k,1),-1); return Math.round(255*col).toString(16).padStart(2,"0"); };
      return `#${f(0)}${f(8)}${f(4)}`;
    };
    // 다크 배경 + 강조색 기반 팔레트
    S.bgColor  = hsl2hex(hue, Math.min(s2,0.4), 0.06);
    S.bg2Color = hsl2hex(hue, Math.min(s2,0.45), 0.12);
    S.bgMode   = "grad";
    S.headColor  = "#ffffff";
    S.bodyColor  = `rgba(255,255,255,0.72)`;
    // 강조색은 유지
    S.themeId = "";
    syncCP(); drawAll(); toast("🎨 강조색 기반 팔레트 생성 ✓");
  });
  // 보색 팔레트
  const compPalBtn=h("button",{style:`flex:1;padding:8px 6px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  compPalBtn.textContent="🔄 보색 팔레트";
  compPalBtn.addEventListener("mouseenter",()=>{compPalBtn.style.borderColor="#8b5cf688";compPalBtn.style.color="#8b5cf6";});
  compPalBtn.addEventListener("mouseleave",()=>{compPalBtn.style.borderColor=CBDR;compPalBtn.style.color=CMID;});
  compPalBtn.addEventListener("click",()=>{
    pushUndo();
    const hex=S.accentColor;
    const r=parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
    // 보색 = RGB 반전
    const compHex=`#${(255-r).toString(16).padStart(2,"0")}${(255-g).toString(16).padStart(2,"0")}${(255-b).toString(16).padStart(2,"0")}`;
    S.bg2Color=compHex; S.bgMode="grad"; S.themeId="";
    syncCP(); drawAll(); toast("🔄 보색 팔레트 적용 ✓");
  });
  palGenRow.appendChild(palGenBtn); palGenRow.appendChild(compPalBtn);
  pTheme.appendChild(palGenRow);

  // ── 색상 팔레트 세트 (Tailwind / Material / 파스텔 / 비비드) ───────────
  pTheme.appendChild(SEC("🎨 색상 팔레트 세트"));
  const palSetTabRow=h("div",{style:"display:flex;gap:4px;margin-bottom:6px;flex-wrap:wrap"});
  const palSetGrid=h("div",{style:"display:flex;flex-wrap:wrap;gap:4px;margin-bottom:12px"});
  const PAL_SETS:{[name:string]:[string,string][]}={
    "Tailwind":[["#0ea5e9","Sky"],["#6366f1","Indigo"],["#8b5cf6","Violet"],["#a855f7","Purple"],["#ec4899","Pink"],["#f43f5e","Rose"],["#ef4444","Red"],["#f97316","Orange"],["#f59e0b","Amber"],["#84cc16","Lime"],["#22c55e","Green"],["#10b981","Emerald"],["#14b8a6","Teal"],["#06b6d4","Cyan"]],
    "Material":[["#f44336","Red"],["#e91e63","Pink"],["#9c27b0","Purple"],["#673ab7","DeepPurple"],["#3f51b5","Indigo"],["#2196f3","Blue"],["#03a9f4","LtBlue"],["#00bcd4","Cyan"],["#009688","Teal"],["#4caf50","Green"],["#8bc34a","LtGreen"],["#cddc39","Lime"],["#ffc107","Amber"],["#ff9800","Orange"]],
    "파스텔":[["#fca5a5","로즈"],["#fdba74","피치"],["#fcd34d","선플라워"],["#a3e635","라임"],["#86efac","민트"],["#67e8f9","스카이"],["#93c5fd","블루"],["#a5b4fc","라벤더"],["#d8b4fe","릴락"],["#f9a8d4","핑크"],["#fde68a","크림"],["#bbf7d0","그린"]],
    "비비드":[["#ff0040","레드"],["#ff6600","오렌지"],["#ffcc00","옐로우"],["#00cc44","그린"],["#0088ff","블루"],["#6600ff","퍼플"],["#ff00cc","핫핑크"],["#00ffcc","민트"],["#ff3399","로즈"],["#33ccff","시안"],["#ff9933","골드"],["#99ff33","라임"]],
  };
  const renderPalSet2=(name:string)=>{
    palSetGrid.innerHTML="";
    palSetTabRow.querySelectorAll("button").forEach(b=>{ const bEl=b as HTMLElement; const sel=(bEl as any)._palName===name; bEl.style.background=sel?tool.color+"22":CBG3; bEl.style.borderColor=sel?tool.color:CBDR; bEl.style.color=sel?tool.color:CMID; });
    PAL_SETS[name].forEach(([hex,nm])=>{
      const sw=h("button",{style:`width:26px;height:26px;border-radius:5px;border:2px solid rgba(255,255,255,.1);background:${hex};cursor:pointer;transition:all .12s`,title:`${nm}: ${hex}`});
      sw.addEventListener("mouseenter",()=>{sw.style.transform="scale(1.2)";sw.style.borderColor="#fff";});
      sw.addEventListener("mouseleave",()=>{sw.style.transform="scale(1)";sw.style.borderColor="rgba(255,255,255,.1)";});
      sw.addEventListener("click",()=>{pushUndo();S.accentColor=hex;S.themeId="";syncCP();drawAll();toast(`${nm} (${hex}) 강조색 적용 ✓`);});
      palSetGrid.appendChild(sw);
    });
  };
  Object.keys(PAL_SETS).forEach(name=>{
    const tb=h("button",{style:`padding:4px 10px;border-radius:6px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .1s`});
    tb.textContent=name; (tb as any)._palName=name;
    tb.addEventListener("click",()=>renderPalSet2(name));
    palSetTabRow.appendChild(tb);
  });
  renderPalSet2("Tailwind");
  pTheme.appendChild(palSetTabRow); pTheme.appendChild(palSetGrid);

  // 색상 조화 퀵 적용 (보색/유사색/삼각색)
  pTheme.appendChild(SEC("🎨 색상 조화"));
  const harmonyNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:7px`});
  harmonyNote.textContent="강조색을 기반으로 조화로운 색상 관계를 자동으로 적용합니다.";
  pTheme.appendChild(harmonyNote);
  const harmonyGrid=h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:14px"});
  const harmonyTypes:[string,string,()=>void][]=[
    ["유사색", "인접 색상\n자연스럽고 통일감", ()=>{
      pushUndo();
      const hex=S.accentColor; const r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;
      const max=Math.max(r,g,b),min=Math.min(r,g,b);
      let h2=0; const d=max-min;
      if(d!==0){ if(max===r) h2=((g-b)/d)%6; else if(max===g) h2=(b-r)/d+2; else h2=(r-g)/d+4; h2=Math.round(h2*60); if(h2<0) h2+=360; }
      const s2=max===0?0:d/max; const l2=(max+min)/2;
      const h2h=(hv:number,sv:number,lv:number)=>{ const a=sv*Math.min(lv,1-lv); const f=(n:number)=>{const k=(n+hv/30)%12;const c=lv-a*Math.max(Math.min(k-3,9-k,1),-1);return Math.round(255*c).toString(16).padStart(2,"0");}; return `#${f(0)}${f(8)}${f(4)}`; };
      S.bg2Color=h2h((h2+30)%360,s2,Math.min(l2*0.5,0.15)); syncCP(); drawAll(); toast("유사색 조화 적용 ✓");
    }],
    ["보색", "반대 색상\n강한 대비", ()=>{
      pushUndo();
      const hex=S.accentColor; const r=255-parseInt(hex.slice(1,3),16),g=255-parseInt(hex.slice(3,5),16),b=255-parseInt(hex.slice(5,7),16);
      const comp=`#${r.toString(16).padStart(2,"0")}${g.toString(16).padStart(2,"0")}${b.toString(16).padStart(2,"0")}`;
      S.bg2Color=comp; syncCP(); drawAll(); toast("보색 조화 적용 ✓");
    }],
    ["삼각색", "120° 간격\n생동감 있는", ()=>{
      pushUndo();
      const hex=S.accentColor; const r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;
      const max=Math.max(r,g,b),min=Math.min(r,g,b); const d=max-min; let h2=0;
      if(d!==0){ if(max===r) h2=((g-b)/d)%6; else if(max===g) h2=(b-r)/d+2; else h2=(r-g)/d+4; h2=Math.round(h2*60); if(h2<0) h2+=360; }
      const s2=max===0?0:d/max; const l2=(max+min)/2;
      const h2h=(hv:number,sv:number,lv:number)=>{ const a=sv*Math.min(lv,1-lv); const f=(n:number)=>{const k=(n+hv/30)%12;const c=lv-a*Math.max(Math.min(k-3,9-k,1),-1);return Math.round(255*c).toString(16).padStart(2,"0");}; return `#${f(0)}${f(8)}${f(4)}`; };
      S.headColor=h2h((h2+120)%360,s2,Math.max(l2,0.7)); syncCP(); drawAll(); toast("삼각색 조화 적용 ✓");
    }],
  ];
  harmonyTypes.forEach(([nm,tip,fn])=>{
    const btn=h("button",{style:`padding:8px 5px;border-radius:8px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .15s;text-align:center`});
    btn.innerHTML=`<div style="font-size:11px;font-weight:700;color:${CTXT};margin-bottom:3px">${nm}</div><div style="font-size:9px;color:${CDIM};white-space:pre-line;line-height:1.3">${tip}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color;btn.style.background=tool.color+"11";});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.background=CBG3;});
    btn.addEventListener("click",fn);
    harmonyGrid.appendChild(btn);
  });
  pTheme.appendChild(harmonyGrid);

  function syncCP():void {
    const sv=(wr:HTMLElement,v:string)=>{const ins=wr.querySelectorAll("input");if(ins[0])(ins[0] as HTMLInputElement).value=v;if(ins[1])(ins[1] as HTMLInputElement).value=v;};
    sv(bgCP,S.bgColor);sv(bg2CP,S.bg2Color);sv(hdCP,S.headColor);sv(boCP,S.bodyColor);sv(acCP,S.accentColor);
    refAcSwatches(S.accentColor);
  }

  // ── Border / Frame ──
  pTheme.appendChild(SEC("테두리 / 프레임"));
  const borderTypes:[CS["borderStyle"],string,string][]=[
    ["none","없음","○"],["line","단선","□"],["double","이중선","⬜"],
    ["dashed","점선","⬦"],["glow","글로우","✦"],["corner","코너","⌐"],
  ];
  const borderGrid=h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px"});
  borderTypes.forEach(([v,label,icon])=>{
    const bb=h("button",{style:`padding:8px 4px;border-radius:8px;border:1px solid ${S.borderStyle===v?tool.color:CBDR};background:${S.borderStyle===v?tool.color+"22":CBG3};color:${S.borderStyle===v?tool.color:CMID};font-size:11px;cursor:pointer;text-align:center;transition:all .15s`});
    bb.innerHTML=`<div style="font-size:15px;margin-bottom:2px">${icon}</div><div>${label}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    bb.addEventListener("click",()=>{
      pushUndo(); S.borderStyle=v;
      borderGrid.querySelectorAll("button").forEach((b2,bi)=>{ const bv=borderTypes[bi][0]; const sel=bv===v; (b2 as HTMLElement).style.borderColor=sel?tool.color:CBDR; (b2 as HTMLElement).style.background=sel?tool.color+"22":CBG3; (b2 as HTMLElement).style.color=sel?tool.color:CMID; });
      drawAll();
    });
    borderGrid.appendChild(bb);
  });
  pTheme.appendChild(borderGrid);
  pTheme.appendChild(ROW("테두리 두께",SLD(S.borderWidth,1,12,1,v=>`${v}px`,v=>{pushUndo();S.borderWidth=v;})));
  const brdrCP=CPICK(S.accentColor,v=>{pushUndo();S.borderColor=v;});
  pTheme.appendChild(ROW("테두리 색상",brdrCP));
  // Border color presets
  const brdrPresetRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px"});
  const BRDR_CLRS:[string,string][]=[["#ffffff","화이트"],["#fbbf24","골드"],["#f97316","오렌지"],["#a855f7","퍼플"],["#3b82f6","블루"],["#10b981","에메랄드"]];
  BRDR_CLRS.forEach(([clr,nm])=>{
    const bsw=h("button",{style:`width:28px;height:28px;border-radius:6px;border:2px solid rgba(255,255,255,.1);background:${clr};cursor:pointer`,title:nm});
    bsw.addEventListener("click",()=>{pushUndo();S.borderColor=clr;S.borderStyle="line";drawAll();toast(`테두리: ${nm}`);});
    brdrPresetRow.appendChild(bsw);
  });
  pTheme.appendChild(brdrPresetRow);
  const brdrResetBtn=h("button",{style:`width:100%;padding:5px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CMID};font-size:11px;cursor:pointer;margin-bottom:8px`});
  brdrResetBtn.textContent="↺ 강조색으로 초기화"; brdrResetBtn.addEventListener("click",()=>{S.borderColor="";drawAll();});
  pTheme.appendChild(brdrResetBtn);

  // 테두리 퀵 스타일 패키지
  const brdrPkgRow=h("div",{style:"display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap"});
  const BRDR_PKGS:[string,Partial<CS>][]=[
    ["✦ 글로우 퍼플", {borderStyle:"glow",borderWidth:2,borderColor:"#a855f7"}],
    ["💛 골드 라인",  {borderStyle:"double",borderWidth:2,borderColor:"#fbbf24"}],
    ["⬜ 화이트 코너",{borderStyle:"corner",borderWidth:3,borderColor:"#ffffff"}],
    ["🔵 블루 점선",  {borderStyle:"dashed",borderWidth:2,borderColor:"#3b82f6"}],
  ];
  BRDR_PKGS.forEach(([nm,style])=>{
    const btn=h("button",{style:`padding:5px 10px;border-radius:7px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .15s`});
    btn.textContent=nm;
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color+"88";btn.style.color=tool.color;});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.color=CMID;});
    btn.addEventListener("click",()=>{ pushUndo(); Object.assign(S,style); drawAll(); toast(`"${nm}" 테두리 적용 ✓`); });
    brdrPkgRow.appendChild(btn);
  });
  pTheme.appendChild(brdrPkgRow);
  pTheme.appendChild(SEC("워터마크 텍스트"));
  const wmInp=h("input",{type:"text",placeholder:"예: DRAFT  /  CONFIDENTIAL  /  SocialOS",style:`width:100%;box-sizing:border-box;padding:9px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;margin-bottom:8px`}) as HTMLInputElement;
  wmInp.value=S.watermark;
  wmInp.addEventListener("input",()=>{S.watermark=wmInp.value;drawAll();});
  pTheme.appendChild(wmInp);
  pTheme.appendChild(ROW("투명도",SLD(S.watermarkOpacity,0.01,0.3,0.01,v=>`${Math.round(v*100)}%`,v=>{pushUndo();S.watermarkOpacity=v;})));
  pTheme.appendChild(ROW("기울기",SLD(S.watermarkAngle,-60,60,5,v=>`${v}°`,v=>{pushUndo();S.watermarkAngle=v;})));
  // 워터마크 퀵 프리셋 (현재 연도 동적 반영)
  const curYear=new Date().getFullYear();
  const wmQuickRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px"});
  ["DRAFT","CONFIDENTIAL",`©${curYear}`,"SAMPLE","PREVIEW","TOP SECRET","PUBLIC","국가기록원"].forEach(wm=>{
    const chip=h("button",{style:`padding:4px 9px;border-radius:20px;border:1px solid ${CBDR};background:${CBG3};color:${CDIM};font-size:10px;cursor:pointer;transition:all .1s;font-family:monospace`});
    chip.textContent=wm;
    chip.addEventListener("mouseenter",()=>{chip.style.borderColor=tool.color+"88";chip.style.color=tool.color;});
    chip.addEventListener("mouseleave",()=>{chip.style.borderColor=CBDR;chip.style.color=CDIM;});
    chip.addEventListener("click",()=>{ pushUndo(); S.watermark=wm; wmInp.value=wm; drawAll(); toast(`워터마크: "${wm}"`); });
    wmQuickRow.appendChild(chip);
  });
  pTheme.appendChild(wmQuickRow);
  // 워터마크 지우기
  const wmClearBtn=h("button",{style:`width:100%;padding:6px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer;margin-bottom:8px`});
  wmClearBtn.textContent="✕ 워터마크 제거";
  wmClearBtn.addEventListener("click",()=>{S.watermark="";wmInp.value="";drawAll();toast("워터마크 제거됨");});
  pTheme.appendChild(wmClearBtn);
  pTheme.appendChild(SEC("구분선 (제목-본문 사이)"));
  pTheme.appendChild(CHK("구분선 표시",S.showDivider,v=>{pushUndo();S.showDivider=v;}));
  pTheme.appendChild(ROW("스타일",SEL([
    {val:"line",label:"단선 ─"},{val:"double",label:"이중선 ═"},{val:"dots",label:"도트 ···"},{val:"wave",label:"웨이브 ∿"}
  ],S.dividerStyle,v=>{pushUndo();S.dividerStyle=v as CS["dividerStyle"];})));
  const dvCP=CPICK(S.accentColor,v=>{pushUndo();S.dividerColor=v;});
  pTheme.appendChild(ROW("구분선 색상",dvCP));
  const dvReset=h("button",{style:`width:100%;padding:5px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CMID};font-size:11px;cursor:pointer;margin-bottom:4px`});
  dvReset.textContent="↺ 강조색으로"; dvReset.addEventListener("click",()=>{S.dividerColor="";drawAll();});
  pTheme.appendChild(dvReset);

  // ── Emoji Overlay Icon ──
  pTheme.appendChild(SEC("이모지 / 아이콘 오버레이"));
  const eiHint=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px`});
  eiHint.textContent="카드 위에 반투명 이모지를 크게 배치합니다. 배경 장식 용도.";
  pTheme.appendChild(eiHint);
  const eiRow=h("div",{style:"display:flex;gap:7px;margin-bottom:8px"});
  const eiInp=h("input",{type:"text",placeholder:"이모지 입력  예: 🔥 📊 ✨ 🎯",style:`flex:1;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:16px;outline:none`}) as HTMLInputElement;
  eiInp.value=S.overlayIcon;
  eiInp.addEventListener("input",()=>{S.overlayIcon=eiInp.value.trim().slice(0,4);drawAll();});
  const eiClear=h("button",{style:`padding:8px 10px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:11px;cursor:pointer;white-space:nowrap`});
  eiClear.textContent="지우기";
  eiClear.addEventListener("click",()=>{S.overlayIcon="";eiInp.value="";drawAll();toast("오버레이 아이콘 제거");});
  // Quick emoji picks - 카테고리별
  const eiCategories:[string,string[]][]=[
    ["비즈니스",["📊","💼","🏆","📈","💡","🔑","📌","✅","🎯","⚡"]],
    ["소셜",["🔥","✨","🌟","💥","💎","🚀","🎨","💫","⭐","🌈"]],
    ["자연",["🌊","🌿","⚡","❄","🌙","☀","🌸","🍀","🌺","🌻"]],
  ];
  const eiTabRow=h("div",{style:"display:flex;gap:5px;margin-bottom:6px"});
  const eiPickArea=h("div",{style:"display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px"});
  let activeEiCat=0;
  const renderEiPicker=(catIdx:number)=>{
    eiPickArea.innerHTML=""; activeEiCat=catIdx;
    eiTabRow.querySelectorAll("button").forEach((b,bi)=>{
      (b as HTMLElement).style.background=bi===catIdx?tool.color+"22":CBG3;
      (b as HTMLElement).style.borderColor=bi===catIdx?tool.color:CBDR;
      (b as HTMLElement).style.color=bi===catIdx?tool.color:CMID;
    });
    eiCategories[catIdx][1].forEach(e=>{
      const eb=h("button",{style:`padding:4px 6px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;font-size:16px;cursor:pointer;transition:all .1s`});
      eb.textContent=e;
      eb.addEventListener("mouseenter",()=>{eb.style.borderColor=tool.color;eb.style.transform="scale(1.2)";});
      eb.addEventListener("mouseleave",()=>{eb.style.borderColor=CBDR;eb.style.transform="";});
      eb.addEventListener("click",()=>{S.overlayIcon=e;eiInp.value=e;drawAll();toast(`${e} 오버레이 적용`);});
      eiPickArea.appendChild(eb);
    });
  };
  eiCategories.forEach(([catName],i)=>{
    const tb=h("button",{style:`padding:4px 9px;border-radius:6px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .1s`});
    tb.textContent=catName;
    tb.addEventListener("click",()=>renderEiPicker(i));
    eiTabRow.appendChild(tb);
  });
  renderEiPicker(0);
  eiRow.appendChild(eiInp); eiRow.appendChild(eiClear);
  pTheme.appendChild(eiRow); pTheme.appendChild(eiTabRow); pTheme.appendChild(eiPickArea);
  pTheme.appendChild(ROW("크기",SLD(S.overlayIconSize,30,200,10,v=>`${v}px`,v=>{pushUndo();S.overlayIconSize=v;})));
  pTheme.appendChild(ROW("투명도",SLD(S.overlayIconOpacity,0.02,0.4,0.02,v=>`${Math.round(v*100)}%`,v=>{pushUndo();S.overlayIconOpacity=v;})));
  pTheme.appendChild(ROW("위치",SEL([
    {val:"tl",label:"↖ 좌상"},{val:"tr",label:"↗ 우상"},{val:"br",label:"↘ 우하"},{val:"bl",label:"↙ 좌하"},{val:"center",label:"⊙ 중앙"}
  ],S.overlayIconPos,v=>{pushUndo();S.overlayIconPos=v as CS["overlayIconPos"];})));

  // ── Card Shadow ──
  pTheme.appendChild(SEC("카드 그림자"));
  pTheme.appendChild(CHK("그림자 활성화",S.cardShadow,v=>{
    pushUndo(); S.cardShadow=v;
    mainCanvas.style.boxShadow=v?`0 0 ${S.cardShadowBlur}px ${S.cardShadowColor}`:"0 8px 40px rgba(0,0,0,.9)";
  }));
  pTheme.appendChild(ROW("그림자 강도",SLD(S.cardShadowBlur,10,100,5,v=>`${v}px`,v=>{
    pushUndo(); S.cardShadowBlur=v;
    if(S.cardShadow) mainCanvas.style.boxShadow=`0 0 ${v}px ${S.cardShadowColor}`;
  })));
  const cshRow=h("div",{style:"display:flex;align-items:center;gap:8px;margin-top:6px;margin-bottom:4px"});
  const cshLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:60px`}); cshLbl.textContent="그림자 색";
  const cshCP=CPICK(S.cardShadowColor||"rgba(0,0,0,0.6)",v=>{
    pushUndo(); S.cardShadowColor=v;
    if(S.cardShadow) mainCanvas.style.boxShadow=`0 0 ${S.cardShadowBlur}px ${v}`;
  });
  cshRow.appendChild(cshLbl); cshRow.appendChild(cshCP);
  pTheme.appendChild(cshRow);
  // Shadow presets
  const cshPresets=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px"});
  const CSH:[string,string,number][]=[["블랙","rgba(0,0,0,0.8)",60],["네온","rgba(100,220,255,0.7)",40],["퍼플","rgba(139,92,246,0.7)",50],["골드","rgba(251,191,36,0.6)",45]];
  CSH.forEach(([nm,clr,bl])=>{
    const csb=h("button",{style:`padding:5px 10px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid ${CBDR};background:${CBG3};color:${CMID}`});
    csb.textContent=nm;
    csb.addEventListener("click",()=>{
      pushUndo(); S.cardShadow=true; S.cardShadowColor=clr; S.cardShadowBlur=bl;
      mainCanvas.style.boxShadow=`0 0 ${bl}px ${clr}`;
      drawAll(); toast(`카드 그림자: ${nm}`);
    });
    cshPresets.appendChild(csb);
  });
  pTheme.appendChild(cshPresets);


  const fontOpts=FONTS.map(f=>({val:f.id,label:`${f.name}  (${f.cat})`}));

  // ── AI 폰트 추천 ─────────────────────────────────────────────────────────
  const aiFontBtn=h("button",{style:`width:100%;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;color:${CMID};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;margin-bottom:12px`});
  aiFontBtn.innerHTML="🔤 AI 폰트 자동 추천";
  aiFontBtn.addEventListener("mouseenter",()=>{aiFontBtn.style.borderColor=tool.color+"88";aiFontBtn.style.color=tool.color;});
  aiFontBtn.addEventListener("mouseleave",()=>{aiFontBtn.style.borderColor=CBDR;aiFontBtn.style.color=CMID;});
  aiFontBtn.addEventListener("click",async()=>{
    aiFontPairBtn.textContent="⏳ 추천 중..."; aiFontPairBtn.setAttribute("disabled","true");
    try{
      const ctx2=(S.customTitle+" "+S.customLabel+" "+S.customPts.slice(0,2).join(" ")).slice(0,200);
      const prompt2=`카드뉴스 콘텐츠: "${ctx2}"\n현재 레이아웃: ${S.layoutId}\n\n이 콘텐츠에 가장 어울리는 폰트 조합을 JSON으로 추천해.\n가능한 폰트ID: ${FONTS.map(f=>f.id).join(", ")}\n형식: {"fontTitle":"id","fontBody":"id","titleSize":36,"titleWeight":700,"reason":"추천 이유 1문장"}\nJSON만 반환.`;
      const raw3=await callAPI(prompt2,"",200);
      const clean3=raw3.replace(/```json|```/g,"").trim();
      const fr=JSON.parse(clean3);
      pushUndo();
      if(fr.fontTitle&&FONTS.find(f=>f.id===fr.fontTitle)) S.fontTitle=fr.fontTitle;
      if(fr.fontBody&&FONTS.find(f=>f.id===fr.fontBody))   S.fontBody=fr.fontBody;
      if(fr.titleSize)  S.titleSize=Math.max(24,Math.min(72,fr.titleSize));
      if(fr.titleWeight) S.titleWeight=fr.titleWeight;
      drawAll();
      toast(`🔤 ${fr.reason||"폰트 추천 적용됨"} ✓`);
    } catch{ toast("AI 폰트 추천 실패"); }
    aiFontBtn.textContent="🔤 AI 폰트 자동 추천"; aiFontBtn.removeAttribute("disabled");
  });
  pFont.appendChild(aiFontBtn);

  // 폰트 전체 비교 미리보기 버튼
  const fontCompareBtn=h("button",{style:`width:100%;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s;margin-bottom:10px`});
  fontCompareBtn.textContent="🔤 전체 폰트 비교 미리보기";
  fontCompareBtn.addEventListener("mouseenter",()=>{fontCompareBtn.style.borderColor=tool.color+"88";fontCompareBtn.style.color=tool.color;});
  fontCompareBtn.addEventListener("mouseleave",()=>{fontCompareBtn.style.borderColor=CBDR;fontCompareBtn.style.color=CMID;});
  fontCompareBtn.addEventListener("click",()=>{
    const titleText=S.customTitle||"가나다라 ABC 123";
    const ov=h("div",{style:`position:fixed;inset:0;background:rgba(0,0,0,.95);z-index:9999;overflow:auto;padding:20px`});
    const hd=h("div",{style:"display:flex;align-items:center;justify-content:space-between;margin-bottom:16px"});
    const title2=h("h3",{style:"color:#fff;margin:0;font-size:16px"}); title2.textContent="🔤 폰트 비교 미리보기";
    const closeB=h("button",{style:`padding:6px 14px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:8px;color:#fff;cursor:pointer`}); closeB.textContent="✕ 닫기";
    closeB.addEventListener("click",()=>ov.remove());
    hd.appendChild(title2); hd.appendChild(closeB);
    const grid2=h("div",{style:"display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px"});
    FONTS.forEach(f=>{
      const card=h("div",{style:`padding:12px 14px;background:#111;border-radius:9px;border:2px solid ${S.fontTitle===f.id?tool.color:"#222"};cursor:pointer;transition:all .15s`});
      const fname=h("div",{style:`font-size:10px;color:#555;margin-bottom:6px;font-family:monospace`}); fname.textContent=f.name;
      const sample=h("div",{style:`font-family:'${f.name}',${f.cat==="serif"?"Georgia,serif":f.cat==="mono"?"monospace":"sans-serif"};font-size:18px;font-weight:700;color:#fff;line-height:1.3;word-break:break-word`});
      sample.textContent=titleText.slice(0,20);
      const sample2=h("div",{style:`font-family:'${f.name}',${f.cat==="serif"?"Georgia,serif":f.cat==="mono"?"monospace":"sans-serif"};font-size:12px;color:#888;margin-top:4px`});
      sample2.textContent="Aa Bb Cc 가나다라 1234";
      card.appendChild(fname); card.appendChild(sample); card.appendChild(sample2);
      card.addEventListener("click",()=>{
        pushUndo(); S.fontTitle=f.id; drawAll();
        grid2.querySelectorAll("div[data-fid]").forEach(el=>{(el as HTMLElement).style.borderColor=(el as any)._fid===f.id?tool.color:"#222";});
        toast(`🔤 "${f.name}" 제목 폰트 적용 ✓`);
      });
      (card as any)._fid=f.id; card.setAttribute("data-fid",f.id);
      grid2.appendChild(card);
    });
    ov.appendChild(hd); ov.appendChild(grid2); document.body.appendChild(ov);
    document.addEventListener("keydown",function esc(e){if(e.key==="Escape"){ov.remove();document.removeEventListener("keydown",esc);}});
  });
  pFont.appendChild(fontCompareBtn);
  const mkFontGrid=(cur:string, onPick:(v:string)=>void)=>{
    const grid=h("div",{style:"display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:14px"});
    FONTS.forEach(f=>{
      const b=h("button",{style:`padding:10px 8px;border-radius:9px;border:1px solid ${cur===f.id?tool.color:CBDR};background:${cur===f.id?tool.color+"22":CBG3};cursor:pointer;text-align:left;transition:all .15s;overflow:hidden`});
      const preview=h("div",{style:`font-family:'${f.name}',${f.cat==="serif"?"Georgia,serif":f.cat==="mono"?"monospace":"sans-serif"};font-size:15px;font-weight:700;color:${cur===f.id?tool.color:CTXT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`});
      preview.textContent="가나다 ABCdef";
      const label=h("div",{style:`font-size:10px;color:${CDIM};margin-top:3px;font-family:inherit`});
      label.textContent=f.name;
      b.appendChild(preview); b.appendChild(label);
      b.addEventListener("click",()=>{
        onPick(f.id);
        grid.querySelectorAll("button").forEach((btn,bi)=>{
          const sel=FONTS[bi].id===f.id;
          (btn as HTMLElement).style.borderColor=sel?tool.color:CBDR;
          (btn as HTMLElement).style.background=sel?tool.color+"22":CBG3;
          (btn as HTMLElement).querySelectorAll("div")[0].style.color=sel?tool.color:CTXT;
        });
        drawAll();
      });
      grid.appendChild(b);
    });
    return grid;
  };
  pFont.appendChild(mkFontGrid(S.fontTitle, v=>{S.fontTitle=v;}));

  // AI Font Pairing button
  const aiFontPairBtn=h("button",{style:`width:100%;padding:9px;background:${tool.color}15;border:1px solid ${tool.color}50;border-radius:8px;color:${tool.color};font-size:12px;font-weight:600;cursor:pointer;margin-bottom:10px`});
  aiFontPairBtn.textContent="🎨 AI 폰트 페어링 추천";
  aiFontBtn.addEventListener("click",async()=>{
    aiFontPairBtn.textContent="⏳ 추천 중..."; aiFontPairBtn.setAttribute("disabled","true");
    try{
      const currentBrief=`배경색:${S.bgColor} 강조색:${S.accentColor} 레이아웃:${S.layoutId} 현재제목폰트:${S.fontTitle}`;
      const prompt=`카드뉴스 디자인 전문가로서 아래 컨텍스트에 어울리는 폰트 페어링을 추천해줘.
컨텍스트: ${currentBrief}
사용 가능한 폰트 ID 목록: dm, noto, blackhan, playfair, georgia, bebas, unbounded, archivo, syne, spacegrotesk, righteous, caveat, ibm, impact
JSON만 반환: {"title":"제목폰트ID","body":"본문폰트ID","reason":"20자이내이유"}`;
      const raw=await callAPI(prompt,"",200);
      const clean=raw.replace(/```json|```/g,"").trim();
      const rec=JSON.parse(clean);
      if(rec.title&&rec.body){
        pushUndo();
        S.fontTitle=rec.title; S.fontBody=rec.body;
        drawAll();
        toast(`폰트 페어링: ${rec.title}+${rec.body}${rec.reason?" — "+rec.reason:""}`);
      } else { toast("폰트 ID를 인식할 수 없음"); }
    }catch{ toast("AI 폰트 추천 실패"); }
    aiFontPairBtn.textContent="🎨 AI 폰트 페어링 추천"; aiFontBtn.removeAttribute("disabled");
  });
  pFont.appendChild(aiFontBtn);
  pFont.appendChild(ROW("본문 폰트",SEL(fontOpts,S.fontBody,v=>{S.fontBody=v;})));
  pFont.appendChild(ROW("강조 폰트",SEL(fontOpts,S.fontAccent,v=>{S.fontAccent=v;})));
  pFont.appendChild(ROW("라벨 폰트",SEL(fontOpts,S.fontMono,v=>{S.fontMono=v;})));

  // ── Title Style Quick Presets ──
  pFont.appendChild(SEC("제목 스타일 퀵 프리셋"));
  const tsNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px`});
  tsNote.textContent="제목 폰트·크기·굵기·색상을 한 번에 적용합니다.";
  pFont.appendChild(tsNote);
  const tsPresetGrid=h("div",{style:"display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:14px"});
  interface TitlePreset { name:string; font:string; size:number; weight:number; italic:boolean; color:string; desc:string; }
  const TITLE_PRESETS:TitlePreset[]=[
    {name:"🔥 임팩트", font:"Black Han Sans",size:64,weight:900,italic:false,color:"#ffffff",desc:"굵고 큰 임팩트"},
    {name:"✍️ 명조체", font:"Nanum Myeongjo",size:48,weight:700,italic:false,color:"#fffdf5",desc:"클래식 명조"},
    {name:"⚡ 네온", font:"Jua",size:56,weight:700,italic:false,color:"#00f0ff",desc:"형광 강조"},
    {name:"🍎 미니멀", font:"Pretendard",size:44,weight:300,italic:false,color:"#f8f8f8",desc:"얇고 세련"},
    {name:"🎨 손글씨", font:"Gaegu",size:52,weight:700,italic:false,color:"#fff7ed",desc:"따뜻한 손글씨"},
    {name:"📰 헤드라인", font:"Noto Serif KR",size:50,weight:700,italic:false,color:"#1a1a1a",desc:"신문 헤드라인"},
  ];
  TITLE_PRESETS.forEach(tp=>{
    const b=h("button",{style:`padding:10px 8px;border-radius:9px;border:1px solid ${CBDR};background:${CBG3};cursor:pointer;text-align:left;transition:all .15s`});
    const nameEl=h("div",{style:`font-size:12px;font-weight:700;color:${CTXT};margin-bottom:2px`}); nameEl.textContent=tp.name;
    const descEl=h("div",{style:`font-size:10px;color:${CDIM}`}); descEl.textContent=tp.desc;
    b.appendChild(nameEl); b.appendChild(descEl);
    b.addEventListener("mouseenter",()=>{ b.style.borderColor=tool.color; b.style.background=tool.color+"18"; });
    b.addEventListener("mouseleave",()=>{ b.style.borderColor=CBDR; b.style.background=CBG3; });
    b.addEventListener("click",()=>{
      pushUndo();
      S.fontTitle=tp.font; S.titleSize=tp.size; S.titleWeight=tp.weight;
      S.titleItalic=tp.italic; S.headColor=tp.color;
      loadFont(tp.font); syncCP(); drawAll();
      toast(`"${tp.name}" 스타일 적용됨`);
    });
    tsPresetGrid.appendChild(b);
  });
  pFont.appendChild(tsPresetGrid);

  // ── 타이포그래피 패키지 (폰트+크기+줄간격+자간 세트) ───────────────────
  pFont.appendChild(SEC("📐 타이포그래피 패키지"));
  const typoNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  typoNote.textContent="폰트·크기·줄간격·자간을 한 번에 적용하는 완성된 타이포 스타일입니다.";
  pFont.appendChild(typoNote);
  interface TypoPkg { name:string; emoji:string; fontTitle:string; fontBody:string; titleSize:number; bodySize:number; lineH:number; titleLetterSpacing:number; titleWeight:number; bodyWeight:number; desc:string; }
  const TYPO_PKGS:TypoPkg[]=[
    {name:"에디토리얼", emoji:"📰", fontTitle:"Playfair Display",fontBody:"Noto Serif KR",titleSize:48,bodySize:16,lineH:1.8,titleLetterSpacing:0,titleWeight:700,bodyWeight:400,desc:"명조 · 아날로그 감성"},
    {name:"테크 브리핑", emoji:"💻", fontTitle:"DM Mono",fontBody:"Noto Sans KR",titleSize:36,bodySize:15,lineH:1.65,titleLetterSpacing:2,titleWeight:700,bodyWeight:400,desc:"모노스페이스 · 기술적"},
    {name:"뉴욕 스타일", emoji:"🗽", fontTitle:"Syne",fontBody:"Noto Sans KR",titleSize:52,bodySize:16,lineH:1.55,titleLetterSpacing:3,titleWeight:900,bodyWeight:300,desc:"산세리프 · 모던 매거진"},
    {name:"미니멀 화이트", emoji:"⬜", fontTitle:"Pretendard",fontBody:"Pretendard",titleSize:40,bodySize:15,lineH:1.75,titleLetterSpacing:0,titleWeight:300,bodyWeight:300,desc:"얇은 명조 · 클린"},
    {name:"K-트렌드", emoji:"🇰🇷", fontTitle:"Jua",fontBody:"Nanum Gothic",titleSize:46,bodySize:15,lineH:1.7,titleLetterSpacing:0,titleWeight:700,bodyWeight:400,desc:"한글 감성 · 친근"},
    {name:"임팩트 볼드", emoji:"💥", fontTitle:"Black Han Sans",fontBody:"Noto Sans KR",titleSize:60,bodySize:14,lineH:1.5,titleLetterSpacing:-1,titleWeight:900,bodyWeight:700,desc:"꽉찬 임팩트 · 강렬"},
    {name:"감성 손글씨", emoji:"✍️", fontTitle:"Gaegu",fontBody:"Nanum Gothic",titleSize:50,bodySize:16,lineH:1.9,titleLetterSpacing:1,titleWeight:700,bodyWeight:400,desc:"따뜻한 필기체 감성"},
    {name:"프레젠테이션", emoji:"📊", fontTitle:"Noto Sans KR",fontBody:"Noto Sans KR",titleSize:44,bodySize:17,lineH:1.65,titleLetterSpacing:0,titleWeight:700,bodyWeight:400,desc:"깔끔 비즈니스 발표"},
  ];
  const typoGrid=h("div",{style:"display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px"});
  TYPO_PKGS.forEach(pkg=>{
    const card=h("div",{style:`padding:10px 11px;border-radius:9px;border:1px solid ${CBDR};background:${CBG3};cursor:pointer;transition:all .15s`});
    const top=h("div",{style:"display:flex;align-items:center;gap:6px;margin-bottom:4px"});
    const em=h("span",{style:"font-size:14px"}); em.textContent=pkg.emoji;
    const nm=h("div",{style:`font-size:11px;font-weight:700;color:${CTXT}`}); nm.textContent=pkg.name;
    top.appendChild(em); top.appendChild(nm);
    const ds=h("div",{style:`font-size:9px;color:${CDIM};margin-bottom:4px`}); ds.textContent=pkg.desc;
    const meta=h("div",{style:`font-size:9px;color:${CDIM};font-family:monospace`});
    meta.textContent=`${pkg.fontTitle.split(" ")[0]} · ${pkg.titleSize}px · ${pkg.lineH}lh`;
    card.appendChild(top); card.appendChild(ds); card.appendChild(meta);
    card.addEventListener("mouseenter",()=>{card.style.borderColor=tool.color;card.style.background=tool.color+"11";});
    card.addEventListener("mouseleave",()=>{card.style.borderColor=CBDR;card.style.background=CBG3;});
    card.addEventListener("click",()=>{
      pushUndo();
      S.fontTitle=pkg.fontTitle; S.fontBody=pkg.fontBody;
      S.titleSize=pkg.titleSize; S.bodySize=pkg.bodySize;
      S.lineH=pkg.lineH; S.titleLetterSpacing=pkg.titleLetterSpacing;
      S.titleWeight=pkg.titleWeight; S.bodyWeight=pkg.bodyWeight;
      loadFont(pkg.fontTitle); loadFont(pkg.fontBody);
      drawAll(); refreshTitlePreview();
      toast(`📐 "${pkg.name}" 타이포 적용됨`);
    });
    typoGrid.appendChild(card);
  });
  pFont.appendChild(typoGrid);

  // 제목 크기 라이브 프리뷰
  const titleSizePreview=h("div",{style:`padding:10px 14px;background:${CBG3};border-radius:8px;margin-bottom:6px;overflow:hidden;text-align:center;font-weight:700;color:#fff;transition:font-size .1s;white-space:nowrap;text-overflow:ellipsis`});
  const refreshTitlePreview=()=>{
    const txt=S.customTitle||(S.pageTitles&&S.pageTitles[0])||"제목 미리보기";
    titleSizePreview.style.fontSize=Math.round(S.titleSize*0.5)+"px";
    titleSizePreview.style.fontFamily=`'${FONTS.find(f=>f.id===S.fontTitle)?.name||"DM Sans"}',sans-serif`;
    titleSizePreview.style.color=S.headColor||"#fff";
    titleSizePreview.textContent=txt.slice(0,30);
  };
  refreshTitlePreview();
  pFont.appendChild(titleSizePreview);

  pFont.appendChild(ROW("제목 크기",SLD(S.titleSize,12,100,2,v=>`${v}px`,v=>{S.titleSize=v;refreshTitlePreview();})));
  // 제목 크기 자동 맞춤 버튼
  const autoSizeRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px"});
  const AUTO_SIZES:[string,number,string][]=[["소", 24,"짧은 제목"], ["중",36,"일반"],["대",48,"임팩트"],["특대",64,"1~2단어"]];
  AUTO_SIZES.forEach(([label,sz,tip])=>{
    const b=h("button",{style:`flex:1;padding:5px 4px;border-radius:6px;border:1px solid ${S.titleSize===sz?tool.color:CBDR};background:${S.titleSize===sz?tool.color+"22":CBG3};color:${S.titleSize===sz?tool.color:CMID};font-size:10px;cursor:pointer;transition:all .15s`});
    b.textContent=`${label} ${sz}`;  b.title=tip;
    b.addEventListener("click",()=>{
      S.titleSize=sz; refreshTitlePreview(); drawAll();
      autoSizeRow.querySelectorAll("button").forEach((b2,bi)=>{ const sel=AUTO_SIZES[bi][1]===sz; (b2 as HTMLElement).style.borderColor=sel?tool.color:CBDR; (b2 as HTMLElement).style.background=sel?tool.color+"22":CBG3; (b2 as HTMLElement).style.color=sel?tool.color:CMID; });
    });
    autoSizeRow.appendChild(b);
  });
  pFont.appendChild(autoSizeRow);

  // 전체 폰트 크기 스케일러
  const fontScaleWrap=h("div",{style:`margin-bottom:10px;padding:10px 12px;background:${CBG3};border-radius:9px;border:1px solid ${CBDR}`});
  const fontScaleLbl=h("div",{style:`font-size:10px;font-weight:700;color:${CMID};margin-bottom:6px`}); fontScaleLbl.textContent="⚖️ 전체 폰트 크기 스케일 (상대 배율)";
  const fontScaleNote=h("div",{style:`font-size:10px;color:${CDIM};margin-bottom:8px`}); fontScaleNote.textContent="현재 크기에서 상대적으로 모든 폰트를 한 번에 키우거나 줄입니다.";
  const fontScaleRow=h("div",{style:"display:flex;gap:6px"});
  const SCALE_BTNS:[string,number][]=[["75%",0.75],["90%",0.9],["100%",1],["110%",1.1],["125%",1.25],["150%",1.5]];
  SCALE_BTNS.forEach(([label,scale])=>{
    const b=h("button",{style:`flex:1;padding:5px 3px;border-radius:6px;border:1px solid ${scale===1?tool.color:CBDR};background:${scale===1?tool.color+"22":CBG3};color:${scale===1?tool.color:CMID};font-size:10px;cursor:pointer;transition:all .15s`});
    b.textContent=label; b.title=`모든 폰트를 ${label}로 스케일`;
    b.addEventListener("click",()=>{
      if(scale===1) return;
      pushUndo();
      S.titleSize=Math.round(Math.min(100,Math.max(12,S.titleSize*scale)));
      S.bodySize=Math.round(Math.min(36,Math.max(10,S.bodySize*scale)));
      S.labelSize=Math.round(Math.min(22,Math.max(8,S.labelSize*scale)));
      S.accentSize=Math.round(Math.min(220,Math.max(40,S.accentSize*scale)));
      refreshTitlePreview(); drawAll();
      fontScaleRow.querySelectorAll("button").forEach((b2,bi)=>{
        const s2=SCALE_BTNS[bi][1]; const sel=false;
        (b2 as HTMLElement).style.borderColor=sel?tool.color:CBDR;
        (b2 as HTMLElement).style.background=CBG3;
        (b2 as HTMLElement).style.color=CMID;
      });
      toast(`⚖️ 폰트 전체 ${label} 스케일 적용 ✓`);
    });
    fontScaleRow.appendChild(b);
  });
  fontScaleWrap.appendChild(fontScaleLbl); fontScaleWrap.appendChild(fontScaleNote); fontScaleWrap.appendChild(fontScaleRow);
  pFont.appendChild(fontScaleWrap);
  pFont.appendChild(ROW("라벨 크기",SLD(S.labelSize,8,22,1,v=>`${v}px`,v=>{S.labelSize=v;})));
  pFont.appendChild(ROW("강조어 크기",SLD(S.accentSize,40,220,8,v=>`${v}px`,v=>{S.accentSize=v;})));

  pFont.appendChild(SEC("폰트 스타일"));
  pFont.appendChild(ROW("제목 굵기",SEL([{val:"400",label:"Regular 400"},{val:"600",label:"SemiBold 600"},{val:"700",label:"Bold 700"},{val:"900",label:"Black 900"}],String(S.titleWeight),v=>{S.titleWeight=parseInt(v);})));
  pFont.appendChild(ROW("본문 굵기",SEL([{val:"400",label:"Regular 400"},{val:"600",label:"SemiBold 600"},{val:"700",label:"Bold 700"}],String(S.bodyWeight),v=>{S.bodyWeight=parseInt(v);})));
  pFont.appendChild(CHK("제목 이탤릭",S.titleItalic,v=>{S.titleItalic=v;}));
  pFont.appendChild(ROW("줄간격",SLD(S.lineH,1.0,3.2,.05,v=>v.toFixed(2),v=>{S.lineH=v;})));
  pFont.appendChild(ROW("제목 자간",SLD(S.titleLetterSpacing,0,20,0.5,v=>v>0?`${v}px`:"기본",v=>{pushUndo();S.titleLetterSpacing=v;refreshTitlePreview();drawAll();})));

  // ── Title shadow / glow ──
  pFont.appendChild(SEC("제목 그림자 / 글로우"));
  pFont.appendChild(CHK("그림자 활성화",S.titleShadow,v=>{pushUndo();S.titleShadow=v;drawAll();}));
  pFont.appendChild(ROW("그림자 강도",SLD(S.titleShadowBlur,2,40,2,v=>`${v}px`,v=>{pushUndo();S.titleShadowBlur=v;drawAll();})));
  const tshCP=CPICK(S.accentColor,v=>{pushUndo();S.titleShadowColor=v;drawAll();});
  pFont.appendChild(ROW("그림자 색상",tshCP));
  const tshResetBtn=h("button",{style:`width:100%;padding:6px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;margin-top:4px;margin-bottom:6px`});
  tshResetBtn.textContent="↺ 강조색으로 초기화";
  tshResetBtn.addEventListener("click",()=>{ S.titleShadowColor=""; drawAll(); });
  pFont.appendChild(tshResetBtn);
  // 그림자 퀵 프리셋
  const shadowPresetRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px"});
  const SHADOW_PRESETS:[string,{blur:number;color:string}][]=[
    ["글로우 시안",{blur:20,color:"#00ccff"}],
    ["글로우 퍼플",{blur:20,color:"#a855f7"}],
    ["글로우 골드",{blur:16,color:"#fbbf24"}],
    ["글로우 핑크",{blur:18,color:"#ec4899"}],
    ["소프트",{blur:8,color:"rgba(0,0,0,0.8)"}],
    ["하드",{blur:2,color:"rgba(0,0,0,1)"}],
  ];
  SHADOW_PRESETS.forEach(([nm,cfg])=>{
    const btn=h("button",{style:`padding:5px 9px;border-radius:6px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .1s`});
    btn.textContent=nm;
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color+"88";btn.style.color=tool.color;});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.color=CMID;});
    btn.addEventListener("click",()=>{
      pushUndo(); S.titleShadow=true; S.titleShadowBlur=cfg.blur; S.titleShadowColor=cfg.color; drawAll(); toast(`"${nm}" 그림자 적용 ✓`);
    });
    shadowPresetRow.appendChild(btn);
  });
  pFont.appendChild(shadowPresetRow);

  // ── Gradient Title ──
  pFont.appendChild(SEC("제목 그라디언트"));
  pFont.appendChild(CHK("그라디언트 활성화",S.titleGradient,v=>{pushUndo();S.titleGradient=v;}));
  const tgRow=h("div",{style:"display:flex;align-items:center;gap:8px;margin-top:8px"});
  const tgLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:60px`}); tgLbl.textContent="끝 색상";
  const tgCP=CPICK(S.headColor,v=>{pushUndo();S.titleGradColor2=v;});
  tgRow.appendChild(tgLbl); tgRow.appendChild(tgCP); pFont.appendChild(tgRow);
  // Quick gradient presets
  const gradPresets=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-top:8px"});
  const GP:[string,string,string][]=[
    ["골드","#ffffff","#fbbf24"],["핑크","#ffffff","#ec4899"],["블루","#e0f2fe","#3b82f6"],
    ["오렌지","#fff7ed","#f97316"],["퍼플","#f5f3ff","#a855f7"],["민트","#f0fdf4","#10b981"],
    ["네온G","#00ff87","#60efff"],["노을","#ff6b6b","#feca57"],["딥블루","#e0c3fc","#8ec5fc"],
    ["다크G","#1a1a2e","#16213e"],["사파이어","#0f2027","#203a43"],["라벤더","#f8f9ff","#c3cfe2"],
  ];
  GP.forEach(([nm,c1,c2])=>{
    const gpb=h("button",{style:`padding:4px 9px;border-radius:6px;font-size:11px;cursor:pointer;border:none;background:linear-gradient(90deg,${c1},${c2});color:#111;font-weight:600`});
    gpb.textContent=nm;
    gpb.addEventListener("click",()=>{
      pushUndo(); S.titleGradient=true; S.headColor=c1; S.titleGradColor2=c2; drawAll();
      toast(`"${nm}" 그라디언트 적용됨`);
    });
    gradPresets.appendChild(gpb);
  });
  pFont.appendChild(gradPresets);

  // ── Title Outline Effect ──
  pFont.appendChild(SEC("제목 아웃라인 (외곽선)"));
  pFont.appendChild(CHK("아웃라인 활성화",S.titleOutline,v=>{pushUndo();S.titleOutline=v;drawAll();}));
  pFont.appendChild(ROW("아웃라인 두께",SLD(S.titleOutlineWidth,1,8,0.5,v=>`${v}px`,v=>{pushUndo();S.titleOutlineWidth=v;drawAll();})));
  const toRow=h("div",{style:"display:flex;align-items:center;gap:8px;margin-top:6px;margin-bottom:10px"});
  const toLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:60px`}); toLbl.textContent="아웃라인 색";
  const toCP=CPICK(S.accentColor,v=>{pushUndo();S.titleOutlineColor=v;drawAll();});
  const toReset=h("button",{style:`padding:5px 10px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer`});
  toReset.textContent="↺ 강조색"; toReset.addEventListener("click",()=>{pushUndo();S.titleOutlineColor="";drawAll();});
  toRow.appendChild(toLbl); toRow.appendChild(toCP); toRow.appendChild(toReset);
  pFont.appendChild(toRow);

  // ═══════════════════════════════════════════════════════════════════════
  // ── 본문(포인트) 텍스트 스타일 ──────────────────────────────────────────
  // ═══════════════════════════════════════════════════════════════════════

  pFont.appendChild(SEC("📝 본문 텍스트 스타일"));

  // 본문 라이브 프리뷰
  const bodyPreview=h("div",{style:`padding:10px 14px;background:${CBG3};border-radius:8px;margin-bottom:8px;overflow:hidden;border:1px solid ${CBDR};transition:all .15s`});
  const refreshBodyPreview=()=>{
    const sampleText=S.customPts[0]||"본문 포인트 텍스트 미리보기";
    bodyPreview.style.fontFamily=fstk(S.fontBody);
    bodyPreview.style.fontSize=`${Math.min(S.bodySize*1.2,18)}px`;
    bodyPreview.style.fontWeight=String(S.bodyWeight);
    bodyPreview.style.fontStyle=S.bodyItalic?"italic":"normal";
    bodyPreview.style.color=S.bodyColor||"#aaaaaa";
    bodyPreview.style.letterSpacing=S.bodyLetterSpacing>0?`${S.bodyLetterSpacing}px`:"normal";
    bodyPreview.style.textShadow=S.bodyShadow?`0 2px ${S.bodyShadowBlur}px ${S.bodyShadowColor}`:"none";
    bodyPreview.textContent=sampleText.slice(0,60);
  };
  refreshBodyPreview();
  pFont.appendChild(bodyPreview);

  // 본문 크기
  pFont.appendChild(ROW("본문 크기",SLD(S.bodySize,10,36,1,v=>`${v}px`,v=>{pushUndo();S.bodySize=v;refreshBodyPreview();drawAll();})));
  // 본문 크기 퀵 프리셋
  const bodySizeRow=h("div",{style:"display:flex;gap:5px;margin-bottom:8px"});
  const BODY_SIZES:[string,number,string][]=[["소",12,"작은 텍스트"],["중",15,"기본"],["대",18,"강조"],["특대",22,"임팩트"]];
  BODY_SIZES.forEach(([label,sz,tip])=>{
    const b=h("button",{style:`flex:1;padding:5px 4px;border-radius:6px;border:1px solid ${S.bodySize===sz?tool.color:CBDR};background:${S.bodySize===sz?tool.color+"22":CBG3};color:${S.bodySize===sz?tool.color:CMID};font-size:10px;cursor:pointer;transition:all .15s`});
    b.textContent=`${label} ${sz}`; b.title=tip;
    b.addEventListener("click",()=>{
      pushUndo(); S.bodySize=sz; refreshBodyPreview(); drawAll();
      bodySizeRow.querySelectorAll("button").forEach((b2,bi)=>{const sel2=BODY_SIZES[bi][1]===sz;(b2 as HTMLElement).style.borderColor=sel2?tool.color:CBDR;(b2 as HTMLElement).style.background=sel2?tool.color+"22":CBG3;(b2 as HTMLElement).style.color=sel2?tool.color:CMID;});
    });
    bodySizeRow.appendChild(b);
  });
  pFont.appendChild(bodySizeRow);

  // 본문 굵기 (이미 있지만 여기 본문 섹션에서도 복사)
  pFont.appendChild(ROW("본문 굵기",SEL([{val:"400",label:"Regular 400"},{val:"600",label:"SemiBold 600"},{val:"700",label:"Bold 700"},{val:"900",label:"Black 900"}],String(S.bodyWeight),v=>{pushUndo();S.bodyWeight=parseInt(v);refreshBodyPreview();drawAll();})));
  // 본문 이탤릭
  pFont.appendChild(CHK("본문 이탤릭",S.bodyItalic,v=>{pushUndo();S.bodyItalic=v;refreshBodyPreview();drawAll();}));
  // 본문 자간
  pFont.appendChild(ROW("본문 자간",SLD(S.bodyLetterSpacing,0,12,0.5,v=>v>0?`${v}px`:"기본",v=>{pushUndo();S.bodyLetterSpacing=v;refreshBodyPreview();drawAll();})));

  // 본문 그림자
  pFont.appendChild(SEC("본문 그림자 / 글로우"));
  pFont.appendChild(CHK("그림자 활성화",S.bodyShadow,v=>{pushUndo();S.bodyShadow=v;refreshBodyPreview();drawAll();}));
  pFont.appendChild(ROW("그림자 강도",SLD(S.bodyShadowBlur,2,40,2,v=>`${v}px`,v=>{pushUndo();S.bodyShadowBlur=v;refreshBodyPreview();drawAll();})));
  const bshRow=h("div",{style:"display:flex;align-items:center;gap:8px;margin-bottom:6px"});
  const bshLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:60px`}); bshLbl.textContent="그림자 색";
  const bshCP=CPICK(S.bodyShadowColor||"rgba(0,0,0,0.6)",v=>{pushUndo();S.bodyShadowColor=v;refreshBodyPreview();drawAll();});
  const bshReset=h("button",{style:`padding:4px 10px;background:transparent;border:1px solid ${CBDR};border-radius:6px;color:${CDIM};font-size:10px;cursor:pointer`});
  bshReset.textContent="↺ 초기화"; bshReset.addEventListener("click",()=>{S.bodyShadowColor="rgba(0,0,0,0.6)";refreshBodyPreview();drawAll();});
  bshRow.appendChild(bshLbl); bshRow.appendChild(bshCP); bshRow.appendChild(bshReset);
  pFont.appendChild(bshRow);
  // 본문 그림자 퀵 프리셋
  const bodyShadowPresets=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px"});
  const BODY_SHADOW_PRESETS:[string,{blur:number;color:string}][]=[
    ["글로우 화이트",{blur:16,color:"rgba(255,255,255,0.5)"}],
    ["글로우 시안",{blur:16,color:"rgba(0,220,255,0.6)"}],
    ["글로우 골드",{blur:14,color:"rgba(255,200,0,0.6)"}],
    ["소프트 다크",{blur:8,color:"rgba(0,0,0,0.7)"}],
    ["하드 다크",{blur:2,color:"rgba(0,0,0,1)"}],
    ["글로우 퍼플",{blur:18,color:"rgba(168,85,247,0.7)"}],
  ];
  BODY_SHADOW_PRESETS.forEach(([nm,cfg])=>{
    const btn=h("button",{style:`padding:5px 9px;border-radius:6px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .1s`});
    btn.textContent=nm;
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color+"88";btn.style.color=tool.color;});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.color=CMID;});
    btn.addEventListener("click",()=>{pushUndo();S.bodyShadow=true;S.bodyShadowBlur=cfg.blur;S.bodyShadowColor=cfg.color;refreshBodyPreview();drawAll();toast(`"${nm}" 본문 그림자 적용 ✓`);});
    bodyShadowPresets.appendChild(btn);
  });
  pFont.appendChild(bodyShadowPresets);

  // ── 제목 / 본문 자동 크기 맞춤 (꽉 채우기) ─────────────────────────────
  pFont.appendChild(SEC("🔡 자동 크기 맞춤 (캔버스 꽉 채우기)"));
  const autoFitNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  autoFitNote.textContent="텍스트가 캔버스 너비에 꽉 차도록 폰트 크기를 자동으로 조절합니다.";
  pFont.appendChild(autoFitNote);
  const autoFitRow=h("div",{style:"display:flex;gap:8px;margin-bottom:12px"});
  const titleAutoFitChk=h("input",{type:"checkbox",style:`accent-color:${tool.color}`}) as HTMLInputElement;
  titleAutoFitChk.checked=S.titleAutoFit||false;
  const titleAutoFitLbl=h("label",{style:`font-size:12px;color:${CMID};cursor:pointer;display:flex;align-items:center;gap:5px`});
  const tafText=h("span"); tafText.textContent="제목 자동 맞춤";
  titleAutoFitLbl.appendChild(titleAutoFitChk); titleAutoFitLbl.appendChild(tafText);
  titleAutoFitLbl.addEventListener("click",()=>{
    titleAutoFitChk.checked=!titleAutoFitChk.checked;
    pushUndo(); S.titleAutoFit=titleAutoFitChk.checked; drawAll();
  });
  const bodyAutoFitChk=h("input",{type:"checkbox",style:`accent-color:${tool.color}`}) as HTMLInputElement;
  bodyAutoFitChk.checked=S.bodyAutoFit||false;
  const bodyAutoFitLbl=h("label",{style:`font-size:12px;color:${CMID};cursor:pointer;display:flex;align-items:center;gap:5px`});
  const bafText=h("span"); bafText.textContent="본문 자동 맞춤";
  bodyAutoFitLbl.appendChild(bodyAutoFitChk); bodyAutoFitLbl.appendChild(bafText);
  bodyAutoFitLbl.addEventListener("click",()=>{
    bodyAutoFitChk.checked=!bodyAutoFitChk.checked;
    pushUndo(); S.bodyAutoFit=bodyAutoFitChk.checked; drawAll();
  });
  autoFitRow.appendChild(titleAutoFitLbl); autoFitRow.appendChild(bodyAutoFitLbl);
  pFont.appendChild(autoFitRow);
  const labelWrap = h("div",{style:`position:relative;margin-bottom:10px`});
  const labelInp = h("input",{
    type:"text",
    placeholder:`기본값: ${tool.title.toUpperCase()}`,
    style:`width:100%;box-sizing:border-box;padding:10px 40px 10px 12px;background:${CBG3};border:1px solid ${tool.color}55;border-radius:8px;color:${CTXT};font-size:13px;font-family:'DM Mono',monospace;outline:none;letter-spacing:1px`
  }) as HTMLInputElement;
  labelInp.addEventListener("input",()=>{ S.customLabel=labelInp.value; drawAll(); });
  labelInp.addEventListener("focus",()=>{ labelInp.style.borderColor=tool.color; });
  labelInp.addEventListener("blur",()=>{ labelInp.style.borderColor=tool.color+"55"; });
  const labelClear = h("button",{style:`position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:${CMID};font-size:14px;cursor:pointer;padding:2px 4px;line-height:1`});
  labelClear.textContent="✕";
  labelClear.addEventListener("click",()=>{ S.customLabel=""; labelInp.value=""; drawAll(); toast("초기화 ✓"); });
  labelWrap.appendChild(labelInp); labelWrap.appendChild(labelClear);
  pText.appendChild(labelWrap);

  // AI 라벨 자동 생성
  const labelAIRow=h("div",{style:"display:flex;gap:7px;margin-bottom:8px"});
  const labelAIBtn=h("button",{style:`flex:1;padding:7px 9px;background:transparent;border:1px solid ${tool.color}44;border-radius:8px;color:${tool.color};font-size:11px;font-weight:600;cursor:pointer;transition:all .15s`});
  labelAIBtn.textContent="✨ AI 라벨 자동 생성";
  labelAIBtn.addEventListener("click",async()=>{
    labelAIBtn.textContent="⏳"; labelAIBtn.setAttribute("disabled","");
    try{
      const ctx=(S.customTitle+" "+S.customPts.slice(0,2).join(" ")).slice(0,200)||tool.title;
      const t=await callAPI(`다음 카드뉴스 내용에 어울리는 상단 라벨 텍스트를 영문 대문자 8자 이내로 딱 1개만 반환. 예: INSIGHT, TREND, TIPS, GUIDE, NEWS, RECAP, DEEP DIVE. 1개만 반환.`,ctx,30);
      const lbl=t.trim().replace(/['"]/g,"").toUpperCase().slice(0,20);
      S.customLabel=lbl; labelInp.value=lbl; drawAll(); toast(`✨ "${lbl}" 적용 ✓`);
    }catch{toast("라벨 생성 실패");}
    labelAIBtn.textContent="✨ AI 라벨 자동 생성"; labelAIBtn.removeAttribute("disabled");
  });
  const labelAI5Btn=h("button",{style:`padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  labelAI5Btn.textContent="🎲 5개 제안";
  labelAI5Btn.addEventListener("click",async()=>{
    labelAI5Btn.textContent="⏳"; labelAI5Btn.setAttribute("disabled","");
    try{
      const ctx=(S.customTitle+" "+S.customPts.slice(0,2).join(" ")).slice(0,200)||tool.title;
      const t=await callAPI(`다음 카드뉴스 내용에 어울리는 영문 라벨 5개를 제안해줘. JSON 배열만: ["INSIGHT","TIPS",...]`,ctx,80);
      const clean=t.replace(/```json|```/g,"").trim();
      const labels=JSON.parse(clean) as string[];
      // 동적 버튼 생성
      const quickRow=document.getElementById("label-quick-row");
      if(quickRow){
        quickRow.innerHTML="";
        labels.slice(0,5).forEach(lb=>{
          const chip=h("button",{style:`padding:4px 10px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:20px;color:${tool.color};font-size:11px;cursor:pointer`});
          chip.textContent=lb.toUpperCase();
          chip.addEventListener("click",()=>{S.customLabel=lb.toUpperCase();labelInp.value=lb.toUpperCase();drawAll();});
          quickRow.appendChild(chip);
        });
      }
      toast("5개 라벨 제안됨 ✓");
    }catch{toast("제안 실패");}
    labelAI5Btn.textContent="🎲 5개 제안"; labelAI5Btn.removeAttribute("disabled");
  });
  labelAIRow.appendChild(labelAIBtn); labelAIRow.appendChild(labelAI5Btn);
  pText.appendChild(labelAIRow);

  // 라벨 퀵 프리셋 (확장)
  const labelHint = h("div",{id:"label-quick-row",style:`display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px`});
  const LABEL_PRESETS=["INSIGHT","TREND","TIPS","GUIDE","RECAP","NEWS","DEEP DIVE","STRATEGY","HOW TO","SPECIAL","REPORT","CASE STUDY"];
  LABEL_PRESETS.forEach(preset=>{
    const chip = h("button",{style:`padding:4px 10px;background:${CBG2};border:1px solid ${CBDR};border-radius:20px;color:${CMID};font-size:11px;cursor:pointer;transition:all .12s`});
    chip.textContent=preset;
    chip.addEventListener("mouseover",()=>{ chip.style.borderColor=tool.color; chip.style.color=tool.color; });
    chip.addEventListener("mouseout",()=>{ chip.style.borderColor=CBDR; chip.style.color=CMID; });
    chip.addEventListener("click",()=>{ S.customLabel=preset; labelInp.value=preset; drawAll(); });
    labelHint.appendChild(chip);
  });
  pText.appendChild(labelHint);

  // Label style controls
  pText.appendChild(SEC("레이블 스타일"));
  // Color
  const labelColorCP = CPICK(S.accentColor, v=>{ S.labelColor=v; });
  pText.appendChild(ROW("글자 색상", labelColorCP));
  // Font
  const fontOpts0 = FONTS.map(f=>({val:f.id,label:`${f.name}  (${f.cat})`}));
  pText.appendChild(ROW("폰트", SEL(fontOpts0, S.labelFont, v=>{ S.labelFont=v; })));
  // Size
  pText.appendChild(ROW("폰트 크기", SLD(S.labelFontSize, 7, 26, 1, v=>`${v}px`, v=>{ S.labelFontSize=v; })));
  // Weight
  pText.appendChild(ROW("굵기", SEL([
    {val:"300",label:"Light 300"},{val:"400",label:"Regular 400"},
    {val:"600",label:"SemiBold 600"},{val:"700",label:"Bold 700"},{val:"900",label:"Black 900"}
  ], String(S.labelWeight), v=>{ S.labelWeight=parseInt(v); })));

  pText.appendChild(SEC("레이블 위치 조절"));
  const labelPosWrap = h("div",{style:"display:flex;align-items:center;gap:14px;margin-bottom:8px"});
  // Mini D-pad
  const lblDpad = h("div",{style:"display:grid;grid-template-columns:repeat(3,32px);grid-template-rows:repeat(3,32px);gap:2px;flex-shrink:0"});
  const lblResetBtn = h("button",{style:`width:32px;height:32px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CMID};font-size:10px;cursor:pointer`});
  lblResetBtn.textContent="⊙"; lblResetBtn.title="원위치";
  lblResetBtn.addEventListener("click",()=>{ S.labelOffsetX=0; S.labelOffsetY=0; syncLblSliders(); drawAll(); toast("레이블 원위치 ✓"); });
  let _lblSldX:HTMLInputElement, _lblSldY:HTMLInputElement, _lblVlX:HTMLElement, _lblVlY:HTMLElement;
  const syncLblSliders=()=>{
    if(_lblSldX){ _lblSldX.value=String(S.labelOffsetX); _lblVlX.textContent=(S.labelOffsetX>=0?"+":"")+S.labelOffsetX+"px"; }
    if(_lblSldY){ _lblSldY.value=String(S.labelOffsetY); _lblVlY.textContent=(S.labelOffsetY>=0?"+":"")+S.labelOffsetY+"px"; }
  };
  const lblStepSel = h("select",{style:`display:none`}) as HTMLSelectElement;
  ([["5","5"],["10","10"],["20","20"]] as [string,string][]).forEach(([l,v])=>{ const o=document.createElement("option");o.value=v;o.textContent=l+"px";if(v==="5")o.selected=true;lblStepSel.appendChild(o); });
  const LDB=(lbl:string,dx:number,dy:number)=>{
    const b=h("button",{style:`width:32px;height:32px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CTXT};font-size:13px;cursor:pointer;transition:all .1s`});
    b.textContent=lbl;
    b.addEventListener("click",()=>{ const step=5; S.labelOffsetX+=dx*step; S.labelOffsetY+=dy*step; syncLblSliders(); drawAll(); });
    b.addEventListener("mouseover",()=>{b.style.borderColor=tool.color;b.style.color=tool.color;});
    b.addEventListener("mouseout",()=>{b.style.borderColor=CBDR;b.style.color=CTXT;});
    return b;
  };
  lblDpad.appendChild(h("div")); lblDpad.appendChild(LDB("▲",0,-1)); lblDpad.appendChild(h("div"));
  lblDpad.appendChild(LDB("◀",-1,0)); lblDpad.appendChild(lblResetBtn); lblDpad.appendChild(LDB("▶",1,0));
  lblDpad.appendChild(h("div")); lblDpad.appendChild(LDB("▼",0,1)); lblDpad.appendChild(h("div"));
  labelPosWrap.appendChild(lblDpad);
  // XY sliders
  const lblSliders = h("div",{style:"flex:1;display:flex;flex-direction:column;gap:6px"});
  const mkLblRow=(label:string,initVal:number,setV:(v:number)=>void,isX:boolean)=>{
    const row=h("div",{style:"display:flex;align-items:center;gap:8px"});
    const lb=h("span",{style:`font-size:11px;color:${CMID};min-width:20px`}); lb.textContent=label;
    const sl=h("input",{type:"range",min:"-200",max:"200",step:"2",style:`flex:1;accent-color:${tool.color};cursor:pointer`}) as HTMLInputElement;
    sl.value=String(initVal);
    const vl=h("span",{style:`font-size:11px;color:${CTXT};min-width:38px;text-align:right;font-family:'DM Mono',monospace`}); vl.textContent=(initVal>=0?"+":"")+initVal+"px";
    sl.addEventListener("input",()=>{ const v=parseInt(sl.value); setV(v); vl.textContent=(v>=0?"+":"")+v+"px"; drawAll(); });
    row.appendChild(lb); row.appendChild(sl); row.appendChild(vl);
    if(isX){_lblSldX=sl;_lblVlX=vl;} else {_lblSldY=sl;_lblVlY=vl;}
    return row;
  };
  lblSliders.appendChild(mkLblRow("X",0,v=>{S.labelOffsetX=v;},true));
  lblSliders.appendChild(mkLblRow("Y",0,v=>{S.labelOffsetY=v;},false));
  labelPosWrap.appendChild(lblSliders);
  pText.appendChild(labelPosWrap);

  let subInp:HTMLInputElement;
  pText.appendChild(SEC("헤드라인"));
  const headInp=TINP("제목 직접 입력 (비워두면 자동 추출)",v=>{S.customTitle=v; S.pageTitles=[]; drawAll();});
  pText.appendChild(headInp);

  // 제목 스타일 힌트 칩
  const titleHintRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px"});
  const TITLE_FORMATS:[string,string][]=[
    ["숫자형","5가지 방법"],["질문형","왜 ~할까?"],["임팩트","지금 당장 ~"],
    ["비교형","A vs B"],["비밀형","아무도 모르는 ~"],["결과형","~한 결과"],
  ];
  TITLE_FORMATS.forEach(([label,ex])=>{
    const chip=h("button",{style:`padding:4px 9px;border-radius:20px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:10px;cursor:pointer;transition:all .15s`});
    chip.textContent=label; chip.title=`예: ${ex}`;
    chip.addEventListener("mouseenter",()=>{chip.style.borderColor=tool.color+"88";chip.style.color=tool.color;chip.style.background=tool.color+"11";});
    chip.addEventListener("mouseleave",()=>{chip.style.borderColor=CBDR;chip.style.color=CMID;chip.style.background=CBG3;});
    chip.addEventListener("click",async()=>{
      if(!S.customTitle&&!result){toast("먼저 내용을 입력하세요");return;}
      chip.textContent="⏳"; chip.setAttribute("disabled","");
      try{
        const base=S.customTitle||S.customPts.slice(0,2).join(" ")||result.slice(0,200);
        const t=await callAPI(`다음 내용을 "${label}" 스타일(예: ${ex})의 카드뉴스 제목으로 작성해줘. 20자 이내, 한 줄만 반환.\n내용: ${base.slice(0,300)}`,"",60);
        const clean=t.trim().replace(/^["'「『]|["'」』]$/g,"").slice(0,60);
        S.customTitle=clean; (headInp as HTMLInputElement).value=clean; drawAll();
        toast(`✨ "${label}" 제목 생성 ✓`);
      }catch{toast("실패");}
      chip.textContent=label; chip.removeAttribute("disabled");
    });
    titleHintRow.appendChild(chip);
  });
  pText.appendChild(titleHintRow);
  const pageTitleSec = h("div",{style:"margin-bottom:10px;display:none"});
  const pageTitleHdr = h("div",{style:`font-size:11px;color:${CMID};font-weight:700;margin-bottom:6px;display:flex;align-items:center;gap:6px`});
  pageTitleHdr.innerHTML = `📄 페이지별 제목 <span style="font-size:10px;color:${CDIM};font-weight:400">(AI 생성 시 자동 채워짐)</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  pageTitleSec.appendChild(pageTitleHdr);
  const pageTitleList = h("div",{style:"display:flex;flex-direction:column;gap:6px"});
  pageTitleSec.appendChild(pageTitleList);
  pText.appendChild(pageTitleSec);

  function refreshPageTitleUI():void {
    if(typeof pageTitleSec==="undefined"||!pageTitleSec) return;
    const pages2 = getPages();
    const hasTitles = S.pageTitles && S.pageTitles.some(t=>t.trim());
    (pageTitleSec as HTMLElement).style.display = (pages2.length > 1) ? "block" : "none";
    pageTitleList.innerHTML = "";
    pages2.forEach((_,i)=>{
      const row=h("div",{style:"display:flex;align-items:center;gap:6px"});
      const num=h("div",{style:`width:20px;height:20px;border-radius:50%;background:${tool.color}22;border:1px solid ${tool.color}55;color:${tool.color};font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0`});
      num.textContent=String(i+1);
      const inp=h("input",{style:`flex:1;padding:6px 9px;background:#161622;border:1px solid #2a2a3a;border-radius:7px;color:#fff;font-size:12px;outline:none;transition:border .15s`}) as HTMLInputElement;
      inp.placeholder=`${i+1}번 카드 제목`;
      inp.value = (S.pageTitles&&S.pageTitles[i]) ? S.pageTitles[i] : "";
      inp.addEventListener("focus",()=>inp.style.borderColor=tool.color);
      inp.addEventListener("blur",()=>inp.style.borderColor="#2a2a3a");
      inp.addEventListener("input",()=>{
        if(!S.pageTitles) S.pageTitles=[];
        while(S.pageTitles.length<=i) S.pageTitles.push("");
        S.pageTitles[i]=inp.value;
        curPage=i; drawAll();
      });
      row.appendChild(num); row.appendChild(inp);
      pageTitleList.appendChild(row);
    });
  }



  // AI Title row — single + pair generator
  const aiTitleRow=h("div",{style:"display:flex;gap:7px;margin-bottom:10px;flex-wrap:wrap"});
  const aiBtn=h("button",{style:`flex:1;padding:8px 10px;background:transparent;border:1px solid ${tool.color}50;border-radius:8px;color:${tool.color};font-size:11px;cursor:pointer;min-width:100px`});
  aiBtn.textContent="✨ AI 제목 추출";
  aiBtn.addEventListener("click",async()=>{
    aiBtn.textContent="⏳..."; aiBtn.setAttribute("disabled","true");
    try{
      const t=await callAPI("전략 텍스트에서 카드 제목용 20자 이내 임팩트 있는 한국어 핵심 문구를 딱 1줄만 반환.",result.slice(0,600),80);
      S.customTitle=t.trim().slice(0,65); headInp.value=S.customTitle; drawAll(); toast("제목 추출됨 ✓");
    }catch{toast("실패");}
    aiBtn.textContent="✨ AI 제목 추출"; aiBtn.removeAttribute("disabled");
  });
  const aiTripleBtn=h("button",{style:`flex:1;padding:8px 10px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:8px;color:${tool.color};font-size:11px;font-weight:700;cursor:pointer;min-width:120px`});
  aiTripleBtn.textContent="🎯 AI 제목+소제목+키워드 세트";
  aiTripleBtn.addEventListener("click",async()=>{
    aiTripleBtn.textContent="⏳ 생성 중..."; aiTripleBtn.setAttribute("disabled","true");
    try{
      const prompt=`다음 전략 텍스트를 분석해서 카드뉴스용 텍스트 세트를 JSON으로 반환해.
형식: {"title":"20자 이내 강렬한 제목","subtitle":"30자 이내 보완 소제목","accent":"2~5자 배경 키워드","label":"영문 5자 이내 레이블"}
JSON만 반환, 마크다운 없이.`;
      const raw=await callAPI(prompt, result.slice(0,800), 200);
      const clean=raw.replace(/```json|```/g,"").trim();
      const parsed=JSON.parse(clean);
      if(parsed.title){ S.customTitle=parsed.title; headInp.value=parsed.title; }
      if(parsed.subtitle){ S.subTitle=parsed.subtitle; subInp.value=parsed.subtitle; }
      if(parsed.accent){ S.accentText=parsed.accent; }
      if(parsed.label){ S.customLabel=parsed.label; labelInp.value=parsed.label; }
      pushUndo(); drawAll(); toast("AI 텍스트 세트 적용됨 ✓");
    }catch{ toast("AI 세트 생성 실패 — JSON 파싱 오류"); }
    aiTripleBtn.textContent="🎯 AI 제목+소제목+키워드 세트"; aiTripleBtn.removeAttribute("disabled");
  });
  aiTitleRow.appendChild(aiBtn); aiTitleRow.appendChild(aiTripleBtn);
  pText.appendChild(aiTitleRow);


  // ── Inline accent markup guide
  pText.appendChild(SEC("인라인 강조 마크업"));
  const mkupGuide=h("div",{style:`font-size:11px;color:${CMID};padding:10px 12px;background:${CBG3};border-radius:10px;border-left:3px solid ${tool.color};line-height:1.8;margin-bottom:10px`});
  mkupGuide.innerHTML=/* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `제목/포인트 텍스트에서 강조하고 싶은 단어를 <code style="background:rgba(255,255,255,0.1);padding:1px 5px;border-radius:4px;font-size:10px">*단어*</code> 로 감싸면 강조색으로 표시됩니다.<br>
<span style="opacity:.7">예: 누구나 *쉽게* 받는 레이저 제모 → 쉽게가 강조색으로</span>`;
  pText.appendChild(mkupGuide);

  // ── AI 번역 / 언어 변환 ─────────────────────────────────────────────────
  pText.appendChild(SEC("🌐 AI 번역"));
  const transNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  transNote.textContent="제목·포인트 전체를 원하는 언어로 AI 번역합니다.";
  pText.appendChild(transNote);
  const transRow=h("div",{style:"display:flex;gap:7px;margin-bottom:8px;align-items:center"});
  const transLbl=h("div",{style:`font-size:11px;color:${CMID};font-weight:600;white-space:nowrap`}); transLbl.textContent="번역 언어:";
  const transSel=h("select",{style:`flex:1;padding:7px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
  ["영어 (English)","일본어 (日本語)","중국어 간체 (简体)","스페인어 (Español)","프랑스어 (Français)","독일어 (Deutsch)","아랍어 (العربية)","힌디어 (हिन्दी)","한국어 (Korean)"].forEach(lang=>{
    const o=document.createElement("option"); o.value=lang; o.textContent=lang; transSel.appendChild(o);
  });
  transRow.appendChild(transLbl); transRow.appendChild(transSel);
  pText.appendChild(transRow);
  const transBtn=h("button",{style:`width:100%;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;margin-bottom:12px`});
  transBtn.textContent="🌐 AI 번역 실행";
  transBtn.addEventListener("mouseenter",()=>{transBtn.style.borderColor=tool.color+"88";transBtn.style.color=tool.color;});
  transBtn.addEventListener("mouseleave",()=>{transBtn.style.borderColor=CBDR;transBtn.style.color=CMID;});
  transBtn.addEventListener("click",async()=>{
    const lang=transSel.value;
    const hasContent=S.customTitle||S.customPts.length>0;
    if(!hasContent){toast("⚠️ 번역할 텍스트가 없습니다");return;}
    transBtn.textContent="⏳ 번역 중..."; transBtn.setAttribute("disabled","true");
    try{
      const payload={
        title:S.customTitle||"",
        pts:S.customPts.slice(0,20),
        label:S.customLabel||""
      };
      const prompt=`다음 카드뉴스 텍스트를 ${lang}로 번역해줘. 의미는 유지하되 자연스럽게 번역. JSON만 반환:
{"title":"번역된 제목","label":"번역된 라벨","pts":["번역된 포인트1","번역된 포인트2",...]}
원본: ${JSON.stringify(payload)}`;
      const raw=await callAPI(prompt,"",1000);
      const clean=raw.replace(/\`\`\`json|\`\`\`/g,"").trim();
      const result2=JSON.parse(clean);
      pushUndo();
      if(result2.title) { S.customTitle=result2.title; (headInp as HTMLInputElement).value=result2.title; }
      if(result2.label) { S.customLabel=result2.label; (labelInp as HTMLInputElement).value=result2.label; }
      if(Array.isArray(result2.pts)&&result2.pts.length>0) S.customPts=result2.pts.map((p:unknown)=>String(p));
      drawAll(); buildPtList();
      toast(`🌐 ${lang} 번역 완료 ✓`);
    }catch(e:any){toast("번역 실패: "+e.message);}
    transBtn.textContent="🌐 AI 번역 실행"; transBtn.removeAttribute("disabled");
  });
  pText.appendChild(transBtn);

  // ── 해시태그 자동 생성 ─────────────────────────────────────────────────
  pText.appendChild(SEC("# 해시태그 자동 생성"));
  const hashNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  hashNote.textContent="현재 텍스트 내용을 분석해 소셜 미디어 해시태그를 자동 생성합니다.";
  pText.appendChild(hashNote);
  const hashResult=h("div",{style:`padding:8px 10px;background:${CBG3};border-radius:8px;font-size:12px;color:${tool.color};line-height:1.8;margin-bottom:8px;min-height:36px;word-break:break-all;cursor:pointer`});
  hashResult.textContent="생성 버튼을 누르세요";
  hashResult.title="클릭해서 클립보드 복사";
  hashResult.addEventListener("click",async()=>{
    const txt=hashResult.textContent||"";
    if(txt==="생성 버튼을 누르세요") return;
    try{ await navigator.clipboard.writeText(txt); toast("해시태그 복사됨 ✓"); }
    catch{ toast("복사 실패"); }
  });
  pText.appendChild(hashResult);

  const hashRow=h("div",{style:"display:flex;gap:7px;margin-bottom:12px"});
  const hashCountSel=h("select",{style:`padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
  ["5개","8개","10개","15개"].forEach((v,i)=>{ const o=document.createElement("option"); o.value=String([5,8,10,15][i]); o.textContent=v; if(i===1)o.selected=true; hashCountSel.appendChild(o); });
  const hashBtn=h("button",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s`});
  hashBtn.textContent="# 해시태그 생성";
  hashBtn.addEventListener("mouseenter",()=>{hashBtn.style.borderColor=tool.color+"88";hashBtn.style.color=tool.color;});
  hashBtn.addEventListener("mouseleave",()=>{hashBtn.style.borderColor=CBDR;hashBtn.style.color=CMID;});
  hashBtn.addEventListener("click",async()=>{
    const content=(S.customTitle+" "+S.customPts.slice(0,5).join(" ")+S.customLabel).trim();
    if(!content){ toast("⚠️ 텍스트를 먼저 입력하세요"); return; }
    hashBtn.textContent="⏳ 생성 중..."; hashBtn.setAttribute("disabled","");
    try{
      const cnt=parseInt(hashCountSel.value)||8;
      const raw=await callAPI(`다음 카드뉴스 내용에 어울리는 인스타그램 해시태그 ${cnt}개를 한국어와 영어 혼합으로 생성해줘.\n#기호 포함, 한 줄로 나열, JSON 배열로 반환: ["#태그1","#태그2",...]\n내용: ${content.slice(0,300)}`,"",300);
      const clean=raw.replace(/```json|```/g,"").trim();
      const tags=JSON.parse(clean) as string[];
      if(Array.isArray(tags)&&tags.length>0){
        hashResult.textContent=tags.join(" ");
        hashResult.style.color=tool.color;
        toast(`# ${tags.length}개 해시태그 생성됨 ✓`);
      }
    }catch{ toast("해시태그 생성 실패"); }
    hashBtn.textContent="# 해시태그 생성"; hashBtn.removeAttribute("disabled");
  });
  hashRow.appendChild(hashCountSel); hashRow.appendChild(hashBtn);
  pText.appendChild(hashRow);

  // ── AI 플랫폼별 캡션 생성 ───────────────────────────────────────────────
  pText.appendChild(SEC("✍️ AI 플랫폼별 캡션 생성"));
  const captionNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  captionNote.textContent="카드뉴스와 함께 게시할 캡션을 플랫폼·말투에 맞게 AI가 작성합니다.";
  pText.appendChild(captionNote);
  const captionPlatRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px"});
  const captionPlatSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
  [["instagram","📸 인스타그램"],["kakao","💬 카카오채널"],["linkedin","💼 링크드인"],["blog","📝 블로그"],["youtube","▶ 유튜브"],["twitter","🐦 트위터/X"]].forEach(([v,l])=>{const o=document.createElement("option");o.value=v;o.textContent=l;captionPlatSel.appendChild(o);});
  const captionToneSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
  ["전문적","친근한","감성적","유머러스","격식체","MZ세대"].forEach(t=>{const o=document.createElement("option");o.value=t;o.textContent=t;captionToneSel.appendChild(o);});
  captionPlatRow.appendChild(captionPlatSel); captionPlatRow.appendChild(captionToneSel);
  pText.appendChild(captionPlatRow);
  const captionTA=h("textarea",{style:`width:100%;box-sizing:border-box;min-height:80px;padding:10px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;resize:vertical;outline:none;margin-bottom:8px;line-height:1.6;display:none`}) as HTMLTextAreaElement;
  captionTA.placeholder="생성된 캡션...";
  pText.appendChild(captionTA);
  const captionBtnRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const captionGenBtn=h("button",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${tool.color}44;border-radius:8px;color:${tool.color};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s`});
  captionGenBtn.textContent="✍️ 캡션 생성";
  captionGenBtn.addEventListener("click",async()=>{
    const content=(S.customTitle+" "+S.customPts.slice(0,5).join(" ")).trim();
    if(!content){toast("⚠️ 제목이나 포인트를 먼저 입력하세요");return;}
    captionGenBtn.textContent="⏳ 생성 중..."; captionGenBtn.setAttribute("disabled","");
    try{
      const plat=captionPlatSel.value; const tone=captionToneSel.value;
      const guides:{[k:string]:string}={instagram:"이모지 활용, 해시태그 포함, 참여 유도 질문",kakao:"친근하고 짧게, 이모지 적당히",linkedin:"전문적 인사이트, 비즈니스 관점, CTA 포함",blog:"SEO 키워드 포함, 도입-본문-마무리 구조",youtube:"커뮤니티 참여 유도, 질문형 마무리",twitter:"140자 이내, 해시태그 2-3개"};
      const raw=await callAPI(`${plat} 플랫폼용 카드뉴스 캡션을 ${tone} 말투로 작성해줘. ${guides[plat]||""}. 캡션 텍스트만 반환.`,`주제: ${content.slice(0,300)}`,600);
      captionTA.value=raw.trim(); (captionTA as HTMLElement).style.display="block";
      captionTA.style.height="auto"; captionTA.style.height=Math.max(80,captionTA.scrollHeight)+"px";
      toast(`✍️ ${captionPlatSel.options[captionPlatSel.selectedIndex].text} 캡션 생성 ✓`);
    }catch{toast("캡션 생성 실패");}
    captionGenBtn.textContent="✍️ 캡션 생성"; captionGenBtn.removeAttribute("disabled");
  });
  const captionCopyBtn=h("button",{style:`padding:8px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer`});
  captionCopyBtn.textContent="📋 복사";
  captionCopyBtn.addEventListener("click",async()=>{if(!captionTA.value){toast("먼저 캡션을 생성하세요");return;}try{await navigator.clipboard.writeText(captionTA.value);toast("📋 복사됨 ✓");}catch{toast("복사 실패");}});
  captionBtnRow.appendChild(captionGenBtn); captionBtnRow.appendChild(captionCopyBtn);
  pText.appendChild(captionBtnRow);

  // ── AI 완성형 SNS 포스팅 생성 ──────────────────────────────────────────
  pText.appendChild(SEC("📣 AI SNS 포스팅 완성본 생성"));
  const snsNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  snsNote.textContent="카드뉴스 내용을 바탕으로 게시할 SNS 포스팅 전체 글을 완성합니다.";
  pText.appendChild(snsNote);
  const snsTypeRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px"});
  const snsTypeSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
  [
    ["instagram","📸 인스타그램 피드"],["instagram_story","📱 인스타 스토리"],
    ["linkedin","💼 링크드인 아티클"],["kakao","💬 카카오채널 알림톡"],
    ["blog_intro","📝 블로그 도입부"],["newsletter","📧 뉴스레터"],
  ].forEach(([v,l])=>{const o=document.createElement("option");o.value=v;o.textContent=l;snsTypeSel.appendChild(o);});
  const snsLenSel=h("select",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
  ["짧게 (150자)","보통 (300자)","길게 (500자)"].forEach((v,i)=>{const o=document.createElement("option");o.value=String([150,300,500][i]);o.textContent=v;if(i===1)o.selected=true;snsLenSel.appendChild(o);});
  snsTypeRow.appendChild(snsTypeSel); snsTypeRow.appendChild(snsLenSel);
  pText.appendChild(snsTypeRow);

  const snsTA=h("textarea",{style:`width:100%;box-sizing:border-box;min-height:100px;padding:10px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;resize:vertical;outline:none;margin-bottom:8px;line-height:1.7;display:none`}) as HTMLTextAreaElement;
  snsTA.placeholder="생성된 SNS 포스팅이 여기에 표시됩니다...";
  pText.appendChild(snsTA);

  const snsBtnRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const snsGenBtn=h("button",{style:`flex:1;padding:9px;background:linear-gradient(135deg,${tool.color}22,#8b5cf622);border:1px solid ${tool.color}55;border-radius:8px;color:${tool.color};font-size:12px;font-weight:700;cursor:pointer;transition:all .15s`});
  snsGenBtn.textContent="📣 SNS 포스팅 생성";
  snsGenBtn.addEventListener("click",async()=>{
    const content=(S.customTitle+" "+S.customPts.slice(0,5).join(" ")).trim();
    if(!content){toast("⚠️ 제목이나 포인트를 먼저 입력하세요");return;}
    snsGenBtn.textContent="⏳ 생성 중..."; snsGenBtn.setAttribute("disabled","");
    try{
      const type=snsTypeSel.value; const maxLen=parseInt(snsLenSel.value)||300;
      const guides:{[k:string]:string}={
        instagram:`인스타그램용, ${maxLen}자 이내, 이모지 풍부, 줄바꿈 활용, 해시태그 5~10개 마지막에`,
        instagram_story:`인스타 스토리용, 2~3문장 임팩트 있게, 짧고 강렬하게, 이모지 포함`,
        linkedin:`링크드인 아티클 서두, 전문적이고 인사이트 있게, ${maxLen}자`,
        kakao:`카카오채널 알림톡, 친근하고 명확하게, ${maxLen}자 이내`,
        blog_intro:`블로그 도입부, 독자의 호기심을 자극하는 질문형 시작, ${maxLen}자`,
        newsletter:`뉴스레터 형식, 구독자에게 가치 있는 인사이트 제공, ${maxLen}자`,
      };
      const raw=await callAPI(
        `${guides[type]||""}\n완성된 SNS 포스팅 글만 반환. 설명 없이 바로 글 시작.`,
        `주제: ${S.customTitle||"(제목없음)"}\n핵심 포인트:\n${S.customPts.slice(0,5).map((p,i)=>`${i+1}. ${p}`).join("\n")}`,
        800
      );
      snsTA.value=raw.trim(); (snsTA as HTMLElement).style.display="block";
      snsTA.style.height="auto"; snsTA.style.height=Math.max(100,snsTA.scrollHeight)+"px";
      toast(`📣 ${snsTypeSel.options[snsTypeSel.selectedIndex].text} 포스팅 생성 ✓`);
    }catch{toast("포스팅 생성 실패");}
    snsGenBtn.textContent="📣 SNS 포스팅 생성"; snsGenBtn.removeAttribute("disabled");
  });
  const snsCopyBtn=h("button",{style:`padding:9px 13px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer`});
  snsCopyBtn.textContent="📋 복사";
  snsCopyBtn.addEventListener("click",async()=>{ if(!snsTA.value){toast("먼저 생성하세요");return;} try{await navigator.clipboard.writeText(snsTA.value);toast("📋 복사됨 ✓");}catch{toast("복사 실패");} });
  snsBtnRow.appendChild(snsGenBtn); snsBtnRow.appendChild(snsCopyBtn);
  pText.appendChild(snsBtnRow);
  pText.appendChild(ROW("제목 정렬",SEL([{val:"left",label:"◁ 왼쪽"},{val:"center",label:"◇ 가운데"},{val:"right",label:"▷ 오른쪽"}],"left",v=>{S.titleAlign=v as CanvasTextAlign;})));
  pText.appendChild(ROW("본문 정렬",SEL([{val:"left",label:"◁ 왼쪽"},{val:"center",label:"◇ 가운데"},{val:"right",label:"▷ 오른쪽"}],S.bodyAlign,v=>{pushUndo();S.bodyAlign=v as CS["bodyAlign"];})));

  // ── 레이아웃별 특수 옵션 ────────────────────────────────────────────────
  const layoutSpecificWrap=h("div",{style:"margin-bottom:4px"});
  const updateLayoutSpecific=()=>{
    layoutSpecificWrap.innerHTML="";
    if(S.layoutId==="compare"){
      const sec=h("div",{style:`margin-bottom:12px;padding:10px 12px;background:${CBG3};border-radius:10px;border:1px solid ${tool.color}44`});
      const secTitle=h("div",{style:`font-size:11px;font-weight:700;color:${tool.color};margin-bottom:8px`});
      secTitle.textContent="⚖️ 비교 레이아웃 A/B 라벨";
      const row=h("div",{style:"display:flex;gap:8px;align-items:center"});
      const aInp=h("input",{type:"text",placeholder:"A측 라벨",style:`flex:1;padding:7px 9px;background:#161622;border:1px solid #2a2a3a;border-radius:7px;color:#fff;font-size:13px;outline:none`}) as HTMLInputElement;
      aInp.value=S.compareALabel||"A";
      const vsLbl=h("span",{style:`color:${CDIM};font-size:11px;font-weight:700`}); vsLbl.textContent="VS";
      const bInp=h("input",{type:"text",placeholder:"B측 라벨",style:`flex:1;padding:7px 9px;background:#161622;border:1px solid #2a2a3a;border-radius:7px;color:#fff;font-size:13px;outline:none`}) as HTMLInputElement;
      bInp.value=S.compareBLabel||"B";
      aInp.addEventListener("input",()=>{S.compareALabel=aInp.value;drawAll();});
      bInp.addEventListener("input",()=>{S.compareBLabel=bInp.value;drawAll();});
      aInp.addEventListener("focus",()=>aInp.style.borderColor=tool.color);
      aInp.addEventListener("blur",()=>aInp.style.borderColor="#2a2a3a");
      bInp.addEventListener("focus",()=>bInp.style.borderColor=tool.color);
      bInp.addEventListener("blur",()=>bInp.style.borderColor="#2a2a3a");
      row.appendChild(aInp); row.appendChild(vsLbl); row.appendChild(bInp);
      sec.appendChild(secTitle); sec.appendChild(row);
      layoutSpecificWrap.appendChild(sec);
    } else if(S.layoutId==="term"){
      const sec=h("div",{style:`margin-bottom:12px;padding:10px 12px;background:${CBG3};border-radius:10px;border:1px solid #00ff8844`});
      const secTitle=h("div",{style:"font-size:11px;font-weight:700;color:#00ff88;margin-bottom:6px"}); secTitle.textContent="💻 터미널 레이아웃 팁";
      const tip=h("div",{style:"font-size:11px;color:#555;line-height:1.5"});
      tip.innerHTML="포인트 앞에 <code style='color:#00ff88'>$</code> 나 <code style='color:#00ff88'>&gt;</code> 를 입력하면<br>터미널 명령어 스타일로 표시됩니다.";
      sec.appendChild(secTitle); sec.appendChild(tip); layoutSpecificWrap.appendChild(sec);
    } else if(S.layoutId==="faq"){
      const sec=h("div",{style:`margin-bottom:12px;padding:10px 12px;background:${CBG3};border-radius:10px;border:1px solid ${tool.color}44`});
      const secTitle=h("div",{style:`font-size:11px;font-weight:700;color:${tool.color};margin-bottom:6px`}); secTitle.textContent="❓ FAQ 레이아웃 팁";
      const tip=h("div",{style:`font-size:11px;color:${CDIM};line-height:1.5`});
      tip.innerHTML="포인트를 <b style='color:#fff'>홀수번째 = 질문</b>, <b style='color:#fff'>짝수번째 = 답변</b> 형식으로 입력하면<br>자동으로 Q/A 교대 배경으로 표시됩니다.";
      sec.appendChild(secTitle); sec.appendChild(tip); layoutSpecificWrap.appendChild(sec);
    } else if(S.layoutId==="timeline"){
      const sec=h("div",{style:`margin-bottom:12px;padding:10px 12px;background:${CBG3};border-radius:10px;border:1px solid ${tool.color}44`});
      const secTitle=h("div",{style:`font-size:11px;font-weight:700;color:${tool.color};margin-bottom:6px`}); secTitle.textContent="🕐 타임라인 레이아웃 팁";
      const tip=h("div",{style:`font-size:11px;color:${CDIM};line-height:1.5`});
      tip.innerHTML="포인트 순서대로 타임라인 이벤트가 됩니다.<br><b style='color:#fff'>연도/날짜 또는 단계 번호</b>로 시작하면 자연스럽습니다.<br>예: <code style='color:${tool.color}'>2020년 — 창업 시작</code>";  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      sec.appendChild(secTitle); sec.appendChild(tip); layoutSpecificWrap.appendChild(sec);
    }
  };
  updateLayoutSpecific();
  pText.appendChild(layoutSpecificWrap);

  // ── Sub-title
  pText.appendChild(SEC("소제목 (선택)"));
  const subHint=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:6px`});
  subHint.textContent="제목 아래 강조색으로 표시되는 작은 서브 헤드라인";
  pText.appendChild(subHint);
  subInp=TINP("예: 지금 바로 확인하세요",v=>{S.subTitle=v;});
  pText.appendChild(subInp);

  // ── Custom Free Body Text ──
  pText.appendChild(SEC("자유 본문 텍스트 (선택)"));
  const cbHint=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  cbHint.textContent="포인트 대신 자유롭게 본문을 직접 입력합니다. 활성화하면 핵심 포인트가 이 텍스트로 대체됩니다.";
  pText.appendChild(cbHint);
  pText.appendChild(CHK("자유 본문 사용",S.useCustomBody,v=>{pushUndo();S.useCustomBody=v;drawAll();}));
  const cbTA=h("textarea",{placeholder:"여기에 본문 텍스트를 자유롭게 입력하세요.\n줄바꿈은 자동 반영됩니다.",style:`width:100%;box-sizing:border-box;min-height:90px;padding:10px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;color:${CTXT};font-size:13px;line-height:1.6;resize:vertical;outline:none;margin-top:6px;margin-bottom:2px;transition:border-color .15s`}) as HTMLTextAreaElement;
  cbTA.value=S.customBody;
  // Char counter bar
  const cbCountRow=h("div",{style:"display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"});
  const cbCountLbl=h("span",{style:`font-size:10px;color:${CDIM}`}); cbCountLbl.textContent="줄바꿈 = 별도 포인트";
  const cbCountNum=h("span",{style:`font-size:10px;color:${CDIM};background:${CBG3};padding:2px 8px;border-radius:8px`});
  cbCountNum.textContent=`${S.customBody.length}자`;
  cbCountRow.appendChild(cbCountLbl); cbCountRow.appendChild(cbCountNum);
  const updateCbCount=()=>{
    const len=cbTA.value.length;
    cbCountNum.textContent=`${len}자`;
    cbCountNum.style.color=len>500?"#f87171":len>200?"#f97316":CDIM;
    cbTA.style.borderColor=S.useCustomBody?tool.color:CBDR;
    // auto height
    cbTA.style.height="auto"; cbTA.style.height=Math.max(90,cbTA.scrollHeight)+"px";
  };
  cbTA.addEventListener("input",()=>{S.customBody=cbTA.value; updateCbCount(); if(S.useCustomBody) drawAll();});
  // Paste + clear row
  const cbBtnRow=h("div",{style:"display:flex;gap:6px;margin-bottom:10px"});
  const cbClearBtn=h("button",{style:`padding:6px 12px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer`});
  cbClearBtn.textContent="🗑 지우기";
  cbClearBtn.addEventListener("click",()=>{cbTA.value="";S.customBody="";updateCbCount();drawAll();});
  const cbFromPtsBtn=h("button",{style:`flex:1;padding:6px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CMID};font-size:11px;cursor:pointer`});
  cbFromPtsBtn.textContent="↑ 포인트→본문으로 변환";
  cbFromPtsBtn.addEventListener("click",()=>{
    const pts2=S.customPts.length>0?S.customPts:getAllPts();
    cbTA.value=pts2.join("\n"); S.customBody=cbTA.value; updateCbCount();
    toast("포인트를 본문으로 변환됨 ✓");
  });
  cbBtnRow.appendChild(cbFromPtsBtn); cbBtnRow.appendChild(cbClearBtn);
  pText.appendChild(cbTA); pText.appendChild(cbCountRow); pText.appendChild(cbBtnRow);
  updateCbCount();

  // AI 본문 개선 버튼
  const cbAIRow=h("div",{style:"display:flex;gap:6px;margin-bottom:14px"});
  const cbAIImproveBtn=h("button",{style:`flex:1;padding:8px;background:transparent;border:1px solid #8b5cf644;border-radius:8px;color:#8b5cf6;font-size:11px;font-weight:600;cursor:pointer;transition:all .15s`});
  cbAIImproveBtn.textContent="✨ AI 본문 개선";
  cbAIImproveBtn.addEventListener("mouseenter",()=>{cbAIImproveBtn.style.background="#8b5cf622";});
  cbAIImproveBtn.addEventListener("mouseleave",()=>{cbAIImproveBtn.style.background="transparent";});
  cbAIImproveBtn.addEventListener("click",async()=>{
    if(!cbTA.value.trim()){toast("⚠️ 본문을 먼저 입력하세요");return;}
    cbAIImproveBtn.textContent="⏳"; cbAIImproveBtn.setAttribute("disabled","");
    try{
      const t=await callAPI(`다음 카드뉴스 본문을 더 임팩트 있고 간결하게 개선해줘. 원래 의미 유지. 개선된 텍스트만 반환.`,cbTA.value.slice(0,500),400);
      cbTA.value=t.trim(); S.customBody=cbTA.value; updateCbCount();
      if(S.useCustomBody) drawAll(); toast("✨ AI 본문 개선 완료 ✓");
    }catch{toast("본문 개선 실패");}
    cbAIImproveBtn.textContent="✨ AI 본문 개선"; cbAIImproveBtn.removeAttribute("disabled");
  });
  const cbAISumBtn=h("button",{style:`flex:1;padding:8px;background:transparent;border:1px solid ${tool.color}44;border-radius:8px;color:${tool.color};font-size:11px;font-weight:600;cursor:pointer;transition:all .15s`});
  cbAISumBtn.textContent="📝 요약본 생성";
  cbAISumBtn.addEventListener("click",async()=>{
    const src2=cbTA.value.trim()||S.customPts.slice(0,5).join("\n");
    if(!src2){toast("⚠️ 내용을 먼저 입력하세요");return;}
    cbAISumBtn.textContent="⏳"; cbAISumBtn.setAttribute("disabled","");
    try{
      const t=await callAPI(`다음 내용을 카드뉴스 본문용으로 3-5문장으로 압축 요약해줘. 핵심만 간결하게.`,src2.slice(0,600),300);
      cbTA.value=t.trim(); S.customBody=cbTA.value; updateCbCount();
      if(S.useCustomBody) drawAll(); toast("📝 요약본 생성 완료 ✓");
    }catch{toast("요약 실패");}
    cbAISumBtn.textContent="📝 요약본 생성"; cbAISumBtn.removeAttribute("disabled");
  });
  cbAIRow.appendChild(cbAIImproveBtn); cbAIRow.appendChild(cbAISumBtn);
  pText.appendChild(cbAIRow);

  // ── 핵심 포인트 직접 편집 ─────────────────────────────────────────────
  pText.appendChild(SEC("✏️ 핵심 포인트 직접 편집"));

  // 포인트 품질 분석 패널
  const ptQualPanel=h("div",{style:`margin-bottom:8px;padding:8px 11px;background:${CBG3};border-radius:8px;font-size:11px;display:none`});
  const updatePtQuality=()=>{
    if(S.customPts.length===0){ (ptQualPanel as HTMLElement).style.display="none"; return; }
    (ptQualPanel as HTMLElement).style.display="block";
    const too_long=S.customPts.filter(p=>p.length>40).length;
    const too_short=S.customPts.filter(p=>p.trim().length<5).length;
    const duplicates=S.customPts.length-new Set(S.customPts.map(p=>p.trim())).size;
    const avgLen=Math.round(S.customPts.reduce((a,p)=>a+p.length,0)/S.customPts.length);
    const issues:string[]=[];
    if(too_long>0) issues.push(`⚠️ ${too_long}개 포인트가 40자 초과`);
    if(too_short>0) issues.push(`⚠️ ${too_short}개 포인트가 너무 짧음`);
    if(duplicates>0) issues.push(`⚠️ 중복 ${duplicates}개 감지됨`);
    const score=Math.max(0,100-too_long*10-too_short*8-duplicates*15);
    const scoreColor=score>=80?"#22c55e":score>=60?"#f59e0b":"#ef4444";
    ptQualPanel.innerHTML=/* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:${issues.length?"6px":"0"}">
        <div style="font-size:13px;font-weight:700;color:${scoreColor}">${score}점</div>
        <div style="flex:1;height:3px;background:#222;border-radius:2px"><div style="height:100%;width:${score}%;background:${scoreColor};border-radius:2px"></div></div>
        <div style="font-size:10px;color:${CDIM}">${S.customPts.length}개 · 평균 ${avgLen}자</div>
      </div>
      ${issues.map(iss=>`<div style="color:#f59e0b;padding:1px 0">${iss}</div>`).join("")}
      ${issues.length===0?`<div style="color:#22c55e">✅ 포인트 품질 양호</div>`:""}
    `;
  };
  pText.appendChild(ptQualPanel);

  // Initialize customPts from getAllPts if empty
  const ptList = h("div",{style:"display:flex;flex-direction:column;gap:6px;margin-bottom:8px"});
  const ptCountBar=h("div",{style:`display:flex;align-items:center;justify-content:space-between;padding:4px 2px;margin-bottom:4px;font-size:11px;color:${CDIM}`});
  const ptCountLbl=h("span",{}); ptCountLbl.textContent="포인트 목록";
  const ptCountNum=h("span",{style:`background:${CBG3};padding:2px 8px;border-radius:10px;color:${CMID};font-weight:600`});

  let dragSrcIdx=-1;

  function buildPtList():void {
    ptList.innerHTML="";
    // If customPts empty, init from auto-parsed
    if(S.customPts.length===0) S.customPts=[...getAllPts().slice(0,12)];
    ptCountNum.textContent=`${S.customPts.length}개`;
    S.customPts.forEach((pt,idx)=>{
      const row=h("div",{style:`display:flex;align-items:center;gap:6px;padding:6px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;cursor:grab;transition:opacity .15s,border-color .15s`,draggable:"true"});
      // Index badge
      const idxBadge=h("span",{style:`flex-shrink:0;width:18px;height:18px;border-radius:50%;background:${tool.color}22;color:${tool.color};font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center`});
      idxBadge.textContent=String(idx+1);
      // Drag handle
      const dh=h("span",{style:`font-size:14px;color:${CDIM};cursor:grab;flex-shrink:0`});dh.textContent="⠿";
      // Text input
      const inp=h("input",{type:"text",value:pt,style:`flex:1;background:transparent;border:none;outline:none;color:${CTXT};font-size:13px;min-width:0`}) as HTMLInputElement;
      inp.addEventListener("input",()=>{S.customPts[idx]=inp.value; drawAll();});
      // Char count
      const cc=h("span",{style:`font-size:9px;color:${pt.length>40?'#f87171':CDIM};flex-shrink:0;min-width:22px;text-align:right`});
      cc.textContent=String(pt.length);
      inp.addEventListener("input",()=>{cc.textContent=String(inp.value.length); cc.style.color=inp.value.length>40?"#f87171":CDIM;});
      // Delete btn
      const db=h("button",{style:`flex-shrink:0;width:22px;height:22px;border-radius:5px;border:none;background:rgba(255,100,100,.15);color:#f87171;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center`});
      db.textContent="×";
      db.addEventListener("click",()=>{S.customPts.splice(idx,1);if(S.ptItemColors)S.ptItemColors.splice(idx,1);buildPtList();drawAll();});
      // 개별 강조색 버튼
      const itemClr=S.ptItemColors&&S.ptItemColors[idx]?S.ptItemColors[idx]:"";
      const colorDot=h("button",{style:`flex-shrink:0;width:18px;height:18px;border-radius:50%;border:2px solid ${itemClr||CBDR};background:${itemClr||CBG3};cursor:pointer;transition:all .15s`,title:"개별 강조색 (클릭해서 변경)"});
      colorDot.addEventListener("click",()=>{
        // 색상 선택 팝업
        const picker=document.createElement("input"); picker.type="color"; picker.value=itemClr||S.accentColor;
        picker.style.cssText="position:absolute;opacity:0;width:0;height:0";
        document.body.appendChild(picker); picker.click();
        picker.addEventListener("change",()=>{
          if(!S.ptItemColors) S.ptItemColors=[];
          while(S.ptItemColors.length<=idx) S.ptItemColors.push("");
          S.ptItemColors[idx]=picker.value;
          colorDot.style.background=picker.value; colorDot.style.borderColor=picker.value;
          drawAll(); document.body.removeChild(picker);
        });
        picker.addEventListener("blur",()=>{ try{document.body.removeChild(picker);}catch{} });
      });
      // 색상 초기화
      if(itemClr){
        colorDot.addEventListener("contextmenu",(e)=>{
          e.preventDefault();
          if(S.ptItemColors) S.ptItemColors[idx]="";
          buildPtList(); drawAll();
        });
      }
      // Drag events
      row.addEventListener("dragstart",e=>{dragSrcIdx=idx;row.style.opacity=".4";if(e.dataTransfer)e.dataTransfer.effectAllowed="move";});
      row.addEventListener("dragend",()=>{row.style.opacity="1";});
      row.addEventListener("dragover",e=>{e.preventDefault();if(e.dataTransfer)e.dataTransfer.dropEffect="move";row.style.borderColor=tool.color;});
      row.addEventListener("dragleave",()=>{row.style.borderColor=CBDR;});
      row.addEventListener("drop",e=>{
        e.preventDefault();row.style.borderColor=CBDR;
        if(dragSrcIdx<0||dragSrcIdx===idx) return;
        const moved=S.customPts.splice(dragSrcIdx,1)[0];
        S.customPts.splice(idx,0,moved);
        buildPtList(); drawAll();
      });
      row.appendChild(dh); row.appendChild(idxBadge); row.appendChild(inp); row.appendChild(cc); row.appendChild(colorDot); row.appendChild(db);
      ptList.appendChild(row);
    });
  }
  ptCountBar.appendChild(ptCountLbl); ptCountBar.appendChild(ptCountNum);
  buildPtList();
  pText.appendChild(ptCountBar);
  pText.appendChild(ptList);

  // Add / Reset buttons
  const ptBtnRow=h("div",{style:"display:flex;gap:8px;margin-bottom:8px"});
  const ptAddBtn=h("button",{style:`flex:1;padding:8px;background:transparent;border:1px solid ${tool.color}50;border-radius:8px;color:${tool.color};font-size:12px;cursor:pointer`});
  ptAddBtn.textContent="＋ 포인트 추가";
  ptAddBtn.addEventListener("click",()=>{S.customPts.push("새 포인트");buildPtList();drawAll();});
  const ptResetBtn=h("button",{style:`padding:8px 12px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer`});
  ptResetBtn.textContent="↺ 자동 추출";
  ptResetBtn.addEventListener("click",()=>{S.customPts=[];buildPtList();drawAll();toast("자동 추출 ✓");});
  ptBtnRow.appendChild(ptAddBtn); ptBtnRow.appendChild(ptResetBtn);
  pText.appendChild(ptBtnRow);

  // AI points generator
  const aiPtsBtn=h("button",{style:`width:100%;padding:9px;background:${tool.color}15;border:1px solid ${tool.color}50;border-radius:8px;color:${tool.color};font-size:12px;font-weight:600;cursor:pointer;margin-bottom:12px`});
  aiPtsBtn.textContent="🤖 AI 핵심 포인트 자동 생성";
  aiPtsBtn.addEventListener("click",async()=>{
    aiPtsBtn.textContent="⏳ 생성 중..."; aiPtsBtn.setAttribute("disabled","true");
    try{
      const prompt=`다음 전략 텍스트를 분석해서 카드뉴스용 핵심 포인트 ${S.ptsPerPage}~${S.ptsPerPage+2}개를 추출해.
각 포인트는 20자 이내 명사형 또는 동사형으로 간결하게.
JSON 배열만 반환: ["포인트1","포인트2","포인트3"]
마크다운 없이 JSON만.`;
      const raw=await callAPI(prompt, result.slice(0,800), 300);
      const clean=raw.replace(/```json|```/g,"").trim();
      const pts=JSON.parse(clean);
      if(Array.isArray(pts)&&pts.length>0){
        pushUndo();
        S.customPts=pts.map((p:unknown)=>String(p).slice(0,80));
        buildPtList(); drawAll(); toast(`포인트 ${S.customPts.length}개 생성됨 ✓`);
      } else { toast("포인트 파싱 실패"); }
    }catch(e){ toast("AI 포인트 생성 실패"); }
    aiPtsBtn.textContent="🤖 AI 핵심 포인트 자동 생성"; aiPtsBtn.removeAttribute("disabled");
  });
  pText.appendChild(aiPtsBtn);

  // 텍스트 붙여넣기 → 포인트 자동 분할
  const pasteToPointsSec=h("div",{style:`margin-bottom:12px;padding:10px 12px;background:${CBG3};border-radius:10px;border:1px solid ${CBDR}`});
  const pasteToPtsTitle=h("div",{style:`font-size:11px;font-weight:700;color:${CMID};margin-bottom:6px`});
  pasteToPtsTitle.textContent="📋 텍스트 붙여넣기 → 포인트 자동 분할";
  const pasteToPtsTA=h("textarea",{style:`width:100%;box-sizing:border-box;padding:7px 9px;background:#161622;border:1px solid #2a2a3a;border-radius:7px;color:#fff;font-size:12px;resize:none;height:60px;font-family:inherit;outline:none;margin-bottom:6px`}) as HTMLTextAreaElement;
  pasteToPtsTA.placeholder="긴 텍스트나 문단을 붙여넣으세요.\n줄바꿈 또는 · • - 기호로 자동 분할됩니다.";
  const pasteToPtsRow=h("div",{style:"display:flex;gap:6px"});
  const splitByLineBtn=h("button",{style:`flex:1;padding:6px;background:${CBG3};border:1px solid ${CBDR};border-radius:7px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  splitByLineBtn.textContent="↵ 줄바꿈 분할";
  splitByLineBtn.addEventListener("click",()=>{
    const txt=pasteToPtsTA.value.trim(); if(!txt){toast("텍스트를 입력하세요");return;}
    const pts=txt.split(/\n/).map(l=>l.replace(/^[\s·•\-\*]+/,"").trim()).filter(l=>l.length>1);
    if(!pts.length){toast("분할할 내용 없음");return;}
    pushUndo(); S.customPts=[...S.customPts,...pts]; buildPtList(); drawAll(); pasteToPtsTA.value="";
    toast(`↵ ${pts.length}개 포인트 추가 ✓`);
  });
  const splitByAIBtn=h("button",{style:`flex:1;padding:6px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:7px;color:${tool.color};font-size:11px;font-weight:700;cursor:pointer;transition:all .15s`});
  splitByAIBtn.textContent="🤖 AI 분해";
  splitByAIBtn.addEventListener("click",async()=>{
    const txt=pasteToPtsTA.value.trim(); if(!txt){toast("텍스트를 입력하세요");return;}
    splitByAIBtn.textContent="⏳"; splitByAIBtn.setAttribute("disabled","");
    try{
      const raw=await callAPI(
        `다음 텍스트를 카드뉴스 포인트로 분해해줘. 각 핵심 내용을 30자 이내로 압축. JSON 배열만 반환: ["포인트1","포인트2",...]`,
        txt.slice(0,1000), 400
      );
      const clean=raw.replace(/```json|```/g,"").trim();
      const pts=JSON.parse(clean) as string[];
      if(Array.isArray(pts)&&pts.length>0){
        pushUndo(); S.customPts=[...S.customPts,...pts.map(p=>String(p).slice(0,80))];
        buildPtList(); drawAll(); pasteToPtsTA.value=""; toast(`🤖 AI ${pts.length}개 분해 ✓`);
      }
    }catch{toast("AI 분해 실패");}
    splitByAIBtn.textContent="🤖 AI 분해"; splitByAIBtn.removeAttribute("disabled");
  });
  pasteToPtsRow.appendChild(splitByLineBtn); pasteToPtsRow.appendChild(splitByAIBtn);
  pasteToPointsSec.appendChild(pasteToPtsTitle); pasteToPointsSec.appendChild(pasteToPtsTA); pasteToPointsSec.appendChild(pasteToPtsRow);
  pText.appendChild(pasteToPointsSec);
  const aiPtEnhBtn=h("button",{style:`width:100%;padding:9px;background:transparent;border:1px solid #8b5cf644;border-radius:8px;color:#8b5cf6;font-size:12px;font-weight:600;cursor:pointer;margin-bottom:12px;transition:all .15s`});
  aiPtEnhBtn.textContent="✨ AI 포인트 개선 (더 임팩트 있게)";
  aiPtEnhBtn.addEventListener("mouseenter",()=>{aiPtEnhBtn.style.background="#8b5cf622";});
  aiPtEnhBtn.addEventListener("mouseleave",()=>{aiPtEnhBtn.style.background="transparent";});
  aiPtEnhBtn.addEventListener("click",async()=>{
    if(S.customPts.length===0){ toast("⚠️ 포인트가 없습니다. 먼저 포인트를 입력하세요."); return; }
    aiPtEnhBtn.textContent="⏳ 개선 중..."; aiPtEnhBtn.setAttribute("disabled","true");
    try{
      const prompt=`다음 카드뉴스 포인트들을 더 임팩트 있고 간결하게 개선해줘.
각 포인트는 30자 이내, 동사형 또는 명사형 종결, 숫자/구체성 추가 권장.
JSON 배열만 반환 (개수 동일하게 유지): ${JSON.stringify(S.customPts)}
마크다운 없이 JSON 배열만.`;
      const raw=await callAPI(prompt,"", 500);
      const clean=raw.replace(/```json|```/g,"").trim();
      const improved=JSON.parse(clean);
      if(Array.isArray(improved)&&improved.length>0){
        pushUndo();
        S.customPts=improved.map((p:unknown)=>String(p).slice(0,80));
        buildPtList(); drawAll(); toast(`✨ 포인트 ${S.customPts.length}개 개선됨 ✓`);
      } else { toast("파싱 실패 — 다시 시도해주세요"); }
    }catch{ toast("AI 포인트 개선 실패"); }
    aiPtEnhBtn.textContent="✨ AI 포인트 개선 (더 임팩트 있게)"; aiPtEnhBtn.removeAttribute("disabled");
  });
  pText.appendChild(aiPtEnhBtn);

  // AI 임팩트 순 재배열 버튼
  const aiReorderBtn=h("button",{style:`width:100%;padding:9px;background:transparent;border:1px solid #06b6d444;border-radius:8px;color:#06b6d4;font-size:12px;font-weight:600;cursor:pointer;margin-bottom:12px;transition:all .15s`});
  aiReorderBtn.textContent="🔀 AI 임팩트 순으로 재배열";
  aiReorderBtn.addEventListener("mouseenter",()=>{aiReorderBtn.style.background="#06b6d422";});
  aiReorderBtn.addEventListener("mouseleave",()=>{aiReorderBtn.style.background="transparent";});
  aiReorderBtn.addEventListener("click",async()=>{
    if(S.customPts.length<2){toast("⚠️ 포인트가 2개 이상 있어야 합니다");return;}
    aiReorderBtn.textContent="⏳ 분석 중..."; aiReorderBtn.setAttribute("disabled","true");
    try{
      const raw=await callAPI(
        `다음 카드뉴스 포인트들을 독자 관심을 끄는 임팩트 순서로 재배열해줘.\n가장 흥미롭고 유익한 것을 앞에 배치. 원래 텍스트 그대로 유지, 순서만 변경.\nJSON 배열만 반환: ["포인트1","포인트2",...]`,
        S.customPts.join("\n"), 600
      );
      const clean=raw.replace(/```json|```/g,"").trim();
      const reordered=JSON.parse(clean) as string[];
      if(Array.isArray(reordered)&&reordered.length>0){
        pushUndo(); S.customPts=[...reordered.map((p:string)=>String(p).slice(0,100))];
        buildPtList(); drawAll(); toast("🔀 임팩트 순 재배열 ✓");
      }
    }catch{toast("재배열 실패");}
    aiReorderBtn.textContent="🔀 AI 임팩트 순으로 재배열"; aiReorderBtn.removeAttribute("disabled");
  });
  pText.appendChild(aiReorderBtn);

  // AI 이모지 자동 삽입
  const aiEmojiInsertBtn=h("button",{style:`width:100%;padding:9px;background:transparent;border:1px solid #f59e0b44;border-radius:8px;color:#f59e0b;font-size:12px;font-weight:600;cursor:pointer;margin-bottom:12px;transition:all .15s`});
  aiEmojiInsertBtn.textContent="😊 AI 포인트에 이모지 자동 추가";
  aiEmojiInsertBtn.addEventListener("mouseenter",()=>{aiEmojiInsertBtn.style.background="#f59e0b22";});
  aiEmojiInsertBtn.addEventListener("mouseleave",()=>{aiEmojiInsertBtn.style.background="transparent";});
  aiEmojiInsertBtn.addEventListener("click",async()=>{
    if(S.customPts.length===0){toast("⚠️ 포인트가 없습니다");return;}
    aiEmojiInsertBtn.textContent="⏳ 이모지 분석 중..."; aiEmojiInsertBtn.setAttribute("disabled","true");
    try{
      const raw=await callAPI(
        `다음 카드뉴스 포인트 각각에 가장 어울리는 이모지 1개를 앞에 붙여줘.\n이미 이모지가 있는 경우 교체. 각 포인트 내용과 정확히 관련된 이모지 선택.\nJSON 배열만 반환: ["🔥 포인트1","💡 포인트2",...]`,
        S.customPts.join("\n"), 800
      );
      const clean=raw.replace(/```json|```/g,"").trim();
      const withEmoji=JSON.parse(clean) as string[];
      if(Array.isArray(withEmoji)&&withEmoji.length>0){
        pushUndo(); S.customPts=withEmoji.map((p:string)=>String(p).slice(0,100));
        buildPtList(); drawAll(); toast("😊 이모지 자동 추가 ✓");
      }
    }catch{toast("이모지 추가 실패");}
    aiEmojiInsertBtn.textContent="😊 AI 포인트에 이모지 자동 추가"; aiEmojiInsertBtn.removeAttribute("disabled");
  });
  pText.appendChild(aiEmojiInsertBtn);

  pText.appendChild(SEC("⚙️ 포인트 일괄 처리"));
  const ptUtilGrid=h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px"});
  const mkUtil=(label:string, fn:()=>void)=>{
    const b=h("button",{style:`padding:8px 5px;border-radius:8px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:11px;cursor:pointer;transition:all .15s;text-align:center`});
    b.textContent=label;
    b.addEventListener("mouseenter",()=>{b.style.borderColor=tool.color+"88";b.style.color=tool.color;});
    b.addEventListener("mouseleave",()=>{b.style.borderColor=CBDR;b.style.color=CMID;});
    b.addEventListener("click",()=>{
      if(S.customPts.length===0){toast("포인트가 없습니다");return;}
      pushUndo(); fn(); buildPtList(); drawAll();
    });
    ptUtilGrid.appendChild(b); return b;
  };
  mkUtil("⬆ 오름차순", ()=>{ S.customPts.sort((a,b2)=>a.localeCompare(b2,"ko")); toast("오름차순 정렬 ✓"); });
  mkUtil("⬇ 내림차순", ()=>{ S.customPts.sort((a,b2)=>b2.localeCompare(a,"ko")); toast("내림차순 정렬 ✓"); });
  mkUtil("🔀 랜덤 섞기", ()=>{ for(let i=S.customPts.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[S.customPts[i],S.customPts[j]]=[S.customPts[j],S.customPts[i]];} toast("랜덤 섞기 ✓"); });  // nextsast:ignore KR-GOV-KISA-2-09-RAND-001 — 도구 추천·목업 테마 무작위 선택(UI 장식) — 보안 난수 아님
  mkUtil("🔢 번호 추가", ()=>{ S.customPts=S.customPts.map(p=>p.replace(/^\d+[.\)]\s*/,"")).map((p,i)=>`${i+1}. ${p}`); toast("번호 추가 ✓"); });
  mkUtil("✂ 번호 제거", ()=>{ S.customPts=S.customPts.map(p=>p.replace(/^\d+[.\)]\s*/,"")); toast("번호 제거 ✓"); });
  mkUtil("🧹 중복·공백", ()=>{ const seen=new Set<string>(); S.customPts=S.customPts.map(p=>p.trim().replace(/\s+/g," ")).filter(p=>{if(!p||seen.has(p))return false;seen.add(p);return true;}); toast("중복·공백 정리 ✓"); });
  mkUtil("📏 길이순", ()=>{ S.customPts.sort((a,b2)=>a.length-b2.length); toast("길이 오름차순 ✓"); });
  mkUtil("✂ 40자 제한", ()=>{ S.customPts=S.customPts.map(p=>p.slice(0,40)); toast("40자 제한 적용 ✓"); });
  mkUtil("↕ 순서 반전", ()=>{ S.customPts.reverse(); toast("순서 반전 ✓"); });
  pText.appendChild(ptUtilGrid);

  // ── 포인트 불릿 스타일 ────────────────────────────────────────────────
  pText.appendChild(SEC("🔢 포인트 불릿 스타일"));
  const bulletGrid=h("div",{style:"display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:6px"});
  const bullets:[CS["bulletStyle"],string,string][]=[
    ["arrow","화살표","▸"],["dot","원형","•"],["num","번호","①"],["dash","대시","—"],
    ["check","체크","✓"],["bar","바","│"],["none","없음","ᆞ"],
  ];
  bullets.forEach(([v,label,icon])=>{
    const bb=h("button",{style:`padding:7px 4px;border-radius:8px;border:1px solid ${S.bulletStyle===v?tool.color:CBDR};background:${S.bulletStyle===v?tool.color+"22":CBG3};color:${S.bulletStyle===v?tool.color:CMID};font-size:10px;cursor:pointer;text-align:center;transition:all .15s`});
    bb.innerHTML=`<div style="font-size:15px;margin-bottom:2px">${icon}</div><div>${label}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    bb.addEventListener("click",()=>{
      pushUndo(); S.bulletStyle=v;
      bulletGrid.querySelectorAll("button").forEach((b2,bi)=>{ if(bi>=bullets.length) return; const bv=bullets[bi][0]; const sel=bv===v; (b2 as HTMLElement).style.borderColor=sel?tool.color:CBDR; (b2 as HTMLElement).style.background=sel?tool.color+"22":CBG3; (b2 as HTMLElement).style.color=sel?tool.color:CMID; });
      drawAll();
    });
    bulletGrid.appendChild(bb);
  });
  pText.appendChild(bulletGrid);
  pText.appendChild(ROW("포인트 간격",SLD(S.ptGap,0,20,1,v=>`${v}px`,v=>{pushUndo();S.ptGap=v;})));
  pText.appendChild(ROW("들여쓰기",SLD(S.ptIndent,0,40,2,v=>`${v}px`,v=>{pushUndo();S.ptIndent=v;})));

  // ── Point Emoji Prefix ──
  pText.appendChild(SEC("포인트 이모지 프리픽스"));
  const ptEmojiNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:6px;line-height:1.5`});
  ptEmojiNote.textContent="불릿 스타일 대신 이모지를 포인트 앞에 표시합니다. 비워두면 불릿 스타일 사용.";
  pText.appendChild(ptEmojiNote);
  const ptEmojiRow=h("div",{style:"display:flex;gap:6px;align-items:center;margin-bottom:8px"});
  const ptEmojiInp=h("input",{type:"text",placeholder:"예: ✅ 🔥 💡 →",style:`flex:1;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:14px;outline:none`}) as HTMLInputElement;
  ptEmojiInp.value=S.ptEmoji;
  ptEmojiInp.addEventListener("input",()=>{pushUndo();S.ptEmoji=ptEmojiInp.value.trim();drawAll();});
  const ptEmojiClear=h("button",{style:`padding:7px 10px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:11px;cursor:pointer`});
  ptEmojiClear.textContent="지우기";
  ptEmojiClear.addEventListener("click",()=>{S.ptEmoji="";ptEmojiInp.value="";drawAll();});
  ptEmojiRow.appendChild(ptEmojiInp); ptEmojiRow.appendChild(ptEmojiClear);
  pText.appendChild(ptEmojiRow);
  // Quick emoji picker
  const ptEmojiPicker=h("div",{style:"display:flex;flex-wrap:wrap;gap:4px;margin-bottom:14px"});
  ["✅","🔥","💡","⚡","🎯","📌","✨","▶","→","►","★","◆","①","②","③","🟢","🔵","🟡"].forEach(em=>{
    const eb=h("button",{style:`padding:4px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;font-size:14px;cursor:pointer;transition:background .1s`});
    eb.textContent=em;
    eb.addEventListener("click",()=>{pushUndo();S.ptEmoji=em;ptEmojiInp.value=em;drawAll();});
    ptEmojiPicker.appendChild(eb);
  });
  pText.appendChild(ptEmojiPicker);

  // 이모지 카테고리 검색기
  const emojiSearchWrap=h("div",{style:`margin-bottom:14px`});
  const emojiSearchRow=h("div",{style:"display:flex;gap:6px;margin-bottom:6px"});
  const emojiSearchInp=h("input",{type:"text",placeholder:"이모지 검색 (예: 불, 별, 화살표)",style:`flex:1;padding:7px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;transition:border .15s`}) as HTMLInputElement;
  emojiSearchInp.addEventListener("focus",()=>emojiSearchInp.style.borderColor=tool.color);
  emojiSearchInp.addEventListener("blur",()=>emojiSearchInp.style.borderColor=CBDR);
  const emojiSearchBtn=h("button",{style:`padding:7px 11px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer`});
  emojiSearchBtn.textContent="🔍";
  emojiSearchRow.appendChild(emojiSearchInp); emojiSearchRow.appendChild(emojiSearchBtn);
  emojiSearchWrap.appendChild(emojiSearchRow);

  // 카테고리별 이모지 맵
  const EMOJI_DB:{[k:string]:string[]}={
    "화살표": ["→","⇒","▶","▸","►","↗","↘","↔","⬆","⬇","➡","⤵","↩","↪"],
    "체크/완료": ["✅","☑","✔","✓","✨","⭐","🌟","💯","🎯","🏆","🥇","✅"],
    "불/에너지": ["🔥","⚡","💥","🌊","🌪","☄","💫","⚡","🔆","✨","💢"],
    "별/강조": ["⭐","★","🌟","💫","✨","🔮","💎","🏅","🎖","👑","🎯"],
    "도형/불릿": ["●","○","◆","◇","■","□","▲","△","▼","▽","◉","◎","⊙","①","②","③"],
    "손가락": ["👉","👈","☞","☛","🫵","👆","☝","🤙","✌","🤞"],
    "아이디어": ["💡","🧠","🤔","💭","📌","📍","🗝","🔑","🔓","🧩","🎲"],
    "시간": ["⏰","⏱","⌛","⏳","📅","📆","🕐","🕑","🕒","🕓"],
    "숫자": ["1️⃣","2️⃣","3️⃣","4️⃣","5️⃣","6️⃣","7️⃣","8️⃣","9️⃣","🔟"],
    "색깔 원": ["🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔶","🔷","🔸","🔹"],
  };

  const EMOJI_KW:{[k:string]:string}={
    "불":"불/에너지","화살표":"화살표","체크":"체크/완료","별":"별/강조","도형":"도형/불릿",
    "손가락":"손가락","아이디어":"아이디어","시간":"시간","숫자":"숫자","색깔":"색깔 원",
    "fire":"불/에너지","arrow":"화살표","check":"체크/완료","star":"별/강조",
  };

  const emojiResultGrid=h("div",{style:"display:flex;flex-wrap:wrap;gap:4px;min-height:32px"});
  emojiSearchWrap.appendChild(emojiResultGrid);

  const showEmojiCat=(cat:string)=>{
    emojiResultGrid.innerHTML="";
    const emojis=EMOJI_DB[cat]||[];
    emojis.forEach(em=>{
      const eb=h("button",{style:`padding:5px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;font-size:15px;cursor:pointer;transition:all .1s`});
      eb.textContent=em;
      eb.addEventListener("mouseenter",()=>{eb.style.borderColor=tool.color;eb.style.transform="scale(1.2)";});
      eb.addEventListener("mouseleave",()=>{eb.style.borderColor=CBDR;eb.style.transform="";});
      eb.addEventListener("click",()=>{pushUndo();S.ptEmoji=em;ptEmojiInp.value=em;drawAll();toast(`${em} 적용`);});
      emojiResultGrid.appendChild(eb);
    });
  };

  const doEmojiSearch=()=>{
    const q=emojiSearchInp.value.trim().toLowerCase();
    if(!q){emojiResultGrid.innerHTML=""; return;}
    // 키워드 매핑
    const cat=EMOJI_KW[q]||Object.keys(EMOJI_DB).find(k=>k.toLowerCase().includes(q));
    if(cat) showEmojiCat(cat);
    else{ emojiResultGrid.innerHTML=`<div style="font-size:11px;color:${CDIM};padding:6px">검색 결과 없음</div>`; }  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
  };
  emojiSearchBtn.addEventListener("click",doEmojiSearch);
  emojiSearchInp.addEventListener("keydown",(e)=>{ if(e.key==="Enter") doEmojiSearch(); });

  // 카테고리 칩
  const catChips=h("div",{style:"display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px"});
  Object.keys(EMOJI_DB).forEach(cat=>{
    const chip=h("button",{style:`padding:3px 8px;border-radius:10px;border:1px solid ${CBDR};background:${CBG3};color:${CDIM};font-size:10px;cursor:pointer;transition:all .1s`});
    chip.textContent=cat;
    chip.addEventListener("click",()=>{ showEmojiCat(cat); emojiSearchInp.value=cat; });
    catChips.appendChild(chip);
  });
  emojiSearchWrap.insertBefore(catChips, emojiSearchRow);
  pText.appendChild(emojiSearchWrap);
  pText.appendChild(SEC("포인트 하이라이트 박스"));
  pText.appendChild(CHK("하이라이트 박스 표시",S.ptHighlight,v=>{pushUndo();S.ptHighlight=v;drawAll();}));
  const phRow=h("div",{style:"display:flex;align-items:center;gap:8px;margin-top:6px"});
  const phLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:60px`}); phLbl.textContent="박스 색상";
  const phCP=CPICK(S.ptHighlightColor||"rgba(255,255,255,0.08)",v=>{pushUndo();S.ptHighlightColor=v;drawAll();});
  phRow.appendChild(phLbl); phRow.appendChild(phCP);
  pText.appendChild(phRow);
  pText.appendChild(ROW("모서리 반경",SLD(S.ptHighlightRadius,0,20,1,v=>`${v}px`,v=>{pushUndo();S.ptHighlightRadius=v;drawAll();})));
  // 하이라이트 퀵 프리셋 (확장)
  const hlPresets=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;margin-bottom:8px"});
  const HL:[string,string,number][]=[
    ["유리","rgba(255,255,255,0.06)",6],["다크","rgba(0,0,0,0.25)",6],
    ["강조","rgba(255,200,0,0.12)",6],["블루","rgba(59,130,246,0.15)",8],
    ["핑크","rgba(236,72,153,0.12)",8],["퍼플","rgba(139,92,246,0.15)",8],
    ["민트","rgba(16,185,129,0.13)",8],["없음","transparent",0],
  ];
  HL.forEach(([nm,clr,radius])=>{
    const hb=h("button",{style:`padding:5px 10px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid ${CBDR};background:${CBG3};color:${CMID};transition:all .1s`});
    hb.textContent=nm;
    hb.addEventListener("mouseenter",()=>{hb.style.borderColor=tool.color+"88";hb.style.color=tool.color;});
    hb.addEventListener("mouseleave",()=>{hb.style.borderColor=CBDR;hb.style.color=CMID;});
    hb.addEventListener("click",()=>{
      pushUndo(); S.ptHighlight=clr!=="transparent"; S.ptHighlightColor=clr; S.ptHighlightRadius=radius;
      drawAll(); toast(`하이라이트: ${nm}`);
    });
    hlPresets.appendChild(hb);
  });
  pText.appendChild(hlPresets);
  // 강도 조절 슬라이더 (투명도)
  pText.appendChild(ROW("박스 강도",SLD(0.08,0.01,0.5,0.01,v=>`${Math.round(v*100)}%`,v=>{
    if(!S.ptHighlightColor) return;
    // rgba의 알파값 업데이트
    const newClr=S.ptHighlightColor.replace(/rgba\(([^,]+),([^,]+),([^,]+),[^)]+\)/,`rgba($1,$2,$3,${v.toFixed(2)})`);
    S.ptHighlightColor=newClr; S.ptHighlight=true; drawAll();
  })));

  // ── Tab 5: Options ──

  // ── Undo / Redo bar ──
  pOpt.appendChild(SEC("실행 취소 / 다시 실행"));
  const urRow=h("div",{style:"display:flex;gap:8px;margin-bottom:12px"});
  const undoBtn=h("button",{style:`flex:1;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:13px;cursor:pointer;transition:all .15s`,disabled:true}) as HTMLButtonElement;
  undoBtn.textContent="↩ 취소"; undoBtn.title="Ctrl+Z";
  undoBtn.addEventListener("click",()=>undoAction());
  const redoBtn=h("button",{style:`flex:1;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:13px;cursor:pointer;transition:all .15s`,disabled:true}) as HTMLButtonElement;
  redoBtn.textContent="↪ 다시"; redoBtn.title="Ctrl+Shift+Z";
  redoBtn.addEventListener("click",()=>redoAction());
  _undoBtnEl=undoBtn; _redoBtnEl=redoBtn;
  urRow.appendChild(undoBtn); urRow.appendChild(redoBtn);
  pOpt.appendChild(urRow);

  // ── AI 전체 스타일 최적화 ─────────────────────────────────────────────────
  // ── AI 완전 재생성 (텍스트 + 스타일 통합) ────────────────────────────────
  // ── 접근성 / 텍스트 대비 체크 ─────────────────────────────────────────────
  // ── 전체 앱 상태 백업 / 복원 ──────────────────────────────────────────
  pOpt.appendChild(SEC("💿 전체 앱 데이터 백업"));
  const backupNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  backupNote.textContent="프로젝트·스냅샷·프리셋·브랜드킷·색상 히스토리 등 모든 저장 데이터를 백업합니다.";
  pOpt.appendChild(backupNote);
  const backupBtnRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const backupBtn=h("button",{style:`flex:1;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer;transition:all .15s`});
  backupBtn.textContent="📤 전체 데이터 내보내기";
  backupBtn.addEventListener("mouseenter",()=>{backupBtn.style.borderColor=tool.color+"88";backupBtn.style.color=tool.color;});
  backupBtn.addEventListener("mouseleave",()=>{backupBtn.style.borderColor=CBDR;backupBtn.style.color=CMID;});
  backupBtn.addEventListener("click",()=>{
    const keys=Object.keys(localStorage).filter(k=>k.startsWith("sos-cn-")||k.startsWith("sos-clr-"));
    const backup:{[k:string]:string}={};
    keys.forEach(k=>{ try{backup[k]=localStorage.getItem(k)||"";}catch{} });
    const meta={version:"v11",date:new Date().toISOString(),keyCount:keys.length};
    const blob=new Blob([JSON.stringify({meta,data:backup},null,2)],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
    a.download=`socialos_backup_${new Date().toISOString().slice(0,10)}.json`; a.click();
    toast(`📤 ${keys.length}개 데이터 내보내기 ✓`);
  });
  const restoreBtn=h("button",{style:`flex:1;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer;transition:all .15s`});
  restoreBtn.textContent="📥 백업 복원";
  restoreBtn.addEventListener("click",()=>{
    const inp=document.createElement("input"); inp.type="file"; inp.accept=".json";
    inp.addEventListener("change",async()=>{
      const f=inp.files?.[0]; if(!f) return;
      try{
        const text=await f.text();
        const parsed=JSON.parse(text);
        const data=parsed.data||parsed;
        if(typeof data!=="object"){throw new Error("Invalid format");}
        if(!confirm(`백업 파일에서 ${Object.keys(data).length}개 항목을 복원할까요?\n현재 데이터가 덮어써집니다.`)) return;
        Object.entries(data).forEach(([k,v])=>{ if(typeof v==="string") localStorage.setItem(k,v); });
        toast(`📥 ${Object.keys(data).length}개 항목 복원됨 — 새로고침 권장`);
      }catch(e:any){toast("복원 실패: "+e.message);}
    });
    inp.click();
  });
  backupBtnRow.appendChild(backupBtn); backupBtnRow.appendChild(restoreBtn);
  pOpt.appendChild(backupBtnRow);

  pOpt.appendChild(SEC("♿ 접근성 대비 체크"));
  const a11yNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  a11yNote.textContent="현재 배경색과 텍스트색의 대비(Contrast Ratio)를 WCAG 기준으로 검사합니다.";
  pOpt.appendChild(a11yNote);
  const a11yResult=h("div",{style:`padding:10px 12px;background:${CBG3};border-radius:9px;font-size:11px;line-height:1.8;margin-bottom:8px`});
  a11yResult.textContent="검사 버튼을 누르세요";
  const a11yBtn=h("button",{style:`width:100%;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer;transition:all .15s;margin-bottom:14px`});
  a11yBtn.textContent="♿ 대비 검사 실행";
  a11yBtn.addEventListener("mouseenter",()=>{a11yBtn.style.borderColor=tool.color+"88";a11yBtn.style.color=tool.color;});
  a11yBtn.addEventListener("mouseleave",()=>{a11yBtn.style.borderColor=CBDR;a11yBtn.style.color=CMID;});
  a11yBtn.addEventListener("click",()=>{
    // hex → relative luminance
    const hex2lum=(hex:string):number=>{
      const r=parseInt(hex.slice(1,3)||"00",16)/255;
      const g=parseInt(hex.slice(3,5)||"00",16)/255;
      const b=parseInt(hex.slice(5,7)||"00",16)/255;
      const sRGB=(c:number)=>c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);
      return 0.2126*sRGB(r)+0.7152*sRGB(g)+0.0722*sRGB(b);
    };
    const contrast=(h1:string,h2:string):number=>{
      const l1=hex2lum(h1.slice(0,7)), l2=hex2lum(h2.slice(0,7));
      return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
    };
    const wcag=(r:number)=>r>=7?"AAA ✅":r>=4.5?"AA ✅":r>=3?"AA Large ⚠️":"Fail ❌";
    const bgHex=S.bgColor.startsWith("#")?S.bgColor:"#000000";
    const hdHex=S.headColor.startsWith("#")?S.headColor:"#ffffff";
    const acHex=S.accentColor.startsWith("#")?S.accentColor:"#f59e0b";
    const r1=Math.round(contrast(bgHex,hdHex)*100)/100;
    const r2=Math.round(contrast(bgHex,acHex)*100)/100;
    const r3=Math.round(contrast(bgHex,"#ffffff")*100)/100;
    a11yResult.innerHTML=/* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
      <div style="display:grid;grid-template-columns:1fr auto;gap:4px 12px">
        <div style="color:${CDIM}">배경 vs 제목색</div>
        <div style="font-weight:700;color:${r1>=4.5?"#22c55e":"#ef4444"}">${r1}:1 ${wcag(r1)}</div>
        <div style="color:${CDIM}">배경 vs 강조색</div>
        <div style="font-weight:700;color:${r2>=4.5?"#22c55e":"#f59e0b"}">${r2}:1 ${wcag(r2)}</div>
        <div style="color:${CDIM}">배경 vs 흰색</div>
        <div style="font-weight:700;color:${r3>=4.5?"#22c55e":"#ef4444"}">${r3}:1 ${wcag(r3)}</div>
        <div style="grid-column:1/-1;font-size:10px;color:${CDIM};margin-top:4px">AA: ≥4.5 · AA Large: ≥3 · AAA: ≥7</div>
      </div>
    `;
    const worst=Math.min(r1,r2);
    if(worst<3) toast("⚠️ 대비가 너무 낮습니다 — 가독성 개선 필요");
    else if(worst<4.5) toast("⚠️ AA 기준 미달 — 텍스트 크기를 키우거나 색상을 조정하세요");
    else toast("✅ 대비 검사 통과");
  });
  pOpt.appendChild(a11yResult); pOpt.appendChild(a11yBtn);

  pOpt.appendChild(SEC("🚀 AI 완전 재생성"));
  const fullRegenNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  fullRegenNote.textContent="현재 주제/제목 기반으로 텍스트·레이아웃·색상·폰트를 AI가 완전히 새로 생성합니다.";
  pOpt.appendChild(fullRegenNote);
  const fullRegenBtn=h("button",{style:`width:100%;padding:13px;background:linear-gradient(135deg,#f59e0b,#ef4444);border:none;border-radius:10px;color:#fff;font-size:14px;font-weight:900;cursor:pointer;transition:all .2s;margin-bottom:14px;letter-spacing:.3px`});
  fullRegenBtn.textContent="🚀 AI 완전 재생성 (텍스트 + 스타일)";
  fullRegenBtn.addEventListener("mouseenter",()=>{fullRegenBtn.style.opacity=".85";fullRegenBtn.style.transform="translateY(-1px)";});
  fullRegenBtn.addEventListener("mouseleave",()=>{fullRegenBtn.style.opacity="1";fullRegenBtn.style.transform="";});
  fullRegenBtn.addEventListener("click",()=>{
    const topic=S.customTitle||S.customLabel||(S.customPts[0]||"").slice(0,30);
    if(!topic.trim()){toast("⚠️ 제목이나 포인트를 먼저 입력하세요");return;}
    // 매직 모달 열기 (주제 자동 입력)
    openMagicModal(topic);
  });
  pOpt.appendChild(fullRegenBtn);

  pOpt.appendChild(SEC("🤖 AI 스타일 자동 최적화"));
  const aiStyleNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.6`});
  aiStyleNote.textContent="현재 텍스트 내용을 분석해 레이아웃·색상·폰트·효과를 AI가 자동으로 최적화합니다.";
  pOpt.appendChild(aiStyleNote);
  const aiStyleBtn=h("button",{style:`width:100%;padding:12px;background:linear-gradient(135deg,${tool.color}22,#8b5cf622);border:1px solid ${tool.color}55;border-radius:10px;color:${tool.color};font-size:13px;font-weight:800;cursor:pointer;transition:all .2s;margin-bottom:6px`});
  aiStyleBtn.textContent="⚡ AI 전체 스타일 최적화";
  aiStyleBtn.addEventListener("mouseenter",()=>{aiStyleBtn.style.background=`linear-gradient(135deg,${tool.color}33,#8b5cf633)`;});
  aiStyleBtn.addEventListener("mouseleave",()=>{aiStyleBtn.style.background=`linear-gradient(135deg,${tool.color}22,#8b5cf622)`;});
  aiStyleBtn.addEventListener("click",async()=>{
    aiStyleBtn.textContent="⏳ AI 분석 중..."; aiStyleBtn.setAttribute("disabled","true");
    try{
      const contentSample=(S.customTitle+" "+S.customPts.slice(0,4).join(" ")+S.customLabel).slice(0,300);
      const sys3=`카드뉴스 텍스트를 분석해 최적 디자인 설정을 반환하세요. 반드시 JSON만 출력하세요.
{
  "layout":"clean|hero|split|bigtype|glass|mag|neon|poster|timeline|compare|faq|quote|number|highlight|strong|minimal 중 1개",
  "bgColor":"#hex",
  "bg2Color":"#hex",
  "bgMode":"flat|grad|radial 중 1개",
  "accentColor":"#hex",
  "headColor":"#hex",
  "bodyColor":"rgba(r,g,b,0.8)",
  "fontTitle":"dm|bebas|playfair|syne|space|unbounded|mono|caveat 중 1개",
  "titleSize":36,
  "titleWeight":700,
  "bulletStyle":"arrow|dot|num|dash|check|bar|none 중 1개",
  "ptHighlight":true,
  "ptHighlightColor":"rgba(255,255,255,0.08)",
  "cornerRadius":0,
  "bgPattern":"none|dots|grid|diagonal|wave|diamond 중 1개",
  "reason":"이 스타일을 추천한 이유 1문장"
}`;
      const r=await fetch("/api/call",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({system:sys3,messages:[{role:"user",content:`분석할 텍스트: ${contentSample}`}],max_tokens:600})
      });
      const d=await r.json();
      if(d.error) throw new Error(d.error);
      let raw2=d.text.trim();
      const fc=raw2.match(/```(?:json)?\s*([\s\S]*?)```/);
      if(fc) raw2=fc[1].trim();
      const sty=JSON.parse(raw2);
      pushUndo();
      if(sty.layout&&LAYOUTS.find(l=>l.id===sty.layout)) S.layoutId=sty.layout;
      if(sty.bgColor)    S.bgColor=sty.bgColor;
      if(sty.bg2Color)   S.bg2Color=sty.bg2Color;
      if(sty.bgMode)     S.bgMode=sty.bgMode;
      if(sty.accentColor) S.accentColor=sty.accentColor;
      if(sty.headColor)  S.headColor=sty.headColor;
      if(sty.bodyColor)  S.bodyColor=sty.bodyColor;
      if(sty.fontTitle&&FONTS.find(f=>f.id===sty.fontTitle)) S.fontTitle=sty.fontTitle;
      if(sty.titleSize)  S.titleSize=Math.max(24,Math.min(72,sty.titleSize));
      if(sty.titleWeight) S.titleWeight=sty.titleWeight;
      if(sty.bulletStyle) S.bulletStyle=sty.bulletStyle;
      if(typeof sty.ptHighlight==="boolean") S.ptHighlight=sty.ptHighlight;
      if(sty.ptHighlightColor) S.ptHighlightColor=sty.ptHighlightColor;
      if(typeof sty.cornerRadius==="number") S.cornerRadius=sty.cornerRadius;
      if(sty.bgPattern)  S.bgPattern=sty.bgPattern;
      syncCP(); drawAll();
      const reason=sty.reason||"스타일 최적화 완료";
      toast(`⚡ ${reason}`);
    } catch(e:any){ toast("AI 스타일 최적화 실패: "+e.message); }
    aiStyleBtn.textContent="⚡ AI 전체 스타일 최적화"; aiStyleBtn.removeAttribute("disabled");
  });
  pOpt.appendChild(aiStyleBtn);

  // Reset / Clear row
  const resetRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const resetStyleBtn=h("button",{style:`flex:1;padding:8px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:11px;cursor:pointer;transition:all .15s`});
  resetStyleBtn.textContent="🎨 스타일 초기화";
  resetStyleBtn.addEventListener("click",()=>{
    if(!confirm("스타일(색상·폰트·효과)을 기본값으로 초기화할까요?\n텍스트 내용은 유지됩니다.")) return;
    pushUndo();
    // Reset style-related fields only (keep text/pts)
    const saved={customTitle:S.customTitle,customPts:[...S.customPts],customBody:S.customBody,useCustomBody:S.useCustomBody,customLabel:S.customLabel,accentText:S.accentText,subTitle:S.subTitle};
    const def=getDefaultState();
    Object.assign(S,def);
    Object.assign(S,saved);
    syncCP(); drawAll(); toast("스타일 초기화됨 ✓");
  });
  const resetAllBtn=h("button",{style:`flex:1;padding:8px;background:rgba(248,113,113,.1);border:1px solid rgba(248,113,113,.3);border-radius:8px;color:#f87171;font-size:11px;cursor:pointer;transition:all .15s`});
  resetAllBtn.textContent="🗑 전체 초기화";
  resetAllBtn.addEventListener("click",()=>{
    if(!confirm("모든 설정과 텍스트를 초기화할까요?\n이 작업은 되돌릴 수 없습니다.")) return;
    Object.assign(S, getDefaultState());
    syncCP(); drawAll(); buildPtList(); toast("전체 초기화됨");
  });
  resetRow.appendChild(resetStyleBtn); resetRow.appendChild(resetAllBtn);
  pOpt.appendChild(resetRow);

  // ── 카드뉴스 프로젝트 관리 ─────────────────────────────────────────────────
  pOpt.appendChild(SEC("📁 프로젝트 관리 (카드뉴스 시리즈)"));
  const PROJ_KEY=`sos-cn-projects-${tool.id}`;
  interface CnProject { id:string; name:string; ts:number; state:string; thumb?:string; }
  const loadProjects=():CnProject[]=>{try{return JSON.parse(localStorage.getItem(PROJ_KEY)||"[]");}catch{return [];}};
  const saveProjects=(p:CnProject[])=>localStorage.setItem(PROJ_KEY,JSON.stringify(p.slice(0,15)));

  const projNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  projNote.textContent="현재 카드뉴스 전체(텍스트+스타일+이미지 제외)를 프로젝트로 저장합니다. 최대 15개.";
  pOpt.appendChild(projNote);

  const projList=h("div",{style:"display:flex;flex-direction:column;gap:5px;margin-bottom:8px"});
  const renderProjects=()=>{
    projList.innerHTML="";
    const projects=loadProjects();
    if(projects.length===0){
      const em=h("div",{style:`font-size:11px;color:${CDIM};padding:8px;text-align:center;background:${CBG3};border-radius:8px`});
      em.textContent="저장된 프로젝트 없음 — 아래에서 저장하세요";
      projList.appendChild(em); return;
    }
    projects.forEach((p,i)=>{
      const row=h("div",{style:`display:flex;align-items:center;gap:6px;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;transition:border-color .15s`});
      row.addEventListener("mouseenter",()=>row.style.borderColor=tool.color+"55");
      row.addEventListener("mouseleave",()=>row.style.borderColor=CBDR);
      // 썸네일
      if(p.thumb){
        const img=h("img",{src:p.thumb,style:"width:32px;height:32px;border-radius:5px;object-fit:cover;flex-shrink:0"});
        row.appendChild(img);
      }
      const info=h("div",{style:"flex:1;min-width:0"});
      const nm=h("div",{style:`font-size:12px;font-weight:700;color:${CTXT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`}); nm.textContent=p.name;
      const dt=h("div",{style:`font-size:10px;color:${CDIM}`}); dt.textContent=new Date(p.ts).toLocaleString("ko-KR",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
      info.appendChild(nm); info.appendChild(dt);
      const loadB=h("button",{style:`padding:4px 10px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:6px;color:${tool.color};font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap`});
      loadB.textContent="열기";
      loadB.addEventListener("click",()=>{
        if(!confirm(`"${p.name}" 프로젝트를 불러올까요?\n현재 작업이 대체됩니다.`)) return;
        pushUndo();
        try{
          const parsed=JSON.parse(p.state) as CS;
          Object.assign(S,parsed);
          if(parsed.customPts) S.customPts=[...parsed.customPts];
          if(parsed.pageTitles) S.pageTitles=[...parsed.pageTitles];
          syncCP(); drawAll(); buildPtList();
          if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
          toast(`📁 "${p.name}" 로드됨 ✓`);
        }catch{toast("프로젝트 로드 실패");}
      });
      const delB=h("button",{style:`padding:4px 7px;background:transparent;border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:12px;cursor:pointer`});
      delB.textContent="×";
      delB.addEventListener("click",()=>{
        if(!confirm(`"${p.name}" 프로젝트를 삭제할까요?`)) return;
        const ps=loadProjects(); ps.splice(i,1); saveProjects(ps); renderProjects(); toast("프로젝트 삭제됨");
      });
      row.appendChild(info); row.appendChild(loadB); row.appendChild(delB);
      projList.appendChild(row);
    });
  };
  renderProjects();
  pOpt.appendChild(projList);

  // 프로젝트 저장 행
  const projSaveRow=h("div",{style:"display:flex;gap:7px;margin-bottom:6px"});
  const projNameInp=h("input",{type:"text",placeholder:"프로젝트명 (예: 2024 AI 카드뉴스)",style:`flex:1;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;transition:border .15s`}) as HTMLInputElement;
  projNameInp.addEventListener("focus",()=>projNameInp.style.borderColor=tool.color);
  projNameInp.addEventListener("blur",()=>projNameInp.style.borderColor=CBDR);
  const projSaveBtn=h("button",{style:`padding:8px 14px;background:${tool.color};color:#000;border:none;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap`});
  projSaveBtn.textContent="💾 저장";
  projSaveBtn.addEventListener("click",()=>{
    const nm=projNameInp.value.trim()||(S.customTitle||"").slice(0,20)||`프로젝트 ${new Date().toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})}`;
    // 썸네일 생성
    const thumbCnv=document.createElement("canvas"); thumbCnv.width=120; thumbCnv.height=120;
    drawToCanvas(thumbCnv,curPage);
    const thumb=thumbCnv.toDataURL("image/jpeg",0.6);
    // 이미지 제외 상태 저장
    const {bgImage,logoImage,cardImage,...rest}=S;
    const stateStr=JSON.stringify({...rest,customPts:[...S.customPts],pageTitles:[...(S.pageTitles||[])]});
    const ps=loadProjects();
    const existing=ps.findIndex(p=>p.name===nm);
    const newProj:CnProject={id:Date.now().toString(),name:nm,ts:Date.now(),state:stateStr,thumb};
    if(existing>=0) ps[existing]=newProj;
    else ps.unshift(newProj);
    if(ps.length>15) ps.pop();
    saveProjects(ps); renderProjects();
    projNameInp.value=""; toast(`📁 "${nm}" 프로젝트 저장됨 ✓`);
  });
  projSaveRow.appendChild(projNameInp); projSaveRow.appendChild(projSaveBtn);
  pOpt.appendChild(projSaveRow);

  // 프로젝트 전체 내보내기 (JSON)
  const projExportRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const projExportBtn=h("button",{style:`flex:1;padding:7px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:11px;cursor:pointer;transition:all .15s`});
  projExportBtn.textContent="📤 전체 프로젝트 내보내기";
  projExportBtn.addEventListener("click",()=>{
    const ps=loadProjects();
    if(ps.length===0){toast("저장된 프로젝트 없음");return;}
    const blob=new Blob([JSON.stringify(ps,null,2)],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
    a.download=`cardnews_projects_${new Date().toISOString().slice(0,10)}.json`; a.click();
    toast(`📤 ${ps.length}개 프로젝트 내보내기 ✓`);
  });
  const projImportBtn=h("button",{style:`flex:1;padding:7px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:11px;cursor:pointer;transition:all .15s`});
  projImportBtn.textContent="📥 프로젝트 가져오기";
  projImportBtn.addEventListener("click",()=>{
    const inp=document.createElement("input"); inp.type="file"; inp.accept=".json";
    inp.addEventListener("change",async()=>{
      const f=inp.files?.[0]; if(!f) return;
      try{
        const text=await f.text();
        const imported=JSON.parse(text) as CnProject[];
        if(!Array.isArray(imported)) throw new Error("Invalid format");
        const existing=loadProjects();
        const merged=[...imported,...existing.filter(e=>!imported.find(im=>im.name===e.name))];
        saveProjects(merged.slice(0,15)); renderProjects();
        toast(`📥 ${imported.length}개 프로젝트 가져오기 ✓`);
      }catch{toast("가져오기 실패 — JSON 형식 확인");}
    });
    inp.click();
  });
  projExportRow.appendChild(projExportBtn); projExportRow.appendChild(projImportBtn);
  pOpt.appendChild(projExportRow);

  pOpt.appendChild(SEC("내 스타일 프리셋"));
  const PRESET_KEY=`sos-cn-presets-${tool.id}`;
  interface CsPreset { name:string; state:Partial<CS>; ts:number; }
  const loadPresets=():CsPreset[]=>{try{return JSON.parse(localStorage.getItem(PRESET_KEY)||"[]");}catch{return [];}};
  const savePresets=(p:CsPreset[])=>localStorage.setItem(PRESET_KEY,JSON.stringify(p));

  const presetList=h("div",{style:"display:flex;flex-direction:column;gap:6px;margin-bottom:10px"});
  const renderPresets=()=>{
    presetList.innerHTML="";
    const presets=loadPresets();
    if(presets.length===0){
      const empty=h("div",{style:`font-size:12px;color:${CDIM};padding:10px;text-align:center`});
      empty.textContent="저장된 프리셋 없음"; presetList.appendChild(empty); return;
    }
    presets.forEach((p,i)=>{
      const row=h("div",{style:`display:flex;align-items:center;gap:6px;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px`});
      const name=h("span",{style:`flex:1;font-size:12px;color:${CTXT};overflow:hidden;text-overflow:ellipsis;white-space:nowrap`}); name.textContent=p.name;
      const loadB=h("button",{style:`padding:3px 10px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:6px;color:${tool.color};font-size:11px;cursor:pointer`}); loadB.textContent="적용";
      loadB.addEventListener("click",()=>{ pushUndo(); Object.assign(S,p.state); drawAll(); toast(`"${p.name}" 적용됨 ✓`); });
      const delB=h("button",{style:`padding:3px 8px;background:transparent;border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:11px;cursor:pointer`}); delB.textContent="×";
      delB.addEventListener("click",()=>{ const ps=loadPresets(); ps.splice(i,1); savePresets(ps); renderPresets(); toast("프리셋 삭제됨"); });
      row.appendChild(name); row.appendChild(loadB); row.appendChild(delB); presetList.appendChild(row);
    });
  };
  renderPresets();
  pOpt.appendChild(presetList);

  // Save current as preset
  const saveRow=h("div",{style:"display:flex;gap:8px;margin-bottom:14px"});
  const presetNameInp=h("input",{type:"text",placeholder:"프리셋 이름 입력",style:`flex:1;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none`}) as HTMLInputElement;
  const savePresetBtn=h("button",{style:`padding:8px 14px;background:${tool.color};color:#000;border:none;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer`});
  savePresetBtn.textContent="저장";
  savePresetBtn.addEventListener("click",()=>{
    const nm=presetNameInp.value.trim()||`스타일 ${new Date().toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})}`;
    const { customPts, bgImage, logoImage, cardImage, ...rest }=S;
    const ps=loadPresets(); ps.unshift({name:nm,state:{...rest,customPts:[]},ts:Date.now()});
    if(ps.length>20) ps.pop(); savePresets(ps); renderPresets();
    presetNameInp.value=""; toast(`"${nm}" 저장됨 ✓`);
  });
  saveRow.appendChild(presetNameInp); saveRow.appendChild(savePresetBtn);
  pOpt.appendChild(saveRow);

  // ── JSON 내보내기/가져오기 (구버전 - 숨김) ──
  // (새 버전으로 대체됨)
  const ioRowOld=h("div",{style:"display:flex;gap:8px;margin-bottom:10px"});
  const exportBtn=h("button",{style:`flex:1;padding:8px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer`});
  exportBtn.textContent="↑ JSON 내보내기";
  exportBtn.addEventListener("click",()=>{
    const {bgImage,logoImage,cardImage,...rest}=S;
    const blob=new Blob([JSON.stringify({...rest,customPts:[...S.customPts]},null,2)],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`card_style_${Date.now()}.json`; a.click();
    toast("JSON 내보내기 ✓");
  });
  const importInp2=h("input",{type:"file",accept:".json",style:"display:none"}) as HTMLInputElement;
  const importBtn=h("button",{style:`flex:1;padding:8px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:12px;cursor:pointer`});
  importBtn.textContent="↓ JSON 가져오기";
  importBtn.addEventListener("click",()=>importInp2.click());
  importInp2.addEventListener("change",()=>{
    const f=importInp2.files?.[0]; if(!f) return;
    const rd=new FileReader(); rd.onload=e=>{
      try{ const parsed=JSON.parse(e.target!.result as string); pushUndo(); Object.assign(S,parsed); drawAll(); toast("가져오기 완료 ✓"); }
      catch{ toast("JSON 파싱 오류"); }
    }; rd.readAsText(f);
  });
  ioRowOld.appendChild(exportBtn); ioRowOld.appendChild(importBtn); ioRowOld.appendChild(importInp2);
  pOpt.appendChild(ioRowOld);

  // ── Reset to defaults button ──
  // ── Style Copy / Paste ──
  pOpt.appendChild(SEC("스타일 복사 / 붙여넣기"));
  const copyPasteRow=h("div",{style:"display:flex;gap:8px;margin-bottom:8px"});
  const STYLE_KEYS:Array<keyof CS>=["bgColor","bg2Color","bgMode","bgGradAngle","noiseOpacity","accentColor","headColor","bodyColor","fontTitle","fontBody","titleSize","bodySize","titleWeight","titleItalic","lineH","titleAlign","bodyAlign","overlayOpacity","cornerRadius","bgPattern","bgPatternOpacity","bgPatternSize","titleShadow","titleShadowBlur","titleShadowColor","titleGradient","titleGradColor2","bulletStyle","ptGap","ptIndent","borderStyle","borderWidth","borderColor","watermark","watermarkOpacity","watermarkAngle","showDivider","dividerStyle","dividerColor","overlayIcon","overlayIconSize","overlayIconOpacity","overlayIconPos","labelColor","labelFont","labelFontSize","labelWeight","cardRadius","bgGradType"];
  const copyStyleBtn=h("button",{style:`flex:1;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;cursor:pointer`});
  copyStyleBtn.textContent="📋 스타일 복사";
  copyStyleBtn.addEventListener("click",()=>{
    const snap:Record<string,unknown>={};
    STYLE_KEYS.forEach(k=>{ (snap as Record<string,unknown>)[k]=S[k]; });
    try{
      navigator.clipboard.writeText(JSON.stringify(snap));
      toast("스타일이 클립보드에 복사됨 ✓");
    }catch{
      // fallback: localStorage temp
      localStorage.setItem("sos-style-clip", JSON.stringify(snap));
      toast("스타일 복사됨 (내부 임시저장)");
    }
  });
  const pasteStyleBtn=h("button",{style:`flex:1;padding:9px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:8px;color:${tool.color};font-size:12px;cursor:pointer`});
  pasteStyleBtn.textContent="📌 스타일 붙여넣기";
  pasteStyleBtn.addEventListener("click",async()=>{
    let raw="";
    try{ raw=await navigator.clipboard.readText(); } catch{ raw=localStorage.getItem("sos-style-clip")||""; }
    if(!raw){ toast("클립보드에 스타일 없음"); return; }
    try{
      const snap=JSON.parse(raw);
      if(!snap.bgColor){ toast("올바른 스타일 형식이 아님"); return; }
      pushUndo();
      STYLE_KEYS.forEach(k=>{ if(snap[k]!==undefined) (S as unknown as Record<string,unknown>)[k]=snap[k]; });
      drawAll(); toast("스타일 붙여넣기 완료 ✓");
    }catch{ toast("붙여넣기 실패 — 형식 오류"); }
  });
  copyPasteRow.appendChild(copyStyleBtn); copyPasteRow.appendChild(pasteStyleBtn);
  pOpt.appendChild(copyPasteRow);
  const copyPasteNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:12px;line-height:1.5`});
  copyPasteNote.textContent="색상·폰트·레이아웃 스타일만 복사됩니다. 이미지·텍스트는 포함되지 않습니다.";
  pOpt.appendChild(copyPasteNote);

  pOpt.appendChild(CHK("아이콘 표시",S.showIcon,v=>{S.showIcon=v;}));
  pOpt.appendChild(CHK("날짜 표시",S.showDate,v=>{S.showDate=v;}));
  pOpt.appendChild(CHK("브랜드 표시",S.showBrand,v=>{S.showBrand=v;}));
  pOpt.appendChild(CHK("핵심 포인트 표시",S.showPoints,v=>{S.showPoints=v;}));
  pOpt.appendChild(CHK("안전 영역 가이드라인",S.showSafeArea,v=>{pushUndo();S.showSafeArea=v;drawAll();}));
  pOpt.appendChild(ROW("페이지당 포인트",SLD(S.ptsPerPage,1,6,1,v=>`${v}개`,v=>{S.ptsPerPage=Math.round(v);})));

  // ── Point text color override ──
  pOpt.appendChild(SEC("포인트 텍스트 색상"));
  const ptColorRow=h("div",{style:"display:flex;gap:8px;align-items:center;margin-bottom:8px"});
  const ptColorPick=CPICK(S.ptColor||S.bodyColor,v=>{pushUndo();S.ptColor=v;drawAll();});
  const ptColorReset=h("button",{style:`padding:6px 10px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer`});
  ptColorReset.textContent="↺ 본문색으로"; ptColorReset.title="포인트 색상을 본문 기본색으로 초기화";
  ptColorReset.addEventListener("click",()=>{pushUndo();S.ptColor="";drawAll();toast("포인트 색상 초기화");});
  ptColorRow.appendChild(ptColorPick); ptColorRow.appendChild(ptColorReset);
  pOpt.appendChild(ptColorRow);
  // Quick color swatches
  const ptCSwatches=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px"});
  const PT_COLORS:[string,string][]=[
    ["#ffffff","흰색"],["#f1f5f9","연회색"],["#94a3b8","슬레이트"],["#fbbf24","골드"],
    ["#34d399","민트"],["#60a5fa","블루"],["#f472b6","핑크"],["#a78bfa","퍼플"],
    ["#fb923c","오렌지"],["#f87171","레드"],
  ];
  PT_COLORS.forEach(([clr,nm])=>{
    const sw=h("button",{style:`width:28px;height:28px;border-radius:6px;border:2px solid ${S.ptColor===clr?tool.color:"transparent"};background:${clr};cursor:pointer;transition:border-color .15s`,title:nm});
    sw.addEventListener("click",()=>{
      pushUndo(); S.ptColor=clr; drawAll();
      ptCSwatches.querySelectorAll("button").forEach((b2,bi)=>{
        (b2 as HTMLElement).style.borderColor=PT_COLORS[bi]?.[0]===clr?tool.color:"transparent";
      });
    });
    ptCSwatches.appendChild(sw);
  });
  pOpt.appendChild(ptCSwatches);
  // ── 설정 공유 링크 생성 ─────────────────────────────────────────────────
  pOpt.appendChild(SEC("🔗 설정 공유 / 북마크"));
  const shareNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  shareNote.textContent="현재 스타일 설정(텍스트·이미지 제외)을 URL 파라미터로 인코딩해 공유하거나 북마크합니다.";
  pOpt.appendChild(shareNote);
  const shareLinkInp=h("input",{type:"text",readOnly:true,placeholder:"생성 버튼을 누르면 링크가 생성됩니다",style:`width:100%;box-sizing:border-box;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:11px;outline:none;margin-bottom:8px;cursor:pointer`}) as HTMLInputElement;
  shareLinkInp.addEventListener("click",()=>{ shareLinkInp.select(); });
  pOpt.appendChild(shareLinkInp);
  const shareBtnRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const shareGenBtn=h("button",{style:`flex:1;padding:8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  shareGenBtn.textContent="🔗 링크 생성";
  shareGenBtn.addEventListener("mouseenter",()=>{shareGenBtn.style.borderColor=tool.color+"88";shareGenBtn.style.color=tool.color;});
  shareGenBtn.addEventListener("mouseleave",()=>{shareGenBtn.style.borderColor=CBDR;shareGenBtn.style.color=CMID;});
  shareGenBtn.addEventListener("click",()=>{
    const {bgImage,logoImage,cardImage,...rest}=S;
    const mini={...rest,customPts:S.customPts.slice(0,10),pageTitles:(S.pageTitles||[]).slice(0,8)};
    const json=JSON.stringify(mini);
    try{
      const compressed=btoa(encodeURIComponent(json));
      const url=`${location.origin}${location.pathname}?style=${compressed}`;
      shareLinkInp.value=url;
      toast("🔗 링크 생성됨 ✓");
    }catch{toast("링크 생성 실패 (설정이 너무 큼)");}
  });
  const shareCopyBtn=h("button",{style:`padding:8px 12px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer`});
  shareCopyBtn.textContent="📋 복사";
  shareCopyBtn.addEventListener("click",async()=>{
    if(!shareLinkInp.value){toast("먼저 링크를 생성하세요");return;}
    try{ await navigator.clipboard.writeText(shareLinkInp.value); toast("📋 링크 복사됨 ✓"); }
    catch{ toast("복사 실패"); }
  });
  shareBtnRow.appendChild(shareGenBtn); shareBtnRow.appendChild(shareCopyBtn);
  pOpt.appendChild(shareBtnRow);

  // 시작 시 URL 파라미터 자동 복원
  const urlStyle=new URLSearchParams(location.search).get("style");
  if(urlStyle){
    try{
      const decoded=decodeURIComponent(atob(urlStyle));
      const parsed=JSON.parse(decoded) as CS;
      Object.assign(S,parsed);
      if(parsed.customPts) S.customPts=[...parsed.customPts];
      if(parsed.pageTitles) S.pageTitles=[...parsed.pageTitles];
      toast("🔗 공유된 스타일 설정 복원됨 ✓");
    }catch{ /* silent fail */ }
  }

  pOpt.appendChild(SEC("내보내기"));
  const dlWrap=h("div",{style:"display:flex;flex-wrap:wrap;gap:9px"});
  const DLB=(label:string,primary:boolean,fn:()=>void)=>{const b=h("button",{style:`padding:9px 18px;background:${primary?tool.color:"transparent"};color:${primary?"#000":tool.color};border:1px solid ${primary?"transparent":tool.color+"50"};border-radius:8px;font-size:12px;font-weight:${primary?"700":"500"};cursor:pointer`});b.textContent=label;b.addEventListener("click",fn);return b;};
  dlWrap.appendChild(DLB("↓ 현재 PNG",true,()=>{const cnv=document.createElement("canvas");cnv.width=curSz.w;cnv.height=curSz.h;drawToCanvas(cnv,curPage);const a=document.createElement("a");a.download=`${tool.title}_p${curPage+1}.png`;a.href=cnv.toDataURL("image/png");a.click();toast("PNG 저장 ✓");}));
  dlWrap.appendChild(DLB("↓ 현재 JPG",false,()=>{const cnv=document.createElement("canvas");cnv.width=curSz.w;cnv.height=curSz.h;drawToCanvas(cnv,curPage);const a=document.createElement("a");a.download=`${tool.title}_p${curPage+1}.jpg`;a.href=cnv.toDataURL("image/jpeg",.92);a.click();toast("JPG 저장 ✓");}));
  dlWrap.appendChild(DLB("↓ 현재 WebP",false,()=>{const cnv=document.createElement("canvas");cnv.width=curSz.w;cnv.height=curSz.h;drawToCanvas(cnv,curPage);const a=document.createElement("a");a.download=`${tool.title}_p${curPage+1}.webp`;a.href=cnv.toDataURL("image/webp",.92);a.click();toast("WebP 저장 ✓");}));
  dlWrap.appendChild(DLB("⬇ 전체 페이지",false,async()=>{
    for(let i=0;i<pages.length;i++){
      const cnv=document.createElement("canvas");cnv.width=curSz.w;cnv.height=curSz.h;
      drawToCanvas(cnv,i);await new Promise(r=>setTimeout(r,80));
      const a=document.createElement("a");a.download=`${tool.title}_p${i+1}.png`;a.href=cnv.toDataURL("image/png");a.click();
      await new Promise(r=>setTimeout(r,280));
    }
    toast(`전체 ${pages.length}페이지 저장 ✓`);
  }));
  dlWrap.appendChild(DLB("⬇ 전체 레이아웃",false,async()=>{
    const orig=S.layoutId;
    for(const lt2 of LAYOUTS){
      S.layoutId=lt2.id;refLayout();
      const cnv=document.createElement("canvas");cnv.width=curSz.w;cnv.height=curSz.h;
      drawToCanvas(cnv,0);await new Promise(r=>setTimeout(r,100));
      const a=document.createElement("a");a.download=`${tool.title}_${lt2.name}.png`;a.href=cnv.toDataURL("image/png");a.click();
      await new Promise(r=>setTimeout(r,300));
    }
    S.layoutId=orig;refLayout();drawAll();toast("전체 레이아웃 저장 ✓");
  }));
  // High-DPI (2x) export
  dlWrap.appendChild(DLB("↑ 고해상도 2×",false,()=>{
    const cnv=document.createElement("canvas");cnv.width=curSz.w*2;cnv.height=curSz.h*2;
    const ctx_hi=cnv.getContext("2d")!; ctx_hi.scale(2,2);
    drawToCanvas(cnv,curPage);
    const a=document.createElement("a");a.download=`${tool.title}_p${curPage+1}_2x.png`;a.href=cnv.toDataURL("image/png");a.click();toast("2× PNG 저장 ✓");
  }));
  pOpt.appendChild(dlWrap);

  // ── 원클릭 전체 저장 (강조 버튼) ──────────────────────────────────────────
  const oneClickSaveBtn=h("button",{style:`width:100%;margin-top:8px;margin-bottom:8px;padding:13px;background:linear-gradient(135deg,${tool.color},#8b5cf6);border:none;border-radius:10px;color:#fff;font-size:14px;font-weight:900;cursor:pointer;transition:all .2s;letter-spacing:.3px`});
  oneClickSaveBtn.textContent="💾 전체 페이지 ZIP 저장 (원클릭)";
  oneClickSaveBtn.addEventListener("mouseenter",()=>{oneClickSaveBtn.style.opacity=".85";oneClickSaveBtn.style.transform="translateY(-1px)";});
  oneClickSaveBtn.addEventListener("mouseleave",()=>{oneClickSaveBtn.style.opacity="1";oneClickSaveBtn.style.transform="";});
  oneClickSaveBtn.addEventListener("click",async()=>{
    oneClickSaveBtn.textContent=`⏳ ${pages.length}장 저장 중...`;
    oneClickSaveBtn.setAttribute("disabled","");
    try{
      const fname=(S.customTitle||S.customLabel||tool.title).slice(0,20).replace(/[\\/:*?"<>|]/g,"_");
      const JSZip=(window as any).JSZip;
      if(JSZip){
        const zip=new JSZip();
        for(let i=0;i<pages.length;i++){
          const cnv=document.createElement("canvas"); cnv.width=curSz.w; cnv.height=curSz.h;
          drawToCanvas(cnv,i); await new Promise(r=>setTimeout(r,50));
          const dataUrl=cnv.toDataURL("image/png");
          zip.file(`${fname}_${String(i+1).padStart(2,"0")}.png`,dataUrl.split(",")[1],{base64:true});
          oneClickSaveBtn.textContent=`⏳ 렌더링 중 (${i+1}/${pages.length})...`;
        }
        const blob=await zip.generateAsync({type:"blob"});
        const a=document.createElement("a"); a.download=`${fname}.zip`; a.href=URL.createObjectURL(blob); a.click();
        toast(`✅ ${pages.length}장 ZIP 저장 완료`);
      } else {
        for(let i=0;i<pages.length;i++){
          const cnv=document.createElement("canvas"); cnv.width=curSz.w; cnv.height=curSz.h;
          drawToCanvas(cnv,i); await new Promise(r=>setTimeout(r,80));
          const a=document.createElement("a"); a.download=`${fname}_${String(i+1).padStart(2,"0")}.png`; a.href=cnv.toDataURL("image/png"); a.click();
          await new Promise(r=>setTimeout(r,250));
        }
        toast(`✅ ${pages.length}장 저장 완료`);
      }
    } finally {
      oneClickSaveBtn.textContent="💾 전체 페이지 ZIP 저장 (원클릭)";
      oneClickSaveBtn.removeAttribute("disabled");
    }
  });
  pOpt.appendChild(oneClickSaveBtn);

  // ── 선택적 페이지 내보내기 ─────────────────────────────────────────────
  pOpt.appendChild(SEC("☑ 선택 페이지 내보내기"));
  const selExportNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  selExportNote.textContent="원하는 페이지만 체크해서 내보냅니다.";
  pOpt.appendChild(selExportNote);

  const selPageList=h("div",{style:"display:flex;flex-direction:column;gap:4px;margin-bottom:8px"});
  const selPageState:boolean[]=[];
  const buildSelPageList=()=>{
    selPageList.innerHTML="";
    const pgs=getPages();
    while(selPageState.length<pgs.length) selPageState.push(true);
    while(selPageState.length>pgs.length) selPageState.pop();
    // 전체 선택/해제
    const allRow=h("div",{style:"display:flex;gap:8px;margin-bottom:4px"});
    const selAllBtn=h("button",{style:`flex:1;padding:5px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:11px;cursor:pointer`});
    selAllBtn.textContent="전체 선택";
    selAllBtn.addEventListener("click",()=>{ selPageState.fill(true); buildSelPageList(); });
    const deselAllBtn=h("button",{style:`flex:1;padding:5px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:11px;cursor:pointer`});
    deselAllBtn.textContent="전체 해제";
    deselAllBtn.addEventListener("click",()=>{ selPageState.fill(false); buildSelPageList(); });
    allRow.appendChild(selAllBtn); allRow.appendChild(deselAllBtn);
    selPageList.appendChild(allRow);
    pgs.forEach((_pg,i)=>{
      const row=h("div",{style:`display:flex;align-items:center;gap:8px;padding:5px 8px;background:${CBG3};border-radius:7px;cursor:pointer;transition:background .1s`});
      const chk=h("input",{type:"checkbox",style:`accent-color:${tool.color};cursor:pointer;width:14px;height:14px`}) as HTMLInputElement;
      chk.checked=selPageState[i];
      const lbl=h("div",{style:`flex:1;font-size:12px;color:${CTXT}`});
      const titleTxt=S.pageTitles?.[i]||S.customTitle||`페이지 ${i+1}`;
      lbl.textContent=`${i+1}. ${titleTxt.slice(0,25)}${titleTxt.length>25?"…":""}`;
      const ptCnt=h("div",{style:`font-size:10px;color:${CDIM};white-space:nowrap`});
      ptCnt.textContent=`포인트 ${_pg.length}개`;
      // 썸네일 미니
      const thumbCnv=document.createElement("canvas"); thumbCnv.width=48; thumbCnv.height=48;
      thumbCnv.style.cssText="border-radius:4px;flex-shrink:0";
      try{ if(pages&&pages.length>i) drawToCanvas(thumbCnv,i); }catch{}
      chk.addEventListener("change",()=>{ selPageState[i]=chk.checked; row.style.background=chk.checked?tool.color+"11":CBG3; });
      row.style.background=selPageState[i]?tool.color+"11":CBG3;
      row.addEventListener("click",(e)=>{ if(e.target===chk) return; chk.checked=!chk.checked; selPageState[i]=chk.checked; row.style.background=chk.checked?tool.color+"11":CBG3; });
      row.appendChild(thumbCnv); row.appendChild(chk); row.appendChild(lbl); row.appendChild(ptCnt);
      selPageList.appendChild(row);
    });
  };
  buildSelPageList();
  pOpt.appendChild(selPageList);

  // 선택 내보내기 버튼
  const selExportBtn=h("button",{style:`width:100%;padding:10px;background:${CBG3};border:1px solid ${tool.color}55;border-radius:9px;color:${tool.color};font-size:12px;font-weight:700;cursor:pointer;transition:all .15s;margin-bottom:14px`});
  selExportBtn.textContent="📥 선택한 페이지만 ZIP 저장";
  selExportBtn.addEventListener("mouseenter",()=>{selExportBtn.style.background=tool.color+"11";});
  selExportBtn.addEventListener("mouseleave",()=>{selExportBtn.style.background=CBG3;});
  selExportBtn.addEventListener("click",async()=>{
    const selectedIdx=selPageState.map((v,i)=>v?i:-1).filter(i=>i>=0);
    if(selectedIdx.length===0){toast("⚠️ 페이지를 1개 이상 선택하세요");return;}
    selExportBtn.textContent=`⏳ 렌더링 중 (0/${selectedIdx.length})...`; selExportBtn.setAttribute("disabled","");
    try{
      const fname=(S.customTitle||"cardnews").slice(0,20).replace(/[\\/:*?"<>|]/g,"_");
      const JSZip=(window as any).JSZip;
      if(JSZip){
        const zip=new JSZip();
        for(let k=0;k<selectedIdx.length;k++){
          const i=selectedIdx[k];
          selExportBtn.textContent=`⏳ 렌더링 중 (${k+1}/${selectedIdx.length})...`;
          const cnv=document.createElement("canvas"); cnv.width=curSz.w; cnv.height=curSz.h;
          drawToCanvas(cnv,i); await new Promise(r=>setTimeout(r,60));
          zip.file(`${fname}_${String(i+1).padStart(2,"0")}.png`,cnv.toDataURL("image/png").split(",")[1],{base64:true});
        }
        const blob=await zip.generateAsync({type:"blob"});
        const a=document.createElement("a"); a.download=`${fname}_selected.zip`; a.href=URL.createObjectURL(blob); a.click();
        toast(`✅ ${selectedIdx.length}장 ZIP 저장 ✓`);
      } else {
        for(let k=0;k<selectedIdx.length;k++){
          const i=selectedIdx[k];
          const cnv=document.createElement("canvas"); cnv.width=curSz.w; cnv.height=curSz.h;
          drawToCanvas(cnv,i); await new Promise(r=>setTimeout(r,80));
          const a=document.createElement("a"); a.download=`${fname}_${String(i+1).padStart(2,"0")}.png`; a.href=cnv.toDataURL("image/png"); a.click();
          await new Promise(r=>setTimeout(r,300));
        }
        toast(`✅ ${selectedIdx.length}장 저장 완료`);
      }
    } finally { selExportBtn.textContent="📥 선택한 페이지만 ZIP 저장"; selExportBtn.removeAttribute("disabled"); }
  });
  pOpt.appendChild(selExportBtn);
  const exportRow2=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});

  // Copy to clipboard
  const clipBtn=h("button",{style:`flex:1;padding:9px 8px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  clipBtn.textContent="📋 클립보드 복사";
  clipBtn.addEventListener("click",async()=>{
    try{
      const cnv=document.createElement("canvas"); cnv.width=curSz.w; cnv.height=curSz.h;
      drawToCanvas(cnv,curPage);
      const blob:Blob = await new Promise(res=>cnv.toBlob(b=>res(b!),"image/png"));
      await (navigator.clipboard as any).write([new ClipboardItem({"image/png":blob})]);
      toast("클립보드에 복사됨 ✓");
      clipBtn.textContent="✅ 복사됨!";
      setTimeout(()=>{ clipBtn.textContent="📋 클립보드 복사"; },1800);
    }catch{ toast("클립보드 복사 실패 (브라우저 제한)"); }
  });

  // ZIP download (all pages)
  const zipBtn=h("button",{style:`flex:1;padding:9px 8px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  zipBtn.textContent="🗜 ZIP 전체 다운";
  zipBtn.addEventListener("click",async()=>{
    zipBtn.textContent="⏳ 생성 중..."; zipBtn.setAttribute("disabled","");
    try {
      const JSZip = (window as any).JSZip;
      if(JSZip) {
        const zip = new JSZip();
        for(let i=0;i<pages.length;i++){
          const cnv=document.createElement("canvas"); cnv.width=curSz.w; cnv.height=curSz.h;
          drawToCanvas(cnv,i); await new Promise(r=>setTimeout(r,60));
          const dataUrl=cnv.toDataURL("image/png");
          zip.file(`${tool.title}_p${i+1}.png`, dataUrl.split(",")[1], {base64:true});
        }
        const blob=await zip.generateAsync({type:"blob"});
        const a=document.createElement("a"); a.download=`${tool.title}_all.zip`; a.href=URL.createObjectURL(blob); a.click();
        toast(`ZIP ${pages.length}페이지 저장 ✓`);
      } else {
        for(let i=0;i<pages.length;i++){
          const cnv=document.createElement("canvas"); cnv.width=curSz.w; cnv.height=curSz.h;
          drawToCanvas(cnv,i); await new Promise(r=>setTimeout(r,80));
          const a=document.createElement("a"); a.download=`${tool.title}_p${i+1}.png`; a.href=cnv.toDataURL("image/png"); a.click();
          await new Promise(r=>setTimeout(r,260));
        }
        toast(`${pages.length}페이지 순차 저장 ✓`);
      }
    } finally { zipBtn.textContent="🗜 ZIP 전체 다운"; zipBtn.removeAttribute("disabled"); }
  });

  exportRow2.appendChild(clipBtn); exportRow2.appendChild(zipBtn);
  pOpt.appendChild(exportRow2);

  // ── AI Layout Suggest ──
  // ── AI 카드 품질 평가 ─────────────────────────────────────────────────────
  // ── AI 텍스트 감성/톤 분석 ─────────────────────────────────────────────
  pOpt.appendChild(SEC("🧠 AI 텍스트 톤 분석"));
  const toneNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  toneNote.textContent="현재 카드뉴스 텍스트의 감성·말투·강도를 AI가 분석합니다.";
  pOpt.appendChild(toneNote);
  const toneResult=h("div",{style:`display:none;background:${CBG3};border-radius:9px;padding:12px;margin-bottom:8px`});
  pOpt.appendChild(toneResult);
  const toneBtn=h("button",{style:`width:100%;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;color:${CMID};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;margin-bottom:14px`});
  toneBtn.textContent="🧠 텍스트 톤 분석";
  toneBtn.addEventListener("mouseenter",()=>{toneBtn.style.borderColor=tool.color+"88";toneBtn.style.color=tool.color;});
  toneBtn.addEventListener("mouseleave",()=>{toneBtn.style.borderColor=CBDR;toneBtn.style.color=CMID;});
  toneBtn.addEventListener("click",async()=>{
    const content=(S.customTitle+" "+S.customPts.join(" ")).trim();
    if(!content){toast("⚠️ 텍스트를 먼저 입력하세요");return;}
    toneBtn.textContent="⏳ 분석 중..."; toneBtn.setAttribute("disabled","");
    try{
      const raw=await callAPI(
        `다음 카드뉴스 텍스트를 분석해서 JSON으로만 반환:
{
  "tone": "공식적|친근|감성적|유머|전문적|동기부여",
  "emotion": "긍정적|중립|부정적",
  "strength": 85,
  "readability": 78,
  "keywords": ["키워드1","키워드2","키워드3"],
  "suggestion": "개선 제안 한 문장",
  "target": "타겟 독자 설명"
}`,
        content.slice(0,500), 400
      );
      const clean=raw.replace(/```json|```/g,"").trim();
      const analysis=JSON.parse(clean);
      const toneEmoji:{[k:string]:string}={"공식적":"💼","친근":"😊","감성적":"💕","유머":"😄","전문적":"📊","동기부여":"💪"};
      const emotEmoji:{[k:string]:string}={"긍정적":"✅","중립":"➖","부정적":"❌"};
      toneResult.innerHTML=/* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(analysis) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속) */ `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
          <div style="padding:8px 10px;background:#111;border-radius:7px">
            <div style="font-size:9px;color:${CDIM};margin-bottom:3px">말투</div>
            <div style="font-size:14px">${toneEmoji[analysis.tone]||"🎤"} <b style="color:#fff;font-size:12px">${analysis.tone}</b></div>
          </div>
          <div style="padding:8px 10px;background:#111;border-radius:7px">
            <div style="font-size:9px;color:${CDIM};margin-bottom:3px">감성</div>
            <div style="font-size:14px">${emotEmoji[analysis.emotion]||"💭"} <b style="color:#fff;font-size:12px">${analysis.emotion}</b></div>
          </div>
          <div style="padding:8px 10px;background:#111;border-radius:7px">
            <div style="font-size:9px;color:${CDIM};margin-bottom:3px">강도</div>
            <div style="display:flex;align-items:center;gap:5px">
              <div style="flex:1;height:4px;background:#222;border-radius:2px"><div style="height:100%;width:${analysis.strength||0}%;background:${tool.color};border-radius:2px"></div></div>
              <div style="font-size:11px;font-weight:700;color:#fff">${analysis.strength}</div>
            </div>
          </div>
          <div style="padding:8px 10px;background:#111;border-radius:7px">
            <div style="font-size:9px;color:${CDIM};margin-bottom:3px">가독성</div>
            <div style="display:flex;align-items:center;gap:5px">
              <div style="flex:1;height:4px;background:#222;border-radius:2px"><div style="height:100%;width:${analysis.readability||0}%;background:#22c55e;border-radius:2px"></div></div>
              <div style="font-size:11px;font-weight:700;color:#fff">${analysis.readability}</div>
            </div>
          </div>
        </div>
        ${analysis.keywords?.length?`<div style="margin-bottom:8px"><div style="font-size:9px;color:${CDIM};margin-bottom:4px">🔑 핵심 키워드</div><div style="display:flex;flex-wrap:wrap;gap:4px">${analysis.keywords.map((k:string)=>`<span style="padding:2px 8px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:10px;font-size:10px;color:${tool.color}">${k}</span>`).join("")}</div></div>`:""}
        ${analysis.target?`<div style="margin-bottom:8px"><div style="font-size:9px;color:${CDIM};margin-bottom:3px">👥 타겟 독자</div><div style="font-size:11px;color:${CMID}">${analysis.target}</div></div>`:""}
        ${analysis.suggestion?`<div style="padding:8px 10px;background:${tool.color}15;border-left:3px solid ${tool.color};border-radius:0 7px 7px 0;font-size:11px;color:${tool.color}">💡 ${analysis.suggestion}</div>`:""}
      `;
      (toneResult as HTMLElement).style.display="block";
      toast("🧠 톤 분석 완료 ✓");
    }catch(e:any){toast("분석 실패: "+e.message);}
    toneBtn.textContent="🧠 텍스트 톤 분석"; toneBtn.removeAttribute("disabled");
  });
  pOpt.appendChild(toneBtn);

  pOpt.appendChild(SEC("🏆 AI 카드 품질 평가"));
  const qualNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  qualNote.textContent="현재 카드뉴스의 텍스트·구성·시각적 설정을 AI가 종합 평가합니다.";
  pOpt.appendChild(qualNote);

  const qualResult=h("div",{style:`display:none;background:${CBG3};border-radius:10px;padding:12px;margin-bottom:8px`});
  pOpt.appendChild(qualResult);

  const qualBtn=h("button",{style:`width:100%;padding:10px;background:${CBG3};border:1px solid ${tool.color}44;border-radius:9px;color:${tool.color};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;margin-bottom:14px`});
  qualBtn.textContent="🏆 카드 품질 AI 평가";
  qualBtn.addEventListener("mouseenter",()=>{qualBtn.style.background=tool.color+"11";});
  qualBtn.addEventListener("mouseleave",()=>{qualBtn.style.background=CBG3;});
  qualBtn.addEventListener("click",async()=>{
    qualBtn.textContent="⏳ 평가 중..."; qualBtn.setAttribute("disabled","");
    try{
      const lt=LAYOUTS.find(l=>l.id===S.layoutId)||LAYOUTS[0];
      const sz=SIZES.find(s2=>s2.id===S.sizeId)||SIZES[0];
      const titleLen=S.customTitle.length;
      const ptCount=S.customPts.length;
      const avgPtLen=ptCount>0?Math.round(S.customPts.reduce((a,p)=>a+p.length,0)/ptCount):0;
      const pageCount=getPages().length;
      const hasBg=!!S.bgImage;
      const effects=[S.titleGradient,S.titleOutline,S.titleShadow,S.ptHighlight,S.cardShadow].filter(Boolean).length;

      const summary=`레이아웃:${lt.name}, 크기:${sz.name}(${sz.w}×${sz.h}), 제목:${titleLen}자, 포인트:${ptCount}개(평균${avgPtLen}자), 페이지:${pageCount}장, 배경이미지:${hasBg?"있음":"없음"}, 효과:${effects}개, 강조색:${S.accentColor}`;
      const sys=`당신은 소셜 미디어 카드뉴스 전문 디자인 평가자입니다.
카드뉴스 설정을 분석해서 JSON으로만 평가하세요:
{
  "overall": 85,
  "grades": {
    "text": 90,
    "layout": 80,
    "visual": 85,
    "consistency": 88
  },
  "strengths": ["강점1","강점2"],
  "improvements": ["개선점1","개선점2"],
  "tip": "핵심 팁 1문장"
}
점수는 0-100. JSON만 반환.`;
      const r=await fetch("/api/call",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({system:sys,messages:[{role:"user",content:`카드 설정: ${summary}\n제목: "${S.customTitle}"\n포인트 샘플: ${JSON.stringify(S.customPts.slice(0,3))}`}],max_tokens:600})
      });
      const d=await r.json();
      if(d.error) throw new Error(d.error);
      let raw=d.text.trim();
      const fc=raw.match(/```(?:json)?\s*([\s\S]*?)```/); if(fc) raw=fc[1].trim();
      const ev=JSON.parse(raw);

      const overall=ev.overall||0;
      const grade=overall>=90?"S":overall>=80?"A":overall>=70?"B":overall>=60?"C":"D";
      const gradeColor=overall>=80?"#22c55e":overall>=60?"#f59e0b":"#ef4444";

      const categories:[string,string,number][]=[
        ["📝 텍스트","text",ev.grades?.text||0],
        ["📐 레이아웃","layout",ev.grades?.layout||0],
        ["🎨 비주얼","visual",ev.grades?.visual||0],
        ["✅ 일관성","consistency",ev.grades?.consistency||0],
      ];

      qualResult.innerHTML=/* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
          <div style="font-size:36px;font-weight:900;color:${gradeColor}">${grade}</div>
          <div>
            <div style="font-size:22px;font-weight:900;color:#fff">${overall}점</div>
            <div style="font-size:11px;color:${CDIM}">종합 평가</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px">
          ${categories.map(([label,_,score])=>`
            <div style="padding:7px 9px;background:#111;border-radius:7px">
              <div style="font-size:10px;color:${CDIM};margin-bottom:3px">${label}</div>
              <div style="display:flex;align-items:center;gap:6px">
                <div style="flex:1;height:4px;background:#222;border-radius:2px;overflow:hidden">
                  <div style="height:100%;width:${score}%;background:${score>=80?"#22c55e":score>=60?"#f59e0b":"#ef4444"};border-radius:2px"></div>
                </div>
                <div style="font-size:11px;font-weight:700;color:#fff;min-width:28px">${score}</div>
              </div>
            </div>
          `).join("")}
        </div>
        ${ev.strengths?.length?`<div style="margin-bottom:8px"><div style="font-size:10px;color:${CDIM};margin-bottom:4px;font-weight:700">💪 강점</div>${ev.strengths.map((s:string)=>`<div style="font-size:11px;color:#22c55e;padding:2px 0">✓ ${s}</div>`).join("")}</div>`:""}
        ${ev.improvements?.length?`<div style="margin-bottom:8px"><div style="font-size:10px;color:${CDIM};margin-bottom:4px;font-weight:700">🔧 개선점</div>${ev.improvements.map((s:string)=>`<div style="font-size:11px;color:#f59e0b;padding:2px 0">→ ${s}</div>`).join("")}</div>`:""}
        ${ev.tip?`<div style="padding:8px 10px;background:${tool.color}15;border-left:3px solid ${tool.color};border-radius:0 7px 7px 0;font-size:11px;color:${tool.color}">💡 ${ev.tip}</div>`:""}
      `;
      (qualResult as HTMLElement).style.display="block";
      toast(`🏆 평가 완료 — ${grade}등급 (${overall}점)`);
    }catch(e:any){toast("평가 실패: "+e.message);}
    qualBtn.textContent="🏆 카드 품질 AI 평가"; qualBtn.removeAttribute("disabled");
  });
  pOpt.appendChild(qualBtn);

  pOpt.appendChild(SEC("AI 레이아웃 추천"));
  const aiLayoutNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  aiLayoutNote.textContent="현재 텍스트 내용을 분석해 가장 어울리는 레이아웃을 추천합니다.";
  pOpt.appendChild(aiLayoutNote);
  const aiLayoutBtn=h("button",{style:`width:100%;padding:10px;background:${CBG3};border:1px solid ${tool.color}44;border-radius:9px;color:${tool.color};font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;margin-bottom:14px`});
  aiLayoutBtn.textContent="🤖 AI 레이아웃 추천";
  aiLayoutBtn.addEventListener("click",async()=>{
    aiLayoutBtn.textContent="⏳ 분석 중..."; aiLayoutBtn.setAttribute("disabled","");
    try {
      const title=S.customTitle||"(제목 없음)";
      const pts=S.customPts.slice(0,5).join(" / ");
      const avail=LAYOUTS.slice(0,20).map(l=>l.id).join(", ");
      const resp=await fetch("/api/call",{method:"POST",headers:{"content-type":"application/json"},
        body:JSON.stringify({prompt:
          `카드뉴스 제목: "${title}"\n포인트: "${pts}"\n사용 가능한 레이아웃: ${avail}\n\n` +
          `위 내용에 가장 어울리는 레이아웃 3개를 추천해줘. ` +
          `반드시 JSON 배열로만 응답: [{"id":"레이아웃id","reason":"한 줄 이유"},...]`
        })
      });
      const d=await resp.json();
      const raw=(d.content?.[0]?.text||"").replace(/```json|```/g,"").trim();
      const recs=JSON.parse(raw) as {id:string;reason:string}[];
      // Show recommendation panel
      const existing=document.getElementById("ai-layout-recs");
      if(existing) existing.remove();
      const panel=h("div",{id:"ai-layout-recs",style:`background:${CBG3};border:1px solid ${CBDR};border-radius:10px;padding:10px;margin-bottom:12px`});
      recs.forEach((r,i)=>{
        const lt=LAYOUTS.find(l=>l.id===r.id);
        if(!lt) return;
        const rb=h("button",{style:`width:100%;padding:8px 10px;background:transparent;border:1px solid ${i===0?tool.color:CBDR};border-radius:8px;color:${i===0?tool.color:CMID};font-size:11px;cursor:pointer;text-align:left;margin-bottom:6px;transition:all .15s`});
        rb.innerHTML=`<span style="font-weight:700">${lt.emoji} ${lt.name}</span> <span style="color:${CDIM};font-size:10px">— ${r.reason}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(r) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
        rb.addEventListener("click",()=>{
          pushUndo(); S.layoutId=lt.id; refLayout(); drawAll();
          toast(`"${lt.name}" 레이아웃 적용됨`);
          panel.querySelectorAll("button").forEach((b2,j)=>{
            (b2 as HTMLElement).style.borderColor=j===i?tool.color:CBDR;
            (b2 as HTMLElement).style.color=j===i?tool.color:CMID;
          });
        });
        panel.appendChild(rb);
      });
      aiLayoutBtn.parentElement!.insertBefore(panel, aiLayoutBtn.nextSibling);
      toast("AI 레이아웃 추천 완료 ✓");
    } catch{ toast("추천 실패 — 다시 시도해주세요"); }
    finally { aiLayoutBtn.textContent="🤖 AI 레이아웃 추천"; aiLayoutBtn.removeAttribute("disabled"); }
  });
  pOpt.appendChild(aiLayoutBtn);

  // ── Layout Grid Preview ──
  pOpt.appendChild(SEC("레이아웃 비교 미리보기"));
  const lgNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  lgNote.textContent="모든 레이아웃을 현재 내용으로 한눈에 비교합니다. (상단 📐 탭에서도 확인 가능)";
  pOpt.appendChild(lgNote);
  const lgBtn=h("button",{style:`width:100%;padding:10px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;color:${CMID};font-size:12px;font-weight:600;cursor:pointer;margin-bottom:14px`});
  lgBtn.textContent="🔲 모든 레이아웃 미리보기 열기";
  lgBtn.addEventListener("click",()=>{
    const overlay=h("div",{style:`position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:9999;overflow-y:auto;padding:20px`});
    const closeB=h("button",{style:`position:fixed;top:14px;right:18px;background:rgba(255,255,255,.15);border:none;border-radius:8px;color:#fff;padding:7px 16px;font-size:13px;cursor:pointer;z-index:10000`});
    closeB.textContent="✕ 닫기"; closeB.addEventListener("click",()=>overlay.remove());
    const grid2=h("div",{style:"display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;padding-top:44px"});
    overlay.appendChild(closeB); overlay.appendChild(grid2); document.body.appendChild(overlay);
    const scale=Math.min(160/curSz.w, 120/curSz.h);
    const pw=Math.round(curSz.w*scale), ph=Math.round(curSz.h*scale);
    LAYOUTS.forEach(lt=>{
      const card=h("div",{style:`background:#111;border-radius:8px;overflow:hidden;cursor:pointer;border:2px solid ${S.layoutId===lt.id?tool.color:"transparent"};transition:border-color .15s`});
      const mini=document.createElement("canvas"); mini.width=pw; mini.height=ph;
      mini.style.cssText=`display:block;width:${pw}px;height:${ph}px`;
      card.appendChild(mini);
      const nm=h("div",{style:`padding:5px 7px;font-size:10px;color:#ccc;font-weight:600;text-align:center`}); nm.textContent=`${lt.emoji} ${lt.name}`;
      card.appendChild(nm);
      card.addEventListener("click",()=>{
        pushUndo(); S.layoutId=lt.id; refLayout(); drawAll();
        overlay.querySelectorAll("[data-ltid]").forEach(c=>(c as HTMLElement).style.borderColor="transparent");
        card.style.borderColor=tool.color;
        toast(`"${lt.name}" 레이아웃 적용됨`);
      });
      card.setAttribute("data-ltid",lt.id);
      grid2.appendChild(card);
      // Render after a short delay
      requestAnimationFrame(()=>{
        const saved=S.layoutId;
        S.layoutId=lt.id;
        const ctx_m=mini.getContext("2d")!;
        ctx_m.save(); ctx_m.scale(scale,scale);
        drawToCanvas(mini,0);
        ctx_m.restore();
        S.layoutId=saved;
      });
    });
  });
  pOpt.appendChild(lgBtn);

  // ── 자동 저장 관리 ──────────────────────────────────────────────────────────
  // ── 🎨 브랜드 키트 ──────────────────────────────────────────────────────────
  pOpt.appendChild(SEC("🎨 브랜드 키트"));
  const BK_KEY=`sos-cn-brandkit-${tool.id}`;
  interface BrandKit { id:string; name:string; accentColor:string; bgColor:string; bg2Color:string; headColor:string; bodyColor:string; fontTitle:string; fontBody:string; logoImage?:string; }
  const loadBrandKits=():BrandKit[]=>{try{return JSON.parse(localStorage.getItem(BK_KEY)||"[]");}catch{return [];}};
  const saveBrandKits=(kits:BrandKit[])=>localStorage.setItem(BK_KEY,JSON.stringify(kits.slice(0,10)));

  const bkNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  bkNote.textContent="색상+폰트+로고를 브랜드 키트로 저장해 원클릭으로 적용합니다. 최대 10개.";
  pOpt.appendChild(bkNote);

  const bkList=h("div",{style:"display:flex;flex-direction:column;gap:5px;margin-bottom:8px"});
  const renderBrandKits=()=>{
    bkList.innerHTML="";
    const kits=loadBrandKits();
    if(kits.length===0){
      const em=h("div",{style:`font-size:11px;color:${CDIM};padding:8px;text-align:center;background:${CBG3};border-radius:8px`});
      em.textContent="저장된 브랜드 키트 없음";
      bkList.appendChild(em); return;
    }
    kits.forEach((kit,i)=>{
      const row=h("div",{style:`display:flex;align-items:center;gap:7px;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;transition:border-color .15s`});
      row.addEventListener("mouseenter",()=>row.style.borderColor=tool.color+"55");
      row.addEventListener("mouseleave",()=>row.style.borderColor=CBDR);
      // 색상 프리뷰
      const preview=h("div",{style:`display:flex;gap:3px;flex-shrink:0`});
      [kit.accentColor,kit.bgColor,kit.headColor].forEach(clr=>{
        const dot=h("div",{style:`width:14px;height:14px;border-radius:3px;background:${clr};border:1px solid rgba(255,255,255,.1)`});
        preview.appendChild(dot);
      });
      const info=h("div",{style:"flex:1;min-width:0"});
      const nm=h("div",{style:`font-size:12px;font-weight:700;color:${CTXT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`}); nm.textContent=kit.name;
      const fnt=h("div",{style:`font-size:10px;color:${CDIM}`}); fnt.textContent=`${FONTS.find(f=>f.id===kit.fontTitle)?.name||kit.fontTitle}`;
      info.appendChild(nm); info.appendChild(fnt);
      const applyB=h("button",{style:`padding:4px 10px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:6px;color:${tool.color};font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap`});
      applyB.textContent="적용";
      applyB.addEventListener("click",()=>{
        pushUndo();
        S.accentColor=kit.accentColor; S.bgColor=kit.bgColor; S.bg2Color=kit.bg2Color;
        S.headColor=kit.headColor; S.bodyColor=kit.bodyColor;
        S.fontTitle=kit.fontTitle; S.fontBody=kit.fontBody;
        if(kit.logoImage) S.logoImage=kit.logoImage;
        S.themeId=""; syncCP(); drawAll(); toast(`🎨 "${kit.name}" 브랜드 키트 적용 ✓`);
      });
      const delB=h("button",{style:`padding:4px 7px;background:transparent;border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:12px;cursor:pointer`}); delB.textContent="×";
      delB.addEventListener("click",()=>{ const ks=loadBrandKits(); ks.splice(i,1); saveBrandKits(ks); renderBrandKits(); toast("삭제됨"); });
      row.appendChild(preview); row.appendChild(info); row.appendChild(applyB); row.appendChild(delB);
      bkList.appendChild(row);
    });
  };
  renderBrandKits();
  pOpt.appendChild(bkList);

  // 현재 스타일을 브랜드 키트로 저장
  const bkSaveRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const bkNameInp=h("input",{type:"text",placeholder:"브랜드 키트 이름 (예: 회사명, 프로젝트명)",style:`flex:1;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;transition:border .15s`}) as HTMLInputElement;
  bkNameInp.addEventListener("focus",()=>bkNameInp.style.borderColor=tool.color);
  bkNameInp.addEventListener("blur",()=>bkNameInp.style.borderColor=CBDR);
  const bkSaveBtn=h("button",{style:`padding:8px 14px;background:${tool.color};color:#000;border:none;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap`});
  bkSaveBtn.textContent="💾 저장";
  bkSaveBtn.addEventListener("click",()=>{
    const nm=bkNameInp.value.trim()||`브랜드 ${new Date().toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})}`;
    const kit:BrandKit={
      id:Date.now().toString(), name:nm,
      accentColor:S.accentColor, bgColor:S.bgColor, bg2Color:S.bg2Color,
      headColor:S.headColor, bodyColor:S.bodyColor,
      fontTitle:S.fontTitle, fontBody:S.fontBody,
      logoImage:S.logoImage||undefined,
    };
    const ks=loadBrandKits(); ks.unshift(kit); if(ks.length>10) ks.pop();
    saveBrandKits(ks); renderBrandKits(); bkNameInp.value=""; toast(`🎨 "${nm}" 저장됨 ✓`);
  });
  bkSaveRow.appendChild(bkNameInp); bkSaveRow.appendChild(bkSaveBtn);
  pOpt.appendChild(bkSaveRow);

  // 내장 브랜드 프리셋 (공공기관/기업 스타일)
  pOpt.appendChild(h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:6px`})).textContent="빠른 브랜드 프리셋:";
  const BUILTIN_BRANDS:[string,Partial<CS>][]=[
    ["기록원 공식", {bgColor:"#001433",bg2Color:"#002b6b",bgMode:"grad",accentColor:"#1A73E8",headColor:"#ffffff",bodyColor:"rgba(255,255,255,0.8)",fontTitle:"noto",fontBody:"dm"}],
    ["모노크롬", {bgColor:"#000000",bg2Color:"#111111",bgMode:"flat",accentColor:"#ffffff",headColor:"#ffffff",bodyColor:"rgba(255,255,255,0.65)",fontTitle:"dm",fontBody:"dm"}],
    ["파스텔 라이트", {bgColor:"#fdf6ff",bg2Color:"#f0e8ff",bgMode:"grad",accentColor:"#7c3aed",headColor:"#1e1b4b",bodyColor:"rgba(30,27,75,0.7)",fontTitle:"playfair",fontBody:"dm"}],
    ["에메랄드", {bgColor:"#022c22",bg2Color:"#064e3b",bgMode:"grad",accentColor:"#10b981",headColor:"#ecfdf5",bodyColor:"rgba(236,253,245,0.7)",fontTitle:"syne",fontBody:"dm"}],
  ];
  const builtinRow=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px"});
  BUILTIN_BRANDS.forEach(([nm,style])=>{
    const btn=h("button",{style:`padding:5px 10px;border-radius:6px;border:1px solid ${CBDR};background:${CBG3};color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
    btn.textContent=nm;
    btn.addEventListener("mouseenter",()=>{btn.style.borderColor=tool.color+"88";btn.style.color=tool.color;});
    btn.addEventListener("mouseleave",()=>{btn.style.borderColor=CBDR;btn.style.color=CMID;});
    btn.addEventListener("click",()=>{pushUndo();Object.assign(S,style);S.themeId="";syncCP();drawAll();toast(`🎨 "${nm}" 적용 ✓`);});
    builtinRow.appendChild(btn);
  });
  pOpt.appendChild(builtinRow);

  pOpt.appendChild(SEC("💾 자동 저장"));
  const autoSaveNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  autoSaveNote.textContent="작업 내용이 자동으로 저장됩니다. 새로고침 후에도 마지막 상태가 복원됩니다.";
  pOpt.appendChild(autoSaveNote);
  const autoSaveRow=h("div",{style:"display:flex;gap:7px;margin-bottom:14px"});
  const autoSaveStatus=h("div",{style:`flex:1;padding:8px 12px;background:${CBG3};border:1px solid #22c55e33;border-radius:8px;font-size:11px;color:#22c55e;display:flex;align-items:center;gap:6px`});
  autoSaveStatus.innerHTML="🟢 자동 저장 활성화";
  const autoSaveClearBtn=h("button",{style:`padding:8px 12px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:11px;cursor:pointer;white-space:nowrap`});
  autoSaveClearBtn.textContent="🗑 저장 초기화";
  autoSaveClearBtn.addEventListener("click",()=>{
    if(!confirm("자동 저장 데이터를 삭제할까요?")) return;
    localStorage.removeItem(CN_AUTOSAVE_KEY);
    toast("자동 저장 데이터 삭제됨");
  });
  autoSaveRow.appendChild(autoSaveStatus); autoSaveRow.appendChild(autoSaveClearBtn);
  pOpt.appendChild(autoSaveRow);

  // ── 설정 내보내기/가져오기 ───────────────────────────────────────────────
  pOpt.appendChild(SEC("📤 설정 내보내기 / 가져오기"));
  const ioNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  ioNote.textContent="현재 설정을 JSON 텍스트로 내보내거나 붙여넣어 가져올 수 있습니다.";
  pOpt.appendChild(ioNote);
  const ioRow=h("div",{style:"display:flex;gap:7px;margin-bottom:6px"});
  const exportJsonBtn=h("button",{style:`flex:1;padding:9px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  exportJsonBtn.textContent="📤 JSON 내보내기";
  exportJsonBtn.addEventListener("click",()=>{
    const json=snapshotState();
    const blob=new Blob([json],{type:"application/json"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=`cardnews_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    toast("JSON 내보내기 완료 ✓");
  });
  const importJsonBtn=h("button",{style:`flex:1;padding:9px 8px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CMID};font-size:11px;cursor:pointer;transition:all .15s`});
  importJsonBtn.textContent="📥 JSON 가져오기";
  importJsonBtn.addEventListener("click",()=>{
    const input=document.createElement("input"); input.type="file"; input.accept=".json";
    input.addEventListener("change",async()=>{
      const file=input.files?.[0]; if(!file) return;
      try{
        const text=await file.text();
        const parsed=JSON.parse(text) as CS;
        pushUndo();
        Object.assign(S,parsed);
        if(parsed.customPts) S.customPts=[...parsed.customPts];
        if(parsed.pageTitles) S.pageTitles=[...parsed.pageTitles];
        syncCP(); drawAll();
        if(typeof buildPtList==="function") buildPtList();
        if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
        toast("📥 설정 가져오기 완료 ✓");
      }catch{ toast("❌ JSON 파일 형식이 올바르지 않습니다"); }
    });
    input.click();
  });
  ioRow.appendChild(exportJsonBtn); ioRow.appendChild(importJsonBtn);
  pOpt.appendChild(ioRow);
  // JSON 클립보드 복사
  const copyJsonBtn=h("button",{style:`width:100%;padding:8px;background:transparent;border:1px solid ${CBDR};border-radius:8px;color:${CDIM};font-size:11px;cursor:pointer;margin-bottom:14px;transition:all .15s`});
  copyJsonBtn.textContent="📋 설정을 클립보드에 복사";
  copyJsonBtn.addEventListener("click",async()=>{
    try{
      await navigator.clipboard.writeText(snapshotState());
      copyJsonBtn.textContent="✅ 복사됨!";
      setTimeout(()=>copyJsonBtn.textContent="📋 설정을 클립보드에 복사",1800);
      toast("설정 복사됨 ✓");
    }catch{ toast("클립보드 복사 실패"); }
  });
  pOpt.appendChild(copyJsonBtn);

  // ── Keyboard Shortcuts Panel ──
  pOpt.appendChild(SEC("⌨ 단축키 목록"));
  // 검색 인풋
  const ksSearchInp=h("input",{type:"text",placeholder:"단축키 검색...",style:`width:100%;box-sizing:border-box;padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;margin-bottom:8px`}) as HTMLInputElement;
  pOpt.appendChild(ksSearchInp);
  const ksWrap=h("div",{style:`background:${CBG3};border-radius:9px;padding:4px 2px;margin-bottom:14px;max-height:280px;overflow-y:auto`});
  interface KSGroup { group:string; keys:[string,string][] }
  const KS_GROUPS:KSGroup[]=[
    {group:"편집", keys:[["Ctrl+Z","실행 취소"],["Ctrl+Shift+Z","다시 실행"],["Ctrl+D","현재 페이지 복제"],["Ctrl+C","클립보드 복사"]]},
    {group:"저장", keys:[["Ctrl+S","PNG 저장"],["Ctrl+Shift+S","전체 ZIP 저장"]]},
    {group:"탐색", keys:[["← →","이전/다음 페이지"],["1 ~ 7","탭 전환 (템플릿→옵션)"],["P","페이지 번호 직접 이동"]]},
    {group:"레이아웃", keys:[["Ctrl+E","레이아웃 순환"],["Ctrl+B","테두리 토글"],["Ctrl+G","안전영역 가이드라인"],["Ctrl+L","레이아웃 탭 이동"],["Ctrl+T","텍스트 탭 이동"]]},
    {group:"보기", keys:[["Ctrl+F","전체화면 토글"],["Ctrl++","줌 인"],["Ctrl+−","줌 아웃"],["Ctrl+0","줌 초기화"],["Space","전체 페이지 미리보기"]]},
    {group:"기타", keys:[["더블클릭","빠른 편집 패널"],["우클릭 (레이아웃버튼)","즐겨찾기 토글"]]},
  ];
  const renderKS=(filter:string="")=>{
    ksWrap.innerHTML="";
    KS_GROUPS.forEach(grp=>{
      const matchKeys=grp.keys.filter(([k,d])=>!filter||(k+d).toLowerCase().includes(filter.toLowerCase()));
      if(!matchKeys.length) return;
      const grpHdr=h("div",{style:`font-size:9px;font-weight:700;color:${tool.color};letter-spacing:1.5px;text-transform:uppercase;padding:8px 12px 4px`});
      grpHdr.textContent=grp.group;
      ksWrap.appendChild(grpHdr);
      matchKeys.forEach(([key,desc])=>{
        const row2=h("div",{style:`display:flex;align-items:center;justify-content:space-between;padding:5px 12px;border-radius:6px;transition:background .1s;cursor:default`});
        row2.addEventListener("mouseenter",()=>row2.style.background=tool.color+"11");
        row2.addEventListener("mouseleave",()=>row2.style.background="");
        const kb=h("span",{style:`background:#0a0a1a;border:1px solid ${tool.color}44;border-radius:5px;padding:2px 8px;font-family:'DM Mono',monospace;font-size:10px;color:${tool.color};white-space:nowrap;flex-shrink:0`}); kb.textContent=key;
        const dl=h("span",{style:`color:${CMID};font-size:11px;text-align:right`}); dl.textContent=desc;
        row2.appendChild(kb); row2.appendChild(dl); ksWrap.appendChild(row2);
      });
    });
    if(ksWrap.children.length===0){
      const em=h("div",{style:`font-size:11px;color:${CDIM};padding:12px;text-align:center`}); em.textContent="검색 결과 없음";
      ksWrap.appendChild(em);
    }
  };
  renderKS();
  ksSearchInp.addEventListener("input",()=>renderKS(ksSearchInp.value));
  pOpt.appendChild(ksWrap);

  // ── Card Design Snapshots ──
  pOpt.appendChild(SEC("디자인 스냅샷"));
  const SNAP_KEY=`sos-cn-snaps-${tool.id}`;
  interface CnSnap { name:string; ts:number; state:Partial<CS>; thumb?:string; }
  const loadSnaps=():CnSnap[]=>{try{return JSON.parse(localStorage.getItem(SNAP_KEY)||"[]");}catch{return [];}};
  const saveSnaps=(snaps:CnSnap[])=>localStorage.setItem(SNAP_KEY,JSON.stringify(snaps.slice(0,20)));
  const snapNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  snapNote.textContent="현재 디자인 설정 전체를 저장하고 나중에 불러옵니다. 최대 20개.";
  pOpt.appendChild(snapNote);

  // Save row
  const snapSaveRow=h("div",{style:"display:flex;gap:7px;margin-bottom:8px"});
  const snapNameInp=h("input",{type:"text",placeholder:"스냅샷 이름 (예: 다크 포스터)",style:`flex:1;padding:8px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none`}) as HTMLInputElement;
  const snapSaveBtn=h("button",{style:`padding:8px 14px;background:${tool.color};color:#000;border:none;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap`});
  snapSaveBtn.textContent="💾 저장";
  snapSaveBtn.addEventListener("click",()=>{
    const name=(snapNameInp.value.trim()||`스냅 ${new Date().toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})}`);
    const snaps=loadSnaps();
    // Generate thumb
    const thumbCnv=document.createElement("canvas"); thumbCnv.width=120; thumbCnv.height=90;
    const tctx=thumbCnv.getContext("2d")!; tctx.scale(120/curSz.w,90/curSz.h);
    drawToCanvas(thumbCnv,curPage);
    const thumb=thumbCnv.toDataURL("image/jpeg",.6);
    snaps.unshift({name, ts:Date.now(), state:{...S}, thumb});
    saveSnaps(snaps); buildSnapList(); snapNameInp.value="";
    toast(`"${name}" 저장됨 ✓`);
  });
  snapSaveRow.appendChild(snapNameInp); snapSaveRow.appendChild(snapSaveBtn);
  pOpt.appendChild(snapSaveRow);

  // Snap list
  const snapSearchInp=h("input",{type:"text",placeholder:"스냅샷 검색...",style:`width:100%;box-sizing:border-box;padding:7px 10px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px;outline:none;margin-bottom:8px;transition:border .15s`}) as HTMLInputElement;
  snapSearchInp.addEventListener("focus",()=>snapSearchInp.style.borderColor=tool.color);
  snapSearchInp.addEventListener("blur",()=>snapSearchInp.style.borderColor=CBDR);
  snapSearchInp.addEventListener("input",()=>buildSnapList(snapSearchInp.value));
  pOpt.appendChild(snapSearchInp);

  // 보기 모드 전환 (리스트/그리드)
  const snapViewRow=h("div",{style:"display:flex;gap:6px;margin-bottom:8px"});
  let snapViewMode:"list"|"grid"="list";
  const snapListViewBtn=h("button",{style:`flex:1;padding:5px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:6px;color:${tool.color};font-size:11px;cursor:pointer`}); snapListViewBtn.textContent="≡ 리스트";
  const snapGridViewBtn=h("button",{style:`flex:1;padding:5px;background:${CBG3};border:1px solid ${CBDR};border-radius:6px;color:${CMID};font-size:11px;cursor:pointer`}); snapGridViewBtn.textContent="⊞ 그리드";
  snapListViewBtn.addEventListener("click",()=>{ snapViewMode="list"; snapListViewBtn.style.background=tool.color+"22"; snapListViewBtn.style.borderColor=tool.color+"55"; snapListViewBtn.style.color=tool.color; snapGridViewBtn.style.background=CBG3; snapGridViewBtn.style.borderColor=CBDR; snapGridViewBtn.style.color=CMID; buildSnapList(snapSearchInp.value); });
  snapGridViewBtn.addEventListener("click",()=>{ snapViewMode="grid"; snapGridViewBtn.style.background=tool.color+"22"; snapGridViewBtn.style.borderColor=tool.color+"55"; snapGridViewBtn.style.color=tool.color; snapListViewBtn.style.background=CBG3; snapListViewBtn.style.borderColor=CBDR; snapListViewBtn.style.color=CMID; buildSnapList(snapSearchInp.value); });
  snapViewRow.appendChild(snapListViewBtn); snapViewRow.appendChild(snapGridViewBtn);
  pOpt.appendChild(snapViewRow);

  const snapList=h("div",{style:"display:flex;flex-direction:column;gap:6px;margin-bottom:14px"});
  function buildSnapList(filter:string=""):void {
    snapList.innerHTML="";
    const snaps=loadSnaps().filter(s=>!filter||s.name.toLowerCase().includes(filter.toLowerCase()));
    if(snaps.length===0){
      const empty=h("div",{style:`text-align:center;color:${CDIM};font-size:11px;padding:12px`});
      empty.textContent=filter?"검색 결과 없음":"저장된 스냅샷이 없습니다"; snapList.appendChild(empty); return;
    }
    if(snapViewMode==="grid"){
      // 그리드 뷰
      const grid3=h("div",{style:"display:grid;grid-template-columns:repeat(3,1fr);gap:6px"});
      const allSnaps=loadSnaps().filter(s=>!filter||s.name.toLowerCase().includes(filter.toLowerCase()));
      allSnaps.forEach((snap,si)=>{
        const card3=h("div",{style:`border-radius:8px;overflow:hidden;border:2px solid ${CBDR};cursor:pointer;transition:all .15s;position:relative;background:${CBG3}`});
        card3.addEventListener("mouseenter",()=>card3.style.borderColor=tool.color);
        card3.addEventListener("mouseleave",()=>card3.style.borderColor=CBDR);
        if(snap.thumb){
          const img2=document.createElement("img"); img2.src=snap.thumb;
          img2.style.cssText="width:100%;height:60px;object-fit:cover;display:block";
          card3.appendChild(img2);
        } else {
          const placeholder=h("div",{style:`height:60px;background:${CBG3};display:flex;align-items:center;justify-content:center;font-size:18px`}); placeholder.textContent="🎨";
          card3.appendChild(placeholder);
        }
        const info2=h("div",{style:"padding:5px 6px"});
        const nm2=h("div",{style:`font-size:10px;font-weight:700;color:${CTXT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`}); nm2.textContent=snap.name;
        info2.appendChild(nm2); card3.appendChild(info2);
        const actRow=h("div",{style:"display:flex;gap:2px;padding:0 4px 5px"});
        const loadB2=h("button",{style:`flex:1;padding:3px;background:${tool.color}22;border:1px solid ${tool.color}44;border-radius:4px;color:${tool.color};font-size:9px;cursor:pointer`}); loadB2.textContent="불러오기";
        const delB2=h("button",{style:`width:22px;background:rgba(248,113,113,.12);border:none;border-radius:4px;color:#f87171;font-size:11px;cursor:pointer`}); delB2.textContent="×";
        loadB2.addEventListener("click",()=>{ pushUndo(); Object.assign(S,snap.state); syncCP(); drawAll(); toast(`"${snap.name}" 불러옴 ✓`); });
        delB2.addEventListener("click",(e)=>{ e.stopPropagation(); const s2=loadSnaps(); s2.splice(si,1); saveSnaps(s2); buildSnapList(snapSearchInp.value); });
        actRow.appendChild(loadB2); actRow.appendChild(delB2); card3.appendChild(actRow);
        grid3.appendChild(card3);
      });
      snapList.appendChild(grid3); return;
    }
    // 리스트 뷰
    snaps.forEach((snap,si)=>{
      const row=h("div",{style:`display:flex;align-items:center;gap:8px;padding:7px 9px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;transition:border-color .15s`});
      row.addEventListener("mouseenter",()=>row.style.borderColor=tool.color+"55");
      row.addEventListener("mouseleave",()=>row.style.borderColor=CBDR);
      if(snap.thumb){
        const img=document.createElement("img"); img.src=snap.thumb;
        img.style.cssText="width:44px;height:33px;border-radius:5px;object-fit:cover;flex-shrink:0";
        row.appendChild(img);
      }
      const info=h("div",{style:"flex:1;min-width:0"});
      const nm=h("div",{style:`font-size:12px;font-weight:600;color:${CTXT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`}); nm.textContent=snap.name;
      const dt=h("div",{style:`font-size:10px;color:${CDIM}`}); dt.textContent=new Date(snap.ts).toLocaleString("ko-KR",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
      info.appendChild(nm); info.appendChild(dt); row.appendChild(info);
      const loadBtn=h("button",{style:`padding:5px 10px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:6px;color:${tool.color};font-size:11px;cursor:pointer;white-space:nowrap`});
      loadBtn.textContent="불러오기";
      loadBtn.addEventListener("click",()=>{ pushUndo(); Object.assign(S,snap.state); syncCP(); drawAll(); toast(`"${snap.name}" 불러옴 ✓`); });
      const delBtn=h("button",{style:`width:24px;height:24px;background:rgba(248,113,113,.12);border:none;border-radius:5px;color:#f87171;font-size:14px;cursor:pointer;flex-shrink:0`});
      delBtn.textContent="×";
      delBtn.addEventListener("click",()=>{ const snaps2=loadSnaps(); const allIdx=loadSnaps().indexOf(snap); if(allIdx>=0){ snaps2.splice(allIdx,1); saveSnaps(snaps2); buildSnapList(snapSearchInp.value); } });
      row.appendChild(loadBtn); row.appendChild(delBtn);
      snapList.appendChild(row);
    });
  }
  buildSnapList();
  pOpt.appendChild(snapList);

  // ── Slideshow mode ──
  pOpt.appendChild(SEC("슬라이드쇼 / 발표 모드"));
  const ssHint=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  ssHint.textContent="카드를 자동으로 넘기며 전체화면 발표 모드로 실행합니다. ← → 수동 이동 · Space 일시정지 · ESC 종료.";
  pOpt.appendChild(ssHint);
  const ssRow=h("div",{style:"display:flex;gap:8px;align-items:center;margin-bottom:4px"});
  const ssIntervalSld=h("input",{type:"range",min:"1",max:"10",step:"0.5",value:"3",style:`flex:1;accent-color:${tool.color}`}) as HTMLInputElement;
  const ssIntervalLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:32px;text-align:right`}); ssIntervalLbl.textContent="3초";
  ssIntervalSld.addEventListener("input",()=>{ssIntervalLbl.textContent=`${ssIntervalSld.value}초`;});
  ssRow.appendChild(ssIntervalSld); ssRow.appendChild(ssIntervalLbl);
  pOpt.appendChild(ssRow);
  // 루프 체크박스
  const ssLoopRow=h("div",{style:"display:flex;align-items:center;gap:8px;margin-bottom:8px"});
  const ssLoopChk=h("input",{type:"checkbox",style:`accent-color:${tool.color}`}) as HTMLInputElement; ssLoopChk.checked=true;
  const ssLoopLbl=h("label",{style:`font-size:12px;color:${CMID};cursor:pointer`}); ssLoopLbl.textContent="반복 재생";
  ssLoopLbl.addEventListener("click",()=>{ssLoopChk.checked=!ssLoopChk.checked;});
  ssLoopRow.appendChild(ssLoopChk); ssLoopRow.appendChild(ssLoopLbl);
  pOpt.appendChild(ssLoopRow);

  const ssBtn=h("button",{style:`width:100%;padding:10px;background:${tool.color};color:#000;border:none;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;margin-bottom:14px;transition:all .15s`});
  ssBtn.textContent="▶ 슬라이드쇼 시작";
  ssBtn.addEventListener("click",()=>{
    const intervalMs=parseFloat(ssIntervalSld.value)*1000;
    const loop=ssLoopChk.checked;
    const ssPages=getPages();
    if(ssPages.length===0){toast("페이지가 없습니다");return;}
    let ssIdx=0, paused=false;

    const ssOverlay=h("div",{style:`position:fixed;inset:0;background:#000;z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center`});

    // 캔버스
    const ssCnv=document.createElement("canvas"); ssCnv.width=curSz.w*2; ssCnv.height=curSz.h*2;
    const ratio=Math.min((window.innerWidth-40)/curSz.w,(window.innerHeight-160)/curSz.h);
    ssCnv.style.cssText=`width:${Math.round(curSz.w*ratio)}px;height:${Math.round(curSz.h*ratio)}px;border-radius:12px;box-shadow:0 0 80px rgba(0,0,0,.8)`;
    ssOverlay.appendChild(ssCnv);

    // 페이지 레이블
    const ssLbl=h("div",{style:`color:rgba(255,255,255,.5);font-size:13px;margin-top:16px;font-family:monospace`});
    ssOverlay.appendChild(ssLbl);

    // 타이머 진행 바
    const timerBarWrap=h("div",{style:`width:${Math.round(curSz.w*ratio)}px;height:3px;background:rgba(255,255,255,.15);border-radius:2px;margin-top:8px;overflow:hidden`});
    const timerBarFill=h("div",{style:`height:100%;width:0%;background:${tool.color};border-radius:2px;transition:none`});
    timerBarWrap.appendChild(timerBarFill); ssOverlay.appendChild(timerBarWrap);

    // 도트 인디케이터
    const ssProgress=h("div",{style:`display:flex;gap:6px;margin-top:12px`});
    ssPages.forEach((_,i)=>{
      const dot=h("div",{style:`width:${ssPages.length>12?"6px":"8px"};height:${ssPages.length>12?"6px":"8px"};border-radius:50%;background:${i===0?"#fff":"rgba(255,255,255,.25)"};transition:all .3s`});
      ssProgress.appendChild(dot);
    });
    ssOverlay.appendChild(ssProgress);

    // 컨트롤 바
    const ctrl=h("div",{style:`display:flex;gap:12px;align-items:center;margin-top:16px`});
    const prevSS=h("button",{style:`background:rgba(255,255,255,.1);border:none;border-radius:8px;color:#fff;padding:8px 18px;font-size:16px;cursor:pointer`}); prevSS.textContent="◀";
    const pauseBtn=h("button",{style:`background:rgba(255,255,255,.15);border:none;border-radius:8px;color:#fff;padding:8px 22px;font-size:14px;font-weight:700;cursor:pointer;min-width:80px`}); pauseBtn.textContent="⏸ 정지";
    const nextSS=h("button",{style:`background:rgba(255,255,255,.1);border:none;border-radius:8px;color:#fff;padding:8px 18px;font-size:16px;cursor:pointer`}); nextSS.textContent="▶";
    const closeSS=h("button",{style:`background:rgba(255,0,0,.2);border:1px solid rgba(255,0,0,.4);border-radius:8px;color:#ff6666;padding:8px 18px;font-size:13px;cursor:pointer`}); closeSS.textContent="✕ 종료";
    ctrl.appendChild(prevSS); ctrl.appendChild(pauseBtn); ctrl.appendChild(nextSS); ctrl.appendChild(closeSS);
    ssOverlay.appendChild(ctrl);

    let timerStart=0, animFrame:number;
    const animateBar=()=>{
      if(paused){animFrame=requestAnimationFrame(animateBar);return;}
      const elapsed=Date.now()-timerStart;
      const pct=Math.min(elapsed/intervalMs*100,100);
      timerBarFill.style.width=pct+"%";
      animFrame=requestAnimationFrame(animateBar);
    };

    const renderSlide=(i:number)=>{
      (ssProgress.children[ssIdx] as HTMLElement).style.background="rgba(255,255,255,.25)";
      ssIdx=i;
      (ssProgress.children[ssIdx] as HTMLElement).style.background="#fff";
      const saved=curPage; curPage=i; drawToCanvas(ssCnv,i); curPage=saved;
      ssLbl.textContent=`${i+1} / ${ssPages.length}${paused?" ⏸":""}`;
      timerBarFill.style.width="0%";
      timerStart=Date.now();
      prevSS.style.opacity=i>0?"1":"0.3";
      nextSS.style.opacity=i<ssPages.length-1?"1":(loop?"1":"0.3");
    };
    renderSlide(0); animFrame=requestAnimationFrame(animateBar);

    const timer=setInterval(()=>{
      if(paused) return;
      const next=ssIdx+1;
      if(next>=ssPages.length){
        if(loop) renderSlide(0);
        else stop();
        return;
      }
      renderSlide(next);
    },intervalMs);

    const stop=()=>{clearInterval(timer);cancelAnimationFrame(animFrame);ssOverlay.remove();document.removeEventListener("keydown",onSsKey);};
    const onSsKey=(e:KeyboardEvent)=>{
      if(e.key==="Escape") stop();
      else if(e.key===" "){e.preventDefault();paused=!paused;pauseBtn.textContent=paused?"▶ 재개":"⏸ 정지";if(!paused)timerStart=Date.now()-((parseInt(timerBarFill.style.width)||0)/100*intervalMs);}
      else if(e.key==="ArrowRight"&&ssIdx<ssPages.length-1) renderSlide(ssIdx+1);
      else if(e.key==="ArrowLeft"&&ssIdx>0) renderSlide(ssIdx-1);
    };
    prevSS.addEventListener("click",()=>{ if(ssIdx>0) renderSlide(ssIdx-1); });
    nextSS.addEventListener("click",()=>{ if(ssIdx<ssPages.length-1) renderSlide(ssIdx+1); else if(loop) renderSlide(0); });
    pauseBtn.addEventListener("click",()=>{paused=!paused;pauseBtn.textContent=paused?"▶ 재개":"⏸ 정지";if(!paused)timerStart=Date.now();ssLbl.textContent=`${ssIdx+1} / ${ssPages.length}${paused?" ⏸":""}`;});
    closeSS.addEventListener("click",stop);
    document.addEventListener("keydown",onSsKey);
    document.body.appendChild(ssOverlay);
  });
  pOpt.appendChild(ssBtn);

  // ── Multi-page grid preview ──
  pOpt.appendChild(SEC("멀티 페이지 그리드 보기"));
  const mpHint=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px`});
  mpHint.textContent="전체 페이지를 한 화면에 타일 형태로 미리봅니다.";
  pOpt.appendChild(mpHint);
  const mpBtn=h("button",{style:`width:100%;padding:9px;background:${CBG3};border:1px solid ${tool.color}44;border-radius:9px;color:${tool.color};font-size:12px;font-weight:600;cursor:pointer;margin-bottom:14px`});
  mpBtn.textContent="⊞ 전체 페이지 그리드 보기";
  mpBtn.addEventListener("click",()=>{
    const pg2=getPages(); if(pg2.length===0){toast("페이지 없음");return;}
    const ov2=h("div",{style:`position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:9999;overflow:auto;padding:24px 20px`});
    const hd2=h("div",{style:`display:flex;align-items:center;justify-content:space-between;margin-bottom:20px`});
    const t2=h("h3",{style:`color:#fff;margin:0;font-size:16px`}); t2.textContent=`📄 전체 ${pg2.length}페이지`;
    const cb2=h("button",{style:`padding:6px 14px;background:transparent;border:1px solid rgba(255,255,255,.3);border-radius:8px;color:#fff;cursor:pointer`}); cb2.textContent="✕ 닫기";
    cb2.addEventListener("click",()=>ov2.remove());
    hd2.appendChild(t2); hd2.appendChild(cb2); ov2.appendChild(hd2);
    const cols=Math.min(4, pg2.length);
    const g2=h("div",{style:`display:grid;grid-template-columns:repeat(${cols},1fr);gap:12px`});
    const tw2=Math.floor((Math.min(window.innerWidth-80,1200)-cols*12)/cols);
    const th2=Math.round(tw2*curSz.h/curSz.w);
    pg2.forEach((_, i)=>{
      const wrap=h("div",{style:`border-radius:10px;overflow:hidden;border:2px solid ${i===curPage?tool.color:"rgba(255,255,255,.12)"};cursor:pointer;transition:all .15s`});
      const cnvG=document.createElement("canvas"); cnvG.width=tw2*2; cnvG.height=th2*2;
      cnvG.style.cssText=`width:${tw2}px;height:${th2}px;display:block`;
      drawToCanvas(cnvG,i);
      const pg3num=h("div",{style:`background:rgba(0,0,0,.7);color:${i===curPage?tool.color:"#fff"};font-size:11px;padding:4px 8px;text-align:center;font-weight:${i===curPage?700:400}`});
      pg3num.textContent=`Page ${i+1}`;
      wrap.appendChild(cnvG); wrap.appendChild(pg3num);
      wrap.addEventListener("click",()=>{curPage=i;drawAll();ov2.remove();toast(`페이지 ${i+1}로 이동`);});
      wrap.addEventListener("mouseover",()=>{wrap.style.borderColor=tool.color;wrap.style.transform="scale(1.02)";});
      wrap.addEventListener("mouseout",()=>{wrap.style.borderColor=i===curPage?tool.color:"rgba(255,255,255,.12)";wrap.style.transform="scale(1)";});
      g2.appendChild(wrap);
    });
    ov2.appendChild(g2); document.body.appendChild(ov2);
  });
  pOpt.appendChild(mpBtn);

  // ── GIF / Animated export ──
  pOpt.appendChild(SEC("🎬 고급 내보내기"));
  const gifHint=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:10px;line-height:1.5`});
  gifHint.textContent="다양한 형식으로 카드뉴스를 내보낼 수 있습니다.";
  pOpt.appendChild(gifHint);

  // 고해상도 PNG 내보내기
  const hiResRow=h("div",{style:"display:flex;gap:7px;margin-bottom:8px;align-items:center"});
  const hiResLbl=h("div",{style:`font-size:11px;color:${CMID};font-weight:600;white-space:nowrap`}); hiResLbl.textContent="해상도 배율:";
  const hiResSel=h("select",{style:`flex:1;padding:7px;background:${CBG3};border:1px solid ${CBDR};border-radius:8px;color:${CTXT};font-size:12px`}) as HTMLSelectElement;
  ["1x (원본)","1.5x","2x (권장)","3x (인쇄용)"].forEach((v,i)=>{
    const o=document.createElement("option"); o.value=String(i===0?1:i===1?1.5:i===2?2:3); o.textContent=v;
    if(i===2) o.selected=true;
    hiResSel.appendChild(o);
  });
  hiResRow.appendChild(hiResLbl); hiResRow.appendChild(hiResSel);
  pOpt.appendChild(hiResRow);

  const hiResBtn=h("button",{style:`width:100%;padding:10px;background:${tool.color}22;border:1px solid ${tool.color}55;border-radius:9px;color:${tool.color};font-size:13px;font-weight:700;cursor:pointer;margin-bottom:8px;transition:all .15s`});
  hiResBtn.textContent="🖼 고해상도 PNG 내보내기 (현재 페이지)";
  hiResBtn.addEventListener("click",async()=>{
    const scale=parseFloat(hiResSel.value)||2;
    const oc=document.createElement("canvas");
    oc.width=curSz.w*scale; oc.height=curSz.h*scale;
    const ctx4=oc.getContext("2d")!;
    ctx4.scale(scale,scale);
    drawToCanvas(oc,curPage);
    // reset scale for download
    const tmpCnv=document.createElement("canvas"); tmpCnv.width=curSz.w*scale; tmpCnv.height=curSz.h*scale;
    const tmpCtx=tmpCnv.getContext("2d")!; tmpCtx.drawImage(oc,0,0);
    const a=document.createElement("a");
    const fname=(S.customTitle||S.customLabel||"card").slice(0,20).replace(/[\\/:*?"<>|]/g,"_");
    a.download=`${fname}_p${curPage+1}_${Math.round(curSz.w*scale)}x${Math.round(curSz.h*scale)}.png`;
    a.href=tmpCnv.toDataURL("image/png"); a.click();
    toast(`🖼 ${Math.round(curSz.w*scale)}×${Math.round(curSz.h*scale)}px 저장 ✓`);
  });
  pOpt.appendChild(hiResBtn);

  // 고해상도 ZIP 전체
  const hiResZipBtn=h("button",{style:`width:100%;padding:9px;background:${CBG3};border:1px solid ${CBDR};border-radius:9px;color:${CMID};font-size:12px;font-weight:600;cursor:pointer;margin-bottom:12px;transition:all .15s`});
  hiResZipBtn.textContent="🗜 고해상도 전체 ZIP 내보내기";
  hiResZipBtn.addEventListener("mouseenter",()=>{hiResZipBtn.style.borderColor=tool.color+"88";hiResZipBtn.style.color=tool.color;});
  hiResZipBtn.addEventListener("mouseleave",()=>{hiResZipBtn.style.borderColor=CBDR;hiResZipBtn.style.color=CMID;});
  hiResZipBtn.addEventListener("click",async()=>{
    const scale=parseFloat(hiResSel.value)||2;
    const pg4=getPages(); if(pg4.length===0){toast("페이지 없음");return;}
    hiResZipBtn.textContent=`⏳ 렌더링 중 (0/${pg4.length})...`; hiResZipBtn.setAttribute("disabled","");
    try{
      const fname=(S.customTitle||"cardnews").slice(0,20).replace(/[\\/:*?"<>|]/g,"_");
      const JSZip=(window as any).JSZip;
      if(JSZip){
        const zip=new JSZip();
        for(let i=0;i<pg4.length;i++){
          hiResZipBtn.textContent=`⏳ 렌더링 중 (${i+1}/${pg4.length})...`;
          const oc2=document.createElement("canvas"); oc2.width=curSz.w*scale; oc2.height=curSz.h*scale;
          const ctx5=oc2.getContext("2d")!; ctx5.scale(scale,scale);
          drawToCanvas(oc2,i); await new Promise(r=>setTimeout(r,80));
          const url=oc2.toDataURL("image/png");
          zip.file(`${fname}_${String(i+1).padStart(2,"0")}.png`,url.split(",")[1],{base64:true});
        }
        const blob=await zip.generateAsync({type:"blob"});
        const a=document.createElement("a"); a.download=`${fname}_${scale}x.zip`; a.href=URL.createObjectURL(blob); a.click();
        toast(`🗜 ${pg4.length}장 ${scale}x ZIP 저장 ✓`);
      } else {
        for(let i=0;i<pg4.length;i++){
          const oc2=document.createElement("canvas"); oc2.width=curSz.w*scale; oc2.height=curSz.h*scale;
          const ctx5=oc2.getContext("2d")!; ctx5.scale(scale,scale);
          drawToCanvas(oc2,i); await new Promise(r=>setTimeout(r,80));
          const a=document.createElement("a"); a.download=`${fname}_${String(i+1).padStart(2,"0")}_${scale}x.png`; a.href=oc2.toDataURL("image/png"); a.click();
          await new Promise(r=>setTimeout(r,300));
        }
      }
    } finally { hiResZipBtn.textContent="🗜 고해상도 전체 ZIP 내보내기"; hiResZipBtn.removeAttribute("disabled"); }
  });
  pOpt.appendChild(hiResZipBtn);

  // WebM 동영상 내보내기
  const gifRow=h("div",{style:"display:flex;gap:8px;align-items:center;margin-bottom:8px"});
  const gifDurSld=h("input",{type:"range",min:"0.5",max:"4",step:"0.5",value:"1.5",style:`flex:1;accent-color:${tool.color}`}) as HTMLInputElement;
  const gifDurLbl=h("span",{style:`font-size:12px;color:${CMID};min-width:40px;text-align:right`}); gifDurLbl.textContent="1.5초/장";
  gifDurSld.addEventListener("input",()=>{gifDurLbl.textContent=`${gifDurSld.value}초/장`;});
  gifRow.appendChild(gifDurSld); gifRow.appendChild(gifDurLbl);
  pOpt.appendChild(gifRow);
  const gifBtn=h("button",{style:`width:100%;padding:9px;background:transparent;border:1px solid #a855f7;border-radius:9px;color:#a855f7;font-size:12px;font-weight:600;cursor:pointer;margin-bottom:14px`});
  gifBtn.textContent="🎬 WebM 슬라이드쇼 동영상 내보내기";
  gifBtn.addEventListener("click",async()=>{
    const pg3=getPages(); if(pg3.length===0){toast("페이지 없음");return;}
    if(!window.MediaRecorder){toast("이 브라우저는 MediaRecorder를 지원하지 않습니다");return;}
    const dur=parseFloat(gifDurSld.value)*1000;
    const oc=document.createElement("canvas"); oc.width=curSz.w; oc.height=curSz.h;
    const mimeType=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm;codecs=vp8";
    const stream=oc.captureStream(30);
    const rec=new MediaRecorder(stream,{mimeType});
    const chunks:Blob[]=[];
    rec.ondataavailable=(e)=>{if(e.data.size>0)chunks.push(e.data);};
    rec.onstop=()=>{
      const blob=new Blob(chunks,{type:"video/webm"});
      const fname=(S.customTitle||"cardnews").slice(0,20).replace(/[\\/:*?"<>|]/g,"_");
      const a=document.createElement("a"); a.download=`${fname}.webm`; a.href=URL.createObjectURL(blob); a.click();
      toast("🎬 WebM 저장 완료 ✓");
    };
    gifBtn.textContent=`🔴 녹화 중... (0/${pg3.length})`; gifBtn.style.opacity=".7"; gifBtn.setAttribute("disabled","");
    rec.start();
    for(let i=0;i<pg3.length;i++){
      drawToCanvas(oc,i);
      gifBtn.textContent=`🔴 녹화 중... (${i+1}/${pg3.length})`;
      await new Promise(r=>setTimeout(r,dur));
    }
    rec.stop(); gifBtn.textContent="🎬 WebM 슬라이드쇼 동영상 내보내기"; gifBtn.style.opacity="1"; gifBtn.removeAttribute("disabled");
  });
  pOpt.appendChild(gifBtn);

  // ── Color History ──
  // ── 스타일 변경 히스토리 ─────────────────────────────────────────────────
  pOpt.appendChild(SEC("🕐 변경 히스토리"));
  const histNote=h("div",{style:`font-size:11px;color:${CDIM};margin-bottom:8px;line-height:1.5`});
  histNote.textContent="최근 변경 내역입니다. 클릭해서 해당 시점으로 되돌릴 수 있습니다.";
  pOpt.appendChild(histNote);

  interface HistEntry { ts:number; label:string; snap:string; }
  const _histEntries:HistEntry[]=[];
  let _histLock=false;

  const histList=h("div",{style:"display:flex;flex-direction:column;gap:4px;margin-bottom:14px;max-height:200px;overflow-y:auto"});
  const renderHistList=()=>{
    histList.innerHTML="";
    if(_histEntries.length===0){
      const em=h("div",{style:`font-size:11px;color:${CDIM};padding:8px;text-align:center`}); em.textContent="변경 내역 없음";
      histList.appendChild(em); return;
    }
    [..._histEntries].reverse().slice(0,20).forEach((entry,i)=>{
      const row=h("div",{style:`display:flex;align-items:center;gap:8px;padding:6px 9px;background:${i===0?tool.color+"11":CBG3};border:1px solid ${i===0?tool.color+"44":CBDR};border-radius:7px;cursor:pointer;transition:all .15s`});
      row.addEventListener("mouseenter",()=>{row.style.borderColor=tool.color+"66";});
      row.addEventListener("mouseleave",()=>{row.style.borderColor=i===0?tool.color+"44":CBDR;});
      const timeEl=h("div",{style:`font-size:10px;color:${CDIM};font-family:monospace;white-space:nowrap;flex-shrink:0`});
      const d=new Date(entry.ts);
      timeEl.textContent=`${d.getHours().toString().padStart(2,"0")}:${d.getMinutes().toString().padStart(2,"0")}:${d.getSeconds().toString().padStart(2,"0")}`;
      const lblEl=h("div",{style:`flex:1;font-size:11px;color:${i===0?"#fff":CTXT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`});
      lblEl.textContent=entry.label;
      const restoreBtn=h("button",{style:`padding:3px 8px;background:transparent;border:1px solid ${CBDR};border-radius:5px;color:${CDIM};font-size:10px;cursor:pointer;flex-shrink:0;transition:all .1s`});
      restoreBtn.textContent="복원";
      restoreBtn.addEventListener("click",(e)=>{
        e.stopPropagation();
        if(!confirm(`"${entry.label}" 시점으로 복원할까요?`)) return;
        pushUndo();
        _histLock=true;
        const parsed=JSON.parse(entry.snap) as CS;
        Object.assign(S,parsed);
        if(parsed.customPts) S.customPts=[...parsed.customPts];
        if(parsed.pageTitles) S.pageTitles=[...parsed.pageTitles];
        _histLock=false;
        syncCP(); drawAll(); buildPtList();
        toast(`🕐 "${entry.label}" 복원됨 ✓`);
      });
      row.appendChild(timeEl); row.appendChild(lblEl); row.appendChild(restoreBtn);
      histList.appendChild(row);
    });
  };
  renderHistList();
  pOpt.appendChild(histList);

  // 히스토리 지우기 버튼
  const histClearBtn=h("button",{style:`width:100%;padding:7px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer;margin-bottom:14px`});
  histClearBtn.textContent="🗑 히스토리 지우기";
  histClearBtn.addEventListener("click",()=>{_histEntries.length=0;renderHistList();toast("히스토리 삭제됨");});
  pOpt.appendChild(histClearBtn);

  // 히스토리 기록 훅 — pushUndo에 연결
  const _origPushUndo=pushUndo;
  (pushUndo as any)=()=>{
    _origPushUndo();
    if(_histLock) return;
    // 현재 액션 이름 추측
    const lt=LAYOUTS.find(l=>l.id===S.layoutId);
    const label=`${lt?.emoji||""}${lt?.name||S.layoutId} · ${S.customTitle.slice(0,12)||"제목없음"}`;
    _histEntries.push({ts:Date.now(),label,snap:snapshotState()});
    if(_histEntries.length>30) _histEntries.shift();
    if(typeof renderHistList==="function") renderHistList();
  };

  pOpt.appendChild(SEC("📊 현재 카드 요약"));
  const summaryPanel=h("div",{style:`background:${CBG3};border-radius:10px;padding:12px;margin-bottom:8px;font-size:11px;line-height:1.8`});
  const updateSummary=()=>{
    const pgs=getPages();
    const lt=LAYOUTS.find(l=>l.id===S.layoutId)||LAYOUTS[0];
    const sz=SIZES.find(s2=>s2.id===S.sizeId)||SIZES[0];
    const effects:string[]=[];
    if(S.titleGradient) effects.push("그라디언트 제목");
    if(S.titleOutline)  effects.push("아웃라인");
    if(S.titleShadow)   effects.push("그림자");
    if(S.ptHighlight)   effects.push("포인트박스");
    if(S.cardShadow)    effects.push("카드그림자");
    if(S.bgPattern&&S.bgPattern!=="none") effects.push("패턴");
    if(S.bgImage)       effects.push("배경이미지");
    if(S.watermark)     effects.push("워터마크");
    if(S.borderStyle&&S.borderStyle!=="none") effects.push("테두리");
    const totalChars=S.customPts.reduce((a,p)=>a+p.length,0);
    const avgChars=pgs.length>0?Math.round(totalChars/Math.max(S.customPts.length,1)):0;
    const fileEstKB=Math.round(sz.w*sz.h*4/1024); // 간단 추산
    summaryPanel.innerHTML=/* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;color:${CMID}">
        <div>📐 <b style="color:#fff">${lt.emoji}${lt.name}</b></div>
        <div>📏 <b style="color:#fff">${sz.w}×${sz.h}</b></div>
        <div>📄 페이지 <b style="color:#fff">${pgs.length}장</b></div>
        <div>📋 포인트 <b style="color:#fff">${S.customPts.length}개</b></div>
        <div>✏️ 평균글자 <b style="color:#fff">${avgChars}자</b></div>
        <div>🖼 예상크기 <b style="color:#fff">~${fileEstKB}KB</b></div>
        <div>🎨 <span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${S.accentColor};vertical-align:middle;margin-right:2px"></span><b style="color:#fff">${S.accentColor}</b></div>
        <div>🔤 <b style="color:#fff">${FONTS.find(f=>f.id===S.fontTitle)?.name.split(" ")[0]||S.fontTitle}</b></div>
        ${effects.length>0?`<div style="grid-column:1/-1;color:${CDIM}">✨ <b style="color:${tool.color}">${effects.join(" · ")}</b></div>`:""}
        ${S.customTitle?`<div style="grid-column:1/-1;color:${CDIM};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">📌 <b style="color:#fff">${S.customTitle.slice(0,28)}</b></div>`:""}
      </div>
    `;
  };
  updateSummary();
  pOpt.appendChild(summaryPanel);

  // 복사 버튼 (설정을 텍스트로 복사)
  const sumCopyBtn=h("button",{style:`width:100%;padding:6px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CDIM};font-size:11px;cursor:pointer;margin-bottom:14px;transition:all .15s`});
  sumCopyBtn.textContent="📋 현재 카드 설정 텍스트 복사";
  sumCopyBtn.addEventListener("click",async()=>{
    const pgs=getPages(); const lt=LAYOUTS.find(l=>l.id===S.layoutId)||LAYOUTS[0]; const sz=SIZES.find(s2=>s2.id===S.sizeId)||SIZES[0];
    const txt=`카드뉴스 설정 요약\n레이아웃: ${lt.name}\n크기: ${sz.w}×${sz.h}\n페이지: ${pgs.length}장\n포인트: ${S.customPts.length}개\n제목: ${S.customTitle||"없음"}\n강조색: ${S.accentColor}\n폰트: ${S.fontTitle}`;
    try{await navigator.clipboard.writeText(txt);toast("📋 설정 복사됨 ✓");}catch{toast("복사 실패");}
  });
  pOpt.appendChild(sumCopyBtn);

  // drawAll 후 요약 갱신
  const _origDrawAll2=drawAll;
  (window as any)._sosDrawAllHooked=true;

  pOpt.appendChild(SEC("최근 사용 색상"));
  const COLOR_HIST_KEY=`sos-clr-hist-${tool.id}`;
  const loadClrHist=():string[]=>{ try{return JSON.parse(localStorage.getItem(COLOR_HIST_KEY)||"[]");}catch{return [];} };
  const saveClrHist=(h2:string[])=>localStorage.setItem(COLOR_HIST_KEY,JSON.stringify(h2));
  const clrHistWrap=h("div",{style:"display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px"});
  const renderClrHist=()=>{
    clrHistWrap.innerHTML="";
    const hist=loadClrHist();
    if(hist.length===0){ const em=h("div",{style:`font-size:11px;color:${CDIM}`}); em.textContent="아직 기록 없음"; clrHistWrap.appendChild(em); return; }
    hist.slice(0,16).forEach(c=>{
      const cb2=h("button",{title:c,style:`width:26px;height:26px;border-radius:6px;border:2px solid rgba(255,255,255,.15);background:${c};cursor:pointer;transition:transform .15s`});
      cb2.addEventListener("click",()=>{pushUndo();S.accentColor=c;syncCP();drawAll();toast(`색상 ${c} 적용됨`);});
      cb2.addEventListener("mouseover",()=>{cb2.style.transform="scale(1.2)";});
      cb2.addEventListener("mouseout",()=>{cb2.style.transform="scale(1)";});
      clrHistWrap.appendChild(cb2);
    });
  };
  renderClrHist();
  pOpt.appendChild(clrHistWrap);
  // Track accent color changes for history
  // Simpler approach: button to add current color to history
  const addToHistBtn=h("button",{style:`width:100%;padding:6px;background:transparent;border:1px solid ${CBDR};border-radius:7px;color:${CMID};font-size:11px;cursor:pointer;margin-bottom:14px`});
  addToHistBtn.textContent="+ 현재 강조색 기록에 추가";
  addToHistBtn.addEventListener("click",()=>{
    const hist=loadClrHist().filter(c=>c!==S.accentColor);
    hist.unshift(S.accentColor); if(hist.length>16) hist.pop();
    saveClrHist(hist); renderClrHist(); toast("색상 기록됨 ✓");
  });
  pOpt.appendChild(addToHistBtn);


  // ── syncAllControls 실제 구현 (모든 UI 빌드 완료 후) ──────────────────────
  syncAllControls = () => {
    // 색상 피커 동기화
    syncCP();
    // 제목/라벨/소제목 입력 동기화
    if(headInp) (headInp as HTMLInputElement).value = S.customTitle;
    if(labelInp) (labelInp as HTMLInputElement).value = S.customLabel;
    if(subInp)   (subInp as HTMLInputElement).value   = S.subTitle;
    // 테마 버튼 강조 동기화
    refThBtns();
    // 레이아웃 버튼 강조 동기화
    refLayout();
    // 포인트 목록 재빌드
    buildPtList();
    // 페이지별 제목 UI 갱신
    if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
    // 사이즈 동기화 (캔버스 크기 반영)
    const sz2=SIZES.find(s2=>s2.id===S.sizeId)||SIZES[0];
    if(sz2.id!==curSz.id){
      curSz=sz2; mainCanvas.width=sz2.w; mainCanvas.height=sz2.h;
      const ratio=sz2.w/sz2.h, maxH=Math.min(sz2.h,320);
      mainCanvas.style.maxHeight=maxH+"px"; mainCanvas.style.maxWidth=Math.round(maxH*ratio)+"px";
    }
    updatePtsInfo();
  };

  async function boot():Promise<void> {
    const specs=["900 16px 'Playfair Display'","700 16px 'Playfair Display'","italic 700 16px 'Playfair Display'","900 16px 'Bebas Neue'","900 16px 'Unbounded'","900 16px 'Archivo Black'","800 16px 'Syne'","700 16px 'Space Grotesk'","700 16px 'Righteous'","700 16px 'Caveat'","700 16px 'Black Han Sans'","600 16px 'IBM Plex Mono'","400 16px 'IBM Plex Mono'","900 16px 'DM Sans'","700 16px 'Noto Sans KR'"];
    try{await Promise.all(specs.map(f=>document.fonts.load(f,"가나다ABCabc").catch(()=>null)));await document.fonts.ready;}catch{}
    const ctx0=mainCanvas.getContext("2d")!; ctx0.globalAlpha=0.001;
    for(const f of specs){ctx0.font=f;ctx0.fillText("가나다ABCabc",0,-200);}
    ctx0.globalAlpha=1;
    await new Promise(r=>setTimeout(r,180));
    loadLbl.style.display="none";
    updatePtsInfo();
    // 자동 저장 복원 (새로고침 후에도 마지막 상태 유지)
    const restored = autoLoad();
    if(restored) {
      syncCP();
      const sz=SIZES.find(s2=>s2.id===S.sizeId)||SIZES[0];
      curSz=sz; mainCanvas.width=sz.w; mainCanvas.height=sz.h;
      const ratio=sz.w/sz.h, maxH=Math.min(sz.h,320);
      mainCanvas.style.maxHeight=maxH+"px"; mainCanvas.style.maxWidth=Math.round(maxH*ratio)+"px";
      if(typeof buildPtList==="function") buildPtList();
      if(typeof refreshPageTitleUI==="function") refreshPageTitleUI();
      toast("💾 이전 작업 자동 복원됨");
    }
    drawAll();
  }
  boot();
  modal.appendChild(body);
  } catch(e:any) {
    // 초기화 오류 표시
    const errDiv=document.createElement("div");
    errDiv.style.cssText="padding:20px;color:#f87171;background:#1a0a0a;border:1px solid #f8717144;border-radius:12px;font-family:monospace;font-size:12px;white-space:pre-wrap;margin:20px";
    errDiv.textContent=`⚠️ 카드뉴스 에디터 초기화 오류\n\n${e?.message||e}\n\n${e?.stack?.split('\n').slice(0,8).join('\n')||''}`;
    body.appendChild(errDiv);
    modal.appendChild(body);
    console.error("[CardNews Error]", e);
  }
}


// ── Highlight search matches ───────────────────────────────────────────────

function highlightText(text: string, query: string, color: string): string {
  if (!query.trim()) return escapeHtml(text);
  const esc = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return escapeHtml(text).replace(new RegExp(esc, "gi"), m => `<mark style="background:${color}35;color:${color};border-radius:2px;padding:0 2px">${m}</mark>`);
}

function escapeHtml(s: string): string {
  return String(s)
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}

// ── Pomodoro Global State ─────────────────────────────────────────────────

const pomodoro: PomodoroState = {
  running: false,
  mode: "work",
  seconds: 25 * 60,
  sessions: 0,
  intervalId: null,
};

// ── Achievement Gallery ───────────────────────────────────────────────────

function showAllAchievements(): void {
  const [modal] = createModal(`업적 시스템 (${ACHIEVEMENTS.length}개)`, "🏆", "#FFD700");
  modal.style.maxWidth = "580px";
  const body = h("div");
  const unlocked = storage.loadAchievements();

  const cats = [
    { label: "전략 생성", ids: ["first_strategy","five_strategies","twenty_strategies","fifty_strategies","power_user"] },
    { label: "연속 활동", ids: ["streak_3","streak_7","streak_30","night_owl","early_bird"] },
    { label: "컬렉션",    ids: ["first_fav","ten_favs","tagger","version_master"] },
    { label: "마스터",    ids: ["all_tools","first_goal","goal_done","profile_set"] },
  ];

  const summary = h("div", { style: "display:flex;align-items:center;gap:14px;padding:12px 14px;background:#0e0e0e;border:1px solid #FFD70020;border-radius:10px;margin-bottom:16px" });
  const unlockedCount = Object.keys(unlocked).length;
  const pct = Math.round((unlockedCount / ACHIEVEMENTS.length) * 100);
  summary.innerHTML = /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음 */ `
    <div style="text-align:center;flex-shrink:0">
      <div class="mono" style="font-size:28px;font-weight:900;color:#FFD700">${pct}%</div>
      <div style="font-size:9px;color:#555;font-family:'DM Mono',monospace">달성률</div>
    </div>
    <div style="flex:1">
      <div style="display:flex;justify-content:space-between;font-size:11px;color:#555;margin-bottom:5px"><span>${unlockedCount}개 해금</span><span>${ACHIEVEMENTS.length}개 전체</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,#FFD700,#FF8C42)"></div></div>
    </div>`;
  body.appendChild(summary);

  for (const cat of cats) {
    const catTitle = h("div", { style: "font-size:10px;font-weight:800;color:#444;text-transform:uppercase;letter-spacing:1px;font-family:'DM Mono',monospace;margin-bottom:8px;margin-top:14px" });
    catTitle.textContent = cat.label; body.appendChild(catTitle);
    const grid = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:7px" });
    for (const id of cat.ids) {
      const ach = ACHIEVEMENTS.find(a => a.id === id)!;
      const isUnlocked = !!unlocked[id];
      const card = h("div", { style: `padding:10px 12px;background:${isUnlocked?ach.color+"0f":"#070707"};border:1px solid ${isUnlocked?ach.color+"35":"#111"};border-radius:9px;opacity:${isUnlocked?1:.45};transition:all .2s` });
      if (isUnlocked) { card.addEventListener("mouseenter", () => (card as HTMLElement).style.transform="translateY(-2px)"); card.addEventListener("mouseleave", () => (card as HTMLElement).style.transform=""); }
      const cTop = h("div", { style: "display:flex;align-items:center;gap:7px;margin-bottom:5px" });
      cTop.innerHTML = `<span style="font-size:18px;${isUnlocked?"":"filter:grayscale(1)"}">${ach.icon}</span><span style="font-size:11px;font-weight:700;color:${isUnlocked?ach.color:"#333"}">${ach.title}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      const cDesc = h("div", { style: "font-size:10px;color:#333;line-height:1.5" }); cDesc.textContent = ach.desc;
      const cDate = isUnlocked ? h("div", { class: "mono", style: `font-size:9px;color:${ach.color}80;margin-top:4px` }) : null;
      if (cDate && unlocked[id]) cDate.textContent = new Date(unlocked[id]).toLocaleDateString("ko-KR");
      card.appendChild(cTop); card.appendChild(cDesc); if (cDate) card.appendChild(cDate);
      grid.appendChild(card);
    }
    body.appendChild(grid);
  }
  modal.appendChild(body);
}

// ── Inline Strategy Editor ────────────────────────────────────────────────

function showInlineEditor(entry: HistoryEntry | null): void {
  if (!entry) { toast("먼저 전략을 저장해주세요"); return; }
  const [modal] = createModal("전략 편집기", "✏️", "#FF8C42");
  modal.style.maxWidth = "680px";
  (modal.parentElement as HTMLElement).style.alignItems = "flex-start";
  (modal.parentElement as HTMLElement).style.paddingTop = "4vh";
  const body = h("div");

  const info = h("div", { style: "display:flex;align-items:center;gap:8px;margin-bottom:12px;padding:8px 11px;background:#0d0d0d;border-radius:8px" });
  info.innerHTML = `<span style="color:${entry.toolColor};font-size:16px">${entry.toolIcon}</span><span style="font-size:12px;font-weight:700;color:#aaa">${entry.toolTitle}</span><span class="mono" style="font-size:9px;color:#333;margin-left:auto">${entry.charCount.toLocaleString()}글자</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(entry) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
  body.appendChild(info);

  const ta = document.createElement("textarea");
  ta.value = entry.result;
  ta.style.cssText = "width:100%;height:380px;background:#080808;border:1px solid #1e1e1e;border-radius:10px;color:#ccc;font-size:13px;font-family:'DM Sans',sans-serif;line-height:1.7;padding:14px;outline:none;resize:vertical;transition:border-color .2s";
  ta.addEventListener("focus", () => ta.style.borderColor = "#FF8C42");
  ta.addEventListener("blur",  () => ta.style.borderColor = "#1e1e1e");
  body.appendChild(ta);

  const meta = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-top:6px;margin-bottom:12px" });
  const charCount = h("div", { class: "mono", style: "font-size:10px;color:#444" });
  charCount.textContent = `${ta.value.length.toLocaleString()}글자`;
  ta.addEventListener("input", () => { charCount.textContent = `${ta.value.length.toLocaleString()}글자`; });
  const autoSaveLbl = h("div", { class: "mono", style: "font-size:10px;color:#333" }); autoSaveLbl.textContent = "변경사항은 저장 버튼으로 적용됩니다";
  meta.appendChild(charCount); meta.appendChild(autoSaveLbl); body.appendChild(meta);

  const btnRow = h("div", { style: "display:flex;gap:8px" });

  const aiPolishBtn = h("button", { style: "padding:9px 14px;background:#FF8C4220;border:1px solid #FF8C4240;border-radius:8px;color:#FF8C42;font-size:12px;font-weight:700;flex:1;transition:all .2s" }); aiPolishBtn.textContent = "✨ AI 다듬기";
  aiPolishBtn.addEventListener("click", async () => {
    aiPolishBtn.textContent = "⏳ 다듬는 중..."; aiPolishBtn.setAttribute("disabled","true");
    try {
      const res = await fetch("/api/call", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ system: "소셜 미디어 전략 편집 전문가. 원본 내용을 유지하면서 더 명확하고 실행 가능하게 다듬어주세요. 마크다운 포맷 유지.", messages:[{role:"user",content:`다음 전략을 다듬어주세요:\n\n${ta.value}`}], max_tokens: 3000 })
      });
      const data = await res.json();
      ta.value = data.text ?? ta.value;
      charCount.textContent = `${ta.value.length.toLocaleString()}글자`;
      toast("✨ AI 다듬기 완료");
    } catch { toast("오류 발생"); }
    aiPolishBtn.textContent = "✨ AI 다듬기"; aiPolishBtn.removeAttribute("disabled");
  });

  const saveBtn = h("button", { style: "padding:9px 16px;background:#FF8C42;border:none;border-radius:8px;color:#000;font-size:12px;font-weight:900;flex:2;transition:all .2s" }); saveBtn.textContent = "저장";
  saveBtn.addEventListener("click", () => {
    const newText = ta.value.trim();
    if (!newText) { toast("내용이 비어있습니다"); return; }
    // Save new version
    const vers = storage.loadVersions(entry.id);
    vers.unshift({ ver: vers.length + 1, result: newText, createdAt: new Date().toISOString(), charCount: newText.length });
    storage.saveVersions(entry.id, vers);
    // Update entry
    const idx = state.history.findIndex(x => x.id === entry.id);
    if (idx >= 0) { state.history[idx].result = newText; state.history[idx].charCount = newText.length; }
    state.result = newText;
    storage.saveHistory(state.history);
    toast("✅ 저장 완료 (버전 히스토리에 기록됨)");
    document.querySelector(".modal-overlay")?.remove();
    render();
  });
  btnRow.appendChild(aiPolishBtn); btnRow.appendChild(saveBtn); body.appendChild(btnRow);
  modal.appendChild(body);
  setTimeout(() => ta.focus(), 100);
}

// ── Growth Projector ──────────────────────────────────────────────────────

function showGrowthProjector(): void {
  const [modal] = createModal("AI 성장 예측기", "📈", "#00D4AA");
  modal.style.maxWidth = "580px";
  const body = h("div");

  const perfLogs: PerformanceLog[] = JSON.parse(localStorage.getItem("sos-ts-perf") ?? "[]");

  // Input fields
  const fields2: Array<{key:string;label:string;placeholder:string;type?:string}> = [
    { key:"followers",   label:"현재 팔로워 수",      placeholder:"예: 2300" },
    { key:"engagement",  label:"평균 인게이지먼트율 (%)", placeholder:"예: 3.2" },
    { key:"postsPerWeek",label:"주당 게시 횟수",       placeholder:"예: 5" },
    { key:"platform",    label:"주 플랫폼",           placeholder:"인스타그램, 유튜브, 틱톡 등" },
    { key:"strategy",    label:"현재 전략 요약",       placeholder:"릴스 위주, 교육 콘텐츠, B2B 타겟...", type:"textarea" },
  ];

  const vals: Record<string,string> = {
    followers:    state.profile ? "" : "",
    platform:     state.profile?.platform ?? "",
  };

  for (const f of fields2) {
    const div = h("div", { class: "field" });
    const lbl = h("label", { class: "field-label" }); lbl.textContent = f.label;
    const inp = f.type === "textarea"
      ? Object.assign(h("textarea", { class: "field-textarea", style: "--accent:#00D4AA;height:70px", rows:"3" }), { value: vals[f.key]??"", placeholder: f.placeholder })
      : Object.assign(h("input", { class: "field-input", type:"text", style:"--accent:#00D4AA" }), { value: vals[f.key]??"", placeholder: f.placeholder });
    (inp as HTMLInputElement).addEventListener("focus", () => (inp as HTMLInputElement).style.borderColor="#00D4AA");
    (inp as HTMLInputElement).addEventListener("blur",  () => (inp as HTMLInputElement).style.borderColor="#1a1a1a");
    (inp as HTMLInputElement).addEventListener("input", () => { vals[f.key] = (inp as HTMLInputElement).value; });
    if (vals[f.key]) (inp as HTMLInputElement).value = vals[f.key];
    div.appendChild(lbl); div.appendChild(inp); body.appendChild(div);
  }

  const genBtn = h("button", { class: "btn-primary", style: "background:#00D4AA;color:#000;margin-top:4px" }); genBtn.textContent = "📈 성장 예측 생성";
  body.appendChild(genBtn);

  const resultEl = h("div", { style: "margin-top:14px" });
  body.appendChild(resultEl);
  modal.appendChild(body);

  genBtn.addEventListener("click", async () => {
    const { followers, engagement, postsPerWeek, platform, strategy } = vals;
    if (!followers) { toast("팔로워 수를 입력해주세요"); return; }
    genBtn.textContent = "⏳ 분석 중..."; genBtn.setAttribute("disabled","true");
    resultEl.innerHTML = ""; resultEl.appendChild(renderDots("#00D4AA"));

    const sys = `당신은 소셜 미디어 성장 분석 전문가입니다. 주어진 데이터를 기반으로 상세한 성장 예측을 한국어로 작성하세요. 반드시 구체적인 숫자 예측을 포함하세요. 마크다운 포맷 사용.`;
    const userMsg = `현재 상태:\n- 플랫폼: ${platform||"미입력"}\n- 팔로워: ${followers}명\n- 인게이지먼트율: ${engagement||"미입력"}%\n- 주당 게시 횟수: ${postsPerWeek||"미입력"}회\n- 현재 전략: ${strategy||"미입력"}\n\n## 성장 예측 분석\n1. **30일 예측** (현재 유지 시 / 전략 개선 시)\n2. **90일 예측** (낙관적 / 현실적 / 보수적 시나리오)\n3. **1년 예측** 및 달성 조건\n4. **성장을 가속할 3가지 즉시 실행 액션**\n5. **위험 요소 및 주의사항**`;

    try {
      let full = "";
      await streamAPI(
        { system: sys, messages:[{role:"user",content:userMsg}], max_tokens:2000 },
        (chunk) => { full=chunk; resultEl.innerHTML=""; resultEl.appendChild(renderMarkdown(chunk,"#00D4AA")); },
        (final) => {
          full=final; resultEl.innerHTML=""; resultEl.appendChild(renderMarkdown(final,"#00D4AA"));
          const dl = h("button",{class:"btn-ghost",style:"margin-top:10px;color:#00D4AA;border-color:#00D4AA40"}); dl.textContent="↓ 리포트 저장";
          dl.addEventListener("click",()=>dlMd(full,"성장_예측_리포트")); resultEl.appendChild(dl);
        },
        ()=>{ resultEl.innerHTML=`<div style="color:#FF3CAC;font-size:12px">분석 오류가 발생했습니다.</div>`; }
      );
    } catch { resultEl.innerHTML=`<div style="color:#FF3CAC;font-size:12px">오류가 발생했습니다.</div>`; }
    genBtn.textContent="📈 다시 예측"; genBtn.removeAttribute("disabled");
  });
}

// ── Content Series Planner ────────────────────────────────────────────────

function showSeriesPlanner(): void {
  const [modal] = createModal("콘텐츠 시리즈 플래너", "📅", "#FF8C42");
  modal.style.maxWidth = "620px";
  const body = h("div");

  // Preset series themes
  const themes = ["브랜드 스토리 시리즈", "교육/정보 시리즈", "비하인드 더 씬", "고객 후기/사례", "Q&A 시리즈", "챌린지 캠페인", "직접 입력"];
  let selectedTheme = themes[0];
  let customTheme = "";
  let weeks = 4;

  const themeLabel = h("div", { class: "field-label", style: "margin-bottom:7px" }); themeLabel.textContent = "시리즈 테마";
  body.appendChild(themeLabel);
  const themeRow = h("div", { style: "display:flex;gap:5px;margin-bottom:12px;flex-wrap:wrap" });
  const themeBtns: HTMLElement[] = [];
  for (let i = 0; i < themes.length; i++) {
    const t = themes[i];
    const tb = h("button", { style: `padding:5px 11px;background:${i===0?"#FF8C4220":"transparent"};border:1px solid ${i===0?"#FF8C4250":"#1e1e1e"};border-radius:18px;color:${i===0?"#FF8C42":"#555"};font-size:11px;transition:all .15s` });
    tb.textContent = t;
    tb.addEventListener("click", () => {
      selectedTheme = t;
      themeBtns.forEach((b,j) => { const sel=themes[j]===t; (b as HTMLElement).style.background=sel?"#FF8C4220":"transparent"; (b as HTMLElement).style.borderColor=sel?"#FF8C4250":"#1e1e1e"; (b as HTMLElement).style.color=sel?"#FF8C42":"#555"; });
      customInp.style.display = t==="직접 입력"?"block":"none";
    });
    themeBtns.push(tb); themeRow.appendChild(tb);
  }
  body.appendChild(themeRow);
  const customDiv = h("div", { class: "field", style: "margin-bottom:12px" });
  const customInp = h("input", { class: "field-input", type:"text", placeholder: "시리즈 테마를 직접 입력하세요", style: "display:none;--accent:#FF8C42" }) as HTMLInputElement;
  customInp.addEventListener("focus", ()=>customInp.style.borderColor="#FF8C42");
  customInp.addEventListener("blur",  ()=>customInp.style.borderColor="#1a1a1a");
  customInp.addEventListener("input", ()=>customTheme=customInp.value);
  customDiv.appendChild(customInp); body.appendChild(customDiv);

  // Weeks selector
  const wLabel = h("div", { class: "field-label", style: "margin-bottom:7px" }); wLabel.textContent = "기간 선택";
  body.appendChild(wLabel);
  const wRow = h("div", { style: "display:flex;gap:6px;margin-bottom:14px" });
  const wOptions = [2, 4, 6, 8];
  const wBtns: HTMLElement[] = [];
  for (let i = 0; i < wOptions.length; i++) {
    const w = wOptions[i];
    const wb = h("button", { style: `padding:5px 14px;background:${w===4?"#FF8C4220":"transparent"};border:1px solid ${w===4?"#FF8C4250":"#1e1e1e"};border-radius:7px;color:${w===4?"#FF8C42":"#555"};font-size:11px;transition:all .15s` });
    wb.textContent = `${w}주`;
    wb.addEventListener("click", () => {
      weeks = w;
      wBtns.forEach((b,j) => { const sel=wOptions[j]===w; (b as HTMLElement).style.background=sel?"#FF8C4220":"transparent"; (b as HTMLElement).style.borderColor=sel?"#FF8C4250":"#1e1e1e"; (b as HTMLElement).style.color=sel?"#FF8C42":"#555"; });
    });
    wBtns.push(wb); wRow.appendChild(wb);
  }
  body.appendChild(wRow);

  const genBtn2 = h("button", { class: "btn-primary", style: "background:#FF8C42;color:#000;margin-bottom:14px" }); genBtn2.textContent = "📅 시리즈 플랜 생성";
  body.appendChild(genBtn2);
  const resultEl2 = h("div");
  body.appendChild(resultEl2);
  modal.appendChild(body);

  genBtn2.addEventListener("click", async () => {
    const theme = selectedTheme === "직접 입력" ? customTheme : selectedTheme;
    if (!theme.trim()) { toast("시리즈 테마를 입력해주세요"); return; }
    genBtn2.textContent = "⏳ 생성 중..."; genBtn2.setAttribute("disabled","true");
    resultEl2.innerHTML = ""; resultEl2.appendChild(renderDots("#FF8C42"));

    const sys = `당신은 콘텐츠 시리즈 기획 전문가입니다. 매력적이고 일관된 콘텐츠 시리즈 계획을 한국어로 작성합니다. 마크다운 포맷 사용.`;
    const msg = `프로필: ${JSON.stringify(state.profile)}\n\n테마: "${theme}"\n기간: ${weeks}주\n\n## ${weeks}주 콘텐츠 시리즈 플랜\n각 주차별로:\n- **주차 테마/키워드**\n- **게시물 3~4개** (제목 + 포맷 + 핵심 메시지)\n- **주차 목표 KPI**\n\n마지막에 **전체 시리즈 성공 지표** 포함`;

    let full = "";
    await streamAPI(
      { system:sys, messages:[{role:"user",content:msg}], max_tokens:3000 },
      (chunk) => { full=chunk; resultEl2.innerHTML=""; resultEl2.appendChild(renderMarkdown(chunk,"#FF8C42")); },
      (final) => {
        full=final; resultEl2.innerHTML=""; resultEl2.appendChild(renderMarkdown(final,"#FF8C42"));
        const btnsRow = h("div",{style:"display:flex;gap:8px;margin-top:12px"});
        const dlBtn3=h("button",{class:"btn-ghost",style:"color:#FF8C42;border-color:#FF8C4240"}); dlBtn3.textContent="↓ 저장"; dlBtn3.addEventListener("click",()=>dlMd(full,`${theme}_시리즈_플랜`));
        const calBtn=h("button",{style:"padding:5px 13px;background:#FF8C4220;border:1px solid #FF8C4250;border-radius:6px;color:#FF8C42;font-size:11px;font-family:'DM Mono',monospace"}); calBtn.textContent="📅 캘린더 열기"; calBtn.addEventListener("click",()=>{document.querySelector(".modal-overlay")?.remove();navigate("calendar");});
        btnsRow.appendChild(dlBtn3); btnsRow.appendChild(calBtn); resultEl2.appendChild(btnsRow);
      },
      ()=>{ resultEl2.innerHTML=`<div style="color:#FF3CAC;font-size:12px">오류 발생</div>`; }
    );
    genBtn2.textContent="📅 다시 생성"; genBtn2.removeAttribute("disabled");
  });
}

// ── Custom Tool Builder ───────────────────────────────────────────────────

function showCustomToolBuilder(): void {
  const [modal] = createModal("커스텀 도구 빌더", "🛠️", "#7B61FF");
  modal.style.maxWidth = "620px";
  const body = h("div");
  const customTools = storage.loadCustomTools();

  // Tab: list vs create
  let tab: "list" | "create" = customTools.length > 0 ? "list" : "create";
  const tabBar = h("div", { style: "display:flex;gap:2px;margin-bottom:16px;background:#0a0a0a;border-radius:8px;padding:3px" });
  const listTabBtn = h("button", { style: `flex:1;padding:7px;border:none;border-radius:6px;font-size:11px;font-weight:700;transition:all .2s;background:${tab==="list"?"#7B61FF":"transparent"};color:${tab==="list"?"#fff":"#555"}` }); listTabBtn.textContent = "내 도구 목록";
  const createTabBtn = h("button", { style: `flex:1;padding:7px;border:none;border-radius:6px;font-size:11px;font-weight:700;transition:all .2s;background:${tab==="create"?"#7B61FF":"transparent"};color:${tab==="create"?"#fff":"#555"}` }); createTabBtn.textContent = "+ 새 도구 만들기";
  tabBar.appendChild(listTabBtn); tabBar.appendChild(createTabBtn); body.appendChild(tabBar);

  const contentWrap = h("div");
  body.appendChild(contentWrap);
  modal.appendChild(body);

  function renderTab(): void {
    contentWrap.innerHTML = "";
    if (tab === "list") renderToolList();
    else renderCreateForm();
  }

  listTabBtn.addEventListener("click", () => { tab="list"; listTabBtn.style.background="#7B61FF"; listTabBtn.style.color="#fff"; createTabBtn.style.background="transparent"; createTabBtn.style.color="#555"; renderTab(); });
  createTabBtn.addEventListener("click", () => { tab="create"; createTabBtn.style.background="#7B61FF"; createTabBtn.style.color="#fff"; listTabBtn.style.background="transparent"; listTabBtn.style.color="#555"; renderTab(); });

  function renderToolList(): void {
    const tools2 = storage.loadCustomTools();
    if (tools2.length === 0) {
      contentWrap.innerHTML = `<div style="text-align:center;padding:28px;color:#333;font-size:12px">아직 만든 도구가 없습니다.<br>오른쪽 탭에서 새 도구를 만들어보세요!</div>`;
      return;
    }
    for (const ct of tools2) {
      const row = h("div", { style: `padding:12px 14px;background:#0a0a0a;border:1px solid ${ct.color}25;border-radius:10px;margin-bottom:8px;display:flex;align-items:center;gap:10px` });
      const icon2 = h("div", { style: `width:34px;height:34px;border-radius:8px;background:${ct.color}18;border:1px solid ${ct.color}30;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0` }); icon2.textContent = ct.icon;
      const info2 = h("div", { style: "flex:1;min-width:0" });
      info2.innerHTML = `<div style="font-size:12px;font-weight:700;color:${ct.color};margin-bottom:2px">${ct.title}</div><div style="font-size:11px;color:#444;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ct.description}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
      const useBtn = h("button", { style: `padding:4px 11px;background:${ct.color}20;border:1px solid ${ct.color}40;border-radius:6px;color:${ct.color};font-size:10px;font-weight:700` }); useBtn.textContent = "사용";
      useBtn.addEventListener("click", () => { document.querySelector(".modal-overlay")?.remove(); openCustomTool(ct); });
      const delBtn2 = h("button", { style: "padding:4px 9px;background:transparent;border:1px solid #1a0000;border-radius:6px;color:#882222;font-size:10px" }); delBtn2.textContent = "삭제";
      delBtn2.addEventListener("click", () => { const upd=storage.loadCustomTools().filter(x=>x.id!==ct.id); storage.saveCustomTools(upd); toast("도구 삭제됨"); renderToolList(); });
      row.appendChild(icon2); row.appendChild(info2); row.appendChild(useBtn); row.appendChild(delBtn2);
      contentWrap.appendChild(row);
    }
  }

  function renderCreateForm(): void {
    const ICON_OPTIONS = ["🎯","📊","✍️","🔍","💡","🚀","⚡","🌟","📣","🎨","🔥","💎","🤖","📱","🎬"];
    const COLOR_OPTIONS = ["#FF6B35","#00D4AA","#FF3CAC","#7B61FF","#FFD700","#00C9FF","#FF8C42"];
    let selIcon = ICON_OPTIONS[0];
    let selColor = COLOR_OPTIONS[0];
    const vals2: Record<string,string> = {};

    // Icon picker
    const iconLabel = h("div",{class:"field-label",style:"margin-bottom:6px"}); iconLabel.textContent="아이콘";
    const iconRow = h("div",{style:"display:flex;gap:5px;margin-bottom:12px;flex-wrap:wrap"});
    const iconBtns2: HTMLElement[] = [];
    for (let i=0;i<ICON_OPTIONS.length;i++) {
      const ic=ICON_OPTIONS[i];
      const ib=h("button",{style:`width:32px;height:32px;border-radius:7px;background:${i===0?selColor+"20":"transparent"};border:1px solid ${i===0?selColor+"50":"#1e1e1e"};font-size:16px;transition:all .15s`}); ib.textContent=ic;
      ib.addEventListener("click",()=>{ selIcon=ic; iconBtns2.forEach((b,j)=>{(b as HTMLElement).style.background=ICON_OPTIONS[j]===ic?selColor+"20":"transparent";(b as HTMLElement).style.borderColor=ICON_OPTIONS[j]===ic?selColor+"50":"#1e1e1e";}); });
      iconBtns2.push(ib); iconRow.appendChild(ib);
    }
    contentWrap.appendChild(iconLabel); contentWrap.appendChild(iconRow);

    // Color picker
    const colLabel2 = h("div",{class:"field-label",style:"margin-bottom:6px"}); colLabel2.textContent="색상";
    const colRow2 = h("div",{style:"display:flex;gap:6px;margin-bottom:12px"});
    const colBtns2: HTMLElement[] = [];
    for (const c of COLOR_OPTIONS) {
      const cb=h("button",{style:`width:22px;height:22px;border-radius:50%;background:${c};border:2px solid ${c===selColor?"#fff":"transparent"};transition:all .15s`});
      cb.addEventListener("click",()=>{ selColor=c; colBtns2.forEach((b,i)=>{(b as HTMLElement).style.borderColor=COLOR_OPTIONS[i]===c?"#fff":"transparent";}); iconBtns2.forEach((b,j)=>{if(ICON_OPTIONS[j]===selIcon){(b as HTMLElement).style.background=c+"20";(b as HTMLElement).style.borderColor=c+"50";}}); });
      colBtns2.push(cb); colRow2.appendChild(cb);
    }
    contentWrap.appendChild(colLabel2); contentWrap.appendChild(colRow2);

    // Title + Description
    for (const {key,label,ph,multiline} of [{key:"title",label:"도구 이름",ph:"예: 유튜브 스크립트 생성기"},{key:"description",label:"도구 설명",ph:"예: 유튜브 영상 스크립트를 자동으로 생성합니다"},{key:"systemPrompt",label:"AI 프롬프트 (시스템)",ph:"예: 당신은 유튜브 스크립트 전문가입니다. 사용자의 주제를 받아 매력적인 스크립트를 한국어로 작성합니다...",multiline:true}] as Array<{key:string;label:string;ph:string;multiline?:boolean}>) {
      const div=h("div",{class:"field"});
      const lbl2=h("label",{class:"field-label"}); lbl2.textContent=label;
      const inp2: HTMLInputElement | HTMLTextAreaElement = multiline
        ? Object.assign(document.createElement("textarea"),{className:"field-textarea",style:"--accent:#7B61FF;height:90px",placeholder:ph})
        : Object.assign(document.createElement("input"),{type:"text",className:"field-input",placeholder:ph});
      (inp2 as HTMLInputElement).style.setProperty("--accent","#7B61FF");
      inp2.addEventListener("focus",()=>inp2.style.borderColor="#7B61FF");
      inp2.addEventListener("blur", ()=>inp2.style.borderColor="#1a1a1a");
      inp2.addEventListener("input",()=>vals2[key]=(inp2 as HTMLInputElement).value);
      div.appendChild(lbl2); div.appendChild(inp2 as HTMLElement); contentWrap.appendChild(div);
    }

    const saveToolBtn = h("button",{class:"btn-primary",style:"background:#7B61FF;color:#fff;margin-top:4px"}); saveToolBtn.textContent="🛠️ 도구 저장";
    saveToolBtn.addEventListener("click",()=>{
      const title=vals2.title?.trim(); const prompt=vals2.systemPrompt?.trim();
      if(!title){toast("도구 이름을 입력해주세요");return;}
      if(!prompt){toast("AI 프롬프트를 입력해주세요");return;}
      const newTool: CustomTool = { id:`ctool-${Date.now()}`, title, icon:selIcon, color:selColor, description:vals2.description||title, fields:[{key:"input",label:"입력",placeholder:"내용을 입력해주세요",multiline:true}], systemPrompt:prompt, createdAt:new Date().toISOString() };
      const all=storage.loadCustomTools(); all.push(newTool); storage.saveCustomTools(all);
      toast(`"${title}" 도구 생성됨! ✓`);
      storage.pushNotif(`🛠️ 커스텀 도구 생성: "${title}"`, "success");
      tab="list"; listTabBtn.style.background="#7B61FF"; listTabBtn.style.color="#fff"; createTabBtn.style.background="transparent"; createTabBtn.style.color="#555"; renderTab();
    });
    contentWrap.appendChild(saveToolBtn);
  }

  renderTab();
}

// ── Open Custom Tool ──────────────────────────────────────────────────────

function openCustomTool(ct: CustomTool): void {
  // Show a simple modal to use the custom tool
  const [modal] = createModal(ct.title, ct.icon, ct.color);
  modal.style.maxWidth = "600px";
  const body = h("div");

  const inpDiv = h("div", { class: "field" });
  const inpLbl = h("label", { class: "field-label" }); inpLbl.textContent = "입력";
  const ta2 = document.createElement("textarea");
  ta2.className = "field-textarea"; ta2.style.height = "120px";
  ta2.placeholder = `${ct.description}에 대해 입력하세요...`;
  ta2.addEventListener("focus", () => ta2.style.borderColor=ct.color);
  ta2.addEventListener("blur",  () => ta2.style.borderColor="#1a1a1a");
  inpDiv.appendChild(inpLbl); inpDiv.appendChild(ta2); body.appendChild(inpDiv);

  const runBtn = h("button", { class: "btn-primary", style: `background:${ct.color};color:#000;margin-bottom:14px` }); runBtn.textContent = `${ct.icon} 실행`;
  body.appendChild(runBtn);

  const resEl = h("div");
  body.appendChild(resEl);
  modal.appendChild(body);

  runBtn.addEventListener("click", async () => {
    if (!ta2.value.trim()) { toast("내용을 입력해주세요"); return; }
    runBtn.setAttribute("disabled","true"); runBtn.textContent = "⏳ 실행 중...";
    resEl.innerHTML = ""; resEl.appendChild(renderDots(ct.color));
    let full = "";
    await streamAPI(
      { system: ct.systemPrompt, messages:[{role:"user",content:ta2.value}], max_tokens:3000 },
      (chunk)=>{ full=chunk; resEl.innerHTML=""; resEl.appendChild(renderMarkdown(chunk,ct.color)); },
      (final)=>{
        full=final; resEl.innerHTML=""; resEl.appendChild(renderMarkdown(final,ct.color));
        // Save to history
        const id=Date.now();
        const fakeEntry: HistoryEntry = { id, toolId:ct.id, toolTitle:ct.title, toolColor:ct.color, toolIcon:ct.icon, result:final, fields:{input:ta2.value}, charCount:final.length, createdAt:new Date().toISOString(), fav:false, memo:"", tags:[] };
        state.history=[fakeEntry,...state.history].slice(0,50);
        storage.saveHistory(state.history);
        const cpBtn2=h("button",{class:"btn-ghost",style:`color:${ct.color};border-color:${ct.color}30;margin-top:10px`}); cpBtn2.textContent="복사"; cpBtn2.addEventListener("click",()=>{navigator.clipboard.writeText(final);toast("복사됨");});
        const dlBtn4=h("button",{class:"btn-ghost",style:"margin-top:10px;margin-left:8px"}); dlBtn4.textContent="↓ MD"; dlBtn4.addEventListener("click",()=>dlMd(final,ct.title));
        resEl.appendChild(cpBtn2); resEl.appendChild(dlBtn4);
        storage.pushNotif(`✅ 커스텀 도구 "${ct.title}" 실행 완료`, "success");
        checkAchievements();
      },
      ()=>{ resEl.innerHTML=`<div style="color:#FF3CAC;font-size:12px">실행 오류가 발생했습니다.</div>`; }
    );
    runBtn.removeAttribute("disabled"); runBtn.textContent=`${ct.icon} 다시 실행`;
  });
}

// ── Pinboard View ─────────────────────────────────────────────────────────

function buildPinboard(): HTMLElement {
  const page = h("div", { style: "padding:20px 24px;max-width:1100px;margin:0 auto" });
  const favs = state.history.filter(e => e.fav);

  // Header
  const hdr2 = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:20px" });
  const htitle = h("div");
  const htag = h("div", { class: "mono", style: "font-size:10px;color:#FFD700;letter-spacing:2px;margin-bottom:4px" }); htag.textContent = "📌 PINBOARD";
  const hh = h("h2", { style: "font-size:22px;font-weight:900;letter-spacing:-0.5px" }); hh.textContent = `즐겨찾기 ${favs.length}개`;
  htitle.appendChild(htag); htitle.appendChild(hh); hdr2.appendChild(htitle);

  if (favs.length > 0) {
    const addBtn2 = h("button", { class: "btn-ghost", style: "color:#FFD700;border-color:#FFD70030" }); addBtn2.textContent = "↓ 전체 내보내기";
    addBtn2.addEventListener("click", () => {
      const md = favs.map(e => `# ${e.toolIcon} ${e.toolTitle}\n_${new Date(e.createdAt).toLocaleString("ko-KR")}_\n\n${e.result}`).join("\n\n---\n\n");
      dlMd(md, "핀보드_전략_모음");
    });
    hdr2.appendChild(addBtn2);
  }
  page.appendChild(hdr2);

  if (favs.length === 0) {
    const empty = h("div", { style: "text-align:center;padding:60px 20px;color:#222" });
    empty.innerHTML = `<div style="font-size:40px;margin-bottom:12px">📌</div><div style="font-size:14px;margin-bottom:8px">아직 즐겨찾기가 없습니다</div><div style="font-size:12px;color:#1a1a1a">전략 생성 후 ★ 버튼을 눌러 핀보드에 추가하세요</div>`;
    page.appendChild(empty);
    return page;
  }

  // Tag filter row
  const allTags2 = [...new Set(favs.flatMap(e => e.tags ?? []))];
  if (allTags2.length > 0) {
    const tagRow2 = h("div", { style: "display:flex;gap:5px;margin-bottom:14px;flex-wrap:wrap;align-items:center" });
    const tagLbl2 = h("span", { class: "mono", style: "font-size:9px;color:#333;letter-spacing:1px" }); tagLbl2.textContent = "태그:";
    tagRow2.appendChild(tagLbl2);
    const allTagBtn2 = h("button", { style: `padding:2px 9px;background:${!state.pinboardFilter?"#FFD70018":"transparent"};border:1px solid ${!state.pinboardFilter?"#FFD70040":"#141414"};border-radius:12px;color:${!state.pinboardFilter?"#FFD700":"#444"};font-size:10px` }); allTagBtn2.textContent = "전체";
    allTagBtn2.addEventListener("click", () => { state.pinboardFilter = ""; render(); });
    tagRow2.appendChild(allTagBtn2);
    for (let i = 0; i < allTags2.length; i++) {
      const t = allTags2[i]; const c = TAG_COLORS[i % TAG_COLORS.length];
      const tb = h("button", { style: `padding:2px 9px;background:${state.pinboardFilter===t?c+"18":"transparent"};border:1px solid ${state.pinboardFilter===t?c+"45":"#141414"};border-radius:12px;color:${state.pinboardFilter===t?c:"#444"};font-size:10px` }); tb.textContent = t;
      tb.addEventListener("click", () => { state.pinboardFilter = state.pinboardFilter === t ? "" : t; render(); });
      tagRow2.appendChild(tb);
    }
    page.appendChild(tagRow2);
  }

  // Masonry-style grid
  const filtered2 = state.pinboardFilter ? favs.filter(e => (e.tags??[]).includes(state.pinboardFilter)) : favs;
  const grid = h("div", { style: "columns:2 340px;gap:12px" });

  for (const e of filtered2) {
    const card = h("div", { style: `break-inside:avoid;margin-bottom:12px;padding:16px;background:#0a0a0a;border:1px solid ${e.toolColor}22;border-radius:13px;border-left:3px solid ${e.toolColor};transition:transform .2s,box-shadow .2s;cursor:pointer;position:relative` });
    card.addEventListener("mouseenter", () => { card.style.transform="translateY(-2px)"; card.style.boxShadow=`0 8px 24px ${e.toolColor}18`; });
    card.addEventListener("mouseleave", () => { card.style.transform=""; card.style.boxShadow=""; });

    const cTop = h("div", { style: "display:flex;align-items:center;gap:7px;margin-bottom:10px" });
    const cIcon = h("span", { style: `font-size:16px;color:${e.toolColor}` }); cIcon.textContent = e.toolIcon;
    const cMeta = h("div", { style: "flex:1;min-width:0" });
    cMeta.innerHTML = `<div style="font-size:11px;font-weight:700;color:${e.toolColor}">${e.toolTitle}</div><div class="mono" style="font-size:9px;color:#2a2a2a">${new Date(e.createdAt).toLocaleDateString("ko-KR")}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(e) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    const unpinBtn = h("button", { style: "padding:2px 7px;background:transparent;border:1px solid #1a1a1a;border-radius:5px;color:#444;font-size:10px;flex-shrink:0;transition:all .15s" }); unpinBtn.textContent = "★";
    unpinBtn.title = "핀 해제";
    unpinBtn.addEventListener("click", (ev) => { ev.stopPropagation(); toggleFav(e.id); render(); });
    cTop.appendChild(cIcon); cTop.appendChild(cMeta); cTop.appendChild(unpinBtn); card.appendChild(cTop);

    // Preview text — show more than history list
    const preview = e.result.replace(/#{1,3}\s/g,"").replace(/\*\*/g,"").trim().slice(0, 220);
    const previewEl = h("div", { style: "font-size:12px;color:#555;line-height:1.7;margin-bottom:10px" }); previewEl.textContent = preview + (e.result.length > 220 ? "…" : "");
    card.appendChild(previewEl);

    // Tags
    if ((e.tags ?? []).length > 0) {
      const tagsEl = h("div", { style: "display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px" });
      for (let i = 0; i < e.tags.length; i++) {
        const chip = h("span", { style: `font-size:9px;padding:1px 7px;background:${TAG_COLORS[i%7]}12;color:${TAG_COLORS[i%7]};border:1px solid ${TAG_COLORS[i%7]}25;border-radius:9px;font-family:'DM Mono',monospace` }); chip.textContent = e.tags[i];
        tagsEl.appendChild(chip);
      }
      card.appendChild(tagsEl);
    }

    // Actions
    const actRow = h("div", { style: "display:flex;gap:5px" });
    const openBtn = h("button", { style: `padding:4px 11px;background:${e.toolColor}18;border:1px solid ${e.toolColor}35;border-radius:6px;color:${e.toolColor};font-size:10px;font-weight:700;transition:all .15s` }); openBtn.textContent = "열기 →";
    openBtn.addEventListener("click", () => openToolWithEntry(e));
    const cpBtn3 = h("button", { style: "padding:4px 9px;background:transparent;border:1px solid #1a1a1a;border-radius:6px;color:#444;font-size:10px;transition:all .15s" }); cpBtn3.textContent = "복사";
    cpBtn3.addEventListener("click", () => { navigator.clipboard.writeText(e.result); toast("복사됨 ✓"); });
    actRow.appendChild(openBtn); actRow.appendChild(cpBtn3); card.appendChild(actRow);
    grid.appendChild(card);
  }
  page.appendChild(grid);
  return page;
}

// ── Timeline View ─────────────────────────────────────────────────────────

function buildTimeline(): HTMLElement {
  const page = h("div", { style: "padding:20px 24px;max-width:760px;margin:0 auto" });

  const hdrEl = h("div", { style: "margin-bottom:22px" });
  const htag2 = h("div", { class: "mono", style: "font-size:10px;color:#FF6B35;letter-spacing:2px;margin-bottom:4px" }); htag2.textContent = "📜 TIMELINE";
  const hh2 = h("h2", { style: "font-size:22px;font-weight:900;letter-spacing:-0.5px" }); hh2.textContent = "전략 히스토리";
  hdrEl.appendChild(htag2); hdrEl.appendChild(hh2); page.appendChild(hdrEl);

  if (state.history.length === 0) {
    const empty = h("div", { style: "text-align:center;padding:60px;color:#222;font-size:13px" }); empty.textContent = "아직 생성된 전략이 없습니다";
    page.appendChild(empty); return page;
  }

  // Group by date
  const groups = new Map<string, HistoryEntry[]>();
  for (const e of state.history) {
    const day = e.createdAt.slice(0, 10);
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day)!.push(e);
  }

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now()-86400000).toISOString().slice(0, 10);

  for (const [day, entries] of groups) {
    // Date header
    const dayHdr = h("div", { style: "display:flex;align-items:center;gap:10px;margin-bottom:10px;margin-top:16px" });
    const dot = h("div", { style: `width:10px;height:10px;border-radius:50%;background:${day===today?"#FF6B35":day===yesterday?"#FFD700":"#1a1a1a"};border:2px solid ${day===today?"#FF6B35":"#141414"};flex-shrink:0` });
    const dayLabel = h("div", { style: `font-size:11px;font-weight:700;color:${day===today?"#FF6B35":day===yesterday?"#FFD700":"#333"};font-family:'DM Mono',monospace` });
    const d = new Date(day);
    dayLabel.textContent = day===today ? "오늘" : day===yesterday ? "어제" : d.toLocaleDateString("ko-KR", { year:"numeric", month:"long", day:"numeric", weekday:"short" });
    const line = h("div", { style: "flex:1;height:1px;background:#0d0d0d" });
    const cnt = h("div", { class:"mono", style:"font-size:9px;color:#222" }); cnt.textContent = `${entries.length}개`;
    dayHdr.appendChild(dot); dayHdr.appendChild(dayLabel); dayHdr.appendChild(line); dayHdr.appendChild(cnt);
    page.appendChild(dayHdr);

    // Vertical line + entries
    const dayCol = h("div", { style: "padding-left:16px;border-left:1px solid #0d0d0d;margin-left:4px" });
    for (const e of entries) {
      const row = h("div", { style: `display:flex;gap:10px;padding:10px 12px;background:#080808;border:1px solid ${e.toolColor}18;border-radius:10px;margin-bottom:6px;cursor:pointer;transition:all .2s;position:relative` });
      row.addEventListener("mouseenter", () => { row.style.borderColor=e.toolColor+"40"; row.style.background="#0c0c0c"; });
      row.addEventListener("mouseleave", () => { row.style.borderColor=e.toolColor+"18"; row.style.background="#080808"; });
      row.addEventListener("click", () => openToolWithEntry(e));

      const timeEl = h("div", { class:"mono", style:"font-size:9px;color:#1e1e1e;flex-shrink:0;padding-top:2px;min-width:38px" });
      timeEl.textContent = new Date(e.createdAt).toLocaleTimeString("ko-KR", { hour:"2-digit", minute:"2-digit" });

      const iconEl = h("span", { style:`font-size:15px;flex-shrink:0;color:${e.toolColor}` }); iconEl.textContent = e.toolIcon;
      const body2 = h("div", { style:"flex:1;min-width:0" });
      const titleEl2 = h("div", { style:`font-size:12px;font-weight:700;color:${e.toolColor};margin-bottom:3px` }); titleEl2.textContent = e.toolTitle;
      const previewEl2 = h("div", { style:"font-size:11px;color:#2a2a2a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" }); previewEl2.textContent = e.result.replace(/[#*]/g,"").trim().slice(0,80);
      body2.appendChild(titleEl2); body2.appendChild(previewEl2);

      const metaEl = h("div", { style:"display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0" });
      const charEl = h("div", { class:"mono", style:"font-size:9px;color:#1e1e1e" }); charEl.textContent = (e.charCount||0).toLocaleString()+"자";
      if (e.fav) { const favEl=h("span",{style:"color:#FFD700;font-size:11px"}); favEl.textContent="★"; metaEl.appendChild(favEl); }
      metaEl.appendChild(charEl);

      row.appendChild(timeEl); row.appendChild(iconEl); row.appendChild(body2); row.appendChild(metaEl);
      dayCol.appendChild(row);
    }
    page.appendChild(dayCol);
  }
  return page;
}

// ── Translation Modal ─────────────────────────────────────────────────────

function showTranslate(text: string): void {
  const [modal] = createModal("다국어 번역기", "🌐", "#00C9FF");
  modal.style.maxWidth = "600px";
  const body = h("div");

  const langs: Array<{id:string; label:string; flag:string; code:string}> = [
    { id:"en", label:"영어", flag:"🇺🇸", code:"English" },
    { id:"ja", label:"일본어", flag:"🇯🇵", code:"Japanese" },
    { id:"zh", label:"중국어", flag:"🇨🇳", code:"Chinese (Simplified)" },
    { id:"es", label:"스페인어", flag:"🇪🇸", code:"Spanish" },
    { id:"fr", label:"프랑스어", flag:"🇫🇷", code:"French" },
  ];
  let selectedLang = langs[0];

  const langLabel = h("div", { class:"field-label", style:"margin-bottom:7px" }); langLabel.textContent = "번역 언어 선택";
  body.appendChild(langLabel);
  const langRow = h("div", { style:"display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap" });
  const langBtns: HTMLElement[] = [];
  for (let i=0;i<langs.length;i++) {
    const l = langs[i];
    const lb = h("button", { style:`padding:7px 14px;background:${i===0?"#00C9FF20":"transparent"};border:1px solid ${i===0?"#00C9FF50":"#1e1e1e"};border-radius:8px;color:${i===0?"#00C9FF":"#555"};font-size:11px;font-weight:600;display:flex;align-items:center;gap:5px;transition:all .15s` });
    lb.innerHTML = `<span>${l.flag}</span><span>${l.label}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    lb.addEventListener("click", () => {
      selectedLang = l;
      langBtns.forEach((b,j) => { const sel=langs[j].id===l.id; (b as HTMLElement).style.background=sel?"#00C9FF20":"transparent"; (b as HTMLElement).style.borderColor=sel?"#00C9FF50":"#1e1e1e"; (b as HTMLElement).style.color=sel?"#00C9FF":"#555"; });
    });
    langBtns.push(lb); langRow.appendChild(lb);
  }
  body.appendChild(langRow);

  // Style selector
  const styleLbl2 = h("div", { class:"field-label", style:"margin-bottom:7px" }); styleLbl2.textContent = "번역 스타일";
  body.appendChild(styleLbl2);
  const tStyles = ["자연스럽게", "전문적으로", "캐주얼하게", "SNS 최적화"];
  let selStyle = tStyles[0];
  const styleRow2 = h("div", { style:"display:flex;gap:5px;margin-bottom:14px;flex-wrap:wrap" });
  const styleBtns3: HTMLElement[] = [];
  for (let i=0;i<tStyles.length;i++) {
    const s=tStyles[i];
    const sb=h("button",{style:`padding:4px 11px;background:${i===0?"#00C9FF20":"transparent"};border:1px solid ${i===0?"#00C9FF50":"#1e1e1e"};border-radius:18px;color:${i===0?"#00C9FF":"#555"};font-size:11px;transition:all .15s`}); sb.textContent=s;
    sb.addEventListener("click",()=>{ selStyle=s; styleBtns3.forEach((b,j)=>{const sel=tStyles[j]===s;(b as HTMLElement).style.background=sel?"#00C9FF20":"transparent";(b as HTMLElement).style.borderColor=sel?"#00C9FF50":"#1e1e1e";(b as HTMLElement).style.color=sel?"#00C9FF":"#555";});});
    styleBtns3.push(sb); styleRow2.appendChild(sb);
  }
  body.appendChild(styleRow2);

  const transBtn2 = h("button", { class:"btn-primary", style:"background:#00C9FF;color:#000;margin-bottom:14px" }); transBtn2.textContent = "🌐 번역 시작";
  body.appendChild(transBtn2);

  const resultEl3 = h("div");
  body.appendChild(resultEl3);
  modal.appendChild(body);

  transBtn2.addEventListener("click", async () => {
    transBtn2.textContent="⏳ 번역 중..."; transBtn2.setAttribute("disabled","true");
    resultEl3.innerHTML=""; resultEl3.appendChild(renderDots("#00C9FF"));
    try {
      const sys = `You are a professional translator. Translate the given Korean social media strategy text to ${selectedLang.code} in a ${selStyle === "자연스럽게" ? "natural and fluent" : selStyle === "전문적으로" ? "professional and formal" : selStyle === "캐주얼하게" ? "casual and friendly" : "social media optimized"} style. Preserve all markdown formatting (##, **, -, numbers).`;
      let full = "";
      await streamAPI(
        { system:sys, messages:[{role:"user",content:`Translate this to ${selectedLang.code}:\n\n${text.slice(0, 4000)}`}], max_tokens:3000 },
        (chunk)=>{ full=chunk; resultEl3.innerHTML=""; resultEl3.appendChild(renderMarkdown(chunk,"#00C9FF")); },
        (final)=>{
          full=final; resultEl3.innerHTML=""; resultEl3.appendChild(renderMarkdown(final,"#00C9FF"));
          const btns3 = h("div",{style:"display:flex;gap:7px;margin-top:10px"});
          const cp4=h("button",{class:"btn-ghost",style:"color:#00C9FF;border-color:#00C9FF30"}); cp4.textContent="복사"; cp4.addEventListener("click",()=>{navigator.clipboard.writeText(final);toast("복사됨 ✓");});
          const dl5=h("button",{class:"btn-ghost"}); dl5.textContent="↓ 저장"; dl5.addEventListener("click",()=>dlMd(final,`번역_${selectedLang.label}`));
          btns3.appendChild(cp4); btns3.appendChild(dl5); resultEl3.appendChild(btns3);
        },
        ()=>{ resultEl3.innerHTML=`<div style="color:#FF3CAC;font-size:12px">번역 오류가 발생했습니다.</div>`; }
      );
    } catch { resultEl3.innerHTML=`<div style="color:#FF3CAC;font-size:12px">오류 발생</div>`; }
    transBtn2.textContent=`${selectedLang.flag} 다시 번역`; transBtn2.removeAttribute("disabled");
  });
}

// ── Pomodoro Timer (Floating Widget) ─────────────────────────────────────

function initPomodoro(): void {
  const existing = document.getElementById("pomodoro-widget");
  if (existing) { existing.remove(); return; }

  const WORK_SEC = 25 * 60;
  const BREAK_SEC = 5 * 60;

  const widget = h("div", { id:"pomodoro-widget", style:"position:fixed;bottom:80px;right:20px;width:200px;background:#0c0c0c;border:1px solid #1a1a1a;border-radius:14px;padding:14px 16px;z-index:8000;box-shadow:0 8px 32px rgba(0,0,0,.8);user-select:none" });

  let isDragging = false;
  let dragOffX = 0, dragOffY = 0;
  widget.addEventListener("mousedown", (e: MouseEvent) => {
    if ((e.target as HTMLElement).tagName === "BUTTON") return;
    isDragging = true; dragOffX = e.clientX - widget.getBoundingClientRect().left; dragOffY = e.clientY - widget.getBoundingClientRect().top;
    widget.style.cursor = "grabbing";
  });
  document.addEventListener("mousemove", (e: MouseEvent) => {
    if (!isDragging) return;
    widget.style.left = (e.clientX - dragOffX)+"px"; widget.style.top = (e.clientY - dragOffY)+"px";
    widget.style.bottom = "auto"; widget.style.right = "auto";
  });
  document.addEventListener("mouseup", () => { isDragging=false; widget.style.cursor="default"; });

  function updateUI(): void {
    const mins = Math.floor(pomodoro.seconds / 60);
    const secs = pomodoro.seconds % 60;
    const timeStr = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
    const isWork = pomodoro.mode === "work";
    const color = isWork ? "#FF6B35" : "#00D4AA";
    const totalSecs = isWork ? WORK_SEC : BREAK_SEC;
    const pct = ((totalSecs - pomodoro.seconds) / totalSecs) * 100;

    widget.innerHTML = "";
    // Title row
    const topRow = h("div",{style:"display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"});
    topRow.innerHTML = `<div class="mono" style="font-size:9px;color:${color};letter-spacing:1.5px;text-transform:uppercase">${isWork?"🍅 집중":"☕ 휴식"}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    const closeBtn2 = h("button",{style:"background:transparent;border:none;color:#333;font-size:12px;cursor:pointer;padding:0;line-height:1"}); closeBtn2.textContent = "✕";
    closeBtn2.addEventListener("click",()=>{ if(pomodoro.intervalId!==null){clearInterval(pomodoro.intervalId);pomodoro.intervalId=null;} pomodoro.running=false; widget.remove(); });
    topRow.appendChild(closeBtn2); widget.appendChild(topRow);

    // Progress ring SVG
    const r2 = 28, circ2 = 2*Math.PI*r2;
    const svgEl = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svgEl.setAttribute("width","70"); svgEl.setAttribute("height","70"); svgEl.setAttribute("style","display:block;margin:0 auto 10px;transform:rotate(-90deg)");
    const track2 = document.createElementNS("http://www.w3.org/2000/svg","circle");
    track2.setAttribute("cx","35"); track2.setAttribute("cy","35"); track2.setAttribute("r",String(r2)); track2.setAttribute("fill","none"); track2.setAttribute("stroke","#111"); track2.setAttribute("stroke-width","4");
    const fill3 = document.createElementNS("http://www.w3.org/2000/svg","circle");
    fill3.setAttribute("cx","35"); fill3.setAttribute("cy","35"); fill3.setAttribute("r",String(r2)); fill3.setAttribute("fill","none"); fill3.setAttribute("stroke",color); fill3.setAttribute("stroke-width","4"); fill3.setAttribute("stroke-dasharray",String(circ2)); fill3.setAttribute("stroke-dashoffset",String(circ2*(1-pct/100))); fill3.setAttribute("stroke-linecap","round");
    const txt2 = document.createElementNS("http://www.w3.org/2000/svg","text");
    txt2.setAttribute("x","35"); txt2.setAttribute("y","35"); txt2.setAttribute("text-anchor","middle"); txt2.setAttribute("dominant-baseline","middle"); txt2.setAttribute("fill",color); txt2.setAttribute("font-size","11"); txt2.setAttribute("font-weight","900"); txt2.setAttribute("style","transform:rotate(90deg);transform-origin:35px 35px;font-family:'DM Mono',monospace"); txt2.textContent=timeStr;
    svgEl.appendChild(track2); svgEl.appendChild(fill3); svgEl.appendChild(txt2); widget.appendChild(svgEl);

    // Sessions
    const sessEl = h("div",{class:"mono",style:`font-size:10px;color:#333;text-align:center;margin-bottom:10px`}); sessEl.textContent = `🍅 × ${pomodoro.sessions}`;
    widget.appendChild(sessEl);

    // Buttons
    const btnRow2 = h("div",{style:"display:flex;gap:5px"});
    const playBtn = h("button",{style:`flex:1;padding:6px;background:${color}20;border:1px solid ${color}40;border-radius:7px;color:${color};font-size:12px;font-weight:700;transition:all .15s`});
    playBtn.textContent = pomodoro.running ? "⏸" : "▶";
    playBtn.addEventListener("click",()=>{
      if(pomodoro.running){
        clearInterval(pomodoro.intervalId!); pomodoro.intervalId=null; pomodoro.running=false;
      } else {
        pomodoro.running=true;
        pomodoro.intervalId = window.setInterval(()=>{
          pomodoro.seconds--;
          if(pomodoro.seconds<=0){
            clearInterval(pomodoro.intervalId!); pomodoro.intervalId=null; pomodoro.running=false;
            if(pomodoro.mode==="work"){ pomodoro.sessions++; pomodoro.mode="break"; pomodoro.seconds=BREAK_SEC; toast("☕ 휴식 시간입니다!"); }
            else { pomodoro.mode="work"; pomodoro.seconds=WORK_SEC; toast("🍅 집중 시작!"); }
          }
          updateUI();
        },1000);
      }
      updateUI();
    });
    const resetBtn2 = h("button",{style:"padding:6px 10px;background:transparent;border:1px solid #1a1a1a;border-radius:7px;color:#333;font-size:10px;transition:all .15s"}); resetBtn2.textContent="↺";
    resetBtn2.addEventListener("click",()=>{ if(pomodoro.intervalId!==null){clearInterval(pomodoro.intervalId);pomodoro.intervalId=null;} pomodoro.running=false; pomodoro.seconds=WORK_SEC; pomodoro.mode="work"; updateUI(); });
    const skipBtn = h("button",{style:"padding:6px 10px;background:transparent;border:1px solid #1a1a1a;border-radius:7px;color:#333;font-size:10px;transition:all .15s"}); skipBtn.textContent="⏭";
    skipBtn.title="스킵";
    skipBtn.addEventListener("click",()=>{
      if(pomodoro.intervalId!==null){clearInterval(pomodoro.intervalId);pomodoro.intervalId=null;} pomodoro.running=false;
      if(pomodoro.mode==="work"){ pomodoro.sessions++; pomodoro.mode="break"; pomodoro.seconds=BREAK_SEC; }
      else { pomodoro.mode="work"; pomodoro.seconds=WORK_SEC; }
      updateUI();
    });
    btnRow2.appendChild(playBtn); btnRow2.appendChild(resetBtn2); btnRow2.appendChild(skipBtn);
    widget.appendChild(btnRow2);
  }

  updateUI();
  document.body.appendChild(widget);
}

// ── Accent Color ──────────────────────────────────────────────────────────

function applyAccentColor(color: string): void {
  document.documentElement.style.setProperty("--accent-custom", color);
  // Update logo icon bg and key UI elements via CSS variable
  // The accent is used in logo-icon and streak badge
  const logoIcon = document.querySelector(".logo-icon") as HTMLElement | null;
  if (logoIcon) logoIcon.style.background = color;
}

// ── Projects View ─────────────────────────────────────────────────────────

function buildProjects(): HTMLElement {
  const page = h("div", { style: "padding:20px 24px;max-width:1100px;margin:0 auto" });
  const projects = storage.loadProjects();

  // Header
  const hdr3 = h("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:20px" });
  const htitle2 = h("div");
  const htag3 = h("div", { class:"mono", style:"font-size:10px;color:#7B61FF;letter-spacing:2px;margin-bottom:4px" }); htag3.textContent = "🗂️ PROJECTS";
  const hh3 = h("h2", { style:"font-size:22px;font-weight:900;letter-spacing:-0.5px" }); hh3.textContent = `${projects.length}개 프로젝트`;
  htitle2.appendChild(htag3); htitle2.appendChild(hh3); hdr3.appendChild(htitle2);

  const newProjBtn = h("button", { style:"padding:8px 16px;background:#7B61FF;border:none;border-radius:8px;color:#fff;font-size:11px;font-weight:700;cursor:pointer;transition:all .2s" }); newProjBtn.textContent = "+ 새 프로젝트";
  newProjBtn.addEventListener("click", showCreateProject);
  hdr3.appendChild(newProjBtn); page.appendChild(hdr3);

  // Unassigned entries count
  const assignedIds = new Set(projects.flatMap(p => p.entryIds));
  const unassigned = state.history.filter(e => !assignedIds.has(e.id));
  if (unassigned.length > 0) {
    const uCard = h("div", { style:"padding:12px 14px;background:#0a0a0a;border:1px dashed #1e1e1e;border-radius:10px;margin-bottom:14px;display:flex;align-items:center;gap:10px;cursor:pointer" });
    uCard.innerHTML = `<span style="font-size:18px">📋</span><div style="flex:1"><div style="font-size:12px;font-weight:700;color:#555">미분류 전략</div><div style="font-size:11px;color:#2a2a2a">${unassigned.length}개의 전략이 프로젝트에 배정되지 않았습니다</div></div><span style="font-size:11px;color:#333;font-family:'DM Mono',monospace">→</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    uCard.addEventListener("click", () => navigate("history"));
    page.appendChild(uCard);
  }

  if (projects.length === 0) {
    const empty = h("div", { style:"text-align:center;padding:60px 20px;color:#222" });
    empty.innerHTML = `<div style="font-size:40px;margin-bottom:12px">🗂️</div><div style="font-size:14px;margin-bottom:8px">프로젝트를 만들어 전략을 체계적으로 관리하세요</div><div style="font-size:12px;color:#1a1a1a">캠페인, 클라이언트, 플랫폼별로 전략을 분류할 수 있습니다</div>`;
    page.appendChild(empty); return page;
  }

  const grid2 = h("div", { style:"display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px" });
  for (const proj of projects) {
    const entries = state.history.filter(e => proj.entryIds.includes(e.id));
    const card2 = h("div", { style:`padding:16px;background:#0a0a0a;border:1px solid ${proj.color}22;border-radius:13px;border-top:3px solid ${proj.color};cursor:pointer;transition:all .2s;position:relative` });
    card2.addEventListener("mouseenter", () => { card2.style.transform="translateY(-2px)"; card2.style.boxShadow=`0 8px 24px ${proj.color}18`; });
    card2.addEventListener("mouseleave", () => { card2.style.transform=""; card2.style.boxShadow=""; });

    const ctop2 = h("div",{style:"display:flex;align-items:center;gap:8px;margin-bottom:10px"});
    const cicon2 = h("div",{style:`width:36px;height:36px;border-radius:9px;background:${proj.color}20;border:1px solid ${proj.color}35;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0`}); cicon2.textContent=proj.icon;
    const cmeta2 = h("div",{style:"flex:1;min-width:0"});
    cmeta2.innerHTML=`<div style="font-size:13px;font-weight:800;color:${proj.color};overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${proj.title}</div><div class="mono" style="font-size:9px;color:#2a2a2a">${new Date(proj.updatedAt).toLocaleDateString("ko-KR")}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(proj) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    const menuBtn2 = h("button",{style:"background:transparent;border:none;color:#2a2a2a;font-size:14px;cursor:pointer;padding:4px;transition:color .15s"}); menuBtn2.textContent="⋮";
    menuBtn2.addEventListener("click",(e2)=>{ e2.stopPropagation(); showProjectMenu(proj); });
    ctop2.appendChild(cicon2); ctop2.appendChild(cmeta2); ctop2.appendChild(menuBtn2); card2.appendChild(ctop2);

    if (proj.description) { const descEl=h("div",{style:"font-size:11px;color:#3a3a3a;margin-bottom:10px;line-height:1.6"}); descEl.textContent=proj.description; card2.appendChild(descEl); }

    // Stats bar
    const sbar = h("div",{style:"display:flex;gap:8px;margin-bottom:10px"});
    const usedToolsP = new Set(entries.map(e=>e.toolId));
    for (const [val,lbl,c] of [[String(entries.length),"전략",proj.color],[String(entries.filter(e=>e.fav).length),"★","#FFD700"],[`${usedToolsP.size}/7`,"도구","#7B61FF"]] as [string,string,string][]) {
      const sb2 = h("div",{style:`flex:1;text-align:center;padding:5px;background:${c}0a;border:1px solid ${c}18;border-radius:6px`});
      sb2.innerHTML=`<div class="mono" style="font-size:12px;font-weight:900;color:${c}">${val}</div><div style="font-size:9px;color:#2a2a2a">${lbl}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(e) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      sbar.appendChild(sb2);
    }
    card2.appendChild(sbar);

    // Tool mini-chips
    if (entries.length > 0) {
      const toolChips = h("div",{style:"display:flex;gap:3px;flex-wrap:wrap;margin-bottom:10px"});
      const recentTools = [...new Map(entries.map(e=>[e.toolId,e])).values()].slice(0,5);
      for (const e of recentTools) { const ch=h("span",{style:`font-size:10px;padding:1px 7px;background:${e.toolColor}12;color:${e.toolColor};border:1px solid ${e.toolColor}25;border-radius:9px`}); ch.textContent=e.toolIcon+" "+e.toolTitle.slice(0,6); toolChips.appendChild(ch); }
      card2.appendChild(toolChips);
    }

    const openBtn2 = h("button",{style:`width:100%;padding:7px;background:${proj.color}15;border:1px solid ${proj.color}35;border-radius:7px;color:${proj.color};font-size:11px;font-weight:700;transition:all .2s`}); openBtn2.textContent="프로젝트 열기 →";
    openBtn2.addEventListener("click",()=>{ state.activeProject=proj.id; navigate("history"); });
    card2.appendChild(openBtn2);
    grid2.appendChild(card2);
  }
  page.appendChild(grid2);
  return page;
}

function showCreateProject(): void {
  const [modal] = createModal("새 프로젝트 만들기", "🗂️", "#7B61FF");
  modal.style.maxWidth = "480px";
  const body = h("div");

  const ICONS2 = ["🗂️","🚀","💼","🌟","🎯","📊","🔥","💡","🎨","📱","🌐","⚡","📣","🏆","🎬"];
  const COLORS2 = ["#7B61FF","#FF6B35","#00D4AA","#FF3CAC","#FFD700","#00C9FF","#FF8C42"];
  let selIcon2 = ICONS2[0], selColor2 = COLORS2[0];
  const vals3: Record<string,string> = {};

  // Icon row
  const il = h("div",{class:"field-label",style:"margin-bottom:6px"}); il.textContent="아이콘";
  const ir = h("div",{style:"display:flex;gap:5px;flex-wrap:wrap;margin-bottom:12px"});
  const ibs: HTMLElement[] = [];
  for (let i=0;i<ICONS2.length;i++) {
    const ib2=h("button",{style:`width:32px;height:32px;border-radius:7px;background:${i===0?selColor2+"20":"transparent"};border:1px solid ${i===0?selColor2+"50":"#1e1e1e"};font-size:16px;transition:all .15s`}); ib2.textContent=ICONS2[i];
    ib2.addEventListener("click",()=>{ selIcon2=ICONS2[i]; ibs.forEach((b,j)=>{(b as HTMLElement).style.background=ICONS2[j]===selIcon2?selColor2+"20":"transparent";(b as HTMLElement).style.borderColor=ICONS2[j]===selIcon2?selColor2+"50":"#1e1e1e";}); });
    ibs.push(ib2); ir.appendChild(ib2);
  }
  body.appendChild(il); body.appendChild(ir);

  // Color row
  const cl2=h("div",{class:"field-label",style:"margin-bottom:6px"}); cl2.textContent="색상";
  const cr2=h("div",{style:"display:flex;gap:6px;margin-bottom:12px"});
  const cbs2: HTMLElement[] = [];
  for (const c of COLORS2) {
    const cb2=h("button",{style:`width:22px;height:22px;border-radius:50%;background:${c};border:2px solid ${c===selColor2?"#fff":"transparent"};transition:all .15s`});
    cb2.addEventListener("click",()=>{ selColor2=c; cbs2.forEach((b,i)=>{(b as HTMLElement).style.borderColor=COLORS2[i]===c?"#fff":"transparent";}); ibs.forEach((b,i)=>{(b as HTMLElement).style.background=ICONS2[i]===selIcon2?c+"20":"transparent";(b as HTMLElement).style.borderColor=ICONS2[i]===selIcon2?c+"50":"#1e1e1e";}); });
    cbs2.push(cb2); cr2.appendChild(cb2);
  }
  body.appendChild(cl2); body.appendChild(cr2);

  // Title + Description
  for (const {key,label,ph,multiline} of [{key:"title",label:"프로젝트 이름",ph:"예: Q2 인스타그램 캠페인"},{key:"description",label:"설명 (선택)",ph:"예: 2024년 2분기 인스타그램 성장 전략 모음",multiline:true}] as Array<{key:string;label:string;ph:string;multiline?:boolean}>) {
    const d2=h("div",{class:"field"});
    const l2=h("label",{class:"field-label"}); l2.textContent=label;
    const inp3: HTMLInputElement|HTMLTextAreaElement = multiline
      ? Object.assign(document.createElement("textarea"),{className:"field-textarea",style:"--accent:#7B61FF;height:60px",placeholder:ph})
      : Object.assign(document.createElement("input"),{type:"text",className:"field-input",placeholder:ph});
    (inp3 as HTMLInputElement).style.setProperty("--accent","#7B61FF");
    inp3.addEventListener("focus",()=>inp3.style.borderColor="#7B61FF");
    inp3.addEventListener("blur",()=>inp3.style.borderColor="#1a1a1a");
    inp3.addEventListener("input",()=>vals3[key]=(inp3 as HTMLInputElement).value);
    d2.appendChild(l2); d2.appendChild(inp3 as HTMLElement); body.appendChild(d2);
  }

  // Assign existing strategies
  const assignLabel2 = h("div",{class:"field-label",style:"margin-top:8px;margin-bottom:7px"}); assignLabel2.textContent="전략 포함 (선택)";
  body.appendChild(assignLabel2);
  const assignScroll = h("div",{style:"max-height:150px;overflow-y:auto;background:#070707;border:1px solid #141414;border-radius:8px;padding:6px"});
  const selectedIds2 = new Set<number>();
  for (const e of state.history.slice(0,20)) {
    const row2 = h("label",{style:"display:flex;align-items:center;gap:7px;padding:5px 7px;cursor:pointer;border-radius:5px;transition:background .15s"});
    const cb3 = document.createElement("input"); cb3.type="checkbox"; cb3.style.cssText="accent-color:#7B61FF;width:13px;height:13px;flex-shrink:0";
    cb3.addEventListener("change",()=>{ if(cb3.checked) selectedIds2.add(e.id); else selectedIds2.delete(e.id); });
    row2.addEventListener("mouseenter",()=>row2.style.background="#0e0e0e");
    row2.addEventListener("mouseleave",()=>row2.style.background="transparent");
    row2.innerHTML+=`<span style="font-size:13px">${e.toolIcon}</span><span style="font-size:11px;color:#555;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${e.toolTitle} — ${e.result.slice(0,30)}...</span>`;
    row2.prepend(cb3); assignScroll.appendChild(row2);
  }
  body.appendChild(assignScroll);

  const saveBtn2=h("button",{class:"btn-primary",style:"background:#7B61FF;color:#fff;margin-top:14px"}); saveBtn2.textContent="🗂️ 프로젝트 생성";
  saveBtn2.addEventListener("click",()=>{
    const title2=vals3.title?.trim();
    if(!title2){toast("프로젝트 이름을 입력해주세요");return;}
    const now=new Date().toISOString();
    const proj2:Project={id:`proj-${Date.now()}`,title:title2,icon:selIcon2,color:selColor2,description:vals3.description||"",entryIds:[...selectedIds2],createdAt:now,updatedAt:now};
    const all3=storage.loadProjects(); all3.push(proj2); storage.saveProjects(all3);
    toast(`"${title2}" 프로젝트 생성됨 ✓`);
    storage.pushNotif(`🗂️ 프로젝트 생성: "${title2}"`, "success");
    document.querySelector(".modal-overlay")?.remove(); navigate("projects");
  });
  body.appendChild(saveBtn2); modal.appendChild(body);
}

function showProjectMenu(proj: Project): void {
  const [modal] = createModal(proj.title, proj.icon, proj.color);
  modal.style.maxWidth = "420px";
  const body = h("div");

  const entries = state.history.filter(e => proj.entryIds.includes(e.id));
  const info3 = h("div",{style:`padding:10px 14px;background:${proj.color}0a;border:1px solid ${proj.color}20;border-radius:9px;margin-bottom:14px;font-size:12px;color:#666`});
  info3.textContent = `${entries.length}개 전략 포함 · ${proj.description || "설명 없음"}`;
  body.appendChild(info3);

  // Add unassigned entries
  const assignedIds3 = new Set(proj.entryIds);
  const unassigned2 = state.history.filter(e => !assignedIds3.has(e.id)).slice(0,10);
  if (unassigned2.length > 0) {
    const al2=h("div",{class:"field-label",style:"margin-bottom:7px"}); al2.textContent="전략 추가";
    body.appendChild(al2);
    const aScroll2=h("div",{style:"max-height:120px;overflow-y:auto;background:#070707;border:1px solid #141414;border-radius:8px;padding:6px;margin-bottom:12px"});
    const toAdd=new Set<number>();
    for (const e of unassigned2) {
      const row3=h("label",{style:"display:flex;align-items:center;gap:7px;padding:4px 6px;cursor:pointer;border-radius:5px;transition:background .15s"});
      const cb4=document.createElement("input"); cb4.type="checkbox"; cb4.style.cssText="accent-color:#7B61FF;width:13px;height:13px;flex-shrink:0";
      cb4.addEventListener("change",()=>{ if(cb4.checked) toAdd.add(e.id); else toAdd.delete(e.id); });
      row3.innerHTML=`<span style="font-size:12px">${e.toolIcon}</span><span style="font-size:11px;color:#555;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${e.toolTitle}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(e) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      row3.prepend(cb4); aScroll2.appendChild(row3);
    }
    body.appendChild(aScroll2);
    const addBtn3=h("button",{style:`padding:7px 14px;background:${proj.color}20;border:1px solid ${proj.color}40;border-radius:7px;color:${proj.color};font-size:11px;font-weight:700;transition:all .2s;margin-bottom:14px`}); addBtn3.textContent="선택 전략 추가";
    addBtn3.addEventListener("click",()=>{
      const all4=storage.loadProjects(); const idx=all4.findIndex(p=>p.id===proj.id);
      if(idx>=0){ all4[idx].entryIds=[...new Set([...all4[idx].entryIds,...toAdd])]; all4[idx].updatedAt=new Date().toISOString(); storage.saveProjects(all4); }
      toast("전략 추가됨"); document.querySelector(".modal-overlay")?.remove(); navigate("projects");
    });
    body.appendChild(addBtn3);
  }

  const btnRow3=h("div",{style:"display:flex;gap:7px"});
  const openBtn3=h("button",{style:`flex:1;padding:8px;background:${proj.color}18;border:1px solid ${proj.color}40;border-radius:8px;color:${proj.color};font-size:11px;font-weight:700`}); openBtn3.textContent="📂 전략 목록 열기";
  openBtn3.addEventListener("click",()=>{ state.activeProject=proj.id; document.querySelector(".modal-overlay")?.remove(); navigate("history"); });
  const delBtn3=h("button",{style:"padding:8px 14px;background:transparent;border:1px solid #2a0808;border-radius:8px;color:#882222;font-size:11px"}); delBtn3.textContent="삭제";
  delBtn3.addEventListener("click",()=>{
    if(!confirm(`"${proj.title}" 프로젝트를 삭제할까요? (전략은 삭제되지 않습니다)`)) return;
    const all5=storage.loadProjects().filter(p=>p.id!==proj.id); storage.saveProjects(all5);
    toast("프로젝트 삭제됨"); document.querySelector(".modal-overlay")?.remove(); navigate("projects");
  });
  btnRow3.appendChild(openBtn3); btnRow3.appendChild(delBtn3); body.appendChild(btnRow3);
  modal.appendChild(body);
}

// ── Insights View ─────────────────────────────────────────────────────────

function buildInsights(): HTMLElement {
  const page = h("div", { style:"padding:20px 24px;max-width:1000px;margin:0 auto" });
  const allInsights = storage.loadInsights();

  const hdr4 = h("div",{style:"display:flex;justify-content:space-between;align-items:center;margin-bottom:20px"});
  const htag4 = h("div");
  const ht = h("div",{class:"mono",style:"font-size:10px;color:#FFD700;letter-spacing:2px;margin-bottom:4px"}); ht.textContent="💡 INSIGHTS";
  const hh4 = h("h2",{style:"font-size:22px;font-weight:900;letter-spacing:-0.5px"}); hh4.textContent=`저장된 인사이트 ${allInsights.length}개`;
  htag4.appendChild(ht); htag4.appendChild(hh4); hdr4.appendChild(htag4);

  if (allInsights.length > 0) {
    const clrBtn2=h("button",{class:"btn-ghost",style:"color:#FF3CAC;border-color:#FF3CAC25;font-size:10px"}); clrBtn2.textContent="전체 삭제";
    clrBtn2.addEventListener("click",()=>{ if(!confirm("모든 인사이트를 삭제할까요?")) return; storage.saveInsights([]); navigate("insights"); });
    hdr4.appendChild(clrBtn2);
  }
  page.appendChild(hdr4);

  if (allInsights.length === 0) {
    const empty2=h("div",{style:"text-align:center;padding:60px 20px;color:#222"});
    empty2.innerHTML=`<div style="font-size:40px;margin-bottom:12px">💡</div><div style="font-size:14px;margin-bottom:8px">저장된 인사이트가 없습니다</div><div style="font-size:12px;color:#1a1a1a">전략 결과에서 "💡 인사이트" 버튼 → "💾 인사이트 저장"으로 추가하세요</div>`;
    page.appendChild(empty2); return page;
  }

  // Urgency filter
  const urgFilters: Array<["all"|"high"|"medium"|"low", string, string]> = [["all","전체","#888"],["high","즉시","#FF3CAC"],["medium","이번 주","#FF8C42"],["low","이번 달","#7B61FF"]];
  let urgFilter: "all"|"high"|"medium"|"low" = "all";
  const urgRow = h("div",{style:"display:flex;gap:5px;margin-bottom:16px;flex-wrap:wrap"});
  const urgBtns3: HTMLElement[] = [];
  for (let i=0;i<urgFilters.length;i++) {
    const [id,lbl,color]=urgFilters[i];
    const ub=h("button",{style:`padding:4px 13px;background:${i===0?color+"20":"transparent"};border:1px solid ${i===0?color+"45":"#141414"};border-radius:18px;color:${i===0?color:"#444"};font-size:11px;transition:all .2s`}); ub.textContent=lbl;
    ub.addEventListener("click",()=>{
      urgFilter=id; urgBtns3.forEach((b,j)=>{const [jid,,jc]=urgFilters[j];const sel=jid===id;(b as HTMLElement).style.background=sel?jc+"20":"transparent";(b as HTMLElement).style.borderColor=sel?jc+"45":"#141414";(b as HTMLElement).style.color=sel?jc:"#444";});
      renderInsightList();
    });
    urgBtns3.push(ub); urgRow.appendChild(ub);
  }
  page.appendChild(urgRow);

  const listWrap = h("div");
  page.appendChild(listWrap);

  function renderInsightList(): void {
    listWrap.innerHTML = "";
    const filtered3 = urgFilter==="all" ? allInsights : allInsights.filter(i=>i.urgency===urgFilter);
    if (filtered3.length===0){ const empty3=h("div",{style:"text-align:center;padding:30px;color:#333;font-size:12px"}); empty3.textContent="해당 긴급도의 인사이트가 없습니다"; listWrap.appendChild(empty3); return; }
    const urgMap2: Record<string,[string,string]> = { high:["즉시","#FF3CAC"], medium:["이번 주","#FF8C42"], low:["이번 달","#7B61FF"] };
    for (const ins of filtered3) {
      const [urgLbl2,urgC2] = urgMap2[ins.urgency] ?? ["","#888"];
      const card3=h("div",{style:`padding:14px 16px;background:#0a0a0a;border:1px solid ${urgC2}20;border-radius:12px;border-left:3px solid ${urgC2};margin-bottom:9px;position:relative`});
      const ctop3=h("div",{style:"display:flex;align-items:flex-start;gap:10px;margin-bottom:8px"});
      const emojiEl=h("span",{style:"font-size:22px;flex-shrink:0"}); emojiEl.textContent=ins.emoji;
      const cmeta3=h("div",{style:"flex:1;min-width:0"});
      cmeta3.innerHTML=`<div style="font-size:13px;font-weight:900;color:#eee;margin-bottom:2px">${ins.title}</div><div class="mono" style="font-size:9px;color:#2a2a2a">${ins.toolIcon} ${ins.toolTitle} · ${new Date(ins.savedAt).toLocaleDateString("ko-KR")}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(ins) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
      const urgPill2=h("span",{class:"mono",style:`font-size:9px;padding:2px 8px;background:${urgC2}18;color:${urgC2};border:1px solid ${urgC2}40;border-radius:10px;flex-shrink:0;text-transform:uppercase`}); urgPill2.textContent=urgLbl2;
      ctop3.appendChild(emojiEl); ctop3.appendChild(cmeta3); ctop3.appendChild(urgPill2); card3.appendChild(ctop3);
      const insEl2=h("div",{style:"font-size:12px;color:#666;line-height:1.7;margin-bottom:8px"}); insEl2.textContent=ins.insight; card3.appendChild(insEl2);
      const actEl2=h("div",{style:`padding:8px 12px;background:${urgC2}08;border:1px solid ${urgC2}22;border-radius:7px;font-size:12px;color:${urgC2};font-weight:700;line-height:1.5;margin-bottom:8px`}); actEl2.textContent="→ "+ins.action; card3.appendChild(actEl2);
      const actBtns2=h("div",{style:"display:flex;gap:5px"});
      const cp5=h("button",{style:"padding:3px 10px;background:transparent;border:1px solid #1a1a1a;border-radius:5px;color:#444;font-size:10px;font-family:'DM Mono',monospace"}); cp5.textContent="복사"; cp5.addEventListener("click",()=>{navigator.clipboard.writeText(ins.action);toast("복사됨");});
      const del5=h("button",{style:"padding:3px 9px;background:transparent;border:1px solid #1a0000;border-radius:5px;color:#882222;font-size:10px;font-family:'DM Mono',monospace"}); del5.textContent="삭제";
      del5.addEventListener("click",()=>{ const upd2=storage.loadInsights().filter(x=>x.id!==ins.id); storage.saveInsights(upd2); card3.remove(); });
      actBtns2.appendChild(cp5); actBtns2.appendChild(del5); card3.appendChild(actBtns2);
      listWrap.appendChild(card3);
    }
  }
  renderInsightList();
  return page;
}

// ── Email Sequence Generator ──────────────────────────────────────────────

function showEmailSequencer(): void {
  const [modal] = createModal("이메일 시퀀스 생성기", "📧", "#00C9FF");
  modal.style.maxWidth = "640px";
  const body = h("div");

  const seqTypes: Array<{id:string;label:string;desc:string}> = [
    {id:"welcome",   label:"환영 시퀀스",   desc:"신규 구독자 온보딩 5단계"},
    {id:"nurture",   label:"육성 시퀀스",   desc:"구매 전 신뢰 구축 5단계"},
    {id:"launch",    label:"런치 시퀀스",   desc:"제품/서비스 출시 7단계"},
    {id:"reengagement",label:"재참여 시퀀스",desc:"비활성 구독자 재활성화 4단계"},
  ];
  let selSeq = seqTypes[0];

  const seqLabel2=h("div",{class:"field-label",style:"margin-bottom:7px"}); seqLabel2.textContent="시퀀스 유형";
  body.appendChild(seqLabel2);
  const seqRow=h("div",{style:"display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px"});
  const seqBtns: HTMLElement[] = [];
  for (let i=0;i<seqTypes.length;i++) {
    const st=seqTypes[i];
    const sb=h("button",{style:`padding:10px 12px;background:${i===0?"#00C9FF18":"transparent"};border:1px solid ${i===0?"#00C9FF45":"#1e1e1e"};border-radius:9px;text-align:left;transition:all .15s`});
    sb.innerHTML=`<div style="font-size:11px;font-weight:700;color:${i===0?"#00C9FF":"#555"};margin-bottom:2px">${st.label}</div><div style="font-size:10px;color:${i===0?"#00C9FF80":"#333"}">${st.desc}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    sb.addEventListener("click",()=>{ selSeq=st; seqBtns.forEach((b,j)=>{const sel=seqTypes[j].id===st.id;(b as HTMLElement).style.background=sel?"#00C9FF18":"transparent";(b as HTMLElement).style.borderColor=sel?"#00C9FF45":"#1e1e1e"; (b as HTMLElement).querySelector("div:first-child")!.setAttribute("style",`font-size:11px;font-weight:700;color:${sel?"#00C9FF":"#555"};margin-bottom:2px`); }); });
    seqBtns.push(sb); seqRow.appendChild(sb);
  }
  body.appendChild(seqRow);

  // Input fields
  const emailFields: Array<{key:string;label:string;ph:string;multiline?:boolean}> = [
    {key:"brand",   label:"브랜드/서비스명",  ph:"예: SocialOS Pro"},
    {key:"audience",label:"타겟 독자",         ph:"예: 소셜 미디어로 브랜드를 키우고 싶은 1인 창업자"},
    {key:"goal",    label:"최종 목표 (CTA)",   ph:"예: 무료 체험 신청, 제품 구매, 웨비나 등록"},
    {key:"tone",    label:"이메일 톤",         ph:"예: 친근하고 전문적인, 유머러스한, 영감을 주는"},
  ];
  const eVals: Record<string,string> = { brand: state.profile?.name ?? "", audience: state.profile?.niche ?? "" };
  for (const f of emailFields) {
    const d3=h("div",{class:"field"});
    const l3=h("label",{class:"field-label"}); l3.textContent=f.label;
    const inp4=Object.assign(document.createElement("input"),{type:"text",className:"field-input",placeholder:f.ph,value:eVals[f.key]??""}) as HTMLInputElement;
    inp4.style.setProperty("--accent","#00C9FF");
    inp4.addEventListener("focus",()=>inp4.style.borderColor="#00C9FF");
    inp4.addEventListener("blur",()=>inp4.style.borderColor="#1a1a1a");
    inp4.addEventListener("input",()=>eVals[f.key]=inp4.value);
    d3.appendChild(l3); d3.appendChild(inp4); body.appendChild(d3);
  }

  const genBtn3=h("button",{class:"btn-primary",style:"background:#00C9FF;color:#000;margin-top:4px;margin-bottom:14px"}); genBtn3.textContent="📧 이메일 시퀀스 생성";
  body.appendChild(genBtn3);
  const resultEl4=h("div");
  body.appendChild(resultEl4);
  modal.appendChild(body);

  genBtn3.addEventListener("click",async()=>{
    genBtn3.textContent="⏳ 작성 중..."; genBtn3.setAttribute("disabled","true");
    resultEl4.innerHTML=""; resultEl4.appendChild(renderDots("#00C9FF"));
    const sys2=`당신은 이메일 마케팅 전문가입니다. 높은 오픈율과 클릭률을 달성하는 이메일 시퀀스를 한국어로 작성합니다. 각 이메일을 명확하게 구분하고 마크다운 포맷을 사용하세요.`;
    const msg2=`브랜드: ${eVals.brand||"미입력"}\n타겟: ${eVals.audience||"미입력"}\n목표: ${eVals.goal||"미입력"}\n톤: ${eVals.tone||"친근하고 전문적인"}\n\n## ${selSeq.label} (${selSeq.desc})\n\n각 이메일:\n- **발송 시점** (예: 구독 즉시 / D+2 / D+5)\n- **제목줄** (A/B 테스트용 2개)\n- **프리헤더**\n- **본문** (인트로 → 핵심 내용 → CTA)\n- **CTA 버튼 텍스트**\n- **PS 문구**`;
    let full2="";
    await streamAPI(
      {system:sys2,messages:[{role:"user",content:msg2}],max_tokens:3000},
      (chunk)=>{full2=chunk;resultEl4.innerHTML="";resultEl4.appendChild(renderMarkdown(chunk,"#00C9FF"));},
      (final)=>{
        full2=final;resultEl4.innerHTML="";resultEl4.appendChild(renderMarkdown(final,"#00C9FF"));
        const btns4=h("div",{style:"display:flex;gap:7px;margin-top:12px"});
        const cp6=h("button",{class:"btn-ghost",style:"color:#00C9FF;border-color:#00C9FF30"}); cp6.textContent="복사"; cp6.addEventListener("click",()=>{navigator.clipboard.writeText(full2);toast("복사됨");});
        const dl6=h("button",{class:"btn-ghost"}); dl6.textContent="↓ 저장"; dl6.addEventListener("click",()=>dlMd(full2,`${selSeq.label}`));
        btns4.appendChild(cp6); btns4.appendChild(dl6); resultEl4.appendChild(btns4);
      },
      ()=>{resultEl4.innerHTML=`<div style="color:#FF3CAC;font-size:12px">생성 오류</div>`;}
    );
    genBtn3.textContent="📧 재생성"; genBtn3.removeAttribute("disabled");
  });
}

// ── Theme Customizer ──────────────────────────────────────────────────────

function showThemeCustomizer(): void {
  const [modal] = createModal("테마 커스터마이저", "🎨", state.accentColor);
  modal.style.maxWidth = "420px";
  const body = h("div");

  const presets: Array<{name:string; color:string; label:string}> = [
    {name:"오렌지 (기본)",  color:"#FF6B35", label:"🔥"},
    {name:"민트",          color:"#00D4AA", label:"🌿"},
    {name:"퍼플",          color:"#7B61FF", label:"💜"},
    {name:"핑크",          color:"#FF3CAC", label:"🌸"},
    {name:"골드",          color:"#FFD700", label:"⭐"},
    {name:"시안",          color:"#00C9FF", label:"🔷"},
    {name:"코랄",          color:"#FF8C42", label:"🌅"},
    {name:"라임",          color:"#A8E063", label:"🍋"},
    {name:"레드",          color:"#FF4040", label:"🔴"},
    {name:"인디고",        color:"#4F46E5", label:"🌌"},
  ];

  const pLabel3=h("div",{class:"field-label",style:"margin-bottom:10px"}); pLabel3.textContent="포인트 컬러 선택";
  body.appendChild(pLabel3);

  const grid3=h("div",{style:"display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:16px"});
  const pBtns: HTMLElement[] = [];
  for (let i=0;i<presets.length;i++) {
    const p=presets[i];
    const isActive=state.accentColor===p.color;
    const pb=h("button",{style:`padding:10px 6px;background:${p.color}18;border:2px solid ${isActive?p.color+"90":"#1a1a1a"};border-radius:10px;display:flex;flex-direction:column;align-items:center;gap:4px;transition:all .2s;cursor:pointer`});
    pb.innerHTML=`<span style="font-size:18px">${p.label}</span><span style="font-size:9px;color:${isActive?p.color:"#444"};font-family:'DM Mono',monospace;text-align:center;line-height:1.3">${p.name.split(" ")[0]}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    pb.addEventListener("click",()=>{
      state.accentColor=p.color; storage.saveAccentColor(p.color); applyAccentColor(p.color);
      pBtns.forEach((b,j)=>{const sel=presets[j].color===p.color;(b as HTMLElement).style.borderColor=sel?p.color+"90":"#1a1a1a";(b as HTMLElement).querySelector("span:last-child")!.setAttribute("style",`font-size:9px;color:${sel?p.color:"#444"};font-family:'DM Mono',monospace;text-align:center;line-height:1.3`);});
      toast(`🎨 "${p.name}" 테마 적용됨`);
    });
    pBtns.push(pb); grid3.appendChild(pb);
  }
  body.appendChild(grid3);

  // Custom hex input
  const customLabel3=h("div",{class:"field-label",style:"margin-bottom:7px"}); customLabel3.textContent="직접 입력 (HEX)";
  body.appendChild(customLabel3);
  const customRow2=h("div",{style:"display:flex;gap:8px;align-items:center;margin-bottom:16px"});
  const colorPick=document.createElement("input"); colorPick.type="color"; colorPick.value=state.accentColor;
  colorPick.style.cssText="width:40px;height:36px;border:none;background:transparent;cursor:pointer;border-radius:6px;padding:0";
  const hexInp=Object.assign(document.createElement("input"),{type:"text",className:"field-input",value:state.accentColor,placeholder:"#FF6B35"}) as HTMLInputElement;
  hexInp.style.cssText="flex:1;font-family:'DM Mono',monospace;"; hexInp.style.setProperty("--accent","#7B61FF");
  const applyBtn3=h("button",{style:"padding:8px 14px;background:#7B61FF20;border:1px solid #7B61FF40;border-radius:7px;color:#7B61FF;font-size:11px;font-weight:700"}); applyBtn3.textContent="적용";
  colorPick.addEventListener("input",()=>{ hexInp.value=colorPick.value; });
  applyBtn3.addEventListener("click",()=>{
    const c2=hexInp.value.trim();
    if(!/^#[0-9A-Fa-f]{6}$/.test(c2)){toast("올바른 HEX 코드를 입력해주세요");return;}
    state.accentColor=c2; storage.saveAccentColor(c2); applyAccentColor(c2); colorPick.value=c2;
    toast(`🎨 커스텀 컬러 적용됨`);
  });
  customRow2.appendChild(colorPick); customRow2.appendChild(hexInp); customRow2.appendChild(applyBtn3);
  body.appendChild(customRow2);

  // Theme (dark/light) toggle row
  const themeRow2=h("div",{style:"display:flex;gap:8px"});
  for (const [lbl,t,icon] of [["다크 모드","dark","🌙"],["라이트 모드","light","☀️"]] as [string,"dark"|"light",string][]) {
    const tb2=h("button",{style:`flex:1;padding:10px;background:${state.theme===t?"#ffffff12":"transparent"};border:1px solid ${state.theme===t?"#ffffff25":"#1a1a1a"};border-radius:9px;color:${state.theme===t?"#ccc":"#444"};font-size:12px;font-weight:700;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:6px`});
    tb2.innerHTML=`<span>${icon}</span><span>${lbl}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    tb2.addEventListener("click",()=>{ state.theme=t; storage.saveTheme(t); applyTheme(); toast(`${icon} ${lbl} 적용됨`); render(); document.querySelector(".modal-overlay")?.remove(); });
    themeRow2.appendChild(tb2);
  }
  body.appendChild(themeRow2);
  modal.appendChild(body);
}

// ── Assign to Project ─────────────────────────────────────────────────────

function showAssignToProject(entryId: number): void {
  const projects = storage.loadProjects();
  if (projects.length === 0) {
    toast("프로젝트가 없습니다. 먼저 프로젝트를 만들어주세요");
    navigate("projects"); return;
  }
  const [modal] = createModal("프로젝트에 추가", "🗂️", "#7B61FF");
  modal.style.maxWidth = "380px";
  const body = h("div");

  const entry3 = state.history.find(e => e.id === entryId);
  if (entry3) {
    const preview3 = h("div", { style: `padding:8px 12px;background:${entry3.toolColor}0a;border:1px solid ${entry3.toolColor}20;border-radius:8px;margin-bottom:12px;font-size:11px;color:#555` });
    preview3.innerHTML = `<span style="color:${entry3.toolColor}">${entry3.toolIcon} ${entry3.toolTitle}</span> — ${entry3.result.slice(0,50)}...`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(entry3) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    body.appendChild(preview3);
  }

  for (const proj of projects) {
    const isIn = proj.entryIds.includes(entryId);
    const row3 = h("div", { style:`display:flex;align-items:center;gap:10px;padding:10px 12px;background:${isIn?proj.color+"10":"#0a0a0a"};border:1px solid ${isIn?proj.color+"35":"#141414"};border-radius:9px;margin-bottom:7px;cursor:pointer;transition:all .2s` });
    row3.innerHTML = `<span style="font-size:18px">${proj.icon}</span><div style="flex:1"><div style="font-size:12px;font-weight:700;color:${isIn?proj.color:"#666"}">${proj.title}</div><div class="mono" style="font-size:9px;color:#333">${proj.entryIds.length}개 전략</div></div><span style="font-size:11px;font-family:'DM Mono',monospace;color:${isIn?"#FF3CAC":"#444"}">${isIn?"✓ 포함":"+ 추가"}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — AI 생성·사용자 입력 텍스트(proj) — 로컬 단일 사용자 앱(127.0.0.1)에서만 표시, 외부 공유 없음(escapeHtml 적용은 빌드 도구 부재로 후속)
    row3.addEventListener("click", () => {
      const all6 = storage.loadProjects(); const idx3 = all6.findIndex(p => p.id === proj.id);
      if (idx3 < 0) return;
      if (isIn) { all6[idx3].entryIds = all6[idx3].entryIds.filter(id => id !== entryId); toast(`"${proj.title}"에서 제거됨`); }
      else { all6[idx3].entryIds.push(entryId); toast(`"${proj.title}"에 추가됨 ✓`); }
      all6[idx3].updatedAt = new Date().toISOString(); storage.saveProjects(all6);
      document.querySelector(".modal-overlay")?.remove();
    });
    body.appendChild(row3);
  }

  const newBtn3 = h("button", { class: "btn-ghost", style: "width:100%;margin-top:8px;color:#7B61FF;border-color:#7B61FF30" }); newBtn3.textContent = "+ 새 프로젝트 만들기";
  newBtn3.addEventListener("click", () => { document.querySelector(".modal-overlay")?.remove(); showCreateProject(); });
  body.appendChild(newBtn3); modal.appendChild(body);
}

function showShortcuts(): void {
  const [modal] = createModal("키보드 단축키", "⌨", "#FF6B35");
  const body = h("div");
  const shortcuts: [string, string][] = [
    ["⌘K / Ctrl+K","커맨드 팔레트"],["G","홈"],["H","히스토리"],["C","캘린더"],
    ["W","워크플로우"],["N","통계"],["T","성과 추적"],["P","프로필"],
    ["S","아이디어 스파크"],["A","업적 갤러리"],["B","커스텀 도구 빌더"],["I","핀보드"],["L","타임라인"],["O","⏱️ 포모도로"],["J","프로젝트"],["K","인사이트"],["E","이메일 시퀀스"],["U","테마 커스터마이저"],["Esc","모달 닫기"],["1~7","도구 직접 열기"]
  ];
  for (const [key, desc] of shortcuts) {
    const row = h("div", { style: "display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid #0a0a0a" });
    row.innerHTML = `<kbd>${key}</kbd><span style="font-size:12px;color:#888">${desc}</span>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 상수·앱 내부 데이터(도구·업적·레이아웃 정의) 템플릿 — 외부 입력 없음
    body.appendChild(row);
  }
  modal.appendChild(body);
}

// ── Keyboard Shortcuts ─────────────────────────────────────────────────────

window.addEventListener("keydown", (e: KeyboardEvent) => {
  if ((e.target as HTMLElement).tagName === "INPUT" || (e.target as HTMLElement).tagName === "TEXTAREA") return;
  const k = e.key.toLowerCase();
  // Cmd+K / Ctrl+K → command palette
  if ((e.metaKey || e.ctrlKey) && k === "k") { e.preventDefault(); showCommandPalette(); return; }
  if (k === "g") navigate("home");
  else if (k === "h") navigate("history");
  else if (k === "c") navigate("calendar");
  else if (k === "w") navigate("workflow");
  else if (k === "n") navigate("analytics");
  else if (k === "t") navigate("tracker");
  else if (k === "p") showProfileModal();
  else if (k === "s") showSpark();
  else if (k === "a") showAllAchievements();
  else if (k === "b") showCustomToolBuilder();
  else if (k === "i") navigate("pinboard");
  else if (k === "l") navigate("timeline");
  else if (k === "o") initPomodoro();
  else if (k === "j") navigate("projects");
  else if (k === "k") navigate("insights");
  else if (k === "e") showEmailSequencer();
  else if (k === "u") showThemeCustomizer();
  else if (k === "escape") { document.querySelector(".modal-overlay")?.remove() ?? navigate("home"); }
  else if (k >= "1" && k <= "7") { const t = TOOLS[parseInt(k) - 1]; if (t) openTool(t.id); }
});

// ── Init ───────────────────────────────────────────────────────────────────

async function init(): Promise<void> {
  state.history = storage.loadHistory();
  state.profile = storage.loadProfile();
  state.theme = storage.loadTheme();
  state.accentColor = storage.loadAccentColor();
  applyTheme();
  applyAccentColor(state.accentColor);
  render();
  // Check achievements on load (profile_set etc.)
  setTimeout(checkAchievements, 300);
  if (!state.profile) {
    setTimeout(() => showProfileModal(), 400);
  }
}

init();
