"use server";

import { Resend } from "resend";
import { FORMS, HONEYPOT, validate, type Field, type FormId } from "./forms";

export type SendResult =
  | { status: "sent" }
  | { status: "preview" }
  | { status: "invalid"; errors: Record<string, string> }
  | { status: "failed" };

export async function sendForm(id: FormId, data: FormData): Promise<SendResult> {
  if (!Object.hasOwn(FORMS, id)) return { status: "failed" };
  if (data.get(HONEYPOT)) return { status: "sent" };
  const errors = validate(id, data);
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const form = FORMS[id];
  const { RESEND_API_KEY, EMAIL_FROM } = process.env;
  const to = process.env[form.inbox];
  if (!RESEND_API_KEY || !EMAIL_FROM || !to) {
    // Never pretend to have sent something on the live site.
    if (process.env.NODE_ENV !== "production") return { status: "preview" };
    console.error(`Form email is not configured: check RESEND_API_KEY, EMAIL_FROM and ${form.inbox}`);
    return { status: "failed" };
  }

  const lines = (form.fields as Field[]).map((f) => `${f.label}\n${String(data.get(f.name) ?? "").trim() || "(left blank)"}`);
  lines.push(`Privacy notice accepted\n${new Date().toISOString()}`);

  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: EMAIL_FROM,
      to,
      replyTo: String(data.get("email")).trim(),
      subject: `ACHN: ${form.subject}`,
      text: lines.join("\n\n"),
    });
    if (error) {
      console.error("Resend refused the email:", error.name);
      return { status: "failed" };
    }
    return { status: "sent" };
  } catch {
    console.error("Could not reach Resend");
    return { status: "failed" };
  }
}
