import { ArrowRight, Code2, Compass, Search, TrendingUp } from "lucide-react";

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

      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <article
              key={step.num}
              className="relative rounded-2xl border border-gray-200 bg-white p-4 shadow-glass md:p-5"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="text-[1.35rem] font-extrabold leading-none text-gray-200">
                  {step.num}
                </span>
              </div>
              <h3 className="mt-3 text-[0.98rem] font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-1.5 hidden text-[0.84rem] leading-relaxed text-gray-600 sm:block">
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
