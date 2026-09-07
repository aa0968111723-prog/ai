import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { useMemo, useState } from "react";
import { DEMO_RUN, TOTAL_DURATION } from "@/lib/demo-run";
import {
  beatAt,
  beatsFor,
  COMPONENTS,
  INTERACTIONS,
  nextBeat,
  STATES,
  STATIONS,
  VIEW_META,
  WHY_KINDS,
  type ObserveMode,
  type SimView,
  type StationId,
} from "@/lib/flow-sim";
import { isHumanGateOpenAt, useApp } from "@/lib/store";
import type { ForkId, Layer } from "@/lib/trace-types";
import { cn } from "@/lib/utils";
import { HumanGate } from "./human-gate";
import { Button } from "./ui/button";

type PageMode = "sim" | "layout" | "rules" | "script";

export function FlowStudio() {
  const [page, setPage] = useState<PageMode>("sim");
  const [view, setView] = useState<SimView>("simple");
  const [observe, setObserve] = useState<ObserveMode>("replay");

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">執行模擬</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">九站流程</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          同一條合約審查，用標準九站走一遍。讓外行看見它正在做什麼，而不是一串聊天氣泡。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["sim", "模擬"],
              ["layout", "布局"],
              ["rules", "元件與規則"],
              ["script", "Demo 劇本"],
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

      {page === "sim" ? (
        <SimPanel view={view} setView={setView} observe={observe} setObserve={setObserve} />
      ) : null}
      {page === "layout" ? <LayoutPanel /> : null}
      {page === "rules" ? <RulesPanel /> : null}
      {page === "script" ? <ScriptPanel view={view} /> : null}
    </div>
  );
}

