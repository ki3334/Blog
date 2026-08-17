// 포스트별 댓글을 브라우저 localStorage에 저장하는 유틸입니다.
// 서버/DB가 없는 정적 스타터킷이라 댓글은 이 브라우저에서만 보입니다.
export type Comment = {
  id: string;
  name: string;
  email: string;
  content: string;
  /** ISO 8601 문자열 (예: "2026-08-15T01:30:00.000Z") */
  createdAt: string;
};

function storageKey(postId: string) {
  return `blog:comments:${postId}`;
}

/** 특정 포스트의 댓글 목록을 오래된 순으로 반환합니다. (서버에서 호출하면 항상 빈 배열) */
export function getComments(postId: string): Comment[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(storageKey(postId));
    return raw ? (JSON.parse(raw) as Comment[]) : [];
  } catch {
    return [];
  }
}

/** 댓글을 추가하고, 갱신된 전체 목록을 반환합니다. */
export function addComment(
  postId: string,
  input: { name: string; email: string; content: string }
): Comment[] {
  const comment: Comment = {
    id: crypto.randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };
  const next = [...getComments(postId), comment];
  localStorage.setItem(storageKey(postId), JSON.stringify(next));
  return next;
}

/** 댓글을 삭제하고, 갱신된 전체 목록을 반환합니다. */
export function deleteComment(postId: string, commentId: string): Comment[] {
  const next = getComments(postId).filter((c) => c.id !== commentId);
  localStorage.setItem(storageKey(postId), JSON.stringify(next));
  return next;
}

/** 인기 포스트 랭킹(Step 11)에서 사용할 댓글 수입니다. */
export function getCommentCount(postId: string): number {
  return getComments(postId).length;
}

/** "2026-08-15 10:30" 형식으로 작성 시간을 표시합니다. */
export function formatCommentDate(iso: string): string {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
