import { Suspense } from "react";
import { ToolsPage } from "@/components/5_pages";

async function ToolsRoute({
  searchParams,
}: {
  searchParams: Promise<{ tool?: string | string[] }>;
}) {
  const { tool } = await searchParams;
  const initialToolId = Array.isArray(tool) ? tool[0] ?? null : tool ?? null;

  return <ToolsPage initialToolId={initialToolId} />;
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ tool?: string | string[] }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="py-6 text-sm text-on-surface-muted" role="status">
          Memuat daftar tools...
        </p>
      }
    >
      <ToolsRoute searchParams={searchParams} />
    </Suspense>
  );
}