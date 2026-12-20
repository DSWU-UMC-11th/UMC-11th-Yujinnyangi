import type { Metadata } from "next";
import { AuthGate } from "../../components/auth-gate";
import { LoginPage } from "../../screens/auth/login-page";

export const metadata: Metadata = { title: "로그인" };

export default function LoginRoute() {
  return (
    <AuthGate require="guest">
      <LoginPage />
    </AuthGate>
  );
}
