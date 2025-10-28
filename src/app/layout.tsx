import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgeCraft - 저속노화를 실천으로",
  description: "정희원 교수의 저속노화 지식을 실천 가능한 퀘스트로 변환하는 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
