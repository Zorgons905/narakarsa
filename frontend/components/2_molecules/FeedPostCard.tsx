"use client";

import { useState, type FormEvent } from "react";
import {
  Bookmark,
  Camera,
  Flower2,
  Heart,
  MessageCircle,
  Music2,
  Share2,
  ThumbsUp,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Avatar, Badge, Button, Card, Input } from "../1_atoms";
import { cn } from "@/lib/utils";

export type PostArtwork = "wedding" | "decor" | "catering" | "music" | "photography";

export interface FeedPostData {
  id: string;
  author: string;
  handle: string;
  createdAt: string;
  category: string;
  body: string;
  artwork: PostArtwork;
  likes: number;
  comments: number;
  imageCount: number;
  isFollowing: boolean;
  isNearby: boolean;
  isPromotion: boolean;
}

const ARTWORKS: Record<PostArtwork, { icon: LucideIcon; gradient: string }> = {
  wedding: { icon: Heart, gradient: "from-rose-100 via-orange-50 to-amber-100" },
  decor: { icon: Flower2, gradient: "from-emerald-100 via-teal-50 to-rose-100" },
  catering: { icon: Utensils, gradient: "from-amber-100 via-orange-50 to-lime-100" },
  music: { icon: Music2, gradient: "from-violet-100 via-indigo-50 to-sky-100" },
  photography: { icon: Camera, gradient: "from-sky-100 via-cyan-50 to-lime-100" },
};

function formatCount(count: number) {
  return new Intl.NumberFormat("id-ID", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count);
}

export function FeedPostCard({
  post,
  compact = false,
}: {
  post: FeedPostData;
  compact?: boolean;
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);
  const [comment, setComment] = useState("");
  const [commentCount, setCommentCount] = useState(post.comments);
  const [shareMessage, setShareMessage] = useState("");
  const ArtworkIcon = ARTWORKS[post.artwork].icon;

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!comment.trim()) return;

    setCommentCount((count) => count + 1);
    setComment("");
    setIsCommenting(false);
  }

  async function sharePost() {
    if (!navigator.clipboard?.writeText) {
      setShareMessage("Browser ini tidak mendukung salin tautan.");
      return;
    }

    try {
      await navigator.clipboard.writeText(`${window.location.origin}/posts#post-${post.id}`);
      setShareMessage("Tautan postingan disalin.");
    } catch {
      setShareMessage("Tautan tidak dapat disalin. Silakan coba lagi.");
    }
  }

  return (
    <Card
      variant="outlined"
      className={cn("space-y-4 overflow-hidden", compact ? "p-4" : "p-5 sm:p-6")}
    >
      <article id={`post-${post.id}`} aria-labelledby={`post-title-${post.id}`}>
        <div className="flex items-center gap-3">
          <Avatar name={post.author} size={compact ? "sm" : "md"} />
          <div className="min-w-0 flex-1">
            <h2 id={`post-title-${post.id}`} className="truncate text-sm font-semibold text-on-surface">
              {post.author}
            </h2>
            <p className="truncate text-xs text-on-surface-muted">
              {post.handle} · {post.createdAt}
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Badge className="rounded-full">{post.category}</Badge>
            {post.isPromotion && <Badge variant="warning" className="rounded-full">Promo</Badge>}
          </div>
          <Button
            type="button"
            variant={isSaved ? "tonal" : "text"}
            size="icon"
            aria-label={isSaved ? "Hapus postingan tersimpan" : "Simpan postingan"}
            aria-pressed={isSaved}
            onClick={() => setIsSaved((saved) => !saved)}
            className="h-9 w-9 shrink-0 text-on-surface-muted"
          >
            <Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />
          </Button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 sm:hidden">
          <Badge className="rounded-full">{post.category}</Badge>
          {post.isPromotion && <Badge variant="warning" className="rounded-full">Promo</Badge>}
        </div>

        <p className={cn("mt-4 whitespace-pre-line text-sm leading-6 text-on-surface", compact && "line-clamp-3")}>
          {post.body}
        </p>

        {!compact && (
          <div
            role="img"
            aria-label={`Ilustrasi ${post.category}`}
            className={cn(
              "relative mt-4 grid h-48 grid-cols-[1.35fr_1fr] gap-1 overflow-hidden rounded-2xl bg-gradient-to-br sm:h-56",
              ARTWORKS[post.artwork].gradient,
            )}
          >
            <div className="grid grid-cols-2 gap-1 p-2 opacity-50">
              <span className="rounded-2xl bg-white/80" />
              <span className="rounded-full bg-white/60" />
              <span className="col-span-2 rounded-2xl bg-white/50" />
            </div>
            <div className="grid grid-rows-2 gap-1 p-2 opacity-60">
              <span className="rounded-2xl bg-white/70" />
              <span className="rounded-2xl bg-white/50" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#3c4043]">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/70 shadow-sm">
                <ArtworkIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium">
                Inspirasi acara
              </span>
            </div>
            {post.imageCount > 0 && (
              <span className="absolute bottom-3 right-3 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-on-surface">
                {post.imageCount} foto
              </span>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-outline pt-3">
          <div className="flex items-center gap-1">
            <Button
              type="button"
              size="sm"
              variant={isLiked ? "tonal" : "text"}
              aria-label={isLiked ? "Batalkan suka" : "Sukai postingan"}
              aria-pressed={isLiked}
              onClick={() => setIsLiked((liked) => !liked)}
              className="px-3 text-on-surface-muted"
            >
              <ThumbsUp className={cn("h-4 w-4", isLiked && "fill-current")} />
              {formatCount(post.likes + (isLiked ? 1 : 0))}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="text"
              aria-label={isCommenting ? "Tutup komentar" : `Tulis komentar, ${formatCount(commentCount)} komentar`}
              aria-expanded={isCommenting}
              onClick={() => setIsCommenting((commenting) => !commenting)}
              className="px-3 text-on-surface-muted"
            >
              <MessageCircle className="h-4 w-4" />
              {formatCount(commentCount)}
            </Button>
          </div>
          <Button
            type="button"
            size="sm"
            variant="text"
            onClick={sharePost}
            className="px-3 text-on-surface-muted"
          >
            <Share2 className="h-4 w-4" />
            Bagikan
          </Button>
        </div>

        {shareMessage && (
          <p className="mt-2 text-xs text-on-surface-muted" role="status">
            {shareMessage}
          </p>
        )}

        {isCommenting && (
          <form onSubmit={submitComment} className="mt-3 flex items-center gap-2">
            <Input
              aria-label="Tulis komentar"
              variant="outlined"
              placeholder="Tulis komentar..."
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              className="h-10"
            />
            <Button type="submit" size="sm" disabled={!comment.trim()} className="shrink-0">
              Kirim
            </Button>
          </form>
        )}
      </article>
    </Card>
  );
}
