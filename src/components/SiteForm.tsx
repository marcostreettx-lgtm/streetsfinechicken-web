"use client";
import { useState } from "react";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "time" | "number" | "textarea" | "file" | "select";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  accept?: string;
  wide?: boolean;
}

/** Contact, catering and job forms. Sends to /api/form, which emails the restaurant. */
export function SiteForm({ kind, fields, submit = "Send" }: { kind: "contact" | "catering" | "careers"; fields: Field[]; submit?: string }) {
  const [state, setState] = useState<{ status: "idle" | "sending" | "sent" | "error"; message?: string }>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/form", { method: "POST", body: new FormData(form) });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Something went wrong. Please try again.");
      form.reset();
      setState({ status: "sent" });
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : String(err) });
    }
  }

  if (state.status === "sent") {
    return (
      <div className="form-done" role="status">
        <h3>Thank you!</h3>
        <p>We got your message and will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form className="site-form" onSubmit={onSubmit}>
      <input type="hidden" name="kind" value={kind} />
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {fields.map((f) => (
        <label key={f.name} className={f.wide || f.type === "textarea" ? "wide" : undefined}>
          <span>
            {f.label}
            {f.required ? <abbr title="required"> *</abbr> : null}
          </span>
          {f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} rows={5} placeholder={f.placeholder} />
          ) : f.type === "select" ? (
            <select name={f.name} required={f.required} defaultValue="">
              <option value="" disabled>Choose one</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} accept={f.accept} />
          )}
        </label>
      ))}
      {state.status === "error" ? <p className="form-error" role="alert">{state.message}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : submit}
      </button>
    </form>
  );
}
