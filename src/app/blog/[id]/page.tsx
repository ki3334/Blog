// 블로그 상세 페이지입니다. 주소의 [id] 값으로 포스트를 찾아 보여줍니다. (예: /blog/1)
import { Calendar } from "lucide-react";
import { notFound } from "next/navigation";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BackButton } from "@/components/back-button";
import { BookmarkButton } from "@/components/bookmark-button";
import { CategoryBadge } from "@/components/category-badge";
import { Comments } from "@/components/comments";
import { PostHeroImage } from "@/components/post-hero-image";
import { PostActionsMenu } from "@/components/post-actions-menu";
import { RelatedPosts } from "@/components/related-posts";
import { PostPagination } from "@/components/post-pagination";
import { TagBadge } from "@/components/tag-badge";
import { ViewTracker } from "@/components/view-tracker";
import {
  getAdjacentPosts,
  getPostById,
  getRelatedPosts,
} from "@/lib/posts";

export default async function BlogPostPage(props: PageProps<"/blog/[id]">) {
  const { id } = await props.params;
  const post = getPostById(id);

  // 존재하지 않는 id로 접근하면 404 페이지를 보여줍니다.
  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.id);
  const { prev, next } = getAdjacentPosts(post.id);

  return (
    <div className="animate-in fade-in mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-6 duration-300 sm:gap-10 sm:px-6 sm:py-10 md:max-w-3xl">
      <ViewTracker postId={post.id} />
      <BackButton />

      <Card>
        {/* 1. 이미지 클릭 시 확대 모달 */}
        <PostHeroImage src={post.thumbnailUrl} alt={post.title} />

        <CardHeader>
          {/* 카테고리 라벨 */}
          <CategoryBadge category={post.category} className="mb-1" />
          <CardTitle className="text-2xl sm:text-3xl">{post.title}</CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {post.date}
          </CardDescription>
          {/* 태그 목록 (클릭하면 /tags/[tag]로 이동) */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
          {/* 북마크 + "더보기" 옵션 메뉴 (공유하기 / 링크 복사) */}
          <CardAction className="flex items-center gap-1">
            <BookmarkButton postId={post.id} variant="ghost" />
            <PostActionsMenu title={post.title} />
          </CardAction>
        </CardHeader>

        {/* 3. 본문을 깔끔하게 표시 */}
        <CardContent>
          <p className="text-base leading-relaxed whitespace-pre-line text-muted-foreground sm:text-lg sm:leading-loose">
            {post.content}
          </p>
        </CardContent>
      </Card>

      {/* 4. 관련 포스트 3개 */}
      <RelatedPosts posts={relatedPosts} />

      {/* 6. 화면 끝에서 이전/다음 포스트로 이동 */}
      <PostPagination prev={prev} next={next} />

      {/* 댓글 섹션
          key={post.id}로 다른 글로 이동할 때마다 컴포넌트를 통째로 새로 마운트합니다.
          그냥 두면 React가 같은 위치의 컴포넌트를 재사용해서, 입력하다 만 이름/이메일/내용이
          다음 글로 넘어가서도 그대로 남아있는 문제가 있었습니다. */}
      <Comments key={post.id} postId={post.id} />
    </div>
  );
}
