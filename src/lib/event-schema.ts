/** Universal Agent Event Schema — lucid.events/1
 *  Landable contract for observing any agent runtime from one frontend.
 */

export const EVENT_SPEC = "lucid.events/1" as const;

export type EventType =
  | "input_received"
  | "context_built"
  | "model_started"
  | "model_completed"
  | "tool_selected"
  | "tool_called"
  | "tool_completed"
  | "memory_read"
  | "memory_write"
  | "handoff_started"
  | "handoff_completed"
  | "user_approval_requested"
  | "user_approval_granted"
  | "retry_started"
  | "guardrail_triggered"
  | "artifact_created"
  | "run_completed"
  | "run_failed";

export type ActorKind = "user" | "agent" | "tool" | "model" | "memory" | "system" | "human";

export type EventStatus = "ok" | "error" | "cancelled" | "pending" | "timeout";

export type Protocol = "mcp" | "a2a" | "native" | "openai" | "langgraph";

export type ActorRef = {
  kind: ActorKind;
  id: string;
  name?: string;
  role?: string;
};

export type RefKind =
  | "agent"
  | "tool"
  | "model"
  | "memory"
  | "artifact"
  | "span"
  | "event"
  | "approval"
  | "handoff"
  | "error"
  | "observation";

export type Ref = {
  kind: RefKind;
  id: string;
  path?: string;
  page?: number;
};

export type TokenUsage = { in: number; out: number; cached?: number };
export type Money = { usd: number; model?: string };

export type ErrorBody = {
  code: string;
  message: string;
  retryable?: boolean;
  cause_event_id?: string;
};

export type InputReceivedPayload = {
  utterance?: string;
  attachments?: { id: string; mime: string; uri?: string }[];
  locale?: string;
};

export type ContextBuiltPayload = {
  goal?: string;
  slots?: Record<string, unknown>;
  missing?: string[];
  risks?: { tag: string; severity: string }[];
};

export type ModelStartedPayload = { model: string; purpose?: string; temperature?: number };
export type ModelCompletedPayload = { model: string; finish?: string; text?: string };

export type ToolSelectedPayload = { tool: string; reason?: string };
export type ToolCalledPayload = {
  tool: string;
  server?: string;
  protocol?: Protocol;
  args?: unknown;
};
export type ToolCompletedPayload = { tool: string; result?: unknown; is_error?: boolean };

export type MemoryHit = { id: string; store?: string; score?: number };
export type MemoryReadPayload = { store: string; query?: string; hits?: MemoryHit[] };
export type MemoryWritePayload = {
  store: string;
  key?: string;
  op: "write" | "update" | "delete";
  do_not_generalize?: boolean;
};

export type HandoffStartedPayload = {
  from: string;
  to: string;
  contract?: { goal?: string; constraints?: string[] };
};
export type HandoffCompletedPayload = {
  from: string;
  to: string;
  status: string;
  dissent?: boolean;
};

export type ApprovalRequestedPayload = {
  gate_id: string;
  question: string;
  options: { id: string; label: string }[];
  blocking: true;
  policy_id?: string;
};
export type ApprovalGrantedPayload = {
  gate_id: string;
  choice: string;
  actor: string;
  rationale?: string;
};

export type RetryStartedPayload = { of_event_id: string; attempt: number; reason?: string };
export type GuardrailTriggeredPayload = {
  policy_id: string;
  severity: "low" | "med" | "high" | "critical";
  action: "flag" | "block" | "escalate";
  evidence?: string;
};

export type ArtifactCreatedPayload = {
  artifact_id: string;
  type: string;
  audience?: string;
  uri?: string;
};
export type RunCompletedPayload = { ok: true; summary?: string };
export type RunFailedPayload = { ok: false; reason: string };

