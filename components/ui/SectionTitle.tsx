import type { SectionAccent } from "@/lib/section-accents";

const STYLES: Record<
  SectionAccent,
  { num: string; lineFrom: string; lineVia?: string }
> = {
  emerald: { num: "text-[#0f766e]", lineFrom: "from-[#0f766e]/40", lineVia: "via-[#0f766e]/10" },
  cyan: { num: "text-[#0f766e]", lineFrom: "from-[#0f766e]/40", lineVia: "via-[#0f766e]/10" },
  violet: { num: "text-[#0f766e]", lineFrom: "from-[#0f766e]/40", lineVia: "via-[#0f766e]/10" },
  amber: { num: "text-[#0f766e]", lineFrom: "from-[#0f766e]/40", lineVia: "via-[#0f766e]/10" },
  rose: { num: "text-[#0f766e]", lineFrom: "from-[#0f766e]/40", lineVia: "via-[#0f766e]/10" },
  sky: { num: "text-[#0f766e]", lineFrom: "from-[#0f766e]/40", lineVia: "via-[#0f766e]/10" },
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
