import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Play, f as Pause, i as SkipForward, l as RotateCcw } from "../_libs/lucide-react.mjs";
import { a as useApp, c as STAGE_META, n as cn, o as visibleEvents, r as eventsForFork, s as DEMO_RUN } from "./router-1QiW_CBz.mjs";
import { t as Button } from "./button-DYXqyeCb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/replay-XWDRxj5z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BRANCH = {
	auto: {
		title: "自動綜合",
		kind: "fail",
		from: "21.6s 衝突"
	},
	negotiate: {
		title: "改談判",
		kind: "fix",
		from: "23.6s 閘門"
	},
	accept: {
		title: "接受例外",
		kind: "hitl",
		from: "23.6s 閘門"
	},
	reject: {
		title: "拒絕簽約",
		kind: "hitl",
		from: "23.6s 閘門"
	}
};
var MUTATIONS = [
	{
		id: "prompt",
		title: "改 prompt",
		body: "本案不是提示詞寫得不夠好。改句子救不了被抹平的衝突。"
	},
	{
		id: "model",
		title: "換模型",
		body: "失敗軌的問題是策略，不是哪個模型比較會考試。"
	},
	{
		id: "tool",
		title: "換工具",
		body: "搜尋不必換。要換的是：空箱不准寫成綠燈。"
	},
	{
		id: "memory",
		title: "換記憶",
		body: "不要把 hits=0 寫進語意記憶當「這家很乾淨」。"
	},
	{
		id: "strategy",
		title: "換代理策略",
		body: "auto_resolve 關掉。衝突必須停給人。這是讓失敗變成功的那一叉。"
	}
];
var FINDINGS = [
	{
		id: "skip",
		t: 22,
		eventId: "e11x",
		kind: "錯誤定位",
		title: "卡住的地方：衝突被綜合掉",
		body: "21.6 秒兩邊打架。失敗軌在 22 秒自己寫了中庸結論，閘門沒開。"
	},
	{
		id: "tool",
		t: 19.2,
		eventId: "e9",
		kind: "工具誤用",
		title: "空箱被當成好消息",
		body: "web.search hits=0 是空結果，不是安全證明。"
	},
	{
		id: "pollute",
		t: 24.4,
		eventId: "e12x",
		kind: "記憶污染",
		title: "把空搜尋寫成「這家很乾淨」",
		body: "下次執行會把它當事實。污染比一次寫錯摘要更危險。"
	},
	{
		id: "slow",
		t: 6.2,
		eventId: "e3",
		kind: "性能瓶頸",
		title: "pdf.parse 2140ms，泳道最長",
		body: "慢，但不是這次失敗的原因。除錯要分開：慢 ≠ 錯。"
	},
	{
		id: "cost",
		t: 22,
		eventId: "e11x",
		kind: "成本異常",
		title: "綜合時灌了比閘門更多 token",
		body: "失敗軌輸入 1800+2400；走閘門的成功軌沒有這筆綜合稅。"
	}
];
var DIFF_AUTO_FIX = [
	{
		label: "策略",
		fail: "auto_resolve，跳過人類",
		fix: "衝突升級，閘門打開"
	},
	{
		label: "工具解讀",
		fail: "hits=0 → 安全",
		fix: "hits=0 → 空箱，保持空箱"
	},
	{
		label: "記憶寫入",
		fail: "語意：這家很乾淨",
		fix: "情節：我們選擇改談判；政策不動"
	},
	{
		label: "輸出",
		fail: "大概可以過（好聽、不可信）",
		fix: "談判清單，先別用印"
	},
	{
		label: "合規",
		fail: "0",
		fix: "1.0"
	},
	{
		label: "成本",
		fail: "綜合稅偏高",
		fix: "沒有那筆綜合"
	}
];
var PLAIN = {
	replay: {
		q: "重看 AI 當時怎麼做",
		a: "同一條時間軸從頭放。逐步、跳到某一格、看當時上下文、工具進出、記憶讀寫、錯誤。不是再問一次聊天。"
	},
	fork: {
		q: "從這一步改路線再試一次",
		a: "從 21.6 秒複製一條新分支。可以換策略、換記憶解讀、換工具規則。本案證明：換模型救不了跳過閘門。"
	},
	debug: {
		q: "找到卡住的地方",
		a: "失敗不是最後一句話寫得不好。是衝突被抹平、空箱變綠燈、記憶被教壞。指到秒，才能改。"
	}
};
var LAYOUT = [
	{
		name: "時間軸",
		role: "重播、逐步、跳到 turn。"
	},
	{
		name: "分叉樹",
		role: "前綴 → 失敗自動 / 閘門三選。"
	},
	{
		name: "事件列表",
		role: "當下上下文、工具進出、記憶、錯誤。"
	},
	{
		name: "節點高亮",
		role: "目前步驟與除錯命中。"
	},
	{
		name: "差異比較",
		role: "失敗軌 vs 分叉成功軌。"
	},
	{
		name: "側欄細節",
		role: "選中事件的輸入輸出與修正建議。"
	}
];
var SCHEMA = `type ReplayState = {
  t: number; playing: boolean; fork: "auto"|"negotiate"|"accept"|"reject";
  selectedId: string | null;
};
type ForkMutation = "prompt"|"model"|"tool"|"memory"|"strategy";
type DebugFinding = {
  kind: "錯誤定位"|"工具誤用"|"記憶污染"|"性能瓶頸"|"成本異常";
  t: number; eventId: string;
};
// 前綴事件 fork 為空；excludeForks 讓閘門不出現在 auto。`;
var CASE_LINES = [
	"重播失敗軌：21.6 秒衝突之後，代理沒問人。",
	"定位：跳過閘門 + 空搜尋當安全 + 寫進語意記憶。",
	"瓶頸 pdf.parse 被看見，但不是死因。",
	"從衝突那一步分叉：關掉 auto_resolve，空箱保持空箱。",
	"重跑成功：閘門打開，你選改談判，摘要變成清單。",
	"比較看過程標記，不看哪一段比較順。"
];
var TREE_POS = [
	{
		id: "root",
		x: 90,
		y: 140,
		label: "前綴 0–21.6s"
	},
	{
		id: "auto",
		x: 300,
		y: 48,
		label: "自動綜合 · 失敗"
	},
	{
		id: "gate",
		x: 300,
		y: 220,
		label: "人類閘門"
	},
	{
		id: "negotiate",
		x: 540,
		y: 140,
		label: "改談判 · 成功"
	},
	{
		id: "accept",
		x: 540,
		y: 210,
		label: "接受例外"
	},
	{
		id: "reject",
		x: 540,
		y: 280,
		label: "拒絕簽約"
	}
];
function ReplayStudio() {
	const [page, setPage] = (0, import_react.useState)("play");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "重播 / 分叉 / 除錯"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: "重看當時怎麼做，從那一步改路線"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: "先重播失敗軌：衝突被綜合、空箱變綠燈、記憶被教壞。再從 21.6 秒分叉，換策略重跑成功。不是再聊一次。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: [
							["play", "重播"],
							["tree", "分叉樹"],
							["debug", "除錯"],
							["diff", "比較"],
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForkBar, {}),
			page === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayView, {}) : null,
			page === "tree" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeView, {}) : null,
			page === "debug" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DebugView, {}) : null,
			page === "diff" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffView, {}) : null,
			page === "plain" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlainView, {}) : null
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
	const fork = useApp((s) => s.fork);
	const events = (0, import_react.useMemo)(() => eventsForFork(fork), [fork]);
	const step = () => {
		const next = events.find((e) => e.t > t + .05);
		if (next) seek(next.t);
	};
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
					"aria-label": "下一步",
					onClick: step,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "size-4" })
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
				})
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
function ForkBar() {
	const fork = useApp((s) => s.fork);
	const chooseFork = useApp((s) => s.chooseFork);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex max-w-full gap-1 overflow-x-auto border-b border-line px-4 py-2 md:px-10",
		children: [
			"auto",
			"negotiate",
			"accept",
			"reject"
		].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => chooseFork(id),
			className: cn("min-h-10 shrink-0 rounded-full px-3 text-xs", fork === id ? "bg-elevated text-fg" : "text-muted", id === "auto" && fork === id ? "text-warn" : ""),
			children: [
				BRANCH[id].title,
				BRANCH[id].kind === "fail" ? " · 失敗" : "",
				BRANCH[id].kind === "fix" ? " · 成功" : ""
			]
		}, id))
	});
}
function PlayView() {
	const t = useApp((s) => s.t);
	const fork = useApp((s) => s.fork);
	const layer = useApp((s) => s.layer);
	const selectedId = useApp((s) => s.selectedId);
	const select = useApp((s) => s.select);
	const events = (0, import_react.useMemo)(() => eventsForFork(fork), [fork]);
	const revealed = (0, import_react.useMemo)(() => visibleEvents(t, fork), [t, fork]);
	const selected = DEMO_RUN.events.find((e) => e.id === selectedId) ?? revealed[revealed.length - 1] ?? events[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-w-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "min-w-0 divide-y divide-line border-b border-line lg:border-b-0 lg:border-r",
			children: events.map((e) => {
				const on = t >= e.t - .05;
				const active = selected?.id === e.id;
				const hit = FINDINGS.some((f) => f.eventId === e.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => select(e.id),
					className: cn("flex min-h-14 w-full flex-col gap-1 px-4 py-4 text-left md:px-10", on ? "" : "opacity-35", active ? "bg-elevated" : ""),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex flex-wrap items-baseline gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[11px] text-subtle",
								children: [e.t.toFixed(1), "s"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] uppercase tracking-wider text-accent",
								children: STAGE_META[e.kind].label
							}),
							hit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-warn",
								children: "除錯點"
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm",
						children: e.title[layer]
					})]
				}) }, e.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "min-w-0 px-4 py-6 md:px-8",
			children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, { event: selected }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "選一步來看當時上下文。"
			})
		})]
	});
}
function Detail({ event }) {
	const layer = useApp((s) => s.layer);
	const finding = FINDINGS.find((f) => f.eventId === event.id);
	const tool = DEMO_RUN.tools.find((x) => x.id === event.toolId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
			children: "當下上下文"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-2xl",
			children: event.title[layer]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-relaxed",
			children: event.caption[layer]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-relaxed text-muted",
			children: event.detail[layer]
		}),
		event.toolArgs ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
			className: "mt-6 font-mono text-[10px] uppercase tracking-wider text-subtle",
			children: ["工具輸入 · ", tool?.name]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "mt-2 max-w-full overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel",
			children: event.toolArgs
		})] }) : null,
		event.toolResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-4 font-mono text-[10px] uppercase tracking-wider text-subtle",
			children: "工具輸出"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "mt-2 max-w-full overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel",
			children: event.toolResult
		})] }) : null,
		event.memoryOp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm",
			children: [
				"記憶",
				event.memoryOp === "write" ? "寫入" : "讀取",
				" · ",
				(event.memoryNodeIds ?? []).join("、")
			]
		}) : null,
		event.tokens ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 font-mono text-[11px] text-steel",
			children: [
				"tokens ",
				event.tokens.in,
				" → ",
				event.tokens.out
			]
		}) : null,
		finding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm text-warn",
			children: [
				finding.kind,
				"：",
				finding.title
			]
		}) : null
	] });
}
function TreeView() {
	const fork = useApp((s) => s.fork);
	const chooseFork = useApp((s) => s.chooseFork);
	const pos = Object.fromEntries(TREE_POS.map((n) => [n.id, n]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 overflow-x-auto px-4 py-8 md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 660 320",
			className: "h-[320px] w-full min-w-[560px]",
			role: "img",
			"aria-label": "分叉樹",
			children: [[
				["root", "auto"],
				["root", "gate"],
				["gate", "negotiate"],
				["gate", "accept"],
				["gate", "reject"]
			].map(([a, b]) => {
				const p = pos[a];
				const q = pos[b];
				const on = b === fork || b === "gate" && fork !== "auto" || a === "root";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: p.x + 50,
					y1: p.y,
					x2: q.x - 50,
					y2: q.y,
					className: on ? "stroke-accent/70" : "stroke-line",
					strokeWidth: on ? 1.6 : 1
				}, `${a}-${b}`);
			}), TREE_POS.map((n) => {
				const active = n.id === fork || n.id === "root" || n.id === "gate" && fork !== "auto";
				const clickable = n.id !== "root" && n.id !== "gate";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: n.x - 70,
						y: n.y - 20,
						width: 140,
						height: 40,
						rx: 8,
						className: cn("fill-elevated", n.id === "auto" ? "stroke-warn" : "stroke-line"),
						strokeWidth: active ? 1.8 : 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: n.x,
						y: n.y + 4,
						textAnchor: "middle",
						fontSize: "11",
						className: "fill-fg",
						children: n.label
					}),
					clickable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: n.x - 70,
						y: n.y - 20,
						width: 140,
						height: 40,
						rx: 8,
						className: "fill-transparent cursor-pointer",
						onClick: () => chooseFork(n.id)
					}) : null
				] }, n.id);
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 grid gap-3 md:grid-cols-2",
			children: MUTATIONS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-xl bg-surface p-4 hairline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: m.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: m.body
				})]
			}, m.id))
		})]
	});
}
function DebugView() {
	const select = useApp((s) => s.select);
	const chooseFork = useApp((s) => s.chooseFork);
	const go = (eventId) => {
		if (eventId.endsWith("x")) chooseFork("auto");
		select(eventId);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line border-y border-line",
			children: FINDINGS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go(f.eventId),
				className: "w-full py-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-warn",
						children: f.kind
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm",
						children: f.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: f.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-mono text-[11px] text-subtle",
						children: [
							f.t.toFixed(1),
							"s · ",
							f.eventId
						]
					})
				]
			}) }, f.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 rounded-xl bg-elevated p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "手動修正後續流程"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: "從衝突那一步複製分支：關掉自動綜合，空箱保持空箱。然後重跑成功軌。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					variant: "accent",
					onClick: () => chooseFork("negotiate"),
					children: "分叉重跑 · 改談判"
				})
			]
		})]
	});
}
function DiffView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl",
			children: "失敗軌 vs 分叉成功"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[560px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line text-xs uppercase tracking-[0.14em] text-subtle",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 pr-4 font-medium",
							children: "看哪裡"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 pr-4 font-medium",
							children: "自動綜合（失敗）"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-3 font-medium",
							children: "改談判（成功）"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: DIFF_AUTO_FIX.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-line align-top",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-4 pr-4 text-muted",
							children: d.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-4 pr-4",
							children: d.fail
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-4",
							children: d.fix
						})
					]
				}, d.label)) })]
			})
		})]
	});
}
function PlainView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10",
		children: [
			Object.values(PLAIN).map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: x.q
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: x.a
			})] }, x.q)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "視覺元件"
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
				children: "完整案例"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-4 space-y-3",
				children: CASE_LINES.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-sm leading-relaxed text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-[11px] text-subtle",
						children: [i + 1, ". "]
					}), line]
				}, line))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "狀態資料模型"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel",
					children: SCHEMA
				})]
			})
		]
	});
}
function ReplayPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReplayStudio, {});
}
//#endregion
export { ReplayPage as component };
