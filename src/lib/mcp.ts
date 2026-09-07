import type { Layer } from "./trace-types";

export type ToolPhase = "registry" | "schema" | "select" | "call" | "result" | "permit" | "error";

export const ANATOMY: {
  id: ToolPhase;
  title: string;
  beginner: string;
  pro: string;
}[] = [
  { id: "registry", title: "工具目錄", beginner: "代理手上有哪些手腳，先列出來。", pro: "Tool registry：id、server、schema 版本。" },
  { id: "schema", title: "說明書", beginner: "這個工具吃什麼、吐什麼，不能亂塞。", pro: "JSON Schema in/out，MCP tools/list。" },
  { id: "select", title: "為什麼選它", beginner: "為什麼伸這隻手，不是另一隻。", pro: "tool_selected reason，對比未選項。" },
  { id: "call", title: "伸手出去", beginner: "參數已送出，正在碰世界。", pro: "tools/call request + span 開端。" },
  { id: "result", title: "東西回來", beginner: "拿到貨物、空箱、或裂縫。", pro: "tools/call result / isError。" },
  { id: "permit", title: "准不准用", beginner: "有些手要你點頭才能伸。", pro: "OAuth / allowlist / HITL scope。" },
  { id: "error", title: "失敗怎麼辦", beginner: "超時、拒絕、空結果，長得都不一樣。", pro: "retry / fallback / escalate。" },
];

export type McpServer = {
  id: string;
  name: string;
  protocol: "mcp" | "a2a";
  status: "up" | "degraded" | "down";
  beginner: string;
  resources: { uri: string; label: string }[];
  scopes: string[];
  calls: number;
  ok: number;
};

export const SERVERS: McpServer[] = [
  {
    id: "docs.local",
    name: "docs.local",
    protocol: "mcp",
    status: "up",
    beginner: "檔案的手：讀 PDF、拆頁、認字。",
    resources: [{ uri: "file://contracts/供應商主合約.pdf", label: "合約原檔" }],
    scopes: ["files:read"],
    calls: 1,
    ok: 1,
  },
  {
    id: "web.lookup",
    name: "web.lookup",
    protocol: "mcp",
    status: "up",
    beginner: "搜尋的手：出門問公開世界。",
    resources: [{ uri: "search://entity", label: "公司名索引" }],
    scopes: ["web:search"],
    calls: 1,
    ok: 1,
  },
  {
    id: "web.browse",
    name: "web.browse",
    protocol: "mcp",
    status: "degraded",
    beginner: "瀏覽器的手：真的打開網頁看一眼。",
    resources: [{ uri: "https://vendor.example/about", label: "供應商官網" }],
    scopes: ["browse:external"],
    calls: 2,
    ok: 1,
  },
  {
    id: "corp.memory",
    name: "corp.memory",
    protocol: "mcp",
    status: "up",
    beginner: "記憶的手：問公司以前怎麼規定。",
    resources: [{ uri: "memory://semantic/LEGAL-04", label: "政策" }],
    scopes: ["memory:read", "memory:write"],
    calls: 3,
    ok: 3,
  },
  {
    id: "legal.lex",
    name: "legal.lex",
    protocol: "mcp",
    status: "up",
    beginner: "法律分類的手：把句子貼上風險標。",
    resources: [{ uri: "lex://TW/liability", label: "責任條款標籤" }],
    scopes: ["lex:classify"],
    calls: 1,
    ok: 1,
  },
  {
    id: "runtime",
    name: "runtime",
    protocol: "a2a",
    status: "up",
    beginner: "不是手，是交接單：把貨物遞給下一個代理。",
    resources: [],
    scopes: ["a2a:task"],
    calls: 2,
    ok: 2,
  },
];

export type CatalogTool = {
  id: string;
  name: string;
  serverId: string;
  kind: "file" | "search" | "browser" | "memory" | "lex" | "handoff";
  metaphor: string;
  purpose: Record<Layer, string>;
  schemaIn: string;
  schemaOut: string;
  permission: string;
  whyNotModel: string;
};

