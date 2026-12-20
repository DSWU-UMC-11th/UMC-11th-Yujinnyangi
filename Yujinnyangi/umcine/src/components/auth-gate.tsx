"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../stores/auth-store";

interface AuthGateProps {
  // "authenticated": 로그인한 사람만 볼 수 있어요. 아니면 /login으로 보내요.
  // "guest": 로그인하지 않은 사람만 볼 수 있어요. 이미 로그인했다면 /로 보내요.
  require: "authenticated" | "guest";
  children: ReactNode;
}

// 토큰은 브라우저의 localStorage에만 있어서 서버에서는 로그인 여부를 알 수 없어요.
// 그래서 TanStack Router의 beforeLoad 대신, 복원이 끝난 뒤 브라우저에서 검사해요.
export function AuthGate({ require, children }: AuthGateProps) {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);

  const isAllowed =
    require === "authenticated" ? Boolean(accessToken) : !accessToken;

  useEffect(() => {
    if (!hasHydrated || isAllowed) return;
    router.replace(require === "authenticated" ? "/login" : "/");
  }, [hasHydrated, isAllowed, require, router]);

  if (!hasHydrated || !isAllowed) return null;

  return children;
}
