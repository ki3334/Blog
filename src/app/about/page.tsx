// About(블로그 소개) 페이지입니다. 블로그 컨셉과 운영자 소개를 담고 있습니다.
import Link from "next/link";
import {
  ArrowLeft,
  Link2,
  Mail,
  Palette,
  Search,
  Smartphone,
  Zap,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CategoryBadge } from "@/components/category-badge";
import { CATEGORIES } from "@/lib/posts";

// 블로그의 특장점. 아이콘 + 제목 + 설명 카드로 나열합니다.
const FEATURES = [
  {
    icon: Zap,
    title: "빠른 시작",
    description: "Next.js 15와 Tailwind v4로 만든 스타터킷 위에서 바로 확장할 수 있어요.",
  },
  {
    icon: Palette,
    title: "라이트/다크 모드",
    description: "시스템 설정에 맞추거나 원하는 테마로 자유롭게 전환할 수 있어요.",
  },
  {
    icon: Search,
    title: "검색 & 카테고리 필터",
    description: "제목·내용 검색과 카테고리 탭으로 원하는 글을 빠르게 찾을 수 있어요.",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description: "모바일, 태블릿, PC 어디서 봐도 편안하게 읽을 수 있도록 다듬었어요.",
  },
];

export default function AboutPage() {
  return (
    <div className="animate-in fade-in mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-6 duration-300 sm:px-6 sm:py-10">
      {/* 헤더: 페이지 제목 + 홈으로 돌아가는 버튼 */}
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          블로그 소개
        </h1>
        <Button variant="ghost" nativeButton={false} render={<Link href="/" />}>
          <ArrowLeft className="size-4" />
          홈으로
        </Button>
      </header>

      {/* 블로그 소개 섹션 */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            어떤 블로그인가요?
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            이 블로그는 웹 개발을 배우고 정리하며 쓴 기록입니다. Next.js와
            프런트엔드 생태계를 다루는 <strong className="text-foreground">기술</strong> 글부터,
            개발하며 겪은 <strong className="text-foreground">일상</strong> 이야기,
            바로 써먹을 수 있는 <strong className="text-foreground">팁</strong>까지
            가볍게 읽을 수 있는 글을 씁니다.
          </p>
        </div>

        {/* 특장점 3~4가지 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="size-4" />
                  </span>
                  <CardTitle className="text-base">{title}</CardTitle>
                </div>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* 다루는 주제 */}
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-muted-foreground">
            다루는 주제
          </h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <CategoryBadge key={category} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* 주인장 소개 섹션 */}
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          운영자 소개
        </h2>
        <Card>
          <CardContent className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <Avatar className="size-20 shrink-0 sm:size-24">
              <AvatarImage
                src="https://picsum.photos/seed/blog-owner/200"
                alt="블로그 운영자 프로필 이미지"
              />
              <AvatarFallback>나</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <p className="text-lg font-semibold">코딩하는 나무늘보</p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                프런트엔드를 공부하는 개발자입니다. 배운 것을 정리하고
                기록하는 걸 좋아해서 이 블로그를 만들었어요. 궁금한 점이
                있으면 아래 연락처로 편하게 연락 주세요.
              </p>
              {/* 소셜 링크 (선택사항) */}
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  nativeButton={false}
                  render={
                    <a href="https://github.com" target="_blank" rel="noreferrer" />
                  }
                >
                  <Link2 className="size-4" />
                  <span className="sr-only">GitHub</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  nativeButton={false}
                  render={<a href="mailto:hello@example.com" />}
                >
                  <Mail className="size-4" />
                  <span className="sr-only">이메일</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
