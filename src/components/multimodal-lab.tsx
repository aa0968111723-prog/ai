import { Pause, Play, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { DEMO_RUN, TOTAL_DURATION } from "@/lib/demo-run";
import {
  activeStage,
  cueById,
  cuesAt,
  CUES,
  MM_COMPONENTS,
  MM_SCHEMA,
  MM_STAGES,
  SCRIPT,
  TRACK_META,
  type MediaCue,
  type MmTrack,
} from "@/lib/multimodal";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type Page = "lab" | "plan" | "script";

const WAVE = [28, 62, 44, 80, 36, 70, 52, 90, 40, 66, 48, 74, 32, 58, 84, 46, 72, 38, 64, 54, 78, 42, 68, 50];

export function MultimodalLab() {
  const [page, setPage] = useState<Page>("lab");
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">多模態研究室</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">它看見、聽見、讀到的同一秒</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          柏能拍了一頁、說了一段話、丟了一份 PDF。下面不是附件圖示，是逐步處理：轉錄、抽框、對齊、再決定。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["lab", "研究室"],
              ["plan", "規劃與結構"],
              ["script", "示例劇本"],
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
      {page === "plan" ? <Plan /> : null}
      {page === "script" ? <Script /> : null}
    </div>
  );
}

function Lab() {
  const t = useApp((s) => s.t);
  const layer = useApp((s) => s.layer);
  const playing = useApp((s) => s.playing);
  const play = useApp((s) => s.play);
  const pause = useApp((s) => s.pause);
  const reset = useApp((s) => s.reset);
  const seek = useApp((s) => s.seek);
  const [picked, setPicked] = useState<string | null>(null);
  const live = cuesAt(t);
  const cue = (picked && cueById(picked)) || live.at(-1) || CUES[0];
  const stage = activeStage(t);

  const pick = (id: string) => {
    const c = cueById(id);
    if (!c) return;
    setPicked(id);
    seek(c.t);
  };

  return (
    <>
      <div className="flex flex-col gap-3 border-b border-line px-4 py-3 md:flex-row md:items-center md:px-10">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label={playing ? "暫停" : "播放"} onClick={() => (playing ? pause() : play())}>
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </Button>
          <Button variant="ghost" size="icon" aria-label="回到起點" onClick={() => { reset(); setPicked(null); }}>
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
          aria-label="同步時鐘"
          onChange={(e) => {
            setPicked(null);
            seek(Number(e.target.value));
          }}
          className="h-11 w-full accent-accent md:flex-1"
        />
      </div>

      <ol className="grid grid-cols-4 gap-1 border-b border-line px-4 py-4 md:grid-cols-7 md:px-10">
        {MM_STAGES.map((s) => (
          <li
            key={s.id}
            className={cn(
              "rounded-md px-2 py-2 hairline",
              stage === s.id ? "border-accent bg-elevated" : "opacity-50",
            )}
          >
            <p className="font-mono text-[10px] text-subtle">{s.n}</p>
            <p className="text-[11px] leading-tight md:text-xs">{s.title}</p>
          </li>
        ))}
      </ol>

      <SyncAxis t={t} selected={cue.id} onPick={pick} />

      <p className="border-b border-line bg-inset px-4 py-3 text-sm leading-relaxed md:px-10">
        {cue.help}
      </p>

      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="min-w-0 border-b border-line lg:border-b-0 lg:border-r">
          <Viewer cue={cue} layer={layer} />
        </div>
        <Reverse cue={cue} layer={layer} onPick={pick} />
      </div>
    </>
  );
}