function SimPanel({
  view,
  setView,
  observe,
  setObserve,
}: {
  view: SimView;
  setView: (v: SimView) => void;
  observe: ObserveMode;
  setObserve: (m: ObserveMode) => void;
}) {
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
  const beat = useMemo(() => beatAt(t, fork), [t, fork]);
  const station = STATIONS.find((s) => s.id === beat.station)!;
  const event = DEMO_RUN.events.find((e) => e.id === beat.eventId);
  const live = observe === "live";

  const go = (dir: 1 | -1) => {
    const n = nextBeat(t, fork, dir);
    if (!n) return;
    if (live && dir === -1) return;
    seek(n.t);
  };

  const jumpStation = (id: StationId) => {
    if (live) return;
    const list = beatsFor(fork);
    const same = list.filter((b) => b.station === id);
    const upcoming = same.find((b) => b.t >= t - 0.05) ?? same.at(-1);
    if (upcoming) seek(upcoming.t);
  };

  return (
    <>
      <div className="flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10">
        <div className="flex rounded-md bg-inset p-1">
          {(["simple", "research", "engineer"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={cn(
                "min-h-9 rounded-sm px-3 text-xs",
                view === v ? "bg-elevated text-fg" : "text-muted",
              )}
            >
              {VIEW_META[v].label}
            </button>
          ))}
        </div>
        <div className="flex rounded-md bg-inset p-1">
          {(["live", "replay"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setObserve(m)}
              className={cn(
                "min-h-9 rounded-sm px-3 font-mono text-xs uppercase tracking-wider",
                observe === m ? "bg-elevated text-fg" : "text-muted",
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted md:ml-auto">{VIEW_META[view].hint}</p>
      </div>

      <div className="flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label={playing ? "暫停" : "播放"}
            onClick={() => (playing ? pause() : play())}
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="上一步"
            disabled={live}
            onClick={() => go(-1)}
          >
            <SkipBack className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="下一步" onClick={() => go(1)}>
            <SkipForward className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="回到起點" onClick={reset}>
            <RotateCcw className="size-4" />
          </Button>
          <span className="ml-2 font-mono text-xs tabular text-muted">
            {t.toFixed(1)}s · 第 {beat.loop} 圈
          </span>
          {gateOpen ? <span className="ml-2 text-xs text-warn">等待人類</span> : null}
          {live ? <span className="ml-2 font-mono text-[10px] uppercase text-accent">live</span> : null}
        </div>
        {live ? (
          <div className="h-11 flex-1 rounded-md bg-inset">
            <div
              className="h-full rounded-md bg-accent/30"
              style={{ width: `${Math.min(100, (t / TOTAL_DURATION) * 100)}%` }}
            />
          </div>
        ) : (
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
        )}
      </div>

      <Pipeline
        current={beat.station}
        loop={beat.loop}
        t={t}
        fork={fork}
        live={live}
        onJump={jumpStation}
        view={view}
      />

      {gateOpen ? <HumanGate layer={layer} onChoose={chooseFork} compact /> : null}

      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <article className="min-w-0 border-b border-line px-4 py-6 md:px-10 lg:border-b-0 lg:border-r">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
            {station.n}. {station.title} · {beat.actor}
          </p>
          <h2 className="mt-2 font-display text-2xl tracking-tight">{beat.headline[view]}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{beat.now[view]}</p>
          {view !== "simple" ? (
            <p className="mt-4 max-w-2xl text-sm text-muted">圖像：{station.visual}</p>
          ) : null}
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">該顯示</dt>
              <dd className="mt-1 text-sm">{station.show[view]}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">該隱藏</dt>
              <dd className="mt-1 text-sm text-muted">{station.hide[view]}</dd>
            </div>
          </dl>
          {view === "engineer" && event ? (
            <p className="mt-6 font-mono text-[11px] text-steel">
              {event.id} · {event.kind}
              {event.tokens ? ` · tok ${event.tokens.in}/${event.tokens.out}` : ""}
              {event.latencyMs ? ` · ${event.latencyMs}ms` : ""}
              {event.toolId ? ` · ${event.toolId}` : ""}
            </p>
          ) : null}
        </article>
        <aside className="min-w-0 px-4 py-6 md:px-10">
          {beat.why ? (
            <div
              className={cn(
                "rounded-xl p-5 hairline",
                beat.why.kind === "hitl" || beat.why.kind === "stuck"
                  ? "border-warn/40"
                  : "bg-surface",
              )}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                {WHY_KINDS.find((w) => w.id === beat.why?.kind)?.title}
              </p>
              <h3 className="mt-2 font-display text-xl">{beat.why.title}</h3>
              <p className="mt-3 text-sm leading-relaxed">{beat.why.body[view]}</p>
            </div>
          ) : (
            <div className="rounded-xl bg-surface p-5 hairline">
              <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">圖像語言</p>
              <p className="mt-2 font-display text-xl">{station.glyph}</p>
              <p className="mt-3 text-sm leading-relaxed">{station.visual}</p>
              <p className="mt-4 text-sm text-muted">用{station.layout}表示。</p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

function Pipeline({
  current,
  loop,
  t,
  fork,
  live,
  onJump,
  view,
}: {
  current: StationId;
  loop: number;
  t: number;
  fork: ForkId;
  live: boolean;
  onJump: (id: StationId) => void;
  view: SimView;
}) {
  const revealed = new Set(beatsFor(fork).filter((b) => b.t <= t + 0.05).map((b) => b.station));
  return (
    <ol className="grid grid-cols-3 gap-2 border-b border-line px-4 py-5 md:grid-cols-9 md:px-10">
      {STATIONS.map((s, i) => {
        const active = s.id === current;
        const done = revealed.has(s.id) && !active;
        const future = !revealed.has(s.id);
        return (
          <li key={s.id}>
            <button
              type="button"
              disabled={live && future}
              onClick={() => onJump(s.id)}
              className={cn(
                "flex min-h-16 w-full flex-col items-start rounded-lg px-2 py-2 text-left hairline",
                active && "border-accent bg-elevated",
                done && "border-ok/40",
                future && "opacity-40",
              )}
            >
              <span className="font-mono text-[10px] text-subtle">
                {s.n}
                {i < 8 ? " →" : ""}
                {active ? ` ·${loop}` : ""}
              </span>
              <span className="mt-1 text-xs leading-tight md:text-[13px]">
                {view === "simple" ? s.verb : s.title}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function LayoutPanel() {
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">頁面布局</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        上運輸、中脊柱、下當下。不要把時間軸和九站搶同一個視覺焦點——時間軸是運輸，九站才是「它在哪」。
      </p>
      <div className="mt-8 overflow-hidden rounded-xl bg-surface hairline">
        <div className="border-b border-line px-4 py-3 text-xs text-muted">頂欄 · 標題與視圖</div>
        <div className="border-b border-line px-4 py-3 text-xs text-muted">運輸列 · Play Pause Step Live/Replay</div>
        <div className="grid grid-cols-3 gap-2 border-b border-line p-4 md:grid-cols-9">
          {STATIONS.map((s) => (
            <div key={s.id} className="rounded-md bg-inset px-2 py-3 text-center font-mono text-[10px]">
              {s.n} {s.verb}
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-5">
          <div className="border-b border-line px-4 py-8 text-xs text-muted md:col-span-3 md:border-b-0 md:border-r">
            主卡 · 當下站的顯示 / 隱藏 / 人話
          </div>
          <div className="px-4 py-8 text-xs text-muted md:col-span-2">右卡 · 為什麼 / 上下文</div>
        </div>
      </div>
      <ul className="mt-8 max-w-2xl space-y-3 text-sm leading-relaxed text-muted">
        <li>新手：九站用動詞，主卡只留一句，為什麼卡優先於檢查器。</li>
        <li>研究：站名用全稱，顯示櫃子與協定，仍不放 raw JSON。</li>
        <li>工程：主卡底部加事件 id、tokens、span。檢查器可跳執行畫面。</li>
      </ul>
    </div>
  );
}

function RulesPanel() {
  return (
    <div className="grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10">
      <section>
        <h2 className="font-display text-2xl">視覺元件</h2>
        <ul className="mt-5 space-y-4">
          {COMPONENTS.map((c) => (
            <li key={c.name}>
              <p className="text-sm">{c.name}</p>
              <p className="text-sm text-muted">{c.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">互動規則</h2>
        <ul className="mt-5 space-y-4">
          {INTERACTIONS.map((r) => (
            <li key={r.id}>
              <p className="font-mono text-[11px] text-accent">{r.when}</p>
              <p className="mt-1 text-sm text-muted">{r.rule}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">狀態切換</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {STATES.map((s) => (
            <li key={s.id} className="rounded-lg bg-surface p-4 hairline">
              <p className="font-mono text-[11px] text-subtle">{s.id}</p>
              <p className="mt-1">{s.label}</p>
              <p className="mt-2 text-sm text-muted">{s.enter}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function ScriptPanel({ view }: { view: SimView }) {
  const fork = useApp((s) => s.fork);
  const seek = useApp((s) => s.seek);
  const t = useApp((s) => s.t);
  const list = beatsFor(fork);
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">Demo 劇本</h2>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        柏能丟進供應商合約。四個代理走完九站，在第 12 條停下來等你。逐步播放會吸附到這些節拍。
      </p>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {list.map((b) => {
          const st = STATIONS.find((s) => s.id === b.station)!;
          const on = Math.abs(t - b.t) < 0.2;
          return (
            <li key={b.id}>
              <button
                type="button"
                onClick={() => seek(b.t)}
                className={cn(
                  "flex min-h-14 w-full flex-col gap-1 py-4 text-left md:flex-row md:items-baseline md:gap-4",
                  on ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="w-16 shrink-0 font-mono text-[11px]">{b.t.toFixed(1)}s</span>
                <span className="w-24 shrink-0 font-mono text-[11px] text-accent">
                  {st.verb} ·{b.loop}
                </span>
                <span className="text-sm leading-relaxed">{b.headline[view]}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
