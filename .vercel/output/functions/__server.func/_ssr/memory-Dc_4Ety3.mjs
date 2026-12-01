import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Play, f as Pause, i as SkipForward, l as RotateCcw } from "../_libs/lucide-react.mjs";
import { a as useApp, n as cn } from "./router-DOJwx5EX.mjs";
import { t as Button } from "./button-QqHfNWOl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/memory-Dc_4Ety3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var B = (beginner, semi, pro) => ({
	beginner,
	semi,
	pro
});
var KINDS = [
	{
		id: "session",
		label: "會話記憶",
		desk: "桌上還沒收的便條",
		purpose: "這一輪還講過什麼、誰在場、用什麼語言。",
		ttl: "會話結束就淡。關掉視窗，它通常不在。",
		risk: "把閒聊當指令；上下文被截斷，它就「忘了」。",
		limit: "有長度上限，不是無限日記。",
		beginner: "它只記得「這一場還沒散」。不是永久記得你這個人。"
	},
	{
		id: "working",
		label: "工作記憶",
		desk: "手裡那一頁",
		purpose: "這一刻還拿在手上的中間產物：任務、條款草稿。",
		ttl: "這次任務結束就該清掉。",
		risk: "把草稿理解當成原文；手滑寫進長期櫃子。",
		limit: "容量小，只放正在用的。",
		beginner: "像手裡捏著的便利貼。走遠了，不該還當聖經。"
	},
	{
		id: "episodic",
		label: "情節記憶",
		desk: "舊案卷宗",
		purpose: "以前發生過的案子，給這次當對照。",
		ttl: "長期，但必須帶日期。",
		risk: "把一次例外當成下次可以照做的先例。",
		limit: "相似不等於相同。舊案是對照，不是判決。",
		beginner: "「去年也有一份很像的約，後來吵過。」這是故事，不是規定。"
	},
	{
		id: "semantic",
		label: "語意記憶",
		desk: "牆上的規定",
		purpose: "公司認定為真的政策與事實，可供引用。",
		ttl: "直到政策被正式改寫。",
		risk: "過期政策仍被當成真；空搜尋被寫成「很安全」。",
		limit: "不是意見，是可引用的命題。寫入要有來源。",
		beginner: "「公司規定不能這樣過。」這才是牆上的字，不是感覺。"
	},
	{
		id: "preference",
		label: "偏好記憶",
		desk: "抽屜裡的個人筆記",
		purpose: "這個人喜歡怎麼被彙報：語言、受眾、要不要自動用印。",
		ttl: "直到本人改口。",
		risk: "把一個人的口味寫成全公司政策；偏好壓過硬約束。",
		limit: "不能覆蓋 LEGAL-04 這種硬規定。",
		beginner: "「柏能要兩份人話摘要」是口味，不是法律。"
	},
	{
		id: "file",
		label: "檔案知識",
		desk: "書架上的原件",
		purpose: "原文可指認的知識：哪一頁、哪一段、哪個框。",
		ttl: "跟檔案版本走。檔案換了，索引要換。",
		risk: "只留摘要、丟了錨點；舊版本還躺在索引裡。",
		limit: "必須能回到頁、段、bbox。印象不算。",
		beginner: "它讀的是那句原文，不是「我記得合約好像寫…」。"
	},
	{
		id: "task",
		label: "任務狀態",
		desk: "案件進度表",
		purpose: "這件任務走到哪、卡在哪、下一步是誰、SOP 怎麼走。",
		ttl: "任務關閉即封存。",
		risk: "謊報完成；一次例外把 SOP 改掉。",
		limit: "狀態機，不是日記。SOP 不被單次決定改寫。",
		beginner: "「現在停在等人簽字」是進度，不是記憶故事。"
	}
];
var MEMORIES = [
	{
		id: "n-session",
		kind: "session",
		label: "這一輪會話",
		content: B("柏能剛開口：找坑、兩份摘要。視窗還沒關。", "session turns=1 actor=柏能 locale=zh-TW", "session:contract-review-01 scratch"),
		purpose: "把「這一場還沒散」記住，避免下一句當全新的人。",
		source: "e0 輸入寫入",
		chain: [
			"柏能語音 + PDF 進線",
			"寫入會話便條",
			"規劃時再讀一次目標"
		],
		x: 248,
		y: 214,
		onMap: true,
		preexist: false,
		bornAt: .4
	},
	{
		id: "w-task",
		kind: "working",
		label: "當前任務",
		content: B("正在審查新供應商合約，要給法務與業務兩份摘要。", "goal=dual brief; constraints=policy-bound", "wm.task={goal, files[], stakeholders[]}"),
		purpose: "手裡捏著的目標。所有後續步驟都指回它。",
		source: "e0 從輸入抽出目標",
		chain: [
			"使用者一句話",
			"寫進工作記憶",
			"計畫、交接、輸出都對這張便條"
		],
		x: 348,
		y: 198,
		onMap: true,
		preexist: false,
		bornAt: .4
	},
	{
		id: "w-clause",
		kind: "working",
		label: "第 12 條草稿理解",
		content: B("第 12 條看起來像：出了事供應商可以不用負責。", "clause 12 ≈ unlimited liability waiver", "wm.clause12.span=p.8/para.3"),
		purpose: "把難懂的句子先翻成人話，但原文錨點必須還在。",
		source: "e4 從檔案知識抽出",
		chain: [
			"PDF 第 8 頁第 3 段",
			"意譯寫入工作記憶",
			"法務／業務共用同一錨點",
			"閘門出示這句人話 + 原文"
		],
		x: 448,
		y: 214,
		onMap: true,
		preexist: false,
		bornAt: 9.8
	},
	{
		id: "e-2025",
		kind: "episodic",
		label: "2025 類似條款爭議",
		content: B("去年有一份合約也有類似免責，後來真的吵過。", "Case 2025-08 vendor X waiver, dispute opened.", "episodic:case:2025-08 score 0.84"),
		purpose: "舊案作證：這種條款不是第一次，後果已知。",
		source: "2025-08 結案寫入",
		chain: [
			"2025-08 爭議入卷",
			"情節櫃索引",
			"13.4s 檢索命中 0.84",
			"閘門引用：上次差點出事"
		],
		x: 92,
		y: 208,
		onMap: true,
		preexist: true
	},
	{
		id: "e-2026",
		kind: "episodic",
		label: "本次審查紀錄",
		content: B("這次人類選了改談判。下次只當對照，不是可以照抄的 SOP。", "CaseNote 2026-09-07 decision=negotiate do_not_generalize", "episodic:case:2026-09-07"),
		purpose: "把這次決定留給下次的人，並禁止推廣成慣例。",
		source: "e13 人類決定後寫入",
		chain: [
			"閘門選擇",
			"寫入情節櫃",
			"標記禁止推廣",
			"尚未被下一次任務讀取"
		],
		x: 92,
		y: 312,
		onMap: true,
		preexist: false,
		bornAt: 30,
		bornForks: ["negotiate", "accept"]
	},
	{
		id: "s-policy",
		kind: "semantic",
		label: "LEGAL-04 不接受無限責任",
		content: B("公司明文規定：不能接受「出了事對方都不必負責」。", "Policy LEGAL-04: no unlimited counterparty liability.", "semantic:policy:LEGAL-04 hard"),
		purpose: "硬約束。檢索到它，就不能靠文筆和稀泥。",
		source: "2024-03 法務發布",
		chain: [
			"政策原文 LEGAL-04",
			"語意庫鍵 semantic:policy:LEGAL-04",
			"13.4s 命中 0.91",
			"16.4s 法律工具引用",
			"23.6s 出現在閘門依據"
		],
		x: 292,
		y: 78,
		onMap: true,
		preexist: true
	},
	{
		id: "s-vendor",
		kind: "semantic",
		label: "供應商公開紀錄",
		content: B("近一年沒查到重大公開訴訟。這是空箱，不是安全證明。", "Vendor entity: litigation_empty=true source=empty_search", "semantic:entity:vendor.litigation_empty"),
		purpose: "記錄「沒查到」，避免把空白當成好消息。",
		source: "e9 web.search hits=0",
		chain: [
			"公開搜尋",
			"hits=0",
			"寫入「無重大訴訟」",
			"正確用法：不當綠燈",
			"失敗軌：被寫成「這家很乾淨」"
		],
		x: 428,
		y: 78,
		onMap: true,
		preexist: false,
		bornAt: 19.2
	},
	{
		id: "u-pref",
		kind: "preference",
		label: "柏能的彙報口味",
		content: B("要繁中、兩份摘要（法務／業務），不要自動用印。", "locale=zh-TW dual_brief=true auto_sign=never", "pref:user.柏能"),
		purpose: "決定怎麼交卷，不能決定能不能過。",
		source: "使用者設定 / 過往彙報",
		chain: [
			"過往雙受眾摘要",
			"偏好抽屜",
			"e1 規劃時讀取",
			"輸出改成兩份人話，而不是一份術語牆"
		],
		x: 360,
		y: 404,
		onMap: true,
		preexist: true
	},
	{
		id: "f-pdf",
		kind: "file",
		label: "合約原文索引",
		content: B("第 8 頁第 12 條的原句還在，不是模型的印象。", "corpus chunk p8.para3 + bbox", "file:pdf-1#p8.para3 hash=9f2c"),
		purpose: "讓後面每一句風險都能指回紙上的字。",
		source: "pdf.parse 第 8 頁",
		chain: [
			"PDF 進線",
			"切頁切段",
			"第 12 條錨點入庫",
			"工作記憶的意譯掛在這段原文上"
		],
		x: 628,
		y: 222,
		onMap: true,
		preexist: false,
		bornAt: 9.8
	},
	{
		id: "p-sop",
		kind: "task",
		label: "合約審查 SOP",
		content: B("先讀原文，再對政策，高風險一定要人看。", "SOP parse → retrieve → classify → HITL if ≥ high", "task.playbook:contract-review@v3"),
		purpose: "這件任務該怎麼走。是進度表的骨架，不是這次的結論。",
		source: "審查手冊 v3",
		chain: [
			"手冊 v3",
			"任務狀態機模板",
			"e1 讀取當計畫骨架",
			"不被本次例外改寫"
		],
		x: 268,
		y: 278,
		onMap: true,
		preexist: true
	},
	{
		id: "t-gate",
		kind: "task",
		label: "本案進度",
		content: B("解析完成，政策已對上，正停在「要不要改第 12 條」。", "state=awaiting_hitl step=5/7 blocker=LEGAL-04", "task:contract-review-01"),
		purpose: "讓所有人看見卡在哪。不是日記，是狀態。",
		source: "執行過程更新",
		chain: [
			"e0 開案",
			"解析完成 → 檢索完成",
			"衝突寫入 blocker",
			"閘門打開",
			"決定後封存"
		],
		x: 368,
		y: 278,
		onMap: true,
		preexist: false,
		bornAt: .4
	},
	{
		id: "x-pay",
		kind: "episodic",
		label: "2024 付款爭議（候選未選）",
		content: B("前年另一份約因為付款時程吵過。主題不對。", "Case 2024-11 payment milestone dispute", "episodic:case:2024-11 score 0.31"),
		purpose: "示範：檢索會撈到不相關的舊案，排序要丟掉。",
		source: "2024-11 結案",
		chain: [
			"舊案入卷",
			"13.4s 被撈進候選",
			"分數 0.31，未注入"
		],
		x: 0,
		y: 0,
		onMap: false,
		preexist: true,
		score: .31
	}
];
var ZONES = [
	{
		id: "wall",
		label: "規定牆",
		beginner: "公司認定為真的字",
		x: 200,
		y: 28,
		w: 320,
		h: 96
	},
	{
		id: "cabinet",
		label: "舊案櫃",
		beginner: "以前發生過的事",
		x: 20,
		y: 140,
		w: 144,
		h: 220
	},
	{
		id: "desk",
		label: "工作桌",
		beginner: "這一刻還拿在手上",
		x: 188,
		y: 152,
		w: 344,
		h: 172
	},
	{
		id: "shelf",
		label: "原件架",
		beginner: "檔案本身，不是印象",
		x: 556,
		y: 152,
		w: 144,
		h: 140
	},
	{
		id: "drawer",
		label: "偏好抽屜",
		beginner: "這個人要怎麼被彙報",
		x: 220,
		y: 352,
		w: 280,
		h: 100
	}
];
var LINKS = [
	{
		from: "u-pref",
		to: "w-task",
		label: "雙摘要口味"
	},
	{
		from: "p-sop",
		to: "w-task",
		label: "審查骨架"
	},
	{
		from: "n-session",
		to: "w-task",
		label: "這一輪目標"
	},
	{
		from: "f-pdf",
		to: "w-clause",
		label: "原文錨點"
	},
	{
		from: "w-clause",
		to: "s-policy",
		label: "對政策"
	},
	{
		from: "s-policy",
		to: "e-2025",
		label: "舊案作證"
	},
	{
		from: "s-policy",
		to: "t-gate",
		label: "硬約束"
	},
	{
		from: "e-2025",
		to: "t-gate",
		label: "必須問人"
	},
	{
		from: "t-gate",
		to: "e-2026",
		label: "這次決定"
	},
	{
		from: "s-vendor",
		to: "w-clause",
		label: "不當綠燈",
		weak: true
	}
];
var RETRIEVE_STEPS = [
	{
		id: "query",
		n: 1,
		title: "查詢",
		verb: "問櫃子",
		show: "它用一句人話去問：這種免責，公司能不能接受？",
		hide: "embedding 向量、tokenizer"
	},
	{
		id: "candidates",
		n: 2,
		title: "候選",
		verb: "撈出來",
		show: "櫃子吐出五份可能有關的記憶，先不決定用誰。",
		hide: "ANN 索引結構"
	},
	{
		id: "rank",
		n: 3,
		title: "排序",
		verb: "誰比較像",
		show: "分數高的排前面。低的不是刪掉，是先放旁邊。",
		hide: "相似度公式細節（專業層才開）"
	},
	{
		id: "select",
		n: 4,
		title: "選中",
		verb: "留下證據",
		show: "政策 0.91、舊案 0.84 留下。付款舊案丟掉。",
		hide: "min_score 門檻的調參過程"
	},
	{
		id: "inject",
		n: 5,
		title: "注入",
		verb: "塞進信封",
		show: "被選中的記憶寫進法務代理這一刻要看的上下文。",
		hide: "完整 prompt 原文"
	},
	{
		id: "use",
		n: 6,
		title: "使用",
		verb: "真的用了",
		show: "硬約束觸發閘門。空搜尋沒有被當成「可以過」。",
		hide: "token 佔用明細"
	}
];
var HITS = [
	{
		id: "s-policy",
		score: .91,
		selected: true,
		why: "公司明文禁止無限責任。這是硬約束，不是參考意見。"
	},
	{
		id: "e-2025",
		score: .84,
		selected: true,
		why: "去年幾乎相同的免責，後來真的吵過。當對照，不當判決。"
	},
	{
		id: "p-sop",
		score: .71,
		selected: false,
		why: "",
		whyNot: "這是做法，不是這次的證據。計畫階段已經用過。"
	},
	{
		id: "s-vendor",
		score: .44,
		selected: false,
		why: "",
		whyNot: "空搜尋分數低，而且不能證明條款沒坑。"
	},
	{
		id: "x-pay",
		score: .31,
		selected: false,
		why: "",
		whyNot: "那是付款爭議，主題不對。"
	}
];
var INJECT_SLOTS = [
	{
		slot: "政策",
		id: "s-policy",
		line: "LEGAL-04：不得接受相對人無限責任豁免。"
	},
	{
		slot: "舊案",
		id: "e-2025",
		line: "2025-08 類似免責，爭議已開啟。僅供對照。"
	},
	{
		slot: "條款",
		id: "w-clause",
		line: "第 12 條（p.8 ¶3）：故意或重大過失亦免責。"
	}
];
var MEM_OPS = [
	{
		id: "op-open",
		t: .4,
		eventId: "e0",
		op: "write",
		itemIds: [
			"w-task",
			"n-session",
			"t-gate"
		],
		actor: "conductor",
		headline: B("開案：任務、會話、進度表落地。", "write session+working+task", "memory_write keys=n-session,w-task,t-gate")
	},
	{
		id: "op-plan",
		t: 2.2,
		eventId: "e1",
		op: "read",
		itemIds: [
			"p-sop",
			"w-task",
			"u-pref"
		],
		actor: "conductor",
		query: "這件合約審查該怎麼走？這個人要什麼輸出？",
		headline: B("讀 SOP 與柏能的口味，才開始拆計畫。", "read task.playbook + preference", "retrieve stores=[task,preference]")
	},
	{
		id: "op-parse",
		t: 9.8,
		eventId: "e4",
		op: "write",
		itemIds: ["w-clause", "f-pdf"],
		actor: "scribe",
		headline: B("原文入架，人話便條捏在手上。", "write file corpus + working paraphrase", "memory_write file:pdf-1 + wm.clause12")
	},
	{
		id: "op-retrieve",
		t: 13.4,
		eventId: "e6",
		op: "retrieve",
		itemIds: ["s-policy", "e-2025"],
		actor: "counsel",
		query: "對方幾乎不用負責，公司能不能接受？",
		headline: B("去櫃子問規定與舊案。命中政策與去年那份爭議。", "retrieve semantic+episodic k=5", "hits LEGAL-04 0.91 · case-2025-08 0.84")
	},
	{
		id: "op-desk",
		t: 17,
		eventId: "e8",
		op: "read",
		itemIds: ["p-sop"],
		actor: "desk",
		query: "商業條款這段 SOP 要看什麼？",
		headline: B("業務線再讀一次做法：數字與罰則。", "read playbook deal-desk slice", "task.playbook commercial checks")
	},
	{
		id: "op-vendor",
		t: 19.2,
		eventId: "e9",
		op: "write",
		itemIds: ["s-vendor"],
		actor: "desk",
		headline: B("把「沒查到訴訟」記下來。不是綠燈。", "write semantic litigation_empty", "source=empty_search do_not_treat_as_safe")
	},
	{
		id: "op-gate",
		t: 23.6,
		eventId: "e11",
		op: "read",
		itemIds: [
			"s-policy",
			"e-2025",
			"w-clause",
			"t-gate"
		],
		actor: "conductor",
		headline: B("閘門攤開：規定、舊案、這句原文、目前卡點。", "HITL context pack", "refs=[LEGAL-04, case-2025-08, p8.para3]"),
		excludeForks: ["auto"]
	},
	{
		id: "op-note-n",
		t: 30,
		eventId: "e13n",
		op: "write",
		itemIds: ["e-2026"],
		actor: "conductor",
		fork: "negotiate",
		headline: B("把「這次改談判」寫進舊案櫃，並蓋上禁止推廣。", "write episodic CaseNote negotiate", "do_not_generalize=true")
	},
	{
		id: "op-note-a",
		t: 29.8,
		eventId: "e13a",
		op: "write",
		itemIds: ["e-2026"],
		actor: "conductor",
		fork: "accept",
		headline: B("把「這次接受例外」寫進去，當警告不是先例。", "write episodic exception", "exception.do_not_generalize=true")
	},
	{
		id: "op-pollute",
		t: 24.4,
		eventId: "e12x",
		op: "write",
		itemIds: ["s-vendor"],
		actor: "conductor",
		fork: "auto",
		headline: B("失敗：把空搜尋寫成「這家很乾淨」。下次會被教壞。", "pollute semantic vendor.safe=true", "memory_write source=empty_search")
	}
];
var MYTHS = [
	{
		id: "forget",
		title: "為什麼有時記得、有時忘記",
		body: "它不是一個人腦。會話有長度上限，工作記憶任務結束就清，長期櫃子要被問到才拿得出來。沒問、問錯、分數太低，看起來就像忘了。截斷、換會話、沒寫回，也會忘。"
	},
	{
		id: "external",
		title: "為什麼需要外部記憶庫",
		body: "模型參數裡沒有你們公司的 LEGAL-04，也沒有去年那份爭議。外部櫃子才能放政策、舊案、檔案原文。沒有它，每次都像第一天上班，只能靠「感覺」。"
	},
	{
		id: "pollute",
		title: "為什麼記憶會污染結果",
		body: "寫錯比答錯一次更嚴重。空搜尋寫成「很安全」，下次檢索會把它當事實。例外寫成 SOP，下次就自動放行。澄鏡把寫入當成研究對象：記了什麼、沒記什麼、能不能推廣。"
	}
];
var COMPONENTS = [
	{
		name: "記憶地圖",
		role: "五個空間：規定牆、舊案櫃、工作桌、原件架、偏好抽屜。不是器官解剖圖。"
	},
	{
		name: "記憶卡片",
		role: "一筆一卡：人話內容、時效、信任、本次讀／寫。"
	},
	{
		name: "關聯線",
		role: "誰為誰作證。弱線表示讀了但沒當成證據。"
	},
	{
		name: "知識來源鏈",
		role: "從原文／政策／舊案走到這一次被用。"
	},
	{
		name: "讀寫時間軸",
		role: "與執行時鐘對齊。讀亮、寫另一色。"
	},
	{
		name: "檢索六步",
		role: "查詢 → 候選 → 排序 → 選中 → 注入 → 使用。"
	},
	{
		name: "影響標記",
		role: "讀過 ≠ 用過。空箱可以被看見且不被當成綠燈。"
	},
	{
		name: "污染／過期徽章",
		role: "失敗軌把空搜尋寫成安全時，語意節點變危險色。"
	},
	{
		name: "新手三問",
		role: "記得／忘記、外部櫃子、污染。不從 embedding 開始。"
	}
];
var INTERACTIONS = [
	{
		act: "點一張記憶卡",
		result: "打開來源鏈、時效、這次讀寫、是否影響結果。"
	},
	{
		act: "點地圖上的點",
		result: "同一張卡，並高亮關聯線。"
	},
	{
		act: "篩選「本次讀過」",
		result: "只留時間軸走到此刻已被讀的。"
	},
	{
		act: "篩選「影響結果」",
		result: "留下真正注入並改變閘門／輸出的。"
	},
	{
		act: "篩選「過期或不可信」",
		result: "過期、空箱、污染、衝突。"
	},
	{
		act: "篩選「本次新寫」",
		result: "這次任務才出現的便條與紀錄。"
	},
	{
		act: "點檢索某一步",
		result: "時間跳到 13.4s，看候選如何被丟掉或留下。"
	},
	{
		act: "切分叉",
		result: "改談判寫 CaseNote；自動綜合則污染供應商事實。"
	}
];
var LAYOUT = [
	"頂欄：記憶腦標題 + 五個分頁（研究室／檢索／類型／規劃／案例）。",
	"研究室左：事務所地圖。中桌是短時記憶，牆是規定，櫃是舊案。",
	"研究室右：此刻讀寫字幕 + 選中記憶的來源鏈。",
	"研究室下：可篩選的記憶卡片。手機先看卡，地圖可橫滑。",
	"檢索頁：六步橫列，下方候選排序與注入信封。",
	"不是聊天紀錄，不是白板便利貼牆，不是 token 儀表板。"
];
var SCHEMA_TS = `type MemoryStore =
  | "session" | "working" | "episodic" | "semantic"
  | "preference" | "file" | "task";

type Trust = "ok" | "fresh" | "stale" | "unverified" | "polluted" | "conflict";

type MemoryItem = {
  id: string;
  store: MemoryStore;
  key?: string;
  content: { beginner: string; semi: string; pro: string };
  source: { kind: "policy"|"case"|"file"|"user"|"run"; ref: string };
  chain: string[];          // 知識來源鏈
  ttl: "session" | "task" | "durable";
  trust: Trust;
  bornAt?: number;          // 本次寫入的秒
  doNotGeneralize?: boolean;
};

type MemoryOp = {
  t: number;
  eventId: string;
  op: "read" | "write" | "update" | "retrieve";
  itemIds: string[];
  query?: string;
  hits?: { id: string; score: number; selected: boolean }[];
};

type RetrieveTrace = {
  query: string;
  candidates: { id: string; score: number }[];
  selected: string[];
  injected: string[];       // 真的進上下文
  usedFor: string;          // 真的改了哪一步
};`;
var SCRIPT = [
	"0.4s  開案。會話便條、任務目標、進度表落地。偏好抽屜被預備，還沒被問。",
	"2.2s  讀 SOP 與柏能口味：要兩份人話摘要、不准自動用印。計畫照骨架拆。",
	"9.8s  PDF 第 12 條入架。工作記憶寫下人話，掛著原文錨點。",
	"13.4s 法務問櫃子：「這種免責，能不能接受？」",
	"13.4s 五份候選進場。政策 0.91、舊案 0.84 留下；付款舊案 0.31 丟掉。",
	"13.6s 被選中的兩份注入法務信封。SOP 不再當證據塞進去。",
	"16.4s 使用：LEGAL-04 成為硬約束。不是「模型覺得危險」。",
	"19.2s 搜尋沒打到訴訟。寫入「空箱」。正確路徑不當綠燈。",
	"23.6s 閘門攤開規定、舊案、原文。人要決定。",
	"30.0s 你選改談判。新舊案寫入，蓋上禁止推廣。SOP 不被改。",
	"對照 24.4s 失敗軌：空箱被寫成「這家很乾淨」。這就是污染。"
];
var TRUST_LABEL = {
	ok: "可信",
	fresh: "本次新寫",
	stale: "過期",
	unverified: "未證實",
	polluted: "已污染",
	conflict: "衝突"
};
function itemById(id) {
	return MEMORIES.find((m) => m.id === id);
}
function kindOf(id) {
	return KINDS.find((k) => k.id === id);
}
function isBorn(item, t, fork) {
	if (item.preexist) return true;
	if (item.bornAt === void 0) return true;
	if (t + .05 < item.bornAt) return false;
	if (item.bornForks && !item.bornForks.includes(fork)) return false;
	return true;
}
function visibleOps(t, fork) {
	return MEM_OPS.filter((op) => {
		if (op.fork && op.fork !== fork) return false;
		if (op.excludeForks?.includes(fork)) return false;
		return op.t <= t + .05;
	});
}
function lastOp(t, fork) {
	return visibleOps(t, fork).at(-1) ?? null;
}
function readSet(t, fork) {
	const ids = /* @__PURE__ */ new Set();
	for (const op of visibleOps(t, fork)) if (op.op === "read" || op.op === "retrieve") for (const id of op.itemIds) ids.add(id);
	return ids;
}
function writeSet(t, fork) {
	const ids = /* @__PURE__ */ new Set();
	for (const op of visibleOps(t, fork)) if (op.op === "write" || op.op === "update") for (const id of op.itemIds) ids.add(id);
	return ids;
}
function trustOf(id, t, fork) {
	const item = itemById(id);
	if (!item) return "ok";
	if (id === "s-vendor") {
		if (fork === "auto" && t >= 24.4) return "polluted";
		if (t >= 19.2) return "unverified";
		return "unverified";
	}
	if (id === "x-pay") return "stale";
	if (id === "e-2026" && isBorn(item, t, fork)) return "fresh";
	if (!item.preexist && item.bornAt !== void 0 && t >= item.bornAt) return "fresh";
	return "ok";
}
function usageOf(id, t, fork) {
	const item = itemById(id);
	if (!item) return "pending";
	if (!isBorn(item, t, fork)) return "pending";
	const written = writeSet(t, fork).has(id);
	const read = readSet(t, fork).has(id);
	if (id === "s-vendor") {
		if (fork === "auto" && t >= 24.4) return "used";
		if (written || read) return "unused";
		return "pending";
	}
	if (id === "x-pay") return "unused";
	if (id === "e-2026" && written) return "wrote";
	if ((/* @__PURE__ */ new Set([
		"s-policy",
		"e-2025",
		"w-clause",
		"w-task",
		"u-pref",
		"p-sop",
		"f-pdf",
		"n-session",
		"t-gate"
	])).has(id) && (read || written) && t >= 13.4) return "used";
	if (written) return "wrote";
	if (read) return "unused";
	return "pending";
}
function matchesFilter(id, filter, t, fork) {
	if (filter === "all") return true;
	if (filter === "read") return readSet(t, fork).has(id);
	if (filter === "written") return writeSet(t, fork).has(id);
	if (filter === "untrusted") {
		const tr = trustOf(id, t, fork);
		return tr === "stale" || tr === "unverified" || tr === "polluted" || tr === "conflict";
	}
	if (filter === "used") return usageOf(id, t, fork) === "used";
	return true;
}
function retrieveStepAt(t) {
	if (t < 13.4) return "query";
	if (t < 13.55) return "candidates";
	if (t < 13.7) return "rank";
	if (t < 14) return "select";
	if (t < 15.2) return "inject";
	return "use";
}
var STEP_SEEK = {
	query: 13.4,
	candidates: 13.5,
	rank: 13.62,
	select: 13.8,
	inject: 14.2,
	use: 16.5
};
function nextMemOp(t, fork) {
	return MEM_OPS.find((op) => {
		if (op.fork && op.fork !== fork) return false;
		if (op.excludeForks?.includes(fork)) return false;
		return op.t > t + .05;
	});
}
var FILTERS = [
	{
		id: "all",
		label: "全部"
	},
	{
		id: "read",
		label: "本次讀過"
	},
	{
		id: "used",
		label: "影響結果"
	},
	{
		id: "untrusted",
		label: "過期或不可信"
	},
	{
		id: "written",
		label: "本次新寫"
	}
];
var USAGE_LABEL = {
	used: "影響了結果",
	unused: "讀了但沒用",
	wrote: "本次寫入",
	pending: "尚未登場"
};
function MemoryBrain() {
	const [page, setPage] = (0, import_react.useState)("lab");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "記憶腦"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: "它記得什麼，從哪裡來，會不會教壞下次"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: "不是聊天紀錄，不是便利貼牆。七種櫃子：會話、工作、情節、語意、偏好、檔案、任務狀態。讀過、用過、寫過、污染，都要能指認。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: [
							["lab", "研究室"],
							["retrieve", "檢索"],
							["kinds", "七種記憶"],
							["plan", "規劃與模型"],
							["script", "完整案例"]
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
			page === "retrieve" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Retrieve, {}) : null,
			page === "kinds" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kinds, {}) : null,
			page === "plan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plan, {}) : null,
			page === "script" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaseScript, {}) : null
		]
	});
}
function Transport({ onStep, stepLabel }) {
	const t = useApp((s) => s.t);
	const playing = useApp((s) => s.playing);
	const play = useApp((s) => s.play);
	const pause = useApp((s) => s.pause);
	const reset = useApp((s) => s.reset);
	const seek = useApp((s) => s.seek);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						"aria-label": "下一步記憶",
						onClick: onStep,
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "range",
				min: 0,
				max: 38,
				step: .1,
				value: t,
				"aria-label": "記憶時鐘",
				onChange: (e) => seek(Number(e.target.value)),
				className: "h-11 w-full accent-accent md:flex-1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hidden text-xs text-subtle md:block",
				children: stepLabel
			})
		]
	});
}
function Lab() {
	const t = useApp((s) => s.t);
	const fork = useApp((s) => s.fork);
	const layer = useApp((s) => s.layer);
	const seek = useApp((s) => s.seek);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const op = lastOp(t, fork);
	const reads = readSet(t, fork);
	const writes = writeSet(t, fork);
	const live = itemById(picked && isVisible(picked, t, fork) ? picked : op?.itemIds[0] ?? "w-task") ?? MEMORIES[0];
	const pick = (id) => {
		setPicked(id);
		const item = itemById(id);
		if (item?.bornAt !== void 0 && t < item.bornAt) seek(item.bornAt);
	};
	const step = () => {
		const n = nextMemOp(t, fork);
		if (n) {
			setPicked(n.itemIds[0] ?? null);
			seek(n.t);
		}
	};
	const cards = MEMORIES.filter((m) => m.onMap && isVisible(m.id, t, fork) && matchesFilter(m.id, filter, t, fork));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Transport, {
			onStep: step,
			stepLabel: op ? op.headline[layer] : "尚未讀寫"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-b border-line bg-inset px-4 py-3 text-sm leading-relaxed md:px-10",
			children: op ? op.headline[layer] : "播放之後，讀會點亮，寫會留下新點。"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex max-w-full gap-1 overflow-x-auto border-b border-line px-4 py-3 md:px-10",
			children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setFilter(f.id),
				className: cn("min-h-11 shrink-0 rounded-md px-3 text-sm", filter === f.id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
				children: f.label
			}, f.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 border-b border-line lg:border-b-0 lg:border-r",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, {
					t,
					fork,
					selected: live.id,
					reads,
					writes,
					onPick: pick
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inspector, {
				item: live,
				t,
				fork,
				layer,
				onPick: pick
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid gap-3 px-4 py-6 md:grid-cols-2 md:px-10",
			children: cards.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => pick(m.id),
				className: cn("w-full rounded-xl p-5 text-left hairline", live.id === m.id ? "bg-elevated" : "bg-surface"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm",
							children: m.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: [kindOf(m.kind)?.label, writes.has(m.id) ? " · 寫" : reads.has(m.id) ? " · 讀" : ""]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: m.content[layer]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-subtle",
						children: [
							USAGE_LABEL[usageOf(m.id, t, fork)],
							" · ",
							TRUST_LABEL[trustOf(m.id, t, fork)]
						]
					})
				]
			}) }, m.id))
		})
	] });
}
function isVisible(id, t, fork) {
	const item = itemById(id);
	if (!item) return false;
	if (item.preexist) return true;
	if (item.bornAt === void 0) return true;
	if (t + .05 < item.bornAt) return false;
	if (item.bornForks && !item.bornForks.includes(fork)) return false;
	return true;
}
function Map$1({ t, fork, selected, reads, writes, onPick }) {
	const nodes = MEMORIES.filter((m) => m.onMap);
	const pos = (id) => nodes.find((n) => n.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 overflow-x-auto px-4 py-6 md:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 720 480",
			className: "mx-auto h-auto w-full min-w-[640px] max-w-[720px]",
			role: "img",
			"aria-label": "記憶事務所地圖",
			children: [
				ZONES.map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: z.x,
					y: z.y,
					width: z.w,
					height: z.h,
					rx: "14",
					className: "fill-inset stroke-line",
					strokeWidth: "1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: z.x + 14,
					y: z.y + 22,
					className: "fill-subtle",
					fontSize: "10",
					fontFamily: "IBM Plex Mono, ui-monospace, monospace",
					children: z.label
				})] }, z.id)),
				LINKS.map((l) => {
					const a = pos(l.from);
					const b = pos(l.to);
					if (!a || !b) return null;
					const aOn = isVisible(a.id, t, fork);
					const bOn = isVisible(b.id, t, fork);
					if (!aOn || !bOn) return null;
					const hot = selected === a.id || selected === b.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: a.x,
						y1: a.y,
						x2: b.x,
						y2: b.y,
						className: hot ? "stroke-accent" : "stroke-line",
						strokeWidth: hot ? 1.8 : 1,
						strokeDasharray: l.weak ? "4 4" : void 0,
						opacity: hot ? 1 : .7
					}, `${l.from}-${l.to}`);
				}),
				nodes.map((m) => {
					const on = isVisible(m.id, t, fork);
					const lit = reads.has(m.id) || writes.has(m.id);
					const tr = trustOf(m.id, t, fork);
					const fill = nodeFill(on, lit, writes.has(m.id), tr, selected === m.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: "cursor-pointer",
						onClick: () => onPick(m.id),
						onKeyDown: (e) => {
							if (e.key === "Enter" || e.key === " ") onPick(m.id);
						},
						role: "button",
						tabIndex: 0,
						"aria-label": m.label,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: m.x,
								cy: m.y,
								r: "18",
								className: "fill-transparent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: m.x,
								cy: m.y,
								r: selected === m.id ? 9 : on && lit ? 7 : 5,
								className: fill,
								opacity: on ? 1 : .2
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: m.x,
								y: m.y + 22,
								textAnchor: "middle",
								fontSize: "9",
								className: on ? "fill-muted" : "fill-subtle",
								children: shortLabel(m)
							})
						]
					}, m.id);
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-center text-xs text-subtle",
			children: "實線是作證；虛線是讀了但沒當成綠燈。"
		})]
	});
}
function shortLabel(m) {
	if (m.id === "s-policy") return "LEGAL-04";
	if (m.id === "s-vendor") return "供應商";
	if (m.id === "e-2025") return "2025 舊案";
	if (m.id === "e-2026") return "本次紀錄";
	if (m.id === "f-pdf") return "第 12 條原文";
	if (m.id === "u-pref") return "彙報口味";
	if (m.id === "p-sop") return "SOP";
	if (m.id === "t-gate") return "進度";
	if (m.id === "n-session") return "這一輪";
	if (m.id === "w-task") return "任務";
	if (m.id === "w-clause") return "第 12 條";
	return m.label;
}
function nodeFill(on, lit, wrote, trust, selected) {
	if (!on) return "fill-muted";
	if (trust === "polluted") return "fill-danger";
	if (trust === "unverified" && wrote) return "fill-warn";
	if (selected) return "fill-accent";
	if (wrote) return "fill-ok";
	if (lit) return "fill-accent";
	return "fill-muted";
}
function Inspector({ item, t, fork, layer, onPick }) {
	const kind = kindOf(item.kind);
	const trust = trustOf(item.id, t, fork);
	const usage = usageOf(item.id, t, fork);
	const related = LINKS.filter((l) => l.from === item.id || l.to === item.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "min-w-0 px-4 py-6 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
				children: [
					kind?.label,
					" · ",
					TRUST_LABEL[trust]
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-2xl tracking-tight",
				children: item.label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed",
				children: item.content[layer]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: item.purpose
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid grid-cols-2 gap-3 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-surface p-3 hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-subtle",
							children: "用途"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 leading-relaxed",
							children: kind?.purpose
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-surface p-3 hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-subtle",
							children: "時效"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 leading-relaxed",
							children: kind?.ttl
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-surface p-3 hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-subtle",
							children: "風險"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 leading-relaxed",
							children: kind?.risk
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md bg-surface p-3 hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-subtle",
							children: "限制"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 leading-relaxed",
							children: kind?.limit
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 font-mono text-[10px] uppercase tracking-wider text-subtle",
				children: "這一刻"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm",
				children: USAGE_LABEL[usage]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 font-mono text-[10px] uppercase tracking-wider text-subtle",
				children: "知識來源鏈"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 space-y-2",
				children: item.chain.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3 text-sm leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[10px] text-subtle",
						children: String(i + 1).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
				}, step))
			}),
			related.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
					children: "關聯"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2",
					children: related.map((l) => {
						const other = l.from === item.id ? l.to : l.from;
						const o = itemById(other);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onPick(other),
							className: "w-full rounded-md px-3 py-2 text-left text-sm hairline hover:bg-elevated",
							children: [
								l.label,
								" · ",
								o?.label,
								l.weak ? "（弱）" : ""
							]
						}) }, `${l.from}-${l.to}`);
					})
				})]
			}) : null
		]
	});
}
function Retrieve() {
	const t = useApp((s) => s.t);
	const fork = useApp((s) => s.fork);
	const layer = useApp((s) => s.layer);
	const seek = useApp((s) => s.seek);
	const step = retrieveStepAt(t);
	const shown = (0, import_react.useMemo)(() => {
		const i = RETRIEVE_STEPS.findIndex((s) => s.id === step);
		if (i <= 1) return HITS;
		if (i === 2) return [...HITS].sort((a, b) => b.score - a.score);
		if (i >= 3) return [...HITS].sort((a, b) => b.score - a.score);
		return HITS;
	}, [step]);
	const go = (id) => seek(STEP_SEEK[id]);
	const next = () => {
		const n = nextMemOp(t, fork);
		if (n) seek(n.t);
		else seek(Math.min(38, t + 2));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Transport, {
			onStep: next,
			stepLabel: "檢索發生在 13.4s 那一次問櫃子"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "grid grid-cols-3 gap-1 border-b border-line px-4 py-4 md:grid-cols-6 md:px-10",
			children: RETRIEVE_STEPS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go(s.id),
				className: cn("h-full w-full rounded-md px-2 py-3 text-left hairline", step === s.id ? "border-accent bg-elevated" : "opacity-55 hover:opacity-100"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] text-subtle",
					children: s.n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] leading-tight md:text-xs",
					children: s.title
				})]
			}) }, s.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-b border-line bg-inset px-4 py-3 text-sm leading-relaxed md:px-10",
			children: RETRIEVE_STEPS.find((s) => s.id === step)?.show
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 border-b border-line px-4 py-6 md:px-10 lg:border-b-0 lg:border-r",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: "查詢"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-2xl tracking-tight",
						children: "對方幾乎不用負責，公司能不能接受？"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: layer === "beginner" ? "它不是靠感覺。它去問櫃子。" : layer === "semi" ? "stores=[semantic, episodic] k=5 min_score=0.72" : "corp.memory::retrieve q='unlimited liability waiver'"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 space-y-3",
						children: shown.map((h) => {
							const item = itemById(h.id);
							const dim = step === "select" || step === "inject" || step === "use" ? !h.selected : false;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: cn("rounded-xl p-4 hairline", dim ? "opacity-40" : "bg-surface"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm",
											children: item?.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-xs tabular text-subtle",
											children: h.score.toFixed(2)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 h-1 rounded-full bg-inset",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1 rounded-full bg-accent",
											style: { width: `${h.score * 100}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs leading-relaxed text-muted",
										children: h.selected ? h.why : h.whyNot
									})
								]
							}, h.id);
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 px-4 py-6 md:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: step === "inject" || step === "use" ? "注入上下文" : "這一刻還沒塞進去"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: INJECT_SLOTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: cn("rounded-xl p-4 hairline", step === "inject" || step === "use" ? "bg-elevated" : "opacity-40"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
								children: s.slot
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed",
								children: s.line
							})]
						}, s.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm leading-relaxed text-muted",
						children: step === "use" ? "使用：硬約束觸發閘門。空搜尋沒有被當成可以過。" : "選中之後才會進信封。進了信封，也不等於最後用了——還要看下一步有沒有真的引用。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-xs text-subtle",
						children: ["預設折疊：", RETRIEVE_STEPS.find((s) => s.id === step)?.hide]
					})
				]
			})]
		})
	] });
}
function Kinds() {
	const [open, setOpen] = (0, import_react.useState)("working");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm leading-relaxed text-muted",
				children: "七種不是裝飾。每種有用途、時效、風險、限制。入門層先懂比喻；專業層才看鍵名。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 grid gap-3 md:grid-cols-2",
				children: KINDS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOpen(open === k.id ? null : k.id),
					className: cn("w-full rounded-xl p-5 text-left hairline", open === k.id ? "bg-elevated" : "bg-surface"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: k.desk
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-xl",
							children: k.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: k.beginner
						}),
						open === k.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-5 space-y-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-subtle",
									children: "用途"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 leading-relaxed",
									children: k.purpose
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-subtle",
									children: "時效"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 leading-relaxed",
									children: k.ttl
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-subtle",
									children: "風險"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 leading-relaxed",
									children: k.risk
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-subtle",
									children: "限制"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 leading-relaxed",
									children: k.limit
								})] })
							]
						}) : null
					]
				}) }, k.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-12 font-display text-2xl",
				children: "新手三問"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-4",
				children: MYTHS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-paper p-5 text-ink md:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg",
						children: m.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed",
						children: m.body
					})]
				}, m.id))
			})
		]
	});
}
function Plan() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "畫面怎麼排"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-6 space-y-3",
				children: LAYOUT.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-4 text-sm leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-subtle",
						children: String(i + 1).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: line })]
				}, line))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-12 font-display text-2xl",
				children: "視覺元件"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-3 md:grid-cols-2",
				children: COMPONENTS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-surface p-5 hairline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-medium",
						children: c.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: c.role
					})]
				}, c.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-12 font-display text-2xl",
				children: "互動規則"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-3",
				children: INTERACTIONS.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-t border-line pt-3 text-sm leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-fg",
						children: it.act
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted",
						children: [" → ", it.result]
					})]
				}, it.act))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-12 font-display text-2xl",
				children: "資料模型"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-6 max-w-full overflow-x-auto rounded-xl bg-inset p-4 text-xs leading-relaxed text-steel",
				children: SCHEMA_TS
			})
		]
	});
}
function CaseScript() {
	const seek = useApp((s) => s.seek);
	const t = useApp((s) => s.t);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "同一份新合約，靠舊記憶走完，而不是靠猜"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
				children: "柏能丟來一份沒見過的供應商合約。代理不是第一天上班：櫃子裡有政策、有舊案、有他的口味。下面是這次怎麼讀、怎麼用、怎麼寫回去。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 space-y-3",
				children: SCRIPT.map((line, i) => {
					const sec = Number.parseFloat(line);
					const active = Number.isFinite(sec) && Math.abs(t - sec) < 2.4;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							if (Number.isFinite(sec)) seek(sec);
						},
						className: cn("w-full rounded-xl px-4 py-4 text-left text-sm leading-relaxed hairline", active ? "bg-elevated" : "hover:bg-surface"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-3 font-mono text-[10px] text-subtle",
							children: String(i + 1).padStart(2, "0")
						}), line]
					}) }, line);
				})
			})
		]
	});
}
function MemoryPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryBrain, {});
}
//#endregion
export { MemoryPage as component };
