// 側邊欄選單和主頁方塊共用的清單，順序就是選單順序；cover 不填會顯示黑底
import type { StaticImageData } from "next/image";
import logoCover from "@/assets/covers/logo.webp";
import colorsCover from "@/assets/covers/colors.webp";
import typographyCover from "@/assets/covers/typography.webp";
import socialMediaCover from "@/assets/covers/social-media.webp";
import applicationCover from "@/assets/covers/application.webp";
import patternsCover from "@/assets/covers/graphic-patterns.webp";
import resourcesCover from "@/assets/covers/resources.webp";
import vrCover from "@/assets/covers/vr.webp";
import questionCover from "@/assets/covers/question.webp";

type NavItem = { label: string; href: string; cover?: StaticImageData };

export const navItems: NavItem[] = [
  { label: "Logo", href: "/logo", cover: logoCover },
  { label: "Colors", href: "/colors", cover: colorsCover },
  { label: "Typography", href: "/typography", cover: typographyCover },
  { label: "VR_", href: "/vr", cover: vrCover },
  { label: "Social Media", href: "/social-media", cover: socialMediaCover },
  { label: "Application", href: "/application", cover: applicationCover },
  { label: "Graphic Patterns", href: "/graphic-patterns", cover: patternsCover },
  { label: "Resources", href: "/resources", cover: resourcesCover },
];

// 只出現在主頁方塊、不在側邊欄的項目，排在 navItems 後面；http 開頭的外部連結會另開新分頁
export const homeOnlyTiles: NavItem[] = [
  { label: "?", href: "https://youtu.be/ZZ5LpwO-An4?si=L8B1zNLyYEN7gKOP", cover: questionCover },
];
