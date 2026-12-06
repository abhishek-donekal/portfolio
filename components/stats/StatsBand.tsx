"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/lib/constants";

/**
 * Every figure here is stated on the site itself: the hero stats
 * (5 years, 16 projects, 7 cloud certifications) plus the count of
 * projects flagged live in the project data.
 */
const LIVE_COUNT = PROJECTS.filter((p) => p.live).length;

const STATS = [
  { target: 5, suffix: "+", label: "Years of experience" },
  { target: 16, suffix: "+", label: "Projects delivered" },
  { target: 7, suffix: "", label: "Cloud certifications" },
  { target: LIVE_COUNT, suffix: "", label: "Products live in production" },
];

function StatCell({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const [v, setV] = useState(0);
  const done = useRef(false);
  const cellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cellRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting || done.current) return;
        done.current = true;
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const id = setInterval(() => {
          cur += step;
          if (cur >= target) {
            setV(target);
            clearInterval(id);
          } else setV(cur);
        }, 40);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div ref={cellRef} className="px-6 py-10 text-center md:py-12">
      <div className="text-[2.6rem] font-extrabold leading-none tracking-tight text-[#0f766e] md:text-5xl">
        {v}
        {v >= target ? suffix : ""}
      </div>
      <div className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gray-500">
        {label}
      </div>
    </div>
  );
}

export function StatsBand() {
  return (
    <section aria-label="Track record in numbers" className="bg-[#f0fdfa]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 px-6 md:px-10 lg:grid-cols-4">
        {STATS.map((s) => (
          <StatCell key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
