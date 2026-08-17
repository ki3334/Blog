// 홈페이지의 '인기 태그' 섹션입니다. 포스트 수 기준 정적 집계라 서버 컴포넌트로 충분합니다.
import { TrendingUp } from "lucide-react";

import { TagBadge } from "@/components/tag-badge";
import { getPopularTags } from "@/lib/posts";

export function PopularTags() {
  const popularTags = getPopularTags(5);

  if (popularTags.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight sm:text-xl">
        <TrendingUp className="size-5" />
        인기 태그
      </h2>
      <div className="flex flex-wrap gap-2">
        {popularTags.map(({ tag, count }) => (
          <TagBadge key={tag} tag={tag} count={count} />
        ))}
      </div>
    </section>
  );
}
