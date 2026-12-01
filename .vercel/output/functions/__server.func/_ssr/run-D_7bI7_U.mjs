import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Play, f as Pause, i as SkipForward, l as RotateCcw } from "../_libs/lucide-react.mjs";
import { a as useApp, c as STAGE_META, i as isHumanGateOpenAt, n as cn, o as visibleEvents, r as eventsForFork, s as DEMO_RUN } from "./router-DOJwx5EX.mjs";
import { t as Button } from "./button-QqHfNWOl.mjs";
import { i as HumanGate } from "./human-gate-4m6qisxi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/run-D_7bI7_U.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KIND_CLASS = {
	input: "border-steel/50",
	understand: "border-accent/60",
	reason: "border-fg/30",
	plan: "border-fg/45",
	tool: "border-steel",
	memory: "border-accent",
	handoff: "border-muted",
	human: "border-warn",
	output: "border-ok"
};
function RunStudio({ focusEventId }) {
	const t = useApp((s) => s.t);
	const layer = useApp((s) => s.layer);
	const fork = useApp((s) => s.fork);
	const selectedId = useApp((s) => s.selectedId);
	const playing = useApp((s) => s.playing);
	const speed = useApp((s) => s.speed);
	const play = useApp((s) => s.play);
	const pause = useApp((s) => s.pause);
	const reset = useApp((s) => s.reset);
	const setSpeed = useApp((s) => s.setSpeed);
	const seek = useApp((s) => s.seek);
	const select = useApp((s) => s.select);
	const chooseFork = useApp((s) => s.chooseFork);
	const events = (0, import_react.useMemo)(() => eventsForFork(fork), [fork]);
	const revealed = (0, import_react.useMemo)(() => visibleEvents(t, fork), [t, fork]);
	const selected = events.find((e) => e.id === (focusEventId ?? selectedId)) ?? revealed[revealed.length - 1] ?? events[0];
	const gateOpen = isHumanGateOpenAt(t);
	const caption = selected ? selected.caption[layer] : DEMO_RUN.subtitle;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-5 md:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "執行畫面"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-2xl tracking-tight md:text-3xl",
						children: DEMO_RUN.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
						children: DEMO_RUN.subtitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
						className: "mt-4 max-w-2xl border-l border-accent/50 pl-4 text-sm leading-relaxed text-fg",
						children: [
							"「",
							DEMO_RUN.userPrompt,
							"」"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Transport, {
				t,
				playing,
				speed,
				onPlay: () => playing ? pause() : play(),
				onReset: reset,
				onSpeed: setSpeed,
				onSeek: seek,
				gateOpen
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-line bg-inset px-4 py-3 md:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] uppercase tracking-[0.18em] text-subtle",
					children: "這一刻"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-3xl text-sm leading-relaxed md:text-base",
					children: caption
				})]
			}),
			gateOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HumanGate, {
				layer,
				onChoose: chooseFork
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.9fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 border-b border-line lg:border-b-0 lg:border-r",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timeline, {
						t,
						events,
						selectedId: selected?.id ?? null,
						onSelect: select,
						layer
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventList, {
						events,
						t,
						selectedId: selected?.id ?? null,
						onSelect: select,
						layer
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inspector, {
					event: selected,
					layer,
					t
				})]
			})
		]
	});
}
function Transport({ t, playing, speed, onPlay, onReset, onSpeed, onSeek, gateOpen }) {
	const pct = Math.min(100, t / 38 * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": playing ? "暫停" : "播放",
						onClick: onPlay,
						children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "重播",
						onClick: onReset,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "跳到人類閘門",
						onClick: () => onSeek(23.6),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-2 font-mono text-xs tabular text-muted",
						children: [
							t.toFixed(1),
							"s / ",
							38,
							"s"
						]
					}),
					gateOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 text-xs text-warn",
						children: "等待人類決定"
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "range",
				min: 0,
				max: 38,
				step: .1,
				value: t,
				"aria-label": "時間軸",
				onChange: (e) => onSeek(Number(e.target.value)),
				className: "h-11 w-full accent-accent md:flex-1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex rounded-md bg-inset p-1",
				children: [
					.5,
					1,
					2
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onSpeed(s),
					className: cn("h-9 min-w-11 rounded-sm px-2 font-mono text-xs", speed === s ? "bg-elevated text-fg" : "text-muted"),
					children: [s, "×"]
				}, s))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden h-1 w-24 overflow-hidden rounded-full bg-elevated md:block",
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-accent",
					style: { width: `${pct}%` }
				})
			})
		]
	});
}
function Timeline({ t, events, selectedId, onSelect, layer }) {
	const width = 920;
	const laneH = 52;
	const height = 24 + DEMO_RUN.agents.length * laneH;
	const xOf = (sec) => 128 + sec / 38 * 772;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "hidden overflow-x-auto border-b border-line md:block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: `0 0 ${width} ${height}`,
			className: "h-[280px] w-full min-w-[720px]",
			role: "img",
			"aria-label": "代理執行時間軸",
			children: [
				DEMO_RUN.agents.map((agent, i) => {
					const y = 20 + i * laneH;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: 16,
						y: y + 22,
						className: "fill-muted",
						fontSize: "11",
						fontFamily: "IBM Plex Sans, Noto Sans TC, sans-serif",
						children: agent.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: 120,
						x2: 904,
						y1: y + 18,
						y2: y + 18,
						className: "stroke-line",
						strokeWidth: "1"
					})] }, agent.id);
				}),
				events.map((ev) => {
					const agent = DEMO_RUN.agents.find((a) => a.id === ev.agentId);
					if (!agent) return null;
					const y = 20 + agent.lane * laneH;
					const x = xOf(ev.t);
					const w = Math.max(18, ev.duration / 38 * 772);
					const on = t >= ev.t;
					const sel = selectedId === ev.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: "cursor-pointer",
						onClick: () => onSelect(ev.id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x,
								y: y + 6,
								width: w,
								height: 24,
								rx: 6,
								className: cn(on ? "fill-elevated" : "fill-inset", sel ? "stroke-fg" : "stroke-line"),
								strokeWidth: sel ? 1.6 : 1,
								opacity: on ? 1 : .45
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x,
								y: y + 6,
								width: 3,
								height: 24,
								rx: 1,
								className: kindFill(ev.kind),
								opacity: on ? 1 : .4
							}),
							w > 46 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: x + 8,
								y: y + 22,
								fontSize: "9",
								className: "fill-muted",
								fontFamily: "IBM Plex Sans, Noto Sans TC, sans-serif",
								children: STAGE_META[ev.kind].short
							}) : null
						]
					}, ev.id);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: xOf(t),
					x2: xOf(t),
					y1: 8,
					y2: height - 8,
					className: "stroke-accent",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: xOf(t),
					cy: 10,
					r: 3.5,
					className: "fill-accent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: events.find((e) => e.id === selectedId)?.title[layer] })
			]
		})
	});
}
function kindFill(kind) {
	switch (kind) {
		case "human": return "fill-warn";
		case "output": return "fill-ok";
		case "tool": return "fill-steel";
		case "memory": return "fill-accent";
		default: return "fill-muted";
	}
}
function EventList({ events, t, selectedId, onSelect, layer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "divide-y divide-line",
		children: events.map((ev) => {
			const on = t >= ev.t;
			const agent = DEMO_RUN.agents.find((a) => a.id === ev.agentId);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onSelect(ev.id),
				className: cn("flex w-full min-h-14 items-start gap-3 px-4 py-3 text-left transition-colors duration-150 md:px-6", selectedId === ev.id ? "bg-elevated" : "hover:bg-surface", on ? "opacity-100" : "opacity-40"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("mt-1 w-14 shrink-0 border-l-2 pl-2 font-mono text-[10px] uppercase tracking-wider text-subtle", KIND_CLASS[ev.kind]),
					children: STAGE_META[ev.kind].label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm",
						children: ev.title[layer]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-0.5 block text-xs text-muted",
						children: [
							agent?.name,
							" · ",
							ev.t.toFixed(1),
							"s"
						]
					})]
				})]
			}) }, ev.id);
		})
	});
}
function Inspector({ event, layer, t }) {
	if (!event) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: "p-6 text-sm text-muted",
		children: "從時間軸點一個步驟，看它實際在做什麼。"
	});
	const agent = DEMO_RUN.agents.find((a) => a.id === event.agentId);
	const tool = DEMO_RUN.tools.find((x) => x.id === event.toolId);
	const mems = DEMO_RUN.memory.filter((m) => event.memoryNodeIds?.includes(m.id));
	const arts = DEMO_RUN.artifacts.filter((a) => event.artifactIds?.includes(a.id));
	const folded = new Set(event.foldedByDefault[layer]);
	const reached = t >= event.t;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "flex flex-col gap-5 p-5 md:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-[10px] uppercase tracking-[0.2em] text-subtle",
					children: [STAGE_META[event.kind].label, event.fork ? ` · 分叉 ${event.fork === "negotiate" ? "改談判" : event.fork === "accept" ? "接受" : event.fork === "reject" ? "拒絕" : "自動綜合"}` : ""]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-xl leading-snug",
					children: event.title[layer]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: agent?.name
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed",
				children: event.detail[layer]
			}),
			tool ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
				title: "工具",
				open: !folded.has("schema"),
				body: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						tool.name,
						" · ",
						tool.server,
						" · ",
						tool.protocol.toUpperCase()
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: tool.purpose[layer]
					})]
				})
			}) : null,
			layer !== "beginner" && event.toolArgs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
				title: "參數",
				open: !folded.has("raw"),
				body: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-x-auto font-mono text-[11px] text-steel",
					children: event.toolArgs
				})
			}) : null,
			layer === "pro" && event.toolResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
				title: "回傳",
				open: !folded.has("raw"),
				body: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-x-auto font-mono text-[11px] text-steel",
					children: event.toolResult
				})
			}) : null,
			mems.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
				title: event.memoryOp === "write" ? "寫入記憶" : "讀取記憶",
				open: !folded.has("scores"),
				body: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2 text-sm",
					children: mems.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: m.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block text-muted",
						children: m.content[layer]
					})] }, m.id))
				})
			}) : null,
			arts.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-[10px] uppercase tracking-[0.16em] text-subtle",
				children: "對齊的材料"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-2",
				children: arts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-md bg-inset px-3 py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: a.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 leading-relaxed",
						children: a.excerpt
					})]
				}, a.id))
			})] }) : null,
			layer === "pro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fold, {
				title: "代價",
				open: !folded.has("tokens"),
				body: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-xs text-muted",
					children: [
						event.tokens ? `in ${event.tokens.in} / out ${event.tokens.out}` : "—",
						event.latencyMs ? ` · ${event.latencyMs}ms` : "",
						` · t=${event.t.toFixed(1)}`
					]
				})
			}) : null,
			!reached ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: "這個步驟尚未走到。按播放，或直接點它跳過去。"
			}) : null
		]
	});
}
function Fold({ title, open, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		open,
		className: "rounded-md bg-inset px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
			className: "cursor-pointer text-[10px] uppercase tracking-[0.16em] text-subtle",
			children: [title, !open ? "（此層預設折疊）" : ""]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2",
			children: body
		})]
	});
}
function RunPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RunStudio, {});
}
//#endregion
export { RunPage as component };
