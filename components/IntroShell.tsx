"use client";
// 過場動畫的外框：點一下或按任意鍵就提早淡出；同一個分頁只播一次
import { useEffect, useState, type ReactNode } from "react";

// 放在 <head>：畫面出現前就判斷這個分頁看過了沒，看過就直接隱藏，不會閃一下
const introSeenScript = `(function(){try{var k="nvr-intro-seen";if(sessionStorage.getItem(k)){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem(k,"1")}}catch(e){}})()`;

export function IntroSeenScript() {
  // 注意：這段只在第一次載入時執行。切換語言時整個外框會在瀏覽器重畫，
  // 這時改成 text/plain，React 才不會跳出「script 不會執行」的警告
  return (
    <script
      suppressHydrationWarning
      type={typeof window === "undefined" ? undefined : "text/plain"}
      dangerouslySetInnerHTML={{ __html: introSeenScript }}
    />
  );
}

// 這次載入是否已經出現過過場（切換語言時外框會重畫，不能再播一次）
let played = false;

export default function IntroShell({ children }: { children: ReactNode }) {
  const [hidden] = useState(() => played);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    played = true;
    const skip = () => setSkipped(true);
    window.addEventListener("keydown", skip, { once: true });
    return () => window.removeEventListener("keydown", skip);
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setSkipped(true)}
      className={`intro fixed inset-0 z-100 bg-black ${skipped ? "intro-skip" : ""}`}
    >
      {children}
    </div>
  );
}