export interface EventPayloadMap {
  input_received: InputReceivedPayload;
  context_built: ContextBuiltPayload;
  model_started: ModelStartedPayload;
  model_completed: ModelCompletedPayload;
  tool_selected: ToolSelectedPayload;
  tool_called: ToolCalledPayload;
  tool_completed: ToolCompletedPayload;
  memory_read: MemoryReadPayload;
  memory_write: MemoryWritePayload;
  handoff_started: HandoffStartedPayload;
  handoff_completed: HandoffCompletedPayload;
  user_approval_requested: ApprovalRequestedPayload;
  user_approval_granted: ApprovalGrantedPayload;
  retry_started: RetryStartedPayload;
  guardrail_triggered: GuardrailTriggeredPayload;
  artifact_created: ArtifactCreatedPayload;
  run_completed: RunCompletedPayload;
  run_failed: RunFailedPayload;
}

export type EventEnvelope<T extends EventType = EventType> = {
  spec: typeof EVENT_SPEC;
  id: string;
  type: T;
  /** ISO-8601 absolute clock */
  ts: string;
  /** Seconds from run start — UI playback clock */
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
  status: EventStatus;
  duration_ms?: number;
  latency_ms?: number;
  tokens?: TokenUsage;
  cost?: Money;
  input?: unknown;
  output?: unknown;
  payload: EventPayloadMap[T];
  refs?: Ref[];
  error?: ErrorBody;
  metadata?: Record<string, unknown>;
  fork_id?: string;
  source_event_id?: string;
};

export type AnyEvent = { [K in EventType]: EventEnvelope<K> }[EventType];

export type RunEntity = {
  id: string;
  session_id: string;
  goal: string;
  status: "running" | "completed" | "failed" | "aborted";
  started_at: string;
  ended_at?: string;
  fork_of?: string;
};

export type SessionEntity = {
  id: string;
  actor_id: string;
  channel?: string;
  started_at: string;
};

export type TurnEntity = {
  id: string;
  session_id: string;
  run_id: string;
  index: number;
};

export type AgentEntity = {
  id: string;
  name: string;
  role: string;
  model?: string;
};

export type ToolEntity = {
  id: string;
  name: string;
  server?: string;
  protocol: Protocol;
};

export type ModelEntity = {
  id: string;
  provider: string;
  name: string;
};

export type MemoryEntity = {
  id: string;
  store: "session" | "working" | "episodic" | "semantic" | "preference" | "file" | "task";
  key?: string;
};

export type ArtifactEntity = {
  id: string;
  type: string;
  uri?: string;
  mime?: string;
};

export type HumanApprovalEntity = {
  id: string;
  run_id: string;
  status: "pending" | "granted" | "rejected" | "revised";
  policy_id?: string;
};

export type HandoffEntity = {
  id: string;
  from: string;
  to: string;
  status: "started" | "completed" | "failed";
};

export type ObservationEntity = {
  id: string;
  of_event_id: string;
  kind: "tool_result" | "model_text" | "human" | "empty" | "error";
  summary: string;
};

export type CatalogItem = {
  id: string;
  title: string;
  plain: string;
  pro: string;
  fields: string[];
};

