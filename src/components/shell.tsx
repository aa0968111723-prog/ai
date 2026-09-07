import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  BookOpen,
  Brain,
  GitBranch,
  House,
  Layers,
  Waypoints,
  Cable,
  Map,
  Radio,
  ScanLine,
  Share2,
  ShieldAlert,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { PRODUCT } from "@/lib/product";
import { hydrateLayer, useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { LayerSwitch } from "./layer-switch";

const NAV = [
  { to: "/", label: "首頁", icon: House, group: "main" },
  { to: "/run", label: "執行", icon: Activity, group: "studio" },
  { to: "/flow", label: "模擬", icon: Waypoints, group: "studio" },
  { to: "/logic", label: "底層邏輯", icon: Layers, group: "studio" },
  { to: "/bus", label: "事件總線", icon: Cable, group: "studio" },
  { to: "/graph", label: "圖譜", icon: Share2, group: "studio" },
  { to: "/memory", label: "記憶腦", icon: Brain, group: "studio" },
  { to: "/multimodal", label: "多模態", icon: ScanLine, group: "studio" },
  { to: "/observatory", label: "觀測台", icon: Radio, group: "studio" },
  { to: "/hitl", label: "閘門", icon: ShieldAlert, group: "studio" },
  { to: "/replay", label: "重播", icon: GitBranch, group: "studio" },
  { to: "/teach", label: "教學", icon: BookOpen, group: "learn" },
  { to: "/blueprint", label: "總藍圖", icon: Map, group: "learn" },
] as const;

function PlaybackClock() {
  const tick = useApp((s) => s.tick);
  const playing = useApp((s) => s.playing);

  useEffect(() => {
    if (!playing) return;
    let id = 0;
    let last = performance.now();
    const loop = (now: number) => {
      tick((now - last) / 1000);
      last = now;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [playing, tick]);

  return null;
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    hydrateLayer();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <PlaybackClock />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        跳到內容
      </a>

      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-bg/95 px-4 backdrop-blur-sm md:hidden">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-lg tracking-tight">澄鏡</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {PRODUCT.mark}
          </span>
        </Link>
        <button
          type="button"
          aria-label={open ? "關閉目錄" : "打開目錄"}
          className="flex size-11 items-center justify-center rounded-md"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-30 bg-bg pt-14 md:hidden">
          <nav className="flex h-full flex-col gap-1 overflow-y-auto px-4 py-4">
            {NAV.map((item) => (
              <NavLink key={item.to} {...item} active={pathname === item.to} large />
            ))}
            <div className="mt-6">
              <LayerSwitch />
            </div>
          </nav>
        </div>
      ) : null}

      <div className="md:grid md:grid-cols-[220px_1fr]">
        <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-bg px-4 py-6 md:flex">
          <Link to="/" className="mb-8 block px-2">
            <div className="font-display text-2xl leading-none tracking-tight">澄鏡</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              {PRODUCT.mark} · research
            </div>
          </Link>
          <nav className="flex flex-1 flex-col gap-6 overflow-y-auto">
            <NavGroup title="定位" items={NAV.filter((n) => n.group === "main")} pathname={pathname} />
            <NavGroup title="研究室" items={NAV.filter((n) => n.group === "studio")} pathname={pathname} />
            <NavGroup title="對齊" items={NAV.filter((n) => n.group === "learn")} pathname={pathname} />
          </nav>
          <div className="mt-4 border-t border-line pt-4">
            <p className="mb-2 px-2 text-[10px] uppercase tracking-[0.18em] text-subtle">解讀層</p>
            <LayerSwitch compact />
          </div>
        </aside>

        <div id="content" className="min-w-0 pb-20 md:pb-0">
          {children}
        </div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 backdrop-blur-sm md:hidden">
        <div className="grid grid-cols-5">
          {NAV.filter((n) => ["/run", "/flow", "/logic", "/memory", "/blueprint"].includes(n.to)).map(
            (item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 text-[10px]",
                  pathname === item.to ? "text-fg" : "text-muted",
                )}
              >
                <item.icon className="size-4" strokeWidth={1.6} />
                {item.label}
              </Link>
            ),
          )}
        </div>
      </nav>
    </div>
  );
}

function NavGroup({
  title,
  items,
  pathname,
}: {
  title: string;
  items: readonly (typeof NAV)[number][];
  pathname: string;
}) {
  return (
    <div>
      <p className="mb-2 px-2 text-[10px] uppercase tracking-[0.18em] text-subtle">{title}</p>
      <div className="flex flex-col gap-0.5">
        {items.map((item) => (
          <NavLink key={item.to} {...item} active={pathname === item.to} />
        ))}
      </div>
    </div>
  );
}

function NavLink({
  to,
  label,
  icon: Icon,
  active,
  large,
}: {
  to: string;
  label: string;
  icon: typeof House;
  active: boolean;
  large?: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 text-sm transition-colors duration-150",
        large ? "min-h-12" : "min-h-10",
        active ? "bg-elevated text-fg" : "text-muted hover:bg-surface hover:text-fg",
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={1.6} />
      {label}
    </Link>
  );
}
