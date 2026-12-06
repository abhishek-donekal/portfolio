"use client";

/**
 * Root-level fallback when the root layout fails.
 * Must define its own <html> and <body> (Next.js App Router).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white antialiased text-gray-600">
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-16 text-center">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[#0f766e]">
            Critical error
          </p>
          <h1 className="font-display text-2xl font-semibold text-gray-900 md:text-3xl">
            Could not load the app shell
          </h1>
          <p className="max-w-md text-sm text-gray-500">
            {error.message || "Please refresh or try again shortly."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-[0.625rem] bg-[#0f766e] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#115e59]"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
