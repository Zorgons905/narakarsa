"use client";

import { useMemo, useState } from "react";
import { SubPageTemplate } from "@/components/4_templates";
import { ActivityCenter } from "@/components/3_organisms/ActivityCenter";
import { useGlobalSearch } from "@/components/4_templates/GlobalSearchContext";
import {
  INITIAL_CONVERSATIONS,
  INITIAL_NOTIFICATIONS,
  INBOX_FILTERS,
  NOTIFICATION_FILTERS,
  type ActivityFilter,
  type ActivityKind,
  type ActivityRecord,
  type ActivityTab,
} from "@/lib/activity-data";

export function ActivityPage({ kind }: { kind: ActivityKind }) {
  const isInbox = kind === "inbox";
  const title = isInbox ? "Kotak masuk" : "Notifikasi";
  const filters = isInbox ? INBOX_FILTERS : NOTIFICATION_FILTERS;
  const { query, setQuery } = useGlobalSearch();
  const [records, setRecords] = useState<ActivityRecord[]>(() =>
    isInbox ? INITIAL_CONVERSATIONS : INITIAL_NOTIFICATIONS,
  );
  const [activeTab, setActiveTab] = useState<ActivityTab>("main");
  const [activeFilter, setActiveFilter] = useState<ActivityFilter>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [openItemMenuId, setOpenItemMenuId] = useState<string | null>(null);

  const unreadCount = records.filter((record) => record.unread && !record.deleted).length;
  const subtitle = isInbox
    ? `${unreadCount} percakapan belum dibaca`
    : `${unreadCount} notifikasi belum dibaca`;

  const visibleRecords = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("id");
    let result = records.filter((record) => {
      if (activeTab === "deleted" ? !record.deleted : record.deleted) return false;
      if (activeTab === "starred" && !record.starred) return false;
      if (activeFilter === "unread" && !record.unread) return false;
      if (activeFilter === "read" && record.unread) return false;
      if (activeFilter === "system" && !record.system) return false;
      if (activeFilter === "mentioned" && !record.mentioned) return false;
      if (activeFilter === "following" && !record.following) return false;
      return !term || `${record.title} ${record.detail}`.toLocaleLowerCase("id").includes(term);
    });

    if (activeFilter === "oldest") result = [...result].reverse();
    return result;
  }, [activeFilter, activeTab, query, records]);

  function updateRecord(id: string, update: (record: ActivityRecord) => ActivityRecord) {
    setRecords((current) => current.map((record) => (record.id === id ? update(record) : record)));
  }

  function updateSelected(update: (record: ActivityRecord) => ActivityRecord) {
    setRecords((current) =>
      current.map((record) => (selectedIds.includes(record.id) ? update(record) : record)),
    );
    setSelectedIds([]);
  }

  function handleToggleSelectedStar() {
    const shouldStar = selectedIds.some(
      (id) => !records.find((record) => record.id === id)?.starred,
    );
    updateSelected((record) => ({ ...record, starred: shouldStar }));
  }

  return (
    <SubPageTemplate title={title} subtitle={subtitle} fallbackHref="/">
      <ActivityCenter
        kind={kind}
        records={records}
        visibleRecords={visibleRecords}
        filters={filters}
        activeFilter={activeFilter}
        activeTab={activeTab}
        selectedIds={selectedIds}
        openItemMenuId={openItemMenuId}
        query={query}
        onSelectFilter={setActiveFilter}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setSelectedIds([]);
          setOpenItemMenuId(null);
        }}
        onToggleSelected={(id) =>
          setSelectedIds((current) =>
            current.includes(id)
              ? current.filter((selectedId) => selectedId !== id)
              : [...current, id],
          )
        }
        onToggleSelectedStar={handleToggleSelectedStar}
        onToggleSelectedDeleted={() =>
          updateSelected((record) => ({ ...record, deleted: activeTab !== "deleted" }))
        }
        onRead={(id) => updateRecord(id, (record) => ({ ...record, unread: false }))}
        onToggleMenu={(id) => setOpenItemMenuId((openId) => (openId === id ? null : id))}
        onToggleStar={(id) => {
          updateRecord(id, (record) => ({ ...record, starred: !record.starred }));
          setOpenItemMenuId(null);
        }}
        onToggleDeleted={(id) => {
          updateRecord(id, (record) => ({ ...record, deleted: !record.deleted }));
          setOpenItemMenuId(null);
        }}
        onClearSearch={() => setQuery("")}
      />
    </SubPageTemplate>
  );
}
