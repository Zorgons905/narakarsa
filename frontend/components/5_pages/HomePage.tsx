"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Badge } from "@/components/1_atoms";
import { EmptyState } from "@/components/2_molecules";
import {
  CreateFab,
  ImportantOrders,
  NewsPromo,
  PopularPosts,
  QuickAccessTools,
  type OrderItem,
} from "@/components/3_organisms";
import { useGlobalSearch } from "@/components/4_templates/GlobalSearchContext";

const SERVICE_CATEGORIES: { name: string; href: string }[] = [
  { name: "Pernikahan", href: "/posts?category=pernikahan" },
  { name: "Ulang tahun", href: "/posts?category=ulang-tahun" },
  { name: "Dekorasi", href: "/posts?category=dekorasi" },
  { name: "Katering", href: "/posts?category=katering" },
  { name: "Fotografi", href: "/posts?category=fotografi" },
  { name: "Musik & hiburan", href: "/posts?category=musik" },
];

const SAMPLE_NEWS_PROMOS = [
  {
    id: "event-planning-tips",
    title: "Tips merencanakan acara",
    subtitle: "Susun kebutuhan dan tenggat agar persiapan lebih terarah.",
  },
  {
    id: "vendor-promos",
    title: "Promo dari vendor",
    subtitle: "Pantau penawaran untuk berbagai kebutuhan acaramu.",
  },
];

const SAMPLE_ORDERS: OrderItem[] = [
  {
    id: "wedding-alya-reza",
    title: "Pernikahan Alya & Reza",
    orderTime: "18 Des 2026 · 10.00",
    username: "Alya Wedding",
    metaLabel: "Konfirmasi vendor · 12 Des",
    status: "Menunggu konfirmasi",
    statusVariant: "warning",
    isPinned: true,
  },
  {
    id: "birthday-keisha",
    title: "Ulang tahun Keisha",
    orderTime: "20 Des 2026 · 16.00",
    username: "Ruang Cerita",
    metaLabel: "Persiapan acara · 15 Des",
    status: "Dalam proses",
    statusVariant: "blue",
  },
  {
    id: "seminar-kreatif",
    title: "Seminar Kreatif Bandung",
    orderTime: "22 Des 2026 · 09.00",
    username: "Kreasi Kita",
    metaLabel: "Detail lokasi · 19 Des",
    status: "Siap dijalankan",
    statusVariant: "success",
  },
];

export function HomePage() {
  const { query } = useGlobalSearch();
  const searchTerm = query.trim().toLocaleLowerCase("id");

  const filteredCategories = useMemo(() => {
    if (!searchTerm) return SERVICE_CATEGORIES;

    return SERVICE_CATEGORIES.filter(({ name }) =>
      name.toLocaleLowerCase("id").includes(searchTerm),
    );
  }, [searchTerm]);

  const filteredOrders = useMemo(() => {
    if (!searchTerm) return SAMPLE_ORDERS;

    return SAMPLE_ORDERS.filter(({ title, username, metaLabel, status }) =>
      `${title} ${username} ${metaLabel} ${status}`.toLocaleLowerCase("id").includes(searchTerm),
    );
  }, [searchTerm]);

  return (
    <div className="py-6 sm:py-8">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.85fr)]">
        <div className="order-2 space-y-5 lg:order-1">
          <QuickAccessTools query={query} />

          <section aria-labelledby="categories-heading" className="space-y-3">
            <h2
              className="text-lg font-semibold tracking-tight text-[#202124]"
              id="categories-heading"
            >
              Kategori layanan
            </h2>

            {filteredCategories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {filteredCategories.map(({ name, href }) => (
                  <Link
                    className="group rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b57d0] focus-visible:ring-offset-2"
                    href={href}
                    key={name}
                  >
                    <Badge
                      variant="tonal"
                      className="rounded-full px-4 py-2 text-sm transition group-hover:bg-[#e8f0fe] group-hover:text-[#185abc]"
                    >
                      {name}
                    </Badge>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState
                title="Kategori belum ditemukan"
                description="Coba kata kunci lain, seperti dekorasi atau fotografi."
              />
            )}
          </section>

          <NewsPromo promos={SAMPLE_NEWS_PROMOS} />

          <PopularPosts query={query} />
        </div>

        <aside className="order-1 min-w-0 lg:sticky lg:top-6 lg:order-2">
          <ImportantOrders orders={filteredOrders} query={query} />
        </aside>
      </div>
      <CreateFab label="Create"/>
    </div>
  );
}
