import Image from "next/image";
import { Award } from "lucide-react";
import { CERT_ROWS } from "@/lib/constants";

type Cert =
  | (typeof CERT_ROWS.cloud)[number]
  | (typeof CERT_ROWS.row2)[number]
  | (typeof CERT_ROWS.row3)[number]
  | (typeof CERT_ROWS.badges)[number];

const ALL_CERTS: Cert[] = [
  ...CERT_ROWS.cloud,
  ...CERT_ROWS.row2,
  ...CERT_ROWS.row3,
  ...CERT_ROWS.badges,
];

function CertItem({ cert }: { cert: Cert }) {
  const logoInvert = "logoInvert" in cert && cert.logoInvert;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white md:h-24 md:w-24">
        <Image
          src={cert.logo}
          alt={cert.alt}
          fill
          className={`object-contain p-2 ${logoInvert ? "brightness-75 contrast-125" : ""}`}
          sizes="96px"
        />
      </div>
      <h3 className="mt-3 text-[0.85rem] font-semibold leading-snug text-gray-900">
        {cert.name}
      </h3>
      <p className="mt-0.5 text-[0.72rem] leading-snug text-gray-500">
        {cert.issuer}
      </p>
    </div>
  );
}

export function Certifications() {
  return (
    <div className="glass-panel rounded-2xl border border-gray-200 p-6 md:p-8">
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {ALL_CERTS.map((c) => (
          <CertItem key={c.name} cert={c} />
        ))}
      </div>

      <div className="mt-8 flex justify-center border-t border-gray-200 pt-6">
        <a
          href="https://www.credly.com/users/abhishek-donekal/badges"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[10px] border border-gray-200 bg-gray-50 px-5 py-2.5 font-mono text-[0.78rem] font-semibold text-gray-700 transition hover:border-accent-violet/50 hover:text-gray-900"
        >
          <Award className="h-4 w-4 text-accent-violet" />
          View all badges on Credly
        </a>
      </div>
    </div>
  );
}

function CertItemCompact({ cert }: { cert: Cert }) {
  const logoInvert = "logoInvert" in cert && cert.logoInvert;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white md:h-14 md:w-14">
        <Image
          src={cert.logo}
          alt={cert.alt}
          fill
          className={`object-contain p-1.5 ${logoInvert ? "brightness-75 contrast-125" : ""}`}
          sizes="56px"
        />
      </div>
      <h3 className="mt-1.5 text-[0.64rem] font-semibold leading-tight text-gray-900 md:text-[0.72rem]">
        {cert.name}
      </h3>
      <p className="mt-0.5 hidden text-[0.6rem] leading-tight text-gray-500 lg:block">
        {cert.issuer}
      </p>
    </div>
  );
}

/**
 * Deck version of the certifications slide: all certifications as one
 * compact badge grid in a single box, sized to fit one viewport.
 */
export function CertificationsCompact() {
  return (
    <div className="glass-panel rounded-2xl border border-gray-200 p-4 md:p-5">
      <div className="grid grid-cols-4 gap-x-3 gap-y-4">
        {ALL_CERTS.map((c) => (
          <CertItemCompact key={c.name} cert={c} />
        ))}
      </div>

      <div className="mt-4 flex justify-center border-t border-gray-200 pt-3.5">
        <a
          href="https://www.credly.com/users/abhishek-donekal/badges"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-[10px] border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-[0.72rem] font-semibold text-gray-700 transition hover:border-accent-violet/50 hover:text-gray-900"
        >
          <Award className="h-4 w-4 text-accent-violet" />
          View all badges on Credly
        </a>
      </div>
    </div>
  );
}