export const ENTITIES: CatalogItem[] = [
  {
    id: "run",
    title: "Run",
    plain: "一次目標的完整執行。重播、分叉、評測都以 Run 為單位。",
    pro: "Trace root. fork_of 指向被分叉的 run_id。status 是終態來源，不靠最後一則聊天。",
    fields: ["id", "session_id", "goal", "status", "started_at", "ended_at", "fork_of"],
  },
  {
    id: "session",
    title: "Session",
    plain: "同一個人、同一個場合，可能包含多次 Run。",
    pro: "Workspace / conversation. 不把 session 歷史當 working memory。",
    fields: ["id", "actor_id", "channel", "started_at"],
  },
  {
    id: "turn",
    title: "Turn",
    plain: "一輪「人說了什麼 → 代理做完一次回應」。一個 Run 通常一輪，多輪對話才需要。",
    pro: "Optional grouping. HITL 回答不算新 turn，算同一 turn 的 continuation。",
    fields: ["id", "session_id", "run_id", "index"],
  },
  {
    id: "agent",
    title: "Agent",
    plain: "有名字、有責任的腦子。時間軸上的泳道。",
    pro: "Stable id across runs. role 決定評測標準，不是 prompt 裝飾。",
    fields: ["id", "name", "role", "model"],
  },
  {
    id: "tool",
    title: "Tool",
    plain: "代理拿來碰世界的港口。MCP 工具、A2A 任務、本地函式都算。",
    pro: "Catalog entry. 呼叫本身是 tool_called 事件，不是實體。",
    fields: ["id", "name", "server", "protocol"],
  },
  {
    id: "model",
    title: "Model",
    plain: "真正在生成 token 的那個模型。和代理不是同一件事。",
    pro: "Cost 與 latency 掛在 model span，不掛在 agent 上。",
    fields: ["id", "provider", "name"],
  },
  {
    id: "memory",
    title: "Memory",
    plain: "被讀或被寫的一筆記憶。要能指回是哪個櫃子。",
    pro: "Store + key. hits[] 在 memory_read 事件上，不把檢索結果塞進實體。",
    fields: ["id", "store", "key"],
  },
  {
    id: "artifact",
    title: "Artifact",
    plain: "檔案、圖、表、摘要。多模態的一等公民。",
    pro: "URI + hash + mime. 事件用 refs 指向它，禁止只留檔名。",
    fields: ["id", "type", "uri", "mime"],
  },
  {
    id: "human_approval",
    title: "Human Approval",
    plain: "一次必須有人簽名的閘門。不是聊天裡的一句問句。",
    pro: "Blocking gate. 決策寫回 fork_id。與 clarification（理解層追問）分開。",
    fields: ["id", "run_id", "status", "policy_id"],
  },
  {
    id: "handoff",
    title: "Handoff",
    plain: "一個代理把契約交給另一個代理。",
    pro: "A2A Task. 兩邊 id + contract。衝突是 handoff_completed.dissent。",
    fields: ["id", "from", "to", "status"],
  },
  {
    id: "error",
    title: "Error",
    plain: "失敗的結構化原因。不是紅色的一句話。",
    pro: "掛在 envelope.error。run_failed 指向第一個不可恢復的 cause_event_id。",
    fields: ["code", "message", "retryable", "cause_event_id"],
  },
  {
    id: "observation",
    title: "Observation",
    plain: "執行後看到的東西：工具貨物、模型字、空結果、人的決定。",
    pro: "Act–Observe 的 Observe。可從 tool_completed / model_completed 派生，不必強制另存。",
    fields: ["id", "of_event_id", "kind", "summary"],
  },
];

export type EventTypeDoc = {
  type: EventType;
  title: string;
  plain: string;
  pro: string;
  pair?: EventType;
  mvp: boolean;
};

