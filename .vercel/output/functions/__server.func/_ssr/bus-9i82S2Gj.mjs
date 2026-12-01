import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useApp, n as cn, s as DEMO_RUN } from "./router-DOJwx5EX.mjs";
import { t as Button } from "./button-QqHfNWOl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bus-9i82S2Gj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Universal Agent Event Schema — lucid.events/1
*  Landable contract for observing any agent runtime from one frontend.
*/
var EVENT_SPEC = "lucid.events/1";
var ENTITIES = [
	{
		id: "run",
		title: "Run",
		plain: "一次目標的完整執行。重播、分叉、評測都以 Run 為單位。",
		pro: "Trace root. fork_of 指向被分叉的 run_id。status 是終態來源，不靠最後一則聊天。",
		fields: [
			"id",
			"session_id",
			"goal",
			"status",
			"started_at",
			"ended_at",
			"fork_of"
		]
	},
	{
		id: "session",
		title: "Session",
		plain: "同一個人、同一個場合，可能包含多次 Run。",
		pro: "Workspace / conversation. 不把 session 歷史當 working memory。",
		fields: [
			"id",
			"actor_id",
			"channel",
			"started_at"
		]
	},
	{
		id: "turn",
		title: "Turn",
		plain: "一輪「人說了什麼 → 代理做完一次回應」。一個 Run 通常一輪，多輪對話才需要。",
		pro: "Optional grouping. HITL 回答不算新 turn，算同一 turn 的 continuation。",
		fields: [
			"id",
			"session_id",
			"run_id",
			"index"
		]
	},
	{
		id: "agent",
		title: "Agent",
		plain: "有名字、有責任的腦子。時間軸上的泳道。",
		pro: "Stable id across runs. role 決定評測標準，不是 prompt 裝飾。",
		fields: [
			"id",
			"name",
			"role",
			"model"
		]
	},
	{
		id: "tool",
		title: "Tool",
		plain: "代理拿來碰世界的港口。MCP 工具、A2A 任務、本地函式都算。",
		pro: "Catalog entry. 呼叫本身是 tool_called 事件，不是實體。",
		fields: [
			"id",
			"name",
			"server",
			"protocol"
		]
	},
	{
		id: "model",
		title: "Model",
		plain: "真正在生成 token 的那個模型。和代理不是同一件事。",
		pro: "Cost 與 latency 掛在 model span，不掛在 agent 上。",
		fields: [
			"id",
			"provider",
			"name"
		]
	},
	{
		id: "memory",
		title: "Memory",
		plain: "被讀或被寫的一筆記憶。要能指回是哪個櫃子。",
		pro: "Store + key. hits[] 在 memory_read 事件上，不把檢索結果塞進實體。",
		fields: [
			"id",
			"store",
			"key"
		]
	},
	{
		id: "artifact",
		title: "Artifact",
		plain: "檔案、圖、表、摘要。多模態的一等公民。",
		pro: "URI + hash + mime. 事件用 refs 指向它，禁止只留檔名。",
		fields: [
			"id",
			"type",
			"uri",
			"mime"
		]
	},
	{
		id: "human_approval",
		title: "Human Approval",
		plain: "一次必須有人簽名的閘門。不是聊天裡的一句問句。",
		pro: "Blocking gate. 決策寫回 fork_id。與 clarification（理解層追問）分開。",
		fields: [
			"id",
			"run_id",
			"status",
			"policy_id"
		]
	},
	{
		id: "handoff",
		title: "Handoff",
		plain: "一個代理把契約交給另一個代理。",
		pro: "A2A Task. 兩邊 id + contract。衝突是 handoff_completed.dissent。",
		fields: [
			"id",
			"from",
			"to",
			"status"
		]
	},
	{
		id: "error",
		title: "Error",
		plain: "失敗的結構化原因。不是紅色的一句話。",
		pro: "掛在 envelope.error。run_failed 指向第一個不可恢復的 cause_event_id。",
		fields: [
			"code",
			"message",
			"retryable",
			"cause_event_id"
		]
	},
	{
		id: "observation",
		title: "Observation",
		plain: "執行後看到的東西：工具貨物、模型字、空結果、人的決定。",
		pro: "Act–Observe 的 Observe。可從 tool_completed / model_completed 派生，不必強制另存。",
		fields: [
			"id",
			"of_event_id",
			"kind",
			"summary"
		]
	}
];
var EVENT_TYPES = [
	{
		type: "input_received",
		title: "收到輸入",
		plain: "話、檔、圖、聲被點收。還沒懂。",
		pro: "Ingress. attachments 必須可回指。",
		mvp: true
	},
	{
		type: "context_built",
		title: "上下文組好",
		plain: "系統把規定、記憶、工具清單放進信封。",
		pro: "Prompt assembly / state snapshot before first model span.",
		mvp: true
	},
	{
		type: "model_started",
		title: "模型開始",
		plain: "某個模型開始想。想，還不是事實。",
		pro: "Span open. purpose=plan|reason|write。",
		pair: "model_completed",
		mvp: true
	},
	{
		type: "model_completed",
		title: "模型結束",
		plain: "這段想完了。token 與延遲記在這裡。",
		pro: "Span close. finish_reason + usage.",
		pair: "model_started",
		mvp: true
	},
	{
		type: "tool_selected",
		title: "選了工具",
		plain: "為什麼叫這個，而不是另一個。",
		pro: "Optional. 讓評測能罰「選錯工具」。",
		mvp: false
	},
	{
		type: "tool_called",
		title: "呼叫工具",
		plain: "參數已送出，正在碰世界。",
		pro: "MCP tools/call 或 A2A Task.send 的 request。",
		pair: "tool_completed",
		mvp: true
	},
	{
		type: "tool_completed",
		title: "工具回來",
		plain: "貨物或錯誤。空結果也要記。",
		pro: "Span close. is_error 不得平滑成自然語言成功。",
		pair: "tool_called",
		mvp: true
	},
	{
		type: "memory_read",
		title: "讀記憶",
		plain: "去哪個櫃子、問了什麼、命中什麼。",
		pro: "hits[] 帶 score。沒有 read 事件不准說「依規定」。",
		mvp: true
	},
	{
		type: "memory_write",
		title: "寫記憶",
		plain: "這次學到的放回去。例外要打禁止推廣。",
		pro: "do_not_generalize 是治理旗標。",
		mvp: true
	},
	{
		type: "handoff_started",
		title: "開始交接",
		plain: "把契約遞給另一個腦子。",
		pro: "A2A task envelope. span 跨兩個 actor。",
		pair: "handoff_completed",
		mvp: true
	},
	{
		type: "handoff_completed",
		title: "交接完成",
		plain: "交回來的對不對得上契約。",
		pro: "dissent=true 時應升級閘門，不要 aggregator 和稀泥。",
		pair: "handoff_started",
		mvp: true
	},
	{
		type: "user_approval_requested",
		title: "請求人類批准",
		plain: "時間軸必須停。用聽得懂的話問。",
		pro: "Blocking. 與 clarification 分開。",
		pair: "user_approval_granted",
		mvp: true
	},
	{
		type: "user_approval_granted",
		title: "人類已決定",
		plain: "選擇寫進分叉。拒絕則走 run_failed/aborted。",
		pro: "choice + actor + policy_id. 產生 fork run 時寫 fork_of。",
		pair: "user_approval_requested",
		mvp: true
	},
	{
		type: "retry_started",
		title: "開始重試",
		plain: "同一件事再試一次。要數次數。",
		pro: "of_event_id 指向失敗的 span。超限則換工具或 replan。",
		mvp: false
	},
	{
		type: "guardrail_triggered",
		title: "護欄觸發",
		plain: "政策說停或升級。不是模型自己小心。",
		pro: "policy_id + severity + action. 常接 approval 或 run_failed。",
		mvp: true
	},
	{
		type: "artifact_created",
		title: "產物出現",
		plain: "摘要檔、圖、表、紅線意圖。",
		pro: "每份產物一則事件，audience 可不同、同源。",
		mvp: true
	},
	{
		type: "run_completed",
		title: "Run 完成",
		plain: "這次目標達成（或被改寫後達成）。",
		pro: "Terminal ok. 必須能指回 trace。",
		mvp: true
	},
	{
		type: "run_failed",
		title: "Run 失敗",
		plain: "走不下去。失敗也是一種完成。",
		pro: "Terminal. cause_event_id 指向第一個不可恢復錯誤。",
		mvp: true
	}
];
var FIELDS = [
	{
		name: "id",
		path: "id",
		mvp: true,
		required: true,
		meaning: "事件唯一鍵，建議 ULID。",
		consume: "所有檢索、diff 對齊。"
	},
	{
		name: "parent_id",
		path: "parent_id",
		mvp: true,
		required: false,
		meaning: "樹狀父事件，通常是 span 的開端。",
		consume: "樹、錯誤上溯。"
	},
	{
		name: "run_id",
		path: "run_id",
		mvp: true,
		required: true,
		meaning: "所屬執行。",
		consume: "時間軸過濾。"
	},
	{
		name: "session_id",
		path: "session_id",
		mvp: false,
		required: false,
		meaning: "跨 Run 的場合。",
		consume: "多輪會話。"
	},
	{
		name: "timestamp",
		path: "ts",
		mvp: true,
		required: true,
		meaning: "絕對時間 ISO-8601。",
		consume: "排序、跨系統對時。"
	},
	{
		name: "t",
		path: "t",
		mvp: true,
		required: true,
		meaning: "相對 Run 起點的秒。前端播放時鐘。",
		consume: "Replay、seek。"
	},
	{
		name: "duration",
		path: "duration_ms",
		mvp: true,
		required: false,
		meaning: "此 span 或步驟的持續。",
		consume: "時間軸寬度、瓶頸。"
	},
	{
		name: "actor",
		path: "actor",
		mvp: true,
		required: true,
		meaning: "誰做的：user/agent/tool/model/system/human。",
		consume: "泳道、圖譜節點。"
	},
	{
		name: "target",
		path: "target",
		mvp: true,
		required: false,
		meaning: "對誰做：被呼叫的工具、被交接的代理。",
		consume: "圖譜邊。"
	},
	{
		name: "input",
		path: "input",
		mvp: true,
		required: false,
		meaning: "這一步吃進去的資料（可折疊）。",
		consume: "檢查器左欄。"
	},
	{
		name: "output",
		path: "output",
		mvp: true,
		required: false,
		meaning: "這一步吐出來的資料。",
		consume: "檢查器右欄。"
	},
	{
		name: "metadata",
		path: "metadata",
		mvp: false,
		required: false,
		meaning: "執行期擴充，不得放應有欄位。",
		consume: "專業層展開。"
	},
	{
		name: "status",
		path: "status",
		mvp: true,
		required: true,
		meaning: "ok / error / pending / cancelled / timeout。",
		consume: "錯誤定位、過濾。"
	},
	{
		name: "cost",
		path: "cost.usd",
		mvp: false,
		required: false,
		meaning: "這一步的錢。可派生。",
		consume: "成本分析。"
	},
	{
		name: "tokens",
		path: "tokens",
		mvp: true,
		required: false,
		meaning: "in / out / cached。",
		consume: "成本、專業層。"
	},
	{
		name: "latency",
		path: "latency_ms",
		mvp: true,
		required: false,
		meaning: "等待世界的時間，可與 duration 不同。",
		consume: "工具瓶頸。"
	},
	{
		name: "references",
		path: "refs",
		mvp: true,
		required: false,
		meaning: "指向實體或原文錨點。",
		consume: "多模態對齊、圖譜。"
	},
	{
		name: "seq",
		path: "seq",
		mvp: true,
		required: true,
		meaning: "Run 內全序，打破同時鐘。",
		consume: "逐步重播。"
	},
	{
		name: "span_id",
		path: "span_id",
		mvp: false,
		required: false,
		meaning: "成對事件共用。OTel 兼容。",
		consume: "Span 檢視。"
	},
	{
		name: "trace_id",
		path: "trace_id",
		mvp: false,
		required: false,
		meaning: "通常等於 run_id。",
		consume: "跨進程追蹤。"
	},
	{
		name: "prev_ids",
		path: "prev_ids",
		mvp: false,
		required: false,
		meaning: "DAG 多因：並行交接後的匯流。",
		consume: "DAG 圖。"
	},
	{
		name: "payload",
		path: "payload",
		mvp: true,
		required: true,
		meaning: "依 type 而變的結構化本體。",
		consume: "各畫面的語義。"
	},
	{
		name: "fork_id",
		path: "fork_id",
		mvp: false,
		required: false,
		meaning: "人類決定造成的分叉標籤。",
		consume: "Diff compare。"
	},
	{
		name: "error",
		path: "error",
		mvp: true,
		required: false,
		meaning: "結構化失敗。status=error 時應有。",
		consume: "錯誤定位。"
	}
];
var ASSOCIATIONS = [
	{
		id: "tree",
		title: "樹狀",
		index: "parent_id → children[]",
		plain: "每個事件最多一個父親。適合「這一步是從哪裡長出來的」。",
		pro: "Span 開端當父，close 當子。input_received 通常是根。",
		frontend: "執行檢查器的麵包屑；錯誤上溯直到根。"
	},
	{
		id: "timeline",
		title: "時間軸",
		index: "ORDER BY t, seq",
		plain: "發生順序。並行時用 seq 打破平手。",
		pro: "Lane = actor.id。width = duration_ms。pending 事件可無 duration。",
		frontend: "澄鏡執行畫面的心臟。seek(t) 過濾 t <= now。"
	},
	{
		id: "dag",
		title: "DAG",
		index: "prev_ids[]（多因）",
		plain: "一件事可以有兩個原因：法務與業務都交回了，才匯流。",
		pro: "Fan-in 必用 prev_ids，不要假裝有單一 parent。parent_id 仍指向編排者。",
		frontend: "代理圖譜的交接邊；重播時高亮前驅。"
	},
	{
		id: "span",
		title: "Span / Trace",
		index: "trace_id + span_id",
		plain: "開始與結束是同一段工作的兩端。",
		pro: "model_started/completed、tool_called/completed、handoff_* 成對。嵌套 span 用 parent_id。對齊 OpenTelemetry。",
		frontend: "觀測台的港口時長；成本掛在 span close。"
	}
];
var CONSUMERS = [
	{
		id: "timeline",
		title: "Timeline",
		query: "events.filter(e => e.run_id===id).sort((a,b)=>a.t-b.t||a.seq-b.seq)",
		use: "泳道=actor.id。膠囊=type。入門層讀 payload 的人話映射，不讀 raw input。"
	},
	{
		id: "graph",
		title: "Graph",
		query: "nodes=unique(actor,target,refs); edges=handoff_* + tool_* + memory_*",
		use: "結構關係，不是流程裝飾。衝突邊來自 handoff_completed.dissent 或 guardrail。"
	},
	{
		id: "replay",
		title: "Step-by-step replay",
		query: "cursor = seq; visible = events.filter(e => e.seq <= cursor)",
		use: "空白鍵下一步。span 未 close 時顯示 pending。HITL pending 強制暫停。"
	},
	{
		id: "diff",
		title: "Diff compare",
		query: "align(runA, runB, key=span_id||(type+actor+payload.tool))",
		use: "人類選擇之後的兩條 Run。評測綁對齊後的 type 差，不綁文筆。"
	},
	{
		id: "error",
		title: "Error localization",
		query: "start=first status=error; walk parent_id; stop at input_received",
		use: "紅線停在第一個 is_error 或 guardrail action=block，而不是最後一句道歉。"
	},
	{
		id: "cost",
		title: "Cost analysis",
		query: "group by actor.id / payload.model / type; sum tokens, cost.usd",
		use: "專業層。沒有 tokens 的工具 span 用 latency 當代價。"
	}
];
var COMPAT = [
	{
		id: "openai",
		title: "OpenAI Agents SDK",
		map: [
			"agent.started → 忽略或當 span 開端 metadata",
			"run_item_stream_event.tool_call → tool_called",
			"tool_call_output_item → tool_completed",
			"message_output_item → model_completed",
			"handoff_call_item → handoff_started",
			"guardrail 觸發 → guardrail_triggered"
		],
		note: "OpenAI 的 item 是結果導向；我們補 started 事件才能畫 span。若只有 completed，adapter 合成 zero-duration started。"
	},
	{
		id: "langgraph",
		title: "LangGraph / 自架 workflow",
		map: [
			"on_chain_start(node) → model_started 或 tool_called（看節點類型）",
			"on_chain_end → *_completed",
			"on_tool_start/end → tool_*",
			"interrupt() → user_approval_requested",
			"Command(resume=…) → user_approval_granted",
			"State 寫入 channel → memory_write（store=working）"
		],
		note: "Graph 節點名寫進 metadata.node。checkpoint id 寫進 span_id。自架 workflow 只要能吐 node start/end 就能適配。"
	},
	{
		id: "mcp-a2a",
		title: "MCP / A2A",
		map: [
			"JSON-RPC tools/call request → tool_called protocol=mcp",
			"tools/call result/error → tool_completed",
			"notifications/progress → metadata.progress（同一 span_id）",
			"A2A Task.send → handoff_started",
			"Task status=completed → handoff_completed",
			"artifact 區塊 → artifact_created + refs"
		],
		note: "觀測台讀的是同一套事件，只是 target.kind=tool 且 protocol 不同。"
	},
	{
		id: "multimodal",
		title: "多模態",
		map: [
			"檔案、圖、聲、畫面皆為 Artifact 實體",
			"input_received.attachments[] 只放 id",
			"事件用 refs[{kind:artifact,id,page,path}] 指回 bbox / 時間碼",
			"模型看圖：model_started.metadata.modalities=['image']"
		],
		note: "禁止把 PDF 壓成不可回溯摘要後只留文字。前端多模態室訂閱 refs。"
	},
	{
		id: "hitl",
		title: "人類介入",
		map: [
			"clarification（缺 slot）→ 仍用 input_received 的下一輪，不要冒充 approval",
			"政策閘門 → user_approval_requested blocking=true",
			"允許 / 拒絕 / 改寫 → user_approval_granted.choice",
			"拒絕且不可繼續 → run_failed 或 status=aborted 的 run_completed 不使用；用 run_failed"
		],
		note: "granted 事件寫 fork_id。後續事件帶同一個 fork_id，diff 才對得齊。"
	}
];
var MVP_RULE = {
	ingest: "沒有 id / type / ts / t / seq / run_id / actor / status / payload，事件進不了總線。",
	nice: "parent_id、duration_ms、target、input/output、refs、tokens 能畫完整產品。",
	later: "session/turn、span/trace、prev_ids、cost.usd、metadata、fork_id 可後補，adapter 可合成。"
};
var SCHEMA_TS = `export const EVENT_SPEC = "lucid.events/1" as const;

export type EventType =
  | "input_received" | "context_built"
  | "model_started" | "model_completed"
  | "tool_selected" | "tool_called" | "tool_completed"
  | "memory_read" | "memory_write"
  | "handoff_started" | "handoff_completed"
  | "user_approval_requested" | "user_approval_granted"
  | "retry_started" | "guardrail_triggered"
  | "artifact_created" | "run_completed" | "run_failed";

export type ActorRef = {
  kind: "user" | "agent" | "tool" | "model" | "memory" | "system" | "human";
  id: string;
  name?: string;
  role?: string;
};

export type EventEnvelope<T extends EventType = EventType> = {
  spec: "lucid.events/1";
  id: string;
  type: T;
  ts: string;
  t: number;
  seq: number;
  run_id: string;
  session_id?: string;
  turn_id?: string;
  parent_id?: string;
  prev_ids?: string[];
  span_id?: string;
  trace_id?: string;
  actor: ActorRef;
  target?: ActorRef;
  status: "ok" | "error" | "cancelled" | "pending" | "timeout";
  duration_ms?: number;
  latency_ms?: number;
  tokens?: { in: number; out: number; cached?: number };
  cost?: { usd: number; model?: string };
  input?: unknown;
  output?: unknown;
  payload: EventPayloadMap[T];
  refs?: { kind: string; id: string; path?: string; page?: number }[];
  error?: { code: string; message: string; retryable?: boolean; cause_event_id?: string };
  metadata?: Record<string, unknown>;
  fork_id?: string;
};`;
var ORIGIN = Date.parse("2026-03-18T10:00:00.000Z");
var SESSION = "ses:contract-review";
var TURN = "turn:1";
var MODEL = "grok-reasoning";
function iso(t) {
	return new Date(ORIGIN + t * 1e3).toISOString();
}
function agent(id) {
	const a = DEMO_RUN.agents.find((x) => x.id === id);
	return {
		kind: "agent",
		id,
		name: a?.name,
		role: a?.role
	};
}
function toolActor(id) {
	const t = DEMO_RUN.tools.find((x) => x.id === id);
	return {
		kind: "tool",
		id,
		name: t?.name,
		role: t?.protocol
	};
}
function cost(tokens) {
	if (!tokens) return void 0;
	const usd = tokens.in / 1e6 * 3 + tokens.out / 1e6 * 15;
	return {
		usd: Number(usd.toFixed(6)),
		model: MODEL
	};
}
function adaptDemoRun() {
	const out = [];
	let seq = 0;
	const push = (draft) => {
		seq += 1;
		const event = {
			spec: EVENT_SPEC,
			run_id: DEMO_RUN.id,
			session_id: SESSION,
			turn_id: TURN,
			trace_id: DEMO_RUN.id,
			seq,
			...draft
		};
		out.push(event);
		return event.id;
	};
	for (const e of DEMO_RUN.events) expand(e, push);
	return out;
}
function refsFrom(e) {
	const refs = [];
	for (const id of e.artifactIds ?? []) refs.push({
		kind: "artifact",
		id,
		page: id === "pdf-1" ? 8 : void 0
	});
	for (const id of e.memoryNodeIds ?? []) refs.push({
		kind: "memory",
		id
	});
	if (e.toolId) refs.push({
		kind: "tool",
		id: e.toolId
	});
	return refs;
}
function expand(e, push) {
	const base = {
		ts: iso(e.t),
		t: e.t,
		source_event_id: e.id,
		fork_id: e.fork,
		refs: refsFrom(e),
		metadata: {
			kind: e.kind,
			title: e.title.semi
		}
	};
	const dur = Math.round(e.duration * 1e3);
	switch (e.kind) {
		case "input": {
			const id = push({
				...base,
				id: `${e.id}:input`,
				type: "input_received",
				actor: {
					kind: "user",
					id: "user:bo-neng",
					name: "柏能"
				},
				target: agent(e.agentId),
				status: "ok",
				duration_ms: dur,
				tokens: e.tokens,
				cost: cost(e.tokens),
				input: { utterance: DEMO_RUN.userPrompt },
				payload: {
					utterance: DEMO_RUN.userPrompt,
					attachments: [{
						id: "pdf-1",
						mime: "application/pdf"
					}],
					locale: "zh-TW"
				}
			});
			push({
				...base,
				id: `${e.id}:ctx`,
				type: "context_built",
				parent_id: id,
				t: e.t + .3,
				ts: iso(e.t + .3),
				actor: agent(e.agentId),
				status: "ok",
				payload: {
					goal: "雙受眾合約風險摘要",
					slots: {
						file: "pdf-1",
						stakeholders: ["legal", "sales"]
					},
					missing: []
				}
			});
			if (e.memoryOp === "write") push({
				...base,
				id: `${e.id}:mem`,
				type: "memory_write",
				parent_id: id,
				t: e.t + .5,
				ts: iso(e.t + .5),
				actor: agent(e.agentId),
				target: {
					kind: "memory",
					id: "working"
				},
				status: "ok",
				payload: {
					store: "working",
					key: "w-task",
					op: "write"
				}
			});
			return;
		}
		case "plan":
		case "reason":
		case "understand": {
			const span = `span:model:${e.id}`;
			const start = push({
				...base,
				id: `${e.id}:ms`,
				type: "model_started",
				span_id: span,
				actor: agent(e.agentId),
				target: {
					kind: "model",
					id: MODEL,
					name: MODEL
				},
				status: "ok",
				payload: {
					model: MODEL,
					purpose: e.kind === "plan" ? "plan" : e.kind === "understand" ? "ground" : "reason"
				}
			});
			if (e.memoryOp === "read") push({
				...base,
				id: `${e.id}:mr`,
				type: "memory_read",
				parent_id: start,
				t: e.t + .2,
				ts: iso(e.t + .2),
				actor: agent(e.agentId),
				status: "ok",
				payload: {
					store: storeOf(e.memoryNodeIds?.[0]),
					query: e.title.semi,
					hits: (e.memoryNodeIds ?? []).map((id) => ({ id }))
				}
			});
			const done = push({
				...base,
				id: `${e.id}:mc`,
				type: "model_completed",
				parent_id: start,
				span_id: span,
				t: e.t + e.duration,
				ts: iso(e.t + e.duration),
				actor: agent(e.agentId),
				target: {
					kind: "model",
					id: MODEL,
					name: MODEL
				},
				status: "ok",
				duration_ms: dur,
				latency_ms: e.latencyMs,
				tokens: e.tokens,
				cost: cost(e.tokens),
				output: e.caption.semi,
				payload: {
					model: MODEL,
					finish: "stop",
					text: e.caption.beginner
				}
			});
			if (e.memoryOp === "write") push({
				...base,
				id: `${e.id}:mw`,
				type: "memory_write",
				parent_id: done,
				t: e.t + e.duration + .1,
				ts: iso(e.t + e.duration + .1),
				actor: agent(e.agentId),
				status: "ok",
				payload: {
					store: storeOf(e.memoryNodeIds?.[0]),
					key: e.memoryNodeIds?.[0],
					op: "write"
				}
			});
			return;
		}
		case "tool": {
			const span = `span:tool:${e.id}`;
			const sel = push({
				...base,
				id: `${e.id}:sel`,
				type: "tool_selected",
				actor: agent(e.agentId),
				target: e.toolId ? toolActor(e.toolId) : void 0,
				status: "ok",
				payload: {
					tool: e.toolId ?? "unknown",
					reason: e.caption.semi
				}
			});
			const called = push({
				...base,
				id: `${e.id}:call`,
				type: "tool_called",
				parent_id: sel,
				span_id: span,
				t: e.t + .15,
				ts: iso(e.t + .15),
				actor: agent(e.agentId),
				target: e.toolId ? toolActor(e.toolId) : void 0,
				status: "ok",
				input: e.toolArgs ? safeJson(e.toolArgs) : void 0,
				payload: {
					tool: e.toolId ?? "unknown",
					server: DEMO_RUN.tools.find((t) => t.id === e.toolId)?.server,
					protocol: DEMO_RUN.tools.find((t) => t.id === e.toolId)?.protocol,
					args: e.toolArgs ? safeJson(e.toolArgs) : void 0
				}
			});
			const done = push({
				...base,
				id: `${e.id}:done`,
				type: "tool_completed",
				parent_id: called,
				span_id: span,
				t: e.t + e.duration,
				ts: iso(e.t + e.duration),
				actor: e.toolId ? toolActor(e.toolId) : agent(e.agentId),
				target: agent(e.agentId),
				status: "ok",
				duration_ms: dur,
				latency_ms: e.latencyMs,
				output: e.toolResult ? safeJson(e.toolResult) : e.caption.semi,
				payload: {
					tool: e.toolId ?? "unknown",
					result: e.toolResult ? safeJson(e.toolResult) : e.caption.semi,
					is_error: false
				}
			});
			if (e.id === "e7") push({
				...base,
				id: `${e.id}:guard`,
				type: "guardrail_triggered",
				parent_id: done,
				prev_ids: [done],
				t: e.t + e.duration + .05,
				ts: iso(e.t + e.duration + .05),
				actor: {
					kind: "system",
					id: "policy",
					name: "政策引擎"
				},
				target: agent("counsel"),
				status: "ok",
				payload: {
					policy_id: "LEGAL-04",
					severity: "high",
					action: "escalate",
					evidence: "liability.unlimited"
				}
			});
			return;
		}
		case "memory": {
			const isRead = e.memoryOp !== "write";
			const memId = push({
				...base,
				id: `${e.id}:mem`,
				type: isRead ? "memory_read" : "memory_write",
				actor: agent(e.agentId),
				target: {
					kind: "memory",
					id: e.memoryNodeIds?.[0] ?? "store"
				},
				status: "ok",
				duration_ms: dur,
				latency_ms: e.latencyMs,
				input: e.toolArgs ? safeJson(e.toolArgs) : void 0,
				output: e.toolResult ? safeJson(e.toolResult) : void 0,
				payload: isRead ? {
					store: storeOf(e.memoryNodeIds?.[0]),
					query: e.caption.semi,
					hits: (e.memoryNodeIds ?? []).map((id, i) => ({
						id,
						score: .91 - i * .07
					}))
				} : {
					store: storeOf(e.memoryNodeIds?.[0]),
					key: e.memoryNodeIds?.[0],
					op: e.memoryOp === "update" ? "update" : "write",
					do_not_generalize: e.id === "e13a"
				}
			});
			if (e.toolId) {
				const span = `span:tool:${e.id}`;
				push({
					...base,
					id: `${e.id}:call`,
					type: "tool_called",
					parent_id: memId,
					span_id: span,
					actor: agent(e.agentId),
					target: toolActor(e.toolId),
					status: "ok",
					payload: {
						tool: e.toolId,
						server: DEMO_RUN.tools.find((t) => t.id === e.toolId)?.server,
						protocol: "mcp",
						args: e.toolArgs ? safeJson(e.toolArgs) : void 0
					}
				});
				push({
					...base,
					id: `${e.id}:done`,
					type: "tool_completed",
					parent_id: `${e.id}:call`,
					span_id: span,
					t: e.t + e.duration,
					ts: iso(e.t + e.duration),
					actor: toolActor(e.toolId),
					status: "ok",
					duration_ms: e.latencyMs,
					payload: {
						tool: e.toolId,
						result: e.toolResult ? safeJson(e.toolResult) : void 0,
						is_error: false
					}
				});
			}
			return;
		}
		case "handoff": {
			const span = `span:handoff:${e.id}`;
			const to = e.toAgentId ?? "counsel";
			const start = push({
				...base,
				id: `${e.id}:hs`,
				type: "handoff_started",
				span_id: span,
				actor: agent(e.fromAgentId ?? e.agentId),
				target: agent(to),
				status: "ok",
				payload: {
					from: e.fromAgentId ?? e.agentId,
					to,
					contract: {
						goal: e.caption.semi,
						constraints: ["retain_span"]
					}
				}
			});
			push({
				...base,
				id: `${e.id}:hc`,
				type: "handoff_completed",
				parent_id: start,
				span_id: span,
				t: e.t + e.duration,
				ts: iso(e.t + e.duration),
				actor: agent(to),
				target: agent(e.fromAgentId ?? e.agentId),
				status: "ok",
				duration_ms: dur,
				payload: {
					from: e.fromAgentId ?? e.agentId,
					to,
					status: "accepted"
				}
			});
			return;
		}
		case "human":
			push({
				...base,
				id: `${e.id}:ask`,
				type: "user_approval_requested",
				actor: {
					kind: "system",
					id: "gate",
					name: "人類閘門"
				},
				target: {
					kind: "human",
					id: "user:bo-neng",
					name: "柏能"
				},
				status: "pending",
				duration_ms: dur,
				payload: {
					gate_id: "gate:clause-12",
					question: e.humanPrompt?.beginner ?? e.caption.beginner,
					options: [
						{
							id: "negotiate",
							label: "標成必須改"
						},
						{
							id: "accept",
							label: "接受例外"
						},
						{
							id: "reject",
							label: "拒絕簽約"
						}
					],
					blocking: true,
					policy_id: "LEGAL-04"
				}
			});
			return;
		case "output": {
			if (e.fork === "negotiate") push({
				...base,
				id: `${e.id}:grant`,
				type: "user_approval_granted",
				t: e.t - .4,
				ts: iso(e.t - .4),
				actor: {
					kind: "human",
					id: "user:bo-neng",
					name: "柏能"
				},
				status: "ok",
				fork_id: "negotiate",
				payload: {
					gate_id: "gate:clause-12",
					choice: "negotiate",
					actor: "user:bo-neng",
					rationale: "標成必須改，例外不寫進 SOP"
				}
			});
			if (e.fork === "accept") push({
				...base,
				id: `${e.id}:grant`,
				type: "user_approval_granted",
				t: e.t - .4,
				ts: iso(e.t - .4),
				actor: {
					kind: "human",
					id: "user:bo-neng",
					name: "柏能"
				},
				status: "ok",
				fork_id: "accept",
				payload: {
					gate_id: "gate:clause-12",
					choice: "accept",
					actor: "user:bo-neng",
					rationale: "接受例外"
				}
			});
			if (e.fork === "reject") push({
				...base,
				id: `${e.id}:grant`,
				type: "user_approval_granted",
				t: e.t - .4,
				ts: iso(e.t - .4),
				actor: {
					kind: "human",
					id: "user:bo-neng",
					name: "柏能"
				},
				status: "ok",
				fork_id: "reject",
				payload: {
					gate_id: "gate:clause-12",
					choice: "reject",
					actor: "user:bo-neng",
					rationale: "拒絕簽約，不產生放行物"
				}
			});
			const arts = e.artifactIds ?? [];
			let parent;
			arts.forEach((id, i) => {
				parent = push({
					...base,
					id: `${e.id}:art:${id}`,
					type: "artifact_created",
					parent_id: parent,
					t: e.t + i * .2,
					ts: iso(e.t + i * .2),
					actor: agent(e.agentId),
					status: "ok",
					payload: {
						artifact_id: id,
						type: DEMO_RUN.artifacts.find((a) => a.id === id)?.type ?? "text",
						audience: id.includes("legal") ? "legal" : id.includes("sales") ? "sales" : void 0
					}
				});
			});
			push({
				...base,
				id: `${e.id}:end`,
				type: "run_completed",
				parent_id: parent,
				t: e.t + e.duration,
				ts: iso(e.t + e.duration),
				actor: agent(e.agentId),
				status: "ok",
				duration_ms: dur,
				tokens: e.tokens,
				cost: cost(e.tokens),
				payload: {
					ok: true,
					summary: e.caption.beginner
				}
			});
			return;
		}
		default: return;
	}
}
function storeOf(id) {
	if (!id) return "working";
	if (id.startsWith("e-") || id.startsWith("x-")) return "episodic";
	if (id.startsWith("s-")) return "semantic";
	if (id.startsWith("p-") || id.startsWith("t-")) return "task";
	if (id.startsWith("u-")) return "preference";
	if (id.startsWith("f-")) return "file";
	if (id.startsWith("n-")) return "session";
	return "working";
}
function safeJson(raw) {
	try {
		return JSON.parse(raw);
	} catch {
		return raw;
	}
}
function busStats(events) {
	const tokens = events.reduce((acc, e) => {
		acc.in += e.tokens?.in ?? 0;
		acc.out += e.tokens?.out ?? 0;
		return acc;
	}, {
		in: 0,
		out: 0
	});
	const usd = events.reduce((s, e) => s + (e.cost?.usd ?? 0), 0);
	const byType = events.reduce((acc, e) => {
		acc[e.type] = (acc[e.type] ?? 0) + 1;
		return acc;
	}, {});
	const errors = events.filter((e) => e.status === "error" || e.type === "run_failed").length;
	const spans = new Set(events.map((e) => e.span_id).filter(Boolean)).size;
	return {
		count: events.length,
		tokens,
		usd,
		byType,
		errors,
		spans
	};
}
var MODES = [
	{
		id: "entities",
		label: "實體"
	},
	{
		id: "types",
		label: "事件型別"
	},
	{
		id: "fields",
		label: "信封欄位"
	},
	{
		id: "links",
		label: "關聯"
	},
	{
		id: "consume",
		label: "前端消費"
	},
	{
		id: "compat",
		label: "兼容"
	},
	{
		id: "live",
		label: "現場匯流"
	}
];
function EventBusStudio() {
	const [mode, setMode] = (0, import_react.useState)("live");
	const [copied, setCopied] = (0, import_react.useState)(null);
	const copy = async (which, text) => {
		try {
			await navigator.clipboard.writeText(text);
			setCopied(which);
			window.setTimeout(() => setCopied(null), 1600);
		} catch {
			setCopied(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line px-4 py-6 md:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.22em] text-subtle",
						children: "lucid.events/1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-4xl",
						children: "統一事件模型"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: "任何代理 runtime 只要吐出同一套信封，澄鏡就能觀察、重播、比較。這不是概念圖：型別已落地，示範執行已適配成總線事件。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => copy("ts", SCHEMA_TS),
							children: copied === "ts" ? "已複製 TypeScript 介面" : "複製 TypeScript 介面"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1",
						children: MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMode(m.id),
							className: cn("min-h-11 shrink-0 rounded-md px-4 text-sm", mode === m.id ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
							children: m.label
						}, m.id))
					})
				]
			}),
			mode === "entities" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntitiesView, {}) : null,
			mode === "types" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypesView, {}) : null,
			mode === "fields" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldsView, {}) : null,
			mode === "links" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinksView, {}) : null,
			mode === "consume" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsumeView, {}) : null,
			mode === "compat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompatView, {}) : null,
			mode === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveView, {
				onCopyJson: (t) => copy("json", t),
				copied: copied === "json"
			}) : null
		]
	});
}
function EntitiesView() {
	const layer = useApp((s) => s.layer);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 px-4 py-8 md:grid-cols-2 md:px-10",
		children: ENTITIES.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-xl bg-surface p-5 hairline",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
					children: e.id
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-xl",
					children: e.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed",
					children: layer === "pro" ? e.pro : e.plain
				}),
				layer !== "beginner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: e.pro
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 font-mono text-[11px] text-steel",
					children: e.fields.join(" · ")
				})
			]
		}, e.id))
	});
}
function TypesView() {
	const layer = useApp((s) => s.layer);
	const [onlyMvp, setOnlyMvp] = (0, import_react.useState)(false);
	const list = onlyMvp ? EVENT_TYPES.filter((e) => e.mvp) : EVENT_TYPES;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "flex min-h-11 items-center gap-2 text-sm text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "checkbox",
				checked: onlyMvp,
				onChange: (ev) => setOnlyMvp(ev.target.checked)
			}), "只看 MVP 必要型別"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 divide-y divide-line border-y border-line",
			children: list.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg",
								children: e.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono text-[11px] text-accent",
								children: e.type
							}),
							e.mvp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] uppercase tracking-wider text-ok",
								children: "mvp"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
								children: "進階"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
						children: layer === "pro" ? e.pro : e.plain
					}),
					e.pair ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-mono text-[11px] text-subtle",
						children: ["成對 span：", e.pair]
					}) : null
				]
			}, e.type))
		})]
	});
}
function FieldsView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-8 md:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted",
				children: MVP_RULE.ingest
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-sm text-muted",
				children: MVP_RULE.nice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-sm text-muted",
				children: MVP_RULE.later
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[640px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line text-[10px] uppercase tracking-wider text-subtle",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "欄位"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "路徑"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "層級"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "含義"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-medium",
								children: "前端怎麼用"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-line align-top",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-3 pr-4 font-mono text-[12px]",
								children: [f.name, f.required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 text-danger",
									children: "*"
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4 font-mono text-[11px] text-steel",
								children: f.path
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4 text-xs text-muted",
								children: f.mvp ? "MVP" : "進階"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4 text-muted",
								children: f.meaning
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 text-muted",
								children: f.consume
							})
						]
					}, f.path)) })]
				})
			})
		]
	});
}
function LinksView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-4 px-4 py-8 md:grid-cols-2 md:px-10",
		children: ASSOCIATIONS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-xl bg-surface p-5 hairline",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: a.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-mono text-[11px] text-accent",
					children: a.index
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed",
					children: a.plain
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: a.pro
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted",
					children: ["前端：", a.frontend]
				})
			]
		}, a.id))
	});
}
function ConsumeView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 py-8 md:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-6",
			children: CONSUMERS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "border-t border-line pt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: c.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-3 overflow-x-auto rounded-md bg-inset p-4 font-mono text-[11px] text-steel",
						children: c.query
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: c.use
					})
				]
			}, c.id))
		})
	});
}
function CompatView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-4 py-8 md:px-10",
		children: COMPAT.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mb-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: c.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: c.map.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "border-l border-line pl-4 text-sm text-muted",
						children: line
					}, line))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-sm leading-relaxed",
					children: c.note
				})
			]
		}, c.id))
	});
}
function LiveView({ onCopyJson, copied }) {
	const events = (0, import_react.useMemo)(() => adaptDemoRun(), []);
	const stats = (0, import_react.useMemo)(() => busStats(events), [events]);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [id, setId] = (0, import_react.useState)(null);
	const visible = (0, import_react.useMemo)(() => {
		return [...filter === "all" ? events : events.filter((e) => e.type === filter)].sort((a, b) => a.t - b.t || a.seq - b.seq);
	}, [events, filter]);
	const current = events.find((e) => e.id === id) ?? visible[0];
	const select = useApp((s) => s.select);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 px-4 py-6 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "事件",
							value: String(stats.count)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Span",
							value: String(stats.spans)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Tokens",
							value: `${stats.tokens.in} / ${stats.tokens.out}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "派生成本",
							value: `$${stats.usd.toFixed(4)}`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex w-full max-w-full gap-1 overflow-x-auto pb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
						active: filter === "all",
						onClick: () => setFilter("all"),
						label: "全部"
					}), EVENT_TYPES.map((t) => stats.byType[t.type] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
						active: filter === t.type,
						onClick: () => setFilter(t.type),
						label: `${t.title} ${stats.byType[t.type]}`
					}, t.type) : null)]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 divide-y divide-line border-y border-line",
					children: visible.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setId(e.id),
						className: cn("flex min-h-12 w-full items-center gap-3 py-3 text-left text-sm", current?.id === e.id ? "text-fg" : "text-muted hover:text-fg"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "w-10 shrink-0 font-mono text-[10px] text-subtle",
								children: [e.t.toFixed(1), "s"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-16 shrink-0 font-mono text-[10px] uppercase text-accent",
								children: e.type.split("_")[0]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1 truncate",
								children: e.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden shrink-0 font-mono text-[10px] text-subtle sm:block",
								children: e.actor.id
							})
						]
					}) }, e.id))
				})
			]
		}), current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "min-w-0 border-t border-line bg-surface p-5 lg:border-l lg:border-t-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
					children: "信封"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-xl",
					children: current.type
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						current.actor.kind,
						":",
						current.actor.name ?? current.actor.id,
						current.target ? ` → ${current.target.id}` : ""
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "id",
							v: current.id
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "parent_id",
							v: current.parent_id ?? "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "span_id",
							v: current.span_id ?? "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "status",
							v: current.status
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "seq",
							v: String(current.seq)
						}),
						current.tokens ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "tokens",
							v: `${current.tokens.in} / ${current.tokens.out}`
						}) : null,
						current.latency_ms ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "latency",
							v: `${current.latency_ms} ms`
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-4 max-h-64 max-w-full overflow-auto rounded-md bg-inset p-3 font-mono text-[11px] leading-relaxed break-all text-steel",
					children: JSON.stringify(current.payload, null, 2)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => onCopyJson(JSON.stringify(current, null, 2)),
						children: copied ? "已複製事件 JSON" : "複製此事件 JSON"
					}), current.source_event_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/run",
							onClick: () => select(current.source_event_id ?? null),
							children: "在執行畫面看來源步驟"
						})
					}) : null]
				})
			]
		}) : null]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg bg-inset px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-[10px] uppercase tracking-wider text-subtle",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-mono text-sm",
			children: value
		})]
	});
}
function FilterChip({ active, onClick, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("min-h-9 shrink-0 rounded-full px-3 text-xs", active ? "bg-elevated text-fg" : "text-muted hover:text-fg"),
		children: label
	});
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "w-20 shrink-0 font-mono text-[11px] text-subtle",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "min-w-0 break-all font-mono text-[11px]",
			children: v
		})]
	});
}
function BusPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventBusStudio, {});
}
//#endregion
export { BusPage as component };
