import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { adaptDemoRun, busStats } from "@/lib/event-adapter";
import {
  ASSOCIATIONS,
  COMPAT,
  CONSUMERS,
  ENTITIES,
  EVENT_TYPES,
  FIELDS,
  MVP_RULE,
  SCHEMA_TS,
  type EventType,
} from "@/lib/event-schema";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type Mode = "entities" | "types" | "fields" | "links" | "consume" | "compat" | "live";

const MODES: { id: Mode; label: string }[] = [
  { id: "entities", label: "實體" },
  { id: "types", label: "事件型別" },
  { id: "fields", label: "信封欄位" },
  { id: "links", label: "關聯" },
  { id: "consume", label: "前端消費" },
  { id: "compat", label: "兼容" },
  { id: "live", label: "現場匯流" },
];

export function EventBusStudio() {
  const [mode, setMode] = useState<Mode>("live");
  const [copied, setCopied] = useState<"ts" | "json" | null>(null);

  const copy = async (which: "ts" | "json", text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
          lucid.events/1
        </p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">統一事件模型</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          任何代理 runtime 只要吐出同一套信封，澄鏡就能觀察、重播、比較。這不是概念圖：型別已落地，示範執行已適配成總線事件。
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => copy("ts", SCHEMA_TS)}>
            {copied === "ts" ? "已複製 TypeScript 介面" : "複製 TypeScript 介面"}
          </Button>
        </div>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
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

      {mode === "entities" ? <EntitiesView /> : null}
      {mode === "types" ? <TypesView /> : null}
      {mode === "fields" ? <FieldsView /> : null}
      {mode === "links" ? <LinksView /> : null}
      {mode === "consume" ? <ConsumeView /> : null}
      {mode === "compat" ? <CompatView /> : null}
      {mode === "live" ? <LiveView onCopyJson={(t) => copy("json", t)} copied={copied === "json"} /> : null}
    </div>
  );
}

function EntitiesView() {
  const layer = useApp((s) => s.layer);
  return (
    <div className="grid gap-4 px-4 py-8 md:grid-cols-2 md:px-10">
      {ENTITIES.map((e) => (
        <article key={e.id} className="rounded-xl bg-surface p-5 hairline">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{e.id}</p>
          <h2 className="mt-1 font-display text-xl">{e.title}</h2>
          <p className="mt-3 text-sm leading-relaxed">{layer === "pro" ? e.pro : e.plain}</p>
          {layer !== "beginner" ? <p className="mt-2 text-sm text-muted">{e.pro}</p> : null}
          <p className="mt-4 font-mono text-[11px] text-steel">{e.fields.join(" · ")}</p>
        </article>
      ))}
    </div>
  );
}

