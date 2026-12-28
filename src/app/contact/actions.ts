"use server";

import "server-only";
import { z } from "zod";

const CONTACT_RECIPIENT = "reancirl@gmail.com";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TURNSTILE_ENDPOINT =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const ContactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(120),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().max(160).optional().or(z.literal("")),
  product: z.string().max(120).optional().or(z.literal("")),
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
  fieldErrors?: Partial<Record<keyof z.infer<typeof ContactSchema>, string>>;
  values?: Partial<Record<keyof z.infer<typeof ContactSchema>, string>>;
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

async function sendInquiry(data: z.infer<typeof ContactSchema>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const company = data.company || "Not provided";
  const product = data.product || "";
  const subjectPrefix = product ? `[${product}] ` : "";
  const subjectCompany = data.company ? ` (${data.company})` : "";
  const from =
    process.env.CONTACT_FROM_EMAIL ??
    "Swiftlyph Contact <onboarding@resend.dev>";

  const text = [
    product ? `New Swiftlyph product inquiry: ${product}` : "New Swiftlyph message",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company / Project: ${company}`,
    ...(product ? [`Product: ${product}`] : []),
    "",
    "Message:",
    data.message,
  ].join("\n");

  const productRow = product
    ? `<tr><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7; font-weight: 700;">Product</td><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7;">${escapeHtml(product)}</td></tr>`
    : "";

  const html = `
    <div style="font-family: Arial, sans-serif; color: #101915; line-height: 1.6; max-width: 680px; margin: 0 auto;">
      <h1 style="color: #006241; font-size: 22px; margin-bottom: 20px;">${product ? `Product inquiry: ${escapeHtml(product)}` : "New Swiftlyph message"}</h1>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tbody>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7; font-weight: 700;">Name</td><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7;">${escapeHtml(data.name)}</td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7; font-weight: 700;">Email</td><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7; font-weight: 700;">Company / Project</td><td style="padding: 8px 12px; border-bottom: 1px solid #e4ebe7;">${escapeHtml(company)}</td></tr>
          ${productRow}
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
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    product: String(formData.get("product") ?? ""),
    message: String(formData.get("message") ?? ""),
    turnstileToken: String(formData.get("cf-turnstile-response") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof ContactSchema>;
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors,
      values: raw,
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
        values: raw,
      };
    }

    await sendInquiry(parsed.data);
  } catch (error) {
    console.error(
      "[contact] failed to deliver message",
      error instanceof Error ? error.message : "Unknown error",
    );
    return {
      status: "error",
      message:
        "We couldn't send your message right now. Please try again or email us directly.",
      values: raw,
    };
  }

  return { status: "ok" };
}
