"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { SKILL_RADAR, TOOLS } from "@/lib/constants";

export function SkillsRadar() {
  return (
    <div className="glass-panel mx-auto h-[min(380px,52vw)] w-full max-w-xl p-4 md:h-[400px] md:p-6">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="52%" outerRadius="78%" data={[...SKILL_RADAR]}>
          <PolarGrid stroke="rgba(15,23,42,0.10)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#475569", fontSize: 11 }}
            tickLine={false}
          />
          <PolarRadiusAxis
            angle={38}
            domain={[0, 100]}
            tick={{ fill: "#94a3b8", fontSize: 9 }}
            tickCount={5}
            stroke="rgba(15,23,42,0.08)"
          />
          <Radar
            name="Proficiency"
            dataKey="value"
            stroke="#0f766e"
            strokeWidth={1.75}
            fill="#14b8a6"
            fillOpacity={0.18}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

const TOOL_GROUPS: { label: string; tools: string[] }[] = [
  { label: "Languages", tools: ["Python", "JavaScript"] },
  { label: "AI / ML", tools: ["TensorFlow", "Ollama", "LangChain"] },
  {
    label: "Cloud & DevOps",
    tools: ["AWS", "Docker", "Cloudflare", "Linux", "nginx"],
  },
  { label: "Data", tools: ["Databricks", "SQL"] },
  { label: "Web & Backend", tools: ["Flask", "Django"] },
  { label: "Automation & Tools", tools: ["n8n", "Git"] },
];

const chipClass =
  "rounded-md border border-gray-300 bg-white px-3 py-1.5 font-mono text-[0.72rem] font-medium text-gray-600 transition hover:border-[#0f766e]/50 hover:bg-[#f0fdfa] hover:text-[#115e59]";

export function ToolsStrip() {
  const grouped = new Set(TOOL_GROUPS.flatMap((g) => g.tools));
  const ungrouped = TOOLS.filter((t) => !grouped.has(t));

  return (
    <div className="mx-auto mt-8 w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
      <div className="flex flex-col gap-4">
        {TOOL_GROUPS.map((group) => (
          <div
            key={group.label}
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4"
          >
            <span className="w-36 shrink-0 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#0f766e]">
              {group.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.tools.map((t) => (
                <span key={t} className={chipClass}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
        {ungrouped.length > 0 && (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <span className="w-36 shrink-0 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#0f766e]">
              More
            </span>
            <div className="flex flex-wrap gap-2">
              {ungrouped.map((t) => (
                <span key={t} className={chipClass}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
