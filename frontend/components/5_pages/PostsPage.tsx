"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Select, Switch, Textarea } from "@/components/1_atoms";
import { FeedPostCard, type FeedPostData, type PostArtwork } from "@/components/2_molecules/FeedPostCard";
import { EmptyState, Modal } from "@/components/2_molecules";
import {
  CreateFab,
  MobileConnectionsMenu,
  PostsCommunitySidebar,
  PostsDiscoverySidebar,
  POST_TOPICS,
  type PostTopic,
} from "@/components/3_organisms";
import { useGlobalSearch } from "@/components/4_templates/GlobalSearchContext";

type FeedTab = "Untuk Anda" | "Mengikuti";

const POST_CATEGORIES = [
  "Pernikahan",
  "Ulang tahun",
  "Dekorasi",
  "Katering",
  "Fotografi",
  "Musik & hiburan",
] as const;

const CATEGORY_PARAM_TO_TOPIC: Record<string, PostTopic> = {
  pernikahan: "Pernikahan",
  "ulang-tahun": "Ulang tahun",
  dekorasi: "Dekorasi",
  katering: "Katering",
  fotografi: "Fotografi",
  musik: "Musik & hiburan",
};

const INITIAL_POSTS: FeedPostData[] = [
  {
    id: "rani-decor-1",
    author: "Rania Putri",
    handle: "@raniadekor",
    createdAt: "3 jam lalu",
    category: "Dekorasi",
    body: "Senang banget melihat hasil dekorasi acara kemarin. Warnanya sesuai permintaan dan suasananya terasa hangat. Detail kecil memang bisa membuat momen terasa lebih istimewa.",
    artwork: "decor",
    likes: 1240,
    comments: 18,
    imageCount: 3,
    isFollowing: true,
    isNearby: true,
    isPromotion: false,
  },
  {
    id: "alya-wedding-1",
    author: "Alya Wedding",
    handle: "@alyawedding",
    createdAt: "5 jam lalu",
    category: "Pernikahan",
    body: "Terima kasih sudah mempercayakan hari spesial ini kepada kami. Semoga setiap momennya selalu menjadi kenangan baik untuk keluarga.",
    artwork: "wedding",
    likes: 856,
    comments: 26,
    imageCount: 4,
    isFollowing: true,
    isNearby: true,
    isPromotion: false,
  },
  {
    id: "dapur-rasa-1",
    author: "Dapur Rasa Catering",
    handle: "@dapurrasa",
    createdAt: "Kemarin",
    category: "Katering",
    body: "Menu prasmanan keluarga yang paling sering dipesan kembali hadir. Cocok untuk acara hangat bersama orang-orang terdekat.",
    artwork: "catering",
    likes: 612,
    comments: 94,
    imageCount: 2,
    isFollowing: false,
    isNearby: false,
    isPromotion: true,
  },
  {
    id: "mawar-decor-1",
    author: "Mawar Decor",
    handle: "@mawardecor",
    createdAt: "2 hari lalu",
    category: "Dekorasi",
    body: "Sedikit sentuhan bunga dan warna hangat bisa membuat ruang sederhana terasa lebih akrab. Ini salah satu palet favorit kami.",
    artwork: "decor",
    likes: 642,
    comments: 12,
    imageCount: 2,
    isFollowing: false,
    isNearby: true,
    isPromotion: false,
  },
  {
    id: "nada-di-hati-1",
    author: "Nada di Hati",
    handle: "@nadadihati",
    createdAt: "3 hari lalu",
    category: "Musik & hiburan",
    body: "Musik akustik yang lembut untuk menemani momen penting. Bisa disesuaikan dengan suasana dan alur acara.",
    artwork: "music",
    likes: 381,
    comments: 9,
    imageCount: 1,
    isFollowing: true,
    isNearby: false,
    isPromotion: false,
  },
];

function artworkForCategory(category: string): PostArtwork {
  if (category === "Pernikahan" || category === "Ulang tahun") return "wedding";
  if (category === "Katering") return "catering";
  if (category === "Musik & hiburan") return "music";
  if (category === "Fotografi") return "photography";
  return "decor";
}

