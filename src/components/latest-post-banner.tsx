// 홈페이지 맨 위에 보여줄 최신 포스트 배너입니다. 정적 데이터만 쓰므로 서버 컴포넌트로 충분합니다.
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PostThumbnail } from "@/components/post-thumbnail";
import type { Post } from "@/lib/posts";

type LatestPostBannerProps = {
  post: Post;
};

export function LatestPostBanner({ post }: LatestPostBannerProps) {
  return (
    <Link href={`/blog/${post.id}`} className="block">
      <div className="group relative overflow-hidden rounded-xl ring-1 ring-foreground/10 transition-shadow hover:shadow-lg">
        <PostThumbnail
          src={post.thumbnailUrl}
          alt={post.title}
          className="aspect-video w-full object-cover sm:aspect-[21/9]"
        />
        {/* 이미지 아래쪽을 어둡게 그라데이션 처리해 글씨가 항상 잘 보이게 합니다. */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 sm:p-8">
          <Badge className="w-fit bg-primary text-primary-foreground">
            최신 포스트
          </Badge>
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-3xl">
            {post.title}
          </h2>
          <p className="line-clamp-2 max-w-2xl text-sm text-white/80 sm:text-base">
            {post.description}
          </p>
          <Button
            variant="secondary"
            className="mt-1 w-fit"
            nativeButton={false}
            render={<span />}
          >
            더 읽기
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </Link>
  );
}
