"use client";
// 網址 /：依瀏覽器語言跳到 /zh 或 /en

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const prefersZh = navigator.languages.some((l) => l.toLowerCase().startsWith("zh"));
    router.replace(prefersZh ? "/zh" : "/en");
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center gap-8 text-body">
      <Link href="/en" className="hover:text-pink">
        English
      </Link>
      <Link href="/zh" lang="zh-Hant" className="hover:text-pink">
        中文
      </Link>
    </main>
  );
}
