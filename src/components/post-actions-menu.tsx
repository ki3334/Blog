"use client";

// 상세 페이지 우측 상단의 "더보기" 옵션 메뉴입니다.
// 공유하기(Web Share API, 지원 안 하면 링크 복사로 대체)와 링크 복사 기능을 제공합니다.
import { useState } from "react";
import { ExternalLink, Link2, MoreHorizontal, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type PostActionsMenuProps = {
  title: string;
};

export function PostActionsMenu({ title }: PostActionsMenuProps) {
  // 링크 복사 완료 메시지를 잠깐 보여주기 위한 상태입니다.
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    // Web Share API를 지원하는 브라우저(주로 모바일)면 공유 시트를 띄우고,
    // 아니면 링크 복사로 대체합니다.
    if (navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
      } catch {
        // 사용자가 공유를 취소한 경우 등은 무시합니다.
      }
    } else {
      await copyLink();
    }
  }

  // lucide-react에 트위터/페이스북 브랜드 아이콘이 없어(Github 아이콘과 동일한 제약),
  // 새 창으로 열린다는 의미의 범용 ExternalLink 아이콘 + 텍스트 라벨로 구분합니다.
  function shareToTwitter() {
    const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(title)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function shareToFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="relative flex items-center">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" className="size-11 sm:size-9">
              <MoreHorizontal className="size-4" />
              <span className="sr-only">더보기</span>
            </Button>
          }
        />
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={handleShare}>
            <Share2 className="size-4" />
            공유하기
          </DropdownMenuItem>
          <DropdownMenuItem onClick={shareToTwitter}>
            <ExternalLink className="size-4" />
            X(트위터) 공유
          </DropdownMenuItem>
          <DropdownMenuItem onClick={shareToFacebook}>
            <ExternalLink className="size-4" />
            페이스북 공유
          </DropdownMenuItem>
          <DropdownMenuItem onClick={copyLink}>
            <Link2 className="size-4" />
            링크 복사
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {copied && (
        <span className="absolute top-full right-0 mt-1 text-xs whitespace-nowrap text-muted-foreground">
          링크가 복사되었습니다
        </span>
      )}
    </div>
  );
}
