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
    <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
      {INDUSTRIES.map((ind) => {
        const Icon = ind.icon;
        return (
          <article
            key={ind.title}
            className="rounded-2xl border border-gray-200 bg-white p-4 shadow-glass transition hover:border-[#0f766e]/40 md:p-5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <h3 className="mt-3 text-[0.95rem] font-semibold text-gray-900 md:text-[1.02rem]">
              {ind.title}
            </h3>
            <p className="mt-1.5 hidden text-[0.85rem] leading-relaxed text-gray-600 sm:block">
              {ind.desc}
            </p>
          </article>
        );
      })}
    </div>
  );
}
