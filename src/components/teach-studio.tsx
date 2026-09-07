import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  DAYS,
  DECK,
  FLOW,
  GLOSSARY,
  GOALS,
  HINTS,
  LESSONS,
  LEVELS,
  MYTHS,
  SCHEMA,
  SCRIPT,
  type LessonId,
} from "@/lib/teach";
import { useApp } from "@/lib/store";
import type { Layer } from "@/lib/trace-types";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type Page = "walk" | "resources" | "path" | "plans" | "deck";

export function TeachStudio() {
  const [page, setPage] = useState<Page>("walk");
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">教學模式</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">帶外行走完一次，而不是先發名詞表</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          讓夥伴看見：代理不是魔法；模型、工具、記憶、人類不一樣；一個腦子會把衝突揉平；語音與檔案是一步步被讀進來的。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["walk", "走課"],
              ["resources", "資源"],
              ["path", "三天路徑"],
              ["plans", "三份教案"],
              ["deck", "簡報架構"],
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
      {page === "walk" ? <Walk /> : null}
      {page === "resources" ? <Resources /> : null}
      {page === "path" ? <Path /> : null}
      {page === "plans" ? <Plans /> : null}
      {page === "deck" ? <Deck /> : null}
    </div>
  );
}

function Walk() {
  const step = useApp((s) => s.teachingStep);
  const setStep = useApp((s) => s.setTeachingStep);
  const select = useApp((s) => s.select);
  const setLayer = useApp((s) => s.setLayer);
  const layer = useApp((s) => s.layer);
  const chooseFork = useApp((s) => s.chooseFork);
  const current = SCRIPT[step] ?? SCRIPT[0];
  const [open, setOpen] = useState<"tool" | "memory" | "error" | null>(null);

  const go = (n: number) => {
    const next = Math.max(0, Math.min(SCRIPT.length - 1, n));
    setStep(next);
    setOpen(null);
    const ev = SCRIPT[next];
    if (ev.id === "t7") chooseFork("negotiate");
    select(ev.eventId);
  };

  return (
    <div className="px-4 py-6 md:px-10">
      <div className="flex max-w-full gap-1 overflow-x-auto">
        {LEVELS.map((lv) => (
          <button
            key={lv.id}
            type="button"
            onClick={() => setLayer(lv.id)}
            className={cn(
              "min-h-10 shrink-0 rounded-full px-3 text-xs",
              layer === lv.id ? "bg-elevated text-fg" : "text-muted hairline",
            )}
          >
            {lv.title}
          </button>
        ))}
      </div>
      <p className="mt-3 max-w-2xl text-sm text-muted">{LEVELS.find((l) => l.id === layer)?.language}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <ol className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {SCRIPT.map((s, i) => (
            <li key={s.id} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                className={cn(
                  "min-h-11 w-full rounded-md px-3 text-left text-sm",
                  i === step ? "bg-elevated text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="font-mono text-[10px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-0.5 block max-w-[14rem] truncate">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <article className="rounded-2xl bg-paper p-6 text-ink md:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            第 {step + 1} 課 · {levelLabel(layer)}
          </p>
          <h2 className="mt-3 font-display text-2xl md:text-3xl">{current.title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed">{current.body[layer]}</p>
          <p className="mt-4 text-sm text-steel">這一層先藏：{current.hide[layer]}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {current.tool ? (
              <Button
                variant={open === "tool" ? "primary" : "outline"}
                className="border-ink/20"
                onClick={() => setOpen(open === "tool" ? null : "tool")}
              >
                點工具
              </Button>
            ) : null}
            {current.memory ? (
              <Button
                variant={open === "memory" ? "primary" : "outline"}
                className="border-ink/20"
                onClick={() => setOpen(open === "memory" ? null : "memory")}
              >
                點記憶
              </Button>
            ) : null}
            {current.error ? (
              <Button
                variant={open === "error" ? "primary" : "outline"}
                className="border-ink/20"
                onClick={() => setOpen(open === "error" ? null : "error")}
              >
                點錯誤
              </Button>
            ) : null}
          </div>
          {open && current[open] ? (
            <p className="mt-4 rounded-lg bg-ink/5 px-4 py-3 text-sm leading-relaxed">
              {current[open]?.title}：{current[open]?.say}
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              className="border-ink/20 text-ink hover:bg-ink/5"
              onClick={() => go(step - 1)}
              disabled={step === 0}
            >
              上一課
            </Button>
            <Button variant="primary" onClick={() => go(step + 1)} disabled={step === SCRIPT.length - 1}>
              下一步看它做了什麼
            </Button>
            <Button asChild variant="ghost" className="text-ink hover:bg-ink/5">
              <Link to="/run">在執行畫面看這一格</Link>
            </Button>
          </div>
        </article>
      </div>
    </div>
  );
}

function Resources() {
  return (
    <div className="grid gap-10 px-4 py-8 md:grid-cols-2 md:px-10">
      <section>
        <h2 className="font-display text-2xl">教學目標</h2>
        <ul className="mt-4 space-y-4">
          {GOALS.map((g) => (
            <li key={g.id}>
              <p className="text-sm">{g.title}</p>
              <p className="mt-1 text-sm text-muted">{g.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">層級怎麼呈現</h2>
        <ul className="mt-4 space-y-4">
          {LEVELS.map((lv) => (
            <li key={lv.id} className="rounded-xl bg-surface p-4 hairline">
              <p className="text-sm">{lv.title}</p>
              <p className="mt-2 text-sm text-muted">語言：{lv.language}</p>
              <p className="mt-1 text-sm text-muted">顯示：{lv.show}</p>
              <p className="mt-1 text-sm text-muted">隱藏：{lv.hide}</p>
              <p className="mt-1 text-sm text-muted">揭露：{lv.reveal}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">名詞解釋</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {GLOSSARY.map((g) => (
            <li key={g.term} className="py-3">
              <p className="text-sm">{g.term}</p>
              <p className="mt-1 text-sm text-muted">{g.say}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">常見誤解</h2>
        <ul className="mt-4 space-y-4">
          {MYTHS.map((m) => (
            <li key={m.wrong}>
              <p className="text-sm text-warn">「{m.wrong}」</p>
              <p className="mt-1 text-sm text-muted">{m.right}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">講師提示</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {HINTS.map((h) => (
            <li key={h} className="rounded-xl bg-surface p-4 text-sm leading-relaxed hairline">
              {h}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Path() {
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">團隊培訓三天</h2>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        共同語言不是投影片上的定義，是大家能一起指著同一格說：空箱、閘門、不要綜合。
      </p>
      <ol className="mt-8 grid gap-6 md:grid-cols-3">
        {DAYS.map((d) => (
          <li key={d.day} className="rounded-xl bg-surface p-5 hairline">
            <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
              {d.day} · {d.do}
            </p>
            <h3 className="mt-2 font-display text-xl">{d.title}</h3>
            <ul className="mt-4 space-y-2">
              {d.items.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <h2 className="mt-12 font-display text-2xl">頁面流程</h2>
      <ol className="mt-4 space-y-3">
        {FLOW.map((f, i) => (
          <li key={f.name} className="text-sm leading-relaxed">
            <span className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")} · </span>
            {f.name}：{f.role}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Plans() {
  const setStep = useApp((s) => s.setTeachingStep);
  const select = useApp((s) => s.select);
  const chooseFork = useApp((s) => s.chooseFork);
  const start = (id: LessonId) => {
    const lesson = LESSONS.find((l) => l.id === id);
    if (!lesson) return;
    const first = SCRIPT.findIndex((s) => s.id === lesson.steps[0]);
    if (id === "fail") chooseFork("auto");
    else chooseFork("negotiate");
    const i = Math.max(0, first);
    setStep(i);
    select(SCRIPT[i].eventId);
  };
  return (
    <div className="grid gap-6 px-4 py-8 md:grid-cols-3 md:px-10">
      {LESSONS.map((l) => (
        <article key={l.id} className="flex flex-col rounded-xl bg-surface p-5 hairline">
          <h2 className="font-display text-xl">{l.title}</h2>
          <p className="mt-2 text-sm text-muted">{l.forWho}</p>
          <p className="mt-4 text-sm leading-relaxed">{l.point}</p>
          <ol className="mt-4 space-y-1 text-sm text-muted">
            {l.steps.map((id) => {
              const s = SCRIPT.find((x) => x.id === id);
              return <li key={id}>{s?.title}</li>;
            })}
          </ol>
          <Button className="mt-6" variant="outline" onClick={() => start(l.id)}>
            用這份教案走課
          </Button>
        </article>
      ))}
    </div>
  );
}

function Deck() {
  return (
    <div className="px-4 py-8 md:px-10">
      <h2 className="font-display text-2xl">給完全不懂 AI 的夥伴</h2>
      <p className="mt-3 max-w-2xl text-sm text-muted">七頁。不要加模型名稱，不要加 prompt 範例。</p>
      <ol className="mt-8 grid gap-4 md:grid-cols-2">
        {DECK.map((s) => (
          <li key={s.n} className="rounded-xl bg-paper p-6 text-ink">
            <p className="font-mono text-[10px] tracking-wider text-subtle">{s.n}</p>
            <h3 className="mt-2 font-display text-xl">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed">{s.body}</p>
          </li>
        ))}
      </ol>
      <pre className="mt-10 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
        {SCHEMA}
      </pre>
    </div>
  );
}

function levelLabel(layer: Layer) {
  return LEVELS.find((l) => l.id === layer)?.title ?? layer;
}
