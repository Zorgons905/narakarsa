"use client";

import { ArrowUpRight } from "lucide-react";
import { Badge, Card } from "../1_atoms";
import { CompactPostCard } from "../2_molecules";
import type { FeedPostData } from "../2_molecules/FeedPostCard";
import { POST_TOPICS, type PostTopic } from "./PostsDiscoverySidebar";

export function PostsCommunitySidebar({
  posts,
  onTopicChange,
}: {
  posts: FeedPostData[];
  onTopicChange: (topic: PostTopic) => void;
}) {
  const topicCounts = posts.reduce((counts, post) => {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    return counts;
  }, new Map<string, number>());
  const popularTopics: { topic: PostTopic; count: number }[] = [];

  for (const [label, count] of topicCounts) {
    const topic = POST_TOPICS.find(({ value }) => value === label)?.value;
    if (topic) popularTopics.push({ topic, count });
  }

  popularTopics.sort((first, second) => second.count - first.count);

  return (
    <aside className="hidden min-w-0 xl:block" aria-label="Sorotan komunitas">
      <div className="space-y-4 xl:sticky xl:top-32">
        <Card variant="outlined" className="p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-on-surface">Topik populer</h2>
            <ArrowUpRight className="h-4 w-4 text-on-surface-muted" aria-hidden="true" />
          </div>
          <div className="mt-3 space-y-2">
            {popularTopics.slice(0, 4).map(({ topic, count }) => (
              <button
                key={topic}
                type="button"
                onClick={() => onTopicChange(topic)}
                className="flex w-full items-center justify-between gap-2 rounded-xl px-2 py-2 text-left transition hover:bg-surface-high"
              >
                <span className="truncate text-xs font-medium text-on-surface">{topic}</span>
                <Badge className="rounded-full">{count}</Badge>
              </button>
            ))}
          </div>
        </Card>

        <section aria-labelledby="featured-posts-heading">
          <h2
            id="featured-posts-heading"
            className="mb-3 text-sm font-semibold text-on-surface"
          >
            Postingan pilihan
          </h2>
          <div className="space-y-2">
            {posts.slice(0, 2).map((post) => (
              <CompactPostCard
                key={post.id}
                author={post.author}
                handle={post.handle}
                createdAt={post.createdAt}
                body={post.body}
                likes={post.likes}
                dislikes={0}
                comments={post.comments}
                imageCount={post.imageCount}
              />
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
