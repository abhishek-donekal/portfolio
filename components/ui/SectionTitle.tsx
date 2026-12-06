export function SectionTitle({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="mb-12 max-w-3xl md:mb-14">
      <p className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
        <span className="h-[2px] w-10 bg-[#0f766e]" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em] text-gray-900">
        {title}
      </h2>
      {lede ? (
        <p className="mt-4 text-[1.05rem] leading-relaxed text-gray-600 md:text-lg">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
