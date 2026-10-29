"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "unavailable" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * "Send Message" form. Validates in the browser, then POSTs JSON to /api/contact
 * (app/api/contact/route.ts), which emails the owner once RESEND_API_KEY and
 * CONTACT_TO_EMAIL are set. Until then it says so plainly and points to the phone.
 */
export function ContactForm() {
  const f = site.contact.form;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const v = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      website: String(data.get("website") ?? ""),
    };
    const next: Errors = {};
    if (!v.name) next.name = "Please enter your name.";
    if (!EMAIL.test(v.email)) next.email = "Please enter a valid email address.";
    if (!v.message) next.message = "Please write a message.";
    setErrors(next);
    const firstBad = (["name", "email", "message"] as const).find((k) => next[k]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name=${firstBad}]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (res.ok) {
        setStatus("sent");
        formRef.current?.reset();
      } else setStatus(res.status === 503 ? "unavailable" : "error");
    } catch {
      setStatus("error");
    }
  }

  const err = (k: keyof Errors) => ({ "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className="field-label">
          {f.name} <span aria-hidden="true">*</span>
        </label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required maxLength={100} className="input" {...err("name")} />
        {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="cf-email" className="field-label">
          {f.email} <span aria-hidden="true">*</span>
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={200} className="input" {...err("email")} />
        {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="field-label">
          {f.message} <span aria-hidden="true">*</span>
        </label>
        <textarea id="cf-message" name="message" required maxLength={4000} className="input" {...err("message")} />
        {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
      </div>
      {/* Honeypot: invisible to people and assistive tech; bots that fill it are ignored server-side. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : f.submit}
        </button>
        <p role="status" aria-live="polite" className={`text-[0.9375rem] ${status === "sent" ? "font-semibold text-moss" : status === "error" || status === "unavailable" ? "text-[#9a2f22]" : ""}`}>
          {status === "sent" && "Thank you. Your message was sent."}
          {status === "unavailable" && `Online messages aren't switched on yet. Please call ${site.phone.display}.`}
          {status === "error" && `Something went wrong. Please try again or call ${site.phone.display}.`}
        </p>
      </div>
    </form>
  );
}
