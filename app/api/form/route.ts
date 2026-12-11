import { NextResponse } from "next/server";
import { SITE } from "@/data/site.ts";

/**
 * Receives the contact, catering and job application forms and emails each one to the
 * restaurant through Resend (resend.com). Set in Vercel:
 *   RESEND_API_KEY     the Resend key
 *   FORMS_EMAIL_FROM   the sender, on a domain verified in Resend, e.g. "Street's Website <website@streetsfinechicken.com>"
 *   FORMS_EMAIL_TO     where forms go (comma-separated for more than one)
 * Until those are set, the form tells the guest to call instead of losing the message.
 * The guest's email is the reply-to, so the team answers by replying.
 */
export const runtime = "nodejs";

const KINDS = { contact: "Website message", catering: "Catering request", careers: "Job application" } as const;
type Kind = keyof typeof KINDS;

const MAX_FIELD = 4000;
const MAX_FILE = 5 * 1024 * 1024;
const RESUME_TYPES = /\.(pdf|doc|docx|jpg|jpeg|png)$/i;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const label = (k: string) => k.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const kind = String(form.get("kind") ?? "") as Kind;
  if (!(kind in KINDS)) return NextResponse.json({ error: "Unknown form." }, { status: 400 });

  // Honeypot: a hidden field people never see. Filled means a bot; pretend it worked.
  if (form.get("company_website")) return NextResponse.json({ ok: true });

  const fields: [string, string][] = [];
  let resume: File | null = null;
  for (const [k, v] of form.entries()) {
    if (k === "kind" || k === "company_website") continue;
    if (typeof v === "string") {
      if (v.trim()) fields.push([k, v.slice(0, MAX_FIELD)]);
    } else if (k === "resume" && v.size > 0) {
      resume = v;
    }
  }
  const get = (k: string) => fields.find(([f]) => f === k)?.[1]?.trim() ?? "";
  const email = get("email");
  if (!get("name")) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (resume && (resume.size > MAX_FILE || !RESUME_TYPES.test(resume.name))) {
    return NextResponse.json({ error: "Resumes can be a PDF, Word document or photo, up to 5 MB." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_EMAIL_FROM;
  const to = (process.env.FORMS_EMAIL_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !from || !to.length) {
    return NextResponse.json({ error: `This form isn't connected yet. Please call us at ${SITE.phone}.` }, { status: 503 });
  }

  const rows = fields.map(
    ([k, v]) => `<tr><th align="left" valign="top" style="padding:4px 12px 4px 0">${esc(label(k))}</th><td style="padding:4px 0">${esc(v).replace(/\n/g, "<br>")}</td></tr>`,
  );
  const attachments = resume
    ? [{ filename: resume.name, content: Buffer.from(await resume.arrayBuffer()).toString("base64") }]
    : undefined;
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject: `${KINDS[kind]}: ${get("name")}${get("event_date") ? `, ${get("event_date")}` : ""}`,
      html: `<p>${KINDS[kind]} from streetsfinechicken.com. Reply to this email to reach them.</p><table>${rows.join("")}</table>`,
      attachments,
    }),
  });
  if (!sent.ok) {
    console.error(`form email failed: ${sent.status} ${await sent.text().catch(() => "")}`);
    return NextResponse.json({ error: `We couldn't send that. Please try again or call us at ${SITE.phone}.` }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
