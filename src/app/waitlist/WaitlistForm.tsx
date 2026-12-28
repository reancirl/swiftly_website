"use client";

import { useActionState, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import Script from "next/script";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Code2,
  PenTool,
  Clapperboard,
  Search,
  Workflow,
  Sparkles,
  BarChart3,
  Megaphone,
  Briefcase,
  Blocks,
  GraduationCap,
  Laptop,
  Building2,
  Repeat,
  Presentation,
  type LucideIcon,
} from "lucide-react";
import { submitWaitlist, type WaitlistState } from "./actions";
import {
  AUDIENCE_OPTIONS,
  TOPIC_OPTIONS,
  EXPERIENCE_OPTIONS,
  FORMAT_OPTIONS,
} from "./options";
import { cn } from "@/lib/utils";

const initial: WaitlistState = { status: "idle" };
const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAD1ndoLLykVAG-aZ";

const STEPS = [
  { id: 1, label: "About you" },
  { id: 2, label: "Interests" },
  { id: 3, label: "Your details" },
] as const;

const topicIcons: Record<string, LucideIcon> = {
  software: Code2,
  design: PenTool,
  video: Clapperboard,
  seo: Search,
  automation: Workflow,
  "ai-foundations": Sparkles,
  data: BarChart3,
  marketing: Megaphone,
  business: Briefcase,
  nocode: Blocks,
};

const audienceIcons: Record<string, LucideIcon> = {
  student: GraduationCap,
  freelancer: Laptop,
  business: Briefcase,
  professional: Building2,
  switcher: Repeat,
  educator: Presentation,
  other: Sparkles,
};

const fieldBase =
  "w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle outline-none transition-all duration-200 focus:border-emerald-mid focus:ring-4 focus:ring-emerald-soft";
const selectField = cn(
  fieldBase,
  "h-11 appearance-none pr-10 bg-no-repeat bg-[right_0.75rem_center] [background-image:url(\"data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22%23006241%22%3E%3Cpath%20d=%22M7%2010l5%205%205-5z%22/%3E%3C/svg%3E\")]",
);

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-semibold tracking-tight text-ink block">
      {children}
    </span>
  );
}

function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {children}
    </p>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-border-soft bg-white p-6 shadow-[0_24px_60px_-36px_rgba(0,98,65,0.2)] sm:p-8">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-deep via-emerald-mid to-gold-base/70"
      />
      {children}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-deep px-7 text-sm font-semibold text-white shadow-[0_6px_20px_-8px_rgba(0,98,65,0.55)] transition-all hover:bg-emerald-mid hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
    >
      {pending ? "Joining…" : "Join the waitlist"}
      <ArrowRight
        size={15}
        className="transition-transform group-hover:translate-x-0.5"
      />
    </button>
  );
}

