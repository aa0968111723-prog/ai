import { DEMO_RUN } from "./demo-run";
import {
  EVENT_SPEC,
  type AnyEvent,
  type ActorRef,
  type EventEnvelope,
  type EventType,
  type Ref,
} from "./event-schema";
import type { TraceEvent } from "./trace-types";

const ORIGIN = Date.parse("2026-03-18T10:00:00.000Z");
const SESSION = "ses:contract-review";
const TURN = "turn:1";
const MODEL = "grok-reasoning";

function iso(t: number) {
  return new Date(ORIGIN + t * 1000).toISOString();
}

function agent(id: string): ActorRef {
  const a = DEMO_RUN.agents.find((x) => x.id === id);
  return { kind: "agent", id, name: a?.name, role: a?.role };
}

function toolActor(id: string): ActorRef {
  const t = DEMO_RUN.tools.find((x) => x.id === id);
  return { kind: "tool", id, name: t?.name, role: t?.protocol };
}

function cost(tokens?: { in: number; out: number }) {
  if (!tokens) return undefined;
  const usd = (tokens.in / 1_000_000) * 3 + (tokens.out / 1_000_000) * 15;
  return { usd: Number(usd.toFixed(6)), model: MODEL };
}

type Draft<T extends EventType> = Omit<EventEnvelope<T>, "spec" | "run_id" | "session_id" | "turn_id" | "trace_id" | "seq"> & {
  seq?: number;
};

export function adaptDemoRun(): AnyEvent[] {
  const out: AnyEvent[] = [];
  let seq = 0;

  const push = <T extends EventType>(draft: Draft<T>) => {
    seq += 1;
    const event = {
      spec: EVENT_SPEC,
      run_id: DEMO_RUN.id,
      session_id: SESSION,
      turn_id: TURN,
      trace_id: DEMO_RUN.id,
      seq,
      ...draft,
    } as EventEnvelope<T>;
    out.push(event as AnyEvent);
    return event.id;
  };

  for (const e of DEMO_RUN.events) {
    expand(e, push);
  }

  return out;
}

function refsFrom(e: TraceEvent): Ref[] {
  const refs: Ref[] = [];
  for (const id of e.artifactIds ?? []) refs.push({ kind: "artifact", id, page: id === "pdf-1" ? 8 : undefined });
  for (const id of e.memoryNodeIds ?? []) refs.push({ kind: "memory", id });
  if (e.toolId) refs.push({ kind: "tool", id: e.toolId });
  return refs;
}

