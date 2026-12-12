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
}

export const PROFILE = {
  name: "Paranietharan",
  handle: "@paranietharan",
  tagline: "Software Engineer · Building for the web",
  siteUrl: "https://paranietharan.github.io",
  // Official GitHub avatar URL (or replace with a local image/GIF in /public)
  avatarUrl: "https://github.com/paranietharan.png",
  links: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/paranietharan-palasuntharam",
      handle: "in/paranietharan-palasuntharam",
    },
    {
      id: "portfolio",
      label: "Portfolio",
      href: "https://paranietharan.com",
      handle: "paranietharan.com",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:paranietharan20@gmail.com",
      handle: "paranietharan20@gmail.com",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      href: "https://leetcode.com/u/paranietharan",
      handle: "u/paranietharan",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/i_am_paranietharan/",
      handle: "@i_am_paranietharan",
    },
    {
      id: "twitter",
      label: "Twitter",
      href: "https://x.com/i_am_paranie",
      handle: "@i_am_paranie",
    },
  ] satisfies ProfileLink[],
};
