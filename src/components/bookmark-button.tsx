"use client";

// 포스트 카드에 얹는 북마크(하트) 버튼입니다.
// 카드 전체가 <Link>로 감싸져 있는 경우가 많은데, <a> 안에 <button>을 그대로 넣으면
// HTML이 잘못 중첩됩니다. 이 버튼은 카드 마크업에서 Link와 "형제 요소"로 절대 위치
// 배치되는 것을 전제로 만들어졌습니다 (src/components/post-list.tsx 등 사용처 참고).
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toggleBookmark, isBookmarked } from "@/lib/bookmarks";
import { cn } from "@/lib/utils";

type BookmarkButtonProps = {
  postId: string;
  className?: string;
  /**
   * "secondary"(기본값): 카드 썸네일 위에 얹는 반투명 원형 버튼.
   * "ghost": 상세 페이지의 "더보기" 버튼처럼 일반 배경 위에서 쓰는 톤.
   */
  variant?: "secondary" | "ghost";
  /** 토글된 뒤(북마크됨/해제됨) 호출됩니다. 북마크 목록 페이지에서 즉시 목록을 갱신할 때 씁니다. */
  onToggle?: (bookmarked: boolean) => void;
};

export function BookmarkButton({
  postId,
  className,
  variant = "secondary",
  onToggle,
}: BookmarkButtonProps) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage는 클라이언트에만 있어 마운트 후 동기화가 불가피함
    setBookmarked(isBookmarked(postId));
  }, [postId]);

  return (
    <Button
      type="button"
      variant={variant}
      size="icon"
      aria-pressed={bookmarked}
      className={cn(
        variant === "secondary"
          ? "size-9 rounded-full shadow-sm backdrop-blur-sm"
          : "size-11 sm:size-9",
        className
      )}
      onClick={(event) => {
        // 부모 Link로 클릭이 전파돼 페이지 이동이 함께 일어나지 않도록 막습니다.
        event.preventDefault();
        event.stopPropagation();
        const next = toggleBookmark(postId);
        setBookmarked(next);
        onToggle?.(next);
      }}
    >
      <Heart
        className={cn(
          "size-4 transition-colors",
          bookmarked && "fill-destructive text-destructive"
        )}
      />
      <span className="sr-only">
        {bookmarked ? "북마크 해제" : "북마크 추가"}
      </span>
    </Button>
  );
}
