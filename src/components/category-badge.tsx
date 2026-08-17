// 포스트의 카테고리를 색상이 다른 라벨로 보여주는 작은 컴포넌트입니다.
// 목록 카드와 상세 페이지에서 함께 재사용합니다.
import { Badge } from "@/components/ui/badge";
import { categoryStyles, type Category } from "@/lib/posts";
import { cn } from "@/lib/utils";

type CategoryBadgeProps = {
  category: Category;
  className?: string;
};

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(categoryStyles[category].badge, className)}
    >
      {category}
    </Badge>
  );
}
