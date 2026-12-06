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
    <div className="flex flex-col gap-16">
      {SERVICE_CATEGORIES.map((cat) => (
        <div key={cat.key}>
          {/* Category header */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#0f766e]" />
            <span className="rounded-full border border-[#99f6e4] bg-[#f0fdfa] px-3.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#115e59]">
              {cat.label}
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Service cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((s) => {
              const Icon = icons[s.icon] ?? Bot;
              return (
                <article
                  key={s.name}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-glass transition hover:border-[#0f766e]/40"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
                    <Icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 text-[1rem] font-semibold leading-snug text-gray-900">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-gray-600">
                    {s.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
