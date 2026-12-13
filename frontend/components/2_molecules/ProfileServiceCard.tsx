import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge, Card } from "@/components/1_atoms";
import type { ProfileService } from "@/lib/profile-data";

export function ProfileServiceCard({ service }: { service: ProfileService }) {
  return (
    <Card variant="outlined" className="flex h-full flex-col p-4">
      <div className="mb-3 flex h-28 items-center justify-center rounded-2xl bg-gradient-to-br from-tonal via-surface to-warning-container">
        <span className="text-4xl font-semibold text-primary">
          {service.name.slice(0, 1)}
        </span>
      </div>
      <Badge variant="blue" className="w-fit rounded-full">
        {service.category}
      </Badge>
      <h3 className="mt-3 text-sm font-semibold text-on-surface">{service.name}</h3>
      <p className="mt-1 flex-1 text-xs leading-relaxed text-on-surface-muted">
        {service.detail}
      </p>
      <div className="mt-4 flex items-center justify-between gap-2">
        <strong className="text-xs text-on-surface">{service.price}</strong>
        <Link
          href="/posts"
          aria-label={`Lihat ${service.name}`}
          className="rounded-full p-2 text-primary transition hover:bg-tonal"
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
