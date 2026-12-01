import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as VALUES, d as FEATURE_MAP, f as LAYER_GUIDE, g as TREE, h as PRODUCT, l as BRIEFING, m as POSITIONING, n as cn, p as PAGES, u as BUILD_ORDER } from "./router-DOJwx5EX.mjs";
import { t as Button } from "./button-QqHfNWOl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blueprint-DwOlltXS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LAYERS = [
	{
		id: "runtime",
		title: "Runtime",
		role: "真正跑代理的地方。澄鏡不自建 runtime。"
	},
	{
		id: "adapter",
		title: "Adapters",
		role: "把 OpenAI Agents / LangGraph / 自架 / MCP / A2A 編成 lucid.events/1。"
	},
	{
		id: "bus",
		title: "Event bus",
		role: "只做追加。不准在總線上「綜合」衝突。"
	},
	{
		id: "store",
		title: "Storage",
		role: "事件、中繼資料、檔案、記憶索引、評測分開存。"
	},
	{
		id: "replay",
		title: "Replay engine",
		role: "seek、逐步、分叉、比較。讀事件，不重跑模型（除非明確重跑）。"
	},
	{
		id: "viz",
		title: "Visualization",
		role: "時間軸、圖譜、狀態機、多模態對齊。前端主場。"
	},
	{
		id: "app",
		title: "前端研究室",
		role: "現在這套畫面。沒有訊息泡泡當主視圖。"
	},
	{
		id: "obs",
		title: "Observability",
		role: "觀測「研究系統自己」：攝入延遲、掉事件。別和代理 trace 混在一起。"
	},
	{
		id: "auth",
		title: "Auth / Permission",
		role: "第五階段才做登入。權限先畫在工具閘門上，不當 IdP。"
	}
];
var DIAGRAM = `使用者 / 講師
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
var FRONT = [
	{
		title: "視覺圖譜",
		now: "SVG 角色與交接。",
		next: "超過 50 節點才虛擬化；不要先上畫布編輯器。"
	},
	{
		title: "時間軸",
		now: "單一 run 的泳道 + seek。",
		next: "事件列表虛擬滾動；禁止做成聊天紀錄。"
	},
	{
		title: "狀態機圖",
		now: "邏輯研究室已有。",
		next: "與事件 status 對齊，死狀態要畫得出來。"
	},
	{
		title: "多模態同步",
		now: "七軌 MediaCue。",
		next: "真實 media 用物件存儲 URI，不內嵌 base64。"
	},
	{
		title: "大量事件",
		now: "示範 < 80 事件。",
		next: "windowing；先為 2 萬事件設計，不要為 200 萬。"
	},
	{
		title: "新手 / 進階",
		now: "三層解讀全域切換。",
		next: "層級只改摺疊，不准分叉成兩套產品。"
	}
];
var BACK = [
	{
		title: "Event ingestion",
		body: "HTTP 批次 + SSE。一筆事件必須可重放。失敗要能補傳，不准靜默丟。"
	},
	{
		title: "Trace storage",
		body: "MVP：物件裡的 JSONL + 關聯庫的 run 列。不要一開始上 Kafka。"
	},
	{
		title: "Run playback",
		body: "讀取 + seek。重跑模型是明確的 fork 動作，不是按播放就扣 token。"
	},
	{
		title: "Adapter layer",
		body: "每個 runtime 一個轉換器，輸出同一信封。禁止前端直接吃原廠 JSON。"
	},
	{
		title: "File / media",
		body: "合約、錄音、畫面進物件存儲。事件只留 URI 與時間戳。"
	},
	{
		title: "Memory indexing",
		body: "第二階段。檢索過程本身也是事件，不是背景魔法。"
	},
	{
		title: "Evaluation logs",
		body: "綁步驟，不綁總分。與分析庫分開，免得變成儀表板產品。"
	}
];
var ADAPTERS = [
	{
		id: "openai",
		title: "OpenAI Agents 類",
		map: "run item / span → model_* / tool_* / user_approval_*。"
	},
	{
		id: "langgraph",
		title: "LangGraph 類",
		map: "node start/end、checkpoint、interrupt → 狀態與閘門。"
	},
	{
		id: "custom",
		title: "自架 agent",
		map: "直接 emit lucid.events/1。這是第一個該做的適配器。"
	},
	{
		id: "mcp",
		title: "MCP server",
		map: "tools/list、tools/call、通知 → catalog / tool_called。"
	},
	{
		id: "a2a",
		title: "A2A agent",
		map: "handoff_started/completed、任務回傳、仲裁。"
	},
	{
		id: "tools",
		title: "Browser / code / API",
		map: "一律當工具家族。權限拒絕是一等事件。"
	}
];
var STORES = [
	{
		id: "event",
		title: "event store",
		body: "追加寫、按 run_id 讀、按 t 排序。不可變。"
	},
	{
		id: "meta",
		title: "relational metadata",
		body: "run、session、fork、誰在閘門按了什麼。"
	},
	{
		id: "vector",
		title: "vector / memory store",
		body: "第二階段。索引失敗也要留下事件。"
	},
	{
		id: "object",
		title: "object storage",
		body: "PDF、音訊、影片、截圖。事件不夾檔。"
	},
	{
		id: "analytics",
		title: "analytics store",
		body: "第五階段。步驟級評測，不是首頁大數字。"
	}
];
var PHASES = [
	{
		id: "p1",
		title: "Phase 1 · MVP",
		goal: "一條真實（或錄製）執行能被暫停、指認、用三層語言讀完。",
		features: [
			"事件信封凍結",
			"自架 adapter",
			"時間軸 + 檢查器",
			"人類閘門三選",
			"入門層人話"
		],
		screens: [
			"執行畫面",
			"事件總線",
			"閘門"
		],
		tech: [
			"前端現有研究室",
			"JSONL trace",
			"無登入"
		],
		risk: "做成聊天 + 側欄時間軸。",
		accept: [
			"外行能指到工具那一格",
			"不選閘門就沒有產物",
			"沒有訊息泡泡當主視圖"
		]
	},
	{
		id: "p2",
		title: "Phase 2 · 多代理與記憶",
		goal: "交接看得到，記憶讀寫點得亮。",
		features: [
			"A2A 交接",
			"四層記憶",
			"空箱不准當綠燈",
			"圖譜 ↔ 時間軸跳轉"
		],
		screens: [
			"圖譜",
			"記憶腦",
			"觀測台"
		],
		tech: [
			"handoff 事件",
			"memory_read/write",
			"權限拒絕事件"
		],
		risk: "圖譜變成可拖的白板。",
		accept: ["法務與業務打架可見", "沒讀政策就不能說依規定"]
	},
	{
		id: "p3",
		title: "Phase 3 · 多模態",
		goal: "聲音、圖、影片、文件、畫面同一根尺。",
		features: [
			"MediaCue",
			"反查決策",
			"物件存儲 URI"
		],
		screens: ["多模態研究室"],
		tech: [
			"object storage",
			"轉寫對齊",
			"不內嵌媒體"
		],
		risk: "做成影音播放器。",
		accept: ["點一段語音能跳到當時判斷", "附件不是三個圖示"]
	},
	{
		id: "p4",
		title: "Phase 4 · Replay / Compare / Teaching",
		goal: "失敗能重播，分叉能對照，外行能走課。",
		features: [
			"逐步重播",
			"策略分叉",
			"除錯五類",
			"超入門教案"
		],
		screens: ["重播", "教學"],
		tech: ["fork 為資料而非 git", "重跑模型需明示"],
		risk: "教學做成另一套 CMS / 聊天導師。",
		accept: ["能指到秒說明失敗", "三天後團隊共用：空箱、閘門、不要綜合"]
	},
	{
		id: "p5",
		title: "Phase 5 · 研究平台化",
		goal: "多人、權限、實驗集、真實接入。這時才像平台。",
		features: [
			"登入與專案",
			"第二個 adapter",
			"評測綁步驟",
			"註釋分享"
		],
		screens: ["專案列表（新）", "評測"],
		tech: [
			"Auth",
			"Postgres",
			"第二 runtime"
		],
		risk: "儀表板化、排行榜化。",
		accept: ["同一個任務兩條 trace 可比較", "平台指標不蓋過過程畫面"]
	}
];
var FIRST = [
	"凍結 lucid.events/1 的 MVP 欄位。",
	"自架 adapter：錄製一條合約審查，能重播。",
	"執行畫面：時間軸、檢查器、三層解讀、閘門。",
	"一個失敗態：空搜尋或權限拒絕。"
];
var NOT_FIRST = [
	"聊天主畫面、prompt 遊樂場、模型排行。",
	"自建 agent runtime。",
	"Kafka、服務網格、多租戶。",
	"登入 / SSO / 細粒度 ACL。",
	"向量庫當第一優先。",
	"可自由拖曳的白板圖譜。",
	"為每個框架寫完美適配器。"
];
var DRIFT = [
	{
		title: "變成聊天 UI",
		how: "主視圖永遠是時間軸 / 圖譜 / 閘門。輸入只是碼頭。"
	},
	{
		title: "變成 LangSmith 複製品",
		how: "外行層是產品核心，不是工程師除錯的附贈。"
	},
	{
		title: "變成儀表板",
		how: "分數只出現在比較畫面，不出現在首頁大數字。"
	},
	{
		title: "適配器爆炸",
		how: "第一年最多兩個 runtime。其餘用 JSONL 匯入。"
	},
	{
		title: "教學分家",
		how: "教案必須綁同一條 run，不准另做劇本系統。"
	},
	{
		title: "過早平台化",
		how: "沒有一條可重播的失敗軌，不准做專案與權限。"
	}
];
var TASKS = [
	{
		phase: "1",
		name: "信封 schema 凍結與 fixture",
		owner: "事件"
	},
	{
		phase: "1",
		name: "自架 adapter：合約審查 JSONL",
		owner: "適配"
	},
	{
		phase: "1",
		name: "執行畫面 seek / 逐步 / 檢查器",
		owner: "前端"
	},
	{
		phase: "1",
		name: "人類閘門寫回 fork",
		owner: "前端"
	},
	{
		phase: "1",
		name: "攝入 API（可先檔案匯入）",
		owner: "後端"
	},
	{
		phase: "2",
		name: "handoff 與衝突事件",
		owner: "適配"
	},
	{
		phase: "2",
		name: "記憶讀寫與空箱規則",
		owner: "前端"
	},
	{
		phase: "2",
		name: "MCP 目錄與權限拒絕",
		owner: "觀測"
	},
	{
		phase: "3",
		name: "物件存儲 + MediaCue",
		owner: "後端"
	},
	{
		phase: "3",
		name: "七軌對齊與反查",
		owner: "前端"
	},
	{
		phase: "4",
		name: "fork 資料模型與比較表",
		owner: "重播"
	},
	{
		phase: "4",
		name: "除錯發現綁 eventId",
		owner: "重播"
	},
	{
		phase: "4",
		name: "超入門走課綁同一 run",
		owner: "教學"
	},
	{
		phase: "5",
		name: "第二 adapter + Auth",
		owner: "平台"
	}
];
var MVP = [
	"一條可重播的 run（含至少一次工具失敗或空箱）",
	"lucid.events/1 MVP 欄位",
	"時間軸 + 步驟檢查器 + 三層語言",
	"閘門：同意 / 拒絕 / 修改後再執行",
	"沒有聊天主視圖",
	"沒有登入",
	"沒有自建 runtime"
];
var RISKS = [
	{
		level: "高",
		title: "產品滑向聊天",
		accept: "任何新畫面先問：沒有泡泡還能不能完成這件事。"
	},
	{
		level: "高",
		title: "事件模型未凍就接第二框架",
		accept: "第二 adapter 前必須有 fixture 相容測試。"
	},
	{
		level: "中",
		title: "重播被做成重跑",
		accept: "播放 = 讀事件。重跑要另開 fork 並計成本。"
	},
	{
		level: "中",
		title: "媒體把系統拖垮",
		accept: "事件只存 URI。示範用短音訊。"
	},
	{
		level: "中",
		title: "圖譜可編輯",
		accept: "節點不可拖去「變好看」。位置由時間與角色決定。"
	},
	{
		level: "低",
		title: "過早觀察系統自己",
		accept: "Phase 5 再做平台 observability。"
	}
];
var ADVICE = [
	"同一條示範任務貫穿所有畫面。換案例 = 新產品風險。",
	"前端可以先於後端：JSONL 就是 MVP 儲存。",
	"每週一次外行走課。他們看不懂的詞，從入門層刪掉。",
	"工程師想加的功能，先問會不會讓閘門變小。",
	"團隊共同語言先於技術選型：空箱、閘門、污染、不要綜合。"
];
function BlueprintView() {
	const briefingText = (0, import_react.useMemo)(() => renderBriefing(), []);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [page, setPage] = (0, import_react.useState)("position");
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(briefingText);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-4 py-10 md:px-10 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
				children: "產品總藍圖"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
				children: "鎖定主題，再談怎麼落地"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
				children: "過程可視化，不是聊天。定位與可實作的技術計畫放在同一頁，避免架構另長成別的產品。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
				children: [
					["position", "定位"],
					["arch", "架構"],
					["phase", "五個階段"],
					["mvp", "MVP"],
					["risk", "風險"],
					["tasks", "任務"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPage(id),
					className: cn("min-h-11 shrink-0 rounded-md px-4 text-sm", page === id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
					children: label
				}, id))
			}),
			page === "position" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Position, {
				copied,
				onCopy: copy
			}) : null,
			page === "arch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Arch, {}) : null,
			page === "phase" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phase, {}) : null,
			page === "mvp" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mvp, {}) : null,
			page === "risk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Risk, {}) : null,
			page === "tasks" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tasks, {}) : null
		]
	});
}
function Position({ copied, onCopy }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onCopy,
				children: copied ? "已複製白話簡報" : "複製白話簡報摘要"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "一、產品定位文"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mt-6 rounded-2xl bg-paper p-6 text-ink md:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-[0.2em] text-subtle",
							children: PRODUCT.mark
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 font-display text-3xl",
							children: PRODUCT.full
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-lg leading-relaxed",
							children: PRODUCT.oneLiner
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 text-sm leading-relaxed",
							children: [PRODUCT.name, "不是對話產品，不是白板，也不是儀表板。它是一次 AI 代理執行的解剖台：把輸入、理解、推理、規劃、工具呼叫、記憶讀寫、多代理協作、人類介入與最終輸出，做成可以暫停、可以指認、可以教學、可以分叉比較的過程。"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed",
							children: "它服務研究與產品團隊，也服務還沒學過 AI 的業務、法務、營運夥伴。對後者的價值很具體：失敗通常發生在中間某一步，而不是最後一句話。看不見過程，就只能盲目信任或全面拒絕。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 grid gap-6 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-medium",
								children: "不是"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-2 text-sm",
								children: POSITIONING.not.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: n.title.replace("不是", "") }, n.title))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-medium",
								children: "是"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-2 text-sm",
								children: POSITIONING.is.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: n.title }, n.title))
							})] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-3",
					children: VALUES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl bg-surface p-5 hairline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] uppercase tracking-[0.16em] text-subtle",
								children: v.kicker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-display text-lg",
								children: v.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								children: v.body
							})
						]
					}, v.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "二、功能架構樹"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "標 MVP 的先做。未標的不准搶在執行畫面之前長成新產品。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 rounded-xl bg-inset p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeBranch, {
						node: TREE,
						depth: 0
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 grid gap-2 sm:grid-cols-2",
					children: FEATURE_MAP.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[10px] uppercase text-subtle",
							children: f.mvp ? "MVP" : "延伸"
						})]
					}, f.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "三、0 → 1 建造優先順序"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-6 space-y-4",
				children: BUILD_ORDER.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-2 border-t border-line pt-4 md:grid-cols-[120px_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-xs text-subtle",
						children: ["Phase ", b.phase]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("text-[10px] uppercase tracking-wider", b.status === "now" && "text-accent", b.status === "mvp" && "text-ok", b.status === "next" && "text-muted", b.status === "later" && "text-subtle"),
						children: b.status === "now" ? "本輪鎖定" : b.status === "mvp" ? "MVP" : b.status === "next" ? "下一波" : "以後"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-medium",
						children: b.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1 text-sm text-muted",
						children: b.items.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: it }, it))
					})] })]
				}, b.phase))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "解讀層原則（寫進規格）"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 space-y-4",
				children: [
					"beginner",
					"semi",
					"pro"
				].map((id) => {
					const g = LAYER_GUIDE[id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl bg-surface p-5 hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-lg",
							children: [
								g.label,
								" · ",
								g.audience
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-4 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] uppercase tracking-wider text-subtle",
								children: "顯示"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1 space-y-1 text-sm",
								children: g.show.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: s }, s))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] uppercase tracking-wider text-subtle",
								children: "預設折疊"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1 space-y-1 text-sm text-muted",
								children: g.fold.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: s }, s))
							})] })]
						})]
					}, id);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "頁面總覽"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 divide-y divide-line border-y border-line",
				children: PAGES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-col gap-1 py-3 sm:flex-row sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm",
						children: p.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: p.purpose
					})]
				}, p.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-16 mb-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "四、給團隊的白話簡報摘要"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-6 space-y-6",
				children: BRIEFING.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-t border-line pt-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] text-subtle",
							children: String(i + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1 font-display text-xl",
							children: b.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
							children: b.body
						})
					]
				}, b.title))
			})]
		})
	] });
}
function Arch() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-10 space-y-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "系統總架構"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-3",
					children: LAYERS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: l.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: l.role
					})] }, l.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-6 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel",
					children: DIAGRAM
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "前端方向"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3 md:grid-cols-2",
				children: FRONT.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-surface p-4 hairline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: f.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted",
							children: ["現在：", f.now]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: ["以後：", f.next]
						})
					]
				}, f.title))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "後端方向"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: BACK.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: b.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: b.body
				})] }, b.title))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Adapter"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: ADAPTERS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: a.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: a.map
				})] }, a.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "資料儲存"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3 md:grid-cols-2",
				children: STORES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-surface p-4 hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: s.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: s.body
					})]
				}, s.id))
			})] })
		]
	});
}
function Phase() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "mt-10 space-y-8",
		children: PHASES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "border-t border-line pt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: p.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: p.goal
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid gap-3 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "功能"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm text-muted",
							children: p.features.join(" · ")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "畫面"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm text-muted",
							children: p.screens.join(" · ")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "技術"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm text-muted",
							children: p.tech.join(" · ")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
								children: "風險 / 驗收"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm text-warn",
								children: p.risk
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm text-muted",
								children: p.accept.join("；")
							})
						] })
					]
				})
			]
		}, p.id))
	});
}
function Mvp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-10 grid gap-10 md:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "必須先做"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: FIRST.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm leading-relaxed",
					children: x
				}, x))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "不該一開始就做"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: NOT_FIRST.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm leading-relaxed text-muted",
					children: x
				}, x))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "MVP 清單"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 divide-y divide-line border-y border-line",
					children: MVP.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "py-3 text-sm",
						children: x
					}, x))
				})]
			})
		]
	});
}
function Risk() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-10 space-y-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "最容易失控的地方"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-4",
				children: DRIFT.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-warn",
					children: d.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: d.how
				})] }, d.title))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "風險清單"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-4",
				children: RISKS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-surface p-4 hairline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: r.level
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm",
							children: r.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: r.accept
						})
					]
				}, r.title))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "如何避免變成聊天 UI"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
				children: "主視圖永遠是時間軸、圖譜或閘門。輸入只是碼頭。任何新畫面先問：拿掉訊息泡泡，這件事還能不能完成。"
			})] })
		]
	});
}
function Tasks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-10 space-y-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl",
			children: "任務拆解"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-4 divide-y divide-line border-y border-line",
			children: TASKS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-col gap-1 py-3 sm:flex-row sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-[11px] text-subtle",
						children: [
							"P",
							t.phase,
							" · "
						]
					}), t.name]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted",
					children: t.owner
				})]
			}, t.name))
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl",
			children: "團隊執行建議"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 space-y-3",
			children: ADVICE.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "text-sm leading-relaxed text-muted",
				children: a
			}, a))
		})] })]
	});
}
function TreeBranch({ node, depth }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: { paddingLeft: depth === 0 ? 0 : 16 },
		className: depth ? "border-l border-line" : "",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline gap-2 py-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("text-sm", depth === 0 && "font-display text-base"),
				children: node.name
			}), node.mvp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[9px] uppercase tracking-wider text-ok",
				children: "mvp"
			}) : depth > 0 && !node.children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[9px] uppercase tracking-wider text-subtle",
				children: "later"
			}) : null]
		}), node.children?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeBranch, {
			node: c,
			depth: depth + 1
		}, c.name))]
	});
}
function renderBriefing() {
	return [
		`${PRODUCT.full} 白話簡報`,
		"",
		...BRIEFING.map((b, i) => `${i + 1}. ${b.title}\n${b.body}`),
		"",
		"MVP：一條有工具、記憶、人類閘門的執行，能被三種深度看懂，並因人類決定而分叉。",
		"不做：更好的聊天視窗、通用白板、營運儀表板。"
	].join("\n\n");
}
function BlueprintPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueprintView, {});
}
//#endregion
export { BlueprintPage as component };
