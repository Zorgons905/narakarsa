import Link from "next/link";
import { MessageCircle, MoreHorizontal, ThumbsDown, ThumbsUp } from "lucide-react";
import { Avatar } from "../1_atoms";

export interface CompactPostCardProps {
  author: string;
  handle: string;
  createdAt: string;
  body: string;
  likes: number;
  dislikes: number;
  comments: number;
  imageCount: number;
}

function formatCount(count: number) {
  return new Intl.NumberFormat("id-ID", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count);
}

export function CompactPostCard({
  author,
  handle,
  createdAt,
  body,
  likes,
  dislikes,
  comments,
  imageCount,
}: CompactPostCardProps) {
  return (
    <article className="flex items-start gap-3 rounded-2xl border border-[#e1e3e1] bg-white p-3 sm:gap-4 sm:p-4">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Avatar name={author} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-[#202124]">{handle}</p>
            <p className="text-[11px] text-[#5f6368]">{createdAt}</p>
          </div>
          <MoreHorizontal className="h-5 w-5 shrink-0 text-[#5f6368]" aria-hidden="true" />
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#3c4043]">{body}</p>
        <Link
          className="mt-0.5 inline-block text-[11px] font-medium text-[#5f6368] hover:text-[#185abc]"
          href="/posts"
        >
          Lihat selengkapnya
        </Link>

        <div className="mt-2 flex items-center gap-4 text-[11px] text-[#5f6368]">
          <span className="inline-flex items-center gap-1">
            <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
            {formatCount(likes)}
          </span>
          <span className="inline-flex items-center gap-1">
            <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
            {formatCount(dislikes)}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {formatCount(comments)}
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative mt-1 h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f1f3f4] sm:h-20 sm:w-20"
      >
        <span className="absolute right-2 top-2 h-10 w-9 rounded-lg bg-[#dadce0]" />
        <span className="absolute bottom-2 left-2 h-10 w-9 rounded-lg bg-[#c4c7c5]" />
        <span className="absolute bottom-1 right-1 rounded-full bg-[#3c4043] px-1.5 py-0.5 text-[9px] font-medium text-white">
          {imageCount}+
        </span>
      </div>
    </article>
  );
}