function SyncAxis({
  t,
  selected,
  onPick,
}: {
  t: number;
  selected: string;
  onPick: (id: string) => void;
}) {
  const tracks = useMemo(() => Object.keys(TRACK_META) as MmTrack[], []);
  const pct = (x: number) => `${(x / TOTAL_DURATION) * 100}%`;
  return (
    <div className="min-w-0 overflow-x-auto border-b border-line px-4 py-4 md:px-10">
      <div className="min-w-[640px]">
        {tracks.map((track) => (
          <div key={track} className="mb-2 grid grid-cols-[72px_minmax(0,1fr)] items-center gap-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{TRACK_META[track].label}</p>
            <div className="relative h-8 rounded-sm bg-inset">
              <div className="absolute inset-y-0 w-px bg-accent" style={{ left: pct(t) }} />
              {CUES.filter((c) => c.track === track).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={c.title.beginner}
                  onClick={() => onPick(c.id)}
                  className={cn(
                    "absolute top-1 h-6 rounded-sm",
                    selected === c.id ? "bg-accent" : "bg-steel/35 hover:bg-steel/55",
                    t >= c.t && t <= c.t + c.duration ? "ring-1 ring-fg/40" : "",
                  )}
                  style={{ left: pct(c.t), width: `max(12px, ${(c.duration / TOTAL_DURATION) * 100}%)` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Viewer({ cue, layer }: { cue: MediaCue; layer: "beginner" | "semi" | "pro" }) {
  return (
    <div className="px-4 py-6 md:px-10">
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
        {TRACK_META[cue.track].label} · {MM_STAGES.find((s) => s.id === cue.stage)?.title}
      </p>
      <h2 className="mt-2 font-display text-2xl tracking-tight">{cue.title[layer]}</h2>

      {cue.track === "speech" ? <SpeechView cue={cue} /> : null}
      {cue.track === "image" ? <ImageView cue={cue} /> : null}
      {cue.track === "video" ? <VideoView cue={cue} /> : null}
      {cue.track === "document" ? <DocView cue={cue} /> : null}
      {cue.track === "screen" ? <ScreenView cue={cue} /> : null}
      {cue.track === "tool" || cue.track === "decision" ? (
        <div className="mt-6 rounded-xl bg-surface p-5 hairline">
          <p className="text-sm leading-relaxed text-muted">{cue.extract ?? cue.help}</p>
        </div>
      ) : null}
    </div>
  );
}

function SpeechView({ cue }: { cue: MediaCue }) {
  return (
    <div className="mt-6">
      <div className="flex h-16 items-end gap-[3px] rounded-lg bg-inset px-3 py-2" aria-hidden>
        {WAVE.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-sm bg-accent/80"
            style={{ height: `${cue.tone === "著急、警告" ? Math.min(100, h + 12) : h}%` }}
          />
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed">「{cue.transcript}」</p>
      {cue.tone ? <p className="mt-2 text-xs text-muted">語氣：{cue.tone}</p> : null}
    </div>
  );
}

function ImageView({ cue }: { cue: MediaCue }) {
  const b = cue.bbox ?? { x: 20, y: 20, w: 60, h: 40 };
  return (
    <div className="mt-6">
      <div className="relative aspect-[3/4] max-h-[420px] overflow-hidden rounded-xl bg-paper text-ink">
        <p className="absolute left-3 top-3 font-mono text-[10px] tracking-wider text-subtle">
          {cue.artifactId === "img-stamp" ? "用印頁掃描" : "現場照片 · p.8"}
        </p>
        <p className="absolute left-6 top-[18%] right-6 text-[11px] leading-relaxed opacity-50">
          第 12 條 責任限制
        </p>
        <p className="absolute left-6 top-[42%] right-6 text-[11px] leading-relaxed">
          供應商對任何間接、衍生或利潤損失不負責任…
        </p>
        {cue.artifactId === "img-stamp" ? (
          <div className="absolute bottom-10 right-8 flex size-16 items-center justify-center rounded-full border-2 border-danger/70 text-[10px]">
            印
          </div>
        ) : null}
        <div
          className="absolute border-2 border-warn bg-warn/10"
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
        />
      </div>
      {cue.vision ? <p className="mt-3 text-sm text-muted">視覺理解：{cue.vision}</p> : null}
    </div>
  );
}

function VideoView({ cue }: { cue: MediaCue }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {(cue.keyframes ?? []).map((k) => (
        <figure key={k.at} className="rounded-lg bg-elevated p-3">
          <div className="aspect-video rounded-sm bg-inset">
            <div className="flex h-full items-center justify-center">
              <span className="size-2 rounded-full bg-warn" />
            </div>
          </div>
          <figcaption className="mt-2 font-mono text-[10px] text-subtle">{k.at}</figcaption>
          <p className="mt-1 text-[11px] leading-tight">{k.label}</p>
        </figure>
      ))}
    </div>
  );
}

function DocView({ cue }: { cue: MediaCue }) {
  const art = DEMO_RUN.artifacts.find((a) => a.id === cue.artifactId);
  return (
    <article className="mt-6 rounded-xl bg-paper p-6 text-ink">
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{art?.label}</p>
      {cue.artifactId === "pdf-1" ? (
        <p className="mt-4 text-sm leading-[1.8]">
          供應商對任何
          <mark className="bg-warn/40 px-1 text-ink">間接、衍生或利潤損失不負責任</mark>
          ，且其全部責任以已付款項為上限；
          <mark className="bg-danger/30 px-1 text-ink">於故意或重大過失時亦同</mark>。
        </p>
      ) : (
        <p className="mt-4 text-sm leading-relaxed">{cue.extract ?? art?.excerpt}</p>
      )}
      {cue.extract ? <p className="mt-4 text-xs text-subtle">抽取：{cue.extract}</p> : null}
    </article>
  );
}

function ScreenView({ cue }: { cue: MediaCue }) {
  return (
    <div className="mt-6 overflow-hidden rounded-xl bg-surface hairline">
      <div className="flex gap-1 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-danger/70" />
        <span className="size-2 rounded-full bg-warn/70" />
        <span className="size-2 rounded-full bg-ok/70" />
        <span className="ml-2 font-mono text-[10px] text-subtle">閘門 · {cue.ui?.state}</span>
      </div>
      <div className="px-5 py-6">
        <p className="text-sm leading-relaxed">第 12 條幾乎讓對方免責。公司規定不能這樣過。</p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <span className="rounded-md bg-accent px-3 py-2 text-center text-xs text-accent-fg">標成必須改</span>
          <span className="rounded-md px-3 py-2 text-center text-xs hairline">接受例外</span>
        </div>
        <p className="mt-4 text-xs text-muted">操作位置：{cue.ui?.hit}</p>
      </div>
    </div>
  );
}

function Reverse({
  cue,
  layer,
  onPick,
}: {
  cue: MediaCue;
  layer: "beginner" | "semi" | "pro";
  onPick: (id: string) => void;
}) {
  const from = cue.causedBy.map((id) => cueById(id)).filter(Boolean) as MediaCue[];
  const to = cue.leadsTo.map((id) => cueById(id)).filter(Boolean) as MediaCue[];
  return (
    <aside className="min-w-0 px-4 py-6 md:px-8">
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">反查</p>
      <h3 className="mt-2 font-display text-xl">
        {cue.track === "tool" ? "這個結果吃了哪些模態" : cue.track === "decision" ? "這個判斷看過什麼" : "這段媒體影響了什麼"}
      </h3>
      <p className="mt-3 text-sm text-muted">{TRACK_META[cue.track].beginner}</p>
      <section className="mt-6">
        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">來自</p>
        {from.length === 0 ? <p className="mt-2 text-sm text-muted">這是入口。沒有更前的模態。</p> : null}
        <ul className="mt-2 space-y-2">
          {from.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => onPick(c.id)} className="w-full rounded-md px-3 py-2 text-left text-sm hairline hover:bg-elevated">
                {TRACK_META[c.track].label} · {c.title[layer]}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-6">
        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">導致</p>
        {to.length === 0 ? <p className="mt-2 text-sm text-muted">這是出口。可到執行畫面看產物。</p> : null}
        <ul className="mt-2 space-y-2">
          {to.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => onPick(c.id)} className="w-full rounded-md px-3 py-2 text-left text-sm hairline hover:bg-elevated">
                {TRACK_META[c.track].label} · {c.title[layer]}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

function Plan() {
  return (
    <div className="grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10">
      <section>
        <h2 className="font-display text-2xl">頁面規劃</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
          <li>上：七段管線，告訴你現在不是在施法，是在哪一步處理。</li>
          <li>中：七軌同步軸。點色塊 = 跳到那一秒的聲、圖、檔或工具。</li>
          <li>下左：該模態的觀看器（波形、框、關鍵幀、頁、畫面）。</li>
          <li>下右：反查。點語音看決策，點圖看它讀到什麼，點工具看吃了哪些模態。</li>
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">元件清單</h2>
        <ul className="mt-4 space-y-3">
          {MM_COMPONENTS.map((c) => (
            <li key={c.name}>
              <p className="text-sm">{c.name}</p>
              <p className="text-sm text-muted">{c.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">資料結構</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          每一段媒體是一則 MediaCue，對齊執行事件與產物。causedBy / leadsTo 讓反查不必另做圖資料庫。
        </p>
        <pre className="mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
          {MM_SCHEMA}
        </pre>
      </section>
    </div>
  );
}

function Script() {
  const seek = useApp((s) => s.seek);
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">示例劇本</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        使用者上傳圖片，並用語音交代需求。代理逐步處理，而不是直接變出摘要。點任一行可跳到那一秒。
      </p>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {SCRIPT.map((line, i) => {
          const sec = Number(line.split("s")[0]);
          return (
            <li key={line}>
              <button
                type="button"
                onClick={() => seek(Number.isFinite(sec) ? sec : 0)}
                className="flex min-h-14 w-full items-baseline gap-4 py-4 text-left text-sm leading-relaxed text-muted hover:text-fg"
              >
                <span className="w-6 shrink-0 font-mono text-[11px] text-subtle">{i + 1}</span>
                {line}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