export const CATALOG: CatalogTool[] = [
  {
    id: "pdf.parse",
    name: "pdf.parse",
    serverId: "docs.local",
    kind: "file",
    metaphor: "檔案的手",
    purpose: {
      beginner: "把合約拆成可指認的頁與句。",
      semi: "PDF → pages, clauses, bbox。",
      pro: "MCP docs.local::pdf.parse {file, ocr, clause_split}",
    },
    schemaIn: '{ "file": "uri", "ocr": true, "clause_split": true }',
    schemaOut: '{ "pages": 14, "clauses": 31, "focus": "p8.liability" }',
    permission: "files:read · 公司庫內檔案，預設可用",
    whyNotModel: "模型會編出看起來像條款的句子。這隻手去碰原檔。",
  },
  {
    id: "web.search",
    name: "web.search",
    serverId: "web.lookup",
    kind: "search",
    metaphor: "搜尋的手",
    purpose: {
      beginner: "問公開世界：這家公司有沒有吵過。",
      semi: "實體檢索，空結果也是資訊。",
      pro: "web.lookup::search q, recency=365d",
    },
    schemaIn: '{ "q": "string", "recency": "365d" }',
    schemaOut: '{ "hits": 0 }',
    permission: "web:search · 允許公開檢索",
    whyNotModel: "訓練資料不是今天的新聞。沒伸出手，就不能說「查過了」。",
  },
  {
    id: "browser.open",
    name: "browser.open",
    serverId: "web.browse",
    kind: "browser",
    metaphor: "瀏覽器的手",
    purpose: {
      beginner: "真的打開官網看一眼，不是只搜標題。",
      semi: "navigate + snapshot。外部網要批准。",
      pro: "web.browse::open url, wait=networkidle",
    },
    schemaIn: '{ "url": "https://…", "wait": "networkidle" }',
    schemaOut: '{ "title": "About", "litigation_section": false }',
    permission: "browse:external · 需允許清單或人類點頭",
    whyNotModel: "搜尋沒打到，不代表頁面上沒寫。要打開才算看過。",
  },
  {
    id: "memory.retrieve",
    name: "memory.retrieve",
    serverId: "corp.memory",
    kind: "memory",
    metaphor: "記憶的手",
    purpose: {
      beginner: "問公司：以前怎麼規定、有沒有踩過。",
      semi: "semantic + episodic retrieve。",
      pro: "corp.memory::retrieve k=5 min_score=0.72",
    },
    schemaIn: '{ "stores": ["semantic","episodic"], "q": "string" }',
    schemaOut: '{ "hits": ["LEGAL-04","case-2025-08"] }',
    permission: "memory:read",
    whyNotModel: "權重裡沒有 LEGAL-04。沒讀記憶，就不能說依規定。",
  },
  {
    id: "memory.write",
    name: "memory.write",
    serverId: "corp.memory",
    kind: "memory",
    metaphor: "記憶的手",
    purpose: {
      beginner: "把這次決定記下來，下次才找得到。",
      semi: "episodic CaseNote。",
      pro: "corp.memory::write store=episodic",
    },
    schemaIn: '{ "store": "episodic", "note": "CaseNote" }',
    schemaOut: '{ "id": "case-2026-09-07" }',
    permission: "memory:write",
    whyNotModel: "不寫回，下次又像第一天上班。",
  },
  {
    id: "contract.lex",
    name: "contract.lex",
    serverId: "legal.lex",
    kind: "lex",
    metaphor: "分類的手",
    purpose: {
      beginner: "把「好像危險」變成對得上的標籤。",
      semi: "liability.unlimited + severity。",
      pro: "legal.lex::classify jurisdiction=TW",
    },
    schemaIn: '{ "clause_id": "12", "jurisdiction": "TW" }',
    schemaOut: '{ "label": "liability.unlimited", "severity": "high" }',
    permission: "lex:classify",
    whyNotModel: "閘門條件必須是枚舉，不能是一段讀後感。",
  },
  {
    id: "a2a.handoff",
    name: "a2a.handoff",
    serverId: "runtime",
    kind: "handoff",
    metaphor: "交接單",
    purpose: {
      beginner: "把看完的東西交給下一個該看的人。",
      semi: "A2A Task.send。",
      pro: "Task.send artifact URIs + policy",
    },
    schemaIn: '{ "to": "agent", "contract": {} }',
    schemaOut: '{ "status": "accepted" }',
    permission: "a2a:task",
    whyNotModel: "同一腦子既看書又做法官，衝突會被抹平。",
  },
];

export type PortCall = {
  id: string;
  t: number;
  duration: number;
  eventId?: string;
  toolId: string;
  agent: string;
  phase: "select" | "permit" | "call" | "result" | "error" | "retry";
  status: "ok" | "empty" | "denied" | "timeout" | "pending";
  why: Record<Layer, string>;
  next: Record<Layer, string>;
  args?: string;
  result?: string;
};

