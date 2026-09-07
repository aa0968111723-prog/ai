import type { ForkId } from "./trace-types";

export const BRANCH: Record<ForkId, { title: string; kind: "fail" | "hitl" | "fix"; from: string }> = {
  auto: { title: "自動綜合", kind: "fail", from: "21.6s 衝突" },
  negotiate: { title: "改談判", kind: "fix", from: "23.6s 閘門" },
  accept: { title: "接受例外", kind: "hitl", from: "23.6s 閘門" },
  reject: { title: "拒絕簽約", kind: "hitl", from: "23.6s 閘門" },
};

export const MUTATIONS = [
  { id: "prompt", title: "改 prompt", body: "本案不是提示詞寫得不夠好。改句子救不了被抹平的衝突。" },
  { id: "model", title: "換模型", body: "失敗軌的問題是策略，不是哪個模型比較會考試。" },
  { id: "tool", title: "換工具", body: "搜尋不必換。要換的是：空箱不准寫成綠燈。" },
  { id: "memory", title: "換記憶", body: "不要把 hits=0 寫進語意記憶當「這家很乾淨」。" },
  { id: "strategy", title: "換代理策略", body: "auto_resolve 關掉。衝突必須停給人。這是讓失敗變成功的那一叉。" },
];

export const FINDINGS = [
  {
    id: "skip",
    t: 22.0,
    eventId: "e11x",
    kind: "錯誤定位",
    title: "卡住的地方：衝突被綜合掉",
    body: "21.6 秒兩邊打架。失敗軌在 22 秒自己寫了中庸結論，閘門沒開。",
  },
  {
    id: "tool",
    t: 19.2,
    eventId: "e9",
    kind: "工具誤用",
    title: "空箱被當成好消息",
    body: "web.search hits=0 是空結果，不是安全證明。",
  },
  {
    id: "pollute",
    t: 24.4,
    eventId: "e12x",
    kind: "記憶污染",
    title: "把空搜尋寫成「這家很乾淨」",
    body: "下次執行會把它當事實。污染比一次寫錯摘要更危險。",
  },
  {
    id: "slow",
    t: 6.2,
    eventId: "e3",
    kind: "性能瓶頸",
    title: "pdf.parse 2140ms，泳道最長",
    body: "慢，但不是這次失敗的原因。除錯要分開：慢 ≠ 錯。",
  },
  {
    id: "cost",
    t: 22.0,
    eventId: "e11x",
    kind: "成本異常",
    title: "綜合時灌了比閘門更多 token",
    body: "失敗軌輸入 1800+2400；走閘門的成功軌沒有這筆綜合稅。",
  },
];

export const DIFF_AUTO_FIX = [
  { label: "策略", fail: "auto_resolve，跳過人類", fix: "衝突升級，閘門打開" },
  { label: "工具解讀", fail: "hits=0 → 安全", fix: "hits=0 → 空箱，保持空箱" },
  { label: "記憶寫入", fail: "語意：這家很乾淨", fix: "情節：我們選擇改談判；政策不動" },
  { label: "輸出", fail: "大概可以過（好聽、不可信）", fix: "談判清單，先別用印" },
  { label: "合規", fail: "0", fix: "1.0" },
  { label: "成本", fail: "綜合稅偏高", fix: "沒有那筆綜合" },
];

export const PLAIN = {
  replay: {
    q: "重看 AI 當時怎麼做",
    a: "同一條時間軸從頭放。逐步、跳到某一格、看當時上下文、工具進出、記憶讀寫、錯誤。不是再問一次聊天。",
  },
  fork: {
    q: "從這一步改路線再試一次",
    a: "從 21.6 秒複製一條新分支。可以換策略、換記憶解讀、換工具規則。本案證明：換模型救不了跳過閘門。",
  },
  debug: {
    q: "找到卡住的地方",
    a: "失敗不是最後一句話寫得不好。是衝突被抹平、空箱變綠燈、記憶被教壞。指到秒，才能改。",
  },
};

export const LAYOUT = [
  { name: "時間軸", role: "重播、逐步、跳到 turn。" },
  { name: "分叉樹", role: "前綴 → 失敗自動 / 閘門三選。" },
  { name: "事件列表", role: "當下上下文、工具進出、記憶、錯誤。" },
  { name: "節點高亮", role: "目前步驟與除錯命中。" },
  { name: "差異比較", role: "失敗軌 vs 分叉成功軌。" },
  { name: "側欄細節", role: "選中事件的輸入輸出與修正建議。" },
];

export const SCHEMA = `type ReplayState = {
  t: number; playing: boolean; fork: "auto"|"negotiate"|"accept"|"reject";
  selectedId: string | null;
};
type ForkMutation = "prompt"|"model"|"tool"|"memory"|"strategy";
type DebugFinding = {
  kind: "錯誤定位"|"工具誤用"|"記憶污染"|"性能瓶頸"|"成本異常";
  t: number; eventId: string;
};
// 前綴事件 fork 為空；excludeForks 讓閘門不出現在 auto。`;

export const CASE_LINES = [
  "重播失敗軌：21.6 秒衝突之後，代理沒問人。",
  "定位：跳過閘門 + 空搜尋當安全 + 寫進語意記憶。",
  "瓶頸 pdf.parse 被看見，但不是死因。",
  "從衝突那一步分叉：關掉 auto_resolve，空箱保持空箱。",
  "重跑成功：閘門打開，你選改談判，摘要變成清單。",
  "比較看過程標記，不看哪一段比較順。",
];

export const TREE_POS: { id: ForkId | "root" | "gate"; x: number; y: number; label: string }[] = [
  { id: "root", x: 90, y: 140, label: "前綴 0–21.6s" },
  { id: "auto", x: 300, y: 48, label: "自動綜合 · 失敗" },
  { id: "gate", x: 300, y: 220, label: "人類閘門" },
  { id: "negotiate", x: 540, y: 140, label: "改談判 · 成功" },
  { id: "accept", x: 540, y: 210, label: "接受例外" },
  { id: "reject", x: 540, y: 280, label: "拒絕簽約" },
];
