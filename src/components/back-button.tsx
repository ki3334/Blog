"use client";

// 브라우저 히스토리를 한 단계 뒤로 이동하는 버튼입니다.
// useRouter().back()은 클라이언트에서만 쓸 수 있어 "use client"가 필요합니다.
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export function BackButton() {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      className="min-h-11 sm:min-h-9"
      onClick={() => router.back()}
    >
      <ArrowLeft className="size-4" />
      뒤로가기
    </Button>
  );
}
