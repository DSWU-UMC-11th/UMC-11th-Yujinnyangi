import type { ReactNode } from "react";
import { AuthGate } from "../../components/auth-gate";

// 로그인 후에만 접근할 수 있는 페이지를 묶는 공통 레이아웃이에요.
// (authenticated)는 URL에 나타나지 않는 라우트 그룹이라 /me 주소는 그대로예요.
export default function AuthenticatedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <AuthGate require="authenticated">{children}</AuthGate>;
}
