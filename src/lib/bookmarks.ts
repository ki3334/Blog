// 북마크한 포스트 id 목록을 브라우저 localStorage에 저장하는 유틸입니다.
const STORAGE_KEY = "blog:bookmarks";

function readAll(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

/** 북마크된 포스트 id 목록을 반환합니다. */
export function getBookmarks(): string[] {
  return readAll();
}

/** 특정 포스트가 북마크되어 있는지 확인합니다. */
export function isBookmarked(postId: string): boolean {
  return readAll().includes(postId);
}

/** 북마크 여부를 토글하고, 토글 후 상태(true=북마크됨)를 반환합니다. */
export function toggleBookmark(postId: string): boolean {
  const current = readAll();
  const next = current.includes(postId)
    ? current.filter((id) => id !== postId)
    : [...current, postId];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next.includes(postId);
}
