import { ACTIONS, FORK_LABEL, INSPECT, ifNotConfirm } from "@/lib/hitl";
import { DEMO_RUN } from "@/lib/demo-run";
import type { ForkId, Layer } from "@/lib/trace-types";
import { Button } from "./ui/button";

export function HumanGate({
  layer,
  onChoose,
  compact = false,
}: {
  layer: Layer;
  onChoose: (f: ForkId) => void;
  compact?: boolean;
}) {
  const gate = DEMO_RUN.events.find((e) => e.kind === "human");
  if (!gate) return null;
  return (
    <div className="border-b border-warn/40 bg-elevated px-4 py-5 md:px-8">
      <div className="flex flex-wrap items-center gap-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-warn">Approval gate · 等待人類</p>
        <span className="rounded-full bg-warn/15 px-2 py-0.5 font-mono text-[10px] text-warn">風險 高 · LEGAL-04</span>
        <span className="rounded-full bg-inset px-2 py-0.5 font-mono text-[10px] text-muted">
          分類 0.91 · 自動放行 0.12
        </span>
      </div>
      <h2 className="mt-3 font-display text-xl">{gate.humanPrompt?.[layer]}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{gate.detail[layer]}</p>
      <p className="mt-3 text-sm text-warn">{ifNotConfirm(layer)}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button variant="accent" onClick={() => onChoose("negotiate")}>
          {FORK_LABEL.negotiate} · 修改後再執行
        </Button>
        <Button variant="outline" onClick={() => onChoose("accept")}>
          {FORK_LABEL.accept}
        </Button>
        <Button variant="outline" onClick={() => onChoose("reject")}>
          {FORK_LABEL.reject}
        </Button>
      </div>
      {compact ? null : (
        <dl className="mt-6 grid gap-4 md:grid-cols-3">
          {ACTIONS.map((a) => (
            <div key={a.id}>
              <dt className="text-sm">{a.verb}</dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted">{a.after}</dd>
            </div>
          ))}
        </dl>
      )}
      {compact ? null : (
        <dl className="mt-6 grid gap-4 border-t border-line pt-4 md:grid-cols-3">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">{INSPECT.risk.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{INSPECT.risk.body}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">{INSPECT.tool.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{INSPECT.tool.body}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">{INSPECT.data.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{INSPECT.data.body}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}