export const EVENT_TYPES: EventTypeDoc[] = [
  {
    type: "input_received",
    title: "收到輸入",
    plain: "話、檔、圖、聲被點收。還沒懂。",
    pro: "Ingress. attachments 必須可回指。",
    mvp: true,
  },
  {
    type: "context_built",
    title: "上下文組好",
    plain: "系統把規定、記憶、工具清單放進信封。",
    pro: "Prompt assembly / state snapshot before first model span.",
    mvp: true,
  },
  {
    type: "model_started",
    title: "模型開始",
    plain: "某個模型開始想。想，還不是事實。",
    pro: "Span open. purpose=plan|reason|write。",
    pair: "model_completed",
    mvp: true,
  },
  {
    type: "model_completed",
    title: "模型結束",
    plain: "這段想完了。token 與延遲記在這裡。",
    pro: "Span close. finish_reason + usage.",
    pair: "model_started",
    mvp: true,
  },
  {
    type: "tool_selected",
    title: "選了工具",
    plain: "為什麼叫這個，而不是另一個。",
    pro: "Optional. 讓評測能罰「選錯工具」。",
    mvp: false,
  },
  {
    type: "tool_called",
    title: "呼叫工具",
    plain: "參數已送出，正在碰世界。",
    pro: "MCP tools/call 或 A2A Task.send 的 request。",
    pair: "tool_completed",
    mvp: true,
  },
  {
    type: "tool_completed",
    title: "工具回來",
    plain: "貨物或錯誤。空結果也要記。",
    pro: "Span close. is_error 不得平滑成自然語言成功。",
    pair: "tool_called",
    mvp: true,
  },
  {
    type: "memory_read",
    title: "讀記憶",
    plain: "去哪個櫃子、問了什麼、命中什麼。",
    pro: "hits[] 帶 score。沒有 read 事件不准說「依規定」。",
    mvp: true,
  },
  {
    type: "memory_write",
    title: "寫記憶",
    plain: "這次學到的放回去。例外要打禁止推廣。",
    pro: "do_not_generalize 是治理旗標。",
    mvp: true,
  },
  {
    type: "handoff_started",
    title: "開始交接",
    plain: "把契約遞給另一個腦子。",
    pro: "A2A task envelope. span 跨兩個 actor。",
    pair: "handoff_completed",
    mvp: true,
  },
  {
    type: "handoff_completed",
    title: "交接完成",
    plain: "交回來的對不對得上契約。",
    pro: "dissent=true 時應升級閘門，不要 aggregator 和稀泥。",
    pair: "handoff_started",
    mvp: true,
  },
  {
    type: "user_approval_requested",
    title: "請求人類批准",
    plain: "時間軸必須停。用聽得懂的話問。",
    pro: "Blocking. 與 clarification 分開。",
    pair: "user_approval_granted",
    mvp: true,
  },
  {
    type: "user_approval_granted",
    title: "人類已決定",
    plain: "選擇寫進分叉。拒絕則走 run_failed/aborted。",
    pro: "choice + actor + policy_id. 產生 fork run 時寫 fork_of。",
    pair: "user_approval_requested",
    mvp: true,
  },
  {
    type: "retry_started",
    title: "開始重試",
    plain: "同一件事再試一次。要數次數。",
    pro: "of_event_id 指向失敗的 span。超限則換工具或 replan。",
    mvp: false,
  },
  {
    type: "guardrail_triggered",
    title: "護欄觸發",
    plain: "政策說停或升級。不是模型自己小心。",
    pro: "policy_id + severity + action. 常接 approval 或 run_failed。",
    mvp: true,
  },
  {
    type: "artifact_created",
    title: "產物出現",
    plain: "摘要檔、圖、表、紅線意圖。",
    pro: "每份產物一則事件，audience 可不同、同源。",
    mvp: true,
  },
  {
    type: "run_completed",
    title: "Run 完成",
    plain: "這次目標達成（或被改寫後達成）。",
    pro: "Terminal ok. 必須能指回 trace。",
    mvp: true,
  },
  {
    type: "run_failed",
    title: "Run 失敗",
    plain: "走不下去。失敗也是一種完成。",
    pro: "Terminal. cause_event_id 指向第一個不可恢復錯誤。",
    mvp: true,
  },
];

export type FieldDoc = {
  name: string;
  path: string;
  mvp: boolean;
  required: boolean;
  meaning: string;
  consume: string;
};

