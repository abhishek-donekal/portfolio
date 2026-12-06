import Image from "next/image";
import { ArrowRight, Code2, Compass, Search, TrendingUp } from "lucide-react";

const PROCESS_IMAGE =
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop";

const STEPS = [
  {
    icon: Search,
    num: "01",
    title: "Analysis",
    desc: "I'll analyze your current systems, data, and business goals to find where AI and engineering effort will pay off.",
  },
  {
    icon: Compass,
    num: "02",
    title: "Strategy",
    desc: "I'll craft a roadmap — architecture, technology stack, and milestones — so scope and outcomes are clear before build starts.",
  },
  {
    icon: Code2,
    num: "03",
    title: "Develop",
    desc: "I'll implement the solution: agents, data pipelines, and applications, built and tested to production standard.",
  },
  {
    icon: TrendingUp,
    num: "04",
    title: "Results",
    desc: "I'll deliver to production, document the handoff, and measure the outcome against the goals set in analysis.",
  },
] as const;

export function Process() {
  return (
    <div>
      <div className="relative mb-12 aspect-[16/6] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-glass">
        <Image
          src={PROCESS_IMAGE}
          alt="Planning and strategy documents on a desk"
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <article
              key={step.num}
              className="relative rounded-2xl border border-gray-200 bg-white p-7 shadow-glass"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <span className="text-[1.7rem] font-extrabold leading-none text-gray-200">
                  {step.num}
                </span>
              </div>
              <h3 className="mt-5 text-[1.05rem] font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-gray-600">
                {step.desc}
              </p>
              {i < STEPS.length - 1 ? (
                <ArrowRight
                  className="absolute -right-4 top-1/2 z-[1] hidden h-5 w-5 -translate-y-1/2 text-[#0f766e] lg:block"
                  strokeWidth={2}
                  aria-hidden
                />
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
