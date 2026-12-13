import Link from "next/link";
import {
  ArrowUpRight,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  Wrench,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/1_atoms";
import { ToolMenuItem } from "@/components/2_molecules/ToolMenuItem";
import type { ToolDefinition } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

export function ToolsHub({
  tools,
  activeTool,
  pinnedToolIds,
  isSidebarCollapsed,
  storageError,
  onSelectTool,
  onTogglePin,
  onToggleSidebar,
}: {
  tools: ToolDefinition[];
  activeTool: ToolDefinition | undefined;
  pinnedToolIds: readonly string[];
  isSidebarCollapsed: boolean;
  storageError: boolean;
  onSelectTool: (toolId: string) => void;
  onTogglePin: (toolId: string) => void;
  onToggleSidebar: () => void;
}) {
  const ActiveToolIcon = activeTool?.icon;

  return (
    <div className="py-6 sm:py-8">
      <div className="mb-3 flex justify-end lg:hidden">
        <Button
          type="button"
          variant="tonal"
          size="sm"
          aria-expanded={!isSidebarCollapsed}
          aria-controls="tools-sidebar"
          onClick={onToggleSidebar}
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          {isSidebarCollapsed ? "Menu alat" : "Tutup menu"}
        </Button>
      </div>

      {storageError && (
        <p
          className="mb-4 rounded-2xl border border-danger/20 bg-surface-high px-4 py-3 text-sm text-danger"
          role="alert"
        >
          Perubahan akses cepat tidak dapat disimpan di browser ini.
        </p>
      )}

      <div
        className={cn(
          "grid min-w-0 items-start gap-4",
          isSidebarCollapsed
            ? "lg:grid-cols-[4.5rem_minmax(0,1fr)]"
            : "lg:grid-cols-[minmax(17rem,21rem)_minmax(0,1fr)]",
        )}
      >
        <aside
          id="tools-sidebar"
          aria-label="Daftar tools"
          className={cn(
            "min-w-0",
            isSidebarCollapsed ? "hidden lg:block" : "block",
          )}
        >
          <Card
            variant="outlined"
            className={cn(
              "p-3 sm:p-4",
              isSidebarCollapsed && "lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0",
            )}
          >
            <div
              className={cn(
                "mb-3 flex items-center justify-between gap-2",
                isSidebarCollapsed && "lg:mb-2 lg:justify-center",
              )}
            >
              <div
                className={cn(
                  "flex min-w-0 items-center gap-2",
                  isSidebarCollapsed && "lg:hidden",
                )}
              >
                <h2 className="text-sm font-semibold text-on-surface">Pilih alat</h2>
                <Badge variant="tonal" className="rounded-full">
                  {tools.length}
                </Badge>
              </div>
              <Button
                type="button"
                variant="text"
                size="icon"
                className="hidden h-10 w-10 shrink-0 lg:inline-flex"
                aria-label={isSidebarCollapsed ? "Perluas sidebar tools" : "Ciutkan sidebar tools"}
                aria-expanded={!isSidebarCollapsed}
                aria-controls="tools-sidebar"
                onClick={onToggleSidebar}
              >
                {isSidebarCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
                )}
              </Button>
            </div>
            <div id="tools-list" className="space-y-2">
              {tools.length > 0 ? (
                tools.map((tool) => (
                  <ToolMenuItem
                    key={tool.id}
                    tool={tool}
                    selected={activeTool?.id === tool.id}
                    pinned={pinnedToolIds.includes(tool.id)}
                    collapsed={isSidebarCollapsed}
                    onSelect={() => onSelectTool(tool.id)}
                    onTogglePin={() => onTogglePin(tool.id)}
                  />
                ))
              ) : (
                <p
                  className={cn(
                    "rounded-2xl bg-surface-high px-3 py-5 text-center text-xs text-on-surface-muted",
                    isSidebarCollapsed && "lg:sr-only",
                  )}
                >
                  Tools tidak ditemukan.
                </p>
              )}
            </div>
          </Card>
        </aside>

        <section aria-label="Ruang alat" aria-live="polite" className="min-w-0">
          <Card
            variant="outlined"
            className="flex min-h-[25rem] flex-col items-center justify-center bg-[#f8fafd] p-6 text-center sm:min-h-[29rem] sm:p-8"
          >
            {activeTool && ActiveToolIcon ? (
              <>
                <span
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-2xl",
                    activeTool.iconStyle,
                  )}
                >
                  <ActiveToolIcon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-on-surface">
                  {activeTool.label}
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-on-surface-muted">
                  {activeTool.description}
                </p>
                {activeTool.available && activeTool.destination ? (
                  <Link
                    href={activeTool.destination}
                    className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-white transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {activeTool.actionLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <Badge variant="warning" className="mt-5 rounded-full px-4 py-2">
                    Segera hadir
                  </Badge>
                )}
              </>
            ) : (
              <>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-tonal text-primary">
                  <Wrench className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h2 className="sr-only">Pilih alat dari daftar</h2>
              </>
            )}
          </Card>
        </section>
      </div>
    </div>
  );
}
