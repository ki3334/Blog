"use client";

// 홈페이지의 '인기 포스트' 섹션입니다. 조회수(localStorage)+댓글수(localStorage)를
// 합산해 순위를 매기므로, 마운트된 뒤 클라이언트에서 계산합니다.
// (서버 렌더링 시점엔 baseViews만으로 임시 순위를 보여주다가, 마운트 후 실제 값으로 갱신됩니다)
import { useEffect, useState } from "react";
import Link from "next/link";
import { Flame } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CategoryBadge } from "@/components/category-badge";
import { PostThumbnail } from "@/components/post-thumbnail";
import { getCommentCount } from "@/lib/comments";
import { posts, type Post } from "@/lib/posts";
import { getViewCount } from "@/lib/view-tracking";

/** baseViews만으로 계산한 초기 순위 (서버/클라이언트 첫 렌더에서 동일해야 하이드레이션 오류가 없음) */
function rankByBaseViews(): Post[] {
  return [...posts].sort((a, b) => b.baseViews - a.baseViews).slice(0, 3);
}

export function PopularPosts() {
  const [topPosts, setTopPosts] = useState<Post[]>(rankByBaseViews);

  useEffect(() => {
    // 댓글 수에 더 큰 가중치를 둬서(댓글 1개 = 조회수 5) 인기 지표를 계산합니다.
    const ranked = [...posts]
      .map((post) => ({
        post,
        score:
          post.baseViews +
          getViewCount(post.id) +
          getCommentCount(post.id) * 5,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ post }) => post);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 조회수/댓글수는 localStorage에만 있어 마운트 후 재계산이 불가피함
    setTopPosts(ranked);
  }, []);

  return (
    <section className="flex flex-col gap-3">
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight sm:text-xl">
        <Flame className="size-5" />
        인기 포스트
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {topPosts.map((post, index) => (
          <Link key={post.id} href={`/blog/${post.id}`}>
            <Card className="relative h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
              <span className="absolute top-2 left-2 z-10 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {index + 1}
              </span>
              <PostThumbnail
                src={post.thumbnailUrl}
                alt={post.title}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <CardHeader>
                <CategoryBadge category={post.category} className="mb-1" />
                <CardTitle className="line-clamp-2 text-sm sm:text-base">
                  {post.title}
                </CardTitle>
                <CardDescription>{post.date}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-2 text-xs text-muted-foreground sm:text-sm">
                  {post.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