export const CALLS: PortCall[] = [
  {
    id: "k1",
    t: 4.8,
    duration: 0.4,
    eventId: "e2",
    toolId: "a2a.handoff",
    agent: "協調者",
    phase: "select",
    status: "ok",
    why: {
      beginner: "讀檔這件事，要交給文件代理，不是自己編。",
      semi: "選交接而不是直接生成摘要。",
      pro: "tool_selected a2a.handoff reason=delegate_parse",
    },
    next: {
      beginner: "下一隻手會是檔案工具。",
      semi: "handoff → pdf.parse。",
      pro: "span handoff then MCP parse",
    },
  },
  {
    id: "k2",
    t: 6.2,
    duration: 3.4,
    eventId: "e3",
    toolId: "pdf.parse",
    agent: "文件代理",
    phase: "call",
    status: "ok",
    why: {
      beginner: "要真的看第 8 頁，不能靠想像。",
      semi: "需要 bbox 與條款切塊，所以不裸讀。",
      pro: "need_span_grounding",
    },
    next: {
      beginner: "31 條條款回來，第 12 條被標出。",
      semi: "focus=p8.liability 進入工作記憶。",
      pro: "result.clauses[12] → wm.clause12",
    },
    args: '{ "file": "供應商主合約.pdf", "ocr": true, "clause_split": true }',
    result: '{ "pages": 14, "clauses": 31, "focus": "p8.liability" }',
  },
  {
    id: "k3",
    t: 13.4,
    duration: 2.8,
    eventId: "e6",
    toolId: "memory.retrieve",
    agent: "法務代理",
    phase: "call",
    status: "ok",
    why: {
      beginner: "要問公司規定，不能靠自己覺得危險。",
      semi: "對上 LEGAL-04 與舊案。",
      pro: "stores=[semantic,episodic]",
    },
    next: {
      beginner: "有政策依據，才能貼高風險。",
      semi: "hits 驅動 contract.lex。",
      pro: "LEGAL-04 0.91 → lex",
    },
    args: '{ "stores": ["semantic","episodic"], "q": "unlimited liability waiver" }',
    result: '{ "hits": ["s-policy","e-2025"] }',
  },
  {
    id: "k4",
    t: 16.4,
    duration: 2.4,
    eventId: "e7",
    toolId: "contract.lex",
    agent: "法務代理",
    phase: "result",
    status: "ok",
    why: {
      beginner: "要把感覺變成對得上的標籤。",
      semi: "枚舉才能觸發閘門。",
      pro: "label must be enum for guardrail",
    },
    next: {
      beginner: "高風險 → 稍後要請你簽名。",
      semi: "severity=high && policy.hard。",
      pro: "guardrail_triggered LEGAL-04",
    },
    args: '{ "clause_id": "12", "jurisdiction": "TW" }',
    result: '{ "label": "liability.unlimited", "severity": "high" }',
  },
  {
    id: "k5",
    t: 19.2,
    duration: 2.0,
    eventId: "e9",
    toolId: "web.search",
    agent: "業務代理",
    phase: "result",
    status: "empty",
    why: {
      beginner: "查查公開爭議。沒查到不是好消息。",
      semi: "hits=0 ≠ safe。",
      pro: "empty result is_error=false",
    },
    next: {
      beginner: "搜尋沒打到，改用瀏覽器打開官網。",
      semi: "fallback browser.open。",
      pro: "empty → permit browse:external",
    },
    args: '{ "q": "供應商 訴訟 OR 爭議", "recency": "365d" }',
    result: '{ "hits": 0 }',
  },
  {
    id: "k6",
    t: 20.4,
    duration: 0.6,
    toolId: "browser.open",
    agent: "業務代理",
    phase: "permit",
    status: "denied",
    why: {
      beginner: "打開外部網站，要先准這隻手。",
      semi: "browse:external 不在預設允許清單。",
      pro: "permission denied allowlist miss",
    },
    next: {
      beginner: "協調者代為批准允許清單中的官網。",
      semi: "scope 批准後重試。",
      pro: "grant vendor.example then retry",
    },
    args: '{ "url": "https://vendor.example/about" }',
  },
  {
    id: "k7",
    t: 21.0,
    duration: 0.8,
    toolId: "browser.open",
    agent: "業務代理",
    phase: "error",
    status: "timeout",
    why: {
      beginner: "准了，但官網這一秒沒回應。",
      semi: "timeout 2s，不是拒絕。",
      pro: "tools/call error code=-32001 timeout",
    },
    next: {
      beginner: "再試一次，換等待條件。",
      semi: "retry wait=domcontentloaded。",
      pro: "retry_started attempt=2",
    },
    args: '{ "url": "https://vendor.example/about", "wait": "networkidle" }',
    result: '{ "error": "timeout" }',
  },
  {
    id: "k8",
    t: 21.9,
    duration: 1.1,
    toolId: "browser.open",
    agent: "業務代理",
    phase: "retry",
    status: "ok",
    why: {
      beginner: "第二次打開，看到關於頁，沒有訴訟欄。",
      semi: "snapshot：無 litigation section。",
      pro: "ok after retry; still ≠ clause-safe",
    },
    next: {
      beginner: "官網乾淨，坑仍在合約文字。兩邊結論要匯流。",
      semi: "browser 結果不否決 lex 高風險。",
      pro: "no auto_resolve; join e10 conflict",
    },
    args: '{ "url": "https://vendor.example/about", "wait": "domcontentloaded" }',
    result: '{ "title": "About", "litigation_section": false }',
  },
  {
    id: "k9",
    t: 30.0,
    duration: 2.0,
    eventId: "e13n",
    toolId: "memory.write",
    agent: "協調者",
    phase: "call",
    status: "ok",
    why: {
      beginner: "你選了改談判，要把這次記下來。",
      semi: "情節記憶 CaseNote。",
      pro: "write episodic decision=negotiate",
    },
    next: {
      beginner: "下次再遇類似條款，找得到這次的選擇。",
      semi: "不覆蓋政策。",
      pro: "SOP untouched",
    },
    args: '{ "store": "episodic", "decision": "negotiate", "clause": 12 }',
    result: '{ "id": "case-2026-09-07" }',
  },
];

