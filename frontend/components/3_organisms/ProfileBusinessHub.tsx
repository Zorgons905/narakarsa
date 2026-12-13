"use client";

import { useState } from "react";
import { ArrowLeft, CalendarDays, Check, Clock3, Mail, MapPin, Pencil, Phone, Star } from "lucide-react";
import { Badge, Button, Card, Input } from "@/components/1_atoms";
import { ProfileServiceCard } from "@/components/2_molecules/ProfileServiceCard";
import { PROFILE_SERVICES, type ProfileData } from "@/lib/profile-data";
import { cn } from "@/lib/utils";

type BusinessTab = "services" | "posts" | "info" | "about";

const BUSINESS_TABS: { id: BusinessTab; label: string }[] = [
  { id: "services", label: "Layanan" },
  { id: "posts", label: "Postingan" },
  { id: "info", label: "Info" },
  { id: "about", label: "Tentang" },
];

export function ProfileBusinessHub({
  profile,
  onBack,
}: {
  profile: ProfileData;
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState<BusinessTab>("services");
  const [isEditing, setIsEditing] = useState(false);
  const [businessName, setBusinessName] = useState(profile.businessName);
  const [bio, setBio] = useState(profile.bio);

  return (
    <section className="space-y-4" aria-label="Profil bisnis">
      <div className="flex items-center justify-between gap-3">
        <Button type="button" variant="text" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke profil
        </Button>
        <Button
          type="button"
          variant="outlined"
          size="sm"
          onClick={() => setIsEditing((editing) => !editing)}
        >
          {isEditing ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pencil className="h-4 w-4" aria-hidden="true" />
          )}
          {isEditing ? "Selesai" : "Edit profil"}
        </Button>
      </div>

      <Card variant="outlined" className="overflow-hidden p-0">
        <div className="relative flex h-32 items-center justify-center bg-gradient-to-br from-tonal via-[#e8f0fe] to-warning-container sm:h-40">
          <span className="text-5xl font-bold tracking-tight text-primary/20 sm:text-6xl">
            {profile.name.slice(0, 1)}
          </span>
          <Badge variant="blue" className="absolute bottom-3 right-3 rounded-full bg-white/80">
            Profil bisnis
          </Badge>
        </div>
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-6">
          <div className="-mt-9 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-primary text-2xl font-semibold text-white sm:-mt-10 sm:h-[4.5rem] sm:w-[4.5rem]">
            {profile.businessName.slice(0, 1)}
          </div>
          <div className="min-w-0 flex-1">
            {isEditing ? (
              <Input
                aria-label="Nama bisnis"
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                className="h-10"
              />
            ) : (
              <h1 className="text-lg font-semibold tracking-tight text-on-surface sm:text-xl">
                {businessName}
              </h1>
            )}
            <p className="mt-1 text-xs text-on-surface-muted sm:text-sm">
              {profile.category} · {profile.location}
            </p>
          </div>
          <Badge variant="success" className="w-fit rounded-full">
            Tersedia
          </Badge>
        </div>

        <nav className="flex gap-4 overflow-x-auto border-b border-outline px-4 sm:gap-8 sm:px-6" aria-label="Bagian profil bisnis">
          {BUSINESS_TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-current={activeTab === id ? "page" : undefined}
              onClick={() => setActiveTab(id)}
              className={cn(
                "shrink-0 border-b-2 border-transparent px-1 py-3 text-sm font-medium text-on-surface-muted hover:text-on-surface",
                activeTab === id && "border-primary text-primary",
              )}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="bg-surface/60 p-4 sm:p-6">
          {activeTab === "services" && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE_SERVICES.map((service) => (
                <ProfileServiceCard key={service.name} service={service} />
              ))}
            </div>
          )}

          {activeTab === "posts" && (
            <div className="grid gap-3 md:grid-cols-2">
              {[
                {
                  title: "Detail kecil yang membuat hari spesial",
                  detail: "Temukan inspirasi undangan yang terasa dekat dan personal.",
                  time: "3 hari lalu",
                },
                {
                  title: "Koleksi stationery terbaru",
                  detail: "Warna lembut dan detail sederhana untuk momen istimewa.",
                  time: "1 minggu lalu",
                },
              ].map((post) => (
                <Card key={post.title} variant="outlined" className="p-4">
                  <p className="text-xs text-on-surface-muted">{post.time}</p>
                  <h2 className="mt-2 text-sm font-semibold text-on-surface">{post.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-on-surface-muted">{post.detail}</p>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "info" && (
            <div className="grid gap-3 md:grid-cols-2">
              <Card variant="outlined" className="p-4">
                <h2 className="mb-3 text-sm font-semibold text-on-surface">Tentang layanan</h2>
                {isEditing ? (
                  <textarea
                    aria-label="Deskripsi bisnis"
                    value={bio}
                    onChange={(event) => setBio(event.target.value)}
                    className="min-h-24 w-full rounded-xl border border-outline bg-white p-3 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                ) : (
                  <p className="text-sm leading-relaxed text-on-surface-muted">{bio}</p>
                )}
              </Card>
              <Card variant="outlined" className="space-y-3 p-4">
                <h2 className="text-sm font-semibold text-on-surface">Informasi kontak</h2>
                <p className="flex items-center gap-2 text-sm text-on-surface-muted">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {profile.location}
                </p>
                <p className="flex items-center gap-2 text-sm text-on-surface-muted">
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {profile.email}
                </p>
                <p className="flex items-center gap-2 text-sm text-on-surface-muted">
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {profile.phone}
                </p>
                <p className="flex items-center gap-2 text-sm text-on-surface-muted">
                  <Clock3 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {profile.schedule}
                </p>
              </Card>
            </div>
          )}

          {activeTab === "about" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <Card variant="outlined" className="space-y-3 p-4">
                <h2 className="text-sm font-semibold text-on-surface">Ringkasan bisnis</h2>
                <p className="flex items-center gap-2 text-sm text-on-surface-muted">
                  <Star className="h-4 w-4 text-primary" aria-hidden="true" />
                  <strong className="text-on-surface">{profile.stats.rating} / 5</strong>
                  dari ulasan pelanggan
                </p>
                <p className="flex items-center gap-2 text-sm text-on-surface-muted">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  Melayani {profile.stats.customers} pelanggan
                </p>
                <p className="flex items-center gap-2 text-sm text-on-surface-muted">
                  <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
                  Bergabung sejak 2021
                </p>
              </Card>
              <Card variant="outlined" className="p-4">
                <h2 className="mb-3 text-sm font-semibold text-on-surface">Rekan layanan</h2>
                {["@CiptaKarya", "@StudioAwan", "@UlyaInvitation"].map((vendor) => (
                  <p key={vendor} className="border-t border-outline py-2.5 text-sm text-on-surface-muted first:border-0">
                    {vendor}
                  </p>
                ))}
              </Card>
            </div>
          )}
        </div>
      </Card>
    </section>
  );
}
