// 포스트 조회수를 브라우저 localStorage에 누적하는 유틸입니다.
// 실제 서비스라면 서버에서 집계하겠지만, 이 스타터킷은 정적 사이트라 클라이언트에서만 셉니다.
const STORAGE_KEY = "blog:views";

type ViewCounts = Record<string, number>;

function readAll(): ViewCounts {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ViewCounts) : {};
  } catch {
    return {};
  }
}

/** 이 브라우저에서 해당 포스트를 조회한 횟수(localStorage 누적분만)를 반환합니다. */
export function getViewCount(postId: string): number {
  return readAll()[postId] ?? 0;
}

/** 조회수를 1 증가시킵니다. */
export function incrementViewCount(postId: string): void {
  const all = readAll();
  all[postId] = (all[postId] ?? 0) + 1;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
