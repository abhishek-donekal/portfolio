"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-white px-6 py-16 text-center">
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[#0f766e]">
        Something went wrong
      </p>
      <h1 className="font-display text-2xl font-semibold text-gray-900 md:text-3xl">
        This section failed to render
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-gray-500">
        {error.message || "An unexpected error occurred."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-[0.625rem] bg-[#0f766e] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#115e59]"
      >
        Try again
      </button>
      <Link
        href="/"
        className="font-mono text-xs text-gray-500 underline decoration-gray-300 underline-offset-4 hover:text-gray-900"
      >
        Back to home
      </Link>
    </div>
  );
}
