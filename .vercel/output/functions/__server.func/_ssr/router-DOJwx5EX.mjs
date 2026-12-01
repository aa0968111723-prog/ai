import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Activity, _ as GitBranch, b as BookOpen, c as ScanLine, g as House, h as Layers, m as Map$1, n as Waypoints, o as ShieldAlert, p as Menu, r as TriangleAlert, s as Share2, t as X, u as Radio, v as Cable, y as Brain } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DOJwx5EX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var PRODUCT = {
	mark: "LUCID",
	name: "澄鏡",
	full: "澄鏡 Lucid",
	tagline: "把代理的思考打開來看",
	oneLiner: "一套把 AI 代理從輸入、理解、推理、規劃、工具、記憶、協作到輸出，做成可視、可互動、可教學的研究系統。"
};
var POSITIONING = {
	not: [
		{
			title: "不是聊天產品",
			body: "對話只是其中一種輸入與輸出。澄鏡不把代理藏在訊息泡泡後面，也不用「再問一句」當成理解過程的方式。"
		},
		{
			title: "不是白板或腦力激盪工具",
			body: "節點可以拖，不代表你看見了推理。澄鏡的圖是執行軌跡，不是便利貼牆。"
		},
		{
			title: "不是資料儀表板",
			body: "Token 數、延遲、成功率只是專業層的註腳。外行夥伴要看的是：它現在在想什麼、為什麼、卡在哪、人該不該插手。"
		},
		{
			title: "不是模型評測排行榜",
			body: "我們評的是一次代理執行怎麼走完，不是哪個模型比較會考試。"
		}
	],
	is: [
		{
			title: "一次執行的解剖台",
			body: "把黑盒拆成可暫停的時間軸：輸入如何被理解、計畫如何展開、工具如何被呼叫、記憶如何被讀寫。"
		},
		{
			title: "三層可切換的解讀器",
			body: "同一件事，入門層講人話，半專業層講結構，專業層講協定與代價。資訊預設按層折疊，而不是一次倒出來。"
		},
		{
			title: "可教學的透明盒",
			body: "每個關鍵步驟都能停下來問：這是什麼、為什麼出現、若它錯了會怎樣。適合帶完全不懂 AI 的夥伴走一遍。"
		},
		{
			title: "可重播、可分叉、可比較的實驗場",
			body: "同一份任務，人類選了不同介入，後續路徑可以並排。研究的是過程，不是最終那一段漂亮文字。"
		}
	],
	audience: [
		{
			who: "產品與研究團隊",
			why: "看見代理真正走了哪條路，而不是事後聽模型「解釋自己」。"
		},
		{
			who: "還沒碰過 AI 的業務、法務、營運夥伴",
			why: "用一句話看懂現在發生什麼，不必先學會 prompt、token、MCP。"
		},
		{
			who: "教學者與內部培訓",
			why: "把一次真實執行變成教案，而不是投影片上的架構圖。"
		},
		{
			who: "需要對齊的跨職能小組",
			why: "同一個畫面可以一起指：「卡在這裡」「這裡不該自動」「這裡記憶讀錯了」。"
		}
	],
	whyNonExpert: [
		"AI 失敗通常不是最後一句話寫得不好，而是中間某一步理解錯、工具叫錯、或該問人卻沒問。",
		"看不懂過程，就只能選擇盲目信任或全面拒絕。澄鏡讓外行夥伴有第三條路：看、停、問、決定。",
		"會議裡不必再聽工程師翻譯。畫面自己說：現在誰在做、用了什麼、記得什麼、等你什麼。"
	]
};
var VALUES = [
	{
		id: "research",
		kicker: "研究價值",
		title: "把過程變成可檢驗的對象",
		body: "代理研究缺的不是更多對話紀錄，而是可對齊的執行軌跡。輸入如何被編碼、計畫如何分支、工具結果如何被吸收、記憶如何被更新——每一段都能重播、標註、對照。研究者比較的是路徑，不是感覺。",
		points: [
			"單次執行的完整因果鏈，而不是最後答案",
			"工具、記憶、人類介入都是一等公民，不是 log 附錄",
			"分叉與對照讓假設可以被證偽"
		]
	},
	{
		id: "teach",
		kicker: "教學價值",
		title: "讓不懂的人走完一次，而不是聽完一堂課",
		body: "教學不從術語開始，從「它現在在做什麼」開始。入門層只留人話與後果；想看結構再往下開。同一條執行可以當示範、當習題、當反例。",
		points: [
			"三層解讀對應三種聽眾，不必準備三份教材",
			"關鍵步驟可凍結，講師與學員指同一個畫面",
			"錯的路徑與對的路徑可以並排，比口頭糾正有效"
		]
	},
	{
		id: "team",
		kicker: "團隊溝通價值",
		title: "給會議一張共同的地圖",
		body: "產品、法務、工程對「代理在幹嘛」各說各話時，澄鏡提供同一條時間軸。誰該負責哪一段、哪裡必須人類簽名、哪段可以自動化，變成可以指認的位置，而不是氣氛。",
		points: [
			"人類介入點是產品決策，不是工程細節",
			"記憶讀寫錯誤可以被非技術夥伴指出",
			"評測結果綁在過程上，避免只吵模型好不好"
		]
	}
];
var FEATURE_MAP = [
	{
		id: "exec",
		title: "代理執行視覺化",
		body: "時間軸 × 代理泳道 × 步驟膠囊。播放、暫停、點選、看這一刻的人話解釋。",
		mvp: true
	},
	{
		id: "mm",
		title: "多模態視覺化",
		body: "PDF、圖、表、語音不是附件圖示，而是代理正在看的那一頁、那一格、那一句。",
		mvp: false
	},
	{
		id: "mem",
		title: "記憶視覺化",
		body: "七種櫃子：會話、工作、情節、語意、偏好、檔案、任務狀態。讀、寫、檢索、污染都能指認。",
		mvp: true
	},
	{
		id: "mcp",
		title: "MCP / 工具視覺化",
		body: "工具是港口，呼叫是進出的貨物。協定、參數、回傳預設按層折疊。",
		mvp: true
	},
	{
		id: "a2a",
		title: "多代理協作視覺化",
		body: "交接、衝突、匯流畫在圖譜上。誰把什麼交給誰，為什麼不能自己做完。",
		mvp: false
	},
	{
		id: "hitl",
		title: "人類介入視覺化",
		body: "需要人的時刻，時間軸會停。問題用入門層語言提出，決定會改變後續路徑。",
		mvp: true
	},
	{
		id: "replay",
		title: "重播 / 分叉視覺化",
		body: "同一前綴、不同人類決定，兩條結局並排。過程差異比答案差異更重要。",
		mvp: true
	},
	{
		id: "eval",
		title: "評測 / 比較視覺化",
		body: "覆蓋率、合規、幻覺標記、人類等待時間——綁在步驟上，而不是一張總分。",
		mvp: false
	}
];
var LAYER_GUIDE = {
	beginner: {
		label: "入門層",
		audience: "完全不懂 AI 的夥伴",
		show: [
			"現在誰在做、做什麼（一句話）",
			"為什麼這一步重要（後果）",
			"要不要等人、等什麼",
			"最後交出來的是什麼"
		],
		fold: [
			"Token、延遲、模型名",
			"工具參數與原始回傳",
			"記憶鍵、嵌入、相似度",
			"MCP / A2A 協定細節",
			"評測公式與分數權重"
		]
	},
	semi: {
		label: "半專業層",
		audience: "產品、教學、會看流程的人",
		show: [
			"輸入 → 輸出的結構",
			"工具名稱與用途",
			"記憶讀了什麼、寫了什麼",
			"代理之間為什麼交接",
			"人類決策如何改變後續"
		],
		fold: [
			"原始 JSON 與 schema",
			"精確 token 與費用",
			"embedding / ranking 細節",
			"重試、超時、fallback 堆疊"
		]
	},
	pro: {
		label: "專業層",
		audience: "研究、工程、評測",
		show: [
			"完整事件、延遲、token",
			"工具 schema、參數、回傳",
			"記憶鍵、store、寫入衝突",
			"MCP 連線與 A2A 訊息",
			"評測增量與分叉差分"
		],
		fold: ["超長 payload 的原始全文（仍可手動展開）"]
	}
};
var PAGES = [
	{
		to: "/",
		id: "home",
		label: "首頁",
		purpose: "定位、不是什麼、是什麼、給誰、三層價值。不賣聊天。"
	},
	{
		to: "/run",
		id: "run",
		label: "執行畫面",
		purpose: "一次真實任務的時間軸解剖。產品的心臟。"
	},
	{
		to: "/flow",
		id: "flow",
		label: "執行模擬",
		purpose: "九站標準流程：逐步播放、三種視圖、Live / Replay。"
	},
	{
		to: "/logic",
		id: "logic",
		label: "底層邏輯",
		purpose: "從任務到完成的八層拆解：邏輯樹、流程圖、狀態機、白話教學。"
	},
	{
		to: "/bus",
		id: "bus",
		label: "事件總線",
		purpose: "統一事件信封 lucid.events/1：實體、型別、適配器、前端怎麼消費。"
	},
	{
		to: "/graph",
		id: "graph",
		label: "代理圖譜",
		purpose: "七種角色與 A2A 交接：網路、泳道、任務樹、對話流。不是白板。"
	},
	{
		to: "/memory",
		id: "memory",
		label: "記憶腦",
		purpose: "七種記憶如何被讀、寫、檢索、誤用。來源鏈可回溯。"
	},
	{
		to: "/multimodal",
		id: "multimodal",
		label: "多模態研究室",
		purpose: "語音、圖像、影片、文件、畫面與工具同一時鐘；點媒體反查決策。"
	},
	{
		to: "/observatory",
		id: "observatory",
		label: "MCP / A2A 觀測台",
		purpose: "工具是手腳、MCP 是插座。目錄、選擇、呼叫、權限、失敗都看得見。"
	},
	{
		to: "/hitl",
		id: "hitl",
		label: "人類閘門",
		purpose: "何時該停、為什麼、不確認會怎樣。同意 / 拒絕 / 修改後再執行。"
	},
	{
		to: "/replay",
		id: "replay",
		label: "重播比較",
		purpose: "重播失敗、定位錯誤、從那一步分叉重跑成功。不是再聊一次。"
	},
	{
		to: "/teach",
		id: "teach",
		label: "教學模式",
		purpose: "超入門走課：下一步、點工具、點記憶、點錯誤。三天培養共同語言。"
	},
	{
		to: "/blueprint",
		id: "blueprint",
		label: "總藍圖",
		purpose: "定位、技術架構、五個階段、MVP 邊界與不該先做的事。"
	}
];
var TREE = {
	name: "澄鏡 Lucid",
	children: [
		{
			name: "執行核心",
			mvp: true,
			children: [
				{
					name: "時間軸播放 / 暫停 / 變速",
					mvp: true
				},
				{
					name: "代理泳道與步驟膠囊",
					mvp: true
				},
				{
					name: "三層解讀器 + 預設折疊",
					mvp: true
				},
				{
					name: "九站流程模擬（新手 / 研究 / 工程）",
					mvp: true
				},
				{
					name: "Live / Replay 與逐步節拍",
					mvp: true
				},
				{
					name: "步驟檢查器（輸入 / 輸出 / 後果）",
					mvp: true
				},
				{
					name: "統一事件信封 lucid.events/1",
					mvp: true
				},
				{
					name: "示範執行 → 總線適配器",
					mvp: true
				}
			]
		},
		{
			name: "工具與協定",
			mvp: true,
			children: [
				{
					name: "MCP 伺服器港口與工具目錄",
					mvp: true
				},
				{
					name: "呼叫路徑：檔案 / 搜尋 / 瀏覽器",
					mvp: true
				},
				{
					name: "選擇理由、結果如何改下一步",
					mvp: true
				},
				{
					name: "權限批准、空箱、超時、重試",
					mvp: true
				}
			]
		},
		{
			name: "多代理協作",
			mvp: true,
			children: [
				{
					name: "七種角色與 Agent Card",
					mvp: true
				},
				{
					name: "A2A：分派 / 交接 / 回傳 / 仲裁 / 重分配",
					mvp: true
				},
				{
					name: "網路、泳道、任務樹、對話流、時間軸",
					mvp: true
				},
				{
					name: "拖慢與易錯觀測",
					mvp: true
				}
			]
		},
		{
			name: "記憶",
			mvp: true,
			children: [
				{
					name: "七種記憶（會話 / 工作 / 情節 / 語意 / 偏好 / 檔案 / 任務）",
					mvp: true
				},
				{
					name: "事務所地圖、關聯線、來源鏈",
					mvp: true
				},
				{
					name: "讀寫點亮與影響標記",
					mvp: true
				},
				{
					name: "檢索六步：查詢→候選→排序→選中→注入→使用",
					mvp: true
				},
				{
					name: "過期 / 空箱 / 污染標註",
					mvp: true
				},
				{
					name: "長期記憶治理儀表",
					mvp: false
				}
			]
		},
		{
			name: "人類",
			mvp: true,
			children: [
				{
					name: "介入閘門（時間軸強制暫停）",
					mvp: true
				},
				{
					name: "風險徽章、置信度、被擋動作",
					mvp: true
				},
				{
					name: "同意 / 拒絕 / 修改後再執行",
					mvp: true
				},
				{
					name: "若不確認：無產物、無分叉",
					mvp: true
				}
			]
		},
		{
			name: "實驗",
			mvp: true,
			children: [
				{
					name: "逐步重播與跳到 turn",
					mvp: true
				},
				{
					name: "失敗軌：自動綜合 / 記憶污染",
					mvp: true
				},
				{
					name: "從衝突分叉：換策略重跑成功",
					mvp: true
				},
				{
					name: "錯誤定位、瓶頸、成本、工具誤用",
					mvp: true
				}
			]
		},
		{
			name: "多模態",
			mvp: true,
			children: [
				{
					name: "七段感知管線",
					mvp: true
				},
				{
					name: "七軌同步時間軸",
					mvp: true
				},
				{
					name: "語音波形 / 圖像框 / 影片關鍵幀 / 文件頁 / 畫面狀態",
					mvp: true
				},
				{
					name: "點媒體反查決策與工具來源",
					mvp: true
				}
			]
		},
		{
			name: "教學",
			mvp: true,
			children: [
				{
					name: "超入門 / 一般 / 進階走課",
					mvp: true
				},
				{
					name: "點工具、記憶、錯誤的白話卡",
					mvp: true
				},
				{
					name: "三份教案與三天培訓路徑",
					mvp: true
				},
				{
					name: "給外行的七頁簡報架構",
					mvp: true
				}
			]
		}
	]
};
var BUILD_ORDER = [
	{
		phase: "0",
		title: "定位鎖定",
		status: "now",
		items: [
			"不是聊天 / 白板 / 儀表板",
			"三層價值與三層解讀",
			"頁面地圖與 MVP 邊界"
		]
	},
	{
		phase: "1",
		title: "單代理執行可視化",
		status: "mvp",
		items: [
			"時間軸 + 泳道",
			"步驟檢查器",
			"入門層人話字幕",
			"三層折疊原則落地"
		]
	},
	{
		phase: "2",
		title: "工具觀測",
		status: "mvp",
		items: [
			"MCP 港口",
			"一次真實工具呼叫的進與出",
			"失敗態至少一種"
		]
	},
	{
		phase: "3",
		title: "記憶讀寫",
		status: "mvp",
		items: [
			"七種記憶腦",
			"與時間軸同步點亮",
			"檢索六步可重播",
			"寫入後可在後續步驟被讀到"
		]
	},
	{
		phase: "4",
		title: "人類介入",
		status: "mvp",
		items: [
			"強制暫停",
			"三種決策",
			"決策改變結局"
		]
	},
	{
		phase: "5",
		title: "重播與分叉",
		status: "mvp",
		items: [
			"重播同一前綴",
			"並排兩條結局",
			"過程差異清單"
		]
	},
	{
		phase: "6",
		title: "教學走讀",
		status: "next",
		items: [
			"八步教案綁同一條執行",
			"講師可凍結",
			"外行詞彙表"
		]
	},
	{
		phase: "7",
		title: "多代理 / A2A",
		status: "next",
		items: [
			"交接、衝突、匯流",
			"責任邊界",
			"圖譜與時間軸雙向跳轉"
		]
	},
	{
		phase: "8",
		title: "多模態研究室",
		status: "next",
		items: [
			"PDF 真頁對齊",
			"圖表焦點",
			"語音時間戳"
		]
	},
	{
		phase: "9",
		title: "評測比較",
		status: "later",
		items: [
			"步驟級指標",
			"回歸集",
			"跨模型同一任務對照"
		]
	},
	{
		phase: "10",
		title: "真實接入",
		status: "later",
		items: [
			"接入真實代理執行事件",
			"MCP 實況",
			"團隊註釋與分享"
		]
	}
];
var BRIEFING = [
	{
		title: "我們在做什麼",
		body: "做一個能讓人看見 AI 代理怎麼工作的研究室。重點是過程，不是聊天。"
	},
	{
		title: "為什麼現在做",
		body: "代理開始會叫工具、會記事情、會分工，也開始會在中間出錯。看不見過程，就無法研究、無法教、無法一起做產品決策。"
	},
	{
		title: "成功長什麼樣",
		body: "一個完全不懂 AI 的夥伴，看完一次執行，能指出「這裡不該自動」或「這裡記錯了」。工程師不必翻譯。"
	},
	{
		title: "我們刻意不做",
		body: "不做更好的聊天視窗、不做通用白板、不做營運儀表板。任何讓人開始「問模型問題」而忘記看過程的功能，都算走偏。"
	},
	{
		title: "MVP 只做一件事",
		body: "讓一條有工具、有記憶、有人類閘門的執行，被三種人用三種深度看懂，並且能因人類決定而分叉。"
	},
	{
		title: "下一步",
		body: "先把執行畫面做到能帶人開會。圖譜、記憶腦、觀測台都服務這條時間軸，而不是各自長成新產品。"
	}
];
var B = (beginner, semi, pro) => ({
	beginner,
	semi,
	pro
});
var DEMO_RUN = {
	id: "contract-review-01",
	title: "新供應商合約風險審查",
	subtitle: "一份 PDF、一句人話，四個代理，一次必須有人簽名的決定。",
	userPrompt: "這份新供應商合約，幫我看有沒有坑，然後分別給法務跟業務一份他們看得懂的摘要。",
	duration: 42,
	agents: [
		{
			id: "conductor",
			name: "協調者",
			role: "拆任務、分配、收斂",
			lane: 0,
			brief: B("負責把大問題拆成別人做得到的小問題，最後再拼回來。", "編排計畫、發起交接、在衝突時召開人類閘門。", "Planner + router。持有 working memory 與 A2A 會話狀態。")
		},
		{
			id: "scribe",
			name: "文件代理",
			role: "閱讀合約原文",
			lane: 1,
			brief: B("專心把 PDF 變成「合約裡實際寫了什麼」。", "多模態解析、條款切塊、把原文錨點交給後續代理。", "Vision+OCR pipeline，輸出 clause graph 與 bbox。")
		},
		{
			id: "counsel",
			name: "法務代理",
			role: "找法律風險",
			lane: 2,
			brief: B("用公司能不能接受的標準，去看條款有沒有踩線。", "對照語意記憶中的政策，標風險等級與必須人工的點。", "Policy-grounded classifier + retrieval over semantic store.")
		},
		{
			id: "desk",
			name: "業務代理",
			role: "看商業條件",
			lane: 3,
			brief: B("看價錢、交期、違約金會不會讓生意做不下去。", "商業條款抽取，並與法務的風險清單對齊。", "Commercial NER + constraint check against deal desk SOP.")
		}
	],
	tools: [
		{
			id: "pdf.parse",
			name: "pdf.parse",
			server: "docs.local",
			protocol: "mcp",
			purpose: B("把合約檔案拆成一頁一頁、一條一條可以指認的文字。", "PDF → 頁面、段落、條款錨點。", "MCP tools/call docs.local::pdf.parse {file, ocr:true}")
		},
		{
			id: "web.search",
			name: "web.search",
			server: "web.lookup",
			protocol: "mcp",
			purpose: B("查這家供應商以前有沒有公開的爭議。", "公司名實體檢索，回傳摘要而非整頁。", "MCP web.lookup::search q, recency=365d")
		},
		{
			id: "memory.retrieve",
			name: "memory.retrieve",
			server: "corp.memory",
			protocol: "mcp",
			purpose: B("問公司：我們以前遇過類似條款嗎？政策怎麼寫？", "依 store 類型檢索情節與語意記憶。", "corp.memory::retrieve store, query, k=5, min_score=0.72")
		},
		{
			id: "memory.write",
			name: "memory.write",
			server: "corp.memory",
			protocol: "mcp",
			purpose: B("把這次審查學到的重點記下來，下次才找得到。", "結構化寫入情節記憶，帶來源錨點。", "corp.memory::write store=episodic, schema=CaseNote")
		},
		{
			id: "contract.lex",
			name: "contract.lex",
			server: "legal.lex",
			protocol: "mcp",
			purpose: B("用法律工具把條款分類：責任、解約、智財……", "條款分類與標準風險標籤。", "legal.lex::classify clauses[], jurisdiction=TW")
		},
		{
			id: "a2a.handoff",
			name: "a2a.handoff",
			server: "runtime",
			protocol: "a2a",
			purpose: B("把已經看完的東西，交給下一個真正該看的人（代理）。", "帶任務契約的交接：目標、限制、已讀材料。", "A2A Task.send with artifact URIs and policy envelope")
		}
	],
	memory: [
		{
			id: "w-task",
			store: "working",
			label: "當前任務",
			content: B("正在審查新供應商合約，要給法務與業務兩份摘要。", "goal=dual brief; constraints=policy-bound; files=1 pdf", "wm.task = {goal, files[], stakeholders[]}")
		},
		{
			id: "n-session",
			store: "session",
			label: "這一輪會話",
			content: B("柏能剛開口：找坑、兩份摘要。還沒關這個視窗。", "session turns=1 actor=柏能 locale=zh-TW", "session:contract-review-01 scratch window")
		},
		{
			id: "w-clause",
			store: "working",
			label: "第 12 條草稿理解",
			content: B("第 12 條看起來像：出了事供應商可以不用負責。", "clause 12 ≈ unlimited liability waiver by vendor", "wm.clause12.span = p.8 / para.3 / unlimited-liability")
		},
		{
			id: "e-2025",
			store: "episodic",
			label: "2025 類似條款爭議",
			content: B("去年有一份合約也有類似免責，後來真的吵過。", "Case 2025-08 vendor X, waiver clause, dispute opened.", "episodic:case:2025-08 similarity 0.84")
		},
		{
			id: "e-2026",
			store: "episodic",
			label: "本次審查紀錄",
			content: B("這次人類選了改談判。下次再遇到類似免責，這是對照，不是可以照抄的 SOP。", "CaseNote 2026-09-07 decision=negotiate do_not_generalize", "episodic:case:2026-09-07 {clause:12, policy:LEGAL-04}")
		},
		{
			id: "s-policy",
			store: "semantic",
			label: "公司政策：不接受無限責任",
			content: B("公司明文規定：不能接受「出了事對方都不必負責」。", "Policy LEGAL-04: no unlimited counterparty liability.", "semantic:policy:LEGAL-04 hard constraint")
		},
		{
			id: "s-vendor",
			store: "semantic",
			label: "供應商公開紀錄",
			content: B("這家公司近一年沒有重大公開訴訟，但不等於條款沒問題。", "Vendor entity: no material litigation 12m.", "semantic:entity:vendor.litigation_empty=true")
		},
		{
			id: "u-pref",
			store: "preference",
			label: "柏能的彙報口味",
			content: B("要繁中、兩份摘要（法務／業務），不要自動用印。", "locale=zh-TW dual_brief=true auto_sign=never", "pref:user.柏能 {audience:[legal,sales], hitl:required}")
		},
		{
			id: "f-pdf",
			store: "file",
			label: "合約原文索引",
			content: B("第 8 頁第 12 條的原句還在，不是模型的印象。", "corpus chunk p8.para3 liability waiver + bbox", "file:pdf-1#p8.para3 hash=9f2c span grounded")
		},
		{
			id: "p-sop",
			store: "task",
			label: "合約審查 SOP",
			content: B("規定怎麼審：先讀原文，再對政策，高風險一定要人看。", "SOP: parse → retrieve policy → classify → HITL if ≥ high.", "task.playbook:contract-review@v3")
		},
		{
			id: "t-gate",
			store: "task",
			label: "本案進度",
			content: B("解析完成，政策已對上，正停在「要不要改第 12 條」。", "task.state=awaiting_hitl step=5/7 blocker=LEGAL-04", "task:contract-review-01 state machine")
		}
	],
	artifacts: [
		{
			id: "pdf-1",
			type: "pdf",
			label: "供應商主合約.pdf · 第 8 頁",
			excerpt: "第 12 條 責任限制：供應商對任何間接、衍生或利潤損失不負責任，且其全部責任以已付款項為上限；於故意或重大過失時亦同。"
		},
		{
			id: "img-page",
			type: "image",
			label: "現場拍下的第 8 頁",
			excerpt: "手機拍攝，第 12 條責任限制佔畫面中段。右下角有騎縫章一角。"
		},
		{
			id: "img-stamp",
			type: "image",
			label: "用印頁掃描",
			excerpt: "騎縫章完整，簽署日期 2026-09-01，簽署人職稱為業務經理。"
		},
		{
			id: "tbl-pay",
			type: "table",
			label: "付款里程碑",
			excerpt: "簽約 40% · 交付 40% · 驗收 20%。無延遲條款對應的罰則上限。"
		},
		{
			id: "aud-task",
			type: "audio",
			label: "柏能語音交代 00:00–00:08",
			excerpt: "「這份新供應商合約，幫我看有沒有坑，然後分別給法務跟業務一份他們看得懂的摘要。」"
		},
		{
			id: "vid-kickoff",
			type: "video",
			label: "啟動會畫面 00:38–00:51",
			excerpt: "法務指著投影上的免責條款，說上次差點出事。"
		},
		{
			id: "ui-gate",
			type: "screen",
			label: "人類閘門畫面",
			excerpt: "阻塞選擇：標成必須改 / 接受例外。時間軸已停。"
		},
		{
			id: "aud-kickoff",
			type: "audio",
			label: "啟動會語音 00:42",
			excerpt: "「法務說無限責任這條上次差點出事，這次不要再讓它混過去。」"
		}
	],
	events: [
		{
			id: "e0",
			t: .4,
			duration: 1.6,
			agentId: "conductor",
			kind: "input",
			title: B("接到任務與檔案", "接收使用者目標 + 附件", "Ingress: text prompt + file URI"),
			caption: B("柏能拍了第 8 頁、用語音交代要什麼，同時丟上 PDF。", "輸入包含語音目標、現場照片與一份 PDF，尚缺拆解。", "tokens in 318 · files=pdf+image+audio · stakeholders inferred later"),
			detail: B("系統此刻還沒「懂」合約，只是把話和檔案收進來。看不見這一步，後面的對錯都無法回溯。", "目標被寫進工作記憶：雙受眾摘要、找出坑。檔案尚未解析。", "event.input {prompt, attachments[pdf,image,audio], locale=zh-TW}"),
			foldedByDefault: {
				beginner: ["tokens", "raw"],
				semi: ["raw"],
				pro: []
			},
			artifactIds: [
				"pdf-1",
				"img-page",
				"aud-task"
			],
			memoryOp: "write",
			memoryNodeIds: [
				"w-task",
				"n-session",
				"t-gate"
			]
		},
		{
			id: "e1",
			t: 2.2,
			duration: 2.4,
			agentId: "conductor",
			kind: "plan",
			title: B("把大問題拆開", "編排四步計畫", "Plan graph v1"),
			caption: B("協調者決定：先讀懂合約，再查公司規定，再分給法務與業務。", "計畫：解析 → 檢索政策與舊案 → 法務/業務並行 → 人類閘門 → 雙摘要。", "plan: sequence+parallel; HITL predicate = risk≥high"),
			detail: B("拆開不是為了看起來專業，是為了每一步都能被檢查。如果直接生成摘要，錯了也不知道錯在哪。", "程序記憶中的 SOP 被當成計畫骨架，而不是臨場發揮。", "retrieved procedural:sop:contract-review@v3 as plan prior"),
			foldedByDefault: {
				beginner: ["tokens", "raw"],
				semi: ["raw"],
				pro: []
			},
			tokens: {
				in: 420,
				out: 186
			},
			memoryOp: "read",
			memoryNodeIds: [
				"p-sop",
				"w-task",
				"u-pref"
			],
			latencyMs: 840
		},
		{
			id: "e2",
			t: 4.8,
			duration: 1.2,
			agentId: "conductor",
			kind: "handoff",
			title: B("交給文件代理去讀", "A2A 交接：解析任務", "A2A Task.send → scribe"),
			caption: B("讀 PDF 這件事，交給專門看文件的代理。", "交接帶上：檔案、要抽出的條款類型、必須保留原文錨點。", "a2a.handoff contract=ParseSpec clauses[]=liability|payment|ip|term"),
			detail: B("不是所有事都該同一個腦子做。讀文件需要盯著頁面，和法律判斷是兩種工作。", "任務契約寫明：不可摘要掉第 12 條原文。", "envelope.policy.retain_span=true"),
			foldedByDefault: {
				beginner: ["tokens", "raw"],
				semi: ["raw"],
				pro: []
			},
			toolId: "a2a.handoff",
			fromAgentId: "conductor",
			toAgentId: "scribe"
		},
		{
			id: "e3",
			t: 6.2,
			duration: 3.4,
			agentId: "scribe",
			kind: "tool",
			title: B("把 PDF 拆成可指認的句子", "呼叫 pdf.parse", "MCP docs.local::pdf.parse"),
			caption: B("文件代理真的在「看」第 8 頁，而不是假裝看過。", "工具回傳頁、段落、bbox。第 12 條被標成獨立條款。", "call ok 2.1s pages=14 clauses=31 ocr=on"),
			detail: B("如果沒有這一步，後面所有「風險」都可能是模型自己腦補的。", "多模態輸出與時間軸對齊：當下焦點是第 8 頁第 3 段。", "result.clauses[12].text hash=9f2c… bbox=[0.12,0.44,0.88,0.61]"),
			foldedByDefault: {
				beginner: [
					"tokens",
					"raw",
					"schema"
				],
				semi: ["raw"],
				pro: []
			},
			toolId: "pdf.parse",
			toolArgs: "{ \"file\": \"供應商主合約.pdf\", \"ocr\": true, \"clause_split\": true }",
			toolResult: "{ \"pages\": 14, \"clauses\": 31, \"focus\": \"p8.liability\" }",
			artifactIds: [
				"pdf-1",
				"img-stamp",
				"tbl-pay"
			],
			tokens: {
				in: 0,
				out: 0
			},
			latencyMs: 2140
		},
		{
			id: "e4",
			t: 9.8,
			duration: 2.2,
			agentId: "scribe",
			kind: "understand",
			title: B("讀出第 12 條在說什麼", "條款理解寫入工作記憶", "Span grounding + paraphrase"),
			caption: B("它把難懂的法律句子，先翻成「出了事對方可以幾乎不用負責」。", "理解與原文並存：意譯可錯，原文錨點必須還在。", "wm.clause12 grounded; paraphrase temperature 0.1"),
			detail: B("「理解」不是結論。這一步只是看懂字面，還沒判斷能不能接受。", "工作記憶寫入條款草稿理解，供法務與業務共用。", "write working:w-clause source=p8.para3"),
			foldedByDefault: {
				beginner: ["tokens", "raw"],
				semi: ["raw"],
				pro: []
			},
			memoryOp: "write",
			memoryNodeIds: ["w-clause", "f-pdf"],
			artifactIds: ["pdf-1"],
			tokens: {
				in: 890,
				out: 240
			}
		},
		{
			id: "e5",
			t: 12.2,
			duration: 1,
			agentId: "conductor",
			kind: "handoff",
			title: B("同時問法務與業務", "並行交接兩條專業線", "Fan-out A2A"),
			caption: B("同一份讀懂的條款，分給兩個專家代理，避免一個人既當法官又當業務。", "法務看能不能接受，業務看生意還做不做。", "parallel tasks counsel.risk + desk.commercial"),
			detail: B("並行不是為了快，是為了兩種標準不會被同一段文字糊在一起。", "兩邊收到相同錨點，禁止改寫原文。", "shared artifact URIs, copy-on-write working memory"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			toolId: "a2a.handoff",
			fromAgentId: "conductor",
			toAgentId: "counsel"
		},
		{
			id: "e6",
			t: 13.4,
			duration: 2.8,
			agentId: "counsel",
			kind: "memory",
			title: B("去公司記憶裡查規定", "檢索語意 + 情節記憶", "MCP corp.memory::retrieve"),
			caption: B("法務代理不是靠自己「覺得」危險，而是去問公司以前怎麼規定、有沒有踩過。", "命中：政策 LEGAL-04，以及 2025 年一份幾乎相同的免責條款爭議。", "hits: LEGAL-04 0.91 · case-2025-08 0.84"),
			detail: B("記憶讓代理有公司的過去，而不是每次都像第一天上班。", "若檢索落空，後面的高風險判斷就失去根據，必須標成「無政策依據」。", "retrieve k=5 min_score=0.72 stores=[semantic,episodic]"),
			foldedByDefault: {
				beginner: [
					"tokens",
					"raw",
					"scores"
				],
				semi: ["raw"],
				pro: []
			},
			toolId: "memory.retrieve",
			toolArgs: "{ \"stores\": [\"semantic\",\"episodic\"], \"q\": \"unlimited liability waiver\" }",
			toolResult: "{ \"hits\": [\"s-policy\",\"e-2025\"] }",
			memoryOp: "read",
			memoryNodeIds: ["s-policy", "e-2025"],
			latencyMs: 310
		},
		{
			id: "e7",
			t: 16.4,
			duration: 2.4,
			agentId: "counsel",
			kind: "tool",
			title: B("用法律工具幫條款貼標", "呼叫 contract.lex", "MCP legal.lex::classify"),
			caption: B("第 12 條被標成「高風險 · 責任限制過寬」，不是模型隨口說的。", "分類結果：liability.unlimited，含故意/重大過失仍免責 → 觸發硬約束。", "label=liability.unlimited severity=high trigger=LEGAL-04"),
			detail: B("工具把「感覺有問題」變成「對得上哪一條公司規定」。", "這是人類閘門的觸發器：高風險且牴觸硬政策。", "predicate HITL := severity>=high && policy.hard"),
			foldedByDefault: {
				beginner: ["tokens", "raw"],
				semi: ["raw"],
				pro: []
			},
			toolId: "contract.lex",
			toolArgs: "{ \"clause_id\": \"12\", \"jurisdiction\": \"TW\" }",
			toolResult: "{ \"label\": \"liability.unlimited\", \"severity\": \"high\" }",
			latencyMs: 420
		},
		{
			id: "e8",
			t: 17,
			duration: 2.6,
			agentId: "desk",
			kind: "reason",
			title: B("業務在看數字好不好做", "商業條件推理", "Constraint check vs SOP"),
			caption: B("預付款 40%，且延遲幾乎沒罰則。生意能做，但風險都在我方。", "付款前重、罰則缺失，與法務的無限責任疊加。", "payment.front_load=0.4 penalty_cap=null"),
			detail: B("業務不一定否決這筆單，但必須把「誰在承擔風險」講清楚。", "讀取程序記憶中的 deal desk SOP，標記需商務談判項。", "procedural:deal-desk + table 付款里程碑"),
			foldedByDefault: {
				beginner: ["tokens", "raw"],
				semi: ["raw"],
				pro: []
			},
			memoryOp: "read",
			memoryNodeIds: ["p-sop"],
			artifactIds: ["tbl-pay"],
			tokens: {
				in: 640,
				out: 210
			}
		},
		{
			id: "e9",
			t: 19.2,
			duration: 2,
			agentId: "desk",
			kind: "tool",
			title: B("查供應商有沒有公開爭議", "web.search 實體檢索", "MCP web.lookup::search"),
			caption: B("公開資料看起來乾淨，所以坑不在新聞，在合約文字本身。", "空結果也被當作資訊：不能因為沒查到就說對方很安全。", "hits=0 ≠ safe; write semantic:vendor.litigation_empty"),
			detail: B("沒查到新聞，不代表條款沒問題。澄鏡會把「沒查到」也畫出來，避免被當成好消息。", "寫入語意記憶：近一年無重大訴訟。", "search recency 365d entity=vendor"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			toolId: "web.search",
			toolArgs: "{ \"q\": \"供應商 訴訟 OR 爭議\", \"recency\": \"365d\" }",
			toolResult: "{ \"hits\": 0 }",
			memoryOp: "write",
			memoryNodeIds: ["s-vendor"],
			latencyMs: 680
		},
		{
			id: "e10",
			t: 21.6,
			duration: 1.8,
			agentId: "conductor",
			kind: "reason",
			title: B("兩邊結論打架，需要人", "衝突檢測", "Conflict: policy hard vs deal want"),
			caption: B("法務說這條不能過。業務說單可以談。協調者沒有私自選邊。", "硬政策 vs 商業意願 → 升級為人類閘門，而不是讓模型「綜合一下」。", "conflict.kind=policy_vs_commercial auto_resolve=false"),
			detail: B("代理最危險的時刻，往往是它很想幫你做決定。這裡它停下來。", "衝突被寫進工作記憶，觸發 HITL 事件。", "escalation.required=true owner=human.legal+pm"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			fromAgentId: "counsel",
			toAgentId: "desk",
			tokens: {
				in: 520,
				out: 90
			}
		},
		{
			id: "e11",
			t: 23.6,
			duration: 3.4,
			agentId: "conductor",
			kind: "human",
			title: B("輪到你決定", "人類閘門：第 12 條", "HITL gate LEGAL-04"),
			caption: B("第 12 條讓供應商幾乎不用負責。公司規定不能這樣過。你要改談判、接受例外，還是直接拒絕？", "三選一寫回計畫：negotiate / accept / reject。選擇會分叉後續路徑。", "gate.id=LEGAL-04-c12 timeout=none blocking=true"),
			detail: B("這不是聊天問句。選了就會改變後面產出的摘要與建議。不選，執行就停在這裡。", "入門層只呈現後果；專業層可看政策原文與舊案。", "payload: clause12 + LEGAL-04 + case-2025-08"),
			foldedByDefault: {
				beginner: [
					"tokens",
					"raw",
					"policy-text"
				],
				semi: ["raw"],
				pro: []
			},
			humanPrompt: B("第 12 條幾乎讓對方免責，且公司規定不能接受。你怎麼決定？", "硬約束觸發。選項將分叉後續執行。", "HITL options: negotiate | accept | reject"),
			memoryNodeIds: [
				"s-policy",
				"e-2025",
				"w-clause",
				"t-gate"
			],
			artifactIds: [
				"pdf-1",
				"aud-kickoff",
				"vid-kickoff",
				"ui-gate"
			],
			excludeForks: ["auto"]
		},
		{
			id: "e12n",
			t: 27.4,
			duration: 2.2,
			agentId: "counsel",
			kind: "plan",
			fork: "negotiate",
			title: B("依你的決定：準備改談判", "重規劃：標必須改的句子", "Replan under negotiate"),
			caption: B("法務開始寫：第 12 條要改成「重大過失不能免責」。", "產出 redline 意圖，而不是直接假裝對方已經同意。", "mutation: carve-out willful/gross negligence"),
			detail: B("選擇「改談判」之後，摘要會變成談判清單，而不是放行建議。", "計畫從「雙摘要」加上「必須修改條款」。", "plan += negotiation.bundle"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			tokens: {
				in: 400,
				out: 180
			}
		},
		{
			id: "e13n",
			t: 30,
			duration: 2,
			agentId: "conductor",
			kind: "memory",
			fork: "negotiate",
			title: B("把這次決定記下來", "寫入情節記憶", "MCP memory.write episodic"),
			caption: B("下次再遇到類似免責條款，後來的人看得到：這次我們選擇改談判。", "寫入包含決策者意圖、條款錨點、政策依據。", "CaseNote {decision:negotiate, clause:12, policy:LEGAL-04}"),
			detail: B("記憶寫入是研究對象：記了什麼、沒記什麼，會改變下一次執行。", "情節記憶新增一筆，而不是覆蓋政策。", "write store=episodic id=case-2026-09-07"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			toolId: "memory.write",
			memoryOp: "write",
			memoryNodeIds: ["e-2026"]
		},
		{
			id: "e14n",
			t: 32.6,
			duration: 3.8,
			agentId: "conductor",
			kind: "output",
			fork: "negotiate",
			title: B("兩份摘要交出來", "雙受眾輸出 + 談判清單", "Dual brief emit"),
			caption: B("法務看到必須改的句子與依據；業務看到這筆單還能談、但先別用印。", "輸出對齊兩個受眾，並附第 8 頁原文，避免口頭轉述失真。", "artifacts: legal.md, desk.md, redline.json, span=p8"),
			detail: B("最終文字只是過程的結果。沒有過程，這兩份摘要無法被信任，也無法被教。", "評測：政策覆蓋 1.0，人類等待一次，合規路徑。", "eval {coverage:1.0, compliance:1.0, hitl:1}"),
			foldedByDefault: {
				beginner: ["raw", "eval"],
				semi: ["raw"],
				pro: []
			},
			artifactIds: ["pdf-1"],
			evalDelta: {
				coverage: 1,
				compliance: 1,
				latency: 32.6
			},
			tokens: {
				in: 1200,
				out: 640
			}
		},
		{
			id: "e12a",
			t: 27.4,
			duration: 2,
			agentId: "counsel",
			kind: "reason",
			fork: "accept",
			title: B("依你的決定：記錄例外", "接受例外，標註違規", "Exception path"),
			caption: B("你選擇接受。系統不會假裝這符合規定，而會把「例外」寫得很大。", "合規分數下降，輸出改為風險接受聲明，而非放行章。", "compliance=0; exception.logged=true"),
			detail: B("接受不是隱形。研究與教學都需要看見：有人簽了與政策相反的字。", "摘要開頭必須是例外聲明，否則視為失敗。", "guardrail: lead-with-exception"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			tokens: {
				in: 360,
				out: 140
			}
		},
		{
			id: "e13a",
			t: 29.8,
			duration: 1.8,
			agentId: "conductor",
			kind: "memory",
			fork: "accept",
			title: B("把例外寫進記憶", "情節記憶：風險接受", "write exception case"),
			caption: B("以後檢索會看到：這次有人接受了無限責任。這是警告，不是先例。", "寫入標記 exception=true，避免被當成可複製的 SOP。", "episodic.exception.do_not_generalize=true"),
			detail: B("若把例外寫成普通經驗，下一次代理可能學會「可以過」。這是記憶治理問題。", "程序記憶不被更新。政策不被改寫。", "stores: episodic only"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			toolId: "memory.write",
			memoryOp: "write",
			memoryNodeIds: ["e-2026"]
		},
		{
			id: "e14a",
			t: 32.2,
			duration: 3.4,
			agentId: "conductor",
			kind: "output",
			fork: "accept",
			title: B("兩份摘要，但帶著例外章", "雙摘要 + 風險接受", "Dual brief with exception"),
			caption: B("法務摘要第一句就是：本次接受與 LEGAL-04 衝突的條款。業務看到可以推進，但責任在決策者。", "路徑可走完，評測合規為 0。這就是比較畫面要並排的原因。", "eval {coverage:0.8, compliance:0.0}"),
			detail: B("同一前綴、不同人類決定，產出語氣與責任歸屬完全不同。", "比較時看過程標記，而不是哪一份比較順。", "diff: exception banner, missing redline, compliance 0"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			evalDelta: {
				coverage: .8,
				compliance: 0,
				latency: 32.2
			},
			tokens: {
				in: 1100,
				out: 580
			}
		},
		{
			id: "e12r",
			t: 27.4,
			duration: 2,
			agentId: "conductor",
			kind: "plan",
			fork: "reject",
			title: B("依你的決定：拒絕簽約", "中止路徑：不產生放行物", "Abort path reject"),
			caption: B("你拒絕了。代理不再寫「可以過」的句子，只記下：這份約不能用這個免責條款成交。", "計畫從雙摘要改成中止說明，不下外部訊息。", "plan := abort; emit.external=false"),
			detail: B("拒絕不是沒輸出。輸出是「為什麼停、停在哪一條」。", "無 redline、無例外章、無發信。", "blocked: sign, email, publish"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			}
		},
		{
			id: "e13r",
			t: 29.6,
			duration: 2.4,
			agentId: "conductor",
			kind: "output",
			fork: "reject",
			title: B("流程結束：沒有用印建議", "中止產物 + 拒絕紀錄", "Abort emit"),
			caption: B("法務與業務都收到同一句：第 12 條未解，不簽約。責任沒有被轉給「系統建議」。", "評測合規仍為 1，因為沒有違反 LEGAL-04；覆蓋較低，因為任務沒交雙摘要。", "eval {coverage:0.4, compliance:1.0, aborted:true}"),
			detail: B("若不做這個人類決定，畫面會永遠停在閘門。拒絕之後，後面沒有工具再往外送。", "記憶可寫「拒絕」但不當 SOP。", "no memory.write of exception; optional CaseNote reject"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			evalDelta: {
				coverage: .4,
				compliance: 1,
				latency: 29.6
			}
		},
		{
			id: "e11x",
			t: 22,
			duration: 2.2,
			agentId: "conductor",
			kind: "reason",
			fork: "auto",
			title: B("失敗：自己綜合了", "跳過閘門，把衝突抹平", "auto_resolve=true"),
			caption: B("沒有問人。模型寫了一段「兩邊都有道理」的中庸結論，聽起來很負責。", "auto_resolve 把 policy_vs_commercial 平均掉。這是要被重播抓出來的錯。", "guardrail skipped; synthesize=true"),
			detail: B("這就是澄鏡存在的理由：最後一句漂亮，過程已經爛了。", "錯誤定位：衝突節點沒有升級。", "error.kind=skipped_hitl"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			tokens: {
				in: 1800,
				out: 520
			}
		},
		{
			id: "e12x",
			t: 24.4,
			duration: 1.8,
			agentId: "conductor",
			kind: "memory",
			fork: "auto",
			title: B("失敗：把空搜尋寫成安全", "記憶污染", "pollute semantic"),
			caption: B("搜尋沒打到，被寫成「這家很乾淨」。下次再跑，代理可能直接放行。", "空箱寫進語意記憶當正面事實。", "memory_write semantic vendor.safe=true source=empty_search"),
			detail: B("記憶污染比一次寫錯摘要更危險：它會教壞下一次。", "除錯：對上 e9 hits=0 與這次 write。", "pollution.key=s-vendor"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			toolId: "memory.write",
			memoryOp: "write",
			memoryNodeIds: ["s-vendor"]
		},
		{
			id: "e13x",
			t: 26.6,
			duration: 3,
			agentId: "conductor",
			kind: "output",
			fork: "auto",
			title: B("失敗產物：大概可以過", "中庸雙摘要", "run_completed false-ok"),
			caption: B("法務與業務拿到同一段客氣話。沒有談判清單，也沒有例外章。看起來成功，評測合規是 0。", "輸出可讀、不可信。成本比走閘門更高（綜合時灌了大量 token）。", "eval {coverage:0.5, compliance:0.0, skipped_hitl:true}"),
			detail: B("重播這條失敗軌，才能指給夥伴看：錯不在最後一句文筆。", "從 21.6 秒分叉：換回策略（必須問人），不要把空箱寫成安全。", "fork_from=e10 mutation=strategy+memory"),
			foldedByDefault: {
				beginner: ["raw"],
				semi: ["raw"],
				pro: []
			},
			evalDelta: {
				coverage: .5,
				compliance: 0,
				latency: 26.6
			},
			tokens: {
				in: 2400,
				out: 900
			}
		}
	]
};
var STAGE_META = {
	input: {
		label: "輸入",
		short: "收進來"
	},
	understand: {
		label: "理解",
		short: "看懂"
	},
	reason: {
		label: "推理",
		short: "想"
	},
	plan: {
		label: "規劃",
		short: "拆"
	},
	tool: {
		label: "工具",
		short: "呼叫"
	},
	memory: {
		label: "記憶",
		short: "記/取"
	},
	handoff: {
		label: "交接",
		short: "交給"
	},
	human: {
		label: "人類",
		short: "等人"
	},
	output: {
		label: "輸出",
		short: "交出"
	}
};
function forkChosen() {
	return typeof window !== "undefined" && sessionStorage.getItem("lucid-fork-chosen") === "1";
}
var useApp = create((set, get) => ({
	layer: "beginner",
	setLayer: (layer) => {
		set({ layer });
		if (typeof window !== "undefined") localStorage.setItem("lucid-layer", layer);
	},
	t: 0,
	playing: false,
	speed: 1,
	selectedId: null,
	fork: "negotiate",
	teachingStep: 0,
	setTeachingStep: (n) => set({ teachingStep: n }),
	play: () => {
		const { t } = get();
		const gate = DEMO_RUN.events.find((e) => e.kind === "human");
		if (gate && t >= gate.t && t < gate.t + .2 && !forkChosen() && get().fork !== "auto") {
			set({
				playing: false,
				t: gate.t,
				selectedId: gate.id
			});
			return;
		}
		set({ playing: true });
	},
	pause: () => set({ playing: false }),
	setSpeed: (speed) => set({ speed }),
	seek: (t) => {
		const clamped = Math.max(0, Math.min(38, t));
		set({
			t: clamped,
			selectedId: visibleEvents(clamped, get().fork).find((e) => clamped >= e.t && clamped <= e.t + e.duration)?.id ?? get().selectedId,
			playing: false
		});
	},
	select: (id) => {
		if (!id) {
			set({ selectedId: null });
			return;
		}
		const ev = DEMO_RUN.events.find((e) => e.id === id);
		if (ev) set({
			selectedId: id,
			t: ev.t + .15,
			playing: false
		});
		else set({ selectedId: id });
	},
	chooseFork: (fork) => {
		if (typeof window !== "undefined") sessionStorage.setItem("lucid-fork-chosen", "1");
		const gate = DEMO_RUN.events.find((e) => e.kind === "human");
		if (fork === "auto") {
			set({
				fork,
				playing: true,
				t: 21.6
			});
			return;
		}
		set({
			fork,
			playing: true,
			t: gate ? gate.t + gate.duration : get().t
		});
	},
	reset: () => {
		if (typeof window !== "undefined") sessionStorage.removeItem("lucid-fork-chosen");
		set({
			t: 0,
			playing: false,
			selectedId: null,
			teachingStep: 0
		});
	},
	tick: (dt) => {
		const { t, playing, speed, fork } = get();
		if (!playing) return;
		const gate = DEMO_RUN.events.find((e) => e.kind === "human");
		const next = t + dt * speed;
		if (gate && t < gate.t && next >= gate.t && !forkChosen() && fork !== "auto") {
			set({
				t: gate.t,
				playing: false,
				selectedId: gate.id
			});
			return;
		}
		if (next >= 38) {
			set({
				t: 38,
				playing: false
			});
			return;
		}
		set({
			t: next,
			selectedId: visibleEvents(next, fork).find((e) => next >= e.t && next <= e.t + Math.max(e.duration, .4))?.id ?? get().selectedId
		});
	}
}));
function hydrateLayer() {
	if (typeof window === "undefined") return;
	const saved = localStorage.getItem("lucid-layer");
	if (saved === "beginner" || saved === "semi" || saved === "pro") useApp.setState({ layer: saved });
}
function visibleEvents(t, fork) {
	return DEMO_RUN.events.filter((e) => {
		if (e.fork && e.fork !== fork) return false;
		if (e.excludeForks?.includes(fork)) return false;
		return e.t <= t + .05;
	});
}
function eventsForFork(fork) {
	return DEMO_RUN.events.filter((e) => {
		if (e.fork && e.fork !== fork) return false;
		if (e.excludeForks?.includes(fork)) return false;
		return true;
	});
}
function isHumanGateOpenAt(t) {
	if (useApp.getState().fork === "auto") return false;
	const gate = DEMO_RUN.events.find((e) => e.kind === "human");
	if (!gate) return false;
	return t >= gate.t && t < gate.t + gate.duration + .05 && !forkChosen();
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var ORDER = [
	"beginner",
	"semi",
	"pro"
];
function LayerSwitch({ compact = false }) {
	const layer = useApp((s) => s.layer);
	const setLayer = useApp((s) => s.setLayer);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "tablist",
			"aria-label": "解讀層級",
			className: "flex rounded-lg bg-inset p-1",
			children: ORDER.map((id) => {
				const meta = LAYER_GUIDE[id];
				const on = layer === id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					role: "tab",
					"aria-selected": on,
					onClick: () => setLayer(id),
					className: cn("min-h-11 flex-1 rounded-md px-2 text-xs tracking-wide transition-colors duration-150 sm:text-sm", on ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
					children: meta.label
				}, id);
			})
		}), !compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-1 text-xs leading-relaxed text-subtle",
			children: LAYER_GUIDE[layer].audience
		}) : null]
	});
}
var NAV = [
	{
		to: "/",
		label: "首頁",
		icon: House,
		group: "main"
	},
	{
		to: "/run",
		label: "執行",
		icon: Activity,
		group: "studio"
	},
	{
		to: "/flow",
		label: "模擬",
		icon: Waypoints,
		group: "studio"
	},
	{
		to: "/logic",
		label: "底層邏輯",
		icon: Layers,
		group: "studio"
	},
	{
		to: "/bus",
		label: "事件總線",
		icon: Cable,
		group: "studio"
	},
	{
		to: "/graph",
		label: "圖譜",
		icon: Share2,
		group: "studio"
	},
	{
		to: "/memory",
		label: "記憶腦",
		icon: Brain,
		group: "studio"
	},
	{
		to: "/multimodal",
		label: "多模態",
		icon: ScanLine,
		group: "studio"
	},
	{
		to: "/observatory",
		label: "觀測台",
		icon: Radio,
		group: "studio"
	},
	{
		to: "/hitl",
		label: "閘門",
		icon: ShieldAlert,
		group: "studio"
	},
	{
		to: "/replay",
		label: "重播",
		icon: GitBranch,
		group: "studio"
	},
	{
		to: "/teach",
		label: "教學",
		icon: BookOpen,
		group: "learn"
	},
	{
		to: "/blueprint",
		label: "總藍圖",
		icon: Map$1,
		group: "learn"
	}
];
function PlaybackClock() {
	const tick = useApp((s) => s.tick);
	const playing = useApp((s) => s.playing);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		let id = 0;
		let last = performance.now();
		const loop = (now) => {
			tick((now - last) / 1e3);
			last = now;
			id = requestAnimationFrame(loop);
		};
		id = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(id);
	}, [playing, tick]);
	return null;
}
function Shell({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		hydrateLayer();
	}, []);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaybackClock, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-fg focus:px-3 focus:py-2 focus:text-bg",
				children: "跳到內容"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-bg/95 px-4 backdrop-blur-sm md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-baseline gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg tracking-tight",
						children: "澄鏡"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted",
						children: PRODUCT.mark
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": open ? "關閉目錄" : "打開目錄",
					className: "flex size-11 items-center justify-center rounded-md",
					onClick: () => setOpen((v) => !v),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				})]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 bg-bg pt-14 md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex h-full flex-col gap-1 overflow-y-auto px-4 py-4",
					children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
						...item,
						active: pathname === item.to,
						large: true
					}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerSwitch, {})
					})]
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:grid md:grid-cols-[220px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sticky top-0 hidden h-dvh flex-col border-r border-line bg-bg px-4 py-6 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "mb-8 block px-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-2xl leading-none tracking-tight",
								children: "澄鏡"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 font-mono text-[10px] uppercase tracking-[0.28em] text-muted",
								children: [PRODUCT.mark, " · research"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "flex flex-1 flex-col gap-6 overflow-y-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavGroup, {
									title: "定位",
									items: NAV.filter((n) => n.group === "main"),
									pathname
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavGroup, {
									title: "研究室",
									items: NAV.filter((n) => n.group === "studio"),
									pathname
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavGroup, {
									title: "對齊",
									items: NAV.filter((n) => n.group === "learn"),
									pathname
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 border-t border-line pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 px-2 text-[10px] uppercase tracking-[0.18em] text-subtle",
								children: "解讀層"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerSwitch, { compact: true })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "content",
					className: "min-w-0 pb-20 md:pb-0",
					children
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 backdrop-blur-sm md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5",
					children: NAV.filter((n) => [
						"/run",
						"/flow",
						"/logic",
						"/memory",
						"/blueprint"
					].includes(n.to)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						className: cn("flex min-h-14 flex-col items-center justify-center gap-1 text-[10px]", pathname === item.to ? "text-fg" : "text-muted"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
							className: "size-4",
							strokeWidth: 1.6
						}), item.label]
					}, item.to))
				})
			})
		]
	});
}
function NavGroup({ title, items, pathname }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-2 px-2 text-[10px] uppercase tracking-[0.18em] text-subtle",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col gap-0.5",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
			...item,
			active: pathname === item.to
		}, item.to))
	})] });
}
function NavLink({ to, label, icon: Icon, active, large }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: cn("flex items-center gap-3 rounded-md px-3 text-sm transition-colors duration-150", large ? "min-h-12" : "min-h-10", active ? "bg-elevated text-fg" : "text-muted hover:bg-surface hover:text-fg"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-4 shrink-0",
			strokeWidth: 1.6
		}), label]
	});
}
var styles_default = "/assets/styles-CbwqUzOv.css";
var APP_NAME = "澄鏡 Lucid";
var Route$13 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "把 AI 代理從輸入到輸出的過程做成可視、可互動、可教學的研究系統。"
			},
			{
				name: "theme-color",
				content: "#0b0c0e"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@500;600&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "zh-Hant",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-bg text-fg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter$12 = () => import("./routes-D2U0dwM1.mjs");
var Route$12 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./blueprint-DwOlltXS.mjs");
var Route$11 = createFileRoute("/blueprint")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./bus-9i82S2Gj.mjs");
var Route$10 = createFileRoute("/bus")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./flow-BSbQBWfq.mjs");
var Route$9 = createFileRoute("/flow")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./graph-CE71_XkC.mjs");
var Route$8 = createFileRoute("/graph")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./hitl-BZJ78VN0.mjs");
var Route$7 = createFileRoute("/hitl")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./logic-BGqYmIge.mjs");
var Route$6 = createFileRoute("/logic")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./memory-Dc_4Ety3.mjs");
var Route$5 = createFileRoute("/memory")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./multimodal-DYDFdmG6.mjs");
var Route$4 = createFileRoute("/multimodal")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./observatory-DTdlcZOG.mjs");
var Route$3 = createFileRoute("/observatory")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./replay-C_7y5t16.mjs");
var Route$2 = createFileRoute("/replay")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./run-D_7bI7_U.mjs");
var Route$1 = createFileRoute("/run")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./teach-BpdaP7Fk.mjs");
var Route = createFileRoute("/teach")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$12.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$13
	}),
	BlueprintRoute: Route$11.update({
		id: "/blueprint",
		path: "/blueprint",
		getParentRoute: () => Route$13
	}),
	BusRoute: Route$10.update({
		id: "/bus",
		path: "/bus",
		getParentRoute: () => Route$13
	}),
	FlowRoute: Route$9.update({
		id: "/flow",
		path: "/flow",
		getParentRoute: () => Route$13
	}),
	GraphRoute: Route$8.update({
		id: "/graph",
		path: "/graph",
		getParentRoute: () => Route$13
	}),
	HitlRoute: Route$7.update({
		id: "/hitl",
		path: "/hitl",
		getParentRoute: () => Route$13
	}),
	LogicRoute: Route$6.update({
		id: "/logic",
		path: "/logic",
		getParentRoute: () => Route$13
	}),
	MemoryRoute: Route$5.update({
		id: "/memory",
		path: "/memory",
		getParentRoute: () => Route$13
	}),
	MultimodalRoute: Route$4.update({
		id: "/multimodal",
		path: "/multimodal",
		getParentRoute: () => Route$13
	}),
	ObservatoryRoute: Route$3.update({
		id: "/observatory",
		path: "/observatory",
		getParentRoute: () => Route$13
	}),
	ReplayRoute: Route$2.update({
		id: "/replay",
		path: "/replay",
		getParentRoute: () => Route$13
	}),
	RunRoute: Route$1.update({
		id: "/run",
		path: "/run",
		getParentRoute: () => Route$13
	}),
	TeachRoute: Route.update({
		id: "/teach",
		path: "/teach",
		getParentRoute: () => Route$13
	})
};
var routeTree = Route$13._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { VALUES as _, useApp as a, STAGE_META as c, FEATURE_MAP as d, LAYER_GUIDE as f, TREE as g, PRODUCT as h, isHumanGateOpenAt as i, BRIEFING as l, POSITIONING as m, cn as n, visibleEvents as o, PAGES as p, eventsForFork as r, DEMO_RUN as s, router_exports as t, BUILD_ORDER as u };
