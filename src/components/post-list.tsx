"use client";

// 검색창 + 카테고리 필터 탭 + 레이아웃 토글 + 포스트 목록입니다.
// 검색어/카테고리/레이아웃 선택 상태를 다뤄야 해서 클라이언트 컴포넌트로 분리했습니다.
import { useEffect, useState } from "react";
import Link from "next/link";
import { Inbox, LayoutGrid, List, Rows3, Search, SearchX } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/bookmark-button";
import { CategoryBadge } from "@/components/category-badge";
import { PostThumbnail } from "@/components/post-thumbnail";
import { CATEGORIES, categoryStyles, type Category, type Post } from "@/lib/posts";
import { cn } from "@/lib/utils";

type PostListProps = {
  posts: Post[];
};

// "전체" 탭까지 포함한 필터 옵션. undefined는 "전체"를 의미합니다.
const FILTERS: (Category | undefined)[] = [undefined, ...CATEGORIES];

// 카드 전체를 클릭 영역으로 만드는 "stretched link" 패턴입니다.
// 카드 안에 북마크 버튼(<button>)도 함께 들어가야 하는데, <a> 안에 <button>을 넣으면
// HTML이 잘못 중첩됩니다. 그래서 Link를 Card 내부에 절대 위치(absolute inset-0)로 깔아
// 카드 전체를 덮게 하고, 버튼은 더 높은 z-index로 그 위에 올려 클릭이 자연스럽게 분리되게
// 합니다(같은 스태킹 컨텍스트에서 position:absolute 요소는 항상 일반 흐름 콘텐츠보다 위에
// 그려지므로, 카드의 이미지·제목·설명 위를 클릭해도 이 Link가 클릭을 받습니다).
const CARD_LINK_OVERLAY =
  "absolute inset-0 z-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

// 목록을 보여주는 3가지 방식. localStorage에 이 값 그대로 저장해서 다음 방문에도 유지합니다.
type Layout = "grid" | "list" | "card";
const LAYOUT_STORAGE_KEY = "blog:layout";
const LAYOUT_OPTIONS: { value: Layout; label: string; icon: typeof LayoutGrid }[] = [
  { value: "grid", label: "그리드 보기", icon: LayoutGrid },
  { value: "list", label: "목록 보기", icon: List },
  { value: "card", label: "카드 보기", icon: Rows3 },
];

