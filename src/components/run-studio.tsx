import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { useMemo, type ReactNode } from "react";
import { DEMO_RUN, STAGE_META, TOTAL_DURATION } from "@/lib/demo-run";
import { eventsForFork, isHumanGateOpenAt, useApp, visibleEvents } from "@/lib/store";
import type { Layer, StageKind, TraceEvent } from "@/lib/trace-types";
import { cn } from "@/lib/utils";
import { HumanGate } from "./human-gate";
import { Button } from "./ui/button";

const KIND_CLASS: Record<StageKind, string> = {
  input: "border-steel/50",
  understand: "border-accent/60",
  reason: "border-fg/30",
  plan: "border-fg/45",
  tool: "border-steel",
  memory: "border-accent",
  handoff: "border-muted",
  human: "border-warn",
  output: "border-ok",
};

export function RunStudio({ focusEventId }: { focusEventId?: string }) {
  const t = useApp((s) => s.t);
  const layer = useApp((s) => s.layer);
  const fork = useApp((s) => s.fork);
  const selectedId = useApp((s) => s.selectedId);
  const playing = useApp((s) => s.playing);
  const speed = useApp((s) => s.speed);
  const play = useApp((s) => s.play);
  const pause = useApp((s) => s.pause);
  const reset = useApp((s) => s.reset);
  const setSpeed = useApp((s) => s.setSpeed);
  const seek = useApp((s) => s.seek);
  const select = useApp((s) => s.select);
  const chooseFork = useApp((s) => s.chooseFork);

  const events = useMemo(() => eventsForFork(fork), [fork]);
  const revealed = useMemo(() => visibleEvents(t, fork), [t, fork]);
  const selected =
    events.find((e) => e.id === (focusEventId ?? selectedId)) ??
    revealed[revealed.length - 1] ??
    events[0];
  const gateOpen = isHumanGateOpenAt(t);
  const caption = selected ? selected.caption[layer] : DEMO_RUN.subtitle;

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-5 md:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">執行畫面</p>
        <h1 className="mt-2 font-display text-2xl tracking-tight md:text-3xl">{DEMO_RUN.title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{DEMO_RUN.subtitle}</p>
        <blockquote className="mt-4 max-w-2xl border-l border-accent/50 pl-4 text-sm leading-relaxed text-fg">
          「{DEMO_RUN.userPrompt}」
        </blockquote>
      </header>

      <Transport
        t={t}
        playing={playing}
        speed={speed}
        onPlay={() => (playing ? pause() : play())}
        onReset={reset}
        onSpeed={setSpeed}
        onSeek={seek}
        gateOpen={gateOpen}
      />

      <div className="border-b border-line bg-inset px-4 py-3 md:px-8">
        <p className="text-[10px] uppercase tracking-[0.18em] text-subtle">這一刻</p>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed md:text-base">{caption}</p>
      </div>

      {gateOpen ? <HumanGate layer={layer} onChoose={chooseFork} /> : null}

      <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.9fr)]">
        <div className="min-w-0 border-b border-line lg:border-b-0 lg:border-r">
          <Timeline
            t={t}
            events={events}
            selectedId={selected?.id ?? null}
            onSelect={select}
            layer={layer}
          />
          <EventList
            events={events}
            t={t}
            selectedId={selected?.id ?? null}
            onSelect={select}
            layer={layer}
          />
        </div>
        <Inspector event={selected} layer={layer} t={t} />
      </div>
    </div>
  );
}

