import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Play, f as Pause, l as RotateCcw } from "../_libs/lucide-react.mjs";
import { a as useApp, n as cn, s as DEMO_RUN } from "./router-1QiW_CBz.mjs";
import { t as Button } from "./button-DYXqyeCb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/multimodal-GpgFOoPQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MM_STAGES = [
	{
		id: "perceive",
		n: 1,
		title: "感知輸入",
		beginner: "東西進來了：話、圖、檔、畫面。",
		pro: "Ingress buffers per modality, clock-aligned."
	},
	{
		id: "parse",
		n: 2,
		title: "轉錄 / 解析",
		beginner: "聲音變字，照片變可指認的句子。",
		pro: "ASR + OCR + PDF parse. 還不是理解。"
	},
	{
		id: "features",
		n: 3,
		title: "特徵抽取",
		beginner: "標出語氣、框出重點、切出片段。",
		pro: "Tone, bbox, keyframes, clause spans."
	},
	{
		id: "fuse",
		n: 4,
		title: "模態融合",
		beginner: "把「他說的」和「畫面上的」對在一起。",
		pro: "Cross-modal grounding. 無對齊不得當證據。"
	},
	{
		id: "decide",
		n: 5,
		title: "決策",
		beginner: "下一步做什麼，依據剛才對上的東西。",
		pro: "Plan / escalate / tool choice grounded in spans."
	},
	{
		id: "tool",
		n: 6,
		title: "工具執行",
		beginner: "去碰世界，把貨物拿回來。",
		pro: "MCP/A2A calls with modality refs."
	},
	{
		id: "emit",
		n: 7,
		title: "輸出生成",
		beginner: "交出去的摘要必須指回圖、聲、頁。",
		pro: "Artifacts with span citations."
	}
];
var TRACK_META = {
	speech: {
		label: "語音",
		beginner: "誰在說、說了什麼、緊不緊急。"
	},
	image: {
		label: "圖像",
		beginner: "它框了哪一塊，讀成哪一句。"
	},
	video: {
		label: "影片",
		beginner: "哪幾秒、哪一格、發生什麼事。"
	},
	document: {
		label: "文件",
		beginner: "哪一頁、哪一段被抽成證據。"
	},
	screen: {
		label: "畫面",
		beginner: "介面停在哪、人點了哪。"
	},
	tool: {
		label: "工具",
		beginner: "這一秒呼叫了什麼。"
	},
	decision: {
		label: "判斷",
		beginner: "這一秒決定了什麼。"
	}
};
var CUES = [
	{
		id: "c-voice",
		t: .4,
		duration: 1.6,
		track: "speech",
		stage: "perceive",
		eventId: "e0",
		artifactId: "aud-task",
		title: {
			beginner: "柏能用語音交代任務。",
			semi: "ASR 目標：找坑 + 雙受眾摘要。",
			pro: "speech 0.0–8.0s utterance=user_goal"
		},
		help: "語音在幫忙：把「要什麼」說清楚，不必先打字。",
		transcript: "這份新供應商合約，幫我看有沒有坑，然後分別給法務跟業務一份他們看得懂的摘要。",
		tone: "交代清楚，不急躁",
		causedBy: [],
		leadsTo: ["c-asr", "c-fuse-goal"]
	},
	{
		id: "c-photo",
		t: .4,
		duration: 1.6,
		track: "image",
		stage: "perceive",
		eventId: "e0",
		artifactId: "img-page",
		title: {
			beginner: "一張手機拍的第 8 頁進來了。",
			semi: "現場照片，第 12 條在畫面中段。",
			pro: "image ingress img-page EXIF 2026-09-07"
		},
		help: "照片在幫忙：任務不是空口說「合約」，而是指著這一頁。",
		vision: "直式照片，印刷體中文，中段為第 12 條，右下可見騎縫章一角。",
		bbox: {
			x: 12,
			y: 38,
			w: 76,
			h: 28
		},
		causedBy: [],
		leadsTo: ["c-ocr", "c-fuse-goal"]
	},
	{
		id: "c-pdf",
		t: .4,
		duration: 1.6,
		track: "document",
		stage: "perceive",
		eventId: "e0",
		artifactId: "pdf-1",
		title: {
			beginner: "同一份合約的 PDF 也進來了。",
			semi: "可檢索原檔，尚末切條款。",
			pro: "pdf URI pages=14 not yet parsed"
		},
		help: "檔案在幫忙：照片可能糊，原檔才能精確到句子。",
		extract: "尚未抽取。此刻只是附件。",
		causedBy: [],
		leadsTo: ["c-parse-pdf", "c-fuse-goal"]
	},
	{
		id: "c-asr",
		t: 1.2,
		duration: .8,
		track: "speech",
		stage: "parse",
		eventId: "e0",
		artifactId: "aud-task",
		title: {
			beginner: "語音被寫成字：找坑、兩份摘要。",
			semi: "轉錄完成，slot=goal,audiences。",
			pro: "ASR zh-TW WER 低；tokens aligned"
		},
		help: "轉錄在幫忙：後面才能檢查「有沒有做你交代的事」。",
		transcript: "找坑 · 法務摘要 · 業務摘要",
		tone: "祈使",
		causedBy: ["c-voice"],
		leadsTo: ["c-fuse-goal"]
	},
	{
		id: "c-ocr",
		t: 1.4,
		duration: .6,
		track: "image",
		stage: "parse",
		eventId: "e0",
		artifactId: "img-page",
		title: {
			beginner: "照片裡的字被認出來了，還不是結論。",
			semi: "OCR 命中「責任限制」「不負責任」。",
			pro: "OCR bbox confidence 0.86"
		},
		help: "解析在幫忙：模型不能靠「看起來像免責」來編。",
		vision: "認字：第 12 條 責任限制……於故意或重大過失時亦同。",
		bbox: {
			x: 12,
			y: 38,
			w: 76,
			h: 28
		},
		causedBy: ["c-photo"],
		leadsTo: ["c-feat-img", "c-fuse-goal"]
	},
	{
		id: "c-fuse-goal",
		t: 2.2,
		duration: 2.4,
		track: "decision",
		stage: "fuse",
		eventId: "e1",
		title: {
			beginner: "它把「語音要找坑」和「照片上的第 12 條」對在一起。",
			semi: "融合：目標 + 頁面焦點 → 先解析 PDF。",
			pro: "grounding: utterance.pitfalls ↔ img.clause12"
		},
		help: "融合在幫忙：證明它不是分開處理三種附件。",
		causedBy: [
			"c-voice",
			"c-photo",
			"c-pdf",
			"c-asr",
			"c-ocr"
		],
		leadsTo: ["c-decide-parse"]
	},
	{
		id: "c-decide-parse",
		t: 4.8,
		duration: 1.2,
		track: "decision",
		stage: "decide",
		eventId: "e2",
		title: {
			beginner: "決定：先把 PDF 真正拆開，不要靠照片瞎猜。",
			semi: "交接文件代理，保留錨點。",
			pro: "handoff scribe ParseSpec"
		},
		help: "決策在幫忙：選下一動，而且說得出依據哪一段聲、哪一張圖。",
		causedBy: ["c-fuse-goal"],
		leadsTo: ["c-tool-parse"]
	},
	{
		id: "c-tool-parse",
		t: 6.2,
		duration: 3.4,
		track: "tool",
		stage: "tool",
		eventId: "e3",
		artifactId: "pdf-1",
		title: {
			beginner: "工具去讀原檔。14 頁、31 條回來。",
			semi: "pdf.parse ocr=on clause_split。",
			pro: "MCP docs.local::pdf.parse 2.1s"
		},
		help: "工具在幫忙：離開想像，去碰可核對的頁面。",
		extract: "pages=14 clauses=31 focus=p8.liability",
		causedBy: [
			"c-pdf",
			"c-photo",
			"c-decide-parse"
		],
		leadsTo: ["c-feat-doc", "c-stamp"]
	},
	{
		id: "c-stamp",
		t: 7.4,
		duration: 2,
		track: "image",
		stage: "features",
		eventId: "e3",
		artifactId: "img-stamp",
		title: {
			beginner: "用印頁被框出來：章是完整的，簽署人是業務經理。",
			semi: "偵測框 stamp + signatory title。",
			pro: "det {stamp:ok, title:業務經理, date:2026-09-01}"
		},
		help: "圖像特徵在幫忙：文件「有沒有真的簽過」跟條款內容是兩件事。",
		vision: "騎縫章完整；職稱不足以代表法務放行。",
		bbox: {
			x: 62,
			y: 58,
			w: 28,
			h: 22
		},
		causedBy: ["c-tool-parse"],
		leadsTo: ["c-feat-doc"]
	},
	{
		id: "c-feat-doc",
		t: 9.8,
		duration: 2.2,
		track: "document",
		stage: "features",
		eventId: "e4",
		artifactId: "pdf-1",
		title: {
			beginner: "第 12 條被單獨抽出：連故意搞砸也可能免責。",
			semi: "clause span p8.para3 + paraphrase。",
			pro: "span hash=9f2c bbox=[0.12,0.44,0.88,0.61]"
		},
		help: "文件特徵在幫忙：後面所有風險都要指回這一段。",
		extract: "於故意或重大過失時亦同。",
		causedBy: ["c-tool-parse", "c-ocr"],
		leadsTo: ["c-table", "c-lex"]
	},
	{
		id: "c-feat-img",
		t: 9.8,
		duration: 1,
		track: "image",
		stage: "features",
		eventId: "e4",
		artifactId: "img-page",
		title: {
			beginner: "照片上的框，對上 PDF 的同一句。",
			semi: "視覺理解與原文對齊，不是兩套故事。",
			pro: "cross-modal iou 高；paraphrase grounded"
		},
		help: "對齊在幫忙：手機照的那一塊，就是原檔那一句。",
		vision: "中段框 = 第 12 條。",
		bbox: {
			x: 12,
			y: 38,
			w: 76,
			h: 28
		},
		causedBy: ["c-ocr", "c-feat-doc"],
		leadsTo: ["c-lex"]
	},
	{
		id: "c-table",
		t: 17,
		duration: 2.6,
		track: "document",
		stage: "features",
		eventId: "e8",
		artifactId: "tbl-pay",
		title: {
			beginner: "付款表被抽出：錢先付很多，延遲幾乎沒罰。",
			semi: "40/40/20，罰則上限缺失。",
			pro: "table extract payment.front_load=0.4"
		},
		help: "表格在幫忙：業務線要看數字，不能只看法條。",
		extract: "簽約 40% · 交付 40% · 驗收 20%。無延遲罰則上限。",
		causedBy: ["c-tool-parse"],
		leadsTo: ["c-conflict"]
	},
	{
		id: "c-lex",
		t: 16.4,
		duration: 2.4,
		track: "tool",
		stage: "tool",
		eventId: "e7",
		artifactId: "pdf-1",
		title: {
			beginner: "法律工具把第 12 條標成高風險。",
			semi: "contract.lex liability.unlimited。",
			pro: "MCP legal.lex severity=high"
		},
		help: "工具結果要能反查：它吃的是哪一段文字、哪一個框。",
		extract: "label=liability.unlimited",
		causedBy: ["c-feat-doc", "c-feat-img"],
		leadsTo: ["c-conflict"]
	},
	{
		id: "c-conflict",
		t: 21.6,
		duration: 1.8,
		track: "decision",
		stage: "decide",
		eventId: "e10",
		title: {
			beginner: "條款危險，生意還能談。它不私自選邊。",
			semi: "政策 vs 商業 → 升級人類。",
			pro: "auto_resolve=false"
		},
		help: "判斷在幫忙：衝突被看見，而不是被文筆抹平。",
		causedBy: [
			"c-lex",
			"c-table",
			"c-voice"
		],
		leadsTo: [
			"c-kickoff",
			"c-video",
			"c-ui"
		]
	},
	{
		id: "c-kickoff",
		t: 23.6,
		duration: 3.4,
		track: "speech",
		stage: "perceive",
		eventId: "e11",
		artifactId: "aud-kickoff",
		title: {
			beginner: "啟動會錄音被喚起：上次差點出事，這次不要混過去。",
			semi: "情節記憶對應的語音證據。",
			pro: "audio 00:42 tone=urgent"
		},
		help: "這段語音在幫忙：人類決定不是憑空的，有人先說過。",
		transcript: "法務說無限責任這條上次差點出事，這次不要再讓它混過去。",
		tone: "著急、警告",
		causedBy: ["c-conflict"],
		leadsTo: ["c-ui"]
	},
	{
		id: "c-video",
		t: 23.6,
		duration: 3.4,
		track: "video",
		stage: "features",
		eventId: "e11",
		artifactId: "vid-kickoff",
		title: {
			beginner: "啟動會畫面：法務的手指在免責條款上。",
			semi: "關鍵幀 00:41 指向投影第 12 條。",
			pro: "keyframes + pointing gesture → clause12"
		},
		help: "影片在幫忙：不只聽見警告，還看見他指著哪一句。",
		keyframes: [
			{
				at: "00:38",
				label: "投影亮起第 12 條"
			},
			{
				at: "00:41",
				label: "手指點在「不負責任」"
			},
			{
				at: "00:47",
				label: "法務轉頭看業務"
			},
			{
				at: "00:51",
				label: "字幕：不要混過去"
			}
		],
		causedBy: ["c-kickoff", "c-feat-doc"],
		leadsTo: ["c-ui"]
	},
	{
		id: "c-ui",
		t: 23.6,
		duration: 3.4,
		track: "screen",
		stage: "decide",
		eventId: "e11",
		artifactId: "ui-gate",
		title: {
			beginner: "畫面停在人類閘門。你必須點一個。",
			semi: "阻塞 UI：negotiate / accept。",
			pro: "HITL overlay blocking=true"
		},
		help: "畫面狀態在幫忙：卡住是看得見的停，不是當機。",
		ui: {
			state: "等待人類",
			hit: "兩個按鈕：標成必須改 / 接受例外"
		},
		causedBy: [
			"c-conflict",
			"c-kickoff",
			"c-video",
			"c-feat-doc"
		],
		leadsTo: ["c-emit"]
	},
	{
		id: "c-emit",
		t: 32.6,
		duration: 3.8,
		track: "decision",
		stage: "emit",
		eventId: "e14n",
		artifactId: "pdf-1",
		title: {
			beginner: "兩份摘要交出來，每句都能指回頁、聲、圖。",
			semi: "產物引用 p8 + 語音目標 + 閘門選擇。",
			pro: "citations [pdf-1 p8] [aud-task] [ui-gate]"
		},
		help: "輸出在幫忙：不是魔法段落，是一步步對上的結果。",
		extract: "法務：必須改第 12 條。業務：先別用印。",
		causedBy: [
			"c-ui",
			"c-feat-doc",
			"c-voice"
		],
		leadsTo: []
	}
];
var MM_COMPONENTS = [
	{
		name: "七段管線",
		role: "感知→轉錄→特徵→融合→決策→工具→輸出。讓外行看見「一步步」。"
	},
	{
		name: "同步時間軸",
		role: "語音 / 圖 / 影 / 檔 / 畫面 / 工具 / 判斷 七軌對同一時鐘。"
	},
	{
		name: "波形與逐字稿",
		role: "點一段語音，高亮當時決策。"
	},
	{
		name: "圖像框與描述",
		role: "原圖幾何 + 偵測框 + 它讀到的那一句。"
	},
	{
		name: "影片關鍵幀",
		role: "時間片段與手指指向，而不是一顆播放鈕。"
	},
	{
		name: "文件頁與抽取",
		role: "頁、段、畫線、抽取結果並排。"
	},
	{
		name: "畫面狀態",
		role: "閘門 UI 的停與點擊熱區。"
	},
	{
		name: "反查面板",
		role: "從媒體找決策，從工具找模態來源。"
	},
	{
		name: "人話字幕",
		role: "這一個模態正在幫什麼忙。"
	}
];
var MM_SCHEMA = `type MediaCue = {
  id: string;
  t: number; duration: number;
  track: "speech"|"image"|"video"|"document"|"screen"|"tool"|"decision";
  stage: "perceive"|"parse"|"features"|"fuse"|"decide"|"tool"|"emit";
  eventId: string;          // 對齊 lucid.events / 示範執行
  artifactId?: string;
  transcript?: string; tone?: string;
  vision?: string; bbox?: {x,y,w,h};
  keyframes?: {label, at}[];
  extract?: string;
  ui?: {state, hit};
  causedBy: string[];       // 反查：前面哪些模態
  leadsTo: string[];        // 反查：後面哪些決策 / 工具
};`;
function cuesAt(t) {
	return CUES.filter((c) => t >= c.t - .05 && t <= c.t + c.duration + .15);
}
function cueById(id) {
	return CUES.find((c) => c.id === id);
}
function activeStage(t) {
	return CUES.filter((c) => t >= c.t - .05 && t <= c.t + c.duration).at(-1)?.stage ?? "perceive";
}
var SCRIPT = [
	"0.4s  柏能拍下第 8 頁，語音交代：找坑、兩份摘要，並丟上 PDF。",
	"1.2s  語音寫成字；照片認字。還不是結論。",
	"2.2s  融合：他要找的坑，對上畫面中段的第 12 條。",
	"4.8s  決定去拆 PDF，不靠照片猜全文。",
	"6.2s  工具讀原檔。用印頁被框出。",
	"9.8s  第 12 條抽出。照片的框與原檔同一句。",
	"16s   法律工具貼高風險；付款表給業務線。",
	"21.6s 兩邊打架。準備問人。",
	"23.6s 啟動會聲畫被喚起：手指點在免責條款。閘門畫面停下。",
	"32.6s 你選了之後，兩份摘要交出來，句句可回溯。"
];
var WAVE = [
	28,
	62,
	44,
	80,
	36,
	70,
	52,
	90,
	40,
	66,
	48,
	74,
	32,
	58,
	84,
	46,
	72,
	38,
	64,
	54,
	78,
	42,
	68,
	50
];
function MultimodalLab() {
	const [page, setPage] = (0, import_react.useState)("lab");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "多模態研究室"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: "它看見、聽見、讀到的同一秒"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: "柏能拍了一頁、說了一段話、丟了一份 PDF。下面不是附件圖示，是逐步處理：轉錄、抽框、對齊、再決定。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: [
							["lab", "研究室"],
							["plan", "規劃與結構"],
							["script", "示例劇本"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPage(id),
							className: cn("min-h-11 shrink-0 rounded-md px-4 text-sm", page === id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
							children: label
						}, id))
					})
				]
			}),
			page === "lab" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lab, {}) : null,
			page === "plan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plan, {}) : null,
			page === "script" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Script, {}) : null
		]
	});
}
function Lab() {
	const t = useApp((s) => s.t);
	const layer = useApp((s) => s.layer);
	const playing = useApp((s) => s.playing);
	const play = useApp((s) => s.play);
	const pause = useApp((s) => s.pause);
	const reset = useApp((s) => s.reset);
	const seek = useApp((s) => s.seek);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const live = cuesAt(t);
	const cue = picked && cueById(picked) || live.at(-1) || CUES[0];
	const stage = activeStage(t);
	const pick = (id) => {
		const c = cueById(id);
		if (!c) return;
		setPicked(id);
		seek(c.t);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						onClick: () => {
							reset();
							setPicked(null);
						},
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
				"aria-label": "同步時鐘",
				onChange: (e) => {
					setPicked(null);
					seek(Number(e.target.value));
				},
				className: "h-11 w-full accent-accent md:flex-1"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "grid grid-cols-4 gap-1 border-b border-line px-4 py-4 md:grid-cols-7 md:px-10",
			children: MM_STAGES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: cn("rounded-md px-2 py-2 hairline", stage === s.id ? "border-accent bg-elevated" : "opacity-50"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] text-subtle",
					children: s.n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] leading-tight md:text-xs",
					children: s.title
				})]
			}, s.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyncAxis, {
			t,
			selected: cue.id,
			onPick: pick
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-b border-line bg-inset px-4 py-3 text-sm leading-relaxed md:px-10",
			children: cue.help
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 border-b border-line lg:border-b-0 lg:border-r",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Viewer, {
					cue,
					layer
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reverse, {
				cue,
				layer,
				onPick: pick
			})]
		})
	] });
}
function SyncAxis({ t, selected, onPick }) {
	const tracks = (0, import_react.useMemo)(() => Object.keys(TRACK_META), []);
	const pct = (x) => `${x / 38 * 100}%`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-w-0 overflow-x-auto border-b border-line px-4 py-4 md:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-[640px]",
			children: tracks.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 grid grid-cols-[72px_minmax(0,1fr)] items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
					children: TRACK_META[track].label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-8 rounded-sm bg-inset",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-y-0 w-px bg-accent",
						style: { left: pct(t) }
					}), CUES.filter((c) => c.track === track).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": c.title.beginner,
						onClick: () => onPick(c.id),
						className: cn("absolute top-1 h-6 rounded-sm", selected === c.id ? "bg-accent" : "bg-steel/35 hover:bg-steel/55", t >= c.t && t <= c.t + c.duration ? "ring-1 ring-fg/40" : ""),
						style: {
							left: pct(c.t),
							width: `max(12px, ${c.duration / 38 * 100}%)`
						}
					}, c.id))]
				})]
			}, track))
		})
	});
}
function Viewer({ cue, layer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-6 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
				children: [
					TRACK_META[cue.track].label,
					" · ",
					MM_STAGES.find((s) => s.id === cue.stage)?.title
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-2xl tracking-tight",
				children: cue.title[layer]
			}),
			cue.track === "speech" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechView, { cue }) : null,
			cue.track === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageView, { cue }) : null,
			cue.track === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoView, { cue }) : null,
			cue.track === "document" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocView, { cue }) : null,
			cue.track === "screen" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenView, { cue }) : null,
			cue.track === "tool" || cue.track === "decision" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 rounded-xl bg-surface p-5 hairline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted",
					children: cue.extract ?? cue.help
				})
			}) : null
		]
	});
}
function SpeechView({ cue }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-16 items-end gap-[3px] rounded-lg bg-inset px-3 py-2",
				"aria-hidden": true,
				children: WAVE.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex-1 rounded-sm bg-accent/80",
					style: { height: `${cue.tone === "著急、警告" ? Math.min(100, h + 12) : h}%` }
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm leading-relaxed",
				children: [
					"「",
					cue.transcript,
					"」"
				]
			}),
			cue.tone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-xs text-muted",
				children: ["語氣：", cue.tone]
			}) : null
		]
	});
}
function ImageView({ cue }) {
	const b = cue.bbox ?? {
		x: 20,
		y: 20,
		w: 60,
		h: 40
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[3/4] max-h-[420px] overflow-hidden rounded-xl bg-paper text-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "absolute left-3 top-3 font-mono text-[10px] tracking-wider text-subtle",
					children: cue.artifactId === "img-stamp" ? "用印頁掃描" : "現場照片 · p.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "absolute left-6 top-[18%] right-6 text-[11px] leading-relaxed opacity-50",
					children: "第 12 條 責任限制"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "absolute left-6 top-[42%] right-6 text-[11px] leading-relaxed",
					children: "供應商對任何間接、衍生或利潤損失不負責任…"
				}),
				cue.artifactId === "img-stamp" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-10 right-8 flex size-16 items-center justify-center rounded-full border-2 border-danger/70 text-[10px]",
					children: "印"
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute border-2 border-warn bg-warn/10",
					style: {
						left: `${b.x}%`,
						top: `${b.y}%`,
						width: `${b.w}%`,
						height: `${b.h}%`
					}
				})
			]
		}), cue.vision ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-sm text-muted",
			children: ["視覺理解：", cue.vision]
		}) : null]
	});
}
function VideoView({ cue }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4",
		children: (cue.keyframes ?? []).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "rounded-lg bg-elevated p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aspect-video rounded-sm bg-inset",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-full items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-warn" })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "mt-2 font-mono text-[10px] text-subtle",
					children: k.at
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-[11px] leading-tight",
					children: k.label
				})
			]
		}, k.at))
	});
}
function DocView({ cue }) {
	const art = DEMO_RUN.artifacts.find((a) => a.id === cue.artifactId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mt-6 rounded-xl bg-paper p-6 text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
				children: art?.label
			}),
			cue.artifactId === "pdf-1" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm leading-[1.8]",
				children: [
					"供應商對任何",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", {
						className: "bg-warn/40 px-1 text-ink",
						children: "間接、衍生或利潤損失不負責任"
					}),
					"，且其全部責任以已付款項為上限；",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", {
						className: "bg-danger/30 px-1 text-ink",
						children: "於故意或重大過失時亦同"
					}),
					"。"
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm leading-relaxed",
				children: cue.extract ?? art?.excerpt
			}),
			cue.extract ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-xs text-subtle",
				children: ["抽取：", cue.extract]
			}) : null
		]
	});
}
function ScreenView({ cue }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 overflow-hidden rounded-xl bg-surface hairline",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-1 border-b border-line px-3 py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-danger/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-warn/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-ok/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "ml-2 font-mono text-[10px] text-subtle",
					children: ["閘門 · ", cue.ui?.state]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5 py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed",
					children: "第 12 條幾乎讓對方免責。公司規定不能這樣過。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-md bg-accent px-3 py-2 text-center text-xs text-accent-fg",
						children: "標成必須改"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-md px-3 py-2 text-center text-xs hairline",
						children: "接受例外"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-xs text-muted",
					children: ["操作位置：", cue.ui?.hit]
				})
			]
		})]
	});
}
function Reverse({ cue, layer, onPick }) {
	const from = cue.causedBy.map((id) => cueById(id)).filter(Boolean);
	const to = cue.leadsTo.map((id) => cueById(id)).filter(Boolean);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "min-w-0 px-4 py-6 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
				children: "反查"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-2 font-display text-xl",
				children: cue.track === "tool" ? "這個結果吃了哪些模態" : cue.track === "decision" ? "這個判斷看過什麼" : "這段媒體影響了什麼"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: TRACK_META[cue.track].beginner
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: "來自"
					}),
					from.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "這是入口。沒有更前的模態。"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-2",
						children: from.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onPick(c.id),
							className: "w-full rounded-md px-3 py-2 text-left text-sm hairline hover:bg-elevated",
							children: [
								TRACK_META[c.track].label,
								" · ",
								c.title[layer]
							]
						}) }, c.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: "導致"
					}),
					to.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "這是出口。可到執行畫面看產物。"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-2",
						children: to.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onPick(c.id),
							className: "w-full rounded-md px-3 py-2 text-left text-sm hairline hover:bg-elevated",
							children: [
								TRACK_META[c.track].label,
								" · ",
								c.title[layer]
							]
						}) }, c.id))
					})
				]
			})
		]
	});
}
function Plan() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "頁面規劃"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-4 space-y-3 text-sm leading-relaxed text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "上：七段管線，告訴你現在不是在施法，是在哪一步處理。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "中：七軌同步軸。點色塊 = 跳到那一秒的聲、圖、檔或工具。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "下左：該模態的觀看器（波形、框、關鍵幀、頁、畫面）。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "下右：反查。點語音看決策，點圖看它讀到什麼，點工具看吃了哪些模態。" })
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "元件清單"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: MM_COMPONENTS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: c.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: c.role
				})] }, c.name))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "md:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "資料結構"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm text-muted",
						children: "每一段媒體是一則 MediaCue，對齊執行事件與產物。causedBy / leadsTo 讓反查不必另做圖資料庫。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel",
						children: MM_SCHEMA
					})
				]
			})
		]
	});
}
function Script() {
	const seek = useApp((s) => s.seek);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "示例劇本"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
				children: "使用者上傳圖片，並用語音交代需求。代理逐步處理，而不是直接變出摘要。點任一行可跳到那一秒。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 divide-y divide-line border-y border-line",
				children: SCRIPT.map((line, i) => {
					const sec = Number(line.split("s")[0]);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => seek(Number.isFinite(sec) ? sec : 0),
						className: "flex min-h-14 w-full items-baseline gap-4 py-4 text-left text-sm leading-relaxed text-muted hover:text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-6 shrink-0 font-mono text-[11px] text-subtle",
							children: i + 1
						}), line]
					}) }, line);
				})
			})
		]
	});
}
function MultimodalPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MultimodalLab, {});
}
//#endregion
export { MultimodalPage as component };
