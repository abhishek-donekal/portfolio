"use client";

import { useEffect, useState } from "react";

export const CHAPTERS = [
  { id: "chapter-1", num: "01", label: "Who I am" },
  { id: "chapter-2", num: "02", label: "Where I've worked" },
  { id: "chapter-3", num: "03", label: "What I build" },
  { id: "chapter-4", num: "04", label: "The work" },
  { id: "chapter-5", num: "05", label: "Proof" },
  { id: "chapter-6", num: "06", label: "How I work" },
  { id: "chapter-7", num: "07", label: "Start a project" },
] as const;

/**
 * Journey chrome: a slim reading-progress bar under the fixed nav, plus a
 * chapter rail (wide screens) that highlights the chapter on screen and
 * jumps to any chapter on click. Normal scrolling always works — this
 * only guides.
 */
export function JourneyChrome() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("chapter-1");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);

      const y = window.scrollY + window.innerHeight * 0.4;
      let cur: string = "chapter-1";
      for (const c of CHAPTERS) {
        const el = document.getElementById(c.id);
        if (el && el.offsetTop <= y) cur = c.id;
      }
      setActive(cur);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Reading progress — sits directly under the fixed nav */}
      <div
        className="fixed inset-x-0 top-[58px] z-[990] h-[3px] bg-gray-100"
        aria-hidden
      >
        <div
          className="h-full bg-[#0f766e] transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Chapter rail — wide screens only */}
      <nav
        aria-label="Chapters"
        className="fixed left-5 top-1/2 z-[990] hidden -translate-y-1/2 xl:block"
      >
        <ol className="flex flex-col gap-1">
          {CHAPTERS.map((c) => {
            const isActive = active === c.id;
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center gap-2.5 py-1"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full transition ${
                      isActive
                        ? "bg-[#0f766e] ring-4 ring-[#ccfbf1]"
                        : "bg-gray-300 group-hover:bg-[#0f766e]/60"
                    }`}
                  />
                  <span
                    className={`whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-opacity duration-200 ${
                      isActive
                        ? "text-[#0f766e] opacity-100"
                        : "text-gray-500 opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {c.num} · {c.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
