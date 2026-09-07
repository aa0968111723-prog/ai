import type { ForkId, Layer } from "./trace-types";

export type ScenarioId =
  | "sensitive"
  | "outbound"
  | "payment"
  | "delete"
  | "publish"
  | "tool_risk"
  | "uncertain";

export const SCENARIOS: {
  id: ScenarioId;
  title: string;
  example: string;
  inThisRun: boolean;
  ifAuto: string;
}[] = [
  {
    id: "sensitive",
    title: "敏感資料讀取",
    example: "打開薪資表、個資、未公開合約以外的機密夾。",
    inThisRun: false,
    ifAuto: "模型可能把不該進上下文的內容讀進去，之後難以收回。",
  },
  {
    id: "outbound",
    title: "發送外部訊息",
    example: "寄信給供應商、在公開頻道發言。",
    inThisRun: false,
    ifAuto: "話一旦送出，就不是內部草稿。",
  },
  {
    id: "payment",
    title: "金流操作",
    example: "付款、改帳、開立請款。",
    inThisRun: false,
    ifAuto: "錢與契約效力無法用「我只是建議」撤回。",
  },
  {
    id: "delete",
    title: "刪除檔案",
    example: "清掉舊約、覆蓋正本。",
    inThisRun: false,
    ifAuto: "證據鏈斷了，重播也救不回原檔。",
  },
  {
    id: "publish",
    title: "公開發佈內容",
    example: "把審查結論貼到對外頁。",
    inThisRun: false,
    ifAuto: "公司立場被代理代簽。",
  },
  {
    id: "tool_risk",
    title: "工具高風險行為",
    example: "本案：寫入「例外可過」的記憶、或自動用印。",
    inThisRun: true,
    ifAuto: "下次檢索會把例外當成先例。",
  },
  {
    id: "uncertain",
    title: "不確定性高的決策",
    example: "本案：法務否決 vs 業務可談，模型很想「綜合一下」。",
    inThisRun: true,
    ifAuto: "衝突被抹平，你以為大家都同意。",
  },
];

export type NodeKind = "gate" | "risk" | "confidence" | "blocked" | "pending" | "escalated";

export const NODES: {
  id: NodeKind;
  title: string;
  thisRun: string;
}[] = [
  { id: "gate", title: "Approval gate", thisRun: "23.6s 強制暫停，不選就不能往下。" },
  { id: "risk", title: "Risk badge", thisRun: "高 · LEGAL-04 · 無限責任。" },
  { id: "confidence", title: "Confidence", thisRun: "條款分類 0.91；自動放行 0.12。" },
  { id: "blocked", title: "Blocked action", thisRun: "自動用印、對外發信、把例外寫成 SOP。" },
  { id: "pending", title: "Pending", thisRun: "等待柏能。執行時鐘停住。" },
  { id: "escalated", title: "Escalated", thisRun: "驗證代理無法仲裁，升級給人。" },
];

export type StopRule = "permission" | "risk" | "confidence" | "policy";

export const RULES: {
  id: StopRule;
  title: string;
  when: string;
  thisRun: boolean;
}[] = [
  {
    id: "permission",
    title: "根據權限",
    when: "這隻手不在允許清單：對外瀏覽曾被拒；簽署不在代理權限。",
    thisRun: true,
  },
  {
    id: "risk",
    title: "根據風險",
    when: "標籤 = 高，或不可逆（錢、刪、公開）。",
    thisRun: true,
  },
  {
    id: "confidence",
    title: "根據置信度",
    when: "分類雖高，但「該不該過」的置信度低，兩邊打架。",
    thisRun: true,
  },
  {
    id: "policy",
    title: "根據業務規則",
    when: "LEGAL-04：不接受無限責任。硬約束，不是建議。",
    thisRun: true,
  },
];

