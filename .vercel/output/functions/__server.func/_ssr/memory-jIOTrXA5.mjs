import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useApp, n as cn, o as visibleEvents, s as DEMO_RUN } from "./router-1QiW_CBz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/memory-jIOTrXA5.js
var import_jsx_runtime = require_jsx_runtime();
var STORE_META = {
	working: {
		label: "工作記憶",
		why: "這一刻還拿在手上的東西，執行結束就淡。",
		r: 46
	},
	episodic: {
		label: "情節記憶",
		why: "以前發生過的案子，給這次當對照。",
		r: 78
	},
	semantic: {
		label: "語意記憶",
		why: "公司認定為真的政策與事實。",
		r: 110
	},
	procedural: {
		label: "程序記憶",
		why: "怎麼做：SOP，而不是這次的結論。",
		r: 142
	}
};
function MemoryBrain() {
	const t = useApp((s) => s.t);
	const fork = useApp((s) => s.fork);
	const layer = useApp((s) => s.layer);
	const revealed = visibleEvents(t, fork);
	const lastMem = [...revealed].reverse().find((e) => e.memoryOp);
	const lit = new Set(revealed.flatMap((e) => e.memoryNodeIds ?? []));
	const written = new Set(revealed.filter((e) => e.memoryOp === "write").flatMap((e) => e.memoryNodeIds ?? []));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
				children: "記憶腦"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl tracking-tight",
				children: "它記得什麼，從哪裡來"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
				children: "四層不是裝飾。工作記憶是當下，情節是舊案，語意是規定，程序是做法。時間軸走到讀寫時，對應的環會亮。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-center rounded-xl bg-inset p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 320 320",
						className: "size-full max-h-[360px] max-w-[360px]",
						role: "img",
						"aria-label": "四層記憶腦",
						children: [
							[
								"procedural",
								"semantic",
								"episodic",
								"working"
							].map((store) => {
								const active = DEMO_RUN.memory.some((m) => m.store === store && lit.has(m.id));
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "160",
									cy: "160",
									r: STORE_META[store].r,
									fill: "none",
									className: active ? "stroke-accent" : "stroke-line",
									strokeWidth: active ? 2.2 : 1
								}, store);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "160",
								cy: "160",
								r: "14",
								className: "fill-accent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "160",
								y: "164",
								textAnchor: "middle",
								fontSize: "8",
								className: "fill-accent-fg",
								children: "今"
							}),
							DEMO_RUN.memory.map((m, i) => {
								const angle = i / DEMO_RUN.memory.length * Math.PI * 2 - Math.PI / 2;
								const r = STORE_META[m.store].r;
								const x = 160 + Math.cos(angle) * r;
								const y = 160 + Math.sin(angle) * r;
								const on = lit.has(m.id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: x,
									cy: y,
									r: on ? 6 : 4,
									className: written.has(m.id) ? "fill-ok" : on ? "fill-accent" : "fill-muted"
								}) }, m.id);
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [lastMem ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-lg bg-elevated px-4 py-3 text-sm leading-relaxed",
					children: [
						"這一刻：",
						lastMem.memoryOp === "write" ? "寫入" : "讀取",
						" · ",
						lastMem.title[layer]
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "播放執行後，讀寫會點亮對應節點。"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 space-y-3",
					children: Object.keys(STORE_META).map((store) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: STORE_META[store].label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: STORE_META[store].why
					})] }, store))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-10 grid gap-3 md:grid-cols-2",
				children: DEMO_RUN.memory.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("rounded-xl p-5 hairline", lit.has(m.id) ? "bg-elevated" : "bg-surface opacity-60"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm",
							children: m.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: [STORE_META[m.store].label, written.has(m.id) ? " · 寫" : lit.has(m.id) ? " · 讀" : ""]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: m.content[layer]
					})]
				}, m.id))
			})
		]
	});
}
function MemoryPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryBrain, {});
}
//#endregion
export { MemoryPage as component };
