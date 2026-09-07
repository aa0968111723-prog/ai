import type { Layer } from "./trace-types";

export type RoleId =
  | "lead"
  | "planner"
  | "research"
  | "operator"
  | "verifier"
  | "memory"
  | "safety";

export type CastId = RoleId | "designer" | "human";

export const ROLES: {
  id: RoleId;
  title: string;
  runtime: string;
  job: string;
  vsOne: string;
  caps: string[];
}[] = [
  {
    id: "lead",
    title: "主代理",
    runtime: "協調者",
    job: "接任務、拆開、派人、在衝突時不偷作主。",
    vsOne: "一個大模型會把法務與業務揉成一段中庸的話。主代理只編排，不下判決。",
    caps: ["route", "fan-out", "escalate"],
  },
  {
    id: "planner",
    title: "規劃代理",
    runtime: "協調者 · 規劃卡",
    job: "把大問題寫成可檢查的步驟，預先標出人類閘門。",
    vsOne: "全包模型邊做邊想，錯了你找不到那一步。",
    caps: ["decompose", "HITL predicate"],
  },
  {
    id: "research",
    title: "研究代理",
    runtime: "法務",
    job: "對政策、舊案、條款做有依據的判斷。",
    vsOne: "研究與執行分開，才不會邊讀邊判決。",
    caps: ["retrieve", "classify", "cite"],
  },
  {
    id: "operator",
    title: "執行代理",
    runtime: "文件",
    job: "動手碰世界：拆 PDF、認字、交錨點。",
    vsOne: "執行失敗要看得見，不能被生成文字蓋過。",
    caps: ["pdf.parse", "ocr", "span"],
  },
  {
    id: "verifier",
    title: "驗證代理",
    runtime: "衝突核對",
    job: "看兩邊結論是否打架，不准私自綜合。",
    vsOne: "單腦子會平滑掉衝突。驗證的工作就是把衝突舉起來。",
    caps: ["diff", "block auto-resolve"],
  },
  {
    id: "memory",
    title: "記憶代理",
    runtime: "corp.memory",
    job: "讀寫公司記得的事，不讓權重冒充政策。",
    vsOne: "沒有記憶代理，LEGAL-04 只是模型的印象。",
    caps: ["retrieve", "write", "do_not_generalize"],
  },
  {
    id: "safety",
    title: "安全 / 審查",
    runtime: "閘門 LEGAL-04",
    job: "高風險硬約束必須停給人類。",
    vsOne: "全包模型會用客氣的問句假裝審查。",
    caps: ["guardrail", "HITL", "audit"],
  },
];

export type AgentCard = {
  id: CastId;
  role: string;
  name: string;
  caps: string[];
  x: number;
  y: number;
};

export const CARDS: AgentCard[] = [
  { id: "human", role: "人類", name: "柏能", caps: ["goal", "gate"], x: 70, y: 210 },
  { id: "lead", role: "主代理", name: "協調者", caps: ["route", "escalate"], x: 250, y: 210 },
  { id: "planner", role: "規劃代理", name: "規劃卡", caps: ["decompose"], x: 250, y: 70 },
  { id: "operator", role: "執行代理", name: "文件", caps: ["pdf.parse"], x: 470, y: 70 },
  { id: "research", role: "研究代理", name: "法務", caps: ["policy", "lex"], x: 470, y: 180 },
  { id: "designer", role: "設計代理", name: "業務", caps: ["brief", "browse"], x: 470, y: 300 },
  { id: "memory", role: "記憶代理", name: "公司記憶", caps: ["read", "write"], x: 690, y: 90 },
  { id: "verifier", role: "驗證代理", name: "衝突核對", caps: ["diff"], x: 690, y: 210 },
  { id: "safety", role: "安全審查", name: "閘門", caps: ["LEGAL-04"], x: 690, y: 330 },
];

export type MsgKind = "assign" | "run" | "return" | "handoff" | "arbitrate" | "reassign" | "sync" | "fail" | "timeout";

export type A2AMsg = {
  id: string;
  t: number;
  duration: number;
  from: CastId;
  to: CastId;
  kind: MsgKind;
  taskId: string;
  title: Record<Layer, string>;
  received: string;
  did: string;
  returned: string;
  latencyMs: number;
  status: "ok" | "timeout" | "blocked" | "conflict";
  slow?: boolean;
  error?: boolean;
};

