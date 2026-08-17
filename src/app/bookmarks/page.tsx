"use client";

// 북마크한 포스트만 모아 보여주는 페이지입니다. 북마크 목록이 localStorage에만 있어서
// 클라이언트 컴포넌트로 작성했습니다.
import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BackButton } from "@/components/back-button";
import { BookmarkButton } from "@/components/bookmark-button";
import { CategoryBadge } from "@/components/category-badge";
import { PostThumbnail } from "@/components/post-thumbnail";
import { getBookmarks } from "@/lib/bookmarks";
import { posts, type Post } from "@/lib/posts";

export default function BookmarksPage() {
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Post[]>([]);

  useEffect(() => {
    const ids = getBookmarks();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage는 클라이언트에만 있어 마운트 후 동기화가 불가피함
    setBookmarkedPosts(posts.filter((post) => ids.includes(post.id)));
  }, []);

  return (
    <div className="animate-in fade-in mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-6 duration-300 sm:px-6 sm:py-10 md:max-w-3xl lg:max-w-6xl">
      <BackButton />

      <header className="flex items-center gap-2">
        <Bookmark className="size-6" />
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          북마크
        </h1>
      </header>

      {bookmarkedPosts.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          아직 북마크한 포스트가 없습니다. 카드의 하트 아이콘을 눌러 저장해보세요.
        </p>
      ) : (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {bookmarkedPosts.map((post) => (
            <Card
              key={post.id}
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
              <BookmarkButton
                postId={post.id}
                className="absolute top-2 right-2 z-10"
                onToggle={() =>
                  setBookmarkedPosts((prev) =>
                    prev.filter((p) => p.id !== post.id)
                  )
                }
              />
              <CardHeader>
                <CategoryBadge category={post.category} className="mb-1" />
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>{post.date}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {post.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>
      )}
    </div>
  );
}
