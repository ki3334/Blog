// 상세 페이지 하단에 보여줄 관련 포스트 3개입니다. 서버 컴포넌트라 별도 상태가 필요 없습니다.
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookmarkButton } from "@/components/bookmark-button";
import { PostThumbnail } from "@/components/post-thumbnail";
import type { Post } from "@/lib/posts";

type RelatedPostsProps = {
  posts: Post[];
};

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold sm:text-lg">관련 포스트</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card
            key={post.id}
            size="sm"
            className="relative h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <PostThumbnail
              src={post.thumbnailUrl}
              alt={post.title}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
            <Link
              href={`/blog/${post.id}`}
              aria-label={post.title}
              className="absolute inset-0 z-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
            <BookmarkButton postId={post.id} className="absolute top-2 right-2 z-10" />
            <CardHeader>
              <CardTitle className="line-clamp-2 text-sm">
                {post.title}
              </CardTitle>
              <CardDescription className="text-xs">
                {post.date}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {post.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
