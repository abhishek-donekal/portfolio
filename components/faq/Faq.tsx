"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { CONTACT } from "@/lib/constants";

const FAQ_IMAGE =
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1400&auto=format&fit=crop";

const FAQS = [
  {
    q: "What kinds of projects do you take on?",
    a: "AI agent systems, generative AI integrations, data engineering pipelines, and full-stack web applications — end to end, from architecture and build through deployment and handoff.",
  },
  {
    q: "Which industries have you worked in?",
    a: "Hospitality and travel at Carnival Cruise Line and consulting at Qualex Consulting Services, alongside shipped projects in real estate analytics, retail and e-commerce, events, and nonprofit technology.",
  },
  {
    q: "What does your process look like?",
    a: "Four steps: Analysis of your current systems and goals, a Strategy roadmap with architecture and milestones, Development to production standard, and delivery of measurable Results with documentation and handoff.",
  },
  {
    q: "Are you available for remote, hybrid, or on-site work?",
    a: "Yes — I'm based in Miami, FL and open to on-site, hybrid, and remote engagements, for both full-time roles and project work.",
  },
  {
    q: "How do we start?",
    a: `Reach out by email at ${CONTACT.email} or by phone at ${CONTACT.phoneDisplay}. We'll scope the work together and agree on clear next steps before anything is built.`,
  },
] as const;

function FaqItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-glass">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
      >
        <span className="text-[0.93rem] font-semibold text-gray-900">{q}</span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f0fdfa] text-[#0f766e]">
          {open ? (
            <Minus className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Plus className="h-4 w-4" strokeWidth={2} />
          )}
        </span>
      </button>
      {open ? (
        <p className="px-5 pb-4 text-[0.87rem] leading-relaxed text-gray-600">
          {a}
        </p>
      ) : null}
    </div>
  );
}

export function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
      <div className="relative hidden min-h-[280px] overflow-hidden rounded-2xl border border-gray-200 shadow-glass lg:block">
        <Image
          src={FAQ_IMAGE}
          alt="A working session reviewing plans and results"
          fill
          sizes="(max-width: 1024px) 100vw, 500px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-3">
        {FAQS.map((f, i) => (
          <FaqItem
            key={f.q}
            q={f.q}
            a={f.a}
            open={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
          />
        ))}
      </div>
    </div>
  );
}
