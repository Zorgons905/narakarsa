"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface SubPageHeader {
  pathname: string;
  title: string;
  subtitle?: string;
  fallbackHref: string;
}

interface GlobalSearchContextValue {
  query: string;
  setQuery: (query: string) => void;
  subPageHeader: SubPageHeader | null;
  setSubPageHeader: (header: SubPageHeader | null) => void;
}

const GlobalSearchContext = createContext<GlobalSearchContextValue | null>(null);

export function GlobalSearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [subPageHeader, setSubPageHeader] = useState<SubPageHeader | null>(null);

  return (
    <GlobalSearchContext.Provider
      value={{ query, setQuery, subPageHeader, setSubPageHeader }}
    >
      {children}
    </GlobalSearchContext.Provider>
  );
}

export function useGlobalSearch() {
  const context = useContext(GlobalSearchContext);
  if (!context) {
    throw new Error("useGlobalSearch must be used within GlobalSearchProvider.");
  }
  return context;
}
