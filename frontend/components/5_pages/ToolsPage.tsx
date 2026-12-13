"use client";

import { useMemo, useState } from "react";
import { ToolsHub } from "@/components/3_organisms";
import { useGlobalSearch } from "@/components/4_templates/GlobalSearchContext";
import { usePinnedTools } from "@/lib/use-pinned-tools";
import { TOOLS } from "@/lib/tools-data";

export function ToolsPage({ initialToolId }: { initialToolId?: string | null }) {
  const { query } = useGlobalSearch();
  const { pinnedToolIds, togglePinnedTool } = usePinnedTools();
  const [activeToolId, setActiveToolId] = useState<string | null>(() =>
    TOOLS.some(({ id }) => id === initialToolId) ? initialToolId ?? null : null,
  );
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [storageError, setStorageError] = useState(false);

  const visibleTools = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("id");
    if (!term) return TOOLS;

    return TOOLS.filter(({ label, description }) =>
      `${label} ${description}`.toLocaleLowerCase("id").includes(term),
    );
  }, [query]);

  const activeTool = TOOLS.find(({ id }) => id === activeToolId);

  function handleTogglePin(toolId: string) {
    setStorageError(!togglePinnedTool(toolId));
  }

  return (
    <ToolsHub
      tools={visibleTools}
      activeTool={activeTool}
      pinnedToolIds={pinnedToolIds}
      isSidebarCollapsed={isSidebarCollapsed}
      storageError={storageError}
      onSelectTool={setActiveToolId}
      onTogglePin={handleTogglePin}
      onToggleSidebar={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
    />
  );
}