export const FIELDS: FieldDoc[] = [
  { name: "id", path: "id", mvp: true, required: true, meaning: "事件唯一鍵，建議 ULID。", consume: "所有檢索、diff 對齊。" },
  { name: "parent_id", path: "parent_id", mvp: true, required: false, meaning: "樹狀父事件，通常是 span 的開端。", consume: "樹、錯誤上溯。" },
  { name: "run_id", path: "run_id", mvp: true, required: true, meaning: "所屬執行。", consume: "時間軸過濾。" },
  { name: "session_id", path: "session_id", mvp: false, required: false, meaning: "跨 Run 的場合。", consume: "多輪會話。" },
  { name: "timestamp", path: "ts", mvp: true, required: true, meaning: "絕對時間 ISO-8601。", consume: "排序、跨系統對時。" },
  { name: "t", path: "t", mvp: true, required: true, meaning: "相對 Run 起點的秒。前端播放時鐘。", consume: "Replay、seek。" },
  { name: "duration", path: "duration_ms", mvp: true, required: false, meaning: "此 span 或步驟的持續。", consume: "時間軸寬度、瓶頸。" },
  { name: "actor", path: "actor", mvp: true, required: true, meaning: "誰做的：user/agent/tool/model/system/human。", consume: "泳道、圖譜節點。" },
  { name: "target", path: "target", mvp: true, required: false, meaning: "對誰做：被呼叫的工具、被交接的代理。", consume: "圖譜邊。" },
  { name: "input", path: "input", mvp: true, required: false, meaning: "這一步吃進去的資料（可折疊）。", consume: "檢查器左欄。" },
  { name: "output", path: "output", mvp: true, required: false, meaning: "這一步吐出來的資料。", consume: "檢查器右欄。" },
  { name: "metadata", path: "metadata", mvp: false, required: false, meaning: "執行期擴充，不得放應有欄位。", consume: "專業層展開。" },
  { name: "status", path: "status", mvp: true, required: true, meaning: "ok / error / pending / cancelled / timeout。", consume: "錯誤定位、過濾。" },
  { name: "cost", path: "cost.usd", mvp: false, required: false, meaning: "這一步的錢。可派生。", consume: "成本分析。" },
  { name: "tokens", path: "tokens", mvp: true, required: false, meaning: "in / out / cached。", consume: "成本、專業層。" },
  { name: "latency", path: "latency_ms", mvp: true, required: false, meaning: "等待世界的時間，可與 duration 不同。", consume: "工具瓶頸。" },
  { name: "references", path: "refs", mvp: true, required: false, meaning: "指向實體或原文錨點。", consume: "多模態對齊、圖譜。" },
  { name: "seq", path: "seq", mvp: true, required: true, meaning: "Run 內全序，打破同時鐘。", consume: "逐步重播。" },
  { name: "span_id", path: "span_id", mvp: false, required: false, meaning: "成對事件共用。OTel 兼容。", consume: "Span 檢視。" },
  { name: "trace_id", path: "trace_id", mvp: false, required: false, meaning: "通常等於 run_id。", consume: "跨進程追蹤。" },
  { name: "prev_ids", path: "prev_ids", mvp: false, required: false, meaning: "DAG 多因：並行交接後的匯流。", consume: "DAG 圖。" },
  { name: "payload", path: "payload", mvp: true, required: true, meaning: "依 type 而變的結構化本體。", consume: "各畫面的語義。" },
  { name: "fork_id", path: "fork_id", mvp: false, required: false, meaning: "人類決定造成的分叉標籤。", consume: "Diff compare。" },
  { name: "error", path: "error", mvp: true, required: false, meaning: "結構化失敗。status=error 時應有。", consume: "錯誤定位。" },
];

export const ASSOCIATIONS = [
  {
    id: "tree",
    title: "樹狀",
    index: "parent_id → children[]",
    plain: "每個事件最多一個父親。適合「這一步是從哪裡長出來的」。",
    pro: "Span 開端當父，close 當子。input_received 通常是根。",
    frontend: "執行檢查器的麵包屑；錯誤上溯直到根。",
  },
  {
    id: "timeline",
    title: "時間軸",
    index: "ORDER BY t, seq",
    plain: "發生順序。並行時用 seq 打破平手。",
    pro: "Lane = actor.id。width = duration_ms。pending 事件可無 duration。",
    frontend: "澄鏡執行畫面的心臟。seek(t) 過濾 t <= now。",
  },
  {
    id: "dag",
    title: "DAG",
    index: "prev_ids[]（多因）",
    plain: "一件事可以有兩個原因：法務與業務都交回了，才匯流。",
    pro: "Fan-in 必用 prev_ids，不要假裝有單一 parent。parent_id 仍指向編排者。",
    frontend: "代理圖譜的交接邊；重播時高亮前驅。",
  },
  {
    id: "span",
    title: "Span / Trace",
    index: "trace_id + span_id",
    plain: "開始與結束是同一段工作的兩端。",
    pro: "model_started/completed、tool_called/completed、handoff_* 成對。嵌套 span 用 parent_id。對齊 OpenTelemetry。",
    frontend: "觀測台的港口時長；成本掛在 span close。",
  },
];