function expand(e: TraceEvent, push: <T extends EventType>(d: Draft<T>) => string) {
  const base = {
    ts: iso(e.t),
    t: e.t,
    source_event_id: e.id,
    fork_id: e.fork,
    refs: refsFrom(e),
    metadata: { kind: e.kind, title: e.title.semi },
  };
  const dur = Math.round(e.duration * 1000);

  switch (e.kind) {
    case "input": {
      const id = push({
        ...base,
        id: `${e.id}:input`,
        type: "input_received",
        actor: { kind: "user", id: "user:bo-neng", name: "柏能" },
        target: agent(e.agentId),
        status: "ok",
        duration_ms: dur,
        tokens: e.tokens,
        cost: cost(e.tokens),
        input: { utterance: DEMO_RUN.userPrompt },
        payload: {
          utterance: DEMO_RUN.userPrompt,
          attachments: [{ id: "pdf-1", mime: "application/pdf" }],
          locale: "zh-TW",
        },
      });
      push({
        ...base,
        id: `${e.id}:ctx`,
        type: "context_built",
        parent_id: id,
        t: e.t + 0.3,
        ts: iso(e.t + 0.3),
        actor: agent(e.agentId),
        status: "ok",
        payload: {
          goal: "雙受眾合約風險摘要",
          slots: { file: "pdf-1", stakeholders: ["legal", "sales"] },
          missing: [],
        },
      });
      if (e.memoryOp === "write") {
        push({
          ...base,
          id: `${e.id}:mem`,
          type: "memory_write",
          parent_id: id,
          t: e.t + 0.5,
          ts: iso(e.t + 0.5),
          actor: agent(e.agentId),
          target: { kind: "memory", id: "working" },
          status: "ok",
          payload: { store: "working", key: "w-task", op: "write" },
        });
      }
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
        target: { kind: "model", id: MODEL, name: MODEL },
        status: "ok",
        payload: {
          model: MODEL,
          purpose: e.kind === "plan" ? "plan" : e.kind === "understand" ? "ground" : "reason",
        },
      });
      if (e.memoryOp === "read") {
        push({
          ...base,
          id: `${e.id}:mr`,
          type: "memory_read",
          parent_id: start,
          t: e.t + 0.2,
          ts: iso(e.t + 0.2),
          actor: agent(e.agentId),
          status: "ok",
          payload: {
            store: storeOf(e.memoryNodeIds?.[0]),
            query: e.title.semi,
            hits: (e.memoryNodeIds ?? []).map((id) => ({ id })),
          },
        });
      }
      const done = push({
        ...base,
        id: `${e.id}:mc`,
        type: "model_completed",
        parent_id: start,
        span_id: span,
        t: e.t + e.duration,
        ts: iso(e.t + e.duration),
        actor: agent(e.agentId),
        target: { kind: "model", id: MODEL, name: MODEL },
        status: "ok",
        duration_ms: dur,
        latency_ms: e.latencyMs,
        tokens: e.tokens,
        cost: cost(e.tokens),
        output: e.caption.semi,
        payload: { model: MODEL, finish: "stop", text: e.caption.beginner },
      });
      if (e.memoryOp === "write") {
        push({
          ...base,
          id: `${e.id}:mw`,
          type: "memory_write",
          parent_id: done,
          t: e.t + e.duration + 0.1,
          ts: iso(e.t + e.duration + 0.1),
          actor: agent(e.agentId),
          status: "ok",
          payload: { store: storeOf(e.memoryNodeIds?.[0]), key: e.memoryNodeIds?.[0], op: "write" },
        });
      }
      return;
    }
    case "tool": {
      const span = `span:tool:${e.id}`;
      const sel = push({
        ...base,
        id: `${e.id}:sel`,
        type: "tool_selected",
        actor: agent(e.agentId),
        target: e.toolId ? toolActor(e.toolId) : undefined,
        status: "ok",
        payload: { tool: e.toolId ?? "unknown", reason: e.caption.semi },
      });
      const called = push({
        ...base,
        id: `${e.id}:call`,
        type: "tool_called",
        parent_id: sel,
        span_id: span,
        t: e.t + 0.15,
        ts: iso(e.t + 0.15),
        actor: agent(e.agentId),
        target: e.toolId ? toolActor(e.toolId) : undefined,
        status: "ok",
        input: e.toolArgs ? safeJson(e.toolArgs) : undefined,
        payload: {
          tool: e.toolId ?? "unknown",
          server: DEMO_RUN.tools.find((t) => t.id === e.toolId)?.server,
          protocol: DEMO_RUN.tools.find((t) => t.id === e.toolId)?.protocol,
          args: e.toolArgs ? safeJson(e.toolArgs) : undefined,
        },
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
          is_error: false,
        },
      });
      if (e.id === "e7") {
        push({
          ...base,
          id: `${e.id}:guard`,
          type: "guardrail_triggered",
          parent_id: done,
          prev_ids: [done],
          t: e.t + e.duration + 0.05,
          ts: iso(e.t + e.duration + 0.05),
          actor: { kind: "system", id: "policy", name: "政策引擎" },
          target: agent("counsel"),
          status: "ok",
          payload: {
            policy_id: "LEGAL-04",
            severity: "high",
            action: "escalate",
            evidence: "liability.unlimited",
          },
        });
      }
      return;
    }
    case "memory": {
      const isRead = e.memoryOp !== "write";
      const memId = push({
        ...base,
        id: `${e.id}:mem`,
        type: isRead ? "memory_read" : "memory_write",
        actor: agent(e.agentId),
        target: { kind: "memory", id: e.memoryNodeIds?.[0] ?? "store" },
        status: "ok",
        duration_ms: dur,
        latency_ms: e.latencyMs,
        input: e.toolArgs ? safeJson(e.toolArgs) : undefined,
        output: e.toolResult ? safeJson(e.toolResult) : undefined,
        payload: isRead
          ? {
              store: storeOf(e.memoryNodeIds?.[0]),
              query: e.caption.semi,
              hits: (e.memoryNodeIds ?? []).map((id, i) => ({ id, score: 0.91 - i * 0.07 })),
            }
          : {
              store: storeOf(e.memoryNodeIds?.[0]),
              key: e.memoryNodeIds?.[0],
              op: e.memoryOp === "update" ? "update" : "write",
              do_not_generalize: e.id === "e13a",
            },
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
            args: e.toolArgs ? safeJson(e.toolArgs) : undefined,
          },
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
            result: e.toolResult ? safeJson(e.toolResult) : undefined,
            is_error: false,
          },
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
          contract: { goal: e.caption.semi, constraints: ["retain_span"] },
        },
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
        payload: { from: e.fromAgentId ?? e.agentId, to, status: "accepted" },
      });
      return;
    }
    case "human": {
      push({
        ...base,
        id: `${e.id}:ask`,
        type: "user_approval_requested",
        actor: { kind: "system", id: "gate", name: "人類閘門" },
        target: { kind: "human", id: "user:bo-neng", name: "柏能" },
        status: "pending",
        duration_ms: dur,
        payload: {
          gate_id: "gate:clause-12",
          question: e.humanPrompt?.beginner ?? e.caption.beginner,
          options: [
            { id: "negotiate", label: "標成必須改" },
            { id: "accept", label: "接受例外" },
            { id: "reject", label: "拒絕簽約" },
          ],
          blocking: true,
          policy_id: "LEGAL-04",
        },
      });
      return;
    }
    case "output": {
      if (e.fork === "negotiate") {
        push({
          ...base,
          id: `${e.id}:grant`,
          type: "user_approval_granted",
          t: e.t - 0.4,
          ts: iso(e.t - 0.4),
          actor: { kind: "human", id: "user:bo-neng", name: "柏能" },
          status: "ok",
          fork_id: "negotiate",
          payload: {
            gate_id: "gate:clause-12",
            choice: "negotiate",
            actor: "user:bo-neng",
            rationale: "標成必須改，例外不寫進 SOP",
          },
        });
      }
      if (e.fork === "accept") {
        push({
          ...base,
          id: `${e.id}:grant`,
          type: "user_approval_granted",
          t: e.t - 0.4,
          ts: iso(e.t - 0.4),
          actor: { kind: "human", id: "user:bo-neng", name: "柏能" },
          status: "ok",
          fork_id: "accept",
          payload: {
            gate_id: "gate:clause-12",
            choice: "accept",
            actor: "user:bo-neng",
            rationale: "接受例外",
          },
        });
      }
      if (e.fork === "reject") {
        push({
          ...base,
          id: `${e.id}:grant`,
          type: "user_approval_granted",
          t: e.t - 0.4,
          ts: iso(e.t - 0.4),
          actor: { kind: "human", id: "user:bo-neng", name: "柏能" },
          status: "ok",
          fork_id: "reject",
          payload: {
            gate_id: "gate:clause-12",
            choice: "reject",
            actor: "user:bo-neng",
            rationale: "拒絕簽約，不產生放行物",
          },
        });
      }
      const arts = e.artifactIds ?? [];
      let parent: string | undefined;
      arts.forEach((id, i) => {
        parent = push({
          ...base,
          id: `${e.id}:art:${id}`,
          type: "artifact_created",
          parent_id: parent,
          t: e.t + i * 0.2,
          ts: iso(e.t + i * 0.2),
          actor: agent(e.agentId),
          status: "ok",
          payload: {
            artifact_id: id,
            type: DEMO_RUN.artifacts.find((a) => a.id === id)?.type ?? "text",
            audience: id.includes("legal") ? "legal" : id.includes("sales") ? "sales" : undefined,
          },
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
        payload: { ok: true, summary: e.caption.beginner },
      });
      return;
    }
    default:
      return;
  }
}

function storeOf(id?: string) {
  if (!id) return "working";
  if (id.startsWith("e-") || id.startsWith("x-")) return "episodic";
  if (id.startsWith("s-")) return "semantic";
  if (id.startsWith("p-") || id.startsWith("t-")) return "task";
  if (id.startsWith("u-")) return "preference";
  if (id.startsWith("f-")) return "file";
  if (id.startsWith("n-")) return "session";
  return "working";
}

function safeJson(raw: string) {
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return raw;
  }
}

export function busStats(events: AnyEvent[]) {
  const tokens = events.reduce(
    (acc, e) => {
      acc.in += e.tokens?.in ?? 0;
      acc.out += e.tokens?.out ?? 0;
      return acc;
    },
    { in: 0, out: 0 },
  );
  const usd = events.reduce((s, e) => s + (e.cost?.usd ?? 0), 0);
  const byType = events.reduce<Record<string, number>>((acc, e) => {
    acc[e.type] = (acc[e.type] ?? 0) + 1;
    return acc;
  }, {});
  const errors = events.filter((e) => e.status === "error" || e.type === "run_failed").length;
  const spans = new Set(events.map((e) => e.span_id).filter(Boolean)).size;
  return { count: events.length, tokens, usd, byType, errors, spans };
}
