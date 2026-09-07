import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { useMemo, useState } from "react";
import { DEMO_RUN, STAGE_META, TOTAL_DURATION } from "@/lib/demo-run";
import {
  BRANCH,
  CASE_LINES,
  DIFF_AUTO_FIX,
  FINDINGS,
  LAYOUT,
  MUTATIONS,
  PLAIN,
  SCHEMA,
  TREE_POS,
} from "@/lib/replay";
import { eventsForFork, useApp, visibleEvents } from "@/lib/store";
import type { ForkId, TraceEvent } from "@/lib/trace-types";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type Page = "play" | "tree" | "debug" | "diff" | "plain";

export function ReplayStudio() {
  const [page, setPage] = useState<Page>("play");
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">重播 / 分叉 / 除錯</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">重看當時怎麼做，從那一步改路線</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          先重播失敗軌：衝突被綜合、空箱變綠燈、記憶被教壞。再從 21.6 秒分叉，換策略重跑成功。不是再聊一次。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["play", "重播"],
              ["tree", "分叉樹"],
              ["debug", "除錯"],
              ["diff", "比較"],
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
      <ForkBar />
      {page === "play" ? <PlayView /> : null}
      {page === "tree" ? <TreeView /> : null}
      {page === "debug" ? <DebugView /> : null}
      {page === "diff" ? <DiffView /> : null}
      {page === "plain" ? <PlainView /> : null}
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
  const fork = useApp((s) => s.fork);
  const events = useMemo(() => eventsForFork(fork), [fork]);
  const step = () => {
    const next = events.find((e) => e.t > t + 0.05);
    if (next) seek(next.t);
  };
  return (
    <div className="flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label={playing ? "暫停" : "播放"} onClick={() => (playing ? pause() : play())}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="下一步" onClick={step}>
          <SkipForward className="size-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="回到起點" onClick={reset}>
          <RotateCcw className="size-4" />
        </Button>
        <span className="ml-2 font-mono text-xs tabular text-muted">{t.toFixed(1)}s</span>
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

function ForkBar() {
  const fork = useApp((s) => s.fork);
  const chooseFork = useApp((s) => s.chooseFork);
  const order: ForkId[] = ["auto", "negotiate", "accept", "reject"];
  return (
    <div className="flex max-w-full gap-1 overflow-x-auto border-b border-line px-4 py-2 md:px-10">
      {order.map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => chooseFork(id)}
          className={cn(
            "min-h-10 shrink-0 rounded-full px-3 text-xs",
            fork === id ? "bg-elevated text-fg" : "text-muted",
            id === "auto" && fork === id ? "text-warn" : "",
          )}
        >
          {BRANCH[id].title}
          {BRANCH[id].kind === "fail" ? " · 失敗" : ""}
          {BRANCH[id].kind === "fix" ? " · 成功" : ""}
        </button>
      ))}
    </div>
  );
}

