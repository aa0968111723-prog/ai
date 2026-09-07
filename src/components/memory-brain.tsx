import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { useMemo, useState } from "react";
import { TOTAL_DURATION } from "@/lib/demo-run";
import {
  COMPONENTS,
  HITS,
  INJECT_SLOTS,
  INTERACTIONS,
  itemById,
  KINDS,
  kindOf,
  lastOp,
  LAYOUT,
  LINKS,
  matchesFilter,
  MEMORIES,
  MYTHS,
  nextMemOp,
  readSet,
  retrieveStepAt,
  RETRIEVE_STEPS,
  SCHEMA_TS,
  SCRIPT,
  STEP_SEEK,
  TRUST_LABEL,
  trustOf,
  usageOf,
  writeSet,
  ZONES,
  type MemFilter,
  type MemItem,
  type MemKind,
  type PageMode,
  type RetrieveStep,
  type Trust,
  type Usage,
} from "@/lib/memory";
import { useApp } from "@/lib/store";
import type { ForkId, Layer } from "@/lib/trace-types";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

const FILTERS: { id: MemFilter; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "read", label: "本次讀過" },
  { id: "used", label: "影響結果" },
  { id: "untrusted", label: "過期或不可信" },
  { id: "written", label: "本次新寫" },
];

const USAGE_LABEL: Record<Usage, string> = {
  used: "影響了結果",
  unused: "讀了但沒用",
  wrote: "本次寫入",
  pending: "尚未登場",
};

export function MemoryBrain() {
  const [page, setPage] = useState<PageMode>("lab");
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">記憶腦</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">它記得什麼，從哪裡來，會不會教壞下次</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          不是聊天紀錄，不是便利貼牆。七種櫃子：會話、工作、情節、語意、偏好、檔案、任務狀態。讀過、用過、寫過、污染，都要能指認。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["lab", "研究室"],
              ["retrieve", "檢索"],
              ["kinds", "七種記憶"],
              ["plan", "規劃與模型"],
              ["script", "完整案例"],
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
      {page === "lab" ? <Lab /> : null}
      {page === "retrieve" ? <Retrieve /> : null}
      {page === "kinds" ? <Kinds /> : null}
      {page === "plan" ? <Plan /> : null}
      {page === "script" ? <CaseScript /> : null}
    </div>
  );
}

function Transport({
  onStep,
  stepLabel,
}: {
  onStep: () => void;
  stepLabel: string;
}) {
  const t = useApp((s) => s.t);
  const playing = useApp((s) => s.playing);
  const play = useApp((s) => s.play);
  const pause = useApp((s) => s.pause);
  const reset = useApp((s) => s.reset);
  const seek = useApp((s) => s.seek);
  return (
    <div className="flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10">
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label={playing ? "暫停" : "播放"} onClick={() => (playing ? pause() : play())}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="下一步記憶" onClick={onStep}>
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
        aria-label="記憶時鐘"
        onChange={(e) => seek(Number(e.target.value))}
        className="h-11 w-full accent-accent md:flex-1"
      />
      <p className="hidden text-xs text-subtle md:block">{stepLabel}</p>
    </div>
  );
}

