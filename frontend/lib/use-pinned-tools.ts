"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_PINNED_TOOL_IDS, TOOLS } from "./tools-data";

const STORAGE_KEY = "narakarsa-pinned-tools";
const KNOWN_TOOL_IDS = new Set(TOOLS.map(({ id }) => id));
const listeners = new Set<() => void>();
let cachedPinnedToolIds: readonly string[] | undefined;

function parsePinnedToolIds(value: string): readonly string[] {
  const parsed: unknown = JSON.parse(value);
  if (!Array.isArray(parsed) || !parsed.every((toolId) => typeof toolId === "string")) {
    console.error("Saved pinned tools have an invalid format.");
    return DEFAULT_PINNED_TOOL_IDS;
  }

  return parsed.filter((toolId: string) => KNOWN_TOOL_IDS.has(toolId));
}

function readPinnedToolIds(): readonly string[] {
  if (cachedPinnedToolIds !== undefined) return cachedPinnedToolIds;

  try {
    const savedTools = window.localStorage.getItem(STORAGE_KEY);
    cachedPinnedToolIds =
      savedTools === null ? DEFAULT_PINNED_TOOL_IDS : parsePinnedToolIds(savedTools);
  } catch (error) {
    console.error("Unable to read pinned tools from local storage.", error);
    cachedPinnedToolIds = DEFAULT_PINNED_TOOL_IDS;
  }

  return cachedPinnedToolIds;
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  function onStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;

    try {
      cachedPinnedToolIds =
        event.newValue === null
          ? DEFAULT_PINNED_TOOL_IDS
          : parsePinnedToolIds(event.newValue);
      listeners.forEach((notify) => notify());
    } catch (error) {
      console.error("Unable to sync pinned tools from local storage.", error);
    }
  }

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot() {
  return DEFAULT_PINNED_TOOL_IDS;
}

function togglePinnedTool(toolId: string): boolean {
  const currentIds = readPinnedToolIds();
  const nextIds = currentIds.includes(toolId)
    ? currentIds.filter((currentId) => currentId !== toolId)
    : [...currentIds, toolId];

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
  } catch (error) {
    console.error("Unable to save pinned tools to local storage.", error);
    return false;
  }

  cachedPinnedToolIds = nextIds;
  listeners.forEach((notify) => notify());
  return true;
}

export function usePinnedTools() {
  const pinnedToolIds = useSyncExternalStore(
    subscribe,
    readPinnedToolIds,
    getServerSnapshot,
  );
  return { pinnedToolIds, togglePinnedTool };
}
