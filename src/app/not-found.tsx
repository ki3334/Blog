// 존재하지 않는 경로(예: /blog/999)로 접근했을 때 보여주는 커스텀 404 페이지입니다.
// Next.js가 notFound()를 호출하거나 매칭되는 라우트가 없을 때 자동으로 이 페이지를 렌더링합니다.
import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="animate-in fade-in mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center duration-300">
      <Compass className="size-10 text-muted-foreground" />
      <p className="text-6xl font-bold tracking-tight text-primary sm:text-7xl">
        404
      </p>
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          주소가 잘못됐거나, 삭제된 포스트일 수 있어요.
        </p>
      </div>
      <Button
        className="mt-2"
        nativeButton={false}
        render={<Link href="/" />}
      >
        홈으로 돌아가기
      </Button>
    </div>
  );
}
