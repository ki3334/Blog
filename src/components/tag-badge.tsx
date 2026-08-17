// 태그 칩입니다. 클릭하면 같은 태그의 포스트를 모아보는 /tags/[tag] 페이지로 이동합니다.
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { getTagColor } from "@/lib/tag-colors";
import { cn } from "@/lib/utils";

type TagBadgeProps = {
  tag: string;
  /** 인기 태그 섹션 등에서 포스트 개수를 함께 보여주고 싶을 때 전달합니다. */
  count?: number;
  className?: string;
};

export function TagBadge({ tag, count, className }: TagBadgeProps) {
  return (
    <Link href={`/tags/${encodeURIComponent(tag)}`}>
      <Badge
        variant="outline"
        className={cn(
          "cursor-pointer gap-1 transition-transform hover:scale-105",
          getTagColor(tag),
          className
        )}
      >
        #{tag}
        {count !== undefined && (
          <span className="opacity-70">{count}</span>
        )}
      </Badge>
    </Link>
  );
}
