"use client";

import { useEffect, useRef, useState } from "react";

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
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const imgFailed = failedSrc === src;
  const initial = (name.trim().charAt(0) || "?").toUpperCase();

  // Catch images that already failed before React hydrated
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailedSrc(src);
    }
  }, [src]);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="animate-fade-scale relative">
        {/* Subtle rotating gradient halo */}
        <div
          className="animate-halo-spin absolute -inset-1.5 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-400 to-emerald-400 opacity-75 blur-[2px] dark:opacity-80"
          aria-hidden="true"
        />

        {/* Gentle floating avatar container */}
        <div className="animate-avatar-float relative h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-white p-1 shadow-lg transition-transform duration-200 motion-safe:hover:scale-105 motion-safe:active:scale-95 dark:bg-zinc-950">
          {imgFailed ? (
            <div
              role="img"
              aria-label={`${name} avatar`}
              className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 text-4xl font-bold text-white select-none"
            >
              {initial}
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={imgRef}
              key={src}
              src={src}
              alt={`${name} avatar`}
              width={128}
              height={128}
              fetchPriority="high"
              decoding="async"
              onError={() => setFailedSrc(src)}
              className="h-full w-full rounded-full bg-zinc-100 object-cover dark:bg-zinc-900"
            />
          )}

          {/* Active pulse indicator */}
          <span
            role="img"
            aria-label="Available"
            title="Available"
            className="absolute bottom-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-zinc-950"
          >
            <span
              aria-hidden="true"
              className="absolute inline-flex h-2.5 w-2.5 animate-ping motion-reduce:animate-none rounded-full bg-emerald-400 opacity-75"
            />
            <span
              aria-hidden="true"
              className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"
            />
          </span>
        </div>
      </div>

      <div
        className="animate-fade-up mt-4 space-y-1"
        style={{ animationDelay: "120ms" }}
      >
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {name}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
            {handle}
          </span>
          <span
            aria-hidden="true"
            className="mx-2 text-zinc-300 dark:text-zinc-700"
          >
            ·
          </span>
          <span>{tagline}</span>
        </p>
      </div>
    </div>
  );
}
