import { ArrowUpRight } from "lucide-react";
import type { LinkIconId, ProfileLink } from "@/lib/profile";
import { LinkIcon } from "@/components/BrandIcons";

const ICON_ACCENT_CLASSES: Record<LinkIconId, string> = {
  linkedin: "group-hover:text-[#0A66C2] dark:group-hover:text-[#3898FF]",
  portfolio: "group-hover:text-[#324ad6] dark:group-hover:text-[#7c93ff]",
  email: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  leetcode: "group-hover:text-[#FFA116]",
  instagram: "group-hover:text-[#E1306C] dark:group-hover:text-[#ff5c93]",
  twitter: "group-hover:text-sky-500 dark:group-hover:text-sky-400",
};

interface LinkGridProps {
  links: ProfileLink[];
}

export function LinkGrid({ links }: LinkGridProps) {
  return (
    <nav aria-label="Profile links" className="w-full">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {links.map((link, index) => {
          const isExternal = /^https?:\/\//i.test(link.href);
          return (
            <li
              key={link.id}
              className="animate-fade-up"
              style={{ animationDelay: `${160 + index * 50}ms` }}
            >
              <a
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white/80 px-4 py-3.5 shadow-xs backdrop-blur-sm transition-[transform,colors,box-shadow] duration-200 hover:border-zinc-300 hover:bg-white hover:shadow-md motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-colors dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 ${ICON_ACCENT_CLASSES[link.id]}`}
                  >
                    <LinkIcon id={link.id} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {link.label}
                    </span>
                    <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {link.handle}
                    </span>
                  </span>
                </span>

                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"
                  aria-hidden="true"
                />
                {isExternal && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
