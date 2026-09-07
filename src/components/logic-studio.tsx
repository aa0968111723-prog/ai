import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DEMO_RUN, STAGE_META } from "@/lib/demo-run";
import {
  FLOW,
  LESSONS,
  LOGIC_INTRO,
  LOGIC_LAYERS,
  LOGIC_TREE,
  MACHINE_EDGES,
  MACHINE_STATES,
  type LogicLayer,
  type LogicLayerId,
  type LogicMode,
} from "@/lib/logic";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

const MODES: { id: LogicMode; label: string }[] = [
  { id: "walk", label: "走讀" },
  { id: "tree", label: "邏輯樹" },
  { id: "flow", label: "流程圖" },
  { id: "machine", label: "狀態機" },
  { id: "lesson", label: "白話教學" },
];

export function LogicStudio() {
  const [mode, setMode] = useState<LogicMode>("walk");
  const [active, setActive] = useState<LogicLayerId>("input");
  const layer = useApp((s) => s.layer);
  const current = LOGIC_LAYERS.find((l) => l.id === active) ?? LOGIC_LAYERS[0];

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">底層邏輯</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">{LOGIC_INTRO.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{LOGIC_INTRO.lead}</p>
        <p className="mt-3 max-w-2xl text-sm text-fg">
          {LOGIC_INTRO.spine} {LOGIC_INTRO.loop}
        </p>
        <div className="mt-6 flex gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={cn(
                "min-h-11 shrink-0 rounded-md px-4 text-sm",
                mode === m.id ? "bg-elevated text-fg" : "text-muted hover:text-fg",
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </header>

      {mode === "walk" ? (
        <WalkView current={current} setActive={setActive} audience={layer} />
      ) : null}
      {mode === "tree" ? <TreeView setActive={setActive} onOpenWalk={() => setMode("walk")} /> : null}
      {mode === "flow" ? (
        <FlowView active={active} setActive={setActive} onOpenWalk={() => setMode("walk")} />
      ) : null}
      {mode === "machine" ? (
        <MachineView setActive={setActive} onOpenWalk={() => setMode("walk")} />
      ) : null}
      {mode === "lesson" ? (
        <LessonView setActive={setActive} onOpenWalk={() => setMode("walk")} />
      ) : null}
    </div>
  );
}

