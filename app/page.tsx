import { Hero } from "@/components/hero/Hero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AboutText, AboutVisual } from "@/components/about/AboutTerminal";
import { Industries } from "@/components/industries/Industries";
import { Services } from "@/components/services/Services";
import { StatsBand } from "@/components/stats/StatsBand";
import { AgentsGrid } from "@/components/agents/AgentsGrid";
import { SkillsRadarDynamic } from "@/components/skills/SkillsRadarDynamic";
import { ToolsStrip } from "@/components/skills/SkillsRadar";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { Process } from "@/components/process/Process";
import { Certifications } from "@/components/certifications/Certifications";
import { Faq } from "@/components/faq/Faq";
import { Hire } from "@/components/hire/Hire";
import { LiveAgentTerminal } from "@/components/agent/LiveAgentTerminal";
import { Footer } from "@/components/footer/Footer";
import { SlideDeck, type DeckSlide } from "@/components/deck/SlideDeck";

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
    <div className="mx-auto mb-10 w-full max-w-6xl">
      <SectionTitle eyebrow={eyebrow} title={title} lede={lede} />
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
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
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
          <div className="mx-auto mt-10 w-full max-w-6xl overflow-hidden rounded-2xl border border-gray-200">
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
          <Services />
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
          <ProjectsGrid />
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
          <SkillsRadarDynamic />
          <ToolsStrip />
          <div className="mt-14">
            <SlideHead
              eyebrow="Certifications"
              title="Certified across the major clouds"
              lede="Active certifications from AWS, Google Cloud, Microsoft, Oracle, and Databricks — verifiable on Credly."
            />
            <Certifications />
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
          <div className="mt-16">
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
          <div className="mt-12">
            <Footer />
          </div>
        </div>
      ),
    },
  ];

  return <SlideDeck slides={slides} />;
}
