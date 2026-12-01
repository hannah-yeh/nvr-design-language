"use client";
// 過場動畫的外框：點一下或按任意鍵就提早淡出
import { useEffect, useState, type ReactNode } from "react";

export default function IntroShell({ children }: { children: ReactNode }) {
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const skip = () => setSkipped(true);
    window.addEventListener("keydown", skip, { once: true });
    return () => window.removeEventListener("keydown", skip);
  }, []);

  return (
    <div
      aria-hidden="true"
      onClick={() => setSkipped(true)}
      className={`intro fixed inset-0 z-[100] bg-black ${skipped ? "intro-skip" : ""}`}
    >
      {children}
    </div>
  );
}
