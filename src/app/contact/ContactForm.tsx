"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Script from "next/script";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { submitContact, type ContactState } from "./actions";
import { Input, Textarea, Select, Label } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ProductLogo } from "@/components/brand/ProductLogo";
import { inquiryFormConfigs, type InquiryFormConfig } from "@/lib/inquiry-forms";
import { cn } from "@/lib/utils";

const initial: ContactState = { status: "idle" };
const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAD1ndoLLykVAG-aZ";

const productForms = inquiryFormConfigs.filter((c) => c.kind === "product");
const serviceForms = inquiryFormConfigs.filter((c) => c.kind === "service");

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={pending}
      aria-disabled={pending}
    >
      {pending ? "Sending…" : label}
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

function OfferingFields({
  config,
  values,
  errors,
}: {
  config: InquiryFormConfig;
  values: Record<string, string | string[]>;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-emerald-mid/20 bg-white p-5">
      <div className="flex items-center justify-between gap-3 border-b border-border-soft pb-3.5">
        <div className="flex items-center gap-3 min-w-0">
          {config.kind === "product" ? (
            <ProductLogo productId={config.id} size={36} />
          ) : (
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-soft text-emerald-deep">
              <Sparkles size={16} />
            </span>
          )}
          <div className="min-w-0">
            <p className="font-display text-sm font-extrabold text-ink truncate">
              {config.name}
            </p>
            <p className="font-mono text-[0.68rem] text-emerald-mid">
              {config.basePriceSummary}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-soft px-2.5 py-0.5 font-mono text-[0.64rem] font-medium uppercase tracking-[0.1em] text-emerald-deep">
          {config.badge}
        </span>
      </div>

      <p className="text-xs text-ink-muted leading-relaxed">{config.intro}</p>

      <div className="space-y-4 pt-1">
        {config.fields.map((field) => {
          const formKey = `detail_${field.name}`;
          const saved = values[formKey];
          const err = errors[formKey];

          if (field.type === "select") {
            return (
              <div key={formKey}>
                <Label htmlFor={formKey}>{field.label}</Label>
                <Select
                  id={formKey}
                  name={formKey}
                  required={field.required}
                  defaultValue={typeof saved === "string" ? saved : ""}
                  aria-invalid={Boolean(err)}
                >
                  <option value="" disabled>
                    Select an option…
                  </option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
                <FieldError>{err}</FieldError>
              </div>
            );
          }

          if (field.type === "text") {
            return (
              <div key={formKey}>
                <Label htmlFor={formKey}>{field.label}</Label>
                <Input
                  id={formKey}
                  name={formKey}
                  required={field.required}
                  placeholder={field.placeholder}
                  defaultValue={typeof saved === "string" ? saved : ""}
                  aria-invalid={Boolean(err)}
                />
                <FieldError>{err}</FieldError>
              </div>
            );
          }

          const checkedList = Array.isArray(saved) ? saved : [];
          return (
            <fieldset key={formKey}>
              <legend className="text-xs font-semibold tracking-tight text-ink block mb-2">
                {field.label}
              </legend>
              <div className="flex flex-wrap gap-2">
                {field.options.map((opt) => (
                  <label
                    key={opt}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border-soft bg-surface-soft px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-emerald-mid/45 has-[:checked]:border-emerald-deep has-[:checked]:bg-emerald-soft has-[:checked]:text-emerald-deep"
                  >
                    <input
                      type="checkbox"
                      name={formKey}
                      value={opt}
                      defaultChecked={checkedList.includes(opt)}
                      className="sr-only"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          );
        })}
      </div>
    </div>
  );
}

export function ContactForm({
  initialOfferingId = "",
}: {
  initialOfferingId?: string;
}) {
  const [state, formAction] = useActionState(submitContact, initial);
  const [selectedId, setSelectedId] = useState(initialOfferingId);

  const activeConfig = inquiryFormConfigs.find((c) => c.id === selectedId);
  const errs = state.fieldErrors ?? {};
  const v = state.values ?? {};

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
          Thanks for reaching out
          {activeConfig ? ` about ${activeConfig.name}` : ""}. One of our
          builders will review your details and reply directly within 1 to 2
          business days.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Offering switcher so visitors can jump directly to any product or service form */}
      <div>
        <Label htmlFor="offering-switcher">Choose a product or service form</Label>
        <Select
          id="offering-switcher"
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          <option value="">General Inquiry</option>
          <optgroup label="Software Products (Request a Demo)">
            {productForms.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.basePriceSummary})
              </option>
            ))}
          </optgroup>
          <optgroup label="Services (Book a Consultation)">
            {serviceForms.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.basePriceSummary})
              </option>
            ))}
          </optgroup>
        </Select>
      </div>

      {/* Quick pill shortcuts for switching */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedId("")}
          className={cn(
            "rounded-full px-3 py-1 text-[0.72rem] font-semibold transition-colors cursor-pointer",
            selectedId === ""
              ? "bg-emerald-deep text-white"
              : "bg-white border border-border-soft text-ink-muted hover:border-emerald-mid/40 hover:text-emerald-deep",
          )}
        >
          General
        </button>
        {inquiryFormConfigs.map((item) => {
          const active = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "rounded-full px-3 py-1 text-[0.72rem] font-semibold transition-colors cursor-pointer",
                active
                  ? "bg-emerald-deep text-white"
                  : "bg-white border border-border-soft text-ink-muted hover:border-emerald-mid/40 hover:text-emerald-deep",
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <form action={formAction} className="space-y-5" noValidate>
        <input type="hidden" name="offeringId" value={selectedId} />

        {/* Contact details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Your name</Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Alex Rivera"
              required
              defaultValue={typeof v.name === "string" ? v.name : ""}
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
              defaultValue={typeof v.email === "string" ? v.email : ""}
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
            placeholder="Your business, church, school, or team"
            defaultValue={typeof v.company === "string" ? v.company : ""}
          />
        </div>

        {/* Dedicated per-product or per-service form fields */}
        {activeConfig && (
          <OfferingFields
            key={activeConfig.id}
            config={activeConfig}
            values={v}
            errors={errs}
          />
        )}

        <div>
          <Label htmlFor="message">
            {activeConfig
              ? activeConfig.messageLabel
              : "What are you working on?"}
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder={
              activeConfig
                ? activeConfig.messagePlaceholder
                : "Tell us a bit about your custom project, service inquiry, or product question."
            }
            defaultValue={typeof v.message === "string" ? v.message : ""}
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
          <SubmitButton
            label={activeConfig ? activeConfig.submitLabel : "Send message"}
          />
        </div>
      </form>
    </div>
  );
}
