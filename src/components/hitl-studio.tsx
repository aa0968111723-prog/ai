import { Pause, Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { TOTAL_DURATION } from "@/lib/demo-run";
import {
  ACTIONS,
  CASE,
  FORK_LABEL,
  INSPECT,
  LAYOUT,
  NODES,
  PLAIN,
  RULES,
  SCENARIOS,
  SCHEMA,
  ifNotConfirm,
} from "@/lib/hitl";
import { HumanGate } from "./human-gate";
import { isHumanGateOpenAt, useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type Page = "gate" | "rules" | "replay" | "plain";

export function HitlStudio() {
  const [page, setPage] = useState<Page>("gate");
  const layer = useApp((s) => s.layer);
  const chooseFork = useApp((s) => s.chooseFork);
  const t = useApp((s) => s.t);
  const gateOpen = isHumanGateOpenAt(t);

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">人類介入</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">何時該停下來問你</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          代理不是每一步都自動做。碰到硬約束、高風險、低置信度或沒有權限，執行必須停。不選，就沒有後面。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["gate", "閘門"],
              ["rules", "規則與情境"],
              ["replay", "Replay 分叉"],
              ["plain", "白話與架構"],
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
      {page === "gate" ? (
        <>
          {gateOpen ? (
            <HumanGate layer={layer} onChoose={chooseFork} />
          ) : (
            <SeekGate />
          )}
          <NodeRow />
        </>
      ) : null}
      {page === "rules" ? <Rules /> : null}
      {page === "replay" ? <Replay /> : null}
      {page === "plain" ? <Plain /> : null}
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

function SeekGate() {
  const seek = useApp((s) => s.seek);
  const layer = useApp((s) => s.layer);
  const fork = useApp((s) => s.fork);
  const t = useApp((s) => s.t);
  const passed = t > 27;
  return (
    <div className="border-b border-line px-4 py-6 md:px-10">
      <p className="text-sm text-muted">
        {passed
          ? `閘門已過。目前走的是「${FORK_LABEL[fork]}」。可重設後再選，或看 Replay。`
          : "把時間軸拉到 23.6 秒，閘門會強制打開。"}
      </p>
      <p className="mt-2 text-sm text-warn">{ifNotConfirm(layer)}</p>
      <Button className="mt-4" variant="accent" onClick={() => seek(23.6)}>
        跳到人類閘門
      </Button>
    </div>
  );
}

function NodeRow() {
  return (
    <ul className="grid gap-3 px-4 py-8 sm:grid-cols-2 lg:grid-cols-3 md:px-10">
      {NODES.map((n) => (
        <li key={n.id} className="rounded-xl bg-surface p-5 hairline">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{n.title}</p>
          <p className="mt-2 text-sm leading-relaxed">{n.thisRun}</p>
        </li>
      ))}
    </ul>
  );
}

function Rules() {
  return (
    <div className="grid gap-10 px-4 py-8 md:px-10">
      <section>
        <h2 className="font-display text-2xl">何時該停下來</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {RULES.map((r) => (
            <li key={r.id} className="rounded-xl bg-surface p-5 hairline">
              <p className="text-sm">{r.title}</p>
              <p className="mt-2 text-sm text-muted">{r.when}</p>
              {r.thisRun ? <p className="mt-2 font-mono text-[11px] text-accent">本案命中</p> : null}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">七種 Human-in-the-loop 情境</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {SCENARIOS.map((s) => (
            <li key={s.id} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm">{s.title}</h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  {s.inThisRun ? "本案觸發" : "本案未觸發"}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{s.example}</p>
              <p className="mt-1 text-sm text-warn">若自動做：{s.ifAuto}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">檢查三欄</h2>
        <dl className="mt-4 grid gap-4 md:grid-cols-3">
          {Object.values(INSPECT).map((x) => (
            <div key={x.title} className="rounded-xl bg-surface p-5 hairline">
              <dt className="text-sm">{x.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{x.body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

function Replay() {
  const fork = useApp((s) => s.fork);
  const chooseFork = useApp((s) => s.chooseFork);
  const seek = useApp((s) => s.seek);
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">哪一步請求了人類介入</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        23.6 秒，事件 e11。前綴完全相同。分叉之後，摘要、記憶、合規分數才分開。
      </p>
      <Button className="mt-4" variant="outline" onClick={() => seek(23.6)}>
        跳到請求點
      </Button>
      <h2 className="mt-10 font-display text-2xl">若當時做不同選擇</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {ACTIONS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => chooseFork(a.id)}
            className={cn(
              "rounded-xl p-5 text-left hairline",
              fork === a.id ? "bg-elevated" : "bg-surface",
            )}
          >
            <p className="text-sm">{a.verb}</p>
            <p className="mt-2 text-sm text-muted">{a.after}</p>
            <p className="mt-3 text-xs text-warn">{a.unless}</p>
          </button>
        ))}
      </div>
      <ol className="mt-10 space-y-3">
        {CASE.steps.map((line, i) => (
          <li key={line} className="text-sm leading-relaxed text-muted">
            <span className="font-mono text-[11px] text-subtle">{i + 1}. </span>
            {line}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Plain() {
  return (
    <div className="grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10">
      {Object.values(PLAIN).map((x) => (
        <section key={x.q}>
          <h2 className="font-display text-2xl">{x.q}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{x.a}</p>
        </section>
      ))}
      <section>
        <h2 className="font-display text-2xl">視覺畫面規劃</h2>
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
        <h2 className="font-display text-2xl">真實案例</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{CASE.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          同一條免責條款。不確認就沒有產物；改談判得到清單；接受例外把責任寫在人身上；拒絕則中止、不對外送。
        </p>
      </section>
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">狀態與規則</h2>
        <pre className="mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
          {SCHEMA}
        </pre>
      </section>
    </div>
  );
}
