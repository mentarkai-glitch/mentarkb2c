'use client';

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { api } from "@mentark/lib";
import { useUser, type UserState } from "@mentark/hooks";
import { colors as tokens } from "@mentark/config";

const Button = dynamic(() => import("@mentark/ui").then((m) => m.Button), {
  ssr: false,
});

type StepOption = {
  value: string;
  label: string;
  blurb: string;
};

type Step = {
  id: string;
  prompt: string;
  helper: string;
  options: StepOption[];
};

const STEPS: Step[] = [
  {
    id: "priority",
    prompt: "What feels most urgent to you right now?",
    helper: "Pick the area where you want the mentor to start nudging momentum.",
    options: [
      { value: "career", label: "Career", blurb: "Navigate opportunities, clarity, interviews." },
      { value: "study", label: "Study", blurb: "Deep work, consistency, exam planning." },
      { value: "money", label: "Money", blurb: "Side quests, savings cadence, guardrails." },
      { value: "wellbeing", label: "Wellbeing", blurb: "Energy, routines, creative reset." },
    ],
  },
  {
    id: "energy",
    prompt: "How's your current focus energy?",
    helper: "Mentark tunes reminder cadence depending on your streak confidence.",
    options: [
      { value: "maxed", label: "Locked in", blurb: "⚡ Ready to sprint with bigger stretches." },
      { value: "steady", label: "Stable", blurb: "✅ Good rhythm, want sharper structure." },
      { value: "drifting", label: "Drifting", blurb: "🌫 Need accountability to reset." },
      { value: "reboot", label: "Rebooting", blurb: "🧘 Starting over; keep it gentle." },
    ],
  },
  {
    id: "style",
    prompt: "What mentor vibe keeps you moving?",
    helper: "We combine personas when you select multiple styles.",
    options: [
      { value: "coach", label: "Coach", blurb: "High-energy, action-first prompts." },
      { value: "strategist", label: "Strategist", blurb: "Systems, frameworks, clarity." },
      { value: "companion", label: "Companion", blurb: "Warm check-ins, mood-aware nudges." },
      { value: "challenger", label: "Challenger", blurb: "Bold questions and stretch missions." },
    ],
  },
];

type AnswerMap = Record<string, string>;

type OnboardResponse = {
  profileSummary: {
    type: string;
    strengths: string[];
    growthAreas: string[];
  };
  profileId: string;
  arkPreview: {
    arkId: string;
    title: string;
    preview: string;
  }[];
};

