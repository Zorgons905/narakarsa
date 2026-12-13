"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AuthUser } from "@/services/auth.service";
import { endCurrentSession, getCurrentSession } from "@/services/session.service";

interface SessionContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  error: string;
  setUser: (user: AuthUser | null) => void;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getCurrentSession()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch((sessionError: unknown) => {
        if (active) {
          setError(
            sessionError instanceof Error
              ? sessionError.message
              : "Tidak dapat memverifikasi sesi login.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateUser = useCallback((nextUser: AuthUser | null) => {
    setUser(nextUser);
    setError("");
  }, []);

  const signOut = useCallback(async () => {
    await endCurrentSession();
    setUser(null);
    setError("");
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, error, setUser: updateUser, signOut }),
    [user, isLoading, error, updateUser, signOut],
  );

  return (
    <SessionContext.Provider value={value}>
      {error && (
        <p
          role="status"
          className="fixed bottom-4 left-1/2 z-[100] w-[min(calc(100%-2rem),32rem)] -translate-x-1/2 rounded-2xl border border-danger/20 bg-white px-4 py-3 text-sm text-danger shadow-lg"
        >
          {error}
        </p>
      )}
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within SessionProvider.");
  }
  return context;
}
