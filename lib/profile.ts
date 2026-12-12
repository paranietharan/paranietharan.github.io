export type LinkIconId =
  | "linkedin"
  | "portfolio"
  | "email"
  | "leetcode"
  | "instagram"
  | "twitter";

export interface ProfileLink {
  id: LinkIconId;
  label: string;
  href: string;
  handle: string;
  accentClass: string;
}

export const PROFILE = {
  name: "Paranietharan",
  handle: "@paranietharan",
  tagline: "Software Engineer · Building for the web",
  // Official GitHub avatar URL (or replace with a local image/GIF in /public)
  avatarUrl: "https://github.com/paranietharan.png",
  links: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/paranietharan-palasuntharam",
      handle: "in/paranietharan-palasuntharam",
      accentClass: "group-hover:text-[#0A66C2] dark:group-hover:text-[#3898FF]",
    },
    {
      id: "portfolio",
      label: "Portfolio",
      href: "https://paranietharan.com",
      handle: "paranietharan.com",
      accentClass: "group-hover:text-[#324ad6] dark:group-hover:text-[#7c93ff]",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:paranietharan20@gmail.com",
      handle: "paranietharan20@gmail.com",
      accentClass: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      href: "https://leetcode.com/u/paranietharan",
      handle: "u/paranietharan",
      accentClass: "group-hover:text-[#FFA116]",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/i_am_paranietharan/",
      handle: "@i_am_paranietharan",
      accentClass: "group-hover:text-[#E1306C] dark:group-hover:text-[#ff5c93]",
    },
    {
      id: "twitter",
      label: "Twitter",
      href: "https://x.com/i_am_paranie",
      handle: "@i_am_paranie",
      accentClass: "group-hover:text-sky-500 dark:group-hover:text-sky-400",
    },
  ] satisfies ProfileLink[],
};