export const PLAIN = {
  tool: {
    q: "工具是什麼",
    a: "工具是代理的手腳。模型會想、會說；手腳才碰得了檔案、網頁、資料庫。沒有手腳，它只能在自己的想像裡完成任務。",
  },
  mcp: {
    q: "MCP 是什麼",
    a: "MCP 是手腳怎麼接上外部設備的標準插座。同一個插座，可以接檔案櫃、搜尋、瀏覽器。澄鏡把插座畫成港口：看見呼叫，不只看見結果。",
  },
  need: {
    q: "為什麼需要工具",
    a: "合約在 PDF 裡，政策在公司記憶裡，官網在防火牆外。這些都不在模型腦子裡。不伸手，就是在編。",
  },
  notmodel: {
    q: "為什麼不能只靠模型自己回答",
    a: "模型很會把缺席的證據講得像看過。工具把「看過」變成可回放的貨物：參數出去、結果回來、失敗也留下裂縫。",
  },
};

export const SCHEMA = `type PortCall = {
  id: string; t: number; duration: number;
  toolId: string; serverId: string; agent: string;
  phase: "select"|"permit"|"call"|"result"|"error"|"retry";
  status: "ok"|"empty"|"denied"|"timeout"|"pending";
  why: { beginner, semi, pro };
  next: { beginner, semi, pro };  // 結果如何影響下一步
  args?: object; result?: object;
  permission?: { scope: string; granted: boolean };
};`;

export const UI_BLOCKS = [
  { name: "白話四問", role: "工具 / MCP / 為什麼需要 / 為什麼不能只靠模型。" },
  { name: "七段解剖", role: "目錄→說明書→選擇→呼叫→結果→權限→失敗。" },
  { name: "伺服器港口圖", role: "MCP server 當插座，tools 當插腳，狀態與成功率。" },
  { name: "這次呼叫路徑", role: "檔案 → 搜尋 → 瀏覽器批准/超時/重試 → 寫回。" },
  { name: "工具詳情", role: "schema、權限、為什麼不靠模型、歷次呼叫。" },
  { name: "伺服器詳情", role: "resources、scopes、可用、次數。" },
  { name: "為什麼 / 下一步", role: "選它的理由，貨物如何改寫計畫。" },
];

export const CASE_LINES = [
  "檔案的手：pdf.parse 拆開第 8 頁，31 條條款落地。",
  "記憶的手：retrieve 對上 LEGAL-04 與 2025 舊案。",
  "分類的手：lex 標高風險，準備人類閘門。",
  "搜尋的手：web.search 命中 0。空箱，不是綠燈。",
  "瀏覽器的手：要開官網，權限先被拒。",
  "失敗：第一次打開超時。長得不像拒絕。",
  "重試成功：關於頁沒有訴訟欄。坑仍在合約文字。",
  "寫回：你的決定進情節記憶，下次找得到。",
];

export function callsAt(t: number) {
  return CALLS.filter((c) => c.t <= t + 0.05);
}

export function toolById(id: string) {
  return CATALOG.find((x) => x.id === id);
}

export function serverById(id: string) {
  return SERVERS.find((x) => x.id === id);
}
