export type Layer = "beginner" | "semi" | "pro";

export type StageKind =
  | "input"
  | "understand"
  | "reason"
  | "plan"
  | "tool"
  | "memory"
  | "handoff"
  | "human"
  | "output";

export type MemoryStore =
  | "session"
  | "working"
  | "episodic"
  | "semantic"
  | "preference"
  | "file"
  | "task";

export type ForkId = "negotiate" | "accept" | "reject" | "auto";

export type LayerText = Record<Layer, string>;

export type AgentDef = {
  id: string;
  name: string;
  role: string;
  lane: number;
  brief: LayerText;
};

export type ToolDef = {
  id: string;
  name: string;
  server: string;
  protocol: "mcp" | "a2a" | "native";
  purpose: LayerText;
};

export type MemoryNode = {
  id: string;
  store: MemoryStore;
  label: string;
  content: LayerText;
};

export type Artifact = {
  id: string;
  type: "pdf" | "image" | "audio" | "table" | "text" | "video" | "screen";
  label: string;
  excerpt: string;
};

export type TraceEvent = {
  id: string;
  t: number;
  duration: number;
  agentId: string;
  kind: StageKind;
  title: LayerText;
  caption: LayerText;
  detail: LayerText;
  foldedByDefault: Record<Layer, string[]>;
  tokens?: { in: number; out: number };
  latencyMs?: number;
  toolId?: string;
  toolArgs?: string;
  toolResult?: string;
  memoryOp?: "read" | "write" | "update";
  memoryNodeIds?: string[];
  fromAgentId?: string;
  toAgentId?: string;
  humanPrompt?: LayerText;
  artifactIds?: string[];
  fork?: ForkId;
  excludeForks?: ForkId[];
  evalDelta?: { coverage: number; compliance: number; latency: number };
};

export type DemoRun = {
  id: string;
  title: string;
  subtitle: string;
  userPrompt: string;
  duration: number;
  agents: AgentDef[];
  tools: ToolDef[];
  memory: MemoryNode[];
  artifacts: Artifact[];
  events: TraceEvent[];
};
