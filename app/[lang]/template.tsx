// 換頁過場（動畫在 globals.css）。要放在 template 不能放 layout：template 每次換頁會重新產生，動畫才會觸發
import { ViewTransition } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
