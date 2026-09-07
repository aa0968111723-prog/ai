export const LAYERS = [
  { id: "runtime", title: "Runtime", role: "真正跑代理的地方。澄鏡不自建 runtime。" },
  { id: "adapter", title: "Adapters", role: "把 OpenAI Agents / LangGraph / 自架 / MCP / A2A 編成 lucid.events/1。" },
  { id: "bus", title: "Event bus", role: "只做追加。不准在總線上「綜合」衝突。" },
  { id: "store", title: "Storage", role: "事件、中繼資料、檔案、記憶索引、評測分開存。" },
  { id: "replay", title: "Replay engine", role: "seek、逐步、分叉、比較。讀事件，不重跑模型（除非明確重跑）。" },
  { id: "viz", title: "Visualization", role: "時間軸、圖譜、狀態機、多模態對齊。前端主場。" },
  { id: "app", title: "前端研究室", role: "現在這套畫面。沒有訊息泡泡當主視圖。" },
  { id: "obs", title: "Observability", role: "觀測「研究系統自己」：攝入延遲、掉事件。別和代理 trace 混在一起。" },
  { id: "auth", title: "Auth / Permission", role: "第五階段才做登入。權限先畫在工具閘門上，不當 IdP。" },
];

export const DIAGRAM = `使用者 / 講師
    │  看過程，不聊天
    ▼
[ 澄鏡前端 ]
  時間軸 · 圖譜 · 狀態機 · 多模態軌 · 閘門 · 重播
    │  lucid.events/1
    ▼
[ Replay + Visualization engine ]
    │
    ▼
[ Event store ────── Object store ────── Metadata DB ]
    ▲                    ▲  PDF/音訊/圖      ▲  run/session/fork
    │
[ Event bus : append-only ]
    ▲
[ Adapters ]
    ├── OpenAI Agents
    ├── LangGraph
    ├── 自架 workflow
    ├── MCP server
    └── A2A / Browser / Code / API
    ▲
[ 外部 Runtime ]   ← 不在澄鏡裡重寫`;

export const FRONT = [
  { title: "視覺圖譜", now: "SVG 角色與交接。", next: "超過 50 節點才虛擬化；不要先上畫布編輯器。" },
  { title: "時間軸", now: "單一 run 的泳道 + seek。", next: "事件列表虛擬滾動；禁止做成聊天紀錄。" },
  { title: "狀態機圖", now: "邏輯研究室已有。", next: "與事件 status 對齊，死狀態要畫得出來。" },
  { title: "多模態同步", now: "七軌 MediaCue。", next: "真實 media 用物件存儲 URI，不內嵌 base64。" },
  { title: "大量事件", now: "示範 < 80 事件。", next: "windowing；先為 2 萬事件設計，不要為 200 萬。" },
  { title: "新手 / 進階", now: "三層解讀全域切換。", next: "層級只改摺疊，不准分叉成兩套產品。" },
];

export const BACK = [
  { title: "Event ingestion", body: "HTTP 批次 + SSE。一筆事件必須可重放。失敗要能補傳，不准靜默丟。" },
  { title: "Trace storage", body: "MVP：物件裡的 JSONL + 關聯庫的 run 列。不要一開始上 Kafka。" },
  { title: "Run playback", body: "讀取 + seek。重跑模型是明確的 fork 動作，不是按播放就扣 token。" },
  { title: "Adapter layer", body: "每個 runtime 一個轉換器，輸出同一信封。禁止前端直接吃原廠 JSON。" },
  { title: "File / media", body: "合約、錄音、畫面進物件存儲。事件只留 URI 與時間戳。" },
  { title: "Memory indexing", body: "第二階段。檢索過程本身也是事件，不是背景魔法。" },
  { title: "Evaluation logs", body: "綁步驟，不綁總分。與分析庫分開，免得變成儀表板產品。" },
];

