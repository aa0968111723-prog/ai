import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useApp, c as STAGE_META, n as cn, s as DEMO_RUN } from "./router-DOJwx5EX.mjs";
import { t as Button } from "./button-QqHfNWOl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/logic-BGqYmIge.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LOGIC_LAYERS = [
	{
		id: "input",
		no: "01",
		title: "輸入層",
		kicker: "先把世界收進來，還不準開始猜",
		kind: "spine",
		metaphor: "像櫃檯：人把東西放到桌上，系統只負責點收，不負責下結論。",
		plain: "使用者丟出任務的那一瞬間，代理其實什麼都還沒懂。它只是把話、檔案、圖、聲音、以及當下環境（誰在問、現在幾點、用什麼權限）原封不動收進來，並貼上標籤。如果這一步糊掉，後面所有「聰明」都可能是在空地上蓋房子。",
		professional: "Ingress 把異質 payload 正規化成 TaskEnvelope：text、files、media、system context、environment。此層不做語義推斷，只做識別、校驗、授權邊界與可追溯來源（source span）。多模態輸入保留原始 URI 與抽取後的錨點，禁止在 ingress 就把 PDF 變成不可回溯的摘要。",
		viz: "入口漏斗：五條進線（話 / 檔 / 圖聲畫面 / 系統上下文 / 環境）匯成一份任務信封。每條進線顯示「已收 / 缺失 / 無权限」。時間軸第一個膠囊就是它。",
		ui: "任務信封卡、附件清單（可點開原文）、環境徽章（身份、權限、時區）、缺失輸入提示。對應澄鏡執行畫面的「輸入」步驟與多模態研究室的材料對齊。",
		data: "一份信封，而不是一串聊天訊息。附件是一等公民。上下文與環境分開，避免把系統提示詞和使用者意圖混在同一個欄位。",
		schema: `{
  taskId, createdAt, locale,
  actor: { id, role, clearance },
  utterance: { text, audioUri? },
  attachments: [{ id, mime, uri, hash, pages? }],
  system: { policies[], toolsAllowed[], memoryScopes[] },
  env: { tz, channel, device }
}`,
		prev: "沒有上一層。這是主線起點。沒有信封，就沒有執行。",
		next: "把信封交給理解層。理解層可以讀信封，但不准改原始附件。",
		surface: "/run · /multimodal",
		demoKinds: ["input"],
		nodes: [
			{
				id: "in-user",
				title: "使用者輸入",
				plain: "一句話、一個目標。例如：「幫我看這份合約有沒有坑。」",
				pro: "Natural-language goal. 尚非 structured intent。"
			},
			{
				id: "in-file",
				title: "檔案輸入",
				plain: "PDF、表格、郵件。必須能指回第幾頁、哪一段。",
				pro: "File URI + hash + optional page index. 不可只留檔名。"
			},
			{
				id: "in-media",
				title: "圖像 / 語音 / 畫面",
				plain: "它正在看的那張圖、聽到的那句話、螢幕上的那一格。",
				pro: "Multimodal parts with timestamps / bbox。"
			},
			{
				id: "in-sys",
				title: "系統上下文",
				plain: "公司規定、可用工具、它被允許記得什麼。",
				pro: "Policy set, tool allowlist, memory scope。"
			},
			{
				id: "in-env",
				title: "環境狀態",
				plain: "誰在問、現在什麼場合、權限到哪裡。",
				pro: "Actor, channel, clearance, clock。"
			}
		]
	},
	{
		id: "understand",
		no: "02",
		title: "理解層",
		kicker: "看懂要求，還不是開始做事",
		kind: "spine",
		metaphor: "像櫃台後面的專員：先複誦「你要的是這個嗎」，再決定要不要問清楚。",
		plain: "理解層把「幫我看有沒有坑」翻譯成可檢查的需求：審查什麼、給誰看、什麼叫坑、缺什麼資訊。它也要判斷這件事危不危險、夠不夠清楚。不清楚就該追問，而不是硬猜。理解錯了，後面每一步都會很勤奮地走錯路。",
		professional: "NLU / task framing：intent classification、slot filling、constraint extraction、risk tagging、clarification policy。輸出是 StructuredBrief，不是又一段自然語言。Risk 在這一層只打標籤，不執行拒絕——拒絕屬於安全層。Clarification 是一等狀態：ambiguous → wait_user，而不是 temperature 再高一點。",
		viz: "原文與結構化需求並排。缺口用空槽表示。風險以小標籤出現，不彈大驚嘆號。追問時時間軸暫停在「等人把話說清楚」。",
		ui: "結構化需求卡（目標、對象、約束、成功長什麼樣）、缺口清單、風險徽章、追問草稿。入門層只顯示複誦句；專業層顯示 slot 與 confidence。",
		data: "Brief 必須可被規劃層當輸入。每個 slot 帶來源（哪句話、哪一頁）。confidence 低於閾值就觸發追問，而不是默默填預設值。",
		schema: `{
  goal, stakeholders[],
  slots: [{ name, value, source, confidence }],
  constraints: [{ type, text, source }],
  risks: [{ tag, severity, why }],
  missing: [slotName],
  askUser?: { question, why }
}`,
		prev: "只讀輸入層的信封與原文錨點。",
		next: "Brief 清楚才進規劃。若 askUser 存在，主線停，回到輸入層收回答。",
		surface: "/run",
		demoKinds: ["understand"],
		nodes: [
			{
				id: "un-task",
				title: "任務辨識",
				plain: "這是在「審查合約」，不是在「聊天陪你」。",
				pro: "Task type = contract.review，不是 chitchat。"
			},
			{
				id: "un-intent",
				title: "意圖判斷",
				plain: "要的是風險與兩份摘要，不是改寫全文。",
				pro: "Intent: analyze + dual-audience brief。"
			},
			{
				id: "un-struct",
				title: "結構化需求",
				plain: "把口語拆成：審查對象、交付物、截止日期、給誰。",
				pro: "Slot filling with source spans。"
			},
			{
				id: "un-risk",
				title: "風險判斷",
				plain: "這題碰法律與用印，不能當普通問答。",
				pro: "Severity tag, not yet a gate decision。"
			},
			{
				id: "un-ask",
				title: "是否追問",
				plain: "缺的東西能問就問。猜對是運氣，問清楚是責任。",
				pro: "Clarification policy if missing ∩ material。"
			}
		]
	},
	{
		id: "plan",
		no: "03",
		title: "規劃層",
		kicker: "把大問題拆到能被檢查、能被停",
		kind: "spine",
		metaphor: "像工頭排工：誰做、用什麼工具、哪一步必須人簽名，先寫在板上。",
		plain: "規劃不是為了看起來專業，是為了每一步都能被指認。它決定要不要分工、要不要叫工具、哪裡必須等人。沒有計畫的代理會直接生成一段漂亮的話——錯了你只能怪「AI 不好」。有計畫，你才能說：錯在第三步。",
		professional: "Planner 產出 PlanGraph：sequence / parallel / conditional。Tool-selection policy（allowlist ∩ capability ∩ cost）。Multi-agent fan-out 當且僅當責任邊界不同。HITL predicate 在計畫裡就寫死（例如 risk≥high），不是執行到一半才良心發現。計畫是可重規劃的，不是一次拍板。",
		viz: "計畫圖：步驟膠囊 + 條件分支（要不要多人、要不要人簽）。被選中的工具以港口圖示掛在步驟旁。未選工具保持暗。",
		ui: "可摺疊計畫條、步驟依賴、工具選擇理由、人類閘門預告。對應執行畫面的規劃膠囊與圖譜的交接線。",
		data: "Plan 是資料，不是 prompt 裡的條列。每一步有 success criteria。HITL 與 multi-agent 是計畫欄位，不是事後註解。",
		schema: `{
  steps: [{
    id, kind, agent, tool?,
    dependsOn[], success,
    hitl?: predicate,
    parallelGroup?
  }],
  strategy: { tools[], multiAgent, humanGates[] }
}`,
		prev: "吃理解層的 Brief。Brief 不穩，計畫就是空中樓閣。",
		next: "把步驟交給執行層。執行失敗可回到這一層重規劃。",
		surface: "/run · /graph",
		demoKinds: ["plan"],
		nodes: [
			{
				id: "pl-split",
				title: "任務切分",
				plain: "先讀原文，再查規定，再分給法務與業務。",
				pro: "Decompose by skill boundary, not by sentence count。"
			},
			{
				id: "pl-steps",
				title: "步驟生成",
				plain: "每一步都寫得出「做完會長什麼樣」。",
				pro: "Step + success criteria + dependencies。"
			},
			{
				id: "pl-tool",
				title: "工具選擇策略",
				plain: "讀 PDF 用文件工具，不靠模型假裝看過。",
				pro: "Allowlist ∩ capability; 禁止 hallucinated tool。"
			},
			{
				id: "pl-multi",
				title: "是否多代理",
				plain: "兩種標準就兩個腦子，避免揉成一段中庸的話。",
				pro: "Fan-out iff conflicting evaluation criteria。"
			},
			{
				id: "pl-human",
				title: "是否人類確認",
				plain: "高風險、不可逆、與政策衝突：計畫裡先把閘門畫上。",
				pro: "HITL predicate declared before dispatch。"
			}
		]
	},
	{
		id: "execute",
		no: "04",
		title: "執行層",
		kicker: "真正去碰世界：說話、呼叫、接收、再決定",
		kind: "spine",
		metaphor: "像廚房：菜單是計畫，這裡才開火。火候不夠就換鍋，而不是假裝菜好了。",
		plain: "執行層才開始動手：模型可能先想一段，接著呼叫工具，拿回真實結果，更新「現在走到哪」，然後決定要不要重試、換工具、或回到規劃。外行最容易以為執行＝回答。其實回答只是執行偶爾的產物；更多時候它是在問工具、等結果、改步驟。",
		professional: "Act–Observe 迴圈。Model token generation 與 tool invocation 分開記帳。Tool call 走 MCP（schema、args、result、error）。State update 寫入 working memory。Recovery policy：retry / fallback tool / replan / escalate。禁止把 tool error 平滑成自然語言成功。",
		viz: "執行迴圈：模型 → 工具港口 → 結果貨物 → 狀態燈 →（重試 / 換工具 / 回規劃）。失敗用另一種邊，不要用同一條成功箭頭。",
		ui: "工具呼叫檢查器（參數預設折疊）、結果卡、重試計數、目前步驟燈。對應觀測台與執行時間軸的 tool 膠囊。",
		data: "每一次呼叫都是事件：開始、結束、錯誤。狀態是顯式的 stepId + status，不是隱含在對話裡。",
		schema: `{
  runId, stepId, status,
  model?: { in, out, latencyMs },
  tool?: { name, server, args, result, error, retries },
  next: "continue" | "retry" | "switch_tool" | "replan" | "escalate"
}`,
		prev: "執行計畫中的下一步。沒有 stepId 不准亂跑。",
		next: "結果進觀察：夠了就往輸出；不夠就記憶檢索或重規劃；危險就進安全層。",
		surface: "/run · /observatory",
		demoKinds: ["tool", "reason"],
		nodes: [
			{
				id: "ex-model",
				title: "模型回應",
				plain: "它在腦子裡想。想，還不是事實。",
				pro: "Completion bounded by step schema, not free chat。"
			},
			{
				id: "ex-tool",
				title: "工具呼叫",
				plain: "離開想像，去碰檔案、資料庫、網路。",
				pro: "MCP tools/call with typed args。"
			},
			{
				id: "ex-recv",
				title: "結果接收",
				plain: "把工具回來的東西當貨物點收，包括空結果。",
				pro: "Result | Error | Empty 都是合法觀察。"
			},
			{
				id: "ex-state",
				title: "狀態更新",
				plain: "記下：這一步做完了沒、拿到什麼。",
				pro: "Working-memory patch, monotonic event log。"
			},
			{
				id: "ex-re",
				title: "再規劃 / 重試 / 換工具",
				plain: "不行就換方法。假裝成功是最糟的執行。",
				pro: "Recovery policy, bounded retries, then replan。"
			}
		]
	},
	{
		id: "memory",
		no: "05",
		title: "記憶層",
		kicker: "記得什麼、從哪裡來、會不會教壞下一次",
		kind: "loop",
		metaphor: "像事務所的檔案櫃：桌上是正在辦的、櫃子裡是舊案與規定、抽屜裡是做法。",
		plain: "記憶讓代理不像每天第一天上班。短期是這一輪對話，工作記憶是這一刻拿在手上的條款，長期是公司政策與舊案，偏好是這個人喜歡怎麼被彙報，檔案知識是那份 PDF 本身。讀錯會讓它引用不存在的規定；寫錯會讓下次把例外當成慣例。",
		professional: "Stores：session / working / episodic / semantic / preference / file / task。Retrieve 必須帶 store、query、score、source。Write-back 有治理：exception 不得 generalize 成 SOP。Memory 是執行的讀寫面，不是聊天視窗的捲動歷史。",
		viz: "事務所地圖：桌是短時、牆是規定、櫃是舊案、架是原件、抽屜是偏好。讀＝點亮，寫＝另一色。與時間軸同步。例外寫入要打「禁止推廣」戳。",
		ui: "記憶腦、讀寫事件側欄、來源預覽。入門層只說「它去問了公司規定」；專業層顯示鍵、分數、衝突。",
		data: "每筆記憶有 store、來源、寫入原因。檢索結果是 hits[]，不是一段「根據我的記憶」。",
		schema: `{
  store: "session"|"working"|"episodic"|"semantic"|"preference"|"file"|"task",
  op: "read"|"write"|"update",
  key, value, source, score?,
  governance?: { doNotGeneralize }
}`,
		prev: "理解與規劃會讀記憶；執行中隨時讀寫工作記憶。",
		next: "寫回的內容會成為下一次理解與規劃的輸入。治理失敗會污染未來。",
		surface: "/memory",
		demoKinds: ["memory"],
		nodes: [
			{
				id: "m-short",
				title: "短期上下文",
				plain: "這一輪還講過什麼。關掉可能就沒了。",
				pro: "Session / scratch context window。"
			},
			{
				id: "m-work",
				title: "工作記憶",
				plain: "這一刻拿在手上的：任務、第 12 條草稿理解。",
				pro: "Working memory, task-scoped, ephemeral。"
			},
			{
				id: "m-long",
				title: "長期記憶",
				plain: "舊案與被當成真的事實。",
				pro: "Episodic + semantic stores。"
			},
			{
				id: "m-pref",
				title: "偏好記憶",
				plain: "這個人要雙語摘要、不要術語牆。",
				pro: "Per-actor preference, not policy。"
			},
			{
				id: "m-file",
				title: "檔案知識",
				plain: "合約原文，不是模型對合約的印象。",
				pro: "Corpus / chunk store with spans。"
			},
			{
				id: "m-rw",
				title: "檢索與寫回",
				plain: "問櫃子、再把這次學到的放回去。放錯會害下次。",
				pro: "Retrieve + governed write-back。"
			}
		]
	},
	{
		id: "collab",
		no: "06",
		title: "協作層",
		kicker: "不同腦子、不同責任，衝突要被看見",
		kind: "loop",
		metaphor: "像專案小組：不是一個人 simultaneous 扮演所有角色，而是把活遞給對的人，再收回來對齊。",
		plain: "當一件事有兩種標準（法務能不能過、業務還做不做），就不該塞進同一個嘴巴。協作層負責分工、交接、把結果送回、以及當兩邊打架時找人仲裁。如果只有一個代理，衝突會被平滑成一段聽起來很合理的中庸文字。",
		professional: "A2A：Task.send 帶契約（目標、限制、共享錨點）。Handoff 不可丟失 span。Return 必須對得上任務契約。Arbitration 在衝突時升級，而不是用 aggregator prompt 和稀泥。驗證者代理可只做 check，不做 generate。",
		viz: "圖譜：代理節點、交接邊、衝突邊用另一種線。時間軸上交接是跨泳道的弧。仲裁顯示為匯流點。",
		ui: "代理圖譜、交接單（給了什麼、不准改什麼）、衝突卡、回傳對照。對應澄鏡圖譜頁。",
		data: "Handoff 是帶 envelope 的訊息，不是「請你也看看」。衝突是一等事件。",
		schema: `{
  from, to, contract: { goal, constraints, artifacts[] },
  payload, return?: { status, artifacts[], dissent? },
  conflict?: { kind, parties[], escalateTo }
}`,
		prev: "規劃層決定要不要 fan-out。執行層在各代理內部發生。",
		next: "回傳匯入規劃/執行；衝突升級到安全層等人。",
		surface: "/graph · /observatory",
		demoKinds: ["handoff"],
		nodes: [
			{
				id: "c-div",
				title: "多代理分工",
				plain: "誰看法律、誰看價錢，先講清楚。",
				pro: "Role + skill + evaluation criteria。"
			},
			{
				id: "c-hand",
				title: "Agent handoff",
				plain: "把已讀材料連同「不准改原文」一起交出去。",
				pro: "A2A task envelope with artifact URIs。"
			},
			{
				id: "c-ret",
				title: "任務回傳",
				plain: "交回來的必須對得上當初拜託的事。",
				pro: "Return matches contract or is explicit dissent。"
			},
			{
				id: "c-arb",
				title: "仲裁 / 驗證",
				plain: "兩邊打架時，不讓模型私自選邊。",
				pro: "Escalate; optional verifier agent。"
			}
		]
	},
	{
		id: "safety",
		no: "07",
		title: "安全與人類介入層",
		kicker: "該停的時候停，而且停在畫面上",
		kind: "loop",
		metaphor: "像金庫門：不是所有抽屜都能自己開。高風險要兩把鑰匙，其中一把在人身上。",
		plain: "權限決定它碰不碰得了這個工具。敏感操作（用印、匯款、接受無限責任）不能自動。人類批准是產品決策，不是工程開關。風險太高就中止，而不是婉轉地繼續。所有決定都要留痕，會議結束後還能指認是誰按的。",
		professional: "Policy engine + capability tokens。Sensitive actions 走 gate：blocking, timeout, audit。Human decision 寫回 fork id。Abort 是終態，不是 error toast。Trace 包含 actor、reason、policy id。澄清問句（理解層）與批准閘門（本層）不可混成同一個「問你一下」。",
		viz: "時間軸強制暫停的閘門帶。三種決定通向分叉。中止是紅色終點，不是灰色失敗。審計條可展開。",
		ui: "人類閘門卡（入門語言的後果）、允許/拒絕/改寫、權限不足空態、追溯紀錄。對應執行畫面 HITL 與重播比較。",
		data: "Gate 是 blocking 事件。決策是 fork 的原因，必須進情節記憶且標治理旗標。",
		schema: `{
  gateId, policyId, blocking: true,
  question, options[],
  decision?: { actor, choice, at, rationale },
  abort?: { reason, policyId }
}`,
		prev: "理解層打風險標籤；規劃層預埋閘門；執行與協作在衝突時升級到這裡。",
		next: "批准 → 回到執行/規劃。拒絕 → 輸出層改寫為中止說明。例外接受 → 記憶層寫「禁止推廣」。",
		surface: "/run · /replay",
		demoKinds: ["human"],
		nodes: [
			{
				id: "s-perm",
				title: "權限",
				plain: "它被允許碰哪些工具、看哪些記憶。",
				pro: "Capability tokens / allowlist。"
			},
			{
				id: "s-sens",
				title: "敏感操作",
				plain: "用印、給錢、接受免責：不是普通一步。",
				pro: "Action class = irreversible | legal | financial。"
			},
			{
				id: "s-app",
				title: "人類批准",
				plain: "時間軸停住，用你聽得懂的話問你。",
				pro: "Blocking HITL, decision forks the run。"
			},
			{
				id: "s-abort",
				title: "風險中止",
				plain: "可以說不。說不也是一種完成。",
				pro: "Terminal abort with policy citation。"
			},
			{
				id: "s-trace",
				title: "可追溯性",
				plain: "誰在何時、依哪條規定、做了哪個決定。",
				pro: "Immutable audit event。"
			}
		]
	},
	{
		id: "output",
		no: "08",
		title: "輸出層",
		kicker: "交出去的不只是一段話，而是可回溯的結果",
		kind: "spine",
		metaphor: "像交付驗收：東西、說明書、施工紀錄一起給，而不是只給漂亮包裝。",
		plain: "最終回答只是輸出的一種。還有產物（兩份摘要、談判清單）、解釋（為什麼這樣、看了哪一頁）、以及執行紀錄（它走了哪條路）。沒有紀錄的漂亮答案，無法被研究、無法被教、無法在會議上指認。",
		professional: "Emit bundle：answer、artifacts[]、explanations grounded in spans、trace pointer。評測綁在 trace 上，不綁在文筆。對不同受眾可有 view，但同源。禁止輸出層「事後編造」沒有發生過的步驟。",
		viz: "交付桌：回答、檔案、解釋錨點、軌跡縮圖。分叉後兩份交付並排，差異高亮在過程而非修辭。",
		ui: "雙受眾產出卡、原文錨點連結、軌跡摘要、評測條。對應執行畫面最後的 output 與重播比較。",
		data: "Output 指向 traceId。每個論斷可回到 eventId / span。Artifacts 有類型與受眾。",
		schema: `{
  answer, audienceViews[],
  artifacts: [{ type, uri, audience }],
  explanations: [{ claim, eventId, span }],
  traceId, eval?: { coverage, compliance }
}`,
		prev: "執行認為目標達成，或安全層決定中止，才進入輸出。",
		next: "沒有下一層。產出會寫回記憶，成為下一次輸入層的世界。",
		surface: "/run · /replay",
		demoKinds: ["output"],
		nodes: [
			{
				id: "o-ans",
				title: "最終回答",
				plain: "給人看的結論。必須能往回走。",
				pro: "Grounded answer, not free prose。"
			},
			{
				id: "o-art",
				title: "產物",
				plain: "摘要檔、談判清單、紅線意圖。",
				pro: "Typed artifacts per audience。"
			},
			{
				id: "o-exp",
				title: "解釋資訊",
				plain: "為什麼、看了哪一頁、依哪條政策。",
				pro: "Claim → event / span pointers。"
			},
			{
				id: "o-log",
				title: "執行紀錄",
				plain: "整條路。沒有它，前面七層都白做。",
				pro: "Immutable trace, eval hooks。"
			}
		]
	}
];
var LOGIC_TREE = {
	name: "代理一次執行",
	children: LOGIC_LAYERS.map((l) => ({
		name: `${l.no} ${l.title}`,
		kind: l.kind,
		children: l.nodes.map((n) => ({ name: n.title }))
	}))
};
var FLOW = {
	nodes: [
		{
			id: "recv",
			label: "收到任務",
			x: 24,
			y: 28,
			layer: "input"
		},
		{
			id: "pack",
			label: "收齊輸入",
			x: 204,
			y: 28,
			layer: "input"
		},
		{
			id: "brief",
			label: "理解 / 結構化",
			x: 384,
			y: 28,
			layer: "understand"
		},
		{
			id: "plan",
			label: "生成計畫",
			x: 564,
			y: 28,
			layer: "plan"
		},
		{
			id: "act",
			label: "執行一步",
			x: 744,
			y: 28,
			layer: "execute"
		},
		{
			id: "obs",
			label: "觀察結果",
			x: 924,
			y: 28,
			layer: "execute"
		},
		{
			id: "out",
			label: "輸出交付",
			x: 1104,
			y: 28,
			layer: "output"
		},
		{
			id: "ask",
			label: "追問使用者",
			x: 384,
			y: 168,
			layer: "understand"
		},
		{
			id: "fan",
			label: "多代理交接",
			x: 564,
			y: 168,
			layer: "collab"
		},
		{
			id: "gate",
			label: "人類閘門",
			x: 744,
			y: 168,
			layer: "safety"
		},
		{
			id: "mem",
			label: "記憶讀寫",
			x: 924,
			y: 168,
			layer: "memory"
		},
		{
			id: "abort",
			label: "中止",
			x: 1104,
			y: 168,
			layer: "safety"
		}
	],
	edges: [
		{
			from: "recv",
			to: "pack",
			label: ""
		},
		{
			from: "pack",
			to: "brief",
			label: ""
		},
		{
			from: "brief",
			to: "ask",
			label: "不清楚"
		},
		{
			from: "ask",
			to: "pack",
			label: "補齊"
		},
		{
			from: "brief",
			to: "plan",
			label: "清楚"
		},
		{
			from: "plan",
			to: "fan",
			label: "要分工"
		},
		{
			from: "plan",
			to: "gate",
			label: "要人簽"
		},
		{
			from: "plan",
			to: "act",
			label: "可自動"
		},
		{
			from: "fan",
			to: "act",
			label: "交回"
		},
		{
			from: "fan",
			to: "gate",
			label: "衝突"
		},
		{
			from: "gate",
			to: "act",
			label: "批准"
		},
		{
			from: "gate",
			to: "abort",
			label: "拒絕"
		},
		{
			from: "act",
			to: "obs",
			label: ""
		},
		{
			from: "obs",
			to: "act",
			label: "重試"
		},
		{
			from: "obs",
			to: "plan",
			label: "再規劃"
		},
		{
			from: "obs",
			to: "mem",
			label: ""
		},
		{
			from: "mem",
			to: "out",
			label: "達標"
		},
		{
			from: "obs",
			to: "gate",
			label: "新風險"
		},
		{
			from: "obs",
			to: "abort",
			label: "不可恢復"
		}
	]
};
var MACHINE_STATES = [
	{
		id: "idle",
		label: "待命",
		plain: "還沒有任務。",
		pro: "idle",
		layer: "input",
		x: 40,
		y: 80
	},
	{
		id: "ingesting",
		label: "收件",
		plain: "正在點收話與檔案。",
		pro: "ingress",
		layer: "input",
		x: 180,
		y: 80
	},
	{
		id: "interpreting",
		label: "理解",
		plain: "正在把要求說清楚。",
		pro: "frame brief",
		layer: "understand",
		x: 320,
		y: 80
	},
	{
		id: "clarifying",
		label: "追問中",
		plain: "停下來問你。",
		pro: "wait_user",
		layer: "understand",
		x: 320,
		y: 200
	},
	{
		id: "planning",
		label: "規劃",
		plain: "正在排工。",
		pro: "plan graph",
		layer: "plan",
		x: 460,
		y: 80
	},
	{
		id: "collaborating",
		label: "協作",
		plain: "工作在代理之間。",
		pro: "a2a in flight",
		layer: "collab",
		x: 460,
		y: 200
	},
	{
		id: "awaiting_human",
		label: "等人",
		plain: "金庫門開著，等鑰匙。",
		pro: "HITL blocking",
		layer: "safety",
		x: 600,
		y: 200
	},
	{
		id: "acting",
		label: "執行",
		plain: "開火：想或叫工具。",
		pro: "act",
		layer: "execute",
		x: 600,
		y: 80
	},
	{
		id: "observing",
		label: "觀察",
		plain: "看結果夠不夠。",
		pro: "observe",
		layer: "execute",
		x: 740,
		y: 80
	},
	{
		id: "recalling",
		label: "記憶",
		plain: "問櫃子或寫回去。",
		pro: "retrieve/write",
		layer: "memory",
		x: 740,
		y: 200
	},
	{
		id: "replanning",
		label: "重規劃",
		plain: "菜單要改。",
		pro: "replan",
		layer: "plan",
		x: 460,
		y: 320
	},
	{
		id: "composing",
		label: "彙整",
		plain: "把結果收成交付。",
		pro: "compose",
		layer: "output",
		x: 880,
		y: 80
	},
	{
		id: "done",
		label: "完成",
		plain: "東西交出去了。",
		pro: "terminal ok",
		layer: "output",
		terminal: true,
		x: 1020,
		y: 80
	},
	{
		id: "aborted",
		label: "中止",
		plain: "有人說不，或不能再走。",
		pro: "terminal abort",
		layer: "safety",
		terminal: true,
		x: 1020,
		y: 200
	}
];
var MACHINE_EDGES = [
	{
		from: "idle",
		to: "ingesting",
		label: "任務到達"
	},
	{
		from: "ingesting",
		to: "interpreting",
		label: "信封齊"
	},
	{
		from: "interpreting",
		to: "clarifying",
		label: "缺口"
	},
	{
		from: "clarifying",
		to: "interpreting",
		label: "你回答了"
	},
	{
		from: "interpreting",
		to: "planning",
		label: "brief 清楚"
	},
	{
		from: "planning",
		to: "collaborating",
		label: "要分工"
	},
	{
		from: "planning",
		to: "awaiting_human",
		label: "要人簽"
	},
	{
		from: "planning",
		to: "acting",
		label: "可自動"
	},
	{
		from: "collaborating",
		to: "observing",
		label: "交回"
	},
	{
		from: "collaborating",
		to: "awaiting_human",
		label: "衝突"
	},
	{
		from: "awaiting_human",
		to: "acting",
		label: "批准"
	},
	{
		from: "awaiting_human",
		to: "interpreting",
		label: "改需求"
	},
	{
		from: "awaiting_human",
		to: "aborted",
		label: "拒絕"
	},
	{
		from: "acting",
		to: "observing",
		label: "有結果"
	},
	{
		from: "observing",
		to: "acting",
		label: "重試"
	},
	{
		from: "observing",
		to: "replanning",
		label: "換策略"
	},
	{
		from: "observing",
		to: "recalling",
		label: "要記 / 要查"
	},
	{
		from: "observing",
		to: "awaiting_human",
		label: "新風險"
	},
	{
		from: "observing",
		to: "aborted",
		label: "不可恢復"
	},
	{
		from: "replanning",
		to: "acting",
		label: "新計畫"
	},
	{
		from: "recalling",
		to: "observing",
		label: "讀完"
	},
	{
		from: "recalling",
		to: "composing",
		label: "達標可寫"
	},
	{
		from: "observing",
		to: "composing",
		label: "達標"
	},
	{
		from: "composing",
		to: "done",
		label: "交付"
	}
];
var LESSONS = [
	{
		id: "l0",
		layer: "input",
		title: "從一句話開始，不是從聊天開始",
		body: "柏能丟進合約和一句目標。系統此刻還沒「懂」，只是點收。如果省略這一層，後面所有結論都無法指回原文。"
	},
	{
		id: "l1",
		layer: "understand",
		title: "先複誦需求，再決定要不要問",
		body: "「看有沒有坑、給法務與業務各一份摘要」被拆成可檢查的格子。格子空著，就該問，而不是猜。"
	},
	{
		id: "l2",
		layer: "plan",
		title: "拆開，是為了能指認錯誤",
		body: "計畫寫明：先讀、再查政策、再並行、高風險必須等人。這不是流程表演，是讓第三步可以單獨被罵。"
	},
	{
		id: "l3",
		layer: "execute",
		title: "動手＝碰世界，不是發電文",
		body: "pdf.parse 才是「看了第 8 頁」。模型自己說「我看過了」不算執行成功。"
	},
	{
		id: "l4",
		layer: "memory",
		title: "規定是問來的，不是感覺來的",
		body: "LEGAL-04 與 2025 舊案必須被讀取。沒有讀取事件，就不准說「依公司規定」。"
	},
	{
		id: "l5",
		layer: "collab",
		title: "兩種標準，兩個腦子",
		body: "法務與業務並行，是為了讓衝突浮出來。一個代理會把衝突說成平衡。"
	},
	{
		id: "l6",
		layer: "safety",
		title: "閘門是產品，不是彈窗",
		body: "第 12 條牴觸硬政策。時間軸停住。你的選擇會分叉後面的路，並被記下來。"
	},
	{
		id: "l7",
		layer: "output",
		title: "交出去的是結果加路條",
		body: "兩份摘要能被信任，是因為能走回第 8 頁、政策、與你按過的那一個決定。"
	}
];
var LOGIC_INTRO = {
	title: "從一句任務到做完，中間到底經過什麼",
	lead: "把代理當成會跑的流程，而不是會聊天的人。主線是輸入 → 理解 → 規劃 → 執行 → 輸出。記憶、協作、安全不是插入的裝飾，是整段都會進出的迴路。",
	spine: "主線五層保證「這次任務」有開頭有結尾。",
	loop: "三條迴路保證它記得對、分得清、在該停的地方停。"
};
var MODES = [
	{
		id: "walk",
		label: "走讀"
	},
	{
		id: "tree",
		label: "邏輯樹"
	},
	{
		id: "flow",
		label: "流程圖"
	},
	{
		id: "machine",
		label: "狀態機"
	},
	{
		id: "lesson",
		label: "白話教學"
	}
];
function LogicStudio() {
	const [mode, setMode] = (0, import_react.useState)("walk");
	const [active, setActive] = (0, import_react.useState)("input");
	const layer = useApp((s) => s.layer);
	const current = LOGIC_LAYERS.find((l) => l.id === active) ?? LOGIC_LAYERS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "底層邏輯"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: LOGIC_INTRO.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: LOGIC_INTRO.lead
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 max-w-2xl text-sm text-fg",
						children: [
							LOGIC_INTRO.spine,
							" ",
							LOGIC_INTRO.loop
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMode(m.id),
							className: cn("min-h-11 shrink-0 rounded-md px-4 text-sm", mode === m.id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
							children: m.label
						}, m.id))
					})
				]
			}),
			mode === "walk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalkView, {
				current,
				setActive,
				audience: layer
			}) : null,
			mode === "tree" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeView, {
				setActive,
				onOpenWalk: () => setMode("walk")
			}) : null,
			mode === "flow" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowView, {
				active,
				setActive,
				onOpenWalk: () => setMode("walk")
			}) : null,
			mode === "machine" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MachineView, {
				setActive,
				onOpenWalk: () => setMode("walk")
			}) : null,
			mode === "lesson" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonView, {
				setActive,
				onOpenWalk: () => setMode("walk")
			}) : null
		]
	});
}
function WalkView({ current, setActive, audience }) {
	const select = useApp((s) => s.select);
	const demo = (0, import_react.useMemo)(() => DEMO_RUN.events.filter((e) => current.demoKinds.includes(e.kind) && !e.fork), [current]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid lg:grid-cols-[220px_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "flex gap-1 overflow-x-auto border-b border-line p-3 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r",
			children: LOGIC_LAYERS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setActive(l.id),
				className: cn("min-h-11 shrink-0 rounded-md px-3 text-left text-sm", current.id === l.id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-[10px] text-subtle",
					children: l.no
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mt-0.5 block",
					children: [l.title, l.kind === "loop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 font-mono text-[9px] uppercase tracking-wider text-accent",
						children: "迴路"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 font-mono text-[9px] uppercase tracking-wider text-subtle",
						children: "主線"
					})]
				})]
			}, l.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "px-4 py-8 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-[10px] uppercase tracking-[0.2em] text-subtle",
					children: [
						current.kind === "spine" ? "主線" : "迴路",
						" · ",
						current.kicker
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-2xl md:text-3xl",
					children: current.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl rounded-xl bg-paper px-5 py-4 text-sm leading-relaxed text-ink",
					children: current.metaphor
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "白話解釋",
					body: current.plain,
					emphasize: audience === "beginner"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "專業解釋",
					body: current.professional,
					emphasize: audience === "pro",
					fold: audience === "beginner"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "視覺化建議",
					body: current.viz,
					emphasize: audience === "semi"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "前端元件建議",
					body: current.ui,
					emphasize: audience === "semi"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "資料結構建議",
					body: current.data,
					emphasize: audience === "pro",
					fold: audience === "beginner"
				}),
				audience !== "beginner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-3 overflow-x-auto rounded-md bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel",
					children: current.schema
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-subtle",
					children: "切到半專業或專業層，看這層的資料欄位。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-surface p-5 hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] uppercase tracking-wider text-subtle",
							children: "與上一層"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed",
							children: current.prev
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-surface p-5 hairline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] uppercase tracking-wider text-subtle",
							children: "與下一層"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed",
							children: current.next
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-10 font-display text-xl",
					children: "這一層裡面"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-3",
					children: current.nodes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t border-line pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-medium",
								children: n.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-relaxed text-muted",
								children: audience === "pro" ? n.pro : n.plain
							}),
							audience === "semi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-subtle",
								children: n.pro
							}) : null
						]
					}, n.id))
				}),
				demo.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] uppercase tracking-wider text-subtle",
							children: "合約審查示範裡的這一層"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 divide-y divide-line border-y border-line",
							children: demo.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/run",
								onClick: () => select(e.id),
								className: "flex min-h-12 items-center justify-between gap-3 py-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									STAGE_META[e.kind].label,
									" · ",
									e.title[audience]
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-xs text-muted",
									children: [e.t.toFixed(1), "s"]
								})]
							}) }, e.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs text-subtle",
							children: ["會跳到執行畫面，並停在對應步驟。畫面：", current.surface]
						})
					]
				}) : null
			]
		})]
	});
}
function Section({ title, body, emphasize, fold }) {
	if (fold) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		className: "mt-6 rounded-md bg-inset px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
			className: "cursor-pointer text-[10px] uppercase tracking-[0.16em] text-subtle",
			children: [title, "（此層預設折疊）"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-muted",
			children: body
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-[10px] uppercase tracking-[0.16em] text-subtle",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("mt-2 max-w-2xl text-sm leading-relaxed", emphasize ? "text-fg" : "text-muted"),
			children: body
		})]
	});
}
function TreeView({ setActive, onOpenWalk }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-2xl text-sm text-muted",
			children: "主線五層是一次任務的骨架。標了迴路的三層會在骨架上反覆進出，不是插在中間的獨立產品。"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 rounded-xl bg-inset p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-base",
				children: LOGIC_TREE.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-4",
				children: LOGIC_LAYERS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-l border-line pl-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "text-left text-sm",
						onClick: () => {
							setActive(l.id);
							onOpenWalk();
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] text-subtle",
								children: l.no
							}),
							" ",
							l.title,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 font-mono text-[9px] uppercase text-subtle",
								children: l.kind === "loop" ? "迴路" : "主線"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1",
						children: l.nodes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-muted",
							children: n.title
						}, n.id))
					})]
				}, l.id))
			})]
		})]
	});
}
function FlowView({ active, setActive, onOpenWalk }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted",
				children: "適合畫在白板上的版本：主線向右，追問、分工、閘門、記憶在下方。點節點看它屬於哪一層。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 overflow-x-auto rounded-xl bg-inset p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 1280 260",
					className: "h-[280px] w-full min-w-[920px]",
					role: "img",
					"aria-label": "代理執行流程圖",
					children: [FLOW.edges.map((e) => {
						const a = FLOW.nodes.find((n) => n.id === e.from);
						const b = FLOW.nodes.find((n) => n.id === e.to);
						if (!a || !b) return null;
						const x1 = a.x + 70;
						const y1 = a.y + 18;
						const x2 = b.x + 70;
						const y2 = b.y + 18;
						const midX = (x1 + x2) / 2;
						const midY = (y1 + y2) / 2;
						const labelY = y1 === y2 ? midY - 8 : midY;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1,
							y1,
							x2,
							y2,
							className: "stroke-line",
							strokeWidth: "1"
						}), e.label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: midX,
							y: labelY,
							textAnchor: "middle",
							fontSize: "9",
							className: "fill-muted",
							children: e.label
						}) : null] }, `${e.from}-${e.to}-${e.label}`);
					}), FLOW.nodes.map((n) => {
						const on = n.layer === active;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							className: "cursor-pointer",
							onClick: () => setActive(n.layer),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: n.x,
								y: n.y,
								width: 140,
								height: 36,
								rx: 8,
								className: on ? "fill-elevated stroke-accent" : "fill-surface stroke-line",
								strokeWidth: "1.2"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: n.x + 70,
								y: n.y + 23,
								textAnchor: "middle",
								fontSize: "11",
								className: "fill-fg",
								children: n.label
							})]
						}, n.id);
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: () => {
						onOpenWalk();
					},
					children: [
						"閱讀「",
						LOGIC_LAYERS.find((l) => l.id === active)?.title,
						"」"
					]
				})
			})
		]
	});
}
function MachineView({ setActive, onOpenWalk }) {
	const [stateId, setStateId] = (0, import_react.useState)("idle");
	const state = MACHINE_STATES.find((s) => s.id === stateId) ?? MACHINE_STATES[0];
	const outs = MACHINE_EDGES.filter((e) => e.from === stateId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted",
				children: "適合工程對齊的版本：代理任何時刻只處於一個狀態。點狀態看它會接到哪裡。完成與中止都是終態。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 overflow-x-auto rounded-xl bg-inset p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 1160 400",
					className: "h-[320px] w-full min-w-[860px]",
					role: "img",
					"aria-label": "代理狀態機",
					children: [MACHINE_EDGES.map((e) => {
						const a = MACHINE_STATES.find((s) => s.id === e.from);
						const b = MACHINE_STATES.find((s) => s.id === e.to);
						if (!a || !b) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: a.x + 50,
							y1: a.y + 16,
							x2: b.x + 10,
							y2: b.y + 16,
							className: e.from === stateId ? "stroke-accent/70" : "stroke-line",
							strokeWidth: e.from === stateId ? 1.4 : 1
						}, `${e.from}-${e.to}`);
					}), MACHINE_STATES.map((s) => {
						const on = s.id === stateId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							className: "cursor-pointer",
							onClick: () => setStateId(s.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: s.x,
								y: s.y,
								width: 108,
								height: 32,
								rx: s.terminal ? 16 : 8,
								className: on ? "fill-elevated stroke-fg" : "fill-surface stroke-line",
								strokeWidth: on ? 1.5 : 1
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: s.x + 54,
								y: s.y + 21,
								textAnchor: "middle",
								fontSize: "11",
								className: "fill-fg",
								children: s.label
							})]
						}, s.id);
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mt-6 max-w-2xl rounded-xl bg-surface p-5 hairline",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
						children: [
							"狀態 · ",
							state.id,
							state.terminal ? " · 終態" : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-xl",
						children: state.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed",
						children: state.plain
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: state.pro
					}),
					outs.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-1 text-sm text-muted",
						children: outs.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							e.label,
							" → ",
							MACHINE_STATES.find((s) => s.id === e.to)?.label
						] }, e.to))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "沒有下一步。這次執行結束。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => {
								setActive(state.layer);
								onOpenWalk();
							},
							children: "看所屬邏輯層"
						})
					})
				]
			})
		]
	});
}
function LessonView({ setActive, onOpenWalk }) {
	const [step, setStep] = (0, import_react.useState)(0);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const current = LESSONS[step] ?? LESSONS[0];
	const layer = LOGIC_LAYERS.find((l) => l.id === current.layer);
	const copy = async () => {
		const text = [
			"澄鏡 · 代理底層邏輯白話教學",
			"",
			...LESSONS.map((l, i) => `${i + 1}. ${l.title}\n${l.body}`)
		].join("\n\n");
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			setCopied(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-xl text-sm text-muted",
				children: "給完全不懂技術的夥伴。八課對應八層，用同一份合約審查當例子。"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: copy,
				children: copied ? "已複製教學稿" : "複製白話教學稿"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible",
				children: LESSONS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setStep(i),
						className: cn("min-h-11 w-full rounded-md px-3 text-left text-sm", i === step ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[10px] text-subtle",
							children: String(i + 1).padStart(2, "0")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block max-w-[16rem] truncate",
							children: s.title
						})]
					})
				}, s.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl bg-paper p-6 text-ink md:p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.18em] text-subtle",
						children: [
							"第 ",
							step + 1,
							" 課 · ",
							layer?.title
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-2xl md:text-3xl",
						children: current.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-2xl text-base leading-relaxed",
						children: current.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-2xl text-sm leading-relaxed text-subtle",
						children: layer?.metaphor
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-2 sm:flex-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "border-ink/20 text-ink hover:bg-ink/5",
								onClick: () => setStep(Math.max(0, step - 1)),
								disabled: step === 0,
								children: "上一課"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "primary",
								onClick: () => setStep(Math.min(LESSONS.length - 1, step + 1)),
								disabled: step === LESSONS.length - 1,
								children: "下一課"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								className: "text-ink hover:bg-ink/5",
								onClick: () => {
									setActive(current.layer);
									onOpenWalk();
								},
								children: "看這一層規格"
							})
						]
					})
				]
			})]
		})]
	});
}
function LogicPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogicStudio, {});
}
//#endregion
export { LogicPage as component };
