// 특정 태그가 달린 포스트를 모아 보여주는 페이지입니다. (예: /tags/Next.js)
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BackButton } from "@/components/back-button";
import { CategoryBadge } from "@/components/category-badge";
import { PostThumbnail } from "@/components/post-thumbnail";
import { getPostsByTag } from "@/lib/posts";

export default async function TagPage(props: PageProps<"/tags/[tagname]">) {
  const { tagname } = await props.params;
  const tag = decodeURIComponent(tagname);
  const taggedPosts = getPostsByTag(tag);

  return (
    <div className="animate-in fade-in mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-6 duration-300 sm:px-6 sm:py-10 md:max-w-3xl lg:max-w-6xl">
      <BackButton />

      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          #{tag}
        </h1>
        <p className="text-sm text-muted-foreground">
          이 태그가 달린 포스트 {taggedPosts.length}개
        </p>
      </header>

      {taggedPosts.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          아직 이 태그가 달린 포스트가 없습니다.
        </p>
      ) : (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {taggedPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                <PostThumbnail
                  src={post.thumbnailUrl}
                  alt={post.title}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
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
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
