import { PROFILE } from "@/lib/profile";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";
import { LinkGrid } from "@/components/LinkGrid";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      <div className="w-full max-w-2xl rounded-[2rem] border border-zinc-200/90 bg-white/75 p-6 sm:p-10 shadow-xl shadow-zinc-900/[0.04] backdrop-blur-md dark:border-zinc-800/90 dark:bg-zinc-950/75 dark:shadow-black/40">
        <div className="flex flex-col items-center gap-8">
          <AnimatedAvatar
            src={PROFILE.avatarUrl}
            name={PROFILE.name}
            handle={PROFILE.handle}
            tagline={PROFILE.tagline}
          />

          <LinkGrid links={PROFILE.links} />
        </div>
      </div>
    </main>
  );
}
