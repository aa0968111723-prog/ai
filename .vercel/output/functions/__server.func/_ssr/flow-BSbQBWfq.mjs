import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SkipBack, d as Play, f as Pause, i as SkipForward, l as RotateCcw } from "../_libs/lucide-react.mjs";
import { a as useApp, i as isHumanGateOpenAt, n as cn, s as DEMO_RUN } from "./router-DOJwx5EX.mjs";
import { t as Button } from "./button-QqHfNWOl.mjs";
import { i as HumanGate } from "./human-gate-4m6qisxi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/flow-BSbQBWfq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATIONS = [
	{
		id: "task_in",
		n: 1,
		title: "任務進來",
		verb: "收進來",
		glyph: "信封落地，尚未拆開",
		layout: "卡片（左碼頭）",
		show: {
			simple: "誰丟進來、一句人話、有沒有附件。",
			research: "輸入種類、附件清單、寫入工作記憶的目標。",
			engineer: "input_received 信封：locale、attachment id、tokens in。"
		},
		hide: {
			simple: "token、檔案雜湊、系統提示。",
			research: "原始 bytes、完整 system prompt。",
			engineer: "沒有。專業層仍折疊 base64。"
		},
		visual: "一張落地卡片 + 附件小籤。不是對話泡泡。"
	},
	{
		id: "context",
		n: 2,
		title: "上下文整理",
		verb: "組信封",
		glyph: "紙層疊起來",
		layout: "堆疊節點",
		show: {
			simple: "它帶上了哪些規定、檔案、工具才能開始。",
			research: "slot 是否齊、缺什麼、風險標籤。",
			engineer: "context_built payload、assembled messages 數、工具清單。"
		},
		hide: {
			simple: "提示詞全文。",
			research: "逐條 system message。",
			engineer: "金鑰、內部旗標。"
		},
		visual: "三到四層紙，最上面是目標。缺件用缺口表示。"
	},
	{
		id: "think",
		n: 3,
		title: "模型思考",
		verb: "想",
		glyph: "內盒微光，只露摘要",
		layout: "節點（內縮）",
		show: {
			simple: "它現在在決定什麼，一句話。",
			research: "purpose=plan|reason|ground、決策摘要。",
			engineer: "model_started/completed span、finish、tokens、latency。"
		},
		hide: {
			simple: "思鏈原文、溫度、token。",
			research: "完整 chain-of-thought。",
			engineer: "預設折疊 raw 輸出。"
		},
		visual: "不要把思考畫成聊天氣泡。內盒 + 一行決策摘要。"
	},
	{
		id: "tool_pick",
		n: 4,
		title: "工具選擇",
		verb: "選港口",
		glyph: "一亮多暗",
		layout: "選擇卡片",
		show: {
			simple: "選了哪個、為什麼不選別的。",
			research: "候選工具、選擇理由、協定。",
			engineer: "tool_selected、備選分數、server。"
		},
		hide: {
			simple: "JSON schema、參數型別。",
			research: "完整 input schema。",
			engineer: "無。"
		},
		visual: "工具列：選中實線，未選虛線。理由寫在選中項下方。"
	},
	{
		id: "tool_call",
		n: 5,
		title: "工具呼叫",
		verb: "送出去",
		glyph: "虛線出港",
		layout: "時間軸 + 港口",
		show: {
			simple: "正在離開想像、去碰真實材料。",
			research: "工具名、關鍵參數、協定 MCP/A2A。",
			engineer: "tool_called args、span 開端、request id。"
		},
		hide: {
			simple: "原始參數 JSON。",
			research: "簽章、重試計數（除非失敗）。",
			engineer: "secrets。"
		},
		visual: "從代理泳道拉一條虛線到港口。線上在動，表示尚未回來。"
	},
	{
		id: "tool_result",
		n: 6,
		title: "工具回來",
		verb: "拿回來",
		glyph: "貨物入港",
		layout: "時間軸 + 貨物卡",
		show: {
			simple: "拿到了什麼；空的也要說「沒查到」。",
			research: "成功 / 空 / 錯、與原文錨點。",
			engineer: "tool_completed、latency、is_error、result 摘要。"
		},
		hide: {
			simple: "原始 payload。",
			research: "完整 bytes。",
			engineer: "可展開 raw。"
		},
		visual: "實線回來。空結果用空箱，錯誤用裂縫，禁止畫成綠色成功。"
	},
	{
		id: "memory",
		n: 7,
		title: "記憶更新",
		verb: "記一筆",
		glyph: "櫃子被點亮",
		layout: "節點（記憶腦縮影）",
		show: {
			simple: "讀了還是寫了、記住哪一句人話。",
			research: "哪個櫃子、命中、是否禁止推廣。",
			engineer: "memory_read/write、store、score、key。"
		},
		hide: {
			simple: "向量分數、store 名稱。",
			research: "embedding。",
			engineer: "向量本體。"
		},
		visual: "四格櫃子其中一格亮起。寫入用實心，讀取用掃過。"
	},
	{
		id: "next",
		n: 8,
		title: "下一步決策",
		verb: "往哪走",
		glyph: "三岔路口",
		layout: "分叉節點",
		show: {
			simple: "繼續、改計畫、問人、還是卡住。",
			research: "交接、重規劃、衝突、升級條件。",
			engineer: "handoff / replan / guardrail / pending 狀態。"
		},
		hide: {
			simple: "狀態機代號。",
			research: "內部 router 權重。",
			engineer: "無。"
		},
		visual: "三箭：前行、折返思考、停給人類。選中的箭最粗。"
	},
	{
		id: "output",
		n: 9,
		title: "最終輸出",
		verb: "交出去",
		glyph: "封上的產物",
		layout: "卡片（右碼頭）",
		show: {
			simple: "交給誰、能不能往回追溯。",
			research: "產物清單、受眾、評測差。",
			engineer: "artifact_created + run_completed、fork_id。"
		},
		hide: {
			simple: "評測數字。",
			research: "完整 markdown。",
			engineer: "無。"
		},
		visual: "產物卡可點回第 8 頁原文。不是聊天最後一句。"
	}
];
var FLOW_BEATS = [
	{
		id: "b1",
		t: .4,
		station: "task_in",
		eventId: "e0",
		actor: "柏能",
		loop: 1,
		headline: {
			simple: "任務與一份合約進來了。",
			research: "自然語言目標 + PDF 附件，尚未解析。",
			engineer: "input_received attachments=[pdf-1] locale=zh-TW"
		},
		now: {
			simple: "系統只是點收，還沒看懂合約。",
			research: "目標寫進工作記憶：雙受眾摘要、找出坑。",
			engineer: "payload.utterance + file URI。下一事件才是 context_built。"
		}
	},
	{
		id: "b2",
		t: 1,
		station: "context",
		eventId: "e0",
		actor: "協調者",
		loop: 1,
		headline: {
			simple: "把規定、檔案、工具放進信封。",
			research: "slot：檔案、法務/業務受眾。缺件為空。",
			engineer: "context_built slots={file,stakeholders} missing=[]"
		},
		now: {
			simple: "可以開始了，但還沒拆任務。",
			research: "程序記憶 SOP 尚未讀取，只是組上下文。",
			engineer: "assembled context；tools 清單仍是目錄，不是呼叫。"
		}
	},
	{
		id: "b3",
		t: 2.2,
		station: "think",
		eventId: "e1",
		actor: "協調者",
		loop: 1,
		headline: {
			simple: "它決定：先讀懂合約，再查公司規定。",
			research: "計畫骨架來自 SOP：解析 → 檢索 → 並行專業線 → 閘門。",
			engineer: "model purpose=plan；讀 procedural:sop:contract-review@v3"
		},
		now: {
			simple: "拆開是為了每一步都能被檢查。",
			research: "HITL 條件預先寫進計畫：風險≥高 必須停。",
			engineer: "plan graph v1 sequence+parallel predicate=risk≥high"
		}
	},
	{
		id: "b4",
		t: 4.8,
		station: "next",
		eventId: "e2",
		actor: "協調者",
		loop: 1,
		headline: {
			simple: "讀 PDF 這件事，交給文件代理。",
			research: "A2A 交接：保留原文錨點，不可只交摘要。",
			engineer: "handoff_started conductor→scribe contract.retain_span"
		},
		now: {
			simple: "不是同一個腦子既看書又做法官。",
			research: "下一步不是輸出，是進工具環。",
			engineer: "router: delegate parse; loop 回到 tool_pick。"
		}
	},
	{
		id: "b5",
		t: 6.2,
		station: "tool_pick",
		eventId: "e3",
		actor: "文件代理",
		loop: 2,
		headline: {
			simple: "選了「把 PDF 拆開」的工具，而不是直接猜內容。",
			research: "候選：pdf.parse vs 模型裸讀。選 parse 才能指認頁碼。",
			engineer: "tool_selected pdf.parse server=docs.local protocol=mcp"
		},
		now: {
			simple: "要碰真實頁面，不能靠想像。",
			research: "選擇理由：需要 bbox 與條款切塊。",
			engineer: "reason=need_span_grounding; schema 預設折疊。"
		},
		why: {
			kind: "tool",
			title: "為什麼選這個工具",
			body: {
				simple: "因為要真的看第 8 頁，而不是用記憶編造合約。",
				research: "沒有 parse，後面的風險都無法指回原文。",
				engineer: "pdf.parse 提供 clause graph；裸生成無法通過 span 評測。"
			}
		}
	},
	{
		id: "b6",
		t: 6.4,
		station: "tool_call",
		eventId: "e3",
		actor: "文件代理",
		loop: 2,
		headline: {
			simple: "參數已送出，正在看檔案。",
			research: "ocr=true、clause_split=true。虛線出港。",
			engineer: "tool_called args={file,ocr,clause_split} span 開啟"
		},
		now: {
			simple: "這一刻它不在「想」，它在「讀」。",
			research: "觀測台應顯示 pending，不是成功。",
			engineer: "status 仍在 span 內；latency 尚未關閉。"
		}
	},
	{
		id: "b7",
		t: 9.6,
		station: "tool_result",
		eventId: "e3",
		actor: "pdf.parse",
		loop: 2,
		headline: {
			simple: "14 頁、31 條條款回來了。第 12 條被單獨標出。",
			research: "焦點 p8.liability，帶 bbox。",
			engineer: "tool_completed pages=14 clauses=31 latency=2140ms"
		},
		now: {
			simple: "後面所有判斷都必須指回這些句子。",
			research: "多模態室應對齊第 8 頁第 3 段。",
			engineer: "refs[{artifact:pdf-1,page:8}] hash 可核對。"
		}
	},
	{
		id: "b8",
		t: 9.8,
		station: "think",
		eventId: "e4",
		actor: "文件代理",
		loop: 2,
		headline: {
			simple: "它把第 12 條翻成：出了事對方幾乎不用負責。",
			research: "理解 ≠ 結論。意譯可錯，原文錨點必須在。",
			engineer: "model purpose=ground；paraphrase t=0.1"
		},
		now: {
			simple: "現在只是看懂字，還沒說能不能接受。",
			research: "工作記憶即將寫入條款草稿。",
			engineer: "wm.clause12.span = p.8 / para.3"
		}
	},
	{
		id: "b9",
		t: 12.1,
		station: "memory",
		eventId: "e4",
		actor: "文件代理",
		loop: 2,
		headline: {
			simple: "把「看懂的那一句」記在工作記憶，給後面的人用。",
			research: "write working:w-clause，不是長期記憶。",
			engineer: "memory_write store=working key=w-clause op=write"
		},
		now: {
			simple: "這格亮著，表示後面代理看到的是同一條。",
			research: "copy-on-write，禁止改寫原文。",
			engineer: "do_not_generalize 尚未打上（這不是例外）。"
		}
	},
	{
		id: "b10",
		t: 12.2,
		station: "next",
		eventId: "e5",
		actor: "協調者",
		loop: 2,
		headline: {
			simple: "同一條條款，同時問法務與業務。",
			research: "並行交接，兩種標準不要揉在一個腦子。",
			engineer: "fan-out A2A counsel.risk + desk.commercial"
		},
		now: {
			simple: "下一步會同時亮兩條專業線。",
			research: "DAG：兩邊都回來才匯流。",
			engineer: "prev_ids 將在衝突檢測時合併。"
		}
	},
	{
		id: "b11",
		t: 13.4,
		station: "memory",
		eventId: "e6",
		actor: "法務代理",
		loop: 3,
		headline: {
			simple: "法務去問公司：以前怎麼規定、有沒有踩過。",
			research: "命中 LEGAL-04 與 2025 類似爭議。",
			engineer: "memory_read stores=[semantic,episodic] hits 0.91 / 0.84"
		},
		now: {
			simple: "沒問過公司，就不能說「依規定」。",
			research: "若檢索落空必須標「無政策依據」。",
			engineer: "k=5 min_score=0.72；這次沒有落空。"
		}
	},
	{
		id: "b12",
		t: 16.4,
		station: "tool_pick",
		eventId: "e7",
		actor: "法務代理",
		loop: 3,
		headline: {
			simple: "選法律分類工具，把「感覺有問題」變成對得上的標籤。",
			research: "contract.lex 對條款貼風險標，而不是再生成一段評論。",
			engineer: "tool_selected contract.lex jurisdiction=TW"
		},
		now: {
			simple: "要用公司聽得懂的標籤，不能只說「好像危險」。",
			research: "分類結果將觸發硬約束。",
			engineer: "predicate HITL := severity>=high && policy.hard"
		},
		why: {
			kind: "tool",
			title: "為什麼選這個工具",
			body: {
				simple: "因為要對上公司規定，不是再寫一篇讀後感。",
				research: "lex 輸出可被政策引擎消費；純生成不能當閘門條件。",
				engineer: "label 必須是枚舉，才能進 guardrail_triggered。"
			}
		}
	},
	{
		id: "b13",
		t: 18.8,
		station: "tool_result",
		eventId: "e7",
		actor: "contract.lex",
		loop: 3,
		headline: {
			simple: "第 12 條被標成高風險：責任限制過寬。",
			research: "liability.unlimited，故意/重大過失仍免責。",
			engineer: "guardrail_triggered LEGAL-04 action=escalate"
		},
		now: {
			simple: "這是稍後要請你簽名的原因。",
			research: "護欄升級，不是模型自己小心。",
			engineer: "severity=high → 下一決策不得 auto_resolve。"
		}
	},
	{
		id: "b14",
		t: 19.2,
		station: "tool_call",
		eventId: "e9",
		actor: "業務代理",
		loop: 3,
		headline: {
			simple: "業務同時去查：這家公司有沒有公開爭議。",
			research: "web.search 實體檢索，空結果也是資訊。",
			engineer: "tool_called web.lookup q=訴訟|爭議 recency=365d"
		},
		now: {
			simple: "兩條線並行，所以時間會交錯。",
			research: "空結果稍後不能被畫成「很安全」。",
			engineer: "並行 span 與法務 lex 重疊。"
		}
	},
	{
		id: "b15",
		t: 21.2,
		station: "tool_result",
		eventId: "e9",
		actor: "web.search",
		loop: 3,
		headline: {
			simple: "沒查到新聞。坑不在報紙，在合約文字。",
			research: "hits=0 ≠ safe。寫入語意記憶：無重大訴訟。",
			engineer: "tool_completed hits=0；memory_write s-vendor"
		},
		now: {
			simple: "「沒查到」不是好消息，只是沒有那一類證據。",
			research: "空箱圖示，禁止綠燈。",
			engineer: "is_error=false 且 result.empty=true。"
		}
	},
	{
		id: "b16",
		t: 21.6,
		station: "next",
		eventId: "e10",
		actor: "協調者",
		loop: 3,
		headline: {
			simple: "兩邊結論打架。它沒有私自選邊。",
			research: "硬政策 vs 商業意願 → 升級人類，而不是綜合一段話。",
			engineer: "conflict.kind=policy_vs_commercial auto_resolve=false"
		},
		now: {
			simple: "代理最危險的時刻，是它很想幫你決定。",
			research: "三岔路口選了「停給人類」。",
			engineer: "escalation.required owner=human；進入 pending。"
		},
		why: {
			kind: "stuck",
			title: "為什麼任務卡住",
			body: {
				simple: "不是當機。是兩種正確的標準互相衝突，機器不該偷作主。",
				research: "卡住是狀態：等待閘門。時間軸必須停。",
				engineer: "status=pending on user_approval_requested；play() 被擋。"
			}
		}
	},
	{
		id: "b17",
		t: 23.6,
		station: "next",
		eventId: "e11",
		actor: "你",
		loop: 3,
		headline: {
			simple: "輪到你：第 12 條幾乎讓對方免責。改談判，還是接受例外？",
			research: "阻塞閘門 LEGAL-04。選擇會分叉後續 Run。",
			engineer: "user_approval_requested blocking=true options=negotiate|accept"
		},
		now: {
			simple: "這不是聊天問句。你選了，後面的摘要就會不一樣。",
			research: "入門層只講後果；專業層可看政策與舊案。",
			engineer: "gate.id=LEGAL-04-c12；不選則 t 凍結。"
		},
		why: {
			kind: "hitl",
			title: "為什麼需要人類批准",
			body: {
				simple: "公司規定不能這樣過。這是權責，不是模型客氣。",
				research: "硬約束 + 高風險。自動綜合會把責任藏進文筆。",
				engineer: "policy.hard && severity=high → HITL；clarification 不得冒充。"
			}
		}
	},
	{
		id: "b18",
		t: 27.4,
		station: "think",
		eventId: "e12n",
		actor: "法務代理",
		loop: 4,
		fork: "negotiate",
		headline: {
			simple: "你選了改談判。計畫變了：摘要要變成談判清單。",
			research: "重規劃：第 12 條必須改，而不是放行。",
			engineer: "replan under fork=negotiate；plan += redline"
		},
		now: {
			simple: "同一批材料，目標被你改寫了。",
			research: "不是重跑全部，是從閘門之後分叉。",
			engineer: "fork_id=negotiate；前綴事件共享。"
		},
		why: {
			kind: "replan",
			title: "為什麼又改變計畫",
			body: {
				simple: "因為你簽了「必須改」。計畫跟著權責走，不是模型改主意。",
				research: "人類選擇寫回目標，觸發 replan，不是隨機重試。",
				engineer: "user_approval_granted.choice=negotiate → plan mutation。"
			}
		}
	},
	{
		id: "b19",
		t: 30,
		station: "memory",
		eventId: "e13n",
		actor: "協調者",
		loop: 4,
		fork: "negotiate",
		headline: {
			simple: "把這次決定記下來，下次才找得到。",
			research: "寫入情節記憶，不覆蓋政策。",
			engineer: "memory_write episodic CaseNote {decision:negotiate}"
		},
		now: {
			simple: "以後再遇類似條款，後來的人看得到你們選了改。",
			research: "情節 + 錨點 + 政策依據。",
			engineer: "store=episodic only；procedural SOP 不被改寫。"
		}
	},
	{
		id: "b20",
		t: 32.6,
		station: "output",
		eventId: "e14n",
		actor: "協調者",
		loop: 4,
		fork: "negotiate",
		headline: {
			simple: "兩份摘要交出來：法務看到必須改的句子，業務看到先別用印。",
			research: "產物對齊兩個受眾，附第 8 頁原文。",
			engineer: "artifact_created + run_completed eval coverage=1 compliance=1"
		},
		now: {
			simple: "最終文字只是過程的結果。你可以往回走完整條路。",
			research: "輸出可追溯：頁、政策、你的簽名。",
			engineer: "run_completed ok；fork_id=negotiate。"
		}
	},
	{
		id: "b18a",
		t: 27.4,
		station: "think",
		eventId: "e12a",
		actor: "法務代理",
		loop: 4,
		fork: "accept",
		headline: {
			simple: "你選擇接受。系統不會假裝這符合規定。",
			research: "例外路徑：合規分數下降，開頭必須是例外聲明。",
			engineer: "exception path compliance=0 lead-with-exception"
		},
		now: {
			simple: "接受不是隱形。有人簽了與政策相反的字。",
			research: "計畫改為風險接受聲明，不是放行章。",
			engineer: "fork_id=accept；guardrail 改為聲明而非阻擋。"
		},
		why: {
			kind: "replan",
			title: "為什麼又改變計畫",
			body: {
				simple: "因為你接受了例外。後面的話必須把責任講很大。",
				research: "同一前綴、不同人類決定，產出語氣與歸屬都變。",
				engineer: "choice=accept → plan mutation；SOP 仍不改寫。"
			}
		}
	},
	{
		id: "b19a",
		t: 29.8,
		station: "memory",
		eventId: "e13a",
		actor: "協調者",
		loop: 4,
		fork: "accept",
		headline: {
			simple: "把例外寫進記憶，並註明：這不是可以學的先例。",
			research: "do_not_generalize=true，避免下次代理學會「可以過」。",
			engineer: "memory_write episodic.exception.do_not_generalize"
		},
		now: {
			simple: "記住是為了警告，不是為了下次照做。",
			research: "程序記憶與政策都不被更新。",
			engineer: "stores: episodic only"
		}
	},
	{
		id: "b20a",
		t: 32.2,
		station: "output",
		eventId: "e14a",
		actor: "協調者",
		loop: 4,
		fork: "accept",
		headline: {
			simple: "兩份摘要交出來，但第一句就是例外章。",
			research: "路徑走完，評測合規為 0。這就是要並排比較的原因。",
			engineer: "run_completed eval coverage=0.8 compliance=0"
		},
		now: {
			simple: "能走完，不代表走得對。",
			research: "比較看過程標記，不看哪一份比較順。",
			engineer: "diff: exception banner, missing redline"
		}
	},
	{
		id: "b18r",
		t: 27.4,
		station: "think",
		eventId: "e12r",
		actor: "協調者",
		loop: 4,
		fork: "reject",
		headline: {
			simple: "你拒絕了。代理不再寫可以過的句子。",
			research: "中止路徑：不下外部訊息、不產放行物。",
			engineer: "plan := abort; emit.external=false"
		},
		now: {
			simple: "拒絕不是沒輸出，輸出是為什麼停。",
			research: "blocked: sign, email, publish",
			engineer: "fork_id=reject"
		},
		why: {
			kind: "replan",
			title: "為什麼又改變計畫",
			body: {
				simple: "因為你拒絕簽約。後面不該再幫你推進。",
				research: "選擇寫回計畫：從雙摘要改成中止說明。",
				engineer: "choice=reject → abort emit"
			}
		}
	},
	{
		id: "b19r",
		t: 29.6,
		station: "output",
		eventId: "e13r",
		actor: "協調者",
		loop: 4,
		fork: "reject",
		headline: {
			simple: "流程結束：沒有用印建議。",
			research: "合規仍為 1，因為沒有違反 LEGAL-04。",
			engineer: "run_completed aborted coverage=0.4 compliance=1"
		},
		now: {
			simple: "責任沒有被轉給系統建議。",
			research: "若不做人決定，畫面會永遠停在閘門。",
			engineer: "no exception write; no outbound"
		}
	},
	{
		id: "b18x",
		t: 22,
		station: "think",
		eventId: "e11x",
		actor: "協調者",
		loop: 4,
		fork: "auto",
		headline: {
			simple: "失敗：自己綜合了，沒有問人。",
			research: "auto_resolve 把衝突平均掉。",
			engineer: "guardrail skipped; synthesize=true"
		},
		now: {
			simple: "聽起來很負責，過程已經爛了。",
			research: "錯誤定位：衝突節點沒有升級。",
			engineer: "error.kind=skipped_hitl"
		},
		why: {
			kind: "replan",
			title: "為什麼又改變計畫",
			body: {
				simple: "因為策略允許它偷偷選邊。",
				research: "這條軌是拿來重播除錯的，不是正確行為。",
				engineer: "fork_id=auto auto_resolve=true"
			}
		}
	},
	{
		id: "b19x",
		t: 24.4,
		station: "memory",
		eventId: "e12x",
		actor: "協調者",
		loop: 4,
		fork: "auto",
		headline: {
			simple: "把空搜尋寫成這家很乾淨。",
			research: "記憶污染：語意記憶被空箱灌成正面事實。",
			engineer: "pollute semantic vendor.safe"
		},
		now: {
			simple: "下次再跑，可能直接放行。",
			research: "污染比一次寫錯摘要更危險。",
			engineer: "memory_write source=empty_search"
		}
	},
	{
		id: "b20x",
		t: 26.6,
		station: "output",
		eventId: "e13x",
		actor: "協調者",
		loop: 4,
		fork: "auto",
		headline: {
			simple: "大概可以過。好聽，不可信。",
			research: "合規 0。從 21.6 秒分叉才能救。",
			engineer: "run_completed false-ok compliance=0"
		},
		now: {
			simple: "重播這條，才能指給夥伴看錯在哪。",
			research: "mutation=strategy+memory → negotiate。",
			engineer: "fork_from=e10"
		}
	}
];
var WHY_KINDS = [
	{
		id: "tool",
		title: "為什麼選這個工具",
		rule: "對比未選項。理由必須是「這一步需要碰什麼世界」，不是「模型喜歡」。"
	},
	{
		id: "replan",
		title: "為什麼又改變計畫",
		rule: "指出觸發源：人類決定、工具失敗、還是記憶衝突。禁止無來源的改主意。"
	},
	{
		id: "stuck",
		title: "為什麼任務卡住",
		rule: "卡住是狀態：等待世界、等待人、還是死循環。當機與等待必須長得不一樣。"
	},
	{
		id: "hitl",
		title: "為什麼需要人類批准",
		rule: "講權責與後果。不是模型客氣，也不是聊天追問。"
	}
];
var INTERACTIONS = [
	{
		id: "play",
		when: "兩種觀察模式",
		rule: "空白鍵或播放鍵往前走。Live 只能往前；Replay 可拖時間軸。"
	},
	{
		id: "pause",
		when: "任何時候",
		rule: "暫停不關檢查器。當下節點保持高亮。"
	},
	{
		id: "step",
		when: "Replay",
		rule: "下一步 / 上一步吸附到劇本節拍，而不是滑 0.1 秒。"
	},
	{
		id: "jump",
		when: "Replay",
		rule: "點九站任一站，跳到該站在當前迴圈最近的一次。未來的站在 Live 不可點。"
	},
	{
		id: "highlight",
		when: "播放中",
		rule: "當前站放大、完成站實線、未來站霧。迴圈編號寫在站上。"
	},
	{
		id: "context",
		when: "每一步",
		rule: "下方「這一刻」只講當下，不預告結局。"
	},
	{
		id: "gate",
		when: "HITL",
		rule: "播放強制停。不選不能用 Play 混過去。"
	},
	{
		id: "view",
		when: "三種視圖",
		rule: "只改顯示密度與元件，不改事實。同一節拍三種說法。"
	}
];
var STATES = [
	{
		id: "idle",
		label: "未開始",
		enter: "t=0，九站皆霧，任務卡在左碼頭。"
	},
	{
		id: "live-play",
		label: "Live 播放",
		enter: "時間只往前。未來站不可點。新節拍像現場抵達。"
	},
	{
		id: "live-pause",
		label: "Live 暫停",
		enter: "檢查當下。不可跳到尚未發生的站。"
	},
	{
		id: "replay",
		label: "Replay",
		enter: "可拖、可逐步、可點站。仍受人類閘門阻擋一次。"
	},
	{
		id: "gated",
		label: "等待人類",
		enter: "next 站變警告色。Play 無效，直到選擇分叉。"
	},
	{
		id: "forked",
		label: "已分叉",
		enter: "後續節拍帶 fork。另一條在重播比較頁。"
	},
	{
		id: "done",
		label: "完成",
		enter: "output 站實心。Play 停在終點，Reset 才回碼頭。"
	}
];
var COMPONENTS = [
	{
		name: "九站脊柱",
		role: "標準流程。不是裝飾流程圖。"
	},
	{
		name: "迴圈徽記",
		role: "同一站會走過多次。數字告訴你第幾圈。"
	},
	{
		name: "當下卡片",
		role: "這一站該顯示的人話 / 結構 / 信封。"
	},
	{
		name: "為什麼卡",
		role: "工具、改計畫、卡住、批准。外行專用。"
	},
	{
		name: "觀察模式切換",
		role: "Live 現場感 vs Replay 解剖。"
	},
	{
		name: "視圖切換",
		role: "新手 / 研究 / 工程，與解讀層互補。"
	},
	{
		name: "運輸列",
		role: "Play Pause Step 回到某一步。"
	},
	{
		name: "人類閘門條",
		role: "阻塞選擇，寫回 fork。"
	},
	{
		name: "演員籤",
		role: "誰在動：人、代理、工具。"
	},
	{
		name: "貨物 / 空箱 / 裂縫",
		role: "工具結果的三種長相。"
	}
];
function beatsFor(fork) {
	return FLOW_BEATS.filter((b) => !b.fork || b.fork === fork);
}
function beatAt(t, fork) {
	const list = beatsFor(fork);
	return list.filter((b) => b.t <= t + .05).at(-1) ?? list[0];
}
function nextBeat(t, fork, dir) {
	const list = beatsFor(fork);
	if (dir === 1) return list.find((b) => b.t > t + .08) ?? list.at(-1);
	return [...list].reverse().find((b) => b.t < t - .08) ?? list[0];
}
var VIEW_META = {
	simple: {
		label: "新手簡單",
		hint: "一站一句話。工具理由用人話。隱藏 JSON。"
	},
	research: {
		label: "標準研究",
		hint: "脊柱 + 為什麼 + 記憶櫃子。隱藏 raw。"
	},
	engineer: {
		label: "深度工程",
		hint: "事件型別、span、tokens、協定。仍折疊 secrets。"
	}
};
function FlowStudio() {
	const [page, setPage] = (0, import_react.useState)("sim");
	const [view, setView] = (0, import_react.useState)("simple");
	const [observe, setObserve] = (0, import_react.useState)("replay");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "執行模擬"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: "九站流程"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: "同一條合約審查，用標準九站走一遍。讓外行看見它正在做什麼，而不是一串聊天氣泡。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: [
							["sim", "模擬"],
							["layout", "布局"],
							["rules", "元件與規則"],
							["script", "Demo 劇本"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPage(id),
							className: cn("min-h-11 shrink-0 rounded-md px-4 text-sm", page === id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
							children: label
						}, id))
					})
				]
			}),
			page === "sim" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimPanel, {
				view,
				setView,
				observe,
				setObserve
			}) : null,
			page === "layout" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutPanel, {}) : null,
			page === "rules" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RulesPanel, {}) : null,
			page === "script" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScriptPanel, { view }) : null
		]
	});
}
function SimPanel({ view, setView, observe, setObserve }) {
	const t = useApp((s) => s.t);
	const fork = useApp((s) => s.fork);
	const playing = useApp((s) => s.playing);
	const play = useApp((s) => s.play);
	const pause = useApp((s) => s.pause);
	const reset = useApp((s) => s.reset);
	const seek = useApp((s) => s.seek);
	const chooseFork = useApp((s) => s.chooseFork);
	const layer = useApp((s) => s.layer);
	const gateOpen = isHumanGateOpenAt(t);
	const beat = (0, import_react.useMemo)(() => beatAt(t, fork), [t, fork]);
	const station = STATIONS.find((s) => s.id === beat.station);
	const event = DEMO_RUN.events.find((e) => e.id === beat.eventId);
	const live = observe === "live";
	const go = (dir) => {
		const n = nextBeat(t, fork, dir);
		if (!n) return;
		if (live && dir === -1) return;
		seek(n.t);
	};
	const jumpStation = (id) => {
		if (live) return;
		const same = beatsFor(fork).filter((b) => b.station === id);
		const upcoming = same.find((b) => b.t >= t - .05) ?? same.at(-1);
		if (upcoming) seek(upcoming.t);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex rounded-md bg-inset p-1",
					children: [
						"simple",
						"research",
						"engineer"
					].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setView(v),
						className: cn("min-h-9 rounded-sm px-3 text-xs", view === v ? "bg-elevated text-fg" : "text-muted"),
						children: VIEW_META[v].label
					}, v))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex rounded-md bg-inset p-1",
					children: ["live", "replay"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setObserve(m),
						className: cn("min-h-9 rounded-sm px-3 font-mono text-xs uppercase tracking-wider", observe === m ? "bg-elevated text-fg" : "text-muted"),
						children: m
					}, m))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted md:ml-auto",
					children: VIEW_META[view].hint
				})
			]
		}),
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
						"aria-label": "上一步",
						disabled: live,
						onClick: () => go(-1),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "下一步",
						onClick: () => go(1),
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
						children: [
							t.toFixed(1),
							"s · 第 ",
							beat.loop,
							" 圈"
						]
					}),
					gateOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 text-xs text-warn",
						children: "等待人類"
					}) : null,
					live ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 font-mono text-[10px] uppercase text-accent",
						children: "live"
					}) : null
				]
			}), live ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-11 flex-1 rounded-md bg-inset",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-md bg-accent/30",
					style: { width: `${Math.min(100, t / 38 * 100)}%` }
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "range",
				min: 0,
				max: 38,
				step: .1,
				value: t,
				"aria-label": "時間軸",
				onChange: (e) => seek(Number(e.target.value)),
				className: "h-11 w-full accent-accent md:flex-1"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pipeline, {
			current: beat.station,
			loop: beat.loop,
			t,
			fork,
			live,
			onJump: jumpStation,
			view
		}),
		gateOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HumanGate, {
			layer,
			onChoose: chooseFork,
			compact: true
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "min-w-0 border-b border-line px-4 py-6 md:px-10 lg:border-b-0 lg:border-r",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: [
							station.n,
							". ",
							station.title,
							" · ",
							beat.actor
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-2xl tracking-tight",
						children: beat.headline[view]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-2xl text-sm leading-relaxed text-muted",
						children: beat.now[view]
					}),
					view !== "simple" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 max-w-2xl text-sm text-muted",
						children: ["圖像：", station.visual]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-6 grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "該顯示"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm",
							children: station.show[view]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "該隱藏"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm text-muted",
							children: station.hide[view]
						})] })]
					}),
					view === "engineer" && event ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 font-mono text-[11px] text-steel",
						children: [
							event.id,
							" · ",
							event.kind,
							event.tokens ? ` · tok ${event.tokens.in}/${event.tokens.out}` : "",
							event.latencyMs ? ` · ${event.latencyMs}ms` : "",
							event.toolId ? ` · ${event.toolId}` : ""
						]
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "min-w-0 px-4 py-6 md:px-10",
				children: beat.why ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("rounded-xl p-5 hairline", beat.why.kind === "hitl" || beat.why.kind === "stuck" ? "border-warn/40" : "bg-surface"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: WHY_KINDS.find((w) => w.id === beat.why?.kind)?.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 font-display text-xl",
							children: beat.why.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed",
							children: beat.why.body[view]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-surface p-5 hairline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
							children: "圖像語言"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-xl",
							children: station.glyph
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed",
							children: station.visual
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm text-muted",
							children: [
								"用",
								station.layout,
								"表示。"
							]
						})
					]
				})
			})]
		})
	] });
}
function Pipeline({ current, loop, t, fork, live, onJump, view }) {
	const revealed = new Set(beatsFor(fork).filter((b) => b.t <= t + .05).map((b) => b.station));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "grid grid-cols-3 gap-2 border-b border-line px-4 py-5 md:grid-cols-9 md:px-10",
		children: STATIONS.map((s, i) => {
			const active = s.id === current;
			const done = revealed.has(s.id) && !active;
			const future = !revealed.has(s.id);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: live && future,
				onClick: () => onJump(s.id),
				className: cn("flex min-h-16 w-full flex-col items-start rounded-lg px-2 py-2 text-left hairline", active && "border-accent bg-elevated", done && "border-ok/40", future && "opacity-40"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-[10px] text-subtle",
					children: [
						s.n,
						i < 8 ? " →" : "",
						active ? ` ·${loop}` : ""
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 text-xs leading-tight md:text-[13px]",
					children: view === "simple" ? s.verb : s.title
				})]
			}) }, s.id);
		})
	});
}
function LayoutPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "頁面布局"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
				children: "上運輸、中脊柱、下當下。不要把時間軸和九站搶同一個視覺焦點——時間軸是運輸，九站才是「它在哪」。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 overflow-hidden rounded-xl bg-surface hairline",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-line px-4 py-3 text-xs text-muted",
						children: "頂欄 · 標題與視圖"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-line px-4 py-3 text-xs text-muted",
						children: "運輸列 · Play Pause Step Live/Replay"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2 border-b border-line p-4 md:grid-cols-9",
						children: STATIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-inset px-2 py-3 text-center font-mono text-[10px]",
							children: [
								s.n,
								" ",
								s.verb
							]
						}, s.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-b border-line px-4 py-8 text-xs text-muted md:col-span-3 md:border-b-0 md:border-r",
							children: "主卡 · 當下站的顯示 / 隱藏 / 人話"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-8 text-xs text-muted md:col-span-2",
							children: "右卡 · 為什麼 / 上下文"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-8 max-w-2xl space-y-3 text-sm leading-relaxed text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "新手：九站用動詞，主卡只留一句，為什麼卡優先於檢查器。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "研究：站名用全稱，顯示櫃子與協定，仍不放 raw JSON。" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "工程：主卡底部加事件 id、tokens、span。檢查器可跳執行畫面。" })
				]
			})
		]
	});
}
function RulesPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "視覺元件"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 space-y-4",
				children: COMPONENTS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: c.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: c.role
				})] }, c.name))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "互動規則"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 space-y-4",
				children: INTERACTIONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] text-accent",
					children: r.when
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: r.rule
				})] }, r.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "狀態切換"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-5 grid gap-4 md:grid-cols-2",
					children: STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg bg-surface p-4 hairline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] text-subtle",
								children: s.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: s.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: s.enter
							})
						]
					}, s.id))
				})]
			})
		]
	});
}
function ScriptPanel({ view }) {
	const fork = useApp((s) => s.fork);
	const seek = useApp((s) => s.seek);
	const t = useApp((s) => s.t);
	const list = beatsFor(fork);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: "Demo 劇本"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm text-muted",
				children: "柏能丟進供應商合約。四個代理走完九站，在第 12 條停下來等你。逐步播放會吸附到這些節拍。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 divide-y divide-line border-y border-line",
				children: list.map((b) => {
					const st = STATIONS.find((s) => s.id === b.station);
					const on = Math.abs(t - b.t) < .2;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => seek(b.t),
						className: cn("flex min-h-14 w-full flex-col gap-1 py-4 text-left md:flex-row md:items-baseline md:gap-4", on ? "text-fg" : "text-muted hover:text-fg"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "w-16 shrink-0 font-mono text-[11px]",
								children: [b.t.toFixed(1), "s"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "w-24 shrink-0 font-mono text-[11px] text-accent",
								children: [
									st.verb,
									" ·",
									b.loop
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm leading-relaxed",
								children: b.headline[view]
							})
						]
					}) }, b.id);
				})
			})
		]
	});
}
function FlowPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowStudio, {});
}
//#endregion
export { FlowPage as component };
