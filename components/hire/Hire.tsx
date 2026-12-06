import Image from "next/image";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CONTACT } from "@/lib/constants";

const CTA_IMAGE =
  "https://images.unsplash.com/photo-1535498730771-e735b998cd64?q=80&w=1400&auto=format&fit=crop";

export function Hire() {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-glass lg:grid-cols-2">
      <div className="relative hidden min-h-[200px] lg:block">
        <Image
          src={CTA_IMAGE}
          alt="The Miami skyline"
          fill
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center p-6 md:p-9">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
          Available for projects &amp; roles
        </p>
        <h3 className="mt-3 text-[clamp(1.55rem,3vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.02em] text-gray-900">
          Need a solution? Let&apos;s talk.
        </h3>
        <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-gray-600">
          Need an AI engineer, a data platform, or a custom agent system?
          I offer end-to-end services from architecture to deployment —
          remote, hybrid, or on-site in Miami.
        </p>

        <div className="mt-5 flex flex-col gap-2 text-[0.92rem] text-gray-600">
          <a
            href={`tel:${CONTACT.phoneTel}`}
            className="inline-flex items-center gap-2.5 font-medium transition hover:text-[#0f766e]"
          >
            <Phone className="h-4 w-4 text-[#0f766e]" strokeWidth={1.8} />
            {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 font-medium transition hover:text-[#0f766e]"
          >
            <Mail className="h-4 w-4 text-[#0f766e]" strokeWidth={1.8} />
            {CONTACT.email}
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <MagneticButton
            href={CONTACT.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[0.625rem] bg-[#0f766e] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#115e59]"
          >
            Get in touch
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </MagneticButton>
          <MagneticButton
            href="#services"
            className="rounded-[0.625rem] border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 transition hover:border-[#0f766e] hover:text-[#0f766e]"
          >
            View services
          </MagneticButton>
          <MagneticButton
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[0.625rem] px-5 py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            LinkedIn
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
