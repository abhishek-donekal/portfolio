"use client";

import {
  Bot,
  Briefcase,
  Building2,
  Calendar,
  Code2,
  Cpu,
  FileText,
  Globe,
  Github,
  Heart,
  Home,
  Monitor,
  Smartphone,
  Zap,
  ExternalLink,
} from "lucide-react";
import { motion } from "framer-motion";
import type { ProjectItem } from "@/lib/constants";

const icons = {
  zap: Zap,
  globe: Globe,
  heart: Heart,
  cpu: Cpu,
  bot: Bot,
  "file-text": FileText,
  home: Home,
  briefcase: Briefcase,
  monitor: Monitor,
  smartphone: Smartphone,
  calendar: Calendar,
  building: Building2,
  code: Code2,
} as const;

const tagClass: Record<
  ProjectItem["tags"][number]["variant"],
  string
> = {
  default: "border-gray-200 bg-gray-100 text-gray-600",
  accent: "border-[#99f6e4] bg-[#f0fdfa] text-[#115e59]",
  violet: "border-gray-300 bg-white text-gray-700",
};

const linkClass = {
  github: "border-gray-300 text-gray-600 hover:border-[#0f766e] hover:text-[#0f766e]",
  live: "border-[#99f6e4] bg-[#f0fdfa] text-[#115e59] hover:bg-[#ccfbf1]",
} as const;

export function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const Icon =
    icons[project.icon as keyof typeof icons] ?? Zap;

  return (
    <article className="glass-panel group h-full rounded-2xl transition-shadow duration-300 hover:shadow-glow">
      <div className={`glass-inner flex h-full flex-col ${compact ? "p-3.5" : "p-5"}`}>
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className={`flex ${compact ? "h-7 w-7" : "h-9 w-9"} shrink-0 items-center justify-center rounded-lg bg-[#f0fdfa] text-[#0f766e]`}>
            <Icon className={compact ? "h-4 w-4" : "h-5 w-5"} strokeWidth={1.6} />
          </div>
          {project.live ? (
            <span className="rounded-full border border-emerald-600/30 bg-emerald-50 px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-wider text-emerald-700">
              Live
            </span>
          ) : null}
        </div>

        <h3 className={`${compact ? "text-[0.88rem]" : "text-base"} font-semibold leading-snug tracking-tight text-gray-900 transition group-hover:text-[#0f766e]`}>
          {project.name}
        </h3>
        <p className={`mt-1.5 flex-1 text-[0.85rem] leading-relaxed text-gray-600 ${compact ? "line-clamp-2 text-[0.78rem] leading-snug" : ""}`}>
          {project.desc}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(compact ? project.tags.slice(0, 3) : project.tags).map((tag) => (
            <span
              key={tag.label}
              className={`rounded border px-1.5 py-0.5 font-mono text-[0.62rem] font-medium ${tagClass[tag.variant]}`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        {/* Completion bar — flat solid teal, compact */}
        {!compact && project.completion !== undefined && (
          <div className="mt-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-mono text-[0.56rem] uppercase tracking-widest text-gray-400">
                {project.status ?? "Completion"}
              </span>
              <span className="font-mono text-[0.66rem] font-semibold tabular-nums text-[#0f766e]">
                {project.completion}%
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-gray-200">
              <motion.div
                className="h-full rounded-full bg-[#0f766e]"
                initial={{ width: 0 }}
                whileInView={{ width: `${project.completion}%` }}
                transition={{ duration: 1.1, delay: 0.25, ease: [0.25, 1, 0.5, 1] }}
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              />
            </div>
          </div>
        )}

        <div className={`${compact ? "mt-3 pt-2.5" : "mt-4 pt-3.5"} flex flex-wrap gap-1.5 border-t border-gray-200`}>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-lg border ${compact ? "px-2 py-1" : "px-2.5 py-1.5"} font-mono text-[0.66rem] font-semibold uppercase tracking-wide transition ${linkClass[link.variant]}`}
            >
              {link.variant === "github" ? (
                <Github className="h-3 w-3" strokeWidth={2} />
              ) : (
                <ExternalLink className="h-3 w-3" strokeWidth={2} />
              )}
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