function Transport({
  t,
  playing,
  speed,
  onPlay,
  onReset,
  onSpeed,
  onSeek,
  gateOpen,
}: {
  t: number;
  playing: boolean;
  speed: 0.5 | 1 | 2;
  onPlay: () => void;
  onReset: () => void;
  onSpeed: (s: 0.5 | 1 | 2) => void;
  onSeek: (t: number) => void;
  gateOpen: boolean;
}) {
  const pct = Math.min(100, (t / TOTAL_DURATION) * 100);
  return (
    <div className="flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-8">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label={playing ? "暫停" : "播放"} onClick={onPlay}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="重播" onClick={onReset}>
          <RotateCcw className="size-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="跳到人類閘門" onClick={() => onSeek(23.6)}>
          <SkipForward className="size-4" />
        </Button>
        <span className="ml-2 font-mono text-xs tabular text-muted">
          {t.toFixed(1)}s / {TOTAL_DURATION}s
        </span>
        {gateOpen ? <span className="ml-2 text-xs text-warn">等待人類決定</span> : null}
      </div>
      <input
        type="range"
        min={0}
        max={TOTAL_DURATION}
        step={0.1}
        value={t}
        aria-label="時間軸"
        onChange={(e) => onSeek(Number(e.target.value))}
        className="h-11 w-full accent-accent md:flex-1"
      />
      <div className="flex rounded-md bg-inset p-1">
        {([0.5, 1, 2] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSpeed(s)}
            className={cn(
              "h-9 min-w-11 rounded-sm px-2 font-mono text-xs",
              speed === s ? "bg-elevated text-fg" : "text-muted",
            )}
          >
            {s}×
          </button>
        ))}
      </div>
      <div className="hidden h-1 w-24 overflow-hidden rounded-full bg-elevated md:block" aria-hidden>
        <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Timeline({
  t,
  events,
  selectedId,
  onSelect,
  layer,
}: {
  t: number;
  events: TraceEvent[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  layer: Layer;
}) {
  const width = 920;
  const laneH = 52;
  const height = 24 + DEMO_RUN.agents.length * laneH;
  const xOf = (sec: number) => 128 + (sec / TOTAL_DURATION) * (width - 148);

  return (
    <div className="hidden overflow-x-auto border-b border-line md:block">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-[280px] w-full min-w-[720px]"
        role="img"
        aria-label="代理執行時間軸"
      >
        {DEMO_RUN.agents.map((agent, i) => {
          const y = 20 + i * laneH;
          return (
            <g key={agent.id}>
              <text
                x={16}
                y={y + 22}
                className="fill-muted"
                fontSize="11"
                fontFamily="IBM Plex Sans, Noto Sans TC, sans-serif"
              >
                {agent.name}
              </text>
              <line
                x1={120}
                x2={width - 16}
                y1={y + 18}
                y2={y + 18}
                className="stroke-line"
                strokeWidth="1"
              />
            </g>
          );
        })}
        {events.map((ev) => {
          const agent = DEMO_RUN.agents.find((a) => a.id === ev.agentId);
          if (!agent) return null;
          const y = 20 + agent.lane * laneH;
          const x = xOf(ev.t);
          const w = Math.max(18, (ev.duration / TOTAL_DURATION) * (width - 148));
          const on = t >= ev.t;
          const sel = selectedId === ev.id;
          return (
            <g key={ev.id} className="cursor-pointer" onClick={() => onSelect(ev.id)}>
              <rect
                x={x}
                y={y + 6}
                width={w}
                height={24}
                rx={6}
                className={cn(on ? "fill-elevated" : "fill-inset", sel ? "stroke-fg" : "stroke-line")}
                strokeWidth={sel ? 1.6 : 1}
                opacity={on ? 1 : 0.45}
              />
              <rect
                x={x}
                y={y + 6}
                width={3}
                height={24}
                rx={1}
                className={kindFill(ev.kind)}
                opacity={on ? 1 : 0.4}
              />
              {w > 46 ? (
                <text
                  x={x + 8}
                  y={y + 22}
                  fontSize="9"
                  className="fill-muted"
                  fontFamily="IBM Plex Sans, Noto Sans TC, sans-serif"
                >
                  {STAGE_META[ev.kind].short}
                </text>
              ) : null}
            </g>
          );
        })}
        <line
          x1={xOf(t)}
          x2={xOf(t)}
          y1={8}
          y2={height - 8}
          className="stroke-accent"
          strokeWidth="1.5"
        />
        <circle cx={xOf(t)} cy={10} r={3.5} className="fill-accent" />
        <title>{events.find((e) => e.id === selectedId)?.title[layer]}</title>
      </svg>
    </div>
  );
}

function kindFill(kind: StageKind) {
  switch (kind) {
    case "human":
      return "fill-warn";
    case "output":
      return "fill-ok";
    case "tool":
      return "fill-steel";
    case "memory":
      return "fill-accent";
    default:
      return "fill-muted";
  }
}

function EventList({
  events,
  t,
  selectedId,
  onSelect,
  layer,
}: {
  events: TraceEvent[];
  t: number;
  selectedId: string | null;
  onSelect: (id: string) => void;
  layer: Layer;
}) {
  return (
    <ol className="divide-y divide-line">
      {events.map((ev) => {
        const on = t >= ev.t;
        const agent = DEMO_RUN.agents.find((a) => a.id === ev.agentId);
        return (
          <li key={ev.id}>
            <button
              type="button"
              onClick={() => onSelect(ev.id)}
              className={cn(
                "flex w-full min-h-14 items-start gap-3 px-4 py-3 text-left transition-colors duration-150 md:px-6",
                selectedId === ev.id ? "bg-elevated" : "hover:bg-surface",
                on ? "opacity-100" : "opacity-40",
              )}
            >
              <span
                className={cn(
                  "mt-1 w-14 shrink-0 border-l-2 pl-2 font-mono text-[10px] uppercase tracking-wider text-subtle",
                  KIND_CLASS[ev.kind],
                )}
              >
                {STAGE_META[ev.kind].label}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm">{ev.title[layer]}</span>
                <span className="mt-0.5 block text-xs text-muted">
                  {agent?.name} · {ev.t.toFixed(1)}s
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function Inspector({
  event,
  layer,
  t,
}: {
  event?: TraceEvent;
  layer: Layer;
  t: number;
}) {
  if (!event) {
    return (
      <aside className="p-6 text-sm text-muted">從時間軸點一個步驟，看它實際在做什麼。</aside>
    );
  }
  const agent = DEMO_RUN.agents.find((a) => a.id === event.agentId);
  const tool = DEMO_RUN.tools.find((x) => x.id === event.toolId);
  const mems = DEMO_RUN.memory.filter((m) => event.memoryNodeIds?.includes(m.id));
  const arts = DEMO_RUN.artifacts.filter((a) => event.artifactIds?.includes(a.id));
  const folded = new Set(event.foldedByDefault[layer]);
  const reached = t >= event.t;

  return (
    <aside className="flex flex-col gap-5 p-5 md:p-6">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
          {STAGE_META[event.kind].label}
          {event.fork
            ? ` · 分叉 ${
                event.fork === "negotiate"
                  ? "改談判"
                  : event.fork === "accept"
                    ? "接受"
                    : event.fork === "reject"
                      ? "拒絕"
                      : "自動綜合"
              }`
            : ""}
        </p>
        <h2 className="mt-2 font-display text-xl leading-snug">{event.title[layer]}</h2>
        <p className="mt-1 text-sm text-muted">{agent?.name}</p>
      </div>
      <p className="text-sm leading-relaxed">{event.detail[layer]}</p>

      {tool ? (
        <Fold
          title="工具"
          open={!folded.has("schema")}
          body={
            <div className="space-y-1 text-sm">
              <p>
                {tool.name} · {tool.server} · {tool.protocol.toUpperCase()}
              </p>
              <p className="text-muted">{tool.purpose[layer]}</p>
            </div>
          }
        />
      ) : null}

      {layer !== "beginner" && event.toolArgs ? (
        <Fold
          title="參數"
          open={!folded.has("raw")}
          body={<pre className="overflow-x-auto font-mono text-[11px] text-steel">{event.toolArgs}</pre>}
        />
      ) : null}

      {layer === "pro" && event.toolResult ? (
        <Fold
          title="回傳"
          open={!folded.has("raw")}
          body={<pre className="overflow-x-auto font-mono text-[11px] text-steel">{event.toolResult}</pre>}
        />
      ) : null}

      {mems.length ? (
        <Fold
          title={event.memoryOp === "write" ? "寫入記憶" : "讀取記憶"}
          open={!folded.has("scores")}
          body={
            <ul className="space-y-2 text-sm">
              {mems.map((m) => (
                <li key={m.id}>
                  <span className="text-accent">{m.label}</span>
                  <span className="mt-0.5 block text-muted">{m.content[layer]}</span>
                </li>
              ))}
            </ul>
          }
        />
      ) : null}

      {arts.length ? (
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-subtle">對齊的材料</p>
          <ul className="space-y-2">
            {arts.map((a) => (
              <li key={a.id} className="rounded-md bg-inset px-3 py-2 text-sm">
                <span className="text-xs text-muted">{a.label}</span>
                <p className="mt-1 leading-relaxed">{a.excerpt}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {layer === "pro" ? (
        <Fold
          title="代價"
          open={!folded.has("tokens")}
          body={
            <p className="font-mono text-xs text-muted">
              {event.tokens ? `in ${event.tokens.in} / out ${event.tokens.out}` : "—"}
              {event.latencyMs ? ` · ${event.latencyMs}ms` : ""}
              {` · t=${event.t.toFixed(1)}`}
            </p>
          }
        />
      ) : null}

      {!reached ? (
        <p className="text-xs text-subtle">這個步驟尚未走到。按播放，或直接點它跳過去。</p>
      ) : null}
    </aside>
  );
}

function Fold({
  title,
  open,
  body,
}: {
  title: string;
  open: boolean;
  body: ReactNode;
}) {
  return (
    <details open={open} className="rounded-md bg-inset px-3 py-2">
      <summary className="cursor-pointer text-[10px] uppercase tracking-[0.16em] text-subtle">
        {title}
        {!open ? "（此層預設折疊）" : ""}
      </summary>
      <div className="mt-2">{body}</div>
    </details>
  );
}
