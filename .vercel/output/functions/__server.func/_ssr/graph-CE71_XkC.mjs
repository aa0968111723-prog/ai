import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Play, f as Pause, l as RotateCcw } from "../_libs/lucide-react.mjs";
import { a as useApp, i as isHumanGateOpenAt, n as cn } from "./router-DOJwx5EX.mjs";
import { t as Button } from "./button-QqHfNWOl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/graph-CE71_XkC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLES = [
	{
		id: "lead",
		title: "主代理",
		runtime: "協調者",
		job: "接任務、拆開、派人、在衝突時不偷作主。",
		vsOne: "一個大模型會把法務與業務揉成一段中庸的話。主代理只編排，不下判決。",
		caps: [
			"route",
			"fan-out",
			"escalate"
		]
	},
	{
		id: "planner",
		title: "規劃代理",
		runtime: "協調者 · 規劃卡",
		job: "把大問題寫成可檢查的步驟，預先標出人類閘門。",
		vsOne: "全包模型邊做邊想，錯了你找不到那一步。",
		caps: ["decompose", "HITL predicate"]
	},
	{
		id: "research",
		title: "研究代理",
		runtime: "法務",
		job: "對政策、舊案、條款做有依據的判斷。",
		vsOne: "研究與執行分開，才不會邊讀邊判決。",
		caps: [
			"retrieve",
			"classify",
			"cite"
		]
	},
	{
		id: "operator",
		title: "執行代理",
		runtime: "文件",
		job: "動手碰世界：拆 PDF、認字、交錨點。",
		vsOne: "執行失敗要看得見，不能被生成文字蓋過。",
		caps: [
			"pdf.parse",
			"ocr",
			"span"
		]
	},
	{
		id: "verifier",
		title: "驗證代理",
		runtime: "衝突核對",
		job: "看兩邊結論是否打架，不准私自綜合。",
		vsOne: "單腦子會平滑掉衝突。驗證的工作就是把衝突舉起來。",
		caps: ["diff", "block auto-resolve"]
	},
	{
		id: "memory",
		title: "記憶代理",
		runtime: "corp.memory",
		job: "讀寫公司記得的事，不讓權重冒充政策。",
		vsOne: "沒有記憶代理，LEGAL-04 只是模型的印象。",
		caps: [
			"retrieve",
			"write",
			"do_not_generalize"
		]
	},
	{
		id: "safety",
		title: "安全 / 審查",
		runtime: "閘門 LEGAL-04",
		job: "高風險硬約束必須停給人類。",
		vsOne: "全包模型會用客氣的問句假裝審查。",
		caps: [
			"guardrail",
			"HITL",
			"audit"
		]
	}
];
var CARDS = [
	{
		id: "human",
		role: "人類",
		name: "柏能",
		caps: ["goal", "gate"],
		x: 70,
		y: 210
	},
	{
		id: "lead",
		role: "主代理",
		name: "協調者",
		caps: ["route", "escalate"],
		x: 250,
		y: 210
	},
	{
		id: "planner",
		role: "規劃代理",
		name: "規劃卡",
		caps: ["decompose"],
		x: 250,
		y: 70
	},
	{
		id: "operator",
		role: "執行代理",
		name: "文件",
		caps: ["pdf.parse"],
		x: 470,
		y: 70
	},
	{
		id: "research",
		role: "研究代理",
		name: "法務",
		caps: ["policy", "lex"],
		x: 470,
		y: 180
	},
	{
		id: "designer",
		role: "設計代理",
		name: "業務",
		caps: ["brief", "browse"],
		x: 470,
		y: 300
	},
	{
		id: "memory",
		role: "記憶代理",
		name: "公司記憶",
		caps: ["read", "write"],
		x: 690,
		y: 90
	},
	{
		id: "verifier",
		role: "驗證代理",
		name: "衝突核對",
		caps: ["diff"],
		x: 690,
		y: 210
	},
	{
		id: "safety",
		role: "安全審查",
		name: "閘門",
		caps: ["LEGAL-04"],
		x: 690,
		y: 330
	}
];
var MESSAGES = [
	{
		id: "m0",
		t: .4,
		duration: 1.2,
		from: "human",
		to: "lead",
		kind: "assign",
		taskId: "t-root",
		title: {
			beginner: "把找坑與兩份摘要交給主代理。",
			semi: "Task.send root goal。",
			pro: "A2A assign t-root"
		},
		received: "語音 + 照片 + PDF",
		did: "點收，尚未拆。",
		returned: "—",
		latencyMs: 80,
		status: "ok"
	},
	{
		id: "m1",
		t: 2.2,
		duration: 2.4,
		from: "lead",
		to: "planner",
		kind: "assign",
		taskId: "t-plan",
		title: {
			beginner: "主代理請規劃：這題怎麼拆。",
			semi: "內部規劃卡。",
			pro: "assign planner decompose"
		},
		received: "目標：雙摘要、找坑、政策約束",
		did: "寫出解析 → 檢索 → 並行 → 閘門。",
		returned: "計畫 v1，HITL 條件=風險≥高",
		latencyMs: 420,
		status: "ok"
	},
	{
		id: "m2",
		t: 4.8,
		duration: 1.2,
		from: "lead",
		to: "operator",
		kind: "handoff",
		taskId: "t-parse",
		title: {
			beginner: "讀檔交給執行代理，保留原文錨點。",
			semi: "Handoff ParseSpec。",
			pro: "Task.send operator retain_span"
		},
		received: "PDF URI + 照片焦點第 8 頁",
		did: "呼叫 pdf.parse。",
		returned: "14 頁、31 條、第 12 條錨點",
		latencyMs: 2140,
		status: "ok",
		slow: true
	},
	{
		id: "m3",
		t: 9.8,
		duration: 2,
		from: "operator",
		to: "lead",
		kind: "return",
		taskId: "t-parse",
		title: {
			beginner: "執行代理交回：第 12 條幾乎免責。",
			semi: "Return clause graph。",
			pro: "return ok artifacts"
		},
		received: "—",
		did: "理解 ≠ 結論，只交錨點。",
		returned: "w-clause + span p8",
		latencyMs: 180,
		status: "ok"
	},
	{
		id: "m4",
		t: 12.2,
		duration: .8,
		from: "lead",
		to: "research",
		kind: "assign",
		taskId: "t-risk",
		title: {
			beginner: "同一條，請研究代理看法務風險。",
			semi: "Fan-out A。",
			pro: "assign counsel.risk"
		},
		received: "第 12 條錨點",
		did: "問記憶、呼叫 lex。",
		returned: "高風險 + LEGAL-04",
		latencyMs: 6200,
		status: "ok"
	},
	{
		id: "m5",
		t: 12.2,
		duration: .8,
		from: "lead",
		to: "designer",
		kind: "assign",
		taskId: "t-deal",
		title: {
			beginner: "同一條，請設計代理看生意怎麼寫。",
			semi: "Fan-out B。",
			pro: "assign desk.commercial"
		},
		received: "第 12 條 + 付款表",
		did: "查搜尋、開瀏覽器。",
		returned: "能談，但風險在我方",
		latencyMs: 8800,
		status: "ok"
	},
	{
		id: "m6",
		t: 13.4,
		duration: 2.8,
		from: "research",
		to: "memory",
		kind: "run",
		taskId: "t-risk",
		title: {
			beginner: "研究代理向記憶代理借政策與舊案。",
			semi: "retrieve semantic+episodic。",
			pro: "A2A memory.retrieve"
		},
		received: "query=unlimited liability",
		did: "命中 LEGAL-04、2025 舊案。",
		returned: "hits 0.91 / 0.84",
		latencyMs: 260,
		status: "ok"
	},
	{
		id: "m7",
		t: 21,
		duration: .8,
		from: "designer",
		to: "designer",
		kind: "timeout",
		taskId: "t-deal",
		title: {
			beginner: "設計代理打開官網，這一秒沒回應。",
			semi: "browser timeout。",
			pro: "A2A fail timeout"
		},
		received: "url=vendor.example/about",
		did: "等待超時，改條件重試。",
		returned: "error=timeout",
		latencyMs: 2e3,
		status: "timeout",
		error: true
	},
	{
		id: "m8",
		t: 21.6,
		duration: 1.8,
		from: "lead",
		to: "verifier",
		kind: "arbitrate",
		taskId: "t-join",
		title: {
			beginner: "兩邊都回來了。請驗證：有沒有打架。",
			semi: "Join + diff。",
			pro: "arbitrate auto_resolve=false"
		},
		received: "法務否決 vs 業務可談",
		did: "標記衝突，禁止綜合。",
		returned: "conflict.policy_vs_commercial",
		latencyMs: 140,
		status: "conflict"
	},
	{
		id: "m9",
		t: 23.6,
		duration: 3.4,
		from: "verifier",
		to: "safety",
		kind: "handoff",
		taskId: "t-gate",
		title: {
			beginner: "驗證把衝突交給安全審查，停給人。",
			semi: "Escalate HITL。",
			pro: "handoff safety LEGAL-04"
		},
		received: "硬約束 + 高風險",
		did: "打開閘門畫面。",
		returned: "等待人類",
		latencyMs: 40,
		status: "blocked"
	},
	{
		id: "m10",
		t: 23.6,
		duration: 3.4,
		from: "safety",
		to: "human",
		kind: "sync",
		taskId: "t-gate",
		title: {
			beginner: "狀態同步：執行停在你面前。",
			semi: "blocking gate。",
			pro: "state=pending user"
		},
		received: "三選一後果",
		did: "播放強制暫停。",
		returned: "待選擇",
		latencyMs: 0,
		status: "blocked"
	},
	{
		id: "m11",
		t: 27.4,
		duration: 2.2,
		from: "lead",
		to: "research",
		kind: "reassign",
		taskId: "t-redline",
		title: {
			beginner: "你選了改談判。主代理重新分配：寫必須改的句子。",
			semi: "Replan negotiate。",
			pro: "reassign counsel redline"
		},
		received: "choice=negotiate",
		did: "目標從「雙摘要」加上「必須修改」。",
		returned: "談判清單意圖",
		latencyMs: 380,
		status: "ok"
	},
	{
		id: "m12",
		t: 30,
		duration: 2,
		from: "lead",
		to: "memory",
		kind: "run",
		taskId: "t-note",
		title: {
			beginner: "請記憶代理記下這次決定。",
			semi: "episodic write。",
			pro: "memory.write CaseNote"
		},
		received: "decision=negotiate, clause=12",
		did: "寫入情節，不改 SOP。",
		returned: "case-2026-09-07",
		latencyMs: 90,
		status: "ok"
	}
];
var TASKS = [
	{
		id: "t-root",
		title: "合約風險審查與雙摘要",
		owner: "lead",
		t0: .4,
		t1: 36.4
	},
	{
		id: "t-plan",
		title: "拆成可檢查的步驟",
		owner: "planner",
		parent: "t-root",
		t0: 2.2,
		t1: 4.6
	},
	{
		id: "t-parse",
		title: "讀原文、交錨點",
		owner: "operator",
		parent: "t-root",
		t0: 4.8,
		t1: 11.8
	},
	{
		id: "t-risk",
		title: "法務風險研究",
		owner: "research",
		parent: "t-root",
		t0: 12.2,
		t1: 18.8
	},
	{
		id: "t-deal",
		title: "商務摘要與查證",
		owner: "designer",
		parent: "t-root",
		t0: 12.2,
		t1: 22.8
	},
	{
		id: "t-join",
		title: "匯流與衝突驗證",
		owner: "verifier",
		parent: "t-root",
		t0: 21.6,
		t1: 23.4
	},
	{
		id: "t-gate",
		title: "安全審查 / 人類閘門",
		owner: "safety",
		parent: "t-root",
		t0: 23.6,
		t1: 27
	},
	{
		id: "t-redline",
		title: "依決定重分配：談判清單",
		owner: "research",
		parent: "t-root",
		t0: 27.4,
		t1: 29.6
	},
	{
		id: "t-note",
		title: "寫回情節記憶",
		owner: "memory",
		parent: "t-root",
		t0: 30,
		t1: 32
	}
];
var KIND_ZH = {
	assign: "分派",
	run: "子任務",
	return: "回傳",
	handoff: "交接",
	arbitrate: "仲裁",
	reassign: "重分配",
	sync: "狀態同步",
	fail: "失敗",
	timeout: "超時"
};
var WHY = {
	split: {
		q: "為什麼要拆多代理",
		a: "法務標準與生意標準不該住在同一個腦子。拆開，衝突才會被看見；揉在一起，衝突會變成一段好聽的話。"
	},
	vs: {
		q: "跟一個大模型全包有什麼不同",
		a: "全包是一個人既念書、又判決、又寫稿。多代理是交接單：誰收到什麼、做了什麼、回了什麼，都可以點開。錯了能指到某一張卡。"
	},
	good: {
		q: "優點",
		a: "分工可檢查、可重試、可換手。專業標準不會被文筆平均掉。人類閘門有明確的升級路徑。"
	},
	risk: {
		q: "風險",
		a: "交接會丟上下文、會拖時間、會超時。驗證若被關掉，主代理又會偷偷綜合。多代理不是比較聰明，是比較可被看見。"
	}
};
var SCHEMA = `type AgentCard = { id, role, name, caps[] };
type A2AMsg = {
  from, to, kind: assign|run|return|handoff|arbitrate|reassign|sync|timeout,
  taskId, received, did, returned, latencyMs, status
};
type TaskNode = { id, title, owner, parent?, t0, t1 };`;
var LAYOUT = [
	{
		name: "網路圖",
		role: "誰連誰。亮線是已經發生的 A2A。"
	},
	{
		name: "泳道圖",
		role: "誰在哪一段時間佔著。最長的那條就是拖慢全局。"
	},
	{
		name: "任務樹",
		role: "根任務如何被拆、被重分配。"
	},
	{
		name: "對話流",
		role: "交接單，不是聊天泡泡。"
	},
	{
		name: "協作時間軸",
		role: "分派 / 回傳 / 仲裁 / 超時 排在同一根尺上。"
	}
];
function msgsAt(t) {
	return MESSAGES.filter((m) => m.t <= t + .05);
}
function card(id) {
	return CARDS.find((c) => c.id === id);
}
function AgentGraph() {
	const [page, setPage] = (0, import_react.useState)("net");
	const [cast, setCast] = (0, import_react.useState)(null);
	const [taskId, setTaskId] = (0, import_react.useState)(null);
	const [msgId, setMsgId] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "多代理協作"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: "誰在做、誰交給誰"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: "主代理編排，研究與設計分開看同一條條款，驗證負責把衝突舉起來，安全審查停給你。這不是一個大模型全包。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: [
							["net", "網路圖"],
							["lanes", "泳道圖"],
							["tree", "任務樹"],
							["flow", "對話流"],
							["axis", "協作時間軸"],
							["plain", "白話"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPage(id),
							className: cn("min-h-11 shrink-0 rounded-md px-4 text-sm", page === id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
							children: label
						}, id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Transport, {}),
			page === "net" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Net, {
				cast,
				setCast
			}) : null,
			page === "lanes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lanes, { setCast }) : null,
			page === "tree" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tree, {
				taskId,
				setTaskId
			}) : null,
			page === "flow" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, {
				msgId,
				setMsgId,
				setCast
			}) : null,
			page === "axis" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Axis, { setMsgId }) : null,
			page === "plain" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plain, {}) : null,
			cast && page !== "plain" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inspector, {
				cast,
				onClose: () => setCast(null)
			}) : null
		]
	});
}
function Transport() {
	const t = useApp((s) => s.t);
	const playing = useApp((s) => s.playing);
	const play = useApp((s) => s.play);
	const pause = useApp((s) => s.pause);
	const reset = useApp((s) => s.reset);
	const seek = useApp((s) => s.seek);
	const gate = isHumanGateOpenAt(t);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					"aria-label": playing ? "暫停" : "播放",
					onClick: () => playing ? pause() : play(),
					children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					"aria-label": "回到起點",
					onClick: reset,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "ml-2 font-mono text-xs tabular text-muted",
					children: [t.toFixed(1), "s"]
				}),
				gate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-2 text-xs text-warn",
					children: "等待人類"
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min: 0,
			max: 38,
			step: .1,
			value: t,
			"aria-label": "時間軸",
			onChange: (e) => seek(Number(e.target.value)),
			className: "h-11 w-full accent-accent md:flex-1"
		})]
	});
}
function Net({ cast, setCast }) {
	const t = useApp((s) => s.t);
	const live = new Set(msgsAt(t).flatMap((m) => [m.from, m.to]));
	const edges = MESSAGES.filter((m) => m.from !== m.to);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 overflow-x-auto px-4 py-6 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 780 400",
				className: "h-[min(400px,70vw)] w-full min-w-[640px]",
				role: "img",
				"aria-label": "多代理網路",
				children: [edges.map((m) => {
					const a = CARDS.find((c) => c.id === m.from);
					const b = CARDS.find((c) => c.id === m.to);
					if (!a || !b) return null;
					const on = t >= m.t;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: a.x + 40,
						y1: a.y,
						x2: b.x - 40,
						y2: b.y,
						className: on ? m.error ? "stroke-warn" : "stroke-accent/70" : "stroke-line",
						strokeWidth: on ? 1.6 : 1
					}, m.id);
				}), CARDS.map((c) => {
					const on = live.has(c.id) || t > .4;
					const mark = c.id === "operator" ? "拖慢" : c.id === "designer" ? "易錯" : "";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: on ? "opacity-100" : "opacity-40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: c.x - 52,
								y: c.y - 28,
								width: 104,
								height: 56,
								rx: 10,
								className: cn("fill-elevated", cast === c.id ? "stroke-accent" : c.id === "human" ? "stroke-warn" : "stroke-line"),
								strokeWidth: cast === c.id ? 2 : 1.2,
								role: "button",
								tabIndex: 0,
								onClick: () => setCast(c.id)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: c.x,
								y: c.y - 6,
								textAnchor: "middle",
								fontSize: "10",
								className: "fill-subtle",
								children: c.role
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: c.x,
								y: c.y + 10,
								textAnchor: "middle",
								fontSize: "12",
								className: "fill-fg",
								children: c.name
							}),
							mark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: c.x,
								y: c.y + 24,
								textAnchor: "middle",
								fontSize: "8",
								className: "fill-warn",
								children: mark
							}) : null
						]
					}, c.id);
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted",
				children: "點一張卡看它收到什麼、做了什麼、回傳什麼。文件代理拖慢全局；業務線最容易超時。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: CARDS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setCast(c.id),
					className: cn("min-h-10 rounded-full px-3 text-xs", cast === c.id ? "bg-elevated text-fg" : "text-muted hairline"),
					children: [
						c.name,
						c.id === "operator" ? " · 拖慢" : "",
						c.id === "designer" ? " · 易錯" : ""
					]
				}, c.id))
			})
		]
	});
}
function Lanes({ setCast }) {
	const t = useApp((s) => s.t);
	const rows = CARDS.filter((c) => c.id !== "human");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-w-0 overflow-x-auto px-4 py-6 md:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-[640px] space-y-2",
			children: rows.map((c) => {
				const tasks = TASKS.filter((x) => x.owner === c.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setCast(c.id),
					className: "grid w-full grid-cols-[88px_minmax(0,1fr)] items-center gap-2 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[10px] text-subtle",
						children: c.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative h-8 rounded-sm bg-inset",
						children: [tasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("absolute top-1 h-6 rounded-sm", t >= task.t0 ? "bg-accent/70" : "bg-steel/25", c.id === "operator" && "bg-warn/70", c.id === "designer" && t >= 21 && "ring-1 ring-warn"),
							style: {
								left: `${task.t0 / 38 * 100}%`,
								width: `${Math.max(2, (task.t1 - task.t0) / 38 * 100)}%`
							}
						}, task.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute inset-y-0 w-px bg-fg/40",
							style: { left: `${t / 38 * 100}%` }
						})]
					})]
				}, c.id);
			})
		})
	});
}
function Tree({ taskId, setTaskId }) {
	const t = useApp((s) => s.t);
	const seek = useApp((s) => s.seek);
	const layer = useApp((s) => s.layer);
	const current = TASKS.find((x) => x.id === taskId) ?? TASKS.filter((x) => t >= x.t0).at(-1) ?? TASKS[0];
	const msgs = MESSAGES.filter((m) => m.taskId === current.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "divide-y divide-line border-b border-line lg:border-b-0 lg:border-r",
			children: TASKS.map((task) => {
				const owner = card(task.owner);
				const depth = task.parent ? "pl-8" : "pl-4";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setTaskId(task.id);
						seek(task.t0);
					},
					className: cn("flex min-h-14 w-full flex-col py-3 pr-4 text-left md:px-10", depth, t >= task.t0 ? "" : "opacity-35", current.id === task.id ? "bg-elevated" : ""),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm",
						children: task.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-[11px] text-subtle",
						children: [
							owner?.name,
							" · ",
							task.t0.toFixed(1),
							"–",
							task.t1.toFixed(1),
							"s"
						]
					})]
				}) }, task.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "px-4 py-6 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
					children: "子任務脈絡"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-2xl",
					children: current.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-3",
					children: msgs.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm leading-relaxed text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[11px] text-accent",
							children: [KIND_ZH[m.kind], " · "]
						}), m.title[layer]]
					}, m.id))
				})
			]
		})]
	});
}
function Flow({ msgId, setMsgId, setCast }) {
	const t = useApp((s) => s.t);
	const layer = useApp((s) => s.layer);
	const seek = useApp((s) => s.seek);
	const current = MESSAGES.find((m) => m.id === msgId) ?? msgsAt(t).at(-1) ?? MESSAGES[0];
	const pick = (m) => {
		setMsgId(m.id);
		setCast(m.to);
		seek(m.t);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-w-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "divide-y divide-line border-b border-line lg:border-b-0 lg:border-r",
			children: MESSAGES.map((m) => {
				const a = card(m.from);
				const b = card(m.to);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => pick(m),
					className: cn("flex min-h-14 w-full flex-col gap-1 px-4 py-4 text-left md:px-10", t >= m.t ? "" : "opacity-35", current.id === m.id ? "bg-elevated" : ""),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex flex-wrap items-baseline gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[11px] text-subtle",
								children: [m.t.toFixed(1), "s"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] uppercase tracking-wider text-accent",
								children: KIND_ZH[m.kind]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm",
								children: [
									a?.name,
									" → ",
									b?.name
								]
							}),
							m.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-warn",
								children: "失敗"
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: m.title[layer]
					})]
				}) }, m.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "px-4 py-6 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
					children: "交接單 · 不是聊天"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-2xl",
					children: current.title[layer]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-6 space-y-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "收到"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: current.received
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "做了"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: current.did
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "回傳"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: current.returned
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "延遲"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "mt-1 font-mono text-xs",
							children: [current.latencyMs, "ms"]
						})] })
					]
				})
			]
		})]
	});
}
function Axis({ setMsgId }) {
	const t = useApp((s) => s.t);
	const seek = useApp((s) => s.seek);
	const kinds = Object.keys(KIND_ZH);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-w-0 overflow-x-auto px-4 py-6 md:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-[640px] space-y-2",
			children: kinds.filter((k) => MESSAGES.some((m) => m.kind === k)).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[72px_minmax(0,1fr)] items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] text-subtle",
					children: KIND_ZH[k]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-8 rounded-sm bg-inset",
					children: [MESSAGES.filter((m) => m.kind === k).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": m.title.beginner,
						onClick: () => {
							setMsgId(m.id);
							seek(m.t);
						},
						className: cn("absolute top-1 h-6 w-2.5 rounded-sm", t >= m.t ? m.error ? "bg-warn" : "bg-accent" : "bg-steel/30"),
						style: { left: `${m.t / 38 * 100}%` }
					}, m.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "pointer-events-none absolute inset-y-0 w-px bg-fg/40",
						style: { left: `${t / 38 * 100}%` }
					})]
				})]
			}, k))
		})
	});
}
function Inspector({ cast, onClose }) {
	const layer = useApp((s) => s.layer);
	const t = useApp((s) => s.t);
	const c = card(cast);
	const role = ROLES.find((r) => r.id === cast);
	const last = msgsAt(t).filter((m) => m.to === cast).at(-1);
	if (!c) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-t border-line px-4 py-6 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: c.role
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: c.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: role?.job ?? c.caps.join(" · ")
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: onClose,
					children: "關閉"
				})]
			}),
			cast === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-warn",
				children: "拖慢全局：pdf.parse 2140ms，泳道最長。"
			}) : null,
			cast === "designer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-warn",
				children: "最容易出錯：瀏覽器超時後才重試成功。"
			}) : null,
			last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: "收到"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-sm",
						children: last.received
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: "做了"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-sm",
						children: last.did
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: "回傳"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-sm",
						children: last.returned
					})] })
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: last?.title[layer]
			})
		]
	});
}
function Plain() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "七種核心角色"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-4 md:grid-cols-2",
					children: ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-xl bg-surface p-4 hairline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm",
								children: [
									r.title,
									" · ",
									r.runtime
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: r.job
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-[11px] text-steel",
								children: r.caps.join(" · ")
							})
						]
					}, r.id))
				})]
			}),
			Object.values(WHY).map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: x.q
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: x.a
			})] }, x.q)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "頁面佈局"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: LAYOUT.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: b.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: b.role
				})] }, b.name))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "示範案例"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: "主代理接過柏能的任務，請規劃拆步；執行代理讀 PDF；研究代理（法務）與設計代理（業務）並行；驗證發現打架；安全審查停給人類；再重分配寫談判清單。"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "資料結構"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel",
					children: SCHEMA
				})]
			})
		]
	});
}
function GraphPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentGraph, {});
}
//#endregion
export { GraphPage as component };