export function PostList({ posts }: PostListProps) {
  const [selected, setSelected] = useState<Category | undefined>(undefined);
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState<Layout>("grid");

  // 처음 렌더링될 때만 저장된 레이아웃을 불러옵니다.
  // (서버에는 localStorage가 없어서 항상 "grid"로 먼저 그려진 뒤 클라이언트에서 저장값으로 바뀝니다.
  //  useState의 초기값 함수에서 바로 읽으면 서버/클라이언트 렌더 결과가 달라 하이드레이션 오류가
  //  나기 때문에, 마운트 이후 useEffect에서 동기화하는 이 방식이 의도적으로 필요합니다.)
  useEffect(() => {
    const saved = localStorage.getItem(LAYOUT_STORAGE_KEY);
    if (saved === "grid" || saved === "list" || saved === "card") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage는 클라이언트에만 있어 마운트 후 동기화가 불가피함
      setLayout(saved);
    }
  }, []);

  function selectLayout(next: Layout) {
    setLayout(next);
    localStorage.setItem(LAYOUT_STORAGE_KEY, next);
  }

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = !selected || post.category === selected;
    const matchesQuery =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.content.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* 검색창 */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="제목이나 내용으로 검색"
          aria-label="포스트 검색"
          className="h-11 pl-9 sm:h-9"
        />
      </div>

      {/* 카테고리 필터 탭 + 레이아웃 토글 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* 모바일에서 탭이 많아져도 줄바꿈으로 깨지지 않도록 가로 스크롤로 처리하고,
            터치 타겟이 최소 44px(min-h-11)는 되도록 키웠습니다. */}
        <div className="-mx-4 flex flex-1 gap-1 overflow-x-auto border-b px-4 sm:mx-0 sm:gap-2 sm:border-b-0 sm:px-0">
          {FILTERS.map((category) => {
            const isActive = selected === category;
            return (
              <button
                key={category ?? "전체"}
                type="button"
                onClick={() => setSelected(category)}
                className={cn(
                  "-mb-px flex min-h-11 shrink-0 cursor-pointer items-center border-b-2 border-transparent px-3 text-sm font-medium text-muted-foreground transition-colors sm:min-h-9",
                  isActive
                    ? category
                      ? categoryStyles[category].tabActive
                      : "border-foreground text-foreground"
                    : category
                      ? categoryStyles[category].tabIdle
                      : "hover:text-foreground"
                )}
              >
                {category ?? "전체"}
              </button>
            );
          })}
        </div>

        {/* 레이아웃 토글: 그리드 / 목록 / 카드 */}
        <div className="flex shrink-0 gap-1 rounded-lg border p-1">
          {LAYOUT_OPTIONS.map(({ value, label, icon: Icon }) => (
            <Button
              key={value}
              type="button"
              variant={layout === value ? "secondary" : "ghost"}
              size="icon"
              className="size-11 sm:size-8"
              onClick={() => selectLayout(value)}
            >
              <Icon className="size-4" />
              <span className="sr-only">{label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* 필터링된 포스트 목록
          key에 검색어/카테고리를 넣어, 조건이 바뀔 때마다 이 부분이 다시 마운트되면서
          animate-in(fade-in)이 매번 새로 재생되도록 했습니다. */}
      {filteredPosts.length === 0 ? (
        <div
          key={`empty-${selected ?? "all"}-${normalizedQuery}`}
          className="animate-in fade-in flex flex-col items-center gap-3 py-16 text-center text-sm text-muted-foreground duration-300"
        >
          {normalizedQuery ? (
            <SearchX className="size-8" />
          ) : (
            <Inbox className="size-8" />
          )}
          <p>
            {normalizedQuery
              ? "검색 결과가 없습니다."
              : "해당 카테고리의 글이 아직 없습니다."}
          </p>
        </div>
      ) : layout === "grid" ? (
        <GridLayout key={`grid-${selected ?? "all"}-${normalizedQuery}`} posts={filteredPosts} />
      ) : layout === "list" ? (
        <ListLayout key={`list-${selected ?? "all"}-${normalizedQuery}`} posts={filteredPosts} />
      ) : (
        <CardLayout key={`card-${selected ?? "all"}-${normalizedQuery}`} posts={filteredPosts} />
      )}
    </div>
  );
}

/** 그리드 보기: 모바일 1열 → 태블릿(md) 2열 → PC(lg) 3열 */
function GridLayout({ posts }: { posts: Post[] }) {
  return (
    <section className="animate-in fade-in grid grid-cols-1 gap-4 duration-300 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
      {posts.map((post) => (
        <Card
          key={post.id}
          className="relative h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <PostThumbnail
            src={post.thumbnailUrl}
            alt={post.title}
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
          <Link
            href={`/blog/${post.id}`}
            aria-label={post.title}
            className={CARD_LINK_OVERLAY}
          />
          <BookmarkButton postId={post.id} className="absolute top-2 right-2 z-10" />
          <CardHeader>
            <CategoryBadge category={post.category} className="mb-1" />
            <CardTitle>{post.title}</CardTitle>
            <CardDescription>{post.date}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="line-clamp-3 text-sm text-muted-foreground">
              {post.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}

/** 목록 보기: 세로로 한 줄씩, 썸네일은 왼쪽에 작게 */
function ListLayout({ posts }: { posts: Post[] }) {
  return (
    <section className="animate-in fade-in flex flex-col gap-3 duration-300">
      {posts.map((post) => (
        <Card
          key={post.id}
          className="relative flex-row items-center gap-4 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          {/* img를 div로 한 번 감싸서 Card의 "첫 자식이 img일 때" 자동 스타일(세로 카드용)이
              적용되지 않게 하고, 정사각형 썸네일에 맞춰 직접 모서리를 둥글게 처리합니다. */}
          <div className="aspect-square w-16 shrink-0 overflow-hidden rounded-lg sm:w-24">
            <PostThumbnail
              src={post.thumbnailUrl}
              alt={post.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1 pr-9">
            <CategoryBadge category={post.category} className="w-fit" />
            <CardTitle className="line-clamp-1 text-sm sm:text-base">
              {post.title}
            </CardTitle>
            <CardDescription className="line-clamp-1 text-xs sm:text-sm">
              {post.date} · {post.description}
            </CardDescription>
          </div>
          <Link
            href={`/blog/${post.id}`}
            aria-label={post.title}
            className={CARD_LINK_OVERLAY}
          />
          <BookmarkButton postId={post.id} className="absolute top-2 right-2 z-10" />
        </Card>
      ))}
    </section>
  );
}

/** 카드 보기: 1열, 이미지와 글씨를 크게 */
function CardLayout({ posts }: { posts: Post[] }) {
  return (
    <section className="animate-in fade-in flex flex-col gap-6 duration-300">
      {posts.map((post) => (
        <Card
          key={post.id}
          className="relative transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <PostThumbnail
            src={post.thumbnailUrl}
            alt={post.title}
            loading="lazy"
            className="aspect-video w-full object-cover sm:aspect-[21/9]"
          />
          <Link
            href={`/blog/${post.id}`}
            aria-label={post.title}
            className={CARD_LINK_OVERLAY}
          />
          <BookmarkButton postId={post.id} className="absolute top-2 right-2 z-10" />
          <CardHeader>
            <CategoryBadge category={post.category} className="mb-1" />
            <CardTitle className="text-xl sm:text-2xl">
              {post.title}
            </CardTitle>
            <CardDescription>{post.date}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground sm:text-base">
              {post.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
