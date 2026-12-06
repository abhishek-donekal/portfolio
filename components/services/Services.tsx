import {
  BarChart2,
  Bot,
  Brain,
  Briefcase,
  Cloud,
  Code2,
  Database,
  Globe,
  Headphones,
  Megaphone,
  Search,
  Server,
  Shield,
  Smartphone,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/constants";

const icons: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  bot: Bot,
  megaphone: Megaphone,
  brain: Brain,
  workflow: Workflow,
  globe: Globe,
  zap: Zap,
  smartphone: Smartphone,
  code: Code2,
  cloud: Cloud,
  server: Server,
  database: Database,
  shield: Shield,
  "bar-chart": BarChart2,
  briefcase: Briefcase,
  search: Search,
  headphones: Headphones,
  "trending-up": TrendingUp,
};

export function Services() {
  return (
    <div className="flex flex-col gap-8">
      {SERVICE_CATEGORIES.map((cat) => (
        <section
          key={cat.key}
          className="rounded-2xl border border-gray-200 bg-white p-5 shadow-glass md:p-6"
        >
          {/* Category header */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#0f766e]" />
            <span className="rounded-full border border-[#99f6e4] bg-[#f0fdfa] px-3.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#115e59]">
              {cat.label}
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Compact service rows */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {cat.items.map((s) => {
              const Icon = icons[s.icon] ?? Bot;
              return (
                <div key={s.name} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f0fdfa] text-[#0f766e]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[0.92rem] font-semibold leading-snug text-gray-900">
                      {s.name}
                    </h3>
                    <p className="mt-0.5 text-[0.82rem] leading-relaxed text-gray-600">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/**
 * Deck version of the services slide: one compact panel per category with
 * service names only (no descriptions), so all four categories fit a
 * single viewport alongside the slide heading.
 */
export function ServicesCompact() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICE_CATEGORIES.map((cat) => (
        <section
          key={cat.key}
          className="rounded-2xl border border-gray-200 bg-white p-4 shadow-glass md:p-5"
        >
          <div className="mb-3.5 flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#0f766e]" />
            <span className="rounded-full border border-[#99f6e4] bg-[#f0fdfa] px-2.5 py-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-[#115e59]">
              {cat.label}
            </span>
          </div>
          <ul className="flex flex-col gap-2.5">
            {cat.items.map((s) => {
              const Icon = icons[s.icon] ?? Bot;
              return (
                <li key={s.name} className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#f0fdfa] text-[#0f766e]">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <span className="text-[0.84rem] font-medium leading-snug text-gray-800">
                    {s.name}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
