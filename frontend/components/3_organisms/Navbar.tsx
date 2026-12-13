"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { ArrowLeft, Home, Newspaper, ShoppingBag, Wrench, User, Bell, Inbox } from "lucide-react";
import { Greeting, SearchBar } from "../2_molecules";
import { useGlobalSearch } from "../4_templates/GlobalSearchContext";
import { useSession } from "../4_templates/SessionContext";
import { cn } from "@/lib/utils";

interface NavbarProps {
  userName: string;
  username: string;
  avatarUrl?: string | null;
}

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: Home },
  { name: "Posts", href: "/posts", icon: Newspaper },
  { name: "Orders", href: "/orders", icon: ShoppingBag },
  { name: "Tools", href: "/tools", icon: Wrench },
];

export function Navbar({ userName, username, avatarUrl }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user: sessionUser } = useSession();
  const { query, setQuery, subPageHeader } = useGlobalSearch();
  const isActivityPage = pathname === "/notification" || pathname === "/inbox";
  const isProfilePage = pathname.startsWith("/@") || pathname.startsWith("/%40");
  const activityHeader =
    subPageHeader?.pathname === pathname ? subPageHeader : null;
  const activityTitle = pathname === "/inbox" ? "Kotak masuk" : "Notifikasi";
  const activitySubtitle =
    activityHeader?.subtitle ??
    (pathname === "/inbox"
      ? "Percakapan dengan pelanggan dan penyedia layanan."
      : "Pembaruan penting terkait pesanan dan aktivitasmu.");

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pathname !== "/") router.push("/");
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-outline bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-4 sm:px-6 lg:px-8">
          {isActivityPage ? (
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <Link
                href="/"
                aria-label="Kembali"
                className="shrink-0 rounded-full p-2 text-on-surface transition hover:bg-surface"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </Link>
              <div className="min-w-0 leading-tight">
                <h1 className="truncate text-base font-semibold text-on-surface">
                  {activityHeader?.title ?? activityTitle}
                </h1>
                <p className="truncate text-xs text-on-surface-muted">
                  {activitySubtitle}
                </p>
              </div>
            </div>
          ) : (
            <Greeting
              name={sessionUser?.name ?? userName}
              avatarUrl={avatarUrl}
              greeting="Selamat Pagi"
            />
          )}

          {!isActivityPage && (
            <nav className="hidden items-center gap-1.5 lg:flex">
              {NAV_ITEMS.map(({ name, href, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={name}
                    href={href}
                    className={cn(
                      "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-tonal text-on-tonal"
                        : "text-on-surface-muted hover:bg-surface"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {name}
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="flex shrink-0 items-center gap-1 text-on-surface-muted sm:gap-2">
            {!isActivityPage && (
              <Link
                href={`/@${username}`}
                aria-current={isProfilePage ? "page" : undefined}
                className={cn(
                  "hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition lg:flex",
                  isProfilePage
                    ? "bg-tonal text-on-tonal"
                    : "text-on-surface hover:bg-surface",
                )}
              >
                <User className="h-4 w-4" />
                You
              </Link>
            )}

            <Link
              href="/notification"
              aria-label="Notifikasi"
              aria-current={pathname === "/notification" ? "page" : undefined}
              className={cn(
                "relative rounded-full p-2 transition hover:bg-surface",
                pathname === "/notification" && "bg-tonal text-on-tonal",
              )}
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
            </Link>

            <Link
              href="/inbox"
              aria-label="Kotak masuk"
              aria-current={pathname === "/inbox" ? "page" : undefined}
              className={cn(
                "relative rounded-full p-2 transition hover:bg-surface",
                pathname === "/inbox" && "bg-tonal text-on-tonal",
              )}
            >
              <Inbox className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
            </Link>

          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-3 pt-3 sm:px-6 lg:px-8">
          <form onSubmit={handleSearchSubmit} role="search">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Cari pesanan, kategori, postingan, atau tools..."
            />
          </form>
        </div>
      </header>

      {!isActivityPage && (
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-outline bg-surface/95 py-2 backdrop-blur lg:hidden">
        {[...NAV_ITEMS, { name: "Profile", href: `/@${username}`, icon: User }].map(
          ({ name, href, icon: Icon }) => {
            const isActive = name === "Profile" ? isProfilePage : pathname === href;
            return (
              <Link
                key={name}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={cn(
                    "rounded-full px-4 py-1 transition-colors",
                    isActive ? "bg-tonal text-on-tonal" : "text-on-surface-muted"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-medium text-on-surface">{name}</span>
              </Link>
            );
          }
        )}
      </nav>
      )}
    </>
  );
}