export const ADAPTERS = [
  { id: "openai", title: "OpenAI Agents 類", map: "run item / span → model_* / tool_* / user_approval_*。" },
  { id: "langgraph", title: "LangGraph 類", map: "node start/end、checkpoint、interrupt → 狀態與閘門。" },
  { id: "custom", title: "自架 agent", map: "直接 emit lucid.events/1。這是第一個該做的適配器。" },
  { id: "mcp", title: "MCP server", map: "tools/list、tools/call、通知 → catalog / tool_called。" },
  { id: "a2a", title: "A2A agent", map: "handoff_started/completed、任務回傳、仲裁。" },
  { id: "tools", title: "Browser / code / API", map: "一律當工具家族。權限拒絕是一等事件。" },
];

export const STORES = [
  { id: "event", title: "event store", body: "追加寫、按 run_id 讀、按 t 排序。不可變。" },
  { id: "meta", title: "relational metadata", body: "run、session、fork、誰在閘門按了什麼。" },
  { id: "vector", title: "vector / memory store", body: "第二階段。索引失敗也要留下事件。" },
  { id: "object", title: "object storage", body: "PDF、音訊、影片、截圖。事件不夾檔。" },
  { id: "analytics", title: "analytics store", body: "第五階段。步驟級評測，不是首頁大數字。" },
];

export const PHASES = [
  {
    id: "p1",
    title: "Phase 1 · MVP",
    goal: "一條真實（或錄製）執行能被暫停、指認、用三層語言讀完。",
    features: ["事件信封凍結", "自架 adapter", "時間軸 + 檢查器", "人類閘門三選", "入門層人話"],
    screens: ["執行畫面", "事件總線", "閘門"],
    tech: ["前端現有研究室", "JSONL trace", "無登入"],
    risk: "做成聊天 + 側欄時間軸。",
    accept: ["外行能指到工具那一格", "不選閘門就沒有產物", "沒有訊息泡泡當主視圖"],
  },
  {
    id: "p2",
    title: "Phase 2 · 多代理與記憶",
    goal: "交接看得到，記憶讀寫點得亮。",
    features: ["A2A 交接", "四層記憶", "空箱不准當綠燈", "圖譜 ↔ 時間軸跳轉"],
    screens: ["圖譜", "記憶腦", "觀測台"],
    tech: ["handoff 事件", "memory_read/write", "權限拒絕事件"],
    risk: "圖譜變成可拖的白板。",
    accept: ["法務與業務打架可見", "沒讀政策就不能說依規定"],
  },
  {
    id: "p3",
    title: "Phase 3 · 多模態",
    goal: "聲音、圖、影片、文件、畫面同一根尺。",
    features: ["MediaCue", "反查決策", "物件存儲 URI"],
    screens: ["多模態研究室"],
    tech: ["object storage", "轉寫對齊", "不內嵌媒體"],
    risk: "做成影音播放器。",
    accept: ["點一段語音能跳到當時判斷", "附件不是三個圖示"],
  },
  {
    id: "p4",
    title: "Phase 4 · Replay / Compare / Teaching",
    goal: "失敗能重播，分叉能對照，外行能走課。",
    features: ["逐步重播", "策略分叉", "除錯五類", "超入門教案"],
    screens: ["重播", "教學"],
    tech: ["fork 為資料而非 git", "重跑模型需明示"],
    risk: "教學做成另一套 CMS / 聊天導師。",
    accept: ["能指到秒說明失敗", "三天後團隊共用：空箱、閘門、不要綜合"],
  },
  {
    id: "p5",
    title: "Phase 5 · 研究平台化",
    goal: "多人、權限、實驗集、真實接入。這時才像平台。",
    features: ["登入與專案", "第二個 adapter", "評測綁步驟", "註釋分享"],
    screens: ["專案列表（新）", "評測"],
    tech: ["Auth", "Postgres", "第二 runtime"],
    risk: "儀表板化、排行榜化。",
    accept: ["同一個任務兩條 trace 可比較", "平台指標不蓋過過程畫面"],
  },
];

