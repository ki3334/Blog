"use client";

// 라이트 / 다크 / 시스템 테마를 전환하는 버튼입니다.
// 버튼을 누르면 드롭다운 메뉴가 열리고, 원하는 테마를 선택할 수 있습니다.
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ModeToggle() {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      {/* base-ui는 Radix의 asChild 대신 render prop으로 렌더링할 엘리먼트를 지정합니다 */}
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="icon" className="size-11 sm:size-9">
            {/* 라이트 모드에서는 해 아이콘, 다크 모드에서는 달 아이콘만 보이도록 처리 */}
            <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">테마 전환</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          라이트
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          다크
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          시스템
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