function WalkView({
  current,
  setActive,
  audience,
}: {
  current: LogicLayer;
  setActive: (id: LogicLayerId) => void;
  audience: "beginner" | "semi" | "pro";
}) {
  const select = useApp((s) => s.select);
  const demo = useMemo(
    () => DEMO_RUN.events.filter((e) => current.demoKinds.includes(e.kind) && !e.fork),
    [current],
  );

  return (
    <div className="grid lg:grid-cols-[220px_minmax(0,1fr)]">
      <nav className="flex gap-1 overflow-x-auto border-b border-line p-3 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r">
        {LOGIC_LAYERS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setActive(l.id)}
            className={cn(
              "min-h-11 shrink-0 rounded-md px-3 text-left text-sm",
              current.id === l.id ? "bg-elevated text-fg" : "text-muted hover:text-fg",
            )}
          >
            <span className="font-mono text-[10px] text-subtle">{l.no}</span>
            <span className="mt-0.5 block">
              {l.title}
              {l.kind === "loop" ? (
                <span className="ml-2 font-mono text-[9px] uppercase tracking-wider text-accent">迴路</span>
              ) : (
                <span className="ml-2 font-mono text-[9px] uppercase tracking-wider text-subtle">主線</span>
              )}
            </span>
          </button>
        ))}
      </nav>

      <article className="px-4 py-8 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
          {current.kind === "spine" ? "主線" : "迴路"} · {current.kicker}
        </p>
        <h2 className="mt-2 font-display text-2xl md:text-3xl">{current.title}</h2>
        <p className="mt-4 max-w-2xl rounded-xl bg-paper px-5 py-4 text-sm leading-relaxed text-ink">
          {current.metaphor}
        </p>

        <Section title="白話解釋" body={current.plain} emphasize={audience === "beginner"} />
        <Section title="專業解釋" body={current.professional} emphasize={audience === "pro"} fold={audience === "beginner"} />
        <Section title="視覺化建議" body={current.viz} emphasize={audience === "semi"} />
        <Section title="前端元件建議" body={current.ui} emphasize={audience === "semi"} />
        <Section
          title="資料結構建議"
          body={current.data}
          emphasize={audience === "pro"}
          fold={audience === "beginner"}
        />
        {audience !== "beginner" ? (
          <pre className="mt-3 overflow-x-auto rounded-md bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
            {current.schema}
          </pre>
        ) : (
          <p className="mt-2 text-xs text-subtle">切到半專業或專業層，看這層的資料欄位。</p>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-surface p-5 hairline">
            <p className="text-[10px] uppercase tracking-wider text-subtle">與上一層</p>
            <p className="mt-2 text-sm leading-relaxed">{current.prev}</p>
          </div>
          <div className="rounded-xl bg-surface p-5 hairline">
            <p className="text-[10px] uppercase tracking-wider text-subtle">與下一層</p>
            <p className="mt-2 text-sm leading-relaxed">{current.next}</p>
          </div>
        </div>

        <h3 className="mt-10 font-display text-xl">這一層裡面</h3>
        <ul className="mt-4 space-y-3">
          {current.nodes.map((n) => (
            <li key={n.id} className="border-t border-line pt-4">
              <h4 className="text-sm font-medium">{n.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {audience === "pro" ? n.pro : n.plain}
              </p>
              {audience === "semi" ? <p className="mt-1 text-xs text-subtle">{n.pro}</p> : null}
            </li>
          ))}
        </ul>

        {demo.length ? (
          <div className="mt-10">
            <p className="text-[10px] uppercase tracking-wider text-subtle">合約審查示範裡的這一層</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {demo.map((e) => (
                <li key={e.id}>
                  <Link
                    to="/run"
                    onClick={() => select(e.id)}
                    className="flex min-h-12 items-center justify-between gap-3 py-3 text-sm"
                  >
                    <span>
                      {STAGE_META[e.kind].label} · {e.title[audience]}
                    </span>
                    <span className="font-mono text-xs text-muted">{e.t.toFixed(1)}s</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-subtle">會跳到執行畫面，並停在對應步驟。畫面：{current.surface}</p>
          </div>
        ) : null}
      </article>
    </div>
  );
}

function Section({
  title,
  body,
  emphasize,
  fold,
}: {
  title: string;
  body: string;
  emphasize?: boolean;
  fold?: boolean;
}) {
  if (fold) {
    return (
      <details className="mt-6 rounded-md bg-inset px-4 py-3">
        <summary className="cursor-pointer text-[10px] uppercase tracking-[0.16em] text-subtle">
          {title}（此層預設折疊）
        </summary>
        <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
      </details>
    );
  }
  return (
    <section className="mt-8">
      <h3 className="text-[10px] uppercase tracking-[0.16em] text-subtle">{title}</h3>
      <p className={cn("mt-2 max-w-2xl text-sm leading-relaxed", emphasize ? "text-fg" : "text-muted")}>
        {body}
      </p>
    </section>
  );
}

function TreeView({
  setActive,
  onOpenWalk,
}: {
  setActive: (id: LogicLayerId) => void;
  onOpenWalk: () => void;
}) {
  return (
    <div className="px-4 py-8 md:px-10">
      <p className="max-w-2xl text-sm text-muted">
        主線五層是一次任務的骨架。標了迴路的三層會在骨架上反覆進出，不是插在中間的獨立產品。
      </p>
      <div className="mt-8 rounded-xl bg-inset p-5">
        <p className="font-display text-base">{LOGIC_TREE.name}</p>
        <ul className="mt-3 space-y-4">
          {LOGIC_LAYERS.map((l) => (
            <li key={l.id} className="border-l border-line pl-4">
              <button
                type="button"
                className="text-left text-sm"
                onClick={() => {
                  setActive(l.id);
                  onOpenWalk();
                }}
              >
                <span className="font-mono text-[10px] text-subtle">{l.no}</span> {l.title}
                <span className="ml-2 font-mono text-[9px] uppercase text-subtle">
                  {l.kind === "loop" ? "迴路" : "主線"}
                </span>
              </button>
              <ul className="mt-2 space-y-1">
                {l.nodes.map((n) => (
                  <li key={n.id} className="text-sm text-muted">
                    {n.title}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FlowView({
  active,
  setActive,
  onOpenWalk,
}: {
  active: LogicLayerId;
  setActive: (id: LogicLayerId) => void;
  onOpenWalk: () => void;
}) {
  return (
    <div className="px-4 py-8 md:px-10">
      <p className="max-w-2xl text-sm text-muted">
        適合畫在白板上的版本：主線向右，追問、分工、閘門、記憶在下方。點節點看它屬於哪一層。
      </p>
      <div className="mt-6 overflow-x-auto rounded-xl bg-inset p-4">
        <svg viewBox="0 0 1280 260" className="h-[280px] w-full min-w-[920px]" role="img" aria-label="代理執行流程圖">
          {FLOW.edges.map((e) => {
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
            return (
              <g key={`${e.from}-${e.to}-${e.label}`}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-line" strokeWidth="1" />
                {e.label ? (
                  <text x={midX} y={labelY} textAnchor="middle" fontSize="9" className="fill-muted">
                    {e.label}
                  </text>
                ) : null}
              </g>
            );
          })}
          {FLOW.nodes.map((n) => {
            const on = n.layer === active;
            return (
              <g
                key={n.id}
                className="cursor-pointer"
                onClick={() => setActive(n.layer)}
              >
                <rect
                  x={n.x}
                  y={n.y}
                  width={140}
                  height={36}
                  rx={8}
                  className={on ? "fill-elevated stroke-accent" : "fill-surface stroke-line"}
                  strokeWidth="1.2"
                />
                <text x={n.x + 70} y={n.y + 23} textAnchor="middle" fontSize="11" className="fill-fg">
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() => {
            onOpenWalk();
          }}
        >
          閱讀「{LOGIC_LAYERS.find((l) => l.id === active)?.title}」
        </Button>
      </div>
    </div>
  );
}

function MachineView({
  setActive,
  onOpenWalk,
}: {
  setActive: (id: LogicLayerId) => void;
  onOpenWalk: () => void;
}) {
  const [stateId, setStateId] = useState("idle");
  const state = MACHINE_STATES.find((s) => s.id === stateId) ?? MACHINE_STATES[0];
  const outs = MACHINE_EDGES.filter((e) => e.from === stateId);

  return (
    <div className="px-4 py-8 md:px-10">
      <p className="max-w-2xl text-sm text-muted">
        適合工程對齊的版本：代理任何時刻只處於一個狀態。點狀態看它會接到哪裡。完成與中止都是終態。
      </p>
      <div className="mt-6 overflow-x-auto rounded-xl bg-inset p-4">
        <svg viewBox="0 0 1160 400" className="h-[320px] w-full min-w-[860px]" role="img" aria-label="代理狀態機">
          {MACHINE_EDGES.map((e) => {
            const a = MACHINE_STATES.find((s) => s.id === e.from);
            const b = MACHINE_STATES.find((s) => s.id === e.to);
            if (!a || !b) return null;
            return (
              <line
                key={`${e.from}-${e.to}`}
                x1={a.x + 50}
                y1={a.y + 16}
                x2={b.x + 10}
                y2={b.y + 16}
                className={e.from === stateId ? "stroke-accent/70" : "stroke-line"}
                strokeWidth={e.from === stateId ? 1.4 : 1}
              />
            );
          })}
          {MACHINE_STATES.map((s) => {
            const on = s.id === stateId;
            return (
              <g key={s.id} className="cursor-pointer" onClick={() => setStateId(s.id)}>
                <rect
                  x={s.x}
                  y={s.y}
                  width={108}
                  height={32}
                  rx={s.terminal ? 16 : 8}
                  className={on ? "fill-elevated stroke-fg" : "fill-surface stroke-line"}
                  strokeWidth={on ? 1.5 : 1}
                />
                <text x={s.x + 54} y={s.y + 21} textAnchor="middle" fontSize="11" className="fill-fg">
                  {s.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <article className="mt-6 max-w-2xl rounded-xl bg-surface p-5 hairline">
        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
          狀態 · {state.id}
          {state.terminal ? " · 終態" : ""}
        </p>
        <h2 className="mt-2 font-display text-xl">{state.label}</h2>
        <p className="mt-2 text-sm leading-relaxed">{state.plain}</p>
        <p className="mt-2 text-sm text-muted">{state.pro}</p>
        {outs.length ? (
          <ul className="mt-4 space-y-1 text-sm text-muted">
            {outs.map((e) => (
              <li key={e.to}>
                {e.label} → {MACHINE_STATES.find((s) => s.id === e.to)?.label}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted">沒有下一步。這次執行結束。</p>
        )}
        <div className="mt-5">
          <Button
            variant="outline"
            onClick={() => {
              setActive(state.layer);
              onOpenWalk();
            }}
          >
            看所屬邏輯層
          </Button>
        </div>
      </article>
    </div>
  );
}

function LessonView({
  setActive,
  onOpenWalk,
}: {
  setActive: (id: LogicLayerId) => void;
  onOpenWalk: () => void;
}) {
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = LESSONS[step] ?? LESSONS[0];
  const layer = LOGIC_LAYERS.find((l) => l.id === current.layer);

  const copy = async () => {
    const text = ["澄鏡 · 代理底層邏輯白話教學", "", ...LESSONS.map((l, i) => `${i + 1}. ${l.title}\n${l.body}`)].join(
      "\n\n",
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="px-4 py-8 md:px-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm text-muted">給完全不懂技術的夥伴。八課對應八層，用同一份合約審查當例子。</p>
        <Button variant="outline" onClick={copy}>
          {copied ? "已複製教學稿" : "複製白話教學稿"}
        </Button>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
        <ol className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {LESSONS.map((s, i) => (
            <li key={s.id} className="shrink-0">
              <button
                type="button"
                onClick={() => setStep(i)}
                className={cn(
                  "min-h-11 w-full rounded-md px-3 text-left text-sm",
                  i === step ? "bg-elevated text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="font-mono text-[10px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-0.5 block max-w-[16rem] truncate">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <article className="rounded-2xl bg-paper p-6 text-ink md:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            第 {step + 1} 課 · {layer?.title}
          </p>
          <h2 className="mt-3 font-display text-2xl md:text-3xl">{current.title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed">{current.body}</p>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-subtle">{layer?.metaphor}</p>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              className="border-ink/20 text-ink hover:bg-ink/5"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
            >
              上一課
            </Button>
            <Button
              variant="primary"
              onClick={() => setStep(Math.min(LESSONS.length - 1, step + 1))}
              disabled={step === LESSONS.length - 1}
            >
              下一課
            </Button>
            <Button
              variant="ghost"
              className="text-ink hover:bg-ink/5"
              onClick={() => {
                setActive(current.layer);
                onOpenWalk();
              }}
            >
              看這一層規格
            </Button>
          </div>
        </article>
      </div>
    </div>
  );
}
