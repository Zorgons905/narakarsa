import { MapPin, Pencil, ShieldCheck, Store } from "lucide-react";
import { Avatar, Badge, Button, Card } from "@/components/1_atoms";
import type { ProfileData } from "@/lib/profile-data";

export function ProfileIdentityCard({
  profile,
  onOpenBusiness,
}: {
  profile: ProfileData;
  onOpenBusiness: () => void;
}) {
  return (
    <Card
      variant="outlined"
      className="overflow-hidden bg-gradient-to-br from-white via-white to-tonal/50 p-0"
    >
      <div className="h-28 bg-gradient-to-r from-[#d3e3fd] via-[#e8f0fe] to-[#fce8b2] sm:h-36" />
      <div className="flex flex-col gap-4 px-4 pb-5 sm:flex-row sm:items-end sm:px-6">
        <div className="-mt-9 shrink-0 rounded-full border-4 border-white sm:-mt-11">
          <Avatar name={profile.name} size="lg" className="h-[4.5rem] w-[4.5rem] text-xl sm:h-24 sm:w-24" />
        </div>
        <div className="min-w-0 flex-1 sm:pb-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-on-surface sm:text-2xl">
              {profile.name}
            </h1>
            <Badge variant="blue" className="gap-1 rounded-full">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Terverifikasi
            </Badge>
          </div>
          <p className="mt-1 text-sm text-on-surface-muted">@{profile.username}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-on-surface-muted sm:text-sm">
            <span className="inline-flex items-center gap-1">
              <Store className="h-4 w-4" aria-hidden="true" />
              {profile.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {profile.location}
            </span>
          </p>
        </div>
        <Button
          type="button"
          variant="outlined"
          size="sm"
          onClick={onOpenBusiness}
          className="shrink-0"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
          Profil bisnis
        </Button>
      </div>
    </Card>
  );
}
