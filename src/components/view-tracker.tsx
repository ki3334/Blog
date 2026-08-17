"use client";

// 화면에는 아무것도 그리지 않고, 상세 페이지가 마운트될 때 조회수를 1 증가시키기만 하는 컴포넌트입니다.
import { useEffect } from "react";
import { incrementViewCount } from "@/lib/view-tracking";

type ViewTrackerProps = {
  postId: string;
};

export function ViewTracker({ postId }: ViewTrackerProps) {
  useEffect(() => {
    incrementViewCount(postId);
    // postId가 바뀔 때(다른 글로 이동)만 다시 세면 되고, 새로고침 시 중복 방지 로직은
    // 두지 않았습니다 — 이 정도 스타터킷 데모에서는 "방문할 때마다 +1"이면 충분합니다.
  }, [postId]);

  return null;
}