function Lab() {
  const t = useApp((s) => s.t);
  const fork = useApp((s) => s.fork);
  const layer = useApp((s) => s.layer);
  const seek = useApp((s) => s.seek);
  const [picked, setPicked] = useState<string | null>(null);
  const [filter, setFilter] = useState<MemFilter>("all");
  const op = lastOp(t, fork);
  const reads = readSet(t, fork);
  const writes = writeSet(t, fork);
  const liveId = picked && isVisible(picked, t, fork) ? picked : op?.itemIds[0] ?? "w-task";
  const live = itemById(liveId) ?? MEMORIES[0];

  const pick = (id: string) => {
    setPicked(id);
    const item = itemById(id);
    if (item?.bornAt !== undefined && t < item.bornAt) seek(item.bornAt);
  };

  const step = () => {
    const n = nextMemOp(t, fork);
    if (n) {
      setPicked(n.itemIds[0] ?? null);
      seek(n.t);
    }
  };

  const cards = MEMORIES.filter((m) => m.onMap && isVisible(m.id, t, fork) && matchesFilter(m.id, filter, t, fork));

  return (
    <>
      <Transport onStep={step} stepLabel={op ? op.headline[layer] : "尚未讀寫"} />
      <p className="border-b border-line bg-inset px-4 py-3 text-sm leading-relaxed md:px-10">
        {op ? op.headline[layer] : "播放之後，讀會點亮，寫會留下新點。"}
      </p>
      <div className="flex max-w-full gap-1 overflow-x-auto border-b border-line px-4 py-3 md:px-10">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={cn(
              "min-h-11 shrink-0 rounded-md px-3 text-sm",
              filter === f.id ? "bg-elevated text-fg" : "text-muted hover:text-fg",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="min-w-0 border-b border-line lg:border-b-0 lg:border-r">
          <Map
            t={t}
            fork={fork}
            selected={live.id}
            reads={reads}
            writes={writes}
            onPick={pick}
          />
        </div>
        <Inspector item={live} t={t} fork={fork} layer={layer} onPick={pick} />
      </div>
      <ul className="grid gap-3 px-4 py-6 md:grid-cols-2 md:px-10">
        {cards.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => pick(m.id)}
              className={cn(
                "w-full rounded-xl p-5 text-left hairline",
                live.id === m.id ? "bg-elevated" : "bg-surface",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm">{m.label}</h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  {kindOf(m.kind)?.label}
                  {writes.has(m.id) ? " · 寫" : reads.has(m.id) ? " · 讀" : ""}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.content[layer]}</p>
              <p className="mt-3 text-xs text-subtle">
                {USAGE_LABEL[usageOf(m.id, t, fork)]} · {TRUST_LABEL[trustOf(m.id, t, fork)]}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function isVisible(id: string, t: number, fork: ForkId) {
  const item = itemById(id);
  if (!item) return false;
  if (item.preexist) return true;
  if (item.bornAt === undefined) return true;
  if (t + 0.05 < item.bornAt) return false;
  if (item.bornForks && !item.bornForks.includes(fork)) return false;
  return true;
}

function Map({
  t,
  fork,
  selected,
  reads,
  writes,
  onPick,
}: {
  t: number;
  fork: ForkId;
  selected: string;
  reads: Set<string>;
  writes: Set<string>;
  onPick: (id: string) => void;
}) {
  const nodes = MEMORIES.filter((m) => m.onMap);
  const pos = (id: string) => nodes.find((n) => n.id === id);
  return (
    <div className="min-w-0 overflow-x-auto px-4 py-6 md:px-8">
      <svg viewBox="0 0 720 480" className="mx-auto h-auto w-full min-w-[640px] max-w-[720px]" role="img" aria-label="記憶事務所地圖">
        {ZONES.map((z) => (
          <g key={z.id}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx="14"
              className="fill-inset stroke-line"
              strokeWidth="1"
            />
            <text x={z.x + 14} y={z.y + 22} className="fill-subtle" fontSize="10" fontFamily="IBM Plex Mono, ui-monospace, monospace">
              {z.label}
            </text>
          </g>
        ))}
        {LINKS.map((l) => {
          const a = pos(l.from);
          const b = pos(l.to);
          if (!a || !b) return null;
          const aOn = isVisible(a.id, t, fork);
          const bOn = isVisible(b.id, t, fork);
          if (!aOn || !bOn) return null;
          const hot = selected === a.id || selected === b.id;
          return (
            <line
              key={`${l.from}-${l.to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={hot ? "stroke-accent" : "stroke-line"}
              strokeWidth={hot ? 1.8 : 1}
              strokeDasharray={l.weak ? "4 4" : undefined}
              opacity={hot ? 1 : 0.7}
            />
          );
        })}
        {nodes.map((m) => {
          const on = isVisible(m.id, t, fork);
          const lit = reads.has(m.id) || writes.has(m.id);
          const tr = trustOf(m.id, t, fork);
          const fill = nodeFill(on, lit, writes.has(m.id), tr, selected === m.id);
          return (
            <g
              key={m.id}
              className="cursor-pointer"
              onClick={() => onPick(m.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onPick(m.id);
              }}
              role="button"
              tabIndex={0}
              aria-label={m.label}
            >
              <circle cx={m.x} cy={m.y} r="18" className="fill-transparent" />
              <circle
                cx={m.x}
                cy={m.y}
                r={selected === m.id ? 9 : on && lit ? 7 : 5}
                className={fill}
                opacity={on ? 1 : 0.2}
              />
              <text
                x={m.x}
                y={m.y + 22}
                textAnchor="middle"
                fontSize="9"
                className={on ? "fill-muted" : "fill-subtle"}
              >
                {shortLabel(m)}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-3 text-center text-xs text-subtle">實線是作證；虛線是讀了但沒當成綠燈。</p>
    </div>
  );
}

function shortLabel(m: MemItem) {
  if (m.id === "s-policy") return "LEGAL-04";
  if (m.id === "s-vendor") return "供應商";
  if (m.id === "e-2025") return "2025 舊案";
  if (m.id === "e-2026") return "本次紀錄";
  if (m.id === "f-pdf") return "第 12 條原文";
  if (m.id === "u-pref") return "彙報口味";
  if (m.id === "p-sop") return "SOP";
  if (m.id === "t-gate") return "進度";
  if (m.id === "n-session") return "這一輪";
  if (m.id === "w-task") return "任務";
  if (m.id === "w-clause") return "第 12 條";
  return m.label;
}

function nodeFill(on: boolean, lit: boolean, wrote: boolean, trust: Trust, selected: boolean) {
  if (!on) return "fill-muted";
  if (trust === "polluted") return "fill-danger";
  if (trust === "unverified" && wrote) return "fill-warn";
  if (selected) return "fill-accent";
  if (wrote) return "fill-ok";
  if (lit) return "fill-accent";
  return "fill-muted";
}

function Inspector({
  item,
  t,
  fork,
  layer,
  onPick,
}: {
  item: MemItem;
  t: number;
  fork: ForkId;
  layer: Layer;
  onPick: (id: string) => void;
}) {
  const kind = kindOf(item.kind);
  const trust = trustOf(item.id, t, fork);
  const usage = usageOf(item.id, t, fork);
  const related = LINKS.filter((l) => l.from === item.id || l.to === item.id);
  return (
    <aside className="min-w-0 px-4 py-6 md:px-8">
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
        {kind?.label} · {TRUST_LABEL[trust]}
      </p>
      <h2 className="mt-2 font-display text-2xl tracking-tight">{item.label}</h2>
      <p className="mt-3 text-sm leading-relaxed">{item.content[layer]}</p>
      <p className="mt-3 text-sm text-muted">{item.purpose}</p>
      <dl className="mt-6 grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-md bg-surface p-3 hairline">
          <dt className="text-subtle">用途</dt>
          <dd className="mt-1 leading-relaxed">{kind?.purpose}</dd>
        </div>
        <div className="rounded-md bg-surface p-3 hairline">
          <dt className="text-subtle">時效</dt>
          <dd className="mt-1 leading-relaxed">{kind?.ttl}</dd>
        </div>
        <div className="rounded-md bg-surface p-3 hairline">
          <dt className="text-subtle">風險</dt>
          <dd className="mt-1 leading-relaxed">{kind?.risk}</dd>
        </div>
        <div className="rounded-md bg-surface p-3 hairline">
          <dt className="text-subtle">限制</dt>
          <dd className="mt-1 leading-relaxed">{kind?.limit}</dd>
        </div>
      </dl>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-subtle">這一刻</p>
      <p className="mt-2 text-sm">{USAGE_LABEL[usage]}</p>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-subtle">知識來源鏈</p>
      <ol className="mt-3 space-y-2">
        {item.chain.map((step, i) => (
          <li key={step} className="flex gap-3 text-sm leading-relaxed">
            <span className="font-mono text-[10px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      {related.length ? (
        <div className="mt-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">關聯</p>
          <ul className="mt-2 space-y-2">
            {related.map((l) => {
              const other = l.from === item.id ? l.to : l.from;
              const o = itemById(other);
              return (
                <li key={`${l.from}-${l.to}`}>
                  <button
                    type="button"
                    onClick={() => onPick(other)}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hairline hover:bg-elevated"
                  >
                    {l.label} · {o?.label}
                    {l.weak ? "（弱）" : ""}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </aside>
  );
}

function Retrieve() {
  const t = useApp((s) => s.t);
  const fork = useApp((s) => s.fork);
  const layer = useApp((s) => s.layer);
  const seek = useApp((s) => s.seek);
  const step = retrieveStepAt(t);
  const shown = useMemo(() => {
    const i = RETRIEVE_STEPS.findIndex((s) => s.id === step);
    if (i <= 1) return HITS;
    if (i === 2) return [...HITS].sort((a, b) => b.score - a.score);
    if (i >= 3) return [...HITS].sort((a, b) => b.score - a.score);
    return HITS;
  }, [step]);

  const go = (id: RetrieveStep) => seek(STEP_SEEK[id]);
  const next = () => {
    const n = nextMemOp(t, fork);
    if (n) seek(n.t);
    else seek(Math.min(TOTAL_DURATION, t + 2));
  };

  return (
    <>
      <Transport onStep={next} stepLabel="檢索發生在 13.4s 那一次問櫃子" />
      <ol className="grid grid-cols-3 gap-1 border-b border-line px-4 py-4 md:grid-cols-6 md:px-10">
        {RETRIEVE_STEPS.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => go(s.id)}
              className={cn(
                "h-full w-full rounded-md px-2 py-3 text-left hairline",
                step === s.id ? "border-accent bg-elevated" : "opacity-55 hover:opacity-100",
              )}
            >
              <p className="font-mono text-[10px] text-subtle">{s.n}</p>
              <p className="text-[11px] leading-tight md:text-xs">{s.title}</p>
            </button>
          </li>
        ))}
      </ol>
      <p className="border-b border-line bg-inset px-4 py-3 text-sm leading-relaxed md:px-10">
        {RETRIEVE_STEPS.find((s) => s.id === step)?.show}
      </p>
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0 border-b border-line px-4 py-6 md:px-10 lg:border-b-0 lg:border-r">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">查詢</p>
          <h2 className="mt-2 font-display text-2xl tracking-tight">對方幾乎不用負責，公司能不能接受？</h2>
          <p className="mt-2 text-sm text-muted">
            {layer === "beginner"
              ? "它不是靠感覺。它去問櫃子。"
              : layer === "semi"
                ? "stores=[semantic, episodic] k=5 min_score=0.72"
                : "corp.memory::retrieve q='unlimited liability waiver'"}
          </p>
          <ul className="mt-6 space-y-3">
            {shown.map((h) => {
              const item = itemById(h.id);
              const dim = step === "select" || step === "inject" || step === "use" ? !h.selected : false;
              return (
                <li
                  key={h.id}
                  className={cn("rounded-xl p-4 hairline", dim ? "opacity-40" : "bg-surface")}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm">{item?.label}</p>
                    <span className="font-mono text-xs tabular text-subtle">{h.score.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 h-1 rounded-full bg-inset">
                    <div className="h-1 rounded-full bg-accent" style={{ width: `${h.score * 100}%` }} />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{h.selected ? h.why : h.whyNot}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="min-w-0 px-4 py-6 md:px-8">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
            {step === "inject" || step === "use" ? "注入上下文" : "這一刻還沒塞進去"}
          </p>
          <div className="mt-4 space-y-3">
            {INJECT_SLOTS.map((s) => (
              <article
                key={s.id}
                className={cn(
                  "rounded-xl p-4 hairline",
                  step === "inject" || step === "use" ? "bg-elevated" : "opacity-40",
                )}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{s.slot}</p>
                <p className="mt-2 text-sm leading-relaxed">{s.line}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            {step === "use"
              ? "使用：硬約束觸發閘門。空搜尋沒有被當成可以過。"
              : "選中之後才會進信封。進了信封，也不等於最後用了——還要看下一步有沒有真的引用。"}
          </p>
          <p className="mt-4 text-xs text-subtle">預設折疊：{RETRIEVE_STEPS.find((s) => s.id === step)?.hide}</p>
        </div>
      </div>
    </>
  );
}

function Kinds() {
  const [open, setOpen] = useState<MemKind | "myth" | null>("working");
  return (
    <div className="px-4 py-8 md:px-10">
      <p className="max-w-2xl text-sm leading-relaxed text-muted">
        七種不是裝飾。每種有用途、時效、風險、限制。入門層先懂比喻；專業層才看鍵名。
      </p>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {KINDS.map((k) => (
          <li key={k.id}>
            <button
              type="button"
              onClick={() => setOpen(open === k.id ? null : k.id)}
              className={cn(
                "w-full rounded-xl p-5 text-left hairline",
                open === k.id ? "bg-elevated" : "bg-surface",
              )}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{k.desk}</p>
              <h2 className="mt-2 font-display text-xl">{k.label}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{k.beginner}</p>
              {open === k.id ? (
                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="text-subtle">用途</dt>
                    <dd className="mt-1 leading-relaxed">{k.purpose}</dd>
                  </div>
                  <div>
                    <dt className="text-subtle">時效</dt>
                    <dd className="mt-1 leading-relaxed">{k.ttl}</dd>
                  </div>
                  <div>
                    <dt className="text-subtle">風險</dt>
                    <dd className="mt-1 leading-relaxed">{k.risk}</dd>
                  </div>
                  <div>
                    <dt className="text-subtle">限制</dt>
                    <dd className="mt-1 leading-relaxed">{k.limit}</dd>
                  </div>
                </dl>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 font-display text-2xl">新手三問</h2>
      <ul className="mt-6 space-y-4">
        {MYTHS.map((m) => (
          <li key={m.id} className="rounded-xl bg-paper p-5 text-ink md:p-6">
            <h3 className="font-display text-lg">{m.title}</h3>
            <p className="mt-3 text-sm leading-relaxed">{m.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Plan() {
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">畫面怎麼排</h2>
      <ol className="mt-6 space-y-3">
        {LAYOUT.map((line, i) => (
          <li key={line} className="flex gap-4 text-sm leading-relaxed">
            <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
            <span>{line}</span>
          </li>
        ))}
      </ol>
      <h2 className="mt-12 font-display text-2xl">視覺元件</h2>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {COMPONENTS.map((c) => (
          <li key={c.name} className="rounded-xl bg-surface p-5 hairline">
            <h3 className="text-sm font-medium">{c.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{c.role}</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 font-display text-2xl">互動規則</h2>
      <ul className="mt-6 space-y-3">
        {INTERACTIONS.map((it) => (
          <li key={it.act} className="border-t border-line pt-3 text-sm leading-relaxed">
            <span className="text-fg">{it.act}</span>
            <span className="text-muted"> → {it.result}</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 font-display text-2xl">資料模型</h2>
      <pre className="mt-6 max-w-full overflow-x-auto rounded-xl bg-inset p-4 text-xs leading-relaxed text-steel">
        {SCHEMA_TS}
      </pre>
    </div>
  );
}

function CaseScript() {
  const seek = useApp((s) => s.seek);
  const t = useApp((s) => s.t);
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">同一份新合約，靠舊記憶走完，而不是靠猜</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        柏能丟來一份沒見過的供應商合約。代理不是第一天上班：櫃子裡有政策、有舊案、有他的口味。下面是這次怎麼讀、怎麼用、怎麼寫回去。
      </p>
      <ol className="mt-8 space-y-3">
        {SCRIPT.map((line, i) => {
          const sec = Number.parseFloat(line);
          const active = Number.isFinite(sec) && Math.abs(t - sec) < 2.4;
          return (
            <li key={line}>
              <button
                type="button"
                onClick={() => {
                  if (Number.isFinite(sec)) seek(sec);
                }}
                className={cn(
                  "w-full rounded-xl px-4 py-4 text-left text-sm leading-relaxed hairline",
                  active ? "bg-elevated" : "hover:bg-surface",
                )}
              >
                <span className="mr-3 font-mono text-[10px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                {line}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
