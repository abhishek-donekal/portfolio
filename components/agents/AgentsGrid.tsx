import {
  Brain,
  Cloud,
  Globe,
  Microscope,
  Server,
  Zap,
} from "lucide-react";
import { AGENTS } from "@/lib/constants";

const icons = {
  brain: Brain,
  zap: Zap,
  cloud: Cloud,
  microscope: Microscope,
  globe: Globe,
  server: Server,
} as const;

export function AgentsGrid() {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-2 lg:grid-cols-3">
      {AGENTS.map((a) => {
        const Icon = icons[a.icon as keyof typeof icons];
        return (
          <article
            key={a.title}
            className="group bg-white p-4 transition-colors hover:bg-gray-50 md:p-5"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <h3 className="mb-1.5 text-[0.98rem] font-semibold text-gray-900">
              {a.title}
            </h3>
            <p className="mb-3 line-clamp-3 text-[0.84rem] leading-relaxed text-gray-600">
              {a.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {a.tags.map((tag, idx) => {
                const accent =
                  (a.tagAccent as readonly number[] | undefined)?.includes(
                    idx,
                  ) ?? false;
                return (
                  <span
                    key={tag}
                    className={`rounded border px-2 py-0.5 font-mono text-[0.68rem] font-medium ${
                      accent
                        ? "border-[#99f6e4] bg-[#f0fdfa] text-[#115e59]"
                        : "border-gray-200 bg-gray-50 text-gray-500"
                    }`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
