import { useMemo, useState } from "react";
import {
  ADAPTERS,
  ADVICE,
  BACK,
  DIAGRAM,
  DRIFT,
  FIRST,
  FRONT,
  LAYERS,
  MVP,
  NOT_FIRST,
  PHASES,
  RISKS,
  STORES,
  TASKS,
} from "@/lib/arch";
import {
  BRIEFING,
  BUILD_ORDER,
  FEATURE_MAP,
  LAYER_GUIDE,
  PAGES,
  POSITIONING,
  PRODUCT,
  TREE,
  VALUES,
} from "@/lib/product";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type TreeNode = {
  name: string;
  mvp?: boolean;
  children?: TreeNode[];
};

type Page = "position" | "arch" | "phase" | "mvp" | "risk" | "tasks";

export function BlueprintView() {
  const briefingText = useMemo(() => renderBriefing(), []);
  const [copied, setCopied] = useState(false);
  const [page, setPage] = useState<Page>("position");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(briefingText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-10 md:py-14">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">產品總藍圖</p>
      <h1 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">鎖定主題，再談怎麼落地</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        過程可視化，不是聊天。定位與可實作的技術計畫放在同一頁，避免架構另長成別的產品。
      </p>
      <div className="mt-6 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-inset p-1">
        {(
          [
            ["position", "定位"],
            ["arch", "架構"],
            ["phase", "五個階段"],
            ["mvp", "MVP"],
            ["risk", "風險"],
            ["tasks", "任務"],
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

      {page === "position" ? <Position copied={copied} onCopy={copy} /> : null}
      {page === "arch" ? <Arch /> : null}
      {page === "phase" ? <Phase /> : null}
      {page === "mvp" ? <Mvp /> : null}
      {page === "risk" ? <Risk /> : null}
      {page === "tasks" ? <Tasks /> : null}
    </div>
  );
}

function Position({ copied, onCopy }: { copied: boolean; onCopy: () => void }) {
  return (
    <>
      <div className="mt-6">
        <Button variant="outline" onClick={onCopy}>
          {copied ? "已複製白話簡報" : "複製白話簡報摘要"}
        </Button>
      </div>
      <section className="mt-14">
        <h2 className="font-display text-2xl">一、產品定位文</h2>
        <article className="mt-6 rounded-2xl bg-paper p-6 text-ink md:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{PRODUCT.mark}</p>
          <h3 className="mt-2 font-display text-3xl">{PRODUCT.full}</h3>
          <p className="mt-4 text-lg leading-relaxed">{PRODUCT.oneLiner}</p>
          <p className="mt-6 text-sm leading-relaxed">
            {PRODUCT.name}不是對話產品，不是白板，也不是儀表板。它是一次 AI
            代理執行的解剖台：把輸入、理解、推理、規劃、工具呼叫、記憶讀寫、多代理協作、人類介入與最終輸出，做成可以暫停、可以指認、可以教學、可以分叉比較的過程。
          </p>
          <p className="mt-4 text-sm leading-relaxed">
            它服務研究與產品團隊，也服務還沒學過 AI
            的業務、法務、營運夥伴。對後者的價值很具體：失敗通常發生在中間某一步，而不是最後一句話。看不見過程，就只能盲目信任或全面拒絕。
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-medium">不是</h4>
              <ul className="mt-2 space-y-2 text-sm">
                {POSITIONING.not.map((n) => (
                  <li key={n.title}>{n.title.replace("不是", "")}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium">是</h4>
              <ul className="mt-2 space-y-2 text-sm">
                {POSITIONING.is.map((n) => (
                  <li key={n.title}>{n.title}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {VALUES.map((v) => (
            <article key={v.id} className="rounded-xl bg-surface p-5 hairline">
              <p className="text-[10px] uppercase tracking-[0.16em] text-subtle">{v.kicker}</p>
              <h3 className="mt-2 font-display text-lg">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl">二、功能架構樹</h2>
        <p className="mt-3 text-sm text-muted">標 MVP 的先做。未標的不准搶在執行畫面之前長成新產品。</p>
        <div className="mt-6 rounded-xl bg-inset p-5">
          <TreeBranch node={TREE} depth={0} />
        </div>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {FEATURE_MAP.map((f) => (
            <li key={f.id} className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm">
              <span>{f.title}</span>
              <span className="font-mono text-[10px] uppercase text-subtle">{f.mvp ? "MVP" : "延伸"}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl">三、0 → 1 建造優先順序</h2>
        <ol className="mt-6 space-y-4">
          {BUILD_ORDER.map((b) => (
            <li key={b.phase} className="grid gap-2 border-t border-line pt-4 md:grid-cols-[120px_1fr]">
              <div>
                <p className="font-mono text-xs text-subtle">Phase {b.phase}</p>
                <p
                  className={cn(
                    "text-[10px] uppercase tracking-wider",
                    b.status === "now" && "text-accent",
                    b.status === "mvp" && "text-ok",
                    b.status === "next" && "text-muted",
                    b.status === "later" && "text-subtle",
                  )}
                >
                  {b.status === "now" ? "本輪鎖定" : b.status === "mvp" ? "MVP" : b.status === "next" ? "下一波" : "以後"}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium">{b.title}</h3>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl">解讀層原則（寫進規格）</h2>
        <div className="mt-6 space-y-4">
          {(["beginner", "semi", "pro"] as const).map((id) => {
            const g = LAYER_GUIDE[id];
            return (
              <article key={id} className="rounded-xl bg-surface p-5 hairline">
                <h3 className="font-display text-lg">
                  {g.label} · {g.audience}
                </h3>
                <div className="mt-3 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-subtle">顯示</p>
                    <ul className="mt-1 space-y-1 text-sm">
                      {g.show.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-subtle">預設折疊</p>
                    <ul className="mt-1 space-y-1 text-sm text-muted">
                      {g.fold.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl">頁面總覽</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {PAGES.map((p) => (
            <li key={p.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <span className="text-sm">{p.label}</span>
              <span className="text-sm text-muted">{p.purpose}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 mb-10">
        <h2 className="font-display text-2xl">四、給團隊的白話簡報摘要</h2>
        <ol className="mt-6 space-y-6">
          {BRIEFING.map((b, i) => (
            <li key={b.title} className="border-t border-line pt-5">
              <p className="font-mono text-[10px] text-subtle">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-xl">{b.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{b.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Arch() {
  return (
    <div className="mt-10 space-y-12">
      <section>
        <h2 className="font-display text-2xl">系統總架構</h2>
        <ul className="mt-4 space-y-3">
          {LAYERS.map((l) => (
            <li key={l.id}>
              <p className="text-sm">{l.title}</p>
              <p className="text-sm text-muted">{l.role}</p>
            </li>
          ))}
        </ul>
        <pre className="mt-6 max-w-full overflow-x-auto rounded-lg bg-inset p-4 font-mono text-[11px] leading-relaxed text-steel">
          {DIAGRAM}
        </pre>
      </section>
      <section>
        <h2 className="font-display text-2xl">前端方向</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {FRONT.map((f) => (
            <li key={f.title} className="rounded-xl bg-surface p-4 hairline">
              <p className="text-sm">{f.title}</p>
              <p className="mt-2 text-sm text-muted">現在：{f.now}</p>
              <p className="mt-1 text-sm text-muted">以後：{f.next}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">後端方向</h2>
        <ul className="mt-4 space-y-3">
          {BACK.map((b) => (
            <li key={b.title}>
              <p className="text-sm">{b.title}</p>
              <p className="text-sm text-muted">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">Adapter</h2>
        <ul className="mt-4 space-y-3">
          {ADAPTERS.map((a) => (
            <li key={a.id}>
              <p className="text-sm">{a.title}</p>
              <p className="text-sm text-muted">{a.map}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">資料儲存</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {STORES.map((s) => (
            <li key={s.id} className="rounded-xl bg-surface p-4 hairline">
              <p className="text-sm">{s.title}</p>
              <p className="mt-1 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Phase() {
  return (
    <ol className="mt-10 space-y-8">
      {PHASES.map((p) => (
        <li key={p.id} className="border-t border-line pt-6">
          <h2 className="font-display text-2xl">{p.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.goal}</p>
          <dl className="mt-4 grid gap-3 md:grid-cols-2">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">功能</dt>
              <dd className="mt-1 text-sm text-muted">{p.features.join(" · ")}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">畫面</dt>
              <dd className="mt-1 text-sm text-muted">{p.screens.join(" · ")}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">技術</dt>
              <dd className="mt-1 text-sm text-muted">{p.tech.join(" · ")}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-subtle">風險 / 驗收</dt>
              <dd className="mt-1 text-sm text-warn">{p.risk}</dd>
              <dd className="mt-1 text-sm text-muted">{p.accept.join("；")}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ol>
  );
}

function Mvp() {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-2">
      <section>
        <h2 className="font-display text-2xl">必須先做</h2>
        <ul className="mt-4 space-y-3">
          {FIRST.map((x) => (
            <li key={x} className="text-sm leading-relaxed">
              {x}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">不該一開始就做</h2>
        <ul className="mt-4 space-y-3">
          {NOT_FIRST.map((x) => (
            <li key={x} className="text-sm leading-relaxed text-muted">
              {x}
            </li>
          ))}
        </ul>
      </section>
      <section className="md:col-span-2">
        <h2 className="font-display text-2xl">MVP 清單</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {MVP.map((x) => (
            <li key={x} className="py-3 text-sm">
              {x}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Risk() {
  return (
    <div className="mt-10 space-y-10">
      <section>
        <h2 className="font-display text-2xl">最容易失控的地方</h2>
        <ul className="mt-4 space-y-4">
          {DRIFT.map((d) => (
            <li key={d.title}>
              <p className="text-sm text-warn">{d.title}</p>
              <p className="mt-1 text-sm text-muted">{d.how}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">風險清單</h2>
        <ul className="mt-4 space-y-4">
          {RISKS.map((r) => (
            <li key={r.title} className="rounded-xl bg-surface p-4 hairline">
              <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">{r.level}</p>
              <p className="mt-1 text-sm">{r.title}</p>
              <p className="mt-1 text-sm text-muted">{r.accept}</p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">如何避免變成聊天 UI</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          主視圖永遠是時間軸、圖譜或閘門。輸入只是碼頭。任何新畫面先問：拿掉訊息泡泡，這件事還能不能完成。
        </p>
      </section>
    </div>
  );
}

function Tasks() {
  return (
    <div className="mt-10 space-y-10">
      <section>
        <h2 className="font-display text-2xl">任務拆解</h2>
        <ol className="mt-4 divide-y divide-line border-y border-line">
          {TASKS.map((t) => (
            <li key={t.name} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <span className="text-sm">
                <span className="font-mono text-[11px] text-subtle">P{t.phase} · </span>
                {t.name}
              </span>
              <span className="text-sm text-muted">{t.owner}</span>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2 className="font-display text-2xl">團隊執行建議</h2>
        <ul className="mt-4 space-y-3">
          {ADVICE.map((a) => (
            <li key={a} className="text-sm leading-relaxed text-muted">
              {a}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function TreeBranch({ node, depth }: { node: TreeNode; depth: number }) {
  return (
    <div style={{ paddingLeft: depth === 0 ? 0 : 16 }} className={depth ? "border-l border-line" : ""}>
      <div className="flex items-baseline gap-2 py-1.5">
        <span className={cn("text-sm", depth === 0 && "font-display text-base")}>{node.name}</span>
        {node.mvp ? (
          <span className="font-mono text-[9px] uppercase tracking-wider text-ok">mvp</span>
        ) : depth > 0 && !node.children ? (
          <span className="font-mono text-[9px] uppercase tracking-wider text-subtle">later</span>
        ) : null}
      </div>
      {node.children?.map((c) => (
        <TreeBranch key={c.name} node={c} depth={depth + 1} />
      ))}
    </div>
  );
}

function renderBriefing() {
  const lines = [
    `${PRODUCT.full} 白話簡報`,
    "",
    ...BRIEFING.map((b, i) => `${i + 1}. ${b.title}\n${b.body}`),
    "",
    "MVP：一條有工具、記憶、人類閘門的執行，能被三種深度看懂，並因人類決定而分叉。",
    "不做：更好的聊天視窗、通用白板、營運儀表板。",
  ];
  return lines.join("\n\n");
}
