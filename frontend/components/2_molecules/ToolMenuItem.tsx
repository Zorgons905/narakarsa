import { Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToolDefinition } from "@/lib/tools-data";

export function ToolMenuItem({
  tool,
  selected,
  pinned,
  collapsed,
  onSelect,
  onTogglePin,
}: {
  tool: ToolDefinition;
  selected: boolean;
  pinned: boolean;
  collapsed: boolean;
  onSelect: () => void;
  onTogglePin: () => void;
}) {
  const ToolIcon = tool.icon;

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-1 rounded-2xl border p-1.5 transition",
        selected
          ? "border-primary/30 bg-tonal/50"
          : "border-outline bg-white hover:bg-surface-high",
        collapsed && "lg:justify-center",
      )}
    >
      <button
        type="button"
        aria-pressed={selected}
        title={collapsed ? tool.label : undefined}
        onClick={onSelect}
        className={cn(
          "flex min-w-0 flex-1 items-center gap-3 rounded-xl p-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          collapsed && "lg:flex-none lg:justify-center",
        )}
      >
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            tool.iconStyle,
          )}
        >
          <ToolIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span className={cn("min-w-0 flex-1", collapsed && "lg:hidden")}>
          <strong className="block truncate text-sm font-medium text-on-surface">
            {tool.label}
          </strong>
          <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-on-surface-muted">
            {tool.description}
          </span>
        </span>
      </button>

      <button
        type="button"
        aria-label={
          pinned
            ? `Lepas ${tool.label} dari akses cepat`
            : `Sematkan ${tool.label} ke akses cepat`
        }
        aria-pressed={pinned}
        title={pinned ? "Lepas dari akses cepat" : "Sematkan ke akses cepat"}
        onClick={onTogglePin}
        className={cn(
          "rounded-full p-2 transition hover:bg-tonal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          pinned ? "text-primary" : "text-on-surface-muted",
          collapsed && "lg:hidden",
        )}
      >
        <Pin className={cn("h-4 w-4", pinned && "fill-current")} aria-hidden="true" />
      </button>
    </div>
  );
}
