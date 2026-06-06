import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "이춘섭 명인 한복 — 빛을 스치는, 천의 결",
  description: "행궁동에서 시작되는 특별한 한복 여정. 이춘섭 명인 한복과 함께 가장 아름다운 길을 걸으세요.",
  keywords: ["이춘섭명인한복", "한복", "수원화성", "이춘섭명인", "한복대여", "행궁동"],
  openGraph: {
    title: "이춘섭 명인 한복 — 빛을 스치는, 천의 결",
    description: "행궁동에서 시작되는 특별한 한복 여정",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
