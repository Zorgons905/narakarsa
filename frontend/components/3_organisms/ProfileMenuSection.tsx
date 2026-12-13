import { Card } from "@/components/1_atoms";
import { ProfileMenuItem } from "@/components/2_molecules/ProfileMenuItem";
import type { LucideIcon } from "lucide-react";

interface ProfileMenuEntry {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ProfileMenuSection({
  title,
  entries,
}: {
  title: string;
  entries: ProfileMenuEntry[];
}) {
  return (
    <Card variant="outlined" className="p-4 sm:p-5">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-on-surface-muted">
        {title}
      </h2>
      <div>
        {entries.map((entry) => (
          <ProfileMenuItem key={entry.title} {...entry} />
        ))}
      </div>
    </Card>
  );
}
