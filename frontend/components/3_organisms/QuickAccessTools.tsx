"use client";

import Link from "next/link";
import { Card } from "../1_atoms";
import { EmptyState } from "../2_molecules";
import { usePinnedTools } from "@/lib/use-pinned-tools";
import { TOOLS } from "@/lib/tools-data";

export function QuickAccessTools({ query = "" }: { query?: string }) {
  const { pinnedToolIds } = usePinnedTools();
  const searchTerm = query.trim().toLocaleLowerCase("id");
  const pinnedTools = TOOLS.filter(({ id }) => pinnedToolIds.includes(id));
  const tools = pinnedTools.filter(({ label, description }) =>
    `${label} ${description}`.toLocaleLowerCase("id").includes(searchTerm),
  );

  return (
    <section aria-labelledby="quick-tools-heading">
      <div className="mb-3">
        <h2
          className="text-lg font-semibold tracking-tight text-[#202124]"
          id="quick-tools-heading"
        >
          Akses cepat
        </h2>
      </div>

      {tools.length > 0 ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tools.map(({ id, label, quickHref, icon: Icon, iconStyle }) => (
            <Link
              className="group rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0] focus-visible:ring-offset-2"
              href={quickHref}
              key={id}
            >
              <Card
                variant="outlined"
                className="flex h-full min-h-20 flex-col items-center justify-center gap-2 border-[#e1e3e1] p-3 text-center transition group-hover:border-[#a8c7fa] group-hover:bg-[#f8fafd]"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium text-[#202124]">{label}</span>
              </Card>
            </Link>
          ))}
        </div>
      ) : searchTerm ? (
        <EmptyState title="Akses cepat tidak ditemukan" />
      ) : pinnedTools.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-outline bg-surface px-5 py-6 text-center">
          <p className="text-sm font-medium text-on-surface">Belum ada alat di akses cepat.</p>
          <Link
            href="/tools"
            className="mt-2 inline-flex rounded-full px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/8"
          >
            Pilih alat
          </Link>
        </div>
      ) : (
        <EmptyState title="Akses cepat tidak ditemukan" />
      )}
    </section>
  );
}