function PlayView() {
  const t = useApp((s) => s.t);
  const fork = useApp((s) => s.fork);
  const layer = useApp((s) => s.layer);
  const selectedId = useApp((s) => s.selectedId);
  const select = useApp((s) => s.select);
  const events = useMemo(() => eventsForFork(fork), [fork]);
  const revealed = useMemo(() => visibleEvents(t, fork), [t, fork]);
  const selected =
    DEMO_RUN.events.find((e) => e.id === selectedId) ??
    revealed[revealed.length - 1] ??
    events[0];

  return (
    <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <ol className="min-w-0 divide-y divide-line border-b border-line lg:border-b-0 lg:border-r">
        {events.map((e) => {
          const on = t >= e.t - 0.05;
          const active = selected?.id === e.id;
          const hit = FINDINGS.some((f) => f.eventId === e.id);
          return (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => select(e.id)}
                className={cn(
                  "flex min-h-14 w-full flex-col gap-1 px-4 py-4 text-left md:px-10",
                  on ? "" : "opacity-35",
                  active ? "bg-elevated" : "",
                )}
              >
                <span className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-[11px] text-subtle">{e.t.toFixed(1)}s</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {STAGE_META[e.kind].label}
                  </span>
                  {hit ? <span className="text-xs text-warn">除錯點</span> : null}
                </span>
                <span className="text-sm">{e.title[layer]}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <aside className="min-w-0 px-4 py-6 md:px-8">
        {selected ? <Detail event={selected} /> : <p className="text-sm text-muted">選一步來看當時上下文。</p>}
      </aside>
    </div>
  );
}

function Detail({ event }: { event: TraceEvent }) {
  const layer = useApp((s) => s.layer);
  const finding = FINDINGS.find((f) => f.eventId === event.id);
  const tool = DEMO_RUN.tools.find((x) => x.id === event.toolId);
  return (
    <>
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">當下上下文</p>
      <h2 className="mt-2 font-display text-2xl">{event.title[layer]}</h2>
      <p className="mt-3 text-sm leading-relaxed">{event.caption[layer]}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{event.detail[layer]}</p>
      {event.toolArgs ? (
        <>
          <h3 className="mt-6 font-mono text-[10px] uppercase tracking-wider text-subtle">
            工具輸入 · {tool?.name}
          </h3>
          <pre className="mt-2 max-w-full overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel">
            {event.toolArgs}
          </pre>
        </>
      ) : null}
      {event.toolResult ? (
        <>
          <h3 className="mt-4 font-mono text-[10px] uppercase tracking-wider text-subtle">工具輸出</h3>
          <pre className="mt-2 max-w-full overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel">
            {event.toolResult}
          </pre>
        </>
      ) : null}
      {event.memoryOp ? (
        <p className="mt-4 text-sm">
          記憶{event.memoryOp === "write" ? "寫入" : "讀取"} · {(event.memoryNodeIds ?? []).join("、")}
        </p>
      ) : null}
      {event.tokens ? (
        <p className="mt-2 font-mono text-[11px] text-steel">
          tokens {event.tokens.in} → {event.tokens.out}
        </p>
      ) : null}
      {finding ? <p className="mt-4 text-sm text-warn">{finding.kind}：{finding.title}</p> : null}
    </>
  );
}

function TreeView() {
  const fork = useApp((s) => s.fork);
  const chooseFork = useApp((s) => s.chooseFork);
  const pos = Object.fromEntries(TREE_POS.map((n) => [n.id, n]));
  const edges: [string, string][] = [
    ["root", "auto"],
    ["root", "gate"],
    ["gate", "negotiate"],
    ["gate", "accept"],
    ["gate", "reject"],
  ];
  return (
    <div className="min-w-0 overflow-x-auto px-4 py-8 md:px-10">
      <svg viewBox="0 0 660 320" className="h-[320px] w-full min-w-[560px]" role="img" aria-label="分叉樹">
        {edges.map(([a, b]) => {
          const p = pos[a];
          const q = pos[b];
          const on = b === fork || (b === "gate" && fork !== "auto") || a === "root";
          return (
            <line
              key={`${a}-${b}`}
              x1={p.x + 50}
              y1={p.y}
              x2={q.x - 50}
              y2={q.y}
              className={on ? "stroke-accent/70" : "stroke-line"}
              strokeWidth={on ? 1.6 : 1}
            />
          );
        })}
        {TREE_POS.map((n) => {
          const active = n.id === fork || n.id === "root" || (n.id === "gate" && fork !== "auto");
          const clickable = n.id !== "root" && n.id !== "gate";
          return (
            <g key={n.id}>
              <rect
                x={n.x - 70}
                y={n.y - 20}
                width={140}
                height={40}
                rx={8}
                className={cn("fill-elevated", n.id === "auto" ? "stroke-warn" : "stroke-line")}
                strokeWidth={active ? 1.8 : 1}
              />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" className="fill-fg">
                {n.label}
              </text>
              {clickable ? (
                <rect
                  x={n.x - 70}
                  y={n.y - 20}
                  width={140}
                  height={40}
                  rx={8}
                  className="fill-transparent cursor-pointer"
                  onClick={() => chooseFork(n.id as ForkId)}
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {MUTATIONS.map((m) => (
          <li key={m.id} className="rounded-xl bg-surface p-4 hairline">
            <p className="text-sm">{m.title}</p>
            <p className="mt-1 text-sm text-muted">{m.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DebugView() {
  const select = useApp((s) => s.select);
  const chooseFork = useApp((s) => s.chooseFork);
  const go = (eventId: string) => {
    if (eventId.endsWith("x")) chooseFork("auto");
    select(eventId);
  };
  return (
    <div className="px-4 py-8 md:px-10">
      <ul className="divide-y divide-line border-y border-line">
        {FINDINGS.map((f) => (
          <li key={f.id}>
            <button type="button" onClick={() => go(f.eventId)} className="w-full py-4 text-left">
              <p className="font-mono text-[10px] uppercase tracking-wider text-warn">{f.kind}</p>
              <p className="mt-1 text-sm">{f.title}</p>
              <p className="mt-1 text-sm text-muted">{f.body}</p>
              <p className="mt-1 font-mono text-[11px] text-subtle">{f.t.toFixed(1)}s · {f.eventId}</p>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-xl bg-elevated p-5">
        <h2 className="font-display text-xl">手動修正後續流程</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          從衝突那一步複製分支：關掉自動綜合，空箱保持空箱。然後重跑成功軌。
        </p>
        <Button className="mt-4" variant="accent" onClick={() => chooseFork("negotiate")}>
          分叉重跑 · 改談判
        </Button>
      </div>
    </div>
  );
}

function DiffView() {
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">失敗軌 vs 分叉成功</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-[0.14em] text-subtle">
              <th className="py-3 pr-4 font-medium">看哪裡</th>
              <th className="py-3 pr-4 font-medium">自動綜合（失敗）</th>
              <th className="py-3 font-medium">改談判（成功）</th>
            </tr>
          </thead>
          <tbody>
            {DIFF_AUTO_FIX.map((d) => (
              <tr key={d.label} className="border-b border-line align-top">
                <td className="py-4 pr-4 text-muted">{d.label}</td>
                <td className="py-4 pr-4">{d.fail}</td>
                <td className="py-4">{d.fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PlainView() {
  return (
    <div className="grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10">
      {Object.values(PLAIN).map((x) => (
        <section key={x.q}>
          <h2 className="font-display text-2xl">{x.q}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{x.a}</p>
        </section>
      ))}
      <section>
        <h2 className="font-display text-2xl">視覺元件</h2>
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
        <h2 className="font-display text-2xl">完整案例</h2>
        <ol className="mt-4 space-y-3">
          {CASE_LINES.map((line, i) => (
            <li key={line} className="text-sm leading-relaxed text-muted">
              <span className="font-mono text-[11px] text-subtle">{i + 1}. </span>
              {line}
            </li>
          ))}
        </ol>
      </section>
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">狀態資料模型</h2>
        <pre className="mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
          {SCHEMA}
        </pre>
      </section>
    </div>
  );
}
