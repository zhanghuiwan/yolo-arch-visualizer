"use client";

import { useEffect } from "react";

export default function RootRedirect() {
  const target = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/models/yolo/`;

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <main className="root-redirect">
      <a href={target}>进入 YOLO 网络架构</a>
    </main>
  );
}
