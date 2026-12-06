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
        className="pointer-events-none absolute -left-2 top-[18%] font-mono text-[2rem] text-teal-600/[0.14] md:text-[2.25rem]"
        aria-hidden
      >
        {"{}"}
      </span>
      <span
        className="pointer-events-none absolute -right-1 top-[12%] font-mono text-[1.35rem] text-teal-600/[0.14]"
        aria-hidden
      >
        &lt;/&gt;
      </span>
      <span
        className="pointer-events-none absolute bottom-[28%] left-[-4%] font-mono text-[1.25rem] text-gray-400/[0.16]"
        aria-hidden
      >
        λ
      </span>
      <span
        className="pointer-events-none absolute bottom-[20%] right-[-2%] font-mono text-[1.5rem] text-teal-600/[0.14]"
        aria-hidden
      >
        ∑
      </span>

      <div className="relative mx-auto aspect-square w-[88%] md:w-full">
        <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-gray-100 shadow-[0_10px_30px_rgba(15,23,42,0.15)] ring-1 ring-gray-200">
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
            <div className="flex h-full min-h-[260px] w-full items-center justify-center bg-gray-100 md:min-h-[300px]">
              <span className="text-[clamp(3.25rem,11vw,4.75rem)] font-bold tracking-tight text-[#0f766e]">
                {initials}
              </span>
            </div>
          )}
        </div>

        <div className="absolute -bottom-1 right-[10%] flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-gray-700">
            Open to work
          </span>
        </div>
      </div>
    </div>
  );
}
