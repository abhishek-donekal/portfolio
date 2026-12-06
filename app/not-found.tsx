import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-midnight px-6 py-16 text-center">
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[#0f766e]">
        404
      </p>
      <h1 className="text-2xl font-semibold text-gray-900 md:text-3xl">
        Page not found
      </h1>
      <p className="max-w-md text-sm text-gray-500">
        That route doesn&apos;t exist on this site.
      </p>
      <Link
        href="/"
        className="rounded-[0.625rem] bg-[#0f766e] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#115e59]"
      >
        Back to home
      </Link>
    </div>
  );
}
