import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Play, f as Pause, l as RotateCcw } from "../_libs/lucide-react.mjs";
import { a as useApp, i as isHumanGateOpenAt, n as cn } from "./router-1QiW_CBz.mjs";
import { t as Button } from "./button-DYXqyeCb.mjs";
import { a as INSPECT, c as PLAIN, d as SCHEMA, f as ifNotConfirm, i as HumanGate, l as RULES, n as CASE, o as LAYOUT, r as FORK_LABEL, s as NODES, t as ACTIONS, u as SCENARIOS } from "./human-gate-DFbbSks3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hitl-De6NKwGL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HitlStudio() {
	const [page, setPage] = (0, import_react.useState)("gate");
	const layer = useApp((s) => s.layer);
	const chooseFork = useApp((s) => s.chooseFork);
	const t = useApp((s) => s.t);
	const gateOpen = isHumanGateOpenAt(t);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "人類介入"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: "何時該停下來問你"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: "代理不是每一步都自動做。碰到硬約束、高風險、低置信度或沒有權限，執行必須停。不選，就沒有後面。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: [
							["gate", "閘門"],
							["rules", "規則與情境"],
							["replay", "Replay 分叉"],
							["plain", "白話與架構"]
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
			page === "gate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [gateOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HumanGate, {
				layer,
				onChoose: chooseFork
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeekGate, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NodeRow, {})] }) : null,
			page === "rules" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rules, {}) : null,
			page === "replay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Replay, {}) : null,
			page === "plain" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plain, {}) : null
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
function SeekGate() {
	const seek = useApp((s) => s.seek);
	const layer = useApp((s) => s.layer);
	const fork = useApp((s) => s.fork);
	const passed = useApp((s) => s.t) > 27;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-b border-line px-4 py-6 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: passed ? `閘門已過。目前走的是「${FORK_LABEL[fork]}」。可重設後再選，或看 Replay。` : "把時間軸拉到 23.6 秒，閘門會強制打開。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-warn",
				children: ifNotConfirm(layer)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				variant: "accent",
				onClick: () => seek(23.6),
				children: "跳到人類閘門"
			})
		]
	});
}
function NodeRow() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "grid gap-3 px-4 py-8 sm:grid-cols-2 lg:grid-cols-3 md:px-10",
		children: NODES.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "rounded-xl bg-surface p-5 hairline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
				children: n.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed",
				children: n.thisRun
			})]
		}, n.id))
	});
}
function Rules() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-10 px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "何時該停下來"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3 md:grid-cols-2",
				children: RULES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-surface p-5 hairline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: r.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: r.when
						}),
						r.thisRun ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-mono text-[11px] text-accent",
							children: "本案命中"
						}) : null
					]
				}, r.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "七種 Human-in-the-loop 情境"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 divide-y divide-line border-y border-line",
				children: SCENARIOS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm",
								children: s.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
								children: s.inThisRun ? "本案觸發" : "本案未觸發"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: s.example
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-warn",
							children: ["若自動做：", s.ifAuto]
						})
					]
				}, s.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "檢查三欄"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-4 grid gap-4 md:grid-cols-3",
				children: Object.values(INSPECT).map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-surface p-5 hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm",
						children: x.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: x.body
					})]
				}, x.title))
			})] })
		]
	});
}
function Replay() {
	const fork = useApp((s) => s.fork);
	const chooseFork = useApp((s) => s.chooseFork);
	const seek = useApp((s) => s.seek);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "哪一步請求了人類介入"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
				children: "23.6 秒，事件 e11。前綴完全相同。分叉之後，摘要、記憶、合規分數才分開。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				variant: "outline",
				onClick: () => seek(23.6),
				children: "跳到請求點"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 font-display text-2xl",
				children: "若當時做不同選擇"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 md:grid-cols-3",
				children: ACTIONS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => chooseFork(a.id),
					className: cn("rounded-xl p-5 text-left hairline", fork === a.id ? "bg-elevated" : "bg-surface"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: a.verb
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: a.after
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-warn",
							children: a.unless
						})
					]
				}, a.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-10 space-y-3",
				children: CASE.steps.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-sm leading-relaxed text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-[11px] text-subtle",
						children: [i + 1, ". "]
					}), line]
				}, line))
			})
		]
	});
}
function Plain() {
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
				children: "視覺畫面規劃"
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "真實案例"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-muted",
					children: CASE.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: "同一條免責條款。不確認就沒有產物；改談判得到清單；接受例外把責任寫在人身上；拒絕則中止、不對外送。"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "狀態與規則"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel",
					children: SCHEMA
				})]
			})
		]
	});
}
function HitlPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HitlStudio, {});
}
//#endregion
export { HitlPage as component };