export default function OnboardingPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [result, setResult] = useState<OnboardResponse | null>(null);

  const setProfile = useUser((state: UserState) => state.setProfile);

  const isComplete = stepIndex >= STEPS.length || !!result;
  const currentStep = STEPS[Math.min(stepIndex, STEPS.length - 1)];

  const summary = useMemo(() => {
    return [
      {
        title: "Primary Focus",
        value: answers.priority ? answers.priority : "Not selected",
      },
      {
        title: "Energy Gauge",
        value: answers.energy ? answers.energy : "Not selected",
      },
      {
        title: "Mentor Style",
        value: answers.style ? answers.style : "Not selected",
      },
    ];
  }, [answers]);

  const mutation = useMutation({
    mutationFn: async (payload: AnswerMap) => {
      const response = await api.post<OnboardResponse>("/mock/onboard", { answers: payload });
      return response.data;
    },
    onSuccess: (data) => {
      setResult(data);
      setProfile(data);
      setStepIndex(STEPS.length);
    },
  });

  const handleSelect = (stepId: string, option: StepOption) => {
    setAnswers((prev) => ({ ...prev, [stepId]: option.value }));
  };

  const goNext = () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((v) => v + 1);
    }
  };

  const goPrev = () => {
    setStepIndex((v) => Math.max(0, v - 1));
  };

  const reset = () => {
    setAnswers({});
    setResult(null);
    setStepIndex(0);
  };

  const selectedOption = answers[currentStep.id];
  const canSubmit = Object.keys(answers).length === STEPS.length;

  const handleSubmit = () => {
    if (!canSubmit || mutation.isPending) {
      return;
    }
    mutation.mutate(answers);
  };

  return (
    <main className="min-h-screen bg-background px-6 py-14 text-slate-100">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 lg:flex-row">
        <section className="flex-1 space-y-6 rounded-3xl border border-white/10 bg-surface/80 p-8 shadow-glass backdrop-blur">
          <header className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.35em] text-sky-200">
              {isComplete ? "Flow Complete" : `Step ${stepIndex + 1} of ${STEPS.length}`}
            </span>
            <h1 className="text-3xl font-semibold leading-tight">{currentStep.prompt}</h1>
            <p className="text-sm text-slate-300 md:text-base">{currentStep.helper}</p>
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            {currentStep.options.map((option) => {
              const isSelected = selectedOption === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(currentStep.id, option)}
                  className={`group flex h-full flex-col gap-2 rounded-2xl border px-4 py-5 text-left transition ${
                    isSelected
                      ? "border-accent/80 bg-accent/10 shadow-[0_0_25px_rgba(124,58,237,0.25)]"
                      : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  <span className="text-base font-semibold md:text-lg">{option.label}</span>
                  <span className="text-sm text-slate-300 md:text-base">{option.blurb}</span>
                  {isSelected && <span className="text-xs uppercase tracking-[0.3em] text-sky-200">Selected</span>}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">
              {isComplete ? "Summary Ready" : `Question ${stepIndex + 1} of ${STEPS.length}`}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={stepIndex === 0 || isComplete}
                className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-slate-200 transition hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Back
              </button>
              {stepIndex < STEPS.length - 1 && (
                <Button
                  onPress={() => {
                    if (selectedOption) {
                      goNext();
                    }
                  }}
                  style={{
                    paddingVertical: 12,
                    paddingHorizontal: 24,
                    borderRadius: 9999,
                    backgroundColor: selectedOption ? tokens.accent : tokens.slateStrong,
                    opacity: selectedOption ? 1 : 0.5,
                  }}
                >
                  Continue
                </Button>
              )}
              {stepIndex === STEPS.length - 1 && (
                <Button
                  onPress={handleSubmit}
                  style={{
                    paddingVertical: 12,
                    paddingHorizontal: 28,
                    borderRadius: 9999,
                    backgroundColor: canSubmit ? tokens.accentAlt : tokens.slateStrong,
                    opacity: canSubmit ? 1 : 0.5,
                  }}
                >
                  {mutation.isPending ? "Matching..." : "See Match"}
                </Button>
              )}
            </div>
          </div>
        </section>

        <aside className="flex w-full max-w-md flex-col gap-6 rounded-3xl border border-white/10 bg-surface/70 p-7 shadow-glass backdrop-blur lg:w-80">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">Preview Outcome</h2>

          {!isComplete && (
            <p className="text-sm text-slate-300">
              Complete the quick questions to receive a mock profile summary. This call hits the `/api/mock/onboard`
              route through the shared axios client.
            </p>
          )}

          {mutation.isError && (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-100">
              Something went wrong. Try again in a moment.
            </div>
          )}

          {result ? (
            <div className="space-y-4">
              <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-200">
                <div className="text-xs uppercase tracking-[0.35em] text-slate-400">Profile Summary</div>
                <div className="pt-2 text-base font-semibold">{result.profileSummary.type}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">Strengths</div>
                <ul className="mt-1 list-disc space-y-1 pl-4">
                  {result.profileSummary.strengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">Growth</div>
                <ul className="mt-1 list-disc space-y-1 pl-4">
                  {result.profileSummary.growthAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <div className="text-xs uppercase tracking-[0.3em] text-slate-400">ARK Preview</div>
                {result.arkPreview.map((ark) => (
                  <div key={ark.arkId} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="text-sm font-semibold text-slate-100">{ark.title}</div>
                    <p className="mt-2 text-xs text-slate-300">{ark.preview}</p>
                  </div>
                ))}
              </section>
            </div>
          ) : (
            <ul className="space-y-3 text-sm text-slate-200">
              {summary.map((entry) => (
                <li key={entry.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="text-xs uppercase tracking-[0.35em] text-slate-400">{entry.title}</div>
                  <div className="pt-2 text-base font-semibold capitalize">{entry.value}</div>
                </li>
              ))}
            </ul>
          )}

          <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-300">
            <p className="font-semibold text-slate-100">Next in the flow</p>
            <p>Send this payload to Supabase, fetch ARKs, and mirror the experience in the Expo app.</p>
          </div>

          <div className="flex flex-col gap-3 pt-1">
            {result ? (
              <Button
                onPress={reset}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 20,
                  borderRadius: 9999,
                  backgroundColor: tokens.slateStrong,
                }}
              >
                Restart Flow
              </Button>
            ) : (
              <Button
                onPress={handleSubmit}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 9999,
                  backgroundColor: canSubmit ? tokens.sky : tokens.slateStrong,
                  opacity: canSubmit ? 1 : 0.5,
                }}
              >
                {mutation.isPending ? "Calling..." : "Call Mock API"}
              </Button>
            )}
            <Link
              href="/"
              className="rounded-full border border-white/15 px-5 py-2 text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:border-white/30"
            >
              Back to Home
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}

