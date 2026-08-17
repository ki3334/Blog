import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

// 한글 가독성이 좋은 가변 폰트 Pretendard를 본문/제목 서체로 사용합니다.
// (npm의 pretendard 패키지에 들어있는 woff2 파일을 next/font/local로 직접 불러옵니다)
const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Next.js Starter Kit";
const description =
  "Next.js 15 + TypeScript + Tailwind v4 + shadcn/ui starter kit";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes가 브라우저에서 <html>의 class를
    // 클라이언트 렌더링 이후 변경하기 때문에 발생하는 하이드레이션 경고를 막습니다.
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${pretendard.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* defaultTheme을 "system"이 아닌 "light"로 고정합니다.
            "system"으로 두면 방문자가 테마를 한 번도 선택하지 않은 상태에서
            OS의 다크모드 자동 전환(야간모드 스케줄 등)이나 브라우저의
            prefers-color-scheme 값이 바뀔 때마다 화면이 실시간으로 라이트/다크를
            따라가며 깜빡이는 문제가 있었습니다. enableSystem은 그대로 두어
            드롭다운에서 "시스템"을 직접 선택하면 여전히 시스템 설정을 따라갑니다. */}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
