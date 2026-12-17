import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/quote-form";
import { Container, PageHero, YellowButton } from "@/components/ui";
import { SUPPORT_DISPLAY, SUPPORT_TEL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hire a housekeeper in Accra",
  description:
    "Agency fee, monthly pay, live-in or live-out, and who you pay. Hire a housekeeper in Accra.",
};

const questions = [
  [
    "Is there an agency fee?",
    "Yes. Hiring a housekeeper has a one-time agency fee of GH₵500. It covers the placement, further checks, and medicals. It is not a monthly charge.",
  ],
  [
    "Do I pay the housekeeper directly?",
    "No. You pay Instaclean, and we pay the housekeeper. We pay them in advance so they are not left waiting if a household payment is late. We send you a link. You can pay with Apple Pay, mobile money, or a debit card.",
  ],
  [
    "Who decides the monthly salary?",
    "We don't set it. The housekeeper says what is reasonable for the days and the work, and you say what you are willing to pay. Live-out costs more than live-in, because of transport. If you do not provide their food, you may have to pay more as well. The amount is agreed before anyone starts.",
  ],
  [
    "What is the difference between live-in and live-out?",
    "Live-in means the housekeeper stays in your home. Live-out means they come for the days you agree and go home at the end of the day. Live-out costs more, because you are paying for their transport. If you do not provide food, you may also have to pay more.",
  ],
  [
    "Do housekeepers cook?",
    "Some do. Cleaning and laundry are the usual work. Cooking is agreed with the person before they start. A cook as the main job is a separate request.",
  ],
  [
    "What if the housekeeper is not the right fit?",
    "We replace them. You don't have to start the search again on your own.",
  ],
  [
    "Do housekeepers get training?",
    "Yes. We've partnered with Kinderlly Institute for Domestic Excellence to train our domestic workers. Housekeepers keep that training while they work.",
  ],
];

