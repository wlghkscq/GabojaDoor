import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "이룸도어 | 로망을 디자인하는 프리미엄 중문",
  description: "꿈에 그리던 인테리어 로망을 이루다. 이룸도어 프리미엄 중문 브랜드입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