export function PostsPage() {
  const { query, setQuery } = useGlobalSearch();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "";
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [activeTab, setActiveTab] = useState<FeedTab>("Untuk Anda");
  const [activeTopic, setActiveTopic] = useState<PostTopic>(
    CATEGORY_PARAM_TO_TOPIC[categoryParam] ?? "Semua",
  );
  const [isCompactView, setIsCompactView] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [draftBody, setDraftBody] = useState("");
  const [draftCategory, setDraftCategory] = useState<string>(POST_CATEGORIES[0]);

  const visiblePosts = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("id");

    return posts.filter((post) => {
      const matchesTab = activeTab !== "Mengikuti" || post.isFollowing;
      const matchesQuery =
        !term ||
        `${post.author} ${post.handle} ${post.category} ${post.body}`
          .toLocaleLowerCase("id")
          .includes(term);
      const matchesTopic =
        activeTopic === "Semua" ||
        (activeTopic === "Terdekat" && post.isNearby) ||
        (activeTopic === "Promo" && post.isPromotion) ||
        post.category === activeTopic;

      return matchesTab && matchesQuery && matchesTopic;
    });
  }, [activeTab, activeTopic, posts, query]);

  function createPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draftBody.trim();
    if (!body) return;

    const post: FeedPostData = {
      id: `post-${Date.now()}`,
      author: "Sahabat Narakarsa",
      handle: "@sahabat",
      createdAt: "Baru saja",
      category: draftCategory,
      body,
      artwork: artworkForCategory(draftCategory),
      likes: 0,
      comments: 0,
      imageCount: 0,
      isFollowing: false,
      isNearby: false,
      isPromotion: false,
    };

    setPosts((current) => [post, ...current]);
    setActiveTab("Untuk Anda");
    setActiveTopic("Semua");
    setQuery("");
    setDraftBody("");
    setIsComposerOpen(false);
  }

  return (
    <>
      <div className="py-6 sm:py-8">
        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(190px,220px)_minmax(0,1fr)] xl:grid-cols-[minmax(190px,220px)_minmax(0,1fr)_minmax(220px,270px)]">
          <PostsDiscoverySidebar activeTopic={activeTopic} onTopicChange={setActiveTopic} />

          <section aria-label="Feed postingan" className="min-w-0">
            <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center justify-between gap-3 lg:contents">
                <div
                  className="flex w-full border-b border-outline lg:w-auto lg:flex-1"
                  role="tablist"
                  aria-label="Pilih feed"
                >
                  {(["Untuk Anda", "Mengikuti"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      onClick={() => setActiveTab(tab)}
                      className={`relative -mb-px border-b-2 px-4 py-2 text-sm font-medium transition ${
                        activeTab === tab
                          ? "border-primary text-primary"
                          : "border-transparent text-on-surface-muted hover:text-on-surface"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="hidden lg:block">
                  <Switch
                    checked={isCompactView}
                    onChange={setIsCompactView}
                    label="Pilih tampilan postingan"
                  />
                </div>
              </div>
              <div className="flex min-w-0 items-center gap-2 lg:hidden">
                <MobileConnectionsMenu />
                <div className="ml-auto flex shrink-0 items-center gap-2">
                  <Switch
                    checked={isCompactView}
                    onChange={setIsCompactView}
                    label="Pilih tampilan postingan"
                  />
                  <div className="w-24">
                    <Select
                      aria-label="Jelajahi postingan"
                      value={activeTopic}
                      options={POST_TOPICS.map(({ label, value }) => ({ label, value }))}
                      onChange={(event) => {
                        const topic = POST_TOPICS.find(
                          ({ value }) => value === event.currentTarget.value,
                        );
                        if (topic) setActiveTopic(topic.value);
                      }}
                      className="h-9 rounded-full bg-surface-high px-3 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3" aria-live="polite">
              {visiblePosts.length > 0 ? (
                visiblePosts.map((post) => (
                  <FeedPostCard key={post.id} post={post} compact={isCompactView} />
                ))
              ) : (
                <EmptyState
                  title="Postingan tidak ditemukan"
                  description="Coba ubah kata kunci atau filter yang dipilih."
                  actionLabel="Hapus filter"
                  onAction={() => {
                    setActiveTab("Untuk Anda");
                    setActiveTopic("Semua");
                    setQuery("");
                  }}
                />
              )}
            </div>
          </section>

          <PostsCommunitySidebar posts={posts} onTopicChange={setActiveTopic} />
        </div>
      </div>

      <CreateFab label="Post"/>

      <Modal
        open={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        title="Buat postingan"
      >
        <form className="space-y-4" onSubmit={createPost}>
          <Textarea
            aria-label="Tulis postingan"
            label="Apa yang ingin kamu bagikan?"
            placeholder="Bagikan cerita, ide, atau inspirasi acara..."
            value={draftBody}
            maxLength={500}
            onChange={(event) => setDraftBody(event.target.value)}
          />
          <label className="block space-y-1.5">
            <span className="block px-1 text-xs font-medium text-on-surface-muted">
              Kategori
            </span>
            <select
              aria-label="Kategori postingan"
              value={draftCategory}
              onChange={(event) => setDraftCategory(event.target.value)}
              className="h-11 w-full rounded-xl border border-outline-strong/50 bg-white px-4 text-sm text-on-surface focus:border-2 focus:border-primary focus:outline-none"
            >
              {POST_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-on-surface-muted">{draftBody.length}/500</span>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="text"
                onClick={() => setIsComposerOpen(false)}
              >
                Batal
              </Button>
              <Button type="submit" disabled={!draftBody.trim()}>
                Bagikan
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </>
  );
}
