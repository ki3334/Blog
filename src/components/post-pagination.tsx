// 상세 페이지 맨 아래의 이전/다음 글 이동 버튼입니다. 링크만 사용하므로 서버 컴포넌트로 충분합니다.
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Post } from "@/lib/posts";

type PostPaginationProps = {
  prev: Post | undefined;
  next: Post | undefined;
};

export function PostPagination({ prev, next }: PostPaginationProps) {
  // 이전/다음 글이 둘 다 없으면(포스트가 1개뿐인 경우) 아무것도 보여주지 않습니다.
  if (!prev && !next) {
    return null;
  }

  return (
    <nav className="flex flex-col items-stretch gap-3 border-t pt-6 sm:flex-row">
      {prev ? (
        <Button
          variant="outline"
          nativeButton={false}
          className="h-auto min-h-11 flex-1 justify-start gap-3 px-4 py-3"
          render={<Link href={`/blog/${prev.id}`} />}
        >
          <ArrowLeft className="size-4 shrink-0" />
          <span className="flex flex-col items-start gap-0.5 text-left">
            <span className="text-xs text-muted-foreground">이전 포스트</span>
            <span className="line-clamp-1 text-sm font-medium">
              {prev.title}
            </span>
          </span>
        </Button>
      ) : (
        <div className="flex-1" />
      )}

      {next ? (
        <Button
          variant="outline"
          nativeButton={false}
          className="h-auto min-h-11 flex-1 justify-end gap-3 px-4 py-3"
          render={<Link href={`/blog/${next.id}`} />}
        >
          <span className="flex flex-col items-end gap-0.5 text-right">
            <span className="text-xs text-muted-foreground">다음 포스트</span>
            <span className="line-clamp-1 text-sm font-medium">
              {next.title}
            </span>
          </span>
          <ArrowRight className="size-4 shrink-0" />
        </Button>
      ) : (
        <div className="flex-1" />
      )}
    </nav>
  );
}
