"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Bookmark, MessageSquare, Package, Newspaper } from "lucide-react";
import { Badge, Button, Card } from "@/components/1_atoms";
import { ProfileStat } from "@/components/2_molecules/ProfileStat";
import { ProfileBusinessHub } from "@/components/3_organisms/ProfileBusinessHub";
import { ProfileIdentityCard } from "@/components/3_organisms/ProfileIdentityCard";
import { ProfileMenuSection } from "@/components/3_organisms/ProfileMenuSection";
import { getProfileData } from "@/lib/profile-data";
import { useSession } from "@/components/4_templates/SessionContext";

export function ProfilePage({ username }: { username: string }) {
  const router = useRouter();
  const { signOut } = useSession();
  const profile = getProfileData(username);
  const [isBusinessView, setIsBusinessView] = useState(false);
  const [accountType, setAccountType] = useState<"vendor" | "customer">("vendor");
  const [accountNotice, setAccountNotice] = useState("");

  if (isBusinessView) {
    return (
      <div className="py-6 sm:py-8">
        <ProfileBusinessHub profile={profile} onBack={() => setIsBusinessView(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-4 py-6 sm:space-y-5 sm:py-8">
      <ProfileIdentityCard
        profile={profile}
        onOpenBusiness={() => setIsBusinessView(true)}
      />

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <ProfileStat value={profile.stats.posts} label="Postingan" />
        <ProfileStat value={profile.stats.customers} label="Pelanggan" />
        <ProfileStat value={profile.stats.rating} label="Penilaian" />
      </div>

      <p className="text-sm leading-relaxed text-on-surface-muted">{profile.bio}</p>

      <div className="grid items-start gap-4 md:grid-cols-2">
        <ProfileMenuSection
          title="Aktivitas"
          entries={[
            {
              href: "/orders",
              icon: Package,
              title: "Riwayat pesanan",
              description: "Lihat pesanan saat ini dan sebelumnya",
            },
            {
              href: "/posts",
              icon: Bookmark,
              title: "Postingan tersimpan",
              description: "Kumpulan ide dan inspirasi pilihanmu",
            },
            {
              href: "/posts",
              icon: Newspaper,
              title: "Postingan saya",
              description: "Lihat inspirasi yang sudah dibagikan",
            },
          ]}
        />
        <ProfileMenuSection
          title="Preferensi"
          entries={[
            {
              href: "/notification",
              icon: Bell,
              title: "Notifikasi",
              description: "Pembaruan pesanan dan aktivitas",
            },
            {
              href: "/inbox",
              icon: MessageSquare,
              title: "Kotak masuk",
              description: "Percakapan dengan pelanggan dan vendor",
            },
          ]}
        />
      </div>

      <Card variant="outlined" className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-semibold text-on-surface">Jenis akun</h2>
          <p className="mt-1 text-xs text-on-surface-muted">
            Tampilan saat ini: {accountType === "vendor" ? "Penyedia layanan" : "Pelanggan"}
          </p>
          {accountNotice && (
            <p className="mt-2 text-xs text-on-surface-muted" role="status">
              {accountNotice}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outlined"
            size="sm"
            onClick={() => {
              setAccountType((current) => (current === "vendor" ? "customer" : "vendor"));
              setAccountNotice("Tampilan akun pratinjau berhasil diubah.");
            }}
          >
            Ganti jenis akun
          </Button>
          <Button
            type="button"
            variant="text"
            size="sm"
            onClick={async () => {
              setAccountNotice("");
              try {
                await signOut();
                router.replace("/login");
                router.refresh();
              } catch (error) {
                setAccountNotice(
                  error instanceof Error ? error.message : "Tidak dapat keluar. Coba lagi.",
                );
              }
            }}
          >
            Keluar
          </Button>
        </div>
        <Badge variant="blue" className="hidden rounded-full sm:inline-flex">
          Pratinjau
        </Badge>
      </Card>
    </div>
  );
}
