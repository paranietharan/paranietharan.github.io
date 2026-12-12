"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProfileLink } from "@/lib/profile";
import { LinkIcon } from "@/components/BrandIcons";

interface LinkGridProps {
  links: ProfileLink[];
}

export function LinkGrid({ links }: LinkGridProps) {
  return (
    <nav aria-label="Profile links" className="w-full">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {links.map((link, index) => {
          const isExternal = link.href.startsWith("http");
          return (
            <motion.li
              key={link.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: 0.16 + index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.a
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-white/80 px-4 py-3.5 shadow-xs backdrop-blur-sm transition-colors hover:border-zinc-300 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-colors dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 ${link.accentClass}`}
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
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200"
                  aria-hidden="true"
                />
              </motion.a>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}
