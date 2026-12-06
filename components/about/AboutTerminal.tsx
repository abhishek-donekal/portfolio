import Image from "next/image";
import { Check } from "lucide-react";
import { ABOUT_CHIPS } from "@/lib/constants";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop";

const PROOF_POINTS = [
  "Enterprise-grade delivery — AWS, Databricks, and LLM systems operating at scale",
  "End-to-end ownership — architecture, build, deployment, and handoff",
  "Always-on mindset — a self-hosted AI stack running 24/7 on my own hardware",
] as const;

export function AboutVisual() {
  return (
    <div className="relative hidden lg:block">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-glass">
        <Image
          src={ABOUT_IMAGE}
          alt="A modern professional office workspace"
          fill
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-cover"
        />
      </div>
      <div className="absolute bottom-4 left-4 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-glass">
        <span className="block text-[1.35rem] font-extrabold leading-none text-[#0f766e]">
          5+
        </span>
        <span className="mt-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gray-500">
          Years of experience
        </span>
      </div>
    </div>
  );
}

export function AboutText() {
  return (
    <div>
      <p className="text-[1rem] leading-relaxed text-gray-700">
        I&apos;m a{" "}
        <strong className="font-semibold text-gray-900">
          Python Developer &amp; AI Engineer
        </strong>{" "}
        specialising in designing and deploying intelligent agent systems,
        generative AI solutions, and end-to-end data engineering pipelines.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600">
        At{" "}
        <strong className="font-semibold text-gray-900">
          Carnival Cruise Line
        </strong>{" "}
        and previously at{" "}
        <strong className="font-semibold text-gray-900">
          Qualex Consulting Services
        </strong>
        , I&apos;ve integrated AWS, Databricks, and cutting-edge LLMs to
        deliver enterprise-grade AI products that operate at scale.
      </p>
      <p className="mt-3 leading-relaxed text-gray-600">
        Beyond enterprise work, I run a self-hosted home server — deploying AI
        models, automation workflows, and multiple web apps entirely from my
        own hardware.
      </p>

      <ul className="mt-5 flex flex-col gap-2.5">
        {PROOF_POINTS.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f0fdfa] text-[#0f766e]">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <span className="text-[0.9rem] leading-relaxed text-gray-700">
              {point}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {ABOUT_CHIPS.map((c) => (
          <span
            key={c}
            className="rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-[0.78rem] font-medium text-gray-600"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
