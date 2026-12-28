"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Script from "next/script";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { submitContact, type ContactState } from "./actions";
import { Input, Textarea, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const initial: ContactState = { status: "idle" };
const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAD1ndoLLykVAG-aZ";

function SubmitButton({ hasProduct }: { hasProduct: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={pending}
      aria-disabled={pending}
    >
      {pending
        ? "Sending…"
        : hasProduct
          ? "Request a demo"
          : "Send message"}
      <ArrowRight size={16} />
    </Button>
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

export function ContactForm({ defaultProduct }: { defaultProduct?: string }) {
  const [state, formAction] = useActionState(submitContact, initial);
  const errs = state.fieldErrors ?? {};
  const v = state.values ?? {};
  const product = v.product ?? defaultProduct ?? "";

  if (state.status === "ok") {
    return (
      <div className="rounded-3xl border border-emerald-mid/25 bg-emerald-soft/45 p-8 md:p-10">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-deep text-white">
          <CheckCircle2 size={22} />
        </span>
        <h2 className="mt-5 font-display font-bold text-2xl text-ink tracking-tightish">
          Got it! We&rsquo;ll reply swiftly.
        </h2>
        <p className="mt-3 text-ink-muted leading-relaxed max-w-md text-sm md:text-base">
          Thanks for reaching out. One of our builders will read your note and
          get back to you directly within a couple of business days.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {product && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-mid/25 bg-emerald-soft/60 px-4 py-3 text-sm text-emerald-deep">
          <Sparkles size={15} className="shrink-0 text-gold-base" />
          <span>
            Inquiring about{" "}
            <strong className="font-display font-bold">{product}</strong>
          </span>
        </div>
      )}

      <input type="hidden" name="product" value={product} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Alex Rivera"
            required
            defaultValue={v.name}
            aria-invalid={Boolean(errs.name)}
          />
          <FieldError>{errs.name}</FieldError>
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="alex@company.com"
            required
            defaultValue={v.email}
            aria-invalid={Boolean(errs.email)}
          />
          <FieldError>{errs.email}</FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor="company">Company or organization (optional)</Label>
        <Input
          id="company"
          name="company"
          autoComplete="organization"
          placeholder="Your company or team"
          defaultValue={v.company}
        />
      </div>

      <div>
        <Label htmlFor="message">
          {product
            ? `Tell us about your team and what you'd like to see in ${product}`
            : "What are you working on?"}
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={
            product
              ? `Share your business setup, number of branches or users, and what you'd like covered in a ${product} demo.`
              : "Tell us a bit about your custom project, product inquiry, or question."
          }
          defaultValue={v.message}
          aria-invalid={Boolean(errs.message)}
        />
        <FieldError>{errs.message}</FieldError>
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

      <div>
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
              data-theme="light"
            />
            <FieldError>{errs.turnstileToken}</FieldError>
          </>
        ) : (
          <p className="text-sm text-red-600 border border-red-200 bg-red-50 rounded-xl px-4 py-3">
            Security check is not configured.
          </p>
        )}
      </div>

      {state.message && (
        <p
          role="alert"
          className="text-sm text-red-600 border border-red-200 bg-red-50 rounded-xl px-4 py-3"
        >
          {state.message}
        </p>
      )}

      <div className="pt-1">
        <SubmitButton hasProduct={Boolean(product)} />
      </div>
    </form>
  );
}
