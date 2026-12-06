import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CONTACT, SITE } from "@/lib/constants";
import profileAvatar from "@/public/profile.png";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-1 pb-12 pt-1 md:gap-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:pb-14">
        {/* Copy */}
        <div>
          <p className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
            <span className="h-[2px] w-10 bg-[#0f766e]" aria-hidden />
            AI &amp; Data Engineering — Miami, FL
          </p>

          <h1 className="mt-4 text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-gray-900">
            AI agents and data platforms, built to{" "}
            <span className="text-[#0f766e]">production standard.</span>
          </h1>

          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-gray-600 md:text-[1.08rem]">
            I help companies design, build, and ship intelligent systems —
            AI agents, generative AI, and cloud data pipelines that operate
            reliably at enterprise scale.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MagneticButton
              href="#hire"
              className="inline-flex items-center gap-2 rounded-[0.625rem] bg-[#0f766e] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#115e59]"
            >
              Start a project
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </MagneticButton>
            <MagneticButton
              href="#projects"
              className="rounded-[0.625rem] border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 transition hover:border-[#0f766e] hover:text-[#0f766e]"
            >
              View projects
            </MagneticButton>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 shadow-sm transition hover:border-[#0f766e]/50 hover:text-[#0f766e] hover:shadow-md"
            >
              <Github className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 shadow-sm transition hover:border-[#0f766e]/50 hover:text-[#0f766e] hover:shadow-md"
            >
              <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </a>
            <a
              href={CONTACT.gmailCompose}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 shadow-sm transition hover:border-[#0f766e]/50 hover:text-[#0f766e] hover:shadow-md"
            >
              <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-sm font-medium text-[#0f766e] underline decoration-[#99f6e4] underline-offset-4 transition hover:text-[#115e59] hover:decoration-[#0f766e]/60"
            >
              Download résumé (PDF)
            </a>
          </div>

          <p className="mt-6 border-t border-gray-200 pt-4 text-[0.85rem] leading-relaxed text-gray-500">
            Currently at{" "}
            <span className="font-semibold text-gray-700">
              Carnival Cruise Line
            </span>{" "}
            · Previously{" "}
            <span className="font-semibold text-gray-700">
              Qualex Consulting Services
            </span>{" "}
            · Florida International University
          </p>
        </div>

        {/* Profile strip (small screens — the visual column is hidden) */}
        <div className="flex items-center gap-3 md:hidden">
          <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gray-200">
            <Image
              src={profileAvatar}
              alt={`${SITE.name} — AI Agents Implementation Engineer`}
              fill
              sizes="44px"
              className="object-cover object-center"
            />
          </span>
          <span>
            <span className="block text-[0.92rem] font-bold leading-tight text-gray-900">
              {SITE.name}
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 text-[0.74rem] leading-tight text-gray-500">
              AI Agents Implementation Engineer · Miami, FL
            </span>
          </span>
        </div>

        {/* Visual */}
        <div className="relative mb-10 hidden md:block lg:mb-8">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-glass">
            <Image
              src={HERO_IMAGE}
              alt="Professionals collaborating on a technology project"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>

          {/* Profile card */}
          <div className="absolute -bottom-10 left-5 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 pr-6 shadow-glass md:left-8">
            <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-gray-200">
              <Image
                src={profileAvatar}
                alt={`${SITE.name} — AI Agents Implementation Engineer`}
                fill
                sizes="56px"
                className="object-cover object-center"
              />
            </span>
            <span>
              <span className="block text-[0.95rem] font-bold leading-tight text-gray-900">
                {SITE.name}
              </span>
              <span className="mt-0.5 block text-[0.78rem] leading-tight text-gray-500">
                AI Agents Implementation Engineer
              </span>
              <span className="mt-1.5 flex items-center gap-2 text-[0.72rem] font-medium text-gray-500">
                <MapPin className="h-3.5 w-3.5 text-[#0f766e]" strokeWidth={2} />
                Miami, FL
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to work
                </span>
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
