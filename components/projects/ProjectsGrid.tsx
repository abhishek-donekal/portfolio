"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CONTACT, PROJECTS } from "@/lib/constants";
import { ProjectCard } from "./ProjectCard";

export function ProjectsGrid() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.07, delayChildren: 0.06 },
        },
      }}
    >
      {PROJECTS.map((p) => (
        <motion.div
          key={p.name}
          className="h-full"
          variants={{
            hidden: { opacity: 0, y: 22 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          <ProjectCard project={p} />
        </motion.div>
      ))}
    </motion.div>
  );
}

/**
 * Deck version of the projects slide: a featured subset (the first six
 * projects in the data) as compact cards, plus a truthful summary line.
 * The full grid above stays available for non-deck use.
 */
export function ProjectsFeatured() {
  const featured = PROJECTS.slice(0, 6);
  const liveCount = PROJECTS.filter((p) => p.live).length;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
        {featured.map((p) => (
          <ProjectCard key={p.name} project={p} compact />
        ))}
      </div>
      <p className="mt-4 text-center text-[0.82rem] leading-relaxed text-gray-500 md:mt-5">
        Highlights from{" "}
        <strong className="font-semibold text-gray-700">
          {PROJECTS.length} projects delivered
        </strong>{" "}
        — {liveCount} live in production.{" "}
        <a
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#0f766e] underline decoration-[#99f6e4] underline-offset-4 transition hover:text-[#115e59]"
        >
          More on GitHub
        </a>
      </p>
    </div>
  );
}
