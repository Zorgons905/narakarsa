import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CompactPostCard, EmptyState } from "../2_molecules";

const POPULAR_POSTS = [
  {
    category: "Tips acara",
    author: "Rania Putri",
    handle: "@raniadekor",
    createdAt: "3 hari lalu",
    body: "Senang banget melihat hasil dekorasi acara kemarin. Warnanya sesuai permintaan dan suasananya terasa hangat.",
    likes: 1240,
    dislikes: 7,
    comments: 18,
    imageCount: 3,
  },
  {
    category: "Pernikahan",
    author: "Alya Wedding",
    handle: "@alyawedding",
    createdAt: "5 hari lalu",
    body: "Terima kasih sudah mempercayakan hari spesial ini kepada kami. Semoga setiap momennya selalu jadi kenangan baik.",
    likes: 856,
    dislikes: 4,
    comments: 26,
    imageCount: 4,
  },
  {
    category: "Dekorasi",
    author: "Mawar Decor",
    handle: "@mawardecor",
    createdAt: "1 minggu lalu",
    body: "Sedikit sentuhan bunga dan warna hangat bisa membuat ruang sederhana terasa lebih akrab.",
    likes: 642,
    dislikes: 3,
    comments: 12,
    imageCount: 2,
  },
];

export function PopularPosts({ query = "" }: { query?: string }) {
  const searchTerm = query.trim().toLocaleLowerCase("id");
  const posts = POPULAR_POSTS.filter(({ category, body, author, handle }) =>
    `${category} ${body} ${author} ${handle}`.toLocaleLowerCase("id").includes(searchTerm),
  );

  return (
    <section aria-labelledby="popular-posts-heading">
      <div className="mb-3 flex items-end justify-between gap-4">
        <div>
          <h2
            className="text-lg font-semibold tracking-tight text-[#202124]"
            id="popular-posts-heading"
          >
            Postingan populer
          </h2>
        </div>
        <Link
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#0b57d0] hover:underline"
          href="/posts"
        >
          Lihat semua <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {posts.length > 0 ? (
        <div className="space-y-2">
          {posts.map((post) => (
            <CompactPostCard key={post.handle} {...post} />
          ))}
        </div>
      ) : (
        <EmptyState title="Postingan tidak ditemukan" />
      )}
    </section>
  );
}
