import { cn } from "@/lib/utils";
import { LAYER_GUIDE } from "@/lib/product";
import type { Layer } from "@/lib/trace-types";
import { useApp } from "@/lib/store";

const ORDER: Layer[] = ["beginner", "semi", "pro"];

export function LayerSwitch({ compact = false }: { compact?: boolean }) {
  const layer = useApp((s) => s.layer);
  const setLayer = useApp((s) => s.setLayer);

  return (
    <div className="flex flex-col gap-2">
      <div
        role="tablist"
        aria-label="解讀層級"
        className="flex rounded-lg bg-inset p-1"
      >
        {ORDER.map((id) => {
          const meta = LAYER_GUIDE[id];
          const on = layer === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={on}
              onClick={() => setLayer(id)}
              className={cn(
                "min-h-11 flex-1 rounded-md px-2 text-xs tracking-wide transition-colors duration-150 sm:text-sm",
                on ? "bg-elevated text-fg" : "text-muted hover:text-fg",
              )}
            >
              {meta.label}
            </button>
          );
        })}
      </div>
      {!compact ? (
        <p className="px-1 text-xs leading-relaxed text-subtle">{LAYER_GUIDE[layer].audience}</p>
      ) : null}
    </div>
  );
}