export default function HireHousekeeperPage() {
  return (
    <main id="main-content" className="bg-paper text-ink">
      <PageHero
        title="Hire a housekeeper"
        lede="The fee, the monthly pay, and who you pay are set out here, before you ask. Live-in or live-out help for cleaning and laundry. Some housekeepers also cook."
      >
        <div className="flex flex-wrap gap-3">
          <YellowButton href="#request">Request a housekeeper</YellowButton>
          <a href="#cost" className="inline-flex h-12 items-center rounded-full border border-ink/20 px-7 font-semibold no-underline hover:border-ink">
            See the cost
          </a>
        </div>
      </PageHero>

      <section id="cost" className="scroll-mt-24 bg-navy text-white">
        <Container className="grid gap-10 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-yellow">One-time agency fee</p>
            <p className="mt-3 text-5xl font-bold tracking-tight">GH₵500</p>
            <p className="mt-3 text-mist">Paid once to place a housekeeper. It covers the introduction, further checks, and medicals.</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-yellow">Monthly salary</p>
            <p className="mt-3 text-5xl font-bold tracking-tight">Agreed</p>
            <p className="mt-3 text-mist">We don&apos;t set the price. Live-out costs more than live-in, because of transport. Food you do not provide can add to it as well.</p>
          </div>
        </Container>
      </section>

      <section id="living" className="scroll-mt-24 bg-white">
        <Container className="py-20">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Live-in or live-out</h2>
            <p className="mt-4 text-lg text-muted">
              Say which you want when you request someone. It changes what you pay each month.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-paper p-6">
              <h3 className="text-2xl font-bold">Live-in</h3>
              <p className="mt-3 leading-relaxed text-muted">
                The housekeeper stays in your home. You provide a room.
              </p>
            </article>
            <article className="rounded-2xl bg-paper p-6">
              <h3 className="text-2xl font-bold">Live-out</h3>
              <p className="mt-3 leading-relaxed text-muted">
                The housekeeper comes for the days you agree and goes home. You pay more than for live-in, because of their transport.
              </p>
            </article>
          </div>
          <p className="mt-8 max-w-3xl text-lg text-muted">
            Food is separate from the room. If you do not provide food for your housekeeper, you may also have to pay more.
          </p>
        </Container>
      </section>

      <Container className="py-20">
        <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">How a placement works</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            ["Tell us the job", "The neighbourhood, live-in or live-out, and the days. Monday to Friday cleaning and washing is a typical request. Say if you also want them to cook."],
            ["We introduce someone", "The same checks as every Instaclean professional, plus the further checks and medicals covered by the agency fee. This is not a police clearance."],
            ["You agree the pay", "The housekeeper names a reasonable rate. You say what you can pay. Live-out includes transport, and meals you do not provide can add to the amount. Nothing starts until both sides accept it."],
            ["You pay Instaclean", "We pay the housekeeper, including in advance if your payment would otherwise be late. You get a link for Apple Pay, mobile money, or a debit card."],
          ].map(([title, body], index) => (
            <li key={title} className="rounded-2xl bg-white p-6">
              <p className="text-sm font-semibold text-muted">0{index + 1}</p>
              <h3 className="mt-2 text-2xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </Container>

      <section className="bg-white">
        <Container className="py-20">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Why households use Instaclean</h2>
            <p className="mt-4 text-lg text-muted">So you are not hiring from a forwarded number, and the housekeeper is not waiting on cash at the end of the month.</p>
          </div>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["Replacement", "If the placement does not work out, we replace the housekeeper."],
              ["Pay through us", "The household pays Instaclean. We pay the housekeeper, and we pay them in advance when a client payment is late."],
              ["Training", "We've partnered with Kinderlly Institute for Domestic Excellence to train our domestic workers, so the standard does not depend on one first week."],
            ].map(([title, body]) => (
              <div key={title} className="border-t-2 border-ink pt-4">
                <dt className="text-xl font-bold">{title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="training" className="scroll-mt-24">
        <Container className="grid items-start gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Trained with Kinderlly</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">
              We&apos;ve partnered with Kinderlly Institute for Domestic Excellence to train our domestic workers. This lesson, from their Smart Sitter Guide, is on what it means to be a housekeeper.
            </p>
          </div>
          <figure className="mx-auto w-full max-w-sm lg:col-span-5">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/videos/kinderlly-housekeeper-poster.jpg"
              className="aspect-[9/16] w-full rounded-2xl bg-navy object-cover"
            >
              <source src="/videos/kinderlly-housekeeper.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-3 text-sm text-muted">
              The Smart Sitter Guide, episode 9, from Kinderlly Institute for Domestic Excellence.
            </figcaption>
          </figure>
        </Container>
      </section>

      <Container className="py-20">
        <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">Questions people ask before they hire</h2>
        <dl className="mt-10 grid gap-8">
          {questions.map(([question, answer]) => (
            <div key={question} className="border-t-2 border-ink pt-4">
              <dt className="text-xl font-bold">{question}</dt>
              <dd className="mt-2 max-w-3xl text-lg text-muted">{answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-muted">
          These checks are not a police certificate.{" "}
          <Link href="/how-we-verify" className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-4">
            How we verify
          </Link>
          . Room and laundry prices are on{" "}
          <Link href="/cleaning-task-rates" className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-4">
            Cleaning task rates
          </Link>
          .
        </p>
      </Container>

      <section id="request" className="scroll-mt-24 bg-yellow">
        <Container className="grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Request a housekeeper</h2>
            <p className="mt-4 text-lg">
              Tell us live-in or live-out, the neighbourhood, and the days. No account needed. We follow up by phone, or call{" "}
              <a href={`tel:${SUPPORT_TEL}`} className="font-semibold underline decoration-ink decoration-2 underline-offset-4">{SUPPORT_DISPLAY}</a>.
            </p>
            <p className="mt-4 text-muted">
              Looking for a nanny, caregiver, cook, or driver?{" "}
              <Link href="/household-staffing" className="font-semibold text-ink underline decoration-ink decoration-2 underline-offset-4">Household staffing</Link>.
            </p>
          </div>
          <div className="lg:col-span-7">
            <QuoteForm
              idPrefix="housekeeper"
              lockedService="Housekeeper"
              submitLabel="Request a housekeeper"
              successMessage="Thanks. We have your housekeeper request and will follow up by phone."
            />
          </div>
        </Container>
      </section>
    </main>
  );
}
