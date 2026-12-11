import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vision Architecture Visualizer | 计算机视觉网络架构可视化",
  description: "交互式计算机视觉网络架构可视化平台，支持 YOLO、DETR 与 DEIMv2，查看模块结构、Tensor Shape、训练与推理数据流。",
  keywords: ["Computer Vision", "YOLO", "DETR", "DEIMv2", "Architecture Visualizer", "网络结构", "深度学习"],
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        {children}
        <Script src={`${basePath}/shared/architecture-viewport.js?v=20261211-ui5`} strategy="beforeInteractive" />
      </body>
    </html>
  );
}
