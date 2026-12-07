import type { Metadata } from "next";
import Link from "next/link";
import { DeleteAccountRequest } from "@/components/delete-account-request";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "Request permanent deletion of your Instaclean account and associated data.",
};

const steps = [
  {
    title: "Send the request from your account email",
    body: 'Fill in the form, then send the message from the email address linked to your Instaclean account. Use the subject line "Request to delete my account" so we can process it quickly.',
  },
  {
    title: "We verify and process",
    body: "We confirm the request is from you, then delete or anonymize your personal data as described in our Privacy Policy. We'll reply to confirm when the deletion is complete.",
  },
];

const before = [
  "Some data may be retained where required by law (for example, transaction records).",
  "Cancel or complete any upcoming bookings before we close your account.",
  "Deletion is permanent. You won't be able to recover your account or past data.",
];

export default function DeleteAccountPage() {
  return (
    <main id="main-content" className="bg-paper text-ink">
      <PageHero
        title="Delete your account"
        lede="Request permanent deletion of your Instaclean account and associated data."
      />
      <Container className="grid items-start gap-8 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <section className="rounded-2xl bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold tracking-tight">How it works</h2>
            <p className="mt-2 text-muted">
              We process account deletion requests by email so we can verify your identity and confirm once complete.
            </p>
            <ol className="mt-6 space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow text-sm font-bold text-ink">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="mt-6 rounded-2xl border border-yellow bg-yellow/30 p-6 md:p-8">
            <h2 className="text-lg font-bold">Before you request deletion</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {before.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <p className="mt-6 text-sm text-muted">
            <Link className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-4" href="/contact">
              Contact us
            </Link>
            <span aria-hidden> · </span>
            <a
              className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-4"
              href="https://help.tryinstaclean.com/help/category/legal/privacy"
            >
              Privacy Policy
            </a>
          </p>
        </div>
        <div className="lg:col-span-7">
          <DeleteAccountRequest />
        </div>
      </Container>
    </main>
  );
}
