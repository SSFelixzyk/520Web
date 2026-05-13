import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "鸡尾酒饮用指南",
  description: "一本关于鸡尾酒小姐的非正式观察笔记。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
