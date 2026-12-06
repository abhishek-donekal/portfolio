import { MagneticButton } from "@/components/ui/MagneticButton";
import { CONTACT } from "@/lib/constants";

export function Hire() {
  return (
    <div className="glass-panel relative overflow-hidden rounded-[18px] border-[#ff7a59]/25 p-8 text-center shadow-[0_0_60px_-24px_rgba(255,107,74,0.35)] md:p-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_58%_at_45%_-15%,rgba(255,107,74,0.12),transparent_52%),radial-gradient(ellipse_55%_50%_at_90%_100%,rgba(45,212,191,0.08),transparent_48%),radial-gradient(ellipse_40%_40%_at_10%_85%,rgba(255,184,76,0.07),transparent_45%)]"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto max-w-2xl">
        <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#ff8a5c]">
          Available for projects &amp; roles
        </p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 md:text-[2rem]">
          Let&apos;s build something great together
        </h3>
        <p className="mx-auto mt-4 max-w-lg text-[0.95rem] leading-relaxed text-gray-600">
          Need an AI engineer, data platform, or custom agent system?
          I offer end-to-end services from architecture to deployment —
          remote, hybrid, or Miami on-site.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton
            href="#services"
            className="rounded-full bg-gradient-to-r from-[#ff5f6d] via-[#ff8a4c] to-[#ffc371] px-7 py-3 text-sm font-semibold text-[#1a0b06] shadow-[0_14px_36px_-12px_rgba(255,107,74,0.65)] transition hover:brightness-110"
          >
            View my services
          </MagneticButton>
          <MagneticButton
            href={CONTACT.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gray-200 bg-gray-50 px-7 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
          >
            Get in touch
          </MagneticButton>
          <MagneticButton
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gray-200 bg-transparent px-7 py-3 text-sm font-semibold text-gray-500 transition hover:border-gray-400 hover:text-gray-900"
          >
            LinkedIn
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
