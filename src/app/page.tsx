// 블로그 홈페이지입니다. 최신글 배너, 인기 포스트/태그, 카테고리 필터 탭과 목록을 보여줍니다.
// 포스트 데이터는 src/lib/posts.ts에서 가져오며, 상세 페이지(src/app/blog/[id])와 공유합니다.
// 탭 선택 상태가 필요한 부분만 PostList(클라이언트 컴포넌트)로 분리했습니다.
import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { LatestPostBanner } from "@/components/latest-post-banner";
import { PopularPosts } from "@/components/popular-posts";
import { PopularTags } from "@/components/popular-tags";
import { PostList } from "@/components/post-list";
import { posts } from "@/lib/posts";

export default function Home() {
  // posts 배열은 최신 글이 맨 앞에 오도록 관리되고 있어(getAdjacentPosts와 동일한 규칙),
  // posts[0]이 곧 최신 포스트입니다.
  const latestPost = posts[0];

  return (
    <div className="animate-in fade-in mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-6 duration-300 sm:gap-8 sm:px-6 sm:py-10 md:max-w-3xl lg:max-w-6xl">
      {/* 헤더: 블로그 제목 + About/북마크 링크 + 다크모드 토글 */}
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          나의 블로그
        </h1>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="min-h-11 sm:min-h-9"
            nativeButton={false}
            render={<Link href="/bookmarks" />}
          >
            북마크
          </Button>
          <Button
            variant="ghost"
            className="min-h-11 sm:min-h-9"
            nativeButton={false}
            render={<Link href="/about" />}
          >
            About
          </Button>
          <ModeToggle />
        </div>
      </header>

      {/* 최신 포스트 배너 */}
      {latestPost && <LatestPostBanner post={latestPost} />}

      {/* 인기 포스트 (조회수+댓글수 기반) */}
      <PopularPosts />

      {/* 인기 태그 */}
      <PopularTags />

      {/* 카테고리 필터 탭 + 검색 + 목록 */}
      <PostList posts={posts} />
    </div>
  );
}
