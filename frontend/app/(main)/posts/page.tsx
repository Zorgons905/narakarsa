import { Suspense } from "react";
import { PostsPage } from "@/components/5_pages";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="py-8 text-sm text-on-surface-muted" aria-busy="true">
          Memuat postingan...
        </div>
      }
    >
      <PostsPage />
    </Suspense>
  );
}