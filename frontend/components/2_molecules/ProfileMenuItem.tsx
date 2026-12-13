import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";

export function ProfileMenuItem({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-16 items-center gap-3 border-t border-outline px-1 py-2 transition first:border-t-0 hover:bg-surface/70"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tonal text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <strong className="text-sm font-medium text-on-surface group-hover:text-primary">
          {title}
        </strong>
        <span className="truncate text-xs text-on-surface-muted">{description}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-on-surface-muted" aria-hidden="true" />
    </Link>
  );
}
