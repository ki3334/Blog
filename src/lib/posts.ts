// 블로그 포스트 데이터입니다. 목록 페이지와 상세 페이지가 이 파일을 함께 참조합니다.
// 실제 서비스에서는 이 배열 대신 CMS나 API, 마크다운 파일 등에서 데이터를 가져오도록 바꾸면 됩니다.

/** 포스트에 붙일 수 있는 카테고리 목록입니다. 여기에 값을 추가하면 필터 탭도 자동으로 늘어납니다. */
export const CATEGORIES = ["기술", "일상", "팁"] as const;

export type Category = (typeof CATEGORIES)[number];

/**
 * 카테고리별 색상입니다.
 * - badge: 목록/상세 페이지에 붙는 라벨 색
 * - tabActive: 필터 탭이 선택됐을 때의 배경색 + 밑줄 색
 * - tabIdle: 선택되지 않은 탭에 올렸을 때(hover) 살짝 비치는 색
 * Tailwind가 클래스를 찾아낼 수 있도록 반드시 완성된 문자열로 적어야 합니다. (문자열 조합 X)
 */
export const categoryStyles: Record<
  Category,
  { badge: string; tabActive: string; tabIdle: string }
> = {
  기술: {
    badge:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300",
    tabActive:
      "border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-500/15 dark:text-blue-300",
    tabIdle: "hover:text-blue-700 dark:hover:text-blue-300",
  },
  일상: {
    badge:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    tabActive:
      "border-emerald-600 bg-emerald-50 text-emerald-700 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-300",
    tabIdle: "hover:text-emerald-700 dark:hover:text-emerald-300",
  },
  팁: {
    badge:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
    tabActive:
      "border-amber-600 bg-amber-50 text-amber-700 dark:border-amber-400 dark:bg-amber-500/15 dark:text-amber-300",
    tabIdle: "hover:text-amber-700 dark:hover:text-amber-300",
  },
};

export type Post = {
  id: string;
  title: string;
  date: string;
  /** 포스트가 속한 카테고리 */
  category: Category;
  /** 세부 키워드 태그 (카테고리보다 더 자유롭고 여러 개 붙을 수 있음) */
  tags: string[];
  /** 목록(홈) 페이지에 보여줄 짧은 요약 */
  description: string;
  /** 상세 페이지에 보여줄 본문 */
  content: string;
  /** 카드/상세 페이지 상단에 보여줄 썸네일 이미지 주소 */
  thumbnailUrl: string;
  /**
   * "인기 포스트" 순위 계산용 기본 조회수(mock). 방문 기록이 전혀 없어도 순위가
   * 그럴듯하게 보이도록 하는 시드값이며, 실제 조회수는 여기에 누적됩니다.
   * (src/lib/view-tracking.ts 참고)
   */
  baseViews: number;
};

