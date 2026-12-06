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

const categoryStyle: Record<string, { border: string; iconBg: string; iconText: string; badge: string; badgeText: string; dot: string }> = {
  ai:       { border: "border-[#ff7a59]/25 hover:border-[#ff7a59]/50", iconBg: "bg-[#ff7a59]/10",  iconText: "text-[#ff8a5c]", badge: "bg-[#ff7a59]/10  border-[#ff7a59]/25", badgeText: "text-[#ff8a5c]", dot: "bg-[#ff7a59]" },
  web:      { border: "border-teal-300/25   hover:border-teal-300/50",   iconBg: "bg-teal-400/10",    iconText: "text-teal-300",   badge: "bg-teal-400/10    border-teal-300/25",   badgeText: "text-teal-300",   dot: "bg-teal-400"   },
  infra:    { border: "border-emerald-300/25 hover:border-emerald-300/50", iconBg: "bg-emerald-400/10", iconText: "text-emerald-300", badge: "bg-emerald-400/10 border-emerald-300/25", badgeText: "text-emerald-300", dot: "bg-emerald-400" },
  business: { border: "border-amber-300/25  hover:border-amber-300/50",  iconBg: "bg-amber-400/10",   iconText: "text-amber-300",  badge: "bg-amber-400/10   border-amber-300/25",  badgeText: "text-amber-300",  dot: "bg-amber-400"  },
};

export function Services() {
  return (
    <div className="flex flex-col gap-14">
      {SERVICE_CATEGORIES.map((cat) => {
        const style = categoryStyle[cat.key];
        return (
          <div key={cat.key}>
            {/* Category header */}
            <div className="mb-6 flex items-center gap-3">
              <span className={`h-2 w-2 rounded-full ${style.dot}`} />
              <span className={`rounded-full border px-3 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-widest ${style.badge} ${style.badgeText}`}>
                {cat.label}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent" />
            </div>

            {/* Service cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cat.items.map((s) => {
                const Icon = icons[s.icon] ?? Bot;
                return (
                  <article
                    key={s.name}
                    className={`glass-panel rounded-[18px] border p-5 transition-all duration-200 hover:shadow-glow ${style.border}`}
                  >
                    <div className="glass-inner flex flex-col gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${style.border} ${style.iconBg} ${style.iconText}`}>
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3 className="text-[0.92rem] font-semibold leading-snug text-gray-900">
                          {s.name}
                        </h3>
                        <p className="mt-1.5 text-[0.8rem] leading-relaxed text-gray-500">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
