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

const TOOL_RING = [
  "hover:border-[#0f766e]/50 hover:bg-[#f0fdfa] hover:text-[#115e59]",
  "hover:border-[#0f766e]/50 hover:bg-[#f0fdfa] hover:text-[#115e59]",
  "hover:border-[#0f766e]/50 hover:bg-[#f0fdfa] hover:text-[#115e59]",
  "hover:border-[#0f766e]/50 hover:bg-[#f0fdfa] hover:text-[#115e59]",
  "hover:border-[#0f766e]/50 hover:bg-[#f0fdfa] hover:text-[#115e59]",
];

export function ToolsStrip() {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-2 md:gap-2.5">
      {TOOLS.map((t, i) => (
        <span
          key={t}
          className={`rounded-md border border-gray-300 bg-white px-3 py-1.5 font-mono text-[0.72rem] font-medium text-gray-600 transition ${TOOL_RING[i % TOOL_RING.length]}`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
