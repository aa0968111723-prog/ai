import { Pause, Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { TOTAL_DURATION } from "@/lib/demo-run";
import {
  CARDS,
  ERROR_PRONE,
  KIND_ZH,
  LAYOUT,
  MESSAGES,
  ROLES,
  SCHEMA,
  SLOWEST,
  TASKS,
  WHY,
  card,
  msgsAt,
  type A2AMsg,
  type CastId,
} from "@/lib/a2a";
import { isHumanGateOpenAt, useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type Page = "net" | "lanes" | "tree" | "flow" | "axis" | "plain";

export function AgentGraph() {
  const [page, setPage] = useState<Page>("net");
  const [cast, setCast] = useState<CastId | null>(null);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [msgId, setMsgId] = useState<string | null>(null);

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">多代理協作</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">誰在做、誰交給誰</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          主代理編排，研究與設計分開看同一條條款，驗證負責把衝突舉起來，安全審查停給你。這不是一個大模型全包。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["net", "網路圖"],
              ["lanes", "泳道圖"],
              ["tree", "任務樹"],
              ["flow", "對話流"],
              ["axis", "協作時間軸"],
              ["plain", "白話"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPage(id)}
              className={cn(
                "min-h-11 shrink-0 rounded-md px-4 text-sm",
                page === id ? "bg-elevated text-fg" : "text-muted hover:text-fg",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <Transport />
      {page === "net" ? <Net cast={cast} setCast={setCast} /> : null}
      {page === "lanes" ? <Lanes setCast={setCast} /> : null}
      {page === "tree" ? <Tree taskId={taskId} setTaskId={setTaskId} /> : null}
      {page === "flow" ? <Flow msgId={msgId} setMsgId={setMsgId} setCast={setCast} /> : null}
      {page === "axis" ? <Axis setMsgId={setMsgId} /> : null}
      {page === "plain" ? <Plain /> : null}
      {cast && page !== "plain" ? <Inspector cast={cast} onClose={() => setCast(null)} /> : null}
    </div>
  );
}

function Transport() {
  const t = useApp((s) => s.t);
  const playing = useApp((s) => s.playing);
  const play = useApp((s) => s.play);
  const pause = useApp((s) => s.pause);
  const reset = useApp((s) => s.reset);
  const seek = useApp((s) => s.seek);
  const gate = isHumanGateOpenAt(t);
  return (
    <div className="flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label={playing ? "暫停" : "播放"} onClick={() => (playing ? pause() : play())}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="回到起點" onClick={reset}>
          <RotateCcw className="size-4" />
        </Button>
        <span className="ml-2 font-mono text-xs tabular text-muted">{t.toFixed(1)}s</span>
        {gate ? <span className="ml-2 text-xs text-warn">等待人類</span> : null}
      </div>
      <input
        type="range"
        min={0}
        max={TOTAL_DURATION}
        step={0.1}
        value={t}
        aria-label="時間軸"
        onChange={(e) => seek(Number(e.target.value))}
        className="h-11 w-full accent-accent md:flex-1"
      />
    </div>
  );
}

function Net({ cast, setCast }: { cast: CastId | null; setCast: (id: CastId) => void }) {
  const t = useApp((s) => s.t);
  const live = new Set(msgsAt(t).flatMap((m) => [m.from, m.to]));
  const edges = MESSAGES.filter((m) => m.from !== m.to);
  return (
    <div className="min-w-0 overflow-x-auto px-4 py-6 md:px-10">
      <svg viewBox="0 0 780 400" className="h-[min(400px,70vw)] w-full min-w-[640px]" role="img" aria-label="多代理網路">
        {edges.map((m) => {
          const a = CARDS.find((c) => c.id === m.from);
          const b = CARDS.find((c) => c.id === m.to);
          if (!a || !b) return null;
          const on = t >= m.t;
          return (
            <line
              key={m.id}
              x1={a.x + 40}
              y1={a.y}
              x2={b.x - 40}
              y2={b.y}
              className={on ? (m.error ? "stroke-warn" : "stroke-accent/70") : "stroke-line"}
              strokeWidth={on ? 1.6 : 1}
            />
          );
        })}
        {CARDS.map((c) => {
          const on = live.has(c.id) || t > 0.4;
          const mark = c.id === SLOWEST ? "拖慢" : c.id === ERROR_PRONE ? "易錯" : "";
          return (
            <g key={c.id} className={on ? "opacity-100" : "opacity-40"}>
              <rect
                x={c.x - 52}
                y={c.y - 28}
                width={104}
                height={56}
                rx={10}
                className={cn(
                  "fill-elevated",
                  cast === c.id ? "stroke-accent" : c.id === "human" ? "stroke-warn" : "stroke-line",
                )}
                strokeWidth={cast === c.id ? 2 : 1.2}
                role="button"
                tabIndex={0}
                onClick={() => setCast(c.id)}
              />
              <text x={c.x} y={c.y - 6} textAnchor="middle" fontSize="10" className="fill-subtle">
                {c.role}
              </text>
              <text x={c.x} y={c.y + 10} textAnchor="middle" fontSize="12" className="fill-fg">
                {c.name}
              </text>
              {mark ? (
                <text x={c.x} y={c.y + 24} textAnchor="middle" fontSize="8" className="fill-warn">
                  {mark}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      <p className="mt-3 text-xs text-muted">點一張卡看它收到什麼、做了什麼、回傳什麼。文件代理拖慢全局；業務線最容易超時。</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {CARDS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCast(c.id)}
            className={cn(
              "min-h-10 rounded-full px-3 text-xs",
              cast === c.id ? "bg-elevated text-fg" : "text-muted hairline",
            )}
          >
            {c.name}
            {c.id === SLOWEST ? " · 拖慢" : ""}
            {c.id === ERROR_PRONE ? " · 易錯" : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

function Lanes({ setCast }: { setCast: (id: CastId) => void }) {
  const t = useApp((s) => s.t);
  const rows = CARDS.filter((c) => c.id !== "human");
  return (
    <div className="min-w-0 overflow-x-auto px-4 py-6 md:px-10">
      <div className="min-w-[640px] space-y-2">
        {rows.map((c) => {
          const tasks = TASKS.filter((x) => x.owner === c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCast(c.id)}
              className="grid w-full grid-cols-[88px_minmax(0,1fr)] items-center gap-2 text-left"
            >
              <span className="font-mono text-[10px] text-subtle">{c.name}</span>
              <span className="relative h-8 rounded-sm bg-inset">
                {tasks.map((task) => (
                  <span
                    key={task.id}
                    className={cn(
                      "absolute top-1 h-6 rounded-sm",
                      t >= task.t0 ? "bg-accent/70" : "bg-steel/25",
                      c.id === SLOWEST && "bg-warn/70",
                      c.id === ERROR_PRONE && t >= 21 && "ring-1 ring-warn",
                    )}
                    style={{
                      left: `${(task.t0 / TOTAL_DURATION) * 100}%`,
                      width: `${Math.max(2, ((task.t1 - task.t0) / TOTAL_DURATION) * 100)}%`,
                    }}
                  />
                ))}
                <span className="absolute inset-y-0 w-px bg-fg/40" style={{ left: `${(t / TOTAL_DURATION) * 100}%` }} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Tree({ taskId, setTaskId }: { taskId: string | null; setTaskId: (id: string) => void }) {
  const t = useApp((s) => s.t);
  const seek = useApp((s) => s.seek);
  const layer = useApp((s) => s.layer);
  const current = TASKS.find((x) => x.id === taskId) ?? TASKS.filter((x) => t >= x.t0).at(-1) ?? TASKS[0];
  const msgs = MESSAGES.filter((m) => m.taskId === current.id);
  return (
    <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <ol className="divide-y divide-line border-b border-line lg:border-b-0 lg:border-r">
        {TASKS.map((task) => {
          const owner = card(task.owner);
          const depth = task.parent ? "pl-8" : "pl-4";
          return (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => {
                  setTaskId(task.id);
                  seek(task.t0);
                }}
                className={cn(
                  "flex min-h-14 w-full flex-col py-3 pr-4 text-left md:px-10",
                  depth,
                  t >= task.t0 ? "" : "opacity-35",
                  current.id === task.id ? "bg-elevated" : "",
                )}
              >
                <span className="text-sm">{task.title}</span>
                <span className="font-mono text-[11px] text-subtle">
                  {owner?.name} · {task.t0.toFixed(1)}–{task.t1.toFixed(1)}s
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <aside className="px-4 py-6 md:px-8">
        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">子任務脈絡</p>
        <h2 className="mt-2 font-display text-2xl">{current.title}</h2>
        <ul className="mt-4 space-y-3">
          {msgs.map((m) => (
            <li key={m.id} className="text-sm leading-relaxed text-muted">
              <span className="font-mono text-[11px] text-accent">{KIND_ZH[m.kind]} · </span>
              {m.title[layer]}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

function Flow({
  msgId,
  setMsgId,
  setCast,
}: {
  msgId: string | null;
  setMsgId: (id: string) => void;
  setCast: (id: CastId) => void;
}) {
  const t = useApp((s) => s.t);
  const layer = useApp((s) => s.layer);
  const seek = useApp((s) => s.seek);
  const current = MESSAGES.find((m) => m.id === msgId) ?? msgsAt(t).at(-1) ?? MESSAGES[0];
  const pick = (m: A2AMsg) => {
    setMsgId(m.id);
    setCast(m.to);
    seek(m.t);
  };
  return (
    <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <ol className="divide-y divide-line border-b border-line lg:border-b-0 lg:border-r">
        {MESSAGES.map((m) => {
          const a = card(m.from);
          const b = card(m.to);
          return (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => pick(m)}
                className={cn(
                  "flex min-h-14 w-full flex-col gap-1 px-4 py-4 text-left md:px-10",
                  t >= m.t ? "" : "opacity-35",
                  current.id === m.id ? "bg-elevated" : "",
                )}
              >
                <span className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-[11px] text-subtle">{m.t.toFixed(1)}s</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">{KIND_ZH[m.kind]}</span>
                  <span className="text-sm">
                    {a?.name} → {b?.name}
                  </span>
                  {m.error ? <span className="text-xs text-warn">失敗</span> : null}
                </span>
                <span className="text-sm text-muted">{m.title[layer]}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <aside className="px-4 py-6 md:px-8">
        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">交接單 · 不是聊天</p>
        <h2 className="mt-2 font-display text-2xl">{current.title[layer]}</h2>
        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">收到</dt>
            <dd className="mt-1">{current.received}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">做了</dt>
            <dd className="mt-1">{current.did}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">回傳</dt>
            <dd className="mt-1">{current.returned}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">延遲</dt>
            <dd className="mt-1 font-mono text-xs">{current.latencyMs}ms</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}

function Axis({ setMsgId }: { setMsgId: (id: string) => void }) {
  const t = useApp((s) => s.t);
  const seek = useApp((s) => s.seek);
  const kinds = Object.keys(KIND_ZH) as (keyof typeof KIND_ZH)[];
  return (
    <div className="min-w-0 overflow-x-auto px-4 py-6 md:px-10">
      <div className="min-w-[640px] space-y-2">
        {kinds
          .filter((k) => MESSAGES.some((m) => m.kind === k))
          .map((k) => (
            <div key={k} className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-2">
              <p className="font-mono text-[10px] text-subtle">{KIND_ZH[k]}</p>
              <div className="relative h-8 rounded-sm bg-inset">
                {MESSAGES.filter((m) => m.kind === k).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-label={m.title.beginner}
                    onClick={() => {
                      setMsgId(m.id);
                      seek(m.t);
                    }}
                    className={cn(
                      "absolute top-1 h-6 w-2.5 rounded-sm",
                      t >= m.t ? (m.error ? "bg-warn" : "bg-accent") : "bg-steel/30",
                    )}
                    style={{ left: `${(m.t / TOTAL_DURATION) * 100}%` }}
                  />
                ))}
                <span className="pointer-events-none absolute inset-y-0 w-px bg-fg/40" style={{ left: `${(t / TOTAL_DURATION) * 100}%` }} />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function Inspector({ cast, onClose }: { cast: CastId; onClose: () => void }) {
  const layer = useApp((s) => s.layer);
  const t = useApp((s) => s.t);
  const c = card(cast);
  const role = ROLES.find((r) => r.id === cast);
  const inbox = msgsAt(t).filter((m) => m.to === cast);
  const last = inbox.at(-1);
  if (!c) return null;
  return (
    <div className="border-t border-line px-4 py-6 md:px-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{c.role}</p>
          <h2 className="mt-1 font-display text-2xl">{c.name}</h2>
          <p className="mt-2 text-sm text-muted">{role?.job ?? c.caps.join(" · ")}</p>
        </div>
        <Button variant="ghost" onClick={onClose}>
          關閉
        </Button>
      </div>
      {cast === SLOWEST ? <p className="mt-3 text-sm text-warn">拖慢全局：pdf.parse 2140ms，泳道最長。</p> : null}
      {cast === ERROR_PRONE ? <p className="mt-3 text-sm text-warn">最容易出錯：瀏覽器超時後才重試成功。</p> : null}
      {last ? (
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">收到</dt>
            <dd className="mt-1 text-sm">{last.received}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">做了</dt>
            <dd className="mt-1 text-sm">{last.did}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">回傳</dt>
            <dd className="mt-1 text-sm">{last.returned}</dd>
          </div>
        </dl>
      ) : null}
      <p className="mt-4 text-sm text-muted">{last?.title[layer]}</p>
    </div>
  );
}

function Plain() {
  return (
    <div className="grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10">
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">七種核心角色</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {ROLES.map((r) => (
            <li key={r.id} className="rounded-xl bg-surface p-4 hairline">
              <p className="text-sm">
                {r.title} · {r.runtime}
              </p>
              <p className="mt-2 text-sm text-muted">{r.job}</p>
              <p className="mt-2 font-mono text-[11px] text-steel">{r.caps.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>
      {Object.values(WHY).map((x) => (
        <section key={x.q}>
          <h2 className="font-display text-2xl">{x.q}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{x.a}</p>
        </section>
      ))}
      <section>
        <h2 className="font-display text-2xl">頁面佈局</h2>
        <ul className="mt-4 space-y-3">
          {LAYOUT.map((b) => (
            <li key={b.name}>
              <p className="text-sm">{b.name}</p>
              <p className="text-sm text-muted">{b.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">示範案例</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          主代理接過柏能的任務，請規劃拆步；執行代理讀 PDF；研究代理（法務）與設計代理（業務）並行；驗證發現打架；安全審查停給人類；再重分配寫談判清單。
        </p>
      </section>
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">資料結構</h2>
        <pre className="mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
          {SCHEMA}
        </pre>
      </section>
    </div>
  );
}