export const FIRST = [
  "凍結 lucid.events/1 的 MVP 欄位。",
  "自架 adapter：錄製一條合約審查，能重播。",
  "執行畫面：時間軸、檢查器、三層解讀、閘門。",
  "一個失敗態：空搜尋或權限拒絕。",
];

export const NOT_FIRST = [
  "聊天主畫面、prompt 遊樂場、模型排行。",
  "自建 agent runtime。",
  "Kafka、服務網格、多租戶。",
  "登入 / SSO / 細粒度 ACL。",
  "向量庫當第一優先。",
  "可自由拖曳的白板圖譜。",
  "為每個框架寫完美適配器。",
];

export const DRIFT = [
  { title: "變成聊天 UI", how: "主視圖永遠是時間軸 / 圖譜 / 閘門。輸入只是碼頭。" },
  { title: "變成 LangSmith 複製品", how: "外行層是產品核心，不是工程師除錯的附贈。" },
  { title: "變成儀表板", how: "分數只出現在比較畫面，不出現在首頁大數字。" },
  { title: "適配器爆炸", how: "第一年最多兩個 runtime。其餘用 JSONL 匯入。" },
  { title: "教學分家", how: "教案必須綁同一條 run，不准另做劇本系統。" },
  { title: "過早平台化", how: "沒有一條可重播的失敗軌，不准做專案與權限。" },
];

export const TASKS = [
  { phase: "1", name: "信封 schema 凍結與 fixture", owner: "事件" },
  { phase: "1", name: "自架 adapter：合約審查 JSONL", owner: "適配" },
  { phase: "1", name: "執行畫面 seek / 逐步 / 檢查器", owner: "前端" },
  { phase: "1", name: "人類閘門寫回 fork", owner: "前端" },
  { phase: "1", name: "攝入 API（可先檔案匯入）", owner: "後端" },
  { phase: "2", name: "handoff 與衝突事件", owner: "適配" },
  { phase: "2", name: "記憶讀寫與空箱規則", owner: "前端" },
  { phase: "2", name: "MCP 目錄與權限拒絕", owner: "觀測" },
  { phase: "3", name: "物件存儲 + MediaCue", owner: "後端" },
  { phase: "3", name: "七軌對齊與反查", owner: "前端" },
  { phase: "4", name: "fork 資料模型與比較表", owner: "重播" },
  { phase: "4", name: "除錯發現綁 eventId", owner: "重播" },
  { phase: "4", name: "超入門走課綁同一 run", owner: "教學" },
  { phase: "5", name: "第二 adapter + Auth", owner: "平台" },
];

export const MVP = [
  "一條可重播的 run（含至少一次工具失敗或空箱）",
  "lucid.events/1 MVP 欄位",
  "時間軸 + 步驟檢查器 + 三層語言",
  "閘門：同意 / 拒絕 / 修改後再執行",
  "沒有聊天主視圖",
  "沒有登入",
  "沒有自建 runtime",
];

export const RISKS = [
  { level: "高", title: "產品滑向聊天", accept: "任何新畫面先問：沒有泡泡還能不能完成這件事。" },
  { level: "高", title: "事件模型未凍就接第二框架", accept: "第二 adapter 前必須有 fixture 相容測試。" },
  { level: "中", title: "重播被做成重跑", accept: "播放 = 讀事件。重跑要另開 fork 並計成本。" },
  { level: "中", title: "媒體把系統拖垮", accept: "事件只存 URI。示範用短音訊。" },
  { level: "中", title: "圖譜可編輯", accept: "節點不可拖去「變好看」。位置由時間與角色決定。" },
  { level: "低", title: "過早觀察系統自己", accept: "Phase 5 再做平台 observability。" },
];

export const ADVICE = [
  "同一條示範任務貫穿所有畫面。換案例 = 新產品風險。",
  "前端可以先於後端：JSONL 就是 MVP 儲存。",
  "每週一次外行走課。他們看不懂的詞，從入門層刪掉。",
  "工程師想加的功能，先問會不會讓閘門變小。",
  "團隊共同語言先於技術選型：空箱、閘門、污染、不要綜合。",
];
