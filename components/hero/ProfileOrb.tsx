"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE } from "@/lib/constants";
import profileAvatar from "@/public/profile.png";

const initials = SITE.name
  .split(/\s+/)
  .filter(Boolean)
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

/**
 * Static import bundles the PNG into hashed `_next/static` output so production
 * (Vercel) never misses `/public/profile.png` due to CDN cache or stale deploys.
 */
export function ProfileOrb() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[min(100%,380px)]">
      <span
        className="pointer-events-none absolute -left-2 top-[18%] font-mono text-[2rem] text-[#ff7a59]/[0.16] md:text-[2.25rem]"
        aria-hidden
      >
        {"{}"}
      </span>
      <span
        className="pointer-events-none absolute -right-1 top-[12%] font-mono text-[1.35rem] text-[#2dd4bf]/[0.16]"
        aria-hidden
      >
        &lt;/&gt;
      </span>
      <span
        className="pointer-events-none absolute bottom-[28%] left-[-4%] font-mono text-[1.25rem] text-[#ffb84c]/[0.14]"
        aria-hidden
      >
        λ
      </span>
      <span
        className="pointer-events-none absolute bottom-[20%] right-[-2%] font-mono text-[1.5rem] text-[#ff7a59]/[0.16]"
        aria-hidden
      >
        ∑
      </span>

      <div className="relative mx-auto aspect-square w-[88%] md:w-full">
        <div
          className="absolute -inset-[2px] rounded-full bg-gradient-to-br from-[#ff7a59]/60 via-[#ff8a4c]/30 to-[#2dd4bf]/25 blur-[1px]"
          aria-hidden
        />
        <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#ff7a59]/50 bg-zinc-950 shadow-[0_0_56px_-14px_rgba(255,107,74,0.5)]">
          {!imageFailed ? (
            <Image
              src={profileAvatar}
              alt={`${SITE.name} — AI engineer avatar`}
              fill
              priority
              sizes="(max-width: 768px) 340px, 380px"
              className="object-cover object-center"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="flex h-full min-h-[260px] w-full items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-black md:min-h-[300px]">
              <span className="text-[clamp(3.25rem,11vw,4.75rem)] font-bold tracking-tight text-[#ff8a5c]">
                {initials}
              </span>
            </div>
          )}
        </div>

        <div className="absolute -bottom-1 right-[10%] flex items-center gap-2 rounded-full border border-emerald-500/25 bg-black/85 px-3 py-1.5 shadow-lg backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-emerald-100/95">
            Open to work
          </span>
        </div>
      </div>
    </div>
  );
}
