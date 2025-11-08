'use client';

import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@mentark/lib";
import { useUser, type UserState } from "@mentark/hooks";

type ArkPreview = {
  id: string;
  title: string;
  progress: number;
  preview?: string;
  theme?: string;
};

const FALLBACK_ARKS: ArkPreview[] = [
  {
    id: "career_ark_1",
    title: "Career Clarity ARK",
    progress: 0.12,
    preview: "Map 5 priority roles, prep micro-proof projects, and schedule mentor syncs.",
    theme: "from-cyan-400 to-sky-500",
  },
  {
    id: "learning_ark_1",
    title: "Learning Discipline ARK",
    progress: 0.37,
    preview: "Lock a daily focus slot, rotate subjects with spaced repetition, track wins.",
    theme: "from-violet-400 to-indigo-500",
  },
];

const QUICK_ACTIONS = [
  { label: "Open Quantum Chat", href: "/chat", description: "Jump into the AI mentor loop to debrief today." },
  { label: "Review Micro Tasks", href: "/tasks", description: "See the next three actions synced from the mobile app." },
  { label: "Sync RunPod Session", href: "/runpod", description: "Queue a low-latency inference for your current ARK." },
];

const fetchArks = async (): Promise<ArkPreview[]> => {
  const response = await api.get<{ arks: ArkPreview[] }>("/mock/arks");
  return response.data.arks;
};

export default function StudentPreviewPage() {
  const profile = useUser((state: UserState) => state.profile);
  const { data, isLoading, isError } = useQuery({ queryKey: ["arks"], queryFn: fetchArks });

  const arks = useMemo(() => {
    const source = data?.length ? data : FALLBACK_ARKS;
    return source.map((ark, index) => ({
      ...ark,
      progressPercent: Math.round((ark.progress ?? 0) * 100),
      theme: ark.theme ?? ["from-cyan-400 to-sky-500", "from-violet-400 to-indigo-500", "from-amber-400 to-rose-500"][index % 3],
    }));
  }, [data]);

  return (
    <main className="min-h-screen bg-background px-6 py-16 text-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="rounded-3xl border border-white/10 bg-surface/80 p-10 shadow-glass backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.35em] text-violet-200">
                Student Preview
              </span>
              <h1 className="text-3xl font-semibold md:text-4xl">Adaptive Roadmaps in motion</h1>
              <p className="max-w-2xl text-sm text-slate-300 md:text-base">
                This prototype mirrors the mobile ARK dashboard. Each roadmap keeps progress in sync, surfaces mentor
                notes, and routes chat prompts through the shared API client.
              </p>
              {profile && (
                <p className="text-xs uppercase tracking-[0.35em] text-sky-200">
                  Matched persona: {profile.profileSummary?.type ?? "Quantum Guide"}
                </p>
              )}
            </div>
            <Link
              href="/onboarding"
              className="rounded-full border border-white/20 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white/35 md:text-base"
            >
              Restart Onboarding
            </Link>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            {isLoading && (
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-sm text-slate-300">
                Loading ARKs from `/api/mock/arks`...
              </div>
            )}

            {isError && (
              <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-100">
                Unable to fetch ARKs right now. Showing cached preview data.
              </div>
            )}

            {arks.map((ark) => (
              <article
                key={ark.id}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-lg shadow-black/30 transition hover:border-white/25 hover:bg-white/[0.07]"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold">{ark.title}</h2>
                    <p className="text-sm text-slate-300 md:text-base">{ark.preview}</p>
                  </div>
                  <span className="inline-flex items-center justify-center rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-200">
                    {ark.progressPercent}% synced
                  </span>
                </div>
                <div className="mt-5 h-2 w-full rounded-full bg-white/10">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${ark.theme}`}
                    style={{ width: `${ark.progressPercent}%` }}
                  />
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-6 rounded-3xl border border-white/10 bg-surface/80 p-6 shadow-glass backdrop-blur">
            <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-200">Quick Actions</h3>
            <ul className="space-y-4 text-sm text-slate-300">
              {QUICK_ACTIONS.map((action) => (
                <li key={action.label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold text-slate-100">{action.label}</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">coming soon</p>
                    </div>
                    <Link
                      href={action.href}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:border-white/35"
                    >
                      Open
                    </Link>
                  </div>
                  <p className="pt-3 text-sm text-slate-300">{action.description}</p>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs text-slate-400">
              Powered by shared packages: UI (React Native primitives), API client, hooks, and config tokens.
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

