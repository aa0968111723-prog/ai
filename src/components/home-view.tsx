import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FEATURE_MAP, LAYER_GUIDE, PAGES, POSITIONING, PRODUCT, VALUES } from "@/lib/product";
import { Button } from "./ui/button";

export function HomeView() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-10 md:py-16">
      <p className="rise-in font-mono text-[10px] uppercase tracking-[0.28em] text-subtle">
        Visual Agent Research Studio
      </p>
      <h1 className="rise-in mt-5 font-display text-[2.6rem] leading-[1.1] tracking-tight md:text-6xl">
        {PRODUCT.name}
        <span className="mt-2 block font-sans text-base font-normal tracking-normal text-muted md:text-lg">
          {PRODUCT.mark} · {PRODUCT.tagline}
        </span>
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg md:text-lg">{PRODUCT.oneLiner}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="accent" size="lg">
          <Link to="/run">
            觀看一次真實執行
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/logic">拆解底層邏輯</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/flow">九站執行模擬</Link>
        </Button>
      </div>

      <section className="mt-20 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl">它不是什麼</h2>
          <ul className="mt-6 space-y-5">
            {POSITIONING.not.map((item) => (
              <li key={item.title} className="border-t border-line pt-4">
                <h3 className="text-sm font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl">它是什麼</h2>
          <ul className="mt-6 space-y-5">
            {POSITIONING.is.map((item) => (
              <li key={item.title} className="border-t border-line pt-4">
                <h3 className="text-sm font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-2xl">給誰用</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {POSITIONING.audience.map((a) => (
            <article key={a.who} className="rounded-xl bg-surface p-5 hairline">
              <h3 className="text-sm font-medium">{a.who}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.why}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-2xl bg-paper px-5 py-8 text-ink md:px-10 md:py-12">
        <h2 className="font-display text-2xl">為什麼外行夥伴需要這個</h2>
        <ol className="mt-6 space-y-4">
          {POSITIONING.whyNonExpert.map((line, i) => (
            <li key={line} className="flex gap-4 text-sm leading-relaxed md:text-base">
              <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-2xl">三層核心價值</h2>
        <div className="mt-8 space-y-12">
          {VALUES.map((v, i) => (
            <article key={v.id} className="grid gap-4 border-t border-line pt-8 md:grid-cols-[160px_1fr]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                {String(i + 1).padStart(2, "0")} · {v.kicker}
              </p>
              <div>
                <h3 className="font-display text-xl">{v.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{v.body}</p>
                <ul className="mt-4 space-y-2 text-sm text-fg">
                  {v.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-2xl">功能地圖</h2>
        <p className="mt-3 max-w-xl text-sm text-muted">
          每一塊都服務「看見一次執行」，不是獨立產品。標了 MVP 的，是能帶人開會之前必須先活的。
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {FEATURE_MAP.map((f) => (
            <article key={f.id} className="rounded-xl bg-surface p-5 hairline">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-medium">{f.title}</h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  {f.mvp ? "MVP" : "延伸"}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-2xl">外行也能看懂的三層</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {(["beginner", "semi", "pro"] as const).map((id) => {
            const g = LAYER_GUIDE[id];
            return (
              <article key={id} className="rounded-xl bg-inset p-5">
                <h3 className="font-display text-lg">{g.label}</h3>
                <p className="mt-1 text-xs text-muted">{g.audience}</p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-subtle">預設看見</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {g.show.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-subtle">預設折疊</p>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {g.fold.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-20 mb-8">
        <h2 className="font-display text-2xl">頁面</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {PAGES.map((p) => (
            <li key={p.id}>
              <Link
                to={p.to}
                className="flex min-h-14 flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-sm">{p.label}</span>
                <span className="max-w-md text-sm text-muted">{p.purpose}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
