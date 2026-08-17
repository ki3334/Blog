"use client";

// 상세 페이지 상단 히어로 이미지입니다. 클릭하면 원본 크기로 볼 수 있는 모달이 열립니다.
import { Maximize2, X } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PostThumbnail } from "@/components/post-thumbnail";

type PostHeroImageProps = {
  src: string;
  alt: string;
};

export function PostHeroImage({ src, alt }: PostHeroImageProps) {
  return (
    <Dialog>
      <DialogTrigger
        className="group relative block cursor-zoom-in outline-none"
        render={
          <button type="button" aria-label={`${alt} 이미지 확대해서 보기`}>
            <PostThumbnail
              src={src}
              alt={alt}
              className="aspect-video w-full object-cover sm:aspect-[21/9]"
            />
            {/* hover 시 클릭 가능함을 알려주는 확대 아이콘 오버레이 */}
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/30 group-hover:opacity-100">
              <Maximize2 className="size-8 text-white" />
            </span>
          </button>
        }
      />
      <DialogContent className="p-0 sm:max-w-3xl" showCloseButton={false}>
        {/* 스크린 리더용 제목. 화면에는 보이지 않지만 접근성을 위해 필요합니다. */}
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <PostThumbnail src={src} alt={alt} className="w-full rounded-xl" />
        {/* 사진이 어두워도 항상 잘 보이도록 반투명 어두운 배경의 커스텀 닫기 버튼을 사용합니다. */}
        <DialogClose
          className="absolute top-3 right-3"
          render={
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80 sm:size-8"
            >
              <X className="size-4" />
              <span className="sr-only">닫기</span>
            </button>
          }
        />
      </DialogContent>
    </Dialog>
  );
}
