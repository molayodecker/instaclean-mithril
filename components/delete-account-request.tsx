"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/content";

const field =
  "h-12 w-full rounded-xl border border-ink/25 bg-white px-3.5 text-base text-ink outline-none placeholder:text-muted focus:border-ink";

const SUBJECT = "Request to delete my account";

export function DeleteAccountRequest() {
  const [status, setStatus] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company_website") || "").trim()) return;

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const body = [
      "Please permanently delete my Instaclean account and the personal data associated with it.",
      "",
      `Name: ${name}`,
      `Account email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      "",
      "I am sending this from the email address linked to my account.",
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus(`Your email app should open with the request addressed to ${EMAIL}. Send it from the email on your account.`);
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-2xl bg-white p-6 shadow-[0_30px_70px_-40px_rgba(2,8,23,0.5)] md:p-10">
      <h2 className="text-2xl font-bold tracking-tight">Request deletion</h2>
      <p className="mt-2 text-muted">
        We need the message to come from the email on your account so we can confirm it is you.
      </p>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="delete-company-website">Company website</label>
        <input id="delete-company-website" tabIndex={-1} autoComplete="off" name="company_website" />
      </div>
      <div className="mt-6 grid gap-5">
        <div>
          <label htmlFor="delete-name" className="mb-2 block text-sm font-semibold text-ink">Your name</label>
          <input id="delete-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="delete-email" className="mb-2 block text-sm font-semibold text-ink">Email on your account</label>
          <input id="delete-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="delete-phone" className="mb-2 block text-sm font-semibold text-ink">Phone (optional)</label>
          <input id="delete-phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input name="confirm" type="checkbox" required className="mt-1 h-4 w-4 accent-navy" />
          <span>I understand deletion is permanent and I will not be able to recover this account or its past data.</span>
        </label>
      </div>
      <div className="mt-8 flex flex-col gap-4">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-navy px-7 text-base font-semibold text-white transition-colors hover:bg-navy-2 active:scale-[0.98]"
        >
          Request account deletion
        </button>
        <p role="status" aria-live="polite" className="text-sm font-semibold text-ink">{status}</p>
        <p className="text-sm text-muted">
          Or email <a className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-4" href={`mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}>{EMAIL}</a> yourself with the subject &quot;{SUBJECT}&quot;.
        </p>
      </div>
    </form>
  );
}
