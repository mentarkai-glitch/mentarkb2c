import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 py-16 text-slate-100">
      <div className="w-full max-w-xl space-y-4 rounded-3xl border border-white/10 bg-surface p-10 text-center shadow-glass backdrop-blur">
        <span className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-rose-200">
          404
        </span>
        <h1 className="text-3xl font-semibold md:text-4xl">We lost that quantum thread.</h1>
        <p className="text-base text-slate-300 md:text-lg">
          The page you&apos;re looking for doesn&apos;t exist. Head back to the home surface or jump straight into the
          onboarding flow.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] md:text-base"
          >
            Return Home
          </Link>
          <Link
            href="/onboarding"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 md:text-base"
          >
            Start Onboarding
          </Link>
        </div>
      </div>
    </main>
  );
}

