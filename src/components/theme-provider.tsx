"use client";

// next-themes의 ThemeProvider를 그대로 감싸는 클라이언트 컴포넌트입니다.
// App Router에서는 layout.tsx(서버 컴포넌트)가 직접 next-themes를 쓸 수 없기 때문에
// "use client"가 붙은 이 래퍼를 통해 사용합니다.
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
