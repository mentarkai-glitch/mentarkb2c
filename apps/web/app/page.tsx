import Link from "next/link";
import SharedButtonDemo from "../components/SharedButtonDemo";

const highlights = [
  "Shared component demo via `@mentark/ui`",
  "Mock onboarding, ARK list, and chat API routes",
  "RunPod proxy endpoint for self-hosted inference",
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-20 text-slate-100">
      <div className="w-full max-w-4xl space-y-6 rounded-3xl border border-white/10 bg-surface p-10 shadow-glass backdrop-blur">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-sky-200">
            Mentark Quantum
          </span>
          <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
            Your B2C Quantum Companion for focus, resilience, and momentum.
          </h1>
          <p className="max-w-2xl text-base text-slate-300 md:text-lg">
            Prototype the cross-platform experience: pair the web surface with the Expo app, explore Adaptive Roadmaps
            of Knowledge (ARKs), and keep the AI mentor loop alive with shared packages.
          </p>
        </div>

        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300 md:text-base">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/onboarding"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.35)] transition hover:shadow-[0_0_35px_rgba(124,58,237,0.45)] md:text-base"
          >
            Preview Onboarding
          </Link>
          <Link
            href="/student"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 md:text-base"
          >
            Student Dashboard Mock
          </Link>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200 md:text-base">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-200">
            Shared UI Preview
          </h2>
          <p className="mt-3 text-slate-300">
            Tap the shared button below to verify the React Native primitive renders through `react-native-web` and
            Next&apos;s dynamic loading.
          </p>
          <SharedButtonDemo>Try the shared Button</SharedButtonDemo>
        </div>
      </div>
    </main>
  );
}
