"use client";

// 포스트 상세 페이지 하단의 댓글 섹션입니다.
// 서버가 없는 정적 사이트라 댓글은 이 브라우저의 localStorage에만 저장됩니다(마운트 후 불러옴).
import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle, Trash2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  addComment,
  deleteComment,
  formatCommentDate,
  getComments,
  type Comment,
} from "@/lib/comments";

type CommentsProps = {
  postId: string;
};

export function Comments({ postId }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");

  // localStorage는 클라이언트에만 있어서, 마운트된 뒤에 한 번 불러옵니다.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage는 클라이언트에만 있어 마운트 후 동기화가 불가피함
    setComments(getComments(postId));
  }, [postId]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !content.trim()) return;

    const next = addComment(postId, {
      name: name.trim(),
      email: email.trim(),
      content: content.trim(),
    });
    setComments(next);
    setName("");
    setEmail("");
    setContent("");
  }

  function handleDelete(commentId: string) {
    setComments(deleteComment(postId, commentId));
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight sm:text-2xl">
        <MessageCircle className="size-5" />
        댓글 {comments.length > 0 && `(${comments.length})`}
      </h2>

      {/* 댓글 입력 폼 */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="comment-name">이름</Label>
            <Input
              id="comment-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="홍길동"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="comment-email">이메일</Label>
            <Input
              id="comment-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="comment-content">댓글 내용</Label>
          <Textarea
            id="comment-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="댓글을 남겨보세요"
            required
          />
        </div>
        <Button type="submit" className="self-end">
          댓글 작성
        </Button>
      </form>

      {/* 댓글 목록 */}
      {comments.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          아직 댓글이 없습니다. 첫 댓글을 남겨보세요!
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {comments.map((comment) => (
            <li key={comment.id} className="flex gap-3">
              <Avatar className="shrink-0">
                <AvatarFallback>
                  {comment.name.trim().charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold">{comment.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatCommentDate(comment.createdAt)}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(comment.id)}
                  >
                    <Trash2 className="size-4" />
                    <span className="sr-only">댓글 삭제</span>
                  </Button>
                </div>
                <p className="text-sm break-words whitespace-pre-line text-muted-foreground">
                  {comment.content}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
