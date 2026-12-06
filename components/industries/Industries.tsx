import {
  Briefcase,
  Building,
  CalendarDays,
  Heart,
  Ship,
  ShoppingBag,
} from "lucide-react";

/**
 * Industries drawn from the work documented on this site:
 * enterprise roles (Carnival Cruise Line, Qualex Consulting Services)
 * and the shipped project portfolio.
 */
const INDUSTRIES = [
  {
    icon: Ship,
    title: "Hospitality & Travel",
    desc: "Enterprise AI and data platforms inside a major cruise operator — systems built for guest-facing scale and always-on operations.",
  },
  {
    icon: Briefcase,
    title: "Consulting & IT Services",
    desc: "Delivery experience within Qualex Consulting Services, a SAS-partner consultancy serving enterprise clients.",
  },
  {
    icon: Building,
    title: "Real Estate",
    desc: "Machine-learning analysis of Miami's housing market — models and visualisations that surface market signals for non-technical stakeholders.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-commerce",
    desc: "Production online stores and local-business sites — 3D product showcases, Stripe checkout, subscriptions, and local SEO.",
  },
  {
    icon: CalendarDays,
    title: "Events",
    desc: "Multi-page event company websites with partner content, polished branding, and production deployment.",
  },
  {
    icon: Heart,
    title: "Nonprofits & Social Impact",
    desc: "Cause-driven web applications focused on storytelling and calls to action — designed, built, and deployed live.",
  },
] as const;

export function Industries() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {INDUSTRIES.map((ind) => {
        const Icon = ind.icon;
        return (
          <article
            key={ind.title}
            className="rounded-2xl border border-gray-200 bg-white p-7 shadow-glass transition hover:border-[#0f766e]/40"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
              <Icon className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <h3 className="mt-5 text-[1.05rem] font-semibold text-gray-900">
              {ind.title}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-gray-600">
              {ind.desc}
            </p>
          </article>
        );
      })}
    </div>
  );
}
