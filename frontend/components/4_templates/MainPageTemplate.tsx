import { Suspense, type ReactNode } from "react";
import { Navbar, CreateFab } from "@/components/3_organisms";
import { GlobalSearchProvider } from "./GlobalSearchContext";

interface MainPageTemplateProps {
  children: ReactNode;
  user: {
    name: string;
    username: string;
    avatarUrl?: string | null;
  };
}

export function MainPageTemplate({ children, user }: MainPageTemplateProps) {
  return (
    <GlobalSearchProvider>
      <div className="min-h-screen bg-white pb-24 lg:pb-12">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="h-[129px] border-b border-outline bg-white"
            />
          }
        >
          <Navbar
            userName={user.name}
            username={user.username}
            avatarUrl={user.avatarUrl}
          />
        </Suspense>

        <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </GlobalSearchProvider>
  );
}