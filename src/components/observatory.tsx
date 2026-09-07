import { Pause, Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { TOTAL_DURATION } from "@/lib/demo-run";
import {
  ANATOMY,
  CALLS,
  CASE_LINES,
  CATALOG,
  PLAIN,
  SCHEMA,
  SERVERS,
  UI_BLOCKS,
  callsAt,
  serverById,
  toolById,
  type CatalogTool,
  type McpServer,
  type PortCall,
} from "@/lib/mcp";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type Page = "overview" | "path" | "tool" | "server" | "plain";

export function Observatory() {
  const [page, setPage] = useState<Page>("overview");
  const [toolId, setToolId] = useState("pdf.parse");
  const [serverId, setServerId] = useState("docs.local");
  const [callId, setCallId] = useState<string | null>(null);

  const openTool = (id: string) => {
    setToolId(id);
    setPage("tool");
  };
  const openServer = (id: string) => {
    setServerId(id);
    setPage("server");
  };

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-col md:min-h-dvh">
      <header className="border-b border-line px-4 py-6 md:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">MCP / 工具觀測台</p>
        <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">代理的手腳與插座</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          工具是手腳，MCP 是接外部設備的標準插座。模型會想；手腳才碰得了檔案、搜尋與瀏覽器。每一步都能點開。
        </p>
        <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
          {(
            [
              ["overview", "工具總覽"],
              ["path", "這次路徑"],
              ["tool", "工具詳情"],
              ["server", "MCP 伺服器"],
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
      {page === "overview" ? <Overview onTool={openTool} onServer={openServer} /> : null}
      {page === "path" ? (
        <Path callId={callId} setCallId={setCallId} onTool={openTool} />
      ) : null}
      {page === "tool" ? <ToolPage toolId={toolId} setToolId={setToolId} onServer={openServer} /> : null}
      {page === "server" ? (
        <ServerPage serverId={serverId} setServerId={setServerId} onTool={openTool} />
      ) : null}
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

function Overview({
  onTool,
  onServer,
}: {
  onTool: (id: string) => void;
  onServer: (id: string) => void;
}) {
  const t = useApp((s) => s.t);
  const used = new Set(callsAt(t).map((c) => c.toolId));
  return (
    <>
      <Transport />
      <ol className="grid grid-cols-4 gap-1 border-b border-line px-4 py-4 md:grid-cols-7 md:px-10">
        {ANATOMY.map((a) => (
          <li key={a.id} className="rounded-md px-2 py-2 hairline">
            <p className="font-mono text-[10px] text-subtle">{a.title}</p>
            <p className="mt-1 text-[11px] leading-tight text-muted">{a.beginner}</p>
          </li>
        ))}
      </ol>
      <div className="grid gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-3 md:px-10">
        {SERVERS.map((s) => (
          <article key={s.id} className="rounded-xl bg-surface p-5 hairline">
            <button type="button" onClick={() => onServer(s.id)} className="w-full text-left">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  {s.protocol} · {s.id}
                </p>
                <StatusDot status={s.status} />
              </div>
              <p className="mt-2 text-sm">{s.beginner}</p>
              <p className="mt-3 font-mono text-[11px] text-steel">
                {s.ok}/{s.calls} 成功
              </p>
            </button>
            <ul className="mt-4 space-y-1">
              {CATALOG.filter((x) => x.serverId === s.id).map((tool) => (
                <li key={tool.id}>
                  <button
                    type="button"
                    onClick={() => onTool(tool.id)}
                    className={cn(
                      "flex min-h-10 w-full items-center justify-between rounded-md px-2 text-left text-sm",
                      used.has(tool.id) ? "bg-elevated" : "text-muted hover:text-fg",
                    )}
                  >
                    <span className="font-mono text-[12px]">{tool.name}</span>
                    <span className="text-[11px] text-subtle">{tool.metaphor}</span>
                  </button>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}

function Path({
  callId,
  setCallId,
  onTool,
}: {
  callId: string | null;
  setCallId: (id: string) => void;
  onTool: (id: string) => void;
}) {
  const t = useApp((s) => s.t);
  const layer = useApp((s) => s.layer);
  const seek = useApp((s) => s.seek);
  const current = CALLS.find((c) => c.id === callId) ?? callsAt(t).at(-1) ?? CALLS[0];
  const tool = toolById(current.toolId);

  const pick = (c: PortCall) => {
    setCallId(c.id);
    seek(c.t);
  };

  return (
    <>
      <Transport />
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <ol className="min-w-0 divide-y divide-line border-b border-line lg:border-b-0 lg:border-r">
          {CALLS.map((c) => {
            const on = t >= c.t - 0.05;
            const active = current.id === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => pick(c)}
                  className={cn(
                    "flex min-h-14 w-full flex-col gap-1 px-4 py-4 text-left md:px-10",
                    on ? "opacity-100" : "opacity-35",
                    active ? "bg-elevated" : "",
                  )}
                >
                  <span className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[11px] text-subtle">{c.t.toFixed(1)}s</span>
                    <span className="font-mono text-[12px]">{c.toolId}</span>
                    <PhaseBadge phase={c.phase} status={c.status} />
                  </span>
                  <span className="text-sm text-muted">{c.why[layer]}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <aside className="min-w-0 px-4 py-6 md:px-8">
          <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
            {current.agent} · {tool?.metaphor}
          </p>
          <h2 className="mt-2 font-display text-2xl">{current.why[layer]}</h2>
          <h3 className="mt-6 font-mono text-[10px] uppercase tracking-wider text-subtle">結果如何影響下一步</h3>
          <p className="mt-2 text-sm leading-relaxed">{current.next[layer]}</p>
          {current.args ? (
            <pre className="mt-4 max-w-full overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel">
              {current.args}
            </pre>
          ) : null}
          {current.result ? (
            <pre className="mt-2 max-w-full overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel">
              {current.result}
            </pre>
          ) : null}
          <div className="mt-6 flex flex-col gap-2">
            <Button variant="outline" onClick={() => onTool(current.toolId)}>
              看這個工具
            </Button>
          </div>
          {current.status === "timeout" ? (
            <p className="mt-4 text-sm text-warn">失敗：超時。不是權限拒絕，也不是空結果。</p>
          ) : null}
          {current.status === "denied" ? (
            <p className="mt-4 text-sm text-warn">需要權限批准：browse:external 不在允許清單。</p>
          ) : null}
          {current.status === "empty" ? (
            <p className="mt-4 text-sm text-warn">空箱。禁止畫成成功綠燈。</p>
          ) : null}
        </aside>
      </div>
    </>
  );
}

function ToolPage({
  toolId,
  setToolId,
  onServer,
}: {
  toolId: string;
  setToolId: (id: string) => void;
  onServer: (id: string) => void;
}) {
  const layer = useApp((s) => s.layer);
  const t = useApp((s) => s.t);
  const tool = toolById(toolId) as CatalogTool;
  const server = serverById(tool.serverId) as McpServer;
  const history = CALLS.filter((c) => c.toolId === toolId);
  return (
    <div className="px-4 py-8 md:px-10">
      <div className="flex max-w-full gap-1 overflow-x-auto">
        {CATALOG.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setToolId(x.id)}
            className={cn(
              "min-h-9 shrink-0 rounded-full px-3 font-mono text-xs",
              x.id === toolId ? "bg-elevated text-fg" : "text-muted",
            )}
          >
            {x.name}
          </button>
        ))}
      </div>
      <p className="mt-8 font-mono text-[10px] uppercase tracking-wider text-subtle">{tool.metaphor}</p>
      <h2 className="mt-2 font-display text-3xl">{tool.name}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed">{tool.purpose[layer]}</p>
      <p className="mt-4 max-w-2xl text-sm text-muted">{tool.whyNotModel}</p>
      <dl className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">吃進去</dt>
          <dd>
            <pre className="mt-2 overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel">
              {tool.schemaIn}
            </pre>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">吐出來</dt>
          <dd>
            <pre className="mt-2 overflow-x-auto rounded-md bg-inset p-3 font-mono text-[11px] text-steel">
              {tool.schemaOut}
            </pre>
          </dd>
        </div>
      </dl>
      <p className="mt-6 text-sm">權限：{tool.permission}</p>
      <button type="button" onClick={() => onServer(tool.serverId)} className="mt-2 text-sm text-accent">
        所屬插座 {server.name} · {server.status}
      </button>
      <h3 className="mt-10 font-display text-xl">這次怎麼用它</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {history.map((c) => (
          <li key={c.id} className={cn("py-4", t >= c.t ? "" : "opacity-40")}>
            <p className="font-mono text-[11px] text-subtle">
              {c.t.toFixed(1)}s · {c.phase} · {c.status}
            </p>
            <p className="mt-1 text-sm">{c.why[layer]}</p>
          </li>
        ))}
        {history.length === 0 ? <li className="py-4 text-sm text-muted">這次任務還沒伸這隻手。</li> : null}
      </ul>
    </div>
  );
}

function ServerPage({
  serverId,
  setServerId,
  onTool,
}: {
  serverId: string;
  setServerId: (id: string) => void;
  onTool: (id: string) => void;
}) {
  const s = serverById(serverId) as McpServer;
  const tools = CATALOG.filter((x) => x.serverId === s.id);
  return (
    <div className="px-4 py-8 md:px-10">
      <div className="flex max-w-full gap-1 overflow-x-auto">
        {SERVERS.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setServerId(x.id)}
            className={cn(
              "min-h-9 shrink-0 rounded-full px-3 font-mono text-xs",
              x.id === s.id ? "bg-elevated text-fg" : "text-muted",
            )}
          >
            {x.id}
          </button>
        ))}
      </div>
      <div className="mt-8 flex items-center gap-3">
        <StatusDot status={s.status} />
        <h2 className="font-display text-3xl">{s.name}</h2>
        <span className="font-mono text-xs text-subtle">{s.protocol}</span>
      </div>
      <p className="mt-3 max-w-2xl text-sm">{s.beginner}</p>
      <p className="mt-4 font-mono text-sm text-steel">
        成功率 {s.ok}/{s.calls}
        {s.status === "degraded" ? " · 降級：瀏覽器曾超時" : ""}
      </p>
      <h3 className="mt-10 font-display text-xl">提供的工具</h3>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.id}>
            <button
              type="button"
              onClick={() => onTool(tool.id)}
              className="w-full rounded-xl px-4 py-4 text-left hairline hover:bg-elevated"
            >
              <p className="font-mono text-sm">{tool.name}</p>
              <p className="mt-1 text-sm text-muted">{tool.metaphor}</p>
            </button>
          </li>
        ))}
      </ul>
      <h3 className="mt-10 font-display text-xl">Resources</h3>
      {s.resources.length === 0 ? <p className="mt-2 text-sm text-muted">這個插座不暴露資源，只傳任務。</p> : null}
      <ul className="mt-3 space-y-2">
        {s.resources.map((r) => (
          <li key={r.uri} className="font-mono text-[12px] text-steel">
            {r.label} · {r.uri}
          </li>
        ))}
      </ul>
      <h3 className="mt-10 font-display text-xl">權限與狀態</h3>
      <p className="mt-2 text-sm">{s.scopes.join(" · ")}</p>
      <p className="mt-2 text-sm text-muted">{s.status === "up" ? "可用" : s.status === "degraded" ? "可用但不穩" : "不可用"}</p>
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
        <h2 className="font-display text-2xl">UI 區塊</h2>
        <ul className="mt-4 space-y-3">
          {UI_BLOCKS.map((b) => (
            <li key={b.name}>
              <p className="text-sm">{b.name}</p>
              <p className="text-sm text-muted">{b.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">案例：檔案、搜尋、瀏覽器</h2>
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
        <h2 className="font-display text-2xl">工具事件資料模型</h2>
        <pre className="mt-4 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
          {SCHEMA}
        </pre>
      </section>
    </div>
  );
}

function StatusDot({ status }: { status: McpServer["status"] }) {
  return (
    <span
      className={cn(
        "size-2 rounded-full",
        status === "up" && "bg-ok",
        status === "degraded" && "bg-warn",
        status === "down" && "bg-danger",
      )}
      aria-label={status}
    />
  );
}

function PhaseBadge({ phase, status }: { phase: PortCall["phase"]; status: PortCall["status"] }) {
  const label =
    status === "denied"
      ? "需批准"
      : status === "timeout"
        ? "超時"
        : status === "empty"
          ? "空箱"
          : phase === "retry"
            ? "重試"
            : phase === "permit"
              ? "權限"
              : phase;
  return <span className="font-mono text-[10px] uppercase tracking-wider text-accent">{label}</span>;
}
