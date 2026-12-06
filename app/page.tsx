import { Nav } from "@/components/nav/Nav";
import { Hero } from "@/components/hero/Hero";
import { SectionShell } from "@/components/ui/SectionShell";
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
import { JourneyChrome } from "@/components/journey/JourneyChrome";
import {
  ChapterHeader,
  ContinueCue,
} from "@/components/journey/ChapterBits";

const SECTION =
  "scroll-mt-[72px] px-6 py-20 md:px-10 md:py-24";

const SECTION_TIGHT =
  "scroll-mt-[72px] px-6 py-14 md:px-10 md:py-16";

const CHAPTER = "scroll-mt-[58px]";

export default function Home() {
  return (
    <>
      <Nav />
      <JourneyChrome />
      <main>
        {/* ── Chapter 01 — Who I am ─────────────────────────────── */}
        <div id="chapter-1" className={CHAPTER}>
          <Hero />

          <SectionShell id="about" className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <SectionTitle
                eyebrow="About"
                title="Engineering that holds up in production"
                lede="Applied machine learning, AI agents, and full-stack engineering — delivered for enterprise teams and shipped products alike."
              />
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
                <AboutVisual />
                <AboutText />
              </div>
            </div>
          </SectionShell>

          <ContinueCue
            href="#chapter-2"
            nextNum="02"
            nextTitle="Where I've worked"
          />
        </div>

        {/* ── Chapter 02 — Where I've worked ────────────────────── */}
        <div id="chapter-2" className={`${CHAPTER} bg-gray-50`}>
          <SectionShell id="industries" className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <ChapterHeader
                num="02"
                title="Where I've worked"
                line="The employers and sectors behind the work."
              />
              <SectionTitle
                eyebrow="Industries served"
                title="Industry expertise across diverse sectors"
                lede="From enterprise hospitality platforms to local-business websites, the work adapts to the sector — the production standard doesn't change."
              />
              <Industries />
            </div>
          </SectionShell>

          <StatsBand />

          <ContinueCue
            href="#chapter-3"
            nextNum="03"
            nextTitle="What I build"
          />
        </div>

        {/* ── Chapter 03 — What I build ─────────────────────────── */}
        <div id="chapter-3" className={CHAPTER}>
          <SectionShell id="services" className={SECTION_TIGHT}>
            <div className="mx-auto max-w-6xl">
              <ChapterHeader
                num="03"
                title="What I build"
                line="Services and agent systems, end to end."
              />
              <SectionTitle
                eyebrow="Our services"
                title="Comprehensive services, end to end"
                lede="An effective combination of domain knowledge, efficient process, and deep technology expertise — from the first AI agent to full cloud infrastructure."
              />
              <Services />
            </div>
          </SectionShell>

          <SectionShell id="agent-section" className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <SectionTitle
                eyebrow="Agent capabilities"
                title="AI agent systems, engineered properly"
                lede="Six capability areas that cover the full agent stack — orchestration, automation, infrastructure, models, APIs, and self-hosted deployment."
              />
              <AgentsGrid />
            </div>
          </SectionShell>

          <ContinueCue
            href="#chapter-4"
            nextNum="04"
            nextTitle="The work"
          />
        </div>

        {/* ── Chapter 04 — The work ─────────────────────────────── */}
        <div id="chapter-4" className={`${CHAPTER} bg-gray-50`}>
          <SectionShell id="projects" className={SECTION_TIGHT}>
            <div className="mx-auto max-w-7xl">
              <ChapterHeader
                num="04"
                title="The work"
                line="Real systems, shipped and in production."
              />
              <SectionTitle
                eyebrow="Selected work"
                title="Projects delivered, products live"
                lede="Real systems in production — AI products, data studies, and web platforms, most of them live and linked below."
              />
              <ProjectsGrid />
            </div>
          </SectionShell>

          <ContinueCue
            href="#chapter-5"
            nextNum="05"
            nextTitle="Proof"
          />
        </div>

        {/* ── Chapter 05 — Proof ────────────────────────────────── */}
        <div id="chapter-5" className={CHAPTER}>
          <SectionShell id="skills" className={SECTION_TIGHT}>
            <div className="mx-auto max-w-6xl">
              <ChapterHeader
                num="05"
                title="Proof"
                line="The toolkit and the credentials behind the work."
              />
              <SectionTitle
                eyebrow="Skills & tools"
                title="A proven technical toolkit"
                lede="The platforms and tools behind the work — measured by what has shipped, not by what's trending."
              />
              <SkillsRadarDynamic />
              <ToolsStrip />
            </div>
          </SectionShell>

          <SectionShell id="certifications" className={SECTION_TIGHT}>
            <div className="mx-auto max-w-6xl">
              <SectionTitle
                eyebrow="Certifications"
                title="Certified across the major clouds"
                lede="Active certifications from AWS, Google Cloud, Microsoft, Oracle, and Databricks — verifiable on Credly."
              />
              <Certifications />
            </div>
          </SectionShell>

          <ContinueCue
            href="#chapter-6"
            nextNum="06"
            nextTitle="How I work"
          />
        </div>

        {/* ── Chapter 06 — How I work ───────────────────────────── */}
        <div id="chapter-6" className={`${CHAPTER} bg-gray-50`}>
          <SectionShell id="process" className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <ChapterHeader
                num="06"
                title="How I work"
                line="The process every engagement follows."
              />
              <SectionTitle
                eyebrow="Professional services"
                title="Roadmap to success"
                lede="Every engagement follows the same four-step process, so you always know what happens next."
              />
              <Process />
            </div>
          </SectionShell>

          <SectionShell id="faq" className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <SectionTitle
                eyebrow="FAQ"
                title="How can I help you?"
                lede="The questions clients and employers ask most — answered straight."
              />
              <Faq />
            </div>
          </SectionShell>

          <ContinueCue
            href="#chapter-7"
            nextNum="07"
            nextTitle="Start a project"
          />
        </div>

        {/* ── Chapter 07 — Start a project ──────────────────────── */}
        <div id="chapter-7" className={CHAPTER}>
          <SectionShell id="hire" className={SECTION}>
            <div className="mx-auto max-w-6xl">
              <ChapterHeader
                num="07"
                title="Start a project"
                line="The last step of the journey is a conversation."
              />
              <SectionTitle
                eyebrow="Work with me"
                title="Let's build something great together"
              />
              <Hire />
            </div>
          </SectionShell>

          <LiveAgentTerminal />
          <Footer />
        </div>
      </main>
    </>
  );
}