export const CONSUMERS = [
  {
    id: "timeline",
    title: "Timeline",
    query: "events.filter(e => e.run_id===id).sort((a,b)=>a.t-b.t||a.seq-b.seq)",
    use: "泳道=actor.id。膠囊=type。入門層讀 payload 的人話映射，不讀 raw input。",
  },
  {
    id: "graph",
    title: "Graph",
    query: "nodes=unique(actor,target,refs); edges=handoff_* + tool_* + memory_*",
    use: "結構關係，不是流程裝飾。衝突邊來自 handoff_completed.dissent 或 guardrail。",
  },
  {
    id: "replay",
    title: "Step-by-step replay",
    query: "cursor = seq; visible = events.filter(e => e.seq <= cursor)",
    use: "空白鍵下一步。span 未 close 時顯示 pending。HITL pending 強制暫停。",
  },
  {
    id: "diff",
    title: "Diff compare",
    query: "align(runA, runB, key=span_id||(type+actor+payload.tool))",
    use: "人類選擇之後的兩條 Run。評測綁對齊後的 type 差，不綁文筆。",
  },
  {
    id: "error",
    title: "Error localization",
    query: "start=first status=error; walk parent_id; stop at input_received",
    use: "紅線停在第一個 is_error 或 guardrail action=block，而不是最後一句道歉。",
  },
  {
    id: "cost",
    title: "Cost analysis",
    query: "group by actor.id / payload.model / type; sum tokens, cost.usd",
    use: "專業層。沒有 tokens 的工具 span 用 latency 當代價。",
  },
];

export const COMPAT = [
  {
    id: "openai",
    title: "OpenAI Agents SDK",
    map: [
      "agent.started → 忽略或當 span 開端 metadata",
      "run_item_stream_event.tool_call → tool_called",
      "tool_call_output_item → tool_completed",
      "message_output_item → model_completed",
      "handoff_call_item → handoff_started",
      "guardrail 觸發 → guardrail_triggered",
    ],
    note: "OpenAI 的 item 是結果導向；我們補 started 事件才能畫 span。若只有 completed，adapter 合成 zero-duration started。",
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
      "State 寫入 channel → memory_write（store=working）",
    ],
    note: "Graph 節點名寫進 metadata.node。checkpoint id 寫進 span_id。自架 workflow 只要能吐 node start/end 就能適配。",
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
      "artifact 區塊 → artifact_created + refs",
    ],
    note: "觀測台讀的是同一套事件，只是 target.kind=tool 且 protocol 不同。",
  },
  {
    id: "multimodal",
    title: "多模態",
    map: [
      "檔案、圖、聲、畫面皆為 Artifact 實體",
      "input_received.attachments[] 只放 id",
      "事件用 refs[{kind:artifact,id,page,path}] 指回 bbox / 時間碼",
      "模型看圖：model_started.metadata.modalities=['image']",
    ],
    note: "禁止把 PDF 壓成不可回溯摘要後只留文字。前端多模態室訂閱 refs。",
  },
  {
    id: "hitl",
    title: "人類介入",
    map: [
      "clarification（缺 slot）→ 仍用 input_received 的下一輪，不要冒充 approval",
      "政策閘門 → user_approval_requested blocking=true",
      "允許 / 拒絕 / 改寫 → user_approval_granted.choice",
      "拒絕且不可繼續 → run_failed 或 status=aborted 的 run_completed 不使用；用 run_failed",
    ],
    note: "granted 事件寫 fork_id。後續事件帶同一個 fork_id，diff 才對得齊。",
  },
];

export const MVP_RULE = {
  ingest: "沒有 id / type / ts / t / seq / run_id / actor / status / payload，事件進不了總線。",
  nice: "parent_id、duration_ms、target、input/output、refs、tokens 能畫完整產品。",
  later: "session/turn、span/trace、prev_ids、cost.usd、metadata、fork_id 可後補，adapter 可合成。",
};

export const SCHEMA_TS = `export const EVENT_SPEC = "lucid.events/1" as const;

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