export const MESSAGES: A2AMsg[] = [
  {
    id: "m0",
    t: 0.4,
    duration: 1.2,
    from: "human",
    to: "lead",
    kind: "assign",
    taskId: "t-root",
    title: { beginner: "把找坑與兩份摘要交給主代理。", semi: "Task.send root goal。", pro: "A2A assign t-root" },
    received: "語音 + 照片 + PDF",
    did: "點收，尚未拆。",
    returned: "—",
    latencyMs: 80,
    status: "ok",
  },
  {
    id: "m1",
    t: 2.2,
    duration: 2.4,
    from: "lead",
    to: "planner",
    kind: "assign",
    taskId: "t-plan",
    title: { beginner: "主代理請規劃：這題怎麼拆。", semi: "內部規劃卡。", pro: "assign planner decompose" },
    received: "目標：雙摘要、找坑、政策約束",
    did: "寫出解析 → 檢索 → 並行 → 閘門。",
    returned: "計畫 v1，HITL 條件=風險≥高",
    latencyMs: 420,
    status: "ok",
  },
  {
    id: "m2",
    t: 4.8,
    duration: 1.2,
    from: "lead",
    to: "operator",
    kind: "handoff",
    taskId: "t-parse",
    title: { beginner: "讀檔交給執行代理，保留原文錨點。", semi: "Handoff ParseSpec。", pro: "Task.send operator retain_span" },
    received: "PDF URI + 照片焦點第 8 頁",
    did: "呼叫 pdf.parse。",
    returned: "14 頁、31 條、第 12 條錨點",
    latencyMs: 2140,
    status: "ok",
    slow: true,
  },
  {
    id: "m3",
    t: 9.8,
    duration: 2.0,
    from: "operator",
    to: "lead",
    kind: "return",
    taskId: "t-parse",
    title: { beginner: "執行代理交回：第 12 條幾乎免責。", semi: "Return clause graph。", pro: "return ok artifacts" },
    received: "—",
    did: "理解 ≠ 結論，只交錨點。",
    returned: "w-clause + span p8",
    latencyMs: 180,
    status: "ok",
  },
  {
    id: "m4",
    t: 12.2,
    duration: 0.8,
    from: "lead",
    to: "research",
    kind: "assign",
    taskId: "t-risk",
    title: { beginner: "同一條，請研究代理看法務風險。", semi: "Fan-out A。", pro: "assign counsel.risk" },
    received: "第 12 條錨點",
    did: "問記憶、呼叫 lex。",
    returned: "高風險 + LEGAL-04",
    latencyMs: 6200,
    status: "ok",
  },
  {
    id: "m5",
    t: 12.2,
    duration: 0.8,
    from: "lead",
    to: "designer",
    kind: "assign",
    taskId: "t-deal",
    title: { beginner: "同一條，請設計代理看生意怎麼寫。", semi: "Fan-out B。", pro: "assign desk.commercial" },
    received: "第 12 條 + 付款表",
    did: "查搜尋、開瀏覽器。",
    returned: "能談，但風險在我方",
    latencyMs: 8800,
    status: "ok",
  },
  {
    id: "m6",
    t: 13.4,
    duration: 2.8,
    from: "research",
    to: "memory",
    kind: "run",
    taskId: "t-risk",
    title: { beginner: "研究代理向記憶代理借政策與舊案。", semi: "retrieve semantic+episodic。", pro: "A2A memory.retrieve" },
    received: "query=unlimited liability",
    did: "命中 LEGAL-04、2025 舊案。",
    returned: "hits 0.91 / 0.84",
    latencyMs: 260,
    status: "ok",
  },
  {
    id: "m7",
    t: 21.0,
    duration: 0.8,
    from: "designer",
    to: "designer",
    kind: "timeout",
    taskId: "t-deal",
    title: { beginner: "設計代理打開官網，這一秒沒回應。", semi: "browser timeout。", pro: "A2A fail timeout" },
    received: "url=vendor.example/about",
    did: "等待超時，改條件重試。",
    returned: "error=timeout",
    latencyMs: 2000,
    status: "timeout",
    error: true,
  },
  {
    id: "m8",
    t: 21.6,
    duration: 1.8,
    from: "lead",
    to: "verifier",
    kind: "arbitrate",
    taskId: "t-join",
    title: { beginner: "兩邊都回來了。請驗證：有沒有打架。", semi: "Join + diff。", pro: "arbitrate auto_resolve=false" },
    received: "法務否決 vs 業務可談",
    did: "標記衝突，禁止綜合。",
    returned: "conflict.policy_vs_commercial",
    latencyMs: 140,
    status: "conflict",
  },
  {
    id: "m9",
    t: 23.6,
    duration: 3.4,
    from: "verifier",
    to: "safety",
    kind: "handoff",
    taskId: "t-gate",
    title: { beginner: "驗證把衝突交給安全審查，停給人。", semi: "Escalate HITL。", pro: "handoff safety LEGAL-04" },
    received: "硬約束 + 高風險",
    did: "打開閘門畫面。",
    returned: "等待人類",
    latencyMs: 40,
    status: "blocked",
  },
  {
    id: "m10",
    t: 23.6,
    duration: 3.4,
    from: "safety",
    to: "human",
    kind: "sync",
    taskId: "t-gate",
    title: { beginner: "狀態同步：執行停在你面前。", semi: "blocking gate。", pro: "state=pending user" },
    received: "三選一後果",
    did: "播放強制暫停。",
    returned: "待選擇",
    latencyMs: 0,
    status: "blocked",
  },
  {
    id: "m11",
    t: 27.4,
    duration: 2.2,
    from: "lead",
    to: "research",
    kind: "reassign",
    taskId: "t-redline",
    title: { beginner: "你選了改談判。主代理重新分配：寫必須改的句子。", semi: "Replan negotiate。", pro: "reassign counsel redline" },
    received: "choice=negotiate",
    did: "目標從「雙摘要」加上「必須修改」。",
    returned: "談判清單意圖",
    latencyMs: 380,
    status: "ok",
  },
  {
    id: "m12",
    t: 30.0,
    duration: 2.0,
    from: "lead",
    to: "memory",
    kind: "run",
    taskId: "t-note",
    title: { beginner: "請記憶代理記下這次決定。", semi: "episodic write。", pro: "memory.write CaseNote" },
    received: "decision=negotiate, clause=12",
    did: "寫入情節，不改 SOP。",
    returned: "case-2026-09-07",
    latencyMs: 90,
    status: "ok",
  },
];

