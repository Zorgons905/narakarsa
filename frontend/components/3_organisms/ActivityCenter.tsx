"use client";

import { ArchiveRestore, Star, Trash2 } from "lucide-react";
import { Button, Card, Select } from "@/components/1_atoms";
import { EmptyState } from "@/components/2_molecules";
import { ActivityItem } from "@/components/2_molecules/ActivityItem";
import type {
  ActivityFilter,
  ActivityKind,
  ActivityRecord,
  ActivityTab,
} from "@/lib/activity-data";
import { cn } from "@/lib/utils";

const TABS: { id: ActivityTab; label: string }[] = [
  { id: "main", label: "Utama" },
  { id: "starred", label: "Berbintang" },
  { id: "deleted", label: "Dihapus" },
];

export function ActivityCenter({
  kind,
  records,
  visibleRecords,
  filters,
  activeFilter,
  activeTab,
  selectedIds,
  openItemMenuId,
  query,
  onSelectFilter,
  onSelectTab,
  onToggleSelected,
  onToggleSelectedStar,
  onToggleSelectedDeleted,
  onRead,
  onToggleMenu,
  onToggleStar,
  onToggleDeleted,
  onClearSearch,
}: {
  kind: ActivityKind;
  records: ActivityRecord[];
  visibleRecords: ActivityRecord[];
  filters: { value: ActivityFilter; label: string }[];
  activeFilter: ActivityFilter;
  activeTab: ActivityTab;
  selectedIds: string[];
  openItemMenuId: string | null;
  query: string;
  onSelectFilter: (filter: ActivityFilter) => void;
  onSelectTab: (tab: ActivityTab) => void;
  onToggleSelected: (id: string) => void;
  onToggleSelectedStar: () => void;
  onToggleSelectedDeleted: () => void;
  onRead: (id: string) => void;
  onToggleMenu: (id: string) => void;
  onToggleStar: (id: string) => void;
  onToggleDeleted: (id: string) => void;
  onClearSearch: () => void;
}) {
  const isInbox = kind === "inbox";
  const title = isInbox ? "Kotak masuk" : "Notifikasi";
  const options = filters.map(({ label, value }) => ({ label, value }));

  return (
    <section aria-label={title} className="py-2 sm:py-4">
      <div className="grid items-start gap-4 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <aside
          aria-label={`Filter ${title.toLocaleLowerCase("id")}`}
          className="hidden flex-col gap-1 rounded-3xl border border-outline bg-surface p-2 lg:flex"
        >
          {filters.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              variant="text"
              aria-pressed={activeFilter === value}
              onClick={() => onSelectFilter(value)}
              className={cn(
                "h-9 justify-between rounded-xl px-3 text-left text-sm text-on-surface-muted",
                activeFilter === value && "bg-tonal font-medium text-on-tonal hover:bg-tonal",
              )}
            >
              {label}
              {activeFilter === value && <span aria-hidden="true">●</span>}
            </Button>
          ))}
        </aside>

        <div className="min-w-0">
          <Card variant="outlined" className="overflow-visible p-0">
            <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-outline px-3 sm:px-4">
              <div className="flex min-w-0 items-stretch gap-1 sm:gap-3" role="tablist" aria-label={`${title} folder`}>
                {TABS.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === id}
                    onClick={() => onSelectTab(id)}
                    className={cn(
                      "relative -mb-px border-b-2 border-transparent px-2 text-xs font-medium text-on-surface-muted transition hover:text-on-surface sm:px-3 sm:text-sm",
                      activeTab === id && "border-primary text-primary",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {selectedIds.length > 0 && (
                  <span className="mr-1 text-xs text-on-surface-muted" aria-live="polite">
                    {selectedIds.length} dipilih
                  </span>
                )}
                <button
                  type="button"
                  aria-label="Bintangi pilihan"
                  title="Bintangi pilihan"
                  disabled={selectedIds.length === 0}
                  onClick={onToggleSelectedStar}
                  className="rounded-full p-2 text-on-surface-muted transition hover:bg-surface-high disabled:opacity-40"
                >
                  <Star className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={activeTab === "deleted" ? "Pulihkan pilihan" : "Hapus pilihan"}
                  title={activeTab === "deleted" ? "Pulihkan pilihan" : "Hapus pilihan"}
                  disabled={selectedIds.length === 0}
                  onClick={onToggleSelectedDeleted}
                  className="rounded-full p-2 text-on-surface-muted transition hover:bg-surface-high disabled:opacity-40"
                >
                  {activeTab === "deleted" ? (
                    <ArchiveRestore className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <div className="w-36 lg:hidden">
                  <Select
                    aria-label={`Filter ${title.toLocaleLowerCase("id")}`}
                    value={activeFilter}
                    options={options}
                    onChange={(event) => onSelectFilter(event.target.value as ActivityFilter)}
                    className="h-9 rounded-full border-0 bg-surface px-3 text-xs"
                  />
                </div>
              </div>
            </div>

            {visibleRecords.length > 0 ? (
              <div>
                {visibleRecords.map((record) => (
                  <ActivityItem
                    key={record.id}
                    record={record}
                    kind={kind}
                    selected={selectedIds.includes(record.id)}
                    menuOpen={openItemMenuId === record.id}
                    onToggleSelected={() => onToggleSelected(record.id)}
                    onRead={() => onRead(record.id)}
                    onToggleMenu={() => onToggleMenu(record.id)}
                    onToggleStar={() => onToggleStar(record.id)}
                    onToggleDeleted={() => onToggleDeleted(record.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="p-3">
                <EmptyState
                  title={query ? "Tidak ada hasil yang cocok" : "Belum ada aktivitas"}
                  description={
                    query
                      ? "Coba kata kunci lain atau hapus pencarian."
                      : "Aktivitas yang kamu cari akan muncul di sini."
                  }
                  actionLabel={query ? "Hapus pencarian" : undefined}
                  onAction={query ? onClearSearch : undefined}
                />
              </div>
            )}
          </Card>
          <p className="mt-3 text-right text-xs text-on-surface-muted">
            Contoh data · perubahan hanya tersimpan selama halaman ini terbuka
          </p>
        </div>
      </div>
      <span className="sr-only">{records.length} aktivitas</span>
    </section>
  );
}
