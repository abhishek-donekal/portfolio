import { Hero } from "@/components/hero/Hero";
import { AboutText, AboutVisual } from "@/components/about/AboutTerminal";
import { Industries } from "@/components/industries/Industries";
import { ServicesCompact } from "@/components/services/Services";
import { StatsBand } from "@/components/stats/StatsBand";
import { AgentsGrid } from "@/components/agents/AgentsGrid";
import { SkillsRadarDynamic } from "@/components/skills/SkillsRadarDynamic";
import { ToolsStrip } from "@/components/skills/SkillsRadar";
import { ProjectsFeatured } from "@/components/projects/ProjectsGrid";
import { Process } from "@/components/process/Process";
import { CertificationsCompact } from "@/components/certifications/Certifications";
import { Faq } from "@/components/faq/Faq";
import { Hire } from "@/components/hire/Hire";
import { LiveAgentTerminal } from "@/components/agent/LiveAgentTerminal";
import { Footer } from "@/components/footer/Footer";
import { SlideDeck, type DeckSlide } from "@/components/deck/SlideDeck";

/**
 * Compact slide heading — sized so every slide fits exactly one viewport.
 * The lede shows on md+ screens only; on small screens the heading alone
 * introduces the slide.
 */
function SlideHead({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="mb-5 md:mb-6">
      <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
        <span className="h-[2px] w-8 bg-[#0f766e]" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-2.5 text-[clamp(1.45rem,3vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.02em] text-gray-900">
        {title}
      </h2>
      {lede ? (
        <p className="mt-2 hidden max-w-3xl text-[0.95rem] leading-relaxed text-gray-600 md:block">
          {lede}
        </p>
      ) : null}
    </div>
  );
}

export default function Home() {
  const slides: DeckSlide[] = [
    {
      id: "welcome",
      label: "Welcome",
      content: <Hero />,
    },
    {
      id: "about",
      label: "About",
      content: (
        <div className="mx-auto w-full max-w-6xl">
          <SlideHead
            eyebrow="About"
            title="Engineering that holds up in production"
            lede="Applied machine learning, AI agents, and full-stack engineering — delivered for enterprise teams and shipped products alike."
          />
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10">
            <AboutVisual />
            <AboutText />
          </div>
        </div>
      ),
    },
    {
      id: "experience",
      label: "Experience",
      content: (
        <div className="w-full">
          <SlideHead
            eyebrow="Industries served"
            title="Industry expertise across diverse sectors"
            lede="From enterprise hospitality platforms to local-business websites, the work adapts to the sector — the production standard doesn't change."
          />
          <div className="mx-auto w-full max-w-6xl">
            <Industries />
          </div>
          <div className="mx-auto mt-5 w-full max-w-6xl overflow-hidden rounded-2xl border border-gray-200">
            <StatsBand />
          </div>
        </div>
      ),
    },
    {
      id: "services",
      label: "Services",
      content: (
        <div className="mx-auto w-full max-w-6xl">
          <SlideHead
            eyebrow="Our services"
            title="Comprehensive services, end to end"
            lede="An effective combination of domain knowledge, efficient process, and deep technology expertise — from the first AI agent to full cloud infrastructure."
          />
          <ServicesCompact />
        </div>
      ),
    },
    {
      id: "agents",
      label: "AI Agents",
      content: (
        <div className="mx-auto w-full max-w-6xl">
          <SlideHead
            eyebrow="Agent capabilities"
            title="AI agent systems, engineered properly"
            lede="Six capability areas that cover the full agent stack — orchestration, automation, infrastructure, models, APIs, and self-hosted deployment."
          />
          <AgentsGrid />
          <LiveAgentTerminal />
        </div>
      ),
    },
    {
      id: "projects",
      label: "Projects",
      content: (
        <div className="mx-auto w-full max-w-7xl">
          <SlideHead
            eyebrow="Selected work"
            title="Projects delivered, products live"
            lede="Real systems in production — AI products, data studies, and web platforms, most of them live and linked below."
          />
          <ProjectsFeatured />
        </div>
      ),
    },
    {
      id: "skills",
      label: "Skills & Certs",
      content: (
        <div className="mx-auto w-full max-w-6xl">
          <SlideHead
            eyebrow="Skills & tools"
            title="A proven technical toolkit"
            lede="The platforms and tools behind the work — measured by what has shipped, not by what's trending."
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-8">
            <div>
              <div className="hidden md:block">
                <SkillsRadarDynamic />
              </div>
              <ToolsStrip />
            </div>
            <div>
              <p className="mb-3 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
                <span className="h-[2px] w-8 bg-[#0f766e]" aria-hidden />
                Certifications
              </p>
              <CertificationsCompact />
              <p className="mt-3 hidden text-[0.82rem] leading-relaxed text-gray-500 md:block">
                Active certifications from AWS, Google Cloud, Microsoft,
                Oracle, and Databricks — verifiable on Credly.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "process",
      label: "Process & FAQ",
      content: (
        <div className="mx-auto w-full max-w-6xl">
          <SlideHead
            eyebrow="Professional services"
            title="Roadmap to success"
            lede="Every engagement follows the same four-step process, so you always know what happens next."
          />
          <Process />
          <div className="mt-6 md:mt-8">
            <SlideHead
              eyebrow="FAQ"
              title="How can I help you?"
              lede="The questions clients and employers ask most — answered straight."
            />
            <Faq />
          </div>
        </div>
      ),
    },
    {
      id: "hire",
      label: "Work With Me",
      content: (
        <div className="w-full">
          <div className="mx-auto w-full max-w-6xl">
            <SlideHead eyebrow="Work with me" title="Let's build something great together" />
            <Hire />
          </div>
          <div className="mt-5">
            <Footer />
          </div>
        </div>
      ),
    },
  ];

  return <SlideDeck slides={slides} />;
}
