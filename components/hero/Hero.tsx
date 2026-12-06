"use client";

import type { ReactNode } from "react";
import { ArrowRight, Github, Linkedin, Mail, Mouse } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  CONTACT,
  HERO_STATS,
  HERO_INTRO,
  HERO_ROLE_BADGE,
  SITE,
} from "@/lib/constants";
import { HeroTechBg } from "./HeroTechBg";
import { ProfileOrb } from "./ProfileOrb";
import { StatCounters } from "./StatCounters";
import { Typewriter } from "./Typewriter";

const SOCIAL_RING: Record<
  "github" | "linkedin" | "email",
  string
> = {
  github: "hover:border-[#0f766e]/50 hover:text-[#0f766e]",
  linkedin: "hover:border-[#0f766e]/50 hover:text-[#0f766e]",
  email: "hover:border-[#0f766e]/50 hover:text-[#0f766e]",
};

function SocialChip({
  href,
  label,
  children,
  network,
}: {
  href: string;
  label: string;
  children: ReactNode;
  network: keyof typeof SOCIAL_RING;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 shadow-sm transition hover:shadow-md ${SOCIAL_RING[network]}`}
    >
      {children}
    </a>
  );
}

export function Hero() {
  const first = SITE.name.split(" ")[0] ?? SITE.name;
  const rest = SITE.name.split(" ").slice(1).join(" ");

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-midnight px-5 pb-28 pt-[4.5rem] md:px-10 md:pb-32 md:pt-[5.25rem]"
    >
      <div className="hero-backdrop pointer-events-none absolute inset-0 z-0" aria-hidden />
      <HeroTechBg />

      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-transparent to-white/70"
        aria-hidden
      />

      <div className="relative z-[10] mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        {/* Left column */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] shadow-sm md:text-[0.72rem]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]" aria-hidden />
            <span className="grad-text font-semibold">{HERO_ROLE_BADGE}</span>
          </span>

          <h1 className="font-bold tracking-tight text-gray-900">
            <span className="block text-[clamp(1.35rem,4vw,1.85rem)] font-medium text-gray-500">
              Hi, I&apos;m
            </span>
            <span className="mt-2 block text-[clamp(2.6rem,7.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]">
              <span className="grad-text">{first}</span>
              {rest ? (
                <>
                  <br />
                  <span className="text-gray-900">
                    {rest}
                  </span>
                </>
              ) : null}
            </span>
            <span className="mt-3 block font-mono text-[clamp(0.75rem,1.8vw,1rem)] font-normal tracking-[0.12em] text-gray-400">
              aka{" "}
              <span className="grad-text font-semibold">Duryo</span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-[1rem] leading-relaxed text-gray-600 md:text-[1.1rem] lg:mx-0">
            {HERO_INTRO}
          </p>

          <div className="mt-4 min-h-[1.5rem] font-mono text-[0.8rem] font-medium text-[#0f766e] md:text-[0.85rem]">
            <Typewriter />
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-[0.625rem] bg-[#0f766e] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#115e59]"
            >
              View projects
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </MagneticButton>
            <MagneticButton
              href="#hire"
              className="rounded-[0.625rem] border border-gray-300 bg-white px-7 py-3 text-sm font-semibold text-gray-900 transition hover:border-[#0f766e] hover:text-[#0f766e]"
            >
              Contact me
            </MagneticButton>
          </div>

          <div className="mt-12 w-full max-w-lg lg:max-w-none">
            <StatCounters stats={[...HERO_STATS]} />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <SocialChip href={CONTACT.github} label="GitHub" network="github">
              <Github className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </SocialChip>
            <SocialChip href={CONTACT.linkedin} label="LinkedIn" network="linkedin">
              <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </SocialChip>
            <SocialChip href={CONTACT.gmailCompose} label="Email" network="email">
              <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </SocialChip>
          </div>

          <p className="mt-8 font-mono text-[0.7rem] text-gray-500">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0f766e] underline decoration-[#99f6e4] underline-offset-4 transition hover:text-[#115e59] hover:decoration-[#0f766e]/60"
            >
              Download résumé (PDF)
            </a>
          </p>
        </div>

        {/* Right column — portrait */}
        <div className="relative flex justify-center lg:justify-end lg:pr-4">
          <ProfileOrb />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 z-[10] flex -translate-x-1/2 flex-col items-center gap-2 text-gray-400">
        <Mouse className="h-8 w-8 opacity-70" strokeWidth={1.25} aria-hidden />
        <span className="text-[0.65rem] uppercase tracking-[0.22em]">Scroll</span>
      </div>
    </section>
  );
}