export type TaskNode = {
  id: string;
  title: string;
  owner: CastId;
  parent?: string;
  t0: number;
  t1: number;
};

export const TASKS: TaskNode[] = [
  { id: "t-root", title: "合約風險審查與雙摘要", owner: "lead", t0: 0.4, t1: 36.4 },
  { id: "t-plan", title: "拆成可檢查的步驟", owner: "planner", parent: "t-root", t0: 2.2, t1: 4.6 },
  { id: "t-parse", title: "讀原文、交錨點", owner: "operator", parent: "t-root", t0: 4.8, t1: 11.8 },
  { id: "t-risk", title: "法務風險研究", owner: "research", parent: "t-root", t0: 12.2, t1: 18.8 },
  { id: "t-deal", title: "商務摘要與查證", owner: "designer", parent: "t-root", t0: 12.2, t1: 22.8 },
  { id: "t-join", title: "匯流與衝突驗證", owner: "verifier", parent: "t-root", t0: 21.6, t1: 23.4 },
  { id: "t-gate", title: "安全審查 / 人類閘門", owner: "safety", parent: "t-root", t0: 23.6, t1: 27.0 },
  { id: "t-redline", title: "依決定重分配：談判清單", owner: "research", parent: "t-root", t0: 27.4, t1: 29.6 },
  { id: "t-note", title: "寫回情節記憶", owner: "memory", parent: "t-root", t0: 30.0, t1: 32.0 },
];

export const KIND_ZH: Record<MsgKind, string> = {
  assign: "分派",
  run: "子任務",
  return: "回傳",
  handoff: "交接",
  arbitrate: "仲裁",
  reassign: "重分配",
  sync: "狀態同步",
  fail: "失敗",
  timeout: "超時",
};

export const WHY = {
  split: {
    q: "為什麼要拆多代理",
    a: "法務標準與生意標準不該住在同一個腦子。拆開，衝突才會被看見；揉在一起，衝突會變成一段好聽的話。",
  },
  vs: {
    q: "跟一個大模型全包有什麼不同",
    a: "全包是一個人既念書、又判決、又寫稿。多代理是交接單：誰收到什麼、做了什麼、回了什麼，都可以點開。錯了能指到某一張卡。",
  },
  good: {
    q: "優點",
    a: "分工可檢查、可重試、可換手。專業標準不會被文筆平均掉。人類閘門有明確的升級路徑。",
  },
  risk: {
    q: "風險",
    a: "交接會丟上下文、會拖時間、會超時。驗證若被關掉，主代理又會偷偷綜合。多代理不是比較聰明，是比較可被看見。",
  },
};

export const SCHEMA = `type AgentCard = { id, role, name, caps[] };
type A2AMsg = {
  from, to, kind: assign|run|return|handoff|arbitrate|reassign|sync|timeout,
  taskId, received, did, returned, latencyMs, status
};
type TaskNode = { id, title, owner, parent?, t0, t1 };`;

export const LAYOUT = [
  { name: "網路圖", role: "誰連誰。亮線是已經發生的 A2A。" },
  { name: "泳道圖", role: "誰在哪一段時間佔著。最長的那條就是拖慢全局。" },
  { name: "任務樹", role: "根任務如何被拆、被重分配。" },
  { name: "對話流", role: "交接單，不是聊天泡泡。" },
  { name: "協作時間軸", role: "分派 / 回傳 / 仲裁 / 超時 排在同一根尺上。" },
];

export function msgsAt(t: number) {
  return MESSAGES.filter((m) => m.t <= t + 0.05);
}

export function card(id: CastId) {
  return CARDS.find((c) => c.id === id);
}

export function tasksFor(owner: CastId) {
  return TASKS.filter((x) => x.owner === owner);
}

export const SLOWEST = "operator";
export const ERROR_PRONE = "designer";
