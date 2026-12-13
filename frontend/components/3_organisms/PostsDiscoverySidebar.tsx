"use client";

import { useState } from "react";
import Link from "next/link";
import { UserRoundCheck, UserRoundPlus } from "lucide-react";
import { Avatar, Badge, Button, Card } from "../1_atoms";

export const POST_TOPICS = [
  { value: "Semua", label: "Semua" },
  { value: "Terdekat", label: "Terdekat" },
  { value: "Promo", label: "Promo" },
  { value: "Pernikahan", label: "Pernikahan" },
  { value: "Ulang tahun", label: "Ulang tahun" },
  { value: "Dekorasi", label: "Dekorasi" },
  { value: "Katering", label: "Katering" },
  { value: "Fotografi", label: "Fotografi" },
  { value: "Musik & hiburan", label: "Musik & hiburan" },
] as const;

export type PostTopic = (typeof POST_TOPICS)[number]["value"];

const FOLLOWERS = [
  { name: "Rania Putri", handle: "raniadekor", category: "Dekorasi acara" },
  { name: "Nadia Putri", handle: "nadiaputri", category: "Penyelenggara acara" },
  { name: "Kreasi Kita", handle: "kreasikita", category: "Event organizer" },
];

const FOLLOWING = [
  { name: "Alya Wedding", handle: "alyawedding", category: "Wedding organizer" },
  { name: "Mawar Decor", handle: "mawardecor", category: "Dekorasi acara" },
  { name: "Dapur Rasa", handle: "dapurrasa", category: "Katering" },
];

type ConnectionList = "followers" | "following";

function CreatorLinks({
  creators,
}: {
  creators: typeof FOLLOWERS;
}) {
  return (
    <div className="mt-3 space-y-3">
      {creators.map((creator) => (
        <Link
          key={creator.handle}
          href={`/@${creator.handle}`}
          className="flex min-w-0 items-center gap-2 rounded-xl p-1 transition hover:bg-surface-high"
        >
          <Avatar name={creator.name} size="sm" />
          <span className="min-w-0">
            <span className="block truncate text-xs font-medium text-on-surface">
              {creator.name}
            </span>
            <span className="block truncate text-[11px] text-on-surface-muted">
              {creator.category}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function MobileConnectionsMenu() {
  const [activeList, setActiveList] = useState<ConnectionList | null>(null);
  const creators = activeList === "followers" ? FOLLOWERS : FOLLOWING;
  const title = activeList === "followers" ? "Pengikut" : "Mengikuti";

  return (
    <div className="relative flex shrink-0 items-center gap-1 lg:hidden">
      <Button
        type="button"
        variant={activeList === "followers" ? "tonal" : "text"}
        size="icon"
        aria-label="Lihat pengikut"
        aria-expanded={activeList === "followers"}
        onClick={() =>
          setActiveList((current) => (current === "followers" ? null : "followers"))
        }
        className="h-9 w-9 rounded-xl"
      >
        <UserRoundCheck className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant={activeList === "following" ? "tonal" : "text"}
        size="icon"
        aria-label="Lihat akun yang diikuti"
        aria-expanded={activeList === "following"}
        onClick={() =>
          setActiveList((current) => (current === "following" ? null : "following"))
        }
        className="h-9 w-9 rounded-xl"
      >
        <UserRoundPlus className="h-4 w-4" />
      </Button>

      {activeList && (
        <Card
          variant="outlined"
          className="absolute left-0 top-full z-30 mt-2 w-64 p-3 shadow-lg"
        >
          <section aria-label={title}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-on-surface">{title}</h2>
              <Badge className="rounded-full">{creators.length}</Badge>
            </div>
            <CreatorLinks creators={creators} />
          </section>
        </Card>
      )}
    </div>
  );
}

export function PostsDiscoverySidebar({
  activeTopic,
  onTopicChange,
}: {
  activeTopic: PostTopic;
  onTopicChange: (topic: PostTopic) => void;
}) {
  return (
    <aside className="hidden min-w-0 lg:block" aria-label="Jelajahi postingan">
      <div className="space-y-4 lg:sticky lg:top-32">
        <Card variant="outlined" className="p-4">
          <h2 className="text-sm font-semibold text-on-surface">Jelajahi</h2>
          <div className="mt-3 space-y-1">
            {POST_TOPICS.map((topic) => (
              <button
                key={topic.value}
                type="button"
                aria-pressed={activeTopic === topic.value}
                onClick={() => onTopicChange(topic.value)}
                className={`flex w-full items-center rounded-full px-3 py-2 text-left text-sm transition ${
                  activeTopic === topic.value
                    ? "bg-tonal font-medium text-on-tonal"
                    : "text-on-surface-muted hover:bg-surface-high hover:text-on-surface"
                }`}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </Card>

        <Card variant="outlined" className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-on-surface">Pengikut</h2>
            <Badge className="rounded-full">{FOLLOWERS.length}</Badge>
          </div>
          <CreatorLinks creators={FOLLOWERS} />
        </Card>

        <Card variant="outlined" className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-on-surface">Akun yang diikuti</h2>
            <Badge className="rounded-full">{FOLLOWING.length}</Badge>
          </div>
          <CreatorLinks creators={FOLLOWING} />
        </Card>
      </div>
    </aside>
  );
}
