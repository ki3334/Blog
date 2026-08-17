# Next.js 블로그 스타터킷

Next.js 15로 만든, 바로 운영을 시작할 수 있는 블로그 템플릿입니다. 카테고리·태그·검색·댓글·
북마크·다크모드·반응형까지 블로그에 필요한 기본기가 다 들어있습니다.

## 기술 스택

- [Next.js 15](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`tailwind.config` 파일 없는 CSS 기반 설정)
- [shadcn/ui](https://ui.shadcn.com/) + [lucide-react](https://lucide.dev/) (아이콘)
- [next-themes](https://github.com/pacocoursey/next-themes) (다크모드)
- [Pretendard](https://github.com/orioncactus/pretendard) (한글 폰트)

## 시작하기

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열면 블로그 홈 화면을 볼 수 있습니다.

## 주요 기능

- **홈**: 최신글 배너, 조회수·댓글수 기반 인기 포스트, 인기 태그, 검색, 카테고리 필터,
  그리드/목록/카드 3가지 보기 방식(선택한 방식은 저장됨)
- **상세 페이지**: 이미지 확대 모달, 카테고리·태그 라벨, 북마크, 공유(트위터/페이스북/링크 복사),
  관련 포스트, 이전·다음 글 이동, 댓글
- **/tags/[태그명]**: 같은 태그의 글 모아보기
- **/bookmarks**: 북마크한 글 모아보기
- **/about**: 블로그·운영자 소개 페이지
- 다크모드, 반응형 디자인(모바일 1열 / 태블릿 2열 / PC 3열) 전체 적용

> **댓글·북마크·조회수는 서버 없이 브라우저의 `localStorage`에만 저장됩니다.**
> 즉, 내가 남긴 댓글이나 북마크는 내 브라우저에서만 보이고 다른 사람에게는 보이지 않습니다.
> 여러 사람이 함께 보는 진짜 댓글/조회수가 필요하면 나중에 서버·데이터베이스를 연결해야 합니다
> (지금은 스타터킷 단계라 이 정도로 충분합니다).

## ✍️ 글(콘텐츠) 추가·수정하는 방법

지금은 모든 글이 **`src/lib/posts.ts`** 파일 안에 있는 `posts` 배열에 있습니다.
새 글을 쓰거나 기존 글을 고치려면 이 파일을 열어서 편집하면 됩니다. (직접 하기 어려우면
"이런 내용으로 새 글 추가해줘"라고 요청하시면 대신 작성해 드립니다.)

각 글은 아래 형태의 객체 하나입니다.

```ts
{
  id: "7",                          // 다른 글과 겹치지 않는 고유 번호(문자열)
  title: "글 제목",
  date: "2026년 8월 20일",
  category: "기술",                  // "기술" | "일상" | "팁" 중 하나
  tags: ["Next.js", "배포"],         // 원하는 만큼 자유롭게
  description: "목록에 보일 짧은 요약 한두 줄",
  content: "상세 페이지에 보일 본문 전체 내용",
  thumbnailUrl: "https://picsum.photos/seed/my-post/800/450", // 카드/상세 상단 이미지
  baseViews: 50,                    // 인기 포스트 정렬용 기본 조회수(적당히 아무 숫자)
}
```

`posts` 배열의 **맨 앞에 추가할수록 "최신 글"**로 취급됩니다(홈 배너, 이전/다음 글 이동 등이
이 순서를 기준으로 동작합니다).

> **참고**: 지금 구조는 `content`가 순수 텍스트라서 본문 중간에 사진을 넣을 수는 없습니다
> (상단 대표 이미지 `thumbnailUrl`만 가능). 본문에 사진을 여러 장 섞어 넣고 싶다면 마크다운
> 기반으로 구조를 바꿔야 하는데, 이건 별도로 말씀해주시면 진행해 드릴 수 있습니다.

## ⚙️ 블로그 제목 등 기본 정보 바꾸는 방법

"나의 블로그" 같은 제목은 아직 별도 설정 파일로 빠져 있지 않고, 아래 두 곳에 직접 적혀 있습니다.

| 무엇을 | 어디를 |
| --- | --- |
| 화면 상단에 보이는 블로그 제목("나의 블로그") | `src/app/page.tsx`의 `<h1>` 텍스트 |
| 브라우저 탭 제목/검색엔진에 노출되는 설명 | `src/app/layout.tsx`의 `title`, `description` 변수 |
| 운영자 이름·소개·프로필 사진 | `src/app/about/page.tsx` |

나중에 이런 값들을 한 파일(`site-config.ts` 같은)에 모아서 훨씬 편하게 바꿀 수 있도록
정리해 드릴 수도 있습니다 — 필요하시면 말씀해주세요.

## 폴더 구조

```
src/
├─ app/
│  ├─ page.tsx              # 홈(배너·인기글·인기태그·검색·목록)
│  ├─ about/page.tsx        # 블로그 소개
│  ├─ bookmarks/page.tsx    # 북마크 목록
│  ├─ blog/[id]/page.tsx    # 포스트 상세
│  ├─ tags/[tagname]/page.tsx # 태그별 목록
│  ├─ not-found.tsx         # 커스텀 404
│  ├─ layout.tsx            # 루트 레이아웃(폰트, 테마, 메타데이터)
│  └─ globals.css           # Tailwind v4 + 디자인 토큰(색상 등)
├─ components/
│  ├─ ui/                   # shadcn/ui 기본 컴포넌트
│  └─ (그 외) post-list, comments, bookmark-button, tag-badge 등
│     블로그 기능 컴포넌트
└─ lib/
   ├─ posts.ts              # ★ 글 데이터 (여기를 편집하세요)
   ├─ comments.ts, bookmarks.ts, view-tracking.ts  # localStorage 유틸
   └─ tag-colors.ts, utils.ts
```

## 컴포넌트 추가하는 방법

필요한 shadcn/ui 컴포넌트가 더 있다면 아래 명령으로 추가할 수 있습니다.

```bash
npx shadcn@latest add <컴포넌트 이름>
# 예: npx shadcn@latest add table
```

## 배포하기

가장 간단한 방법은 [Vercel](https://vercel.com)입니다. GitHub에 이 프로젝트를 올린 뒤
Vercel에서 저장소를 연결하면 별도 설정 없이 자동으로 빌드·배포됩니다.

## 사용 가능한 스크립트

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 (http://localhost:3000) |
| `npm run build` | 프로덕션 빌드 생성 |
| `npm run start` | 빌드된 앱 실행 |
| `npm run lint` | ESLint로 코드 검사 |
