import type { Metadata } from "next";
import { Footer } from "../components/layout/footer";
import { Header } from "../components/layout/header";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "UMCine",
    template: "%s | UMCine",
  },
  description: "TMDB 영화 정보를 보고 즐겨찾기와 평점을 남기는 UMCine예요.",
  icons: { icon: "/favicon.svg" },
};

// 레이아웃은 Server Component예요. 브라우저에서만 쓰는 Provider와 Header는
// 각자 파일에서 "use client"로 Client Component 경계를 만들어요.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <div className="flex min-h-svh flex-col">
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