function TypesView() {
  const layer = useApp((s) => s.layer);
  const [onlyMvp, setOnlyMvp] = useState(false);
  const list = onlyMvp ? EVENT_TYPES.filter((e) => e.mvp) : EVENT_TYPES;
  return (
    <div className="px-4 py-8 md:px-10">
      <label className="flex min-h-11 items-center gap-2 text-sm text-muted">
        <input type="checkbox" checked={onlyMvp} onChange={(ev) => setOnlyMvp(ev.target.checked)} />
        只看 MVP 必要型別
      </label>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {list.map((e) => (
          <li key={e.type} className="py-5">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="font-display text-lg">{e.title}</h2>
              <code className="font-mono text-[11px] text-accent">{e.type}</code>
              {e.mvp ? (
                <span className="font-mono text-[10px] uppercase tracking-wider text-ok">mvp</span>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">進階</span>
              )}
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {layer === "pro" ? e.pro : e.plain}
            </p>
            {e.pair ? (
              <p className="mt-1 font-mono text-[11px] text-subtle">成對 span：{e.pair}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FieldsView() {
  return (
    <div className="px-4 py-8 md:px-10">
      <p className="max-w-2xl text-sm text-muted">{MVP_RULE.ingest}</p>
      <p className="mt-2 max-w-2xl text-sm text-muted">{MVP_RULE.nice}</p>
      <p className="mt-2 max-w-2xl text-sm text-muted">{MVP_RULE.later}</p>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[10px] uppercase tracking-wider text-subtle">
              <th className="py-2 pr-4 font-medium">欄位</th>
              <th className="py-2 pr-4 font-medium">路徑</th>
              <th className="py-2 pr-4 font-medium">層級</th>
              <th className="py-2 pr-4 font-medium">含義</th>
              <th className="py-2 font-medium">前端怎麼用</th>
            </tr>
          </thead>
          <tbody>
            {FIELDS.map((f) => (
              <tr key={f.path} className="border-b border-line align-top">
                <td className="py-3 pr-4 font-mono text-[12px]">
                  {f.name}
                  {f.required ? <span className="ml-1 text-danger">*</span> : null}
                </td>
                <td className="py-3 pr-4 font-mono text-[11px] text-steel">{f.path}</td>
                <td className="py-3 pr-4 text-xs text-muted">{f.mvp ? "MVP" : "進階"}</td>
                <td className="py-3 pr-4 text-muted">{f.meaning}</td>
                <td className="py-3 text-muted">{f.consume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LinksView() {
  return (
    <div className="grid gap-4 px-4 py-8 md:grid-cols-2 md:px-10">
      {ASSOCIATIONS.map((a) => (
        <article key={a.id} className="rounded-xl bg-surface p-5 hairline">
          <h2 className="font-display text-xl">{a.title}</h2>
          <p className="mt-2 font-mono text-[11px] text-accent">{a.index}</p>
          <p className="mt-3 text-sm leading-relaxed">{a.plain}</p>
          <p className="mt-2 text-sm text-muted">{a.pro}</p>
          <p className="mt-4 text-sm text-muted">前端：{a.frontend}</p>
        </article>
      ))}
    </div>
  );
}

function ConsumeView() {
  return (
    <div className="px-4 py-8 md:px-10">
      <ul className="space-y-6">
        {CONSUMERS.map((c) => (
          <li key={c.id} className="border-t border-line pt-5">
            <h2 className="font-display text-xl">{c.title}</h2>
            <pre className="mt-3 overflow-x-auto rounded-md bg-inset p-4 font-mono text-[11px] text-steel">
              {c.query}
            </pre>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{c.use}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompatView() {
  return (
    <div className="px-4 py-8 md:px-10">
      {COMPAT.map((c) => (
        <article key={c.id} className="mb-10">
          <h2 className="font-display text-xl">{c.title}</h2>
          <ul className="mt-4 space-y-2">
            {c.map.map((line) => (
              <li key={line} className="border-l border-line pl-4 text-sm text-muted">
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed">{c.note}</p>
        </article>
      ))}
    </div>
  );
}

function LiveView({ onCopyJson, copied }: { onCopyJson: (t: string) => void; copied: boolean }) {
  const events = useMemo(() => adaptDemoRun(), []);
  const stats = useMemo(() => busStats(events), [events]);
  const [filter, setFilter] = useState<EventType | "all">("all");
  const [id, setId] = useState<string | null>(null);
  const visible = useMemo(() => {
    const list = filter === "all" ? events : events.filter((e) => e.type === filter);
    return [...list].sort((a, b) => a.t - b.t || a.seq - b.seq);
  }, [events, filter]);
  const current = events.find((e) => e.id === id) ?? visible[0];
  const select = useApp((s) => s.select);

  return (
    <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
      <div className="min-w-0 px-4 py-6 md:px-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="事件" value={String(stats.count)} />
          <Stat label="Span" value={String(stats.spans)} />
          <Stat label="Tokens" value={`${stats.tokens.in} / ${stats.tokens.out}`} />
          <Stat label="派生成本" value={`$${stats.usd.toFixed(4)}`} />
        </div>
        <div className="mt-5 flex w-full max-w-full gap-1 overflow-x-auto pb-1">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")} label="全部" />
          {EVENT_TYPES.map((t) =>
            stats.byType[t.type] ? (
              <FilterChip
                key={t.type}
                active={filter === t.type}
                onClick={() => setFilter(t.type)}
                label={`${t.title} ${stats.byType[t.type]}`}
              />
            ) : null,
          )}
        </div>
        <ol className="mt-4 divide-y divide-line border-y border-line">
          {visible.map((e) => (
            <li key={e.id}>
              <button
                type="button"
                onClick={() => setId(e.id)}
                className={cn(
                  "flex min-h-12 w-full items-center gap-3 py-3 text-left text-sm",
                  current?.id === e.id ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="w-10 shrink-0 font-mono text-[10px] text-subtle">{e.t.toFixed(1)}s</span>
                <span className="w-16 shrink-0 font-mono text-[10px] uppercase text-accent">
                  {e.type.split("_")[0]}
                </span>
                <span className="min-w-0 flex-1 truncate">{e.type}</span>
                <span className="hidden shrink-0 font-mono text-[10px] text-subtle sm:block">
                  {e.actor.id}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      {current ? (
        <aside className="min-w-0 border-t border-line bg-surface p-5 lg:border-l lg:border-t-0">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">信封</p>
          <h2 className="mt-1 font-display text-xl">{current.type}</h2>
          <p className="mt-2 text-sm text-muted">
            {current.actor.kind}:{current.actor.name ?? current.actor.id}
            {current.target ? ` → ${current.target.id}` : ""}
          </p>
          <dl className="mt-4 space-y-2 text-sm">
            <Row k="id" v={current.id} />
            <Row k="parent_id" v={current.parent_id ?? "—"} />
            <Row k="span_id" v={current.span_id ?? "—"} />
            <Row k="status" v={current.status} />
            <Row k="seq" v={String(current.seq)} />
            {current.tokens ? (
              <Row k="tokens" v={`${current.tokens.in} / ${current.tokens.out}`} />
            ) : null}
            {current.latency_ms ? <Row k="latency" v={`${current.latency_ms} ms`} /> : null}
          </dl>
          <pre className="mt-4 max-h-64 max-w-full overflow-auto rounded-md bg-inset p-3 font-mono text-[11px] leading-relaxed break-all text-steel">
            {JSON.stringify(current.payload, null, 2)}
          </pre>
          <div className="mt-4 flex flex-col gap-2">
            <Button variant="outline" onClick={() => onCopyJson(JSON.stringify(current, null, 2))}>
              {copied ? "已複製事件 JSON" : "複製此事件 JSON"}
            </Button>
            {current.source_event_id ? (
              <Button asChild variant="ghost">
                <Link to="/run" onClick={() => select(current.source_event_id ?? null)}>
                  在執行畫面看來源步驟
                </Link>
              </Button>
            ) : null}
          </div>
        </aside>
      ) : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-inset px-3 py-3">
      <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{label}</p>
      <p className="mt-1 font-mono text-sm">{value}</p>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "min-h-9 shrink-0 rounded-full px-3 text-xs",
        active ? "bg-elevated text-fg" : "text-muted hover:text-fg",
      )}
    >
      {label}
    </button>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-20 shrink-0 font-mono text-[11px] text-subtle">{k}</dt>
      <dd className="min-w-0 break-all font-mono text-[11px]">{v}</dd>
    </div>
  );
}
