import { ArrowDown } from "lucide-react";

/**
 * Chapter header: a big ghost chapter number with the chapter title, so
 * each stage of the journey reads as its own distinct screen.
 */
export function ChapterHeader({
  num,
  title,
  line,
}: {
  num: string;
  title: string;
  line?: string;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-end gap-5">
        <span
          aria-hidden
          className="select-none text-[clamp(4rem,9vw,6.5rem)] font-extrabold leading-[0.82] tracking-tight text-[#0f766e]/10"
        >
          {num}
        </span>
        <div className="pb-1.5">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
            Chapter {num}
          </p>
          <h2 className="mt-1 text-[clamp(1.6rem,3.4vw,2.3rem)] font-bold leading-tight tracking-[-0.02em] text-gray-900">
            {title}
          </h2>
          {line ? (
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-gray-500">
              {line}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-7 flex" aria-hidden>
        <span className="h-[2px] w-16 bg-[#0f766e]" />
        <span className="h-[2px] flex-1 bg-gray-200" />
      </div>
    </div>
  );
}

/**
 * Continue cue: the guided step at the end of each chapter. It smooth-
 * scrolls to the next chapter; visitors can also just keep scrolling.
 */
export function ContinueCue({
  href,
  nextNum,
  nextTitle,
}: {
  href: string;
  nextNum: string;
  nextTitle: string;
}) {
  return (
    <div className="flex justify-center px-6 pb-16 pt-2">
      <a
        href={href}
        className="group inline-flex items-center gap-3 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 shadow-sm transition hover:border-[#0f766e] hover:text-[#0f766e]"
      >
        Continue — Chapter {nextNum}: {nextTitle}
        <ArrowDown
          className="h-4 w-4 animate-bounce text-[#0f766e]"
          strokeWidth={2}
        />
      </a>
    </div>
  );
}
