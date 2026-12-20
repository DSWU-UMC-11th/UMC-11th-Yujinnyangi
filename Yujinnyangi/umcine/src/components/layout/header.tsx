"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../../api/members/me";
import { useAuthStore } from "../../stores/auth-store";
import { cn } from "../../utils/cn";

const navLinkClass = "text-sm text-(--text) no-underline";
const activeNavLinkClass = "font-semibold text-(--text-h)";

const authButtonClass =
  "cursor-pointer rounded-md border-none bg-[#2f6feb] px-4 py-2 text-sm font-semibold text-white no-underline";

export function Header() {
  const pathname = usePathname();
  const accessToken = useAuthStore((state) => state.accessToken);
  const meQuery = useQuery({
    queryKey: ["members", "me"],
    queryFn: getMe,
    enabled: Boolean(accessToken),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  return (
    <header className="border-b border-(--border) bg-(--bg)">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-8 px-10">
        <Link href="/" className="mr-2 flex items-center gap-2 no-underline">
          <img
            src="/icons/movie.svg"
            alt=""
            className="h-6 w-6 rounded-md bg-(--text-h) p-1 invert"
          />
          <span className="text-lg font-bold text-(--text-h)">UMCine</span>
        </Link>
        <nav className="flex flex-1 gap-6">
          <Link
            href="/"
            className={cn(navLinkClass, pathname === "/" && activeNavLinkClass)}
          >
            영화
          </Link>
          <Link
            href="/search"
            className={cn(
              navLinkClass,
              pathname.startsWith("/search") && activeNavLinkClass,
            )}
          >
            검색
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="/search"
            aria-label="검색"
            className="inline-flex h-8 w-8 items-center justify-center"
          >
            <img src="/icons/search.svg" alt="" className="h-[18px] w-[18px]" />
          </Link>
          {!accessToken ? (
            <Link href="/login" className={authButtonClass}>
              로그인
            </Link>
          ) : meQuery.isLoading ? (
            <span className="h-9 w-24 animate-pulse rounded-md bg-gray-200" />
          ) : (
            <Link href="/me" className={authButtonClass}>
              마이페이지
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
