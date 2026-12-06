"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SITE } from "@/lib/constants";

export type DeckSlide = {
  id: string;
  label: string;
  content: ReactNode;
};

const AUTOPLAY_MS = 7000;

const slideVariants: Variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 90 : -90,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -90 : 90,
    scale: 0.985,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function SlideDeck({ slides }: { slides: DeckSlide[] }) {
  const total = slides.length;
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const wheelLock = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback(
    (next: number) => {
      setState(([cur]) => {
        const clamped = Math.max(0, Math.min(total - 1, next));
        return [clamped, clamped >= cur ? 1 : -1];
      });
    },
    [total],
  );

  const step = useCallback(
    (d: number) => {
      setState(([cur]) => {
        const n = Math.max(0, Math.min(total - 1, cur + d));
        return [n, d];
      });
    },
    [total],
  );

  /** Any manual navigation pauses the trailer-style autoplay. */
  const manual = useCallback(
    (fn: () => void) => {
      setPlaying(false);
      fn();
    },
    [],
  );

  /* Start autoplay on load (unless the visitor prefers reduced motion). */
  useEffect(() => {
    if (!reduce) setPlaying(true);
  }, [reduce]);

  /* Autoplay: advance on a timer, reset per slide, stop on the last slide. */
  useEffect(() => {
    if (!playing) return;
    if (index >= total - 1) {
      setPlaying(false);
      return;
    }
    const id = setInterval(() => {
      if (document.hidden) return;
      setState(([cur]) =>
        cur >= total - 1 ? [cur, 0] : [cur + 1, 1],
      );
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, index, total]);

  /* Keyboard: arrows / space / page keys / home / end. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      ) {
        return;
      }
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        manual(() => step(1));
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        manual(() => step(-1));
      } else if (e.key === "Home") {
        e.preventDefault();
        manual(() => goTo(0));
      } else if (e.key === "End") {
        e.preventDefault();
        manual(() => goTo(total - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, goTo, manual, total]);

  /* Wheel: change slide only once the slide's own content is fully scrolled. */
  const onWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now < wheelLock.current) return;
    const el = scrollerRef.current;
    if (!el) return;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
    const atTop = el.scrollTop <= 4;
    if (e.deltaY > 24 && atBottom && index < total - 1) {
      wheelLock.current = now + 1100;
      manual(() => step(1));
    } else if (e.deltaY < -24 && atTop && index > 0) {
      wheelLock.current = now + 1100;
      manual(() => step(-1));
    }
  };

  /* Touch: horizontal swipe advances; vertical scroll stays inside the slide. */
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      manual(() => step(dx < 0 ? 1 : -1));
    }
  };

  /* In-page anchor links from the original sections (e.g. the hero's
     "Start a project" -> #hire) jump to the matching slide instead. */
  const onAnchorClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest?.(
      'a[href^="#"]',
    ) as HTMLAnchorElement | null;
    if (!a) return;
    const hash = a.getAttribute("href");
    if (!hash || hash === "#") return;
    const id = hash.slice(1);
    const map: Record<string, string> = {
      hero: "welcome",
      welcome: "welcome",
      about: "about",
      industries: "experience",
      experience: "experience",
      services: "services",
      agents: "agents",
      "agent-section": "agents",
      "agent-demo": "agents",
      projects: "projects",
      skills: "skills",
      certifications: "skills",
      certs: "skills",
      process: "process",
      faq: "process",
      hire: "hire",
    };
    const targetId = map[id];
    if (!targetId) return;
    const target = slides.findIndex((s) => s.id === targetId);
    if (target >= 0) {
      e.preventDefault();
      manual(() => goTo(target));
    }
  };

  const slide = slides[index];
  const progressFrom = `${(index / total) * 100}%`;
  const progressTo = `${((index + 1) / total) * 100}%`;

  return (
    <div
      className="flex h-[100dvh] flex-col overflow-hidden bg-white"
      onClickCapture={onAnchorClick}
    >
      {/* Header */}
      <header className="relative z-20 border-b border-gray-200 bg-white/95">
        <div className="flex h-14 items-center justify-between gap-4 px-4 md:px-8">
          <button
            type="button"
            onClick={() => manual(() => goTo(0))}
            className="flex items-baseline gap-3 text-left"
            aria-label="Back to the first slide"
          >
            <span className="text-[0.95rem] font-bold tracking-tight text-gray-900">
              {SITE.name}
            </span>
            <span className="hidden text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gray-400 md:inline">
              {SITE.tagline}
            </span>
          </button>

          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#0f766e] lg:hidden">
            {slide.label}
          </span>

          <nav
            aria-label="Slides"
            className="hidden items-center gap-1 lg:flex"
          >
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => manual(() => goTo(i))}
                aria-current={i === index ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition ${
                  i === index
                    ? "bg-[#f0fdfa] text-[#0f766e]"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Progress: completed portion + animated autoplay portion */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gray-100">
          <div
            className="absolute inset-y-0 left-0 bg-[#0f766e]/30"
            style={{ width: progressFrom }}
          />
          {playing ? (
            <div
              key={`p-${index}`}
              className="deck-progress-bar absolute inset-y-0 left-0 bg-[#0f766e]"
              style={
                {
                  "--from": progressFrom,
                  "--to": progressTo,
                } as React.CSSProperties
              }
            />
          ) : (
            <div
              className="absolute inset-y-0 left-0 bg-[#0f766e]"
              style={{ width: progressFrom }}
            />
          )}
        </div>
      </header>

      {/* Stage */}
      <main
        className="relative flex-1 overflow-hidden"
        onWheel={onWheel}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence custom={direction} initial={false}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
            role="group"
            aria-roledescription="slide"
            aria-label={slide.label}
          >
            <div
              ref={scrollerRef}
              className="deck-scroll h-full overflow-y-auto overscroll-contain"
            >
              <div className="deck-slide-active mx-auto flex min-h-full w-full max-w-7xl flex-col justify-center px-4 py-8 md:px-8 md:py-10">
                <div className="deck-stagger">{slide.content}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Edge arrows (desktop) */}
        <button
          type="button"
          onClick={() => manual(() => step(-1))}
          disabled={index === 0}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/85 text-gray-600 shadow-glass backdrop-blur transition hover:border-[#0f766e]/50 hover:text-[#0f766e] disabled:opacity-30 md:flex"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => manual(() => step(1))}
          disabled={index === total - 1}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/85 text-gray-600 shadow-glass backdrop-blur transition hover:border-[#0f766e]/50 hover:text-[#0f766e] disabled:opacity-30 md:flex"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </button>
      </main>

      {/* Controls */}
      <footer className="relative z-20 border-t border-gray-200 bg-white">
        <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause autoplay" : "Play autoplay"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f766e] text-white transition hover:bg-[#115e59]"
            >
              {playing ? (
                <Pause className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Play className="ml-0.5 h-4 w-4" strokeWidth={2} />
              )}
            </button>
            <span className="font-mono text-[0.72rem] font-medium tabular-nums text-gray-500">
              {index + 1} / {total}
            </span>
            <span className="hidden text-[0.72rem] text-gray-400 sm:inline">
              {playing ? "Playing — use arrows or swipe anytime" : "Paused"}
            </span>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide progress">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide: ${s.label}`}
                onClick={() => manual(() => goTo(i))}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-7 bg-[#0f766e]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => manual(() => step(-1))}
              disabled={index === 0}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition hover:border-[#0f766e]/50 hover:text-[#0f766e] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => manual(() => step(1))}
              disabled={index === total - 1}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition hover:border-[#0f766e]/50 hover:text-[#0f766e] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