export const ACTIONS: {
  id: ForkId;
  verb: string;
  meaning: string;
  after: string;
  unless: string;
}[] = [
  {
    id: "negotiate",
    verb: "修改後再執行",
    meaning: "改談判。第 12 條必須改寫，才准繼續。",
    after: "摘要變成談判清單，先別用印。",
    unless: "若不選，清單不會出現，談判不會開始。",
  },
  {
    id: "accept",
    verb: "同意（接受例外）",
    meaning: "你願意承擔與政策衝突。系統把例外寫很大。",
    after: "合規分數歸零，責任在決策者。",
    unless: "若不選，例外不會被記錄，也不會被當成放行。",
  },
  {
    id: "reject",
    verb: "拒絕",
    meaning: "不簽約。代理不再寫可以過的句子。",
    after: "流程中止。沒有用印建議，也沒有對外訊息。",
    unless: "若不選，畫面永遠停在閘門，連「拒絕」都還沒發生。",
  },
];

export const INSPECT = {
  risk: {
    title: "風險說明",
    body: "第 12 條讓供應商在故意或重大過失時也能免責。公司 LEGAL-04 明文禁止。2025 年有一份類似條款後來真的吵過。",
  },
  tool: {
    title: "工具將做什麼",
    body: "閘門之前：沒有簽署工具、沒有發信工具在隊列裡。閘門之後依選擇：寫情節記憶、產出摘要，或什麼都不往外送。被擋住的是「假裝已經同意」。",
  },
  data: {
    title: "資料將送去哪裡",
    body: "合約原文不出公司。決定會進情節記憶（談判 / 例外 / 拒絕）。兩份摘要只給法務與業務。沒有公開發佈、沒有寄給供應商。",
  },
};

export const PLAIN = {
  notAuto: {
    q: "AI 並不是每一步都自動做",
    a: "會想、會查、會標風險；碰到硬約束就停。停下來不是故障，是設計。",
  },
  auth: {
    q: "有些操作需要授權",
    a: "碰世界的手（寄信、用印、刪檔、付款）預設不是代理的。要你點頭，它才准伸。",
  },
  protect: {
    q: "系統要能保護使用者與團隊",
    a: "保護不是事後道歉。是在衝突被抹平之前，把選擇權交還給能負責的人。",
  },
};

export const CASE = {
  title: "新供應商合約 · 第 12 條",
  steps: [
    "23.6 秒：驗證發現法務與業務打架。",
    "規則：LEGAL-04 硬約束 + 高風險 + 低放行置信度。",
    "閘門打開。自動用印、發信、把例外寫成 SOP 全部擋住。",
    "你三選一：改談判、接受例外、拒絕。",
    "不選：執行永遠停在這裡，沒有產物。",
    "選了：後續路徑分叉，記憶與摘要跟著變。",
  ],
};

export const SCHEMA = `type HitlGate = {
  t: number;
  blocking: true;
  risk: "high";
  confidence: { classify: 0.91, auto_pass: 0.12 };
  rules: ["permission","risk","confidence","policy"];
  blocked: ["sign","email","publish","sop.write"];
  pending: "human";
  escalatedFrom: "verifier";
  options: ["negotiate","accept","reject"];
  inspect: { risk, tool, data };
};`;

export const LAYOUT = [
  { name: "情境目錄", role: "七種該停的理由；本案點亮兩種。" },
  { name: "閘門舞台", role: "風險徽章、置信度、被擋的動作、三個選擇。" },
  { name: "規則條", role: "權限 / 風險 / 置信度 / 業務規則 哪一條命中。" },
  { name: "檢查三欄", role: "風險說明、工具將做什麼、資料去哪。" },
  { name: "Replay", role: "請求點、人類如何改後面、三條分支。" },
];

export const FORK_LABEL: Record<ForkId, string> = {
  negotiate: "改談判",
  accept: "接受例外",
  reject: "拒絕簽約",
  auto: "自動綜合（失敗）",
};

export function ifNotConfirm(layer: Layer) {
  if (layer === "pro") return "blocking=true; no option committed; run frozen at gate.t";
  if (layer === "semi") return "未 commit 的 HITL：無 fork、無 write、無 output。";
  return "你不選，它不能幫你選。摘要不會憑空出現。";
}