export function WaitlistForm() {
  const [state, formAction] = useActionState(submitWaitlist, initial);
  const [step, setStep] = useState(1);
  const [stepError, setStepError] = useState<string>();
  const [handledState, setHandledState] = useState(state);
  const formRef = useRef<HTMLFormElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const errs = state.fieldErrors ?? {};
  const v = state.values ?? {};
  const selectedTopics = v.topics ?? [];

  const [audienceChosen, setAudienceChosen] = useState(Boolean(v.audience));
  const [topicCount, setTopicCount] = useState(selectedTopics.length);

  if (state !== handledState) {
    setHandledState(state);
    if (state.status === "error") {
      setStep(
        state.fieldErrors?.audience ? 1 : state.fieldErrors?.topics ? 2 : 3,
      );
    }
  }

  if (state.status === "ok") {
    return (
      <Shell>
        <div className="py-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep">
            <Check size={22} strokeWidth={2.5} />
          </span>
          <p className="mt-5 font-display font-bold text-2xl text-ink tracking-tightish">
            You&rsquo;re on the list!
          </p>
          <p className="mt-3 mx-auto max-w-sm text-sm text-ink-muted leading-relaxed">
            We&rsquo;re shaping the first cohorts around answers like yours.
            When a track that fits you opens, you&rsquo;ll be the first to hear.
          </p>
        </div>
      </Shell>
    );
  }

  const canContinue =
    step === 1 ? audienceChosen : step === 2 ? topicCount > 0 : true;

  const goTo = (next: number) => {
    setStepError(undefined);
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleNext = () => {
    if (step === 1 && !audienceChosen) {
      setStepError("Pick the one that fits you best.");
      return;
    }
    if (step === 2 && topicCount === 0) {
      setStepError("Choose at least one thing you'd like to learn.");
      return;
    }
    goTo(Math.min(step + 1, STEPS.length));
  };

  return (
    <Shell>
      <form ref={formRef} action={formAction} className="space-y-6" noValidate>
        {/* Progress */}
        <div ref={topRef} className="scroll-mt-28">
          <div className="flex items-center justify-between font-mono text-[0.7rem] tracking-[0.16em]">
            <span className="text-emerald-deep font-medium">
              STEP {String(step).padStart(2, "0")} / {STEPS.length}
            </span>
            <span className="text-ink-subtle">
              {STEPS[step - 1].label.toUpperCase()}
            </span>
          </div>
          <div className="mt-2.5 flex gap-1.5">
            {STEPS.map((s) => (
              <span
                key={s.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-all duration-300",
                  s.id <= step ? "bg-emerald-mid" : "bg-surface-muted",
                )}
              />
            ))}
          </div>
        </div>

        {/* Step 1: About you */}
        <div className={cn(step === 1 ? "block fade-up" : "hidden")}>
          <fieldset onChange={() => setAudienceChosen(true)}>
            <legend className="font-display font-bold text-xl text-ink tracking-tightish">
              Which best describes you?
            </legend>
            <p className="mt-1 text-sm text-ink-muted">
              We&rsquo;re still mapping who this is for. Pick the closest fit.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {AUDIENCE_OPTIONS.map((o) => {
                const Icon = audienceIcons[o.value] ?? Sparkles;
                return (
                  <label
                    key={o.value}
                    className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-soft bg-surface-soft px-4 py-2 text-sm font-medium text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-mid/40 hover:text-ink has-[:checked]:border-emerald-deep has-[:checked]:bg-emerald-soft has-[:checked]:text-emerald-deep"
                  >
                    <input
                      type="radio"
                      name="audience"
                      value={o.value}
                      defaultChecked={v.audience === o.value}
                      className="peer sr-only"
                    />
                    <Icon
                      size={15}
                      strokeWidth={1.75}
                      className="shrink-0 text-ink-subtle transition-colors peer-checked:text-emerald-deep"
                    />
                    {o.label}
                  </label>
                );
              })}
            </div>
            <FieldError>{errs.audience}</FieldError>
          </fieldset>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="experience">
                <Eyebrow>Experience (optional)</Eyebrow>
              </label>
              <select
                id="experience"
                name="experience"
                defaultValue={v.experience ?? ""}
                className={cn(selectField, "mt-2")}
              >
                <option value="">No answer</option>
                {EXPERIENCE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="format">
                <Eyebrow>Format (optional)</Eyebrow>
              </label>
              <select
                id="format"
                name="format"
                defaultValue={v.format ?? ""}
                className={cn(selectField, "mt-2")}
              >
                <option value="">No preference</option>
                {FORMAT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Interests */}
        <div className={cn(step === 2 ? "block fade-up" : "hidden")}>
          <fieldset
            onChange={() =>
              setTopicCount(
                formRef.current
                  ? new FormData(formRef.current).getAll("topics").length
                  : 0,
              )
            }
          >
            <div className="flex items-center justify-between gap-3">
              <legend className="font-display font-bold text-xl text-ink tracking-tightish">
                What do you want to learn?
              </legend>
              {topicCount > 0 && (
                <span className="shrink-0 rounded-full bg-emerald-soft px-2.5 py-1 font-mono text-[0.7rem] font-medium text-emerald-deep">
                  {topicCount} picked
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Pick as many as you like and mix and match.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {TOPIC_OPTIONS.map((o) => {
                const Icon = topicIcons[o.value] ?? Sparkles;
                return (
                  <label
                    key={o.value}
                    title={o.desc}
                    className="group relative flex cursor-pointer items-center gap-2.5 rounded-xl border border-border-soft bg-surface-soft px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-mid/40 has-[:checked]:border-emerald-deep has-[:checked]:bg-emerald-soft"
                  >
                    <input
                      type="checkbox"
                      name="topics"
                      value={o.value}
                      defaultChecked={selectedTopics.includes(o.value)}
                      className="peer sr-only"
                    />
                    <Icon
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 text-ink-subtle transition-colors peer-checked:text-emerald-deep"
                    />
                    <span className="text-sm font-medium text-ink-muted peer-checked:text-emerald-deep">
                      {o.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError>{errs.topics}</FieldError>
          </fieldset>
        </div>

        {/* Step 3: Details */}
        <div className={cn(step === 3 ? "block fade-up" : "hidden")}>
          <p className="font-display font-bold text-xl text-ink tracking-tightish">
            Where should we send your invite?
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            We&rsquo;ll only email when there&rsquo;s something real to share.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name">
                <Eyebrow>Your name</Eyebrow>
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                defaultValue={v.name}
                aria-invalid={Boolean(errs.name)}
                className={cn(fieldBase, "mt-2 h-11")}
              />
              <FieldError>{errs.name}</FieldError>
            </div>
            <div>
              <label htmlFor="email">
                <Eyebrow>Email</Eyebrow>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                defaultValue={v.email}
                aria-invalid={Boolean(errs.email)}
                className={cn(fieldBase, "mt-2 h-11")}
              />
              <FieldError>{errs.email}</FieldError>
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="goal">
              <Eyebrow>What do you want to be able to do? (optional)</Eyebrow>
            </label>
            <textarea
              id="goal"
              name="goal"
              rows={3}
              placeholder="e.g. ship my own app, automate my busywork, build with AI…"
              defaultValue={v.goal}
              className={cn(fieldBase, "mt-2 resize-y")}
            />
          </div>

          <div className="mt-5">
            {turnstileSiteKey ? (
              <>
                <Script
                  src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                  strategy="afterInteractive"
                  async
                  defer
                />
                <div
                  className="cf-turnstile"
                  data-sitekey={turnstileSiteKey}
                  data-action="waitlist"
                  data-theme="light"
                />
                <FieldError>{errs.turnstileToken}</FieldError>
              </>
            ) : (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                Security check is not configured.
              </p>
            )}
          </div>

          {state.message && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {state.message}
            </p>
          )}
        </div>

        {/* honeypot */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="website">Website (do not fill)</label>
          <input
            id="website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {stepError && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {stepError}
          </p>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4 border-t border-border-soft pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink cursor-pointer"
            >
              <ArrowLeft
                size={15}
                className="transition-transform group-hover:-translate-x-0.5"
              />
              Back
            </button>
          ) : (
            <span />
          )}

          {step < STEPS.length ? (
            <button
              type="button"
              onClick={handleNext}
              aria-disabled={!canContinue}
              className={cn(
                "group inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all cursor-pointer",
                canContinue
                  ? "bg-emerald-deep text-white hover:bg-emerald-mid hover:-translate-y-0.5 shadow-xs"
                  : "bg-surface-muted text-ink-subtle",
              )}
            >
              Continue
              <ArrowRight
                size={15}
                className={cn(
                  "transition-transform",
                  canContinue && "group-hover:translate-x-0.5",
                )}
              />
            </button>
          ) : (
            <SubmitButton />
          )}
        </div>
      </form>
    </Shell>
  );
}
