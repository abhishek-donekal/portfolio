import type { SectionAccent } from "@/lib/section-accents";

const STYLES: Record<
  SectionAccent,
  { num: string; lineFrom: string; lineVia?: string }
> = {
  emerald: {
    num: "text-emerald-400",
    lineFrom: "from-emerald-400/50",
    lineVia: "via-teal-400/20",
  },
  cyan: {
    num: "text-teal-300",
    lineFrom: "from-teal-300/50",
    lineVia: "via-emerald-400/15",
  },
  violet: {
    num: "text-[#ff8a5c]",
    lineFrom: "from-[#ff7a59]/50",
    lineVia: "via-[#ffb84c]/20",
  },
  amber: {
    num: "text-amber-400",
    lineFrom: "from-amber-400/55",
    lineVia: "via-orange-400/20",
  },
  rose: {
    num: "text-rose-400",
    lineFrom: "from-rose-400/50",
    lineVia: "via-pink-400/15",
  },
  sky: {
    num: "text-sky-400",
    lineFrom: "from-sky-400/50",
    lineVia: "via-indigo-400/20",
  },
};

export function SectionTitle({
  num,
  title,
  accent = "emerald",
}: {
  num: string;
  title: string;
  accent?: SectionAccent;
}) {
  const s = STYLES[accent];
  return (
    <div className="mb-12 flex items-center gap-4">
      <span
        className={`font-mono text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${s.num}`}
      >
        {num}
      </span>
      <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-gray-900">
        {title}
      </h2>
      <div
        className={`h-px min-w-[2rem] flex-1 bg-gradient-to-r ${s.lineFrom} ${s.lineVia ?? ""} to-transparent`}
      />
    </div>
  );
}
