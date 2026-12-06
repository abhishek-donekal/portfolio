import { MagneticButton } from "@/components/ui/MagneticButton";
import { CONTACT } from "@/lib/constants";

export function Hire() {
  return (
    <div className="glass-panel relative overflow-hidden rounded-[18px] p-8 text-center md:p-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_0%,rgba(20,184,166,0.08),transparent_70%)]"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto max-w-2xl">
        <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#0f766e]">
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
            className="rounded-[0.625rem] bg-[#0f766e] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#115e59]"
          >
            View my services
          </MagneticButton>
          <MagneticButton
            href={CONTACT.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[0.625rem] border border-gray-300 bg-white px-7 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#0f766e] hover:text-[#0f766e]"
          >
            Get in touch
          </MagneticButton>
          <MagneticButton
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[0.625rem] px-7 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            LinkedIn
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
