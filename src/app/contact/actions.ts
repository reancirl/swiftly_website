"use server";

import "server-only";
import { z } from "zod";
import { inquiryFormConfigs, type InquiryFormConfig } from "@/lib/inquiry-forms";

const CONTACT_RECIPIENT = "reancirl@gmail.com";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TURNSTILE_ENDPOINT =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const BaseContactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(120),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().max(160).optional().or(z.literal("")),
  offeringId: z.string().max(80).optional().or(z.literal("")),
  message: z
    .string()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(4000),
  turnstileToken: z.string().min(1, "Please complete the security check."),
  // honeypot
  website: z.string().max(0).optional(),
});

export type ContactState = {
  status: "idle" | "ok" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string | string[]>;
};

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

async function verifyTurnstile(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    throw new Error("TURNSTILE_SECRET_KEY is not configured.");
  }

  const response = await fetch(TURNSTILE_ENDPOINT, {
    method: "POST",
    body: new URLSearchParams({
      secret,
      response: token,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Turnstile verification request failed.");
  }

  const result = (await response.json()) as {
    success: boolean;
    "error-codes"?: string[];
  };

  if (!result.success) {
    console.error("[contact] Turnstile failed", result["error-codes"]);
    return false;
  }

  return true;
}

async function sendInquiry(
  data: z.infer<typeof BaseContactSchema>,
  config: InquiryFormConfig | undefined,
  extraRows: { label: string; value: string }[],
) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const company = data.company || "Not provided";
  const topicName = config?.name ?? "";
  const subjectPrefix = topicName ? `[${topicName}] ` : "";
  const subjectCompany = data.company ? ` (${data.company})` : "";
  const from =
    process.env.CONTACT_FROM_EMAIL ??
    "Swiftlyph Contact <onboarding@resend.dev>";

  const text = [
    topicName
      ? `New Swiftlyph ${config?.kind === "product" ? "product demo" : "service"} inquiry: ${topicName}`
      : "New Swiftlyph message",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company / Organization: ${company}`,
    ...(topicName ? [`Offering: ${topicName} (${config?.basePriceSummary})`] : []),
    ...extraRows.map((r) => `${r.label}: ${r.value}`),
    "",
    "Message:",
    data.message,
  ].join("\n");

  const tableRow = (label: string, value: string) =>
    `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7; font-weight: 700; width: 38%;">${escapeHtml(label)}</td><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7;">${value}</td></tr>`;

  const html = `
    <div style="font-family: Arial, sans-serif; color: #101915; line-height: 1.6; max-width: 680px; margin: 0 auto;">
      <h1 style="color: #006241; font-size: 22px; margin-bottom: 20px;">${topicName ? `Inquiry: ${escapeHtml(topicName)}` : "New Swiftlyph message"}</h1>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tbody>
          ${tableRow("Name", escapeHtml(data.name))}
          ${tableRow("Email", `<a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a>`)}
          ${tableRow("Company / Organization", escapeHtml(company))}
          ${topicName ? tableRow("Offering", `${escapeHtml(topicName)} (${escapeHtml(config?.basePriceSummary ?? "")})`) : ""}
          ${extraRows.map((r) => tableRow(r.label, escapeHtml(r.value))).join("")}
        </tbody>
      </table>
      <h2 style="color: #006241; font-size: 16px;">Message</h2>
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `;

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [CONTACT_RECIPIENT],
      reply_to: data.email,
      subject: `${subjectPrefix}New message from ${data.name}${subjectCompany}`,
      text,
      html,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const providerMessage = (await response.text()).slice(0, 500);
    console.error("[contact] Resend rejected the message", {
      status: response.status,
      providerMessage,
    });
    throw new Error("The email provider rejected the message.");
  }
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const offeringId = String(formData.get("offeringId") ?? "").trim();
  const config = inquiryFormConfigs.find((c) => c.id === offeringId);

  const rawValues: Record<string, string | string[]> = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    offeringId,
    message: String(formData.get("message") ?? ""),
    turnstileToken: String(formData.get("cf-turnstile-response") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  const fieldErrors: Record<string, string> = {};
  const extraRows: { label: string; value: string }[] = [];

  if (config) {
    for (const field of config.fields) {
      const formKey = `detail_${field.name}`;
      if (field.type === "checkbox-group") {
        const picked = formData
          .getAll(formKey)
          .map(String)
          .filter((v) => field.options.includes(v));
        rawValues[formKey] = picked;
        if (picked.length > 0) {
          extraRows.push({ label: field.label, value: picked.join(", ") });
        }
      } else {
        const val = String(formData.get(formKey) ?? "").trim();
        rawValues[formKey] = val;
        if (field.required && !val) {
          fieldErrors[formKey] = `Please complete "${field.label}".`;
        } else if (val) {
          extraRows.push({ label: field.label, value: val.slice(0, 400) });
        }
      }
    }
  }

  const parsed = BaseContactSchema.safeParse({
    name: rawValues.name,
    email: rawValues.email,
    company: rawValues.company,
    offeringId: rawValues.offeringId,
    message: rawValues.message,
    turnstileToken: rawValues.turnstileToken,
    website: rawValues.website,
  });

  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
  }

  if (Object.keys(fieldErrors).length > 0 || !parsed.success) {
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors,
      values: rawValues,
    };
  }

  // Honeypot triggered: pretend success.
  if (parsed.data.website) {
    return { status: "ok" };
  }

  try {
    const captchaOk = await verifyTurnstile(parsed.data.turnstileToken);

    if (!captchaOk) {
      return {
        status: "error",
        message: "Please complete the security check and try again.",
        values: rawValues,
      };
    }

    await sendInquiry(parsed.data, config, extraRows);
  } catch (error) {
    console.error(
      "[contact] failed to deliver message",
      error instanceof Error ? error.message : "Unknown error",
    );
    return {
      status: "error",
      message:
        "We couldn't send your message right now. Please try again or email us directly.",
      values: rawValues,
    };
  }

  return { status: "ok" };
}