export const posts: Post[] = [
  {
    id: "1",
    title: "Next.js 15로 시작하는 웹 개발",
    date: "2026년 8월 15일",
    category: "기술",
    tags: ["Next.js", "App Router", "웹개발"],
    description:
      "App Router와 TypeScript를 사용해 새 프로젝트를 빠르게 시작하는 방법을 소개합니다.",
    content:
      "App Router와 TypeScript를 사용해 새 프로젝트를 빠르게 시작하는 방법을 소개합니다. " +
      "폴더 구조만 잡아두면 페이지, 레이아웃, 서버 컴포넌트를 자연스럽게 조합해 " +
      "실제 서비스에 가까운 화면을 짧은 시간 안에 만들어볼 수 있습니다.",
    thumbnailUrl: "https://picsum.photos/seed/nextjs-starter-1/800/450",
    baseViews: 482,
  },
  {
    id: "2",
    title: "Tailwind CSS v4, 무엇이 달라졌나",
    date: "2026년 8월 10일",
    category: "기술",
    tags: ["Tailwind CSS", "CSS", "웹개발"],
    description:
      "설정 파일 없이 CSS만으로 테마를 구성하는 Tailwind v4의 새로운 방식을 살펴봅니다.",
    content:
      "설정 파일 없이 CSS만으로 테마를 구성하는 Tailwind v4의 새로운 방식을 살펴봅니다. " +
      "`tailwind.config.js` 대신 `@theme` 디렉티브로 디자인 토큰을 CSS 안에서 직접 " +
      "정의할 수 있어, 설정과 스타일이 한곳에 모여 유지보수가 한결 쉬워졌습니다.",
    thumbnailUrl: "https://picsum.photos/seed/nextjs-starter-2/800/450",
    baseViews: 356,
  },
  {
    id: "3",
    title: "shadcn/ui로 컴포넌트 빠르게 붙이기",
    date: "2026년 8월 3일",
    category: "팁",
    tags: ["shadcn/ui", "React", "UI"],
    description:
      "필요한 컴포넌트만 골라 설치하고 자유롭게 커스터마이징하는 shadcn/ui 사용법을 정리했습니다.",
    content:
      "필요한 컴포넌트만 골라 설치하고 자유롭게 커스터마이징하는 shadcn/ui 사용법을 정리했습니다. " +
      "npm 패키지가 아니라 소스 코드 자체를 프로젝트에 복사해오는 방식이라, " +
      "디자인이나 동작을 내 마음대로 고쳐도 라이브러리 업데이트에 발목 잡힐 걱정이 없습니다.",
    thumbnailUrl: "https://picsum.photos/seed/nextjs-starter-3/800/450",
    baseViews: 290,
  },
  {
    id: "4",
    title: "Server Component와 Client Component, 언제 무엇을 써야 할까",
    date: "2026년 7월 28일",
    category: "기술",
    tags: ["Next.js", "React", "App Router"],
    description:
      "App Router에서 두 컴포넌트를 어떻게 나눠야 하는지 기준을 정리했습니다.",
    content:
      "App Router에서 두 컴포넌트를 어떻게 나눠야 하는지 기준을 정리했습니다. " +
      "데이터를 불러오거나 비밀 키를 다루는 부분은 서버 컴포넌트에 두고, " +
      "클릭이나 입력처럼 상호작용이 필요한 부분만 \"use client\"로 감싸면 " +
      "번들 크기도 줄이고 코드도 훨씬 명확해집니다.",
    thumbnailUrl: "https://picsum.photos/seed/nextjs-starter-4/800/450",
    baseViews: 210,
  },
  {
    id: "5",
    title: "블로그 프로젝트에 다크모드 넣는 가장 쉬운 방법",
    date: "2026년 7월 20일",
    category: "팁",
    tags: ["다크모드", "Tailwind CSS", "UI"],
    description:
      "next-themes 하나로 라이트/다크/시스템 테마를 붙이는 과정을 소개합니다.",
    content:
      "next-themes 하나로 라이트/다크/시스템 테마를 붙이는 과정을 소개합니다. " +
      "레이아웃을 ThemeProvider로 감싸고 Tailwind의 dark: 접두사만 활용하면, " +
      "복잡한 설정 없이도 자연스러운 다크모드 전환을 구현할 수 있습니다.",
    thumbnailUrl: "https://picsum.photos/seed/nextjs-starter-5/800/450",
    baseViews: 175,
  },
  {
    id: "6",
    title: "사이드 프로젝트를 3개월째 이어오며 배운 것",
    date: "2026년 7월 12일",
    category: "일상",
    tags: ["사이드프로젝트", "회고"],
    description:
      "퇴근 후 한 시간씩, 무리하지 않고 프로젝트를 이어가며 느낀 점을 적어봤습니다.",
    content:
      "퇴근 후 한 시간씩, 무리하지 않고 프로젝트를 이어가며 느낀 점을 적어봤습니다. " +
      "완성도보다 '오늘 커밋 하나'라는 기준을 세우고 나서부터 오히려 진도가 빨라졌고, " +
      "쉬는 날에는 코드를 아예 열지 않는 규칙이 오래 버티는 데 큰 도움이 됐습니다.",
    thumbnailUrl: "https://picsum.photos/seed/nextjs-starter-6/800/450",
    baseViews: 98,
  },
];

/** id로 포스트를 찾습니다. 없으면 undefined를 반환합니다. */
export function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}

/** 특정 카테고리의 포스트만 반환합니다. category를 넘기지 않으면 전체를 반환합니다. */
export function getPostsByCategory(category?: Category): Post[] {
  if (!category) {
    return posts;
  }
  return posts.filter((post) => post.category === category);
}

/** 현재 글을 제외한 포스트 중 앞에서부터 count개를 관련 포스트로 반환합니다. */
export function getRelatedPosts(id: string, count = 3): Post[] {
  return posts.filter((post) => post.id !== id).slice(0, count);
}

/** 배열 순서상 이전/다음 포스트를 반환합니다. 양 끝이면 해당 값은 undefined입니다. */
export function getAdjacentPosts(id: string): {
  prev: Post | undefined;
  next: Post | undefined;
} {
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) {
    return { prev: undefined, next: undefined };
  }
  return {
    prev: index > 0 ? posts[index - 1] : undefined,
    next: index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

/** 특정 태그가 달린 포스트만 반환합니다. */
export function getPostsByTag(tag: string): Post[] {
  return posts.filter((post) => post.tags.includes(tag));
}

/** 사용된 모든 태그를 중복 없이 반환합니다. */
export function getAllTags(): string[] {
  return Array.from(new Set(posts.flatMap((post) => post.tags)));
}

/** 포스트 수가 많은 순으로 상위 태그를 반환합니다. */
export function getPopularTags(count = 5): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, postCount]) => ({ tag, count: postCount }))
    .sort((a, b) => b.count - a.count)
    .slice(0, count);
}
