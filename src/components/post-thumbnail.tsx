"use client";

// 포스트 썸네일 이미지입니다. <img> 하나만 렌더링해서
// Card 컴포넌트의 "첫 번째 자식이 img일 때" 스타일(모서리 둥글게, 여백 제거)이
// 그대로 적용되도록 합니다. (src/components/ui/card.tsx 참고)
//
// 이미지 로딩에 실패하면 로컬 placeholder 이미지로 자동 교체합니다.
// 로딩이 끝나기 전에는 은은한 펄스 배경(스켈레톤)을 보여줍니다.
import { useState, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

const PLACEHOLDER_SRC = "/images/placeholder.svg";

// alt를 필수로 명시해 항상 대체 텍스트를 넘기도록 강제합니다.
// (ESLint의 jsx-a11y/alt-text 규칙은 props를 펼쳐 쓰는 이 패턴을 정적으로 분석하지 못해서
//  실제로는 항상 alt를 넘기고 있어도 경고를 내는데, 타입에서부터 필수로 만들어 방지합니다)
type PostThumbnailProps = Omit<ComponentProps<"img">, "onError" | "alt"> & {
  alt: string;
};

export function PostThumbnail({ className, ...props }: PostThumbnailProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    // Next.js는 자동 이미지 최적화를 위해 <Image />를 권장하지만, 이 컴포넌트는
    // 로딩 실패 시 로컬 placeholder로 교체하는 로직과 Card의 "첫 자식이 img일 때"
    // CSS 트릭(주석 참고)에 기대고 있어 의도적으로 일반 <img>를 씁니다.
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img
      {...props}
      className={cn(
        "bg-muted transition-opacity duration-300",
        !loaded && "animate-pulse",
        className
      )}
      onLoad={() => setLoaded(true)}
      onError={(event) => {
        // placeholder 자체가 또 실패해 무한 루프에 빠지지 않도록 핸들러를 먼저 제거합니다.
        event.currentTarget.onerror = null;
        event.currentTarget.src = PLACEHOLDER_SRC;
        setLoaded(true);
      }}
    />
  );
}
