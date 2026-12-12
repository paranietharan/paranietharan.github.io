"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface AnimatedAvatarProps {
  src: string;
  name: string;
  handle: string;
  tagline: string;
}

export function AnimatedAvatar({
  src,
  name,
  handle,
  tagline,
}: AnimatedAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Subtle rotating gradient halo */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-400 to-emerald-400 opacity-75 blur-[2px] dark:opacity-80"
          aria-hidden="true"
        />

        {/* Gentle floating avatar container */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full p-1 bg-white dark:bg-zinc-950 shadow-lg"
        >
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 text-4xl font-bold text-white select-none">
              {name.charAt(0).toUpperCase()}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={`${name} avatar`}
              onError={() => setImgFailed(true)}
              className="h-full w-full rounded-full object-cover bg-zinc-100 dark:bg-zinc-900"
            />
          )}

          {/* Active pulse indicator */}
          <span
            className="absolute bottom-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-zinc-950"
            title="Available"
          >
            <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12 }}
        className="mt-4 space-y-1"
      >
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {name}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
            {handle}
          </span>
          <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
          <span>{tagline}</span>
        </p>
      </motion.div>
    </div>
  );
}
