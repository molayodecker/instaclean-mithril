import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, YellowButton } from "@/components/ui";
import { MANAGE_LINK } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Vision: The Operating System for Homes",
  description: "Making it easier to manage homes, empower workers, and unlock financial opportunities across Africa.",
};

const pillars = [
  {
    badge: "Available now",
    title: "Better Home Services",
    body: "Easy access to trusted household professionals.",
    detail: "Vetted cleaners, nannies, caregivers, cooks and drivers, booked with clear prices and real support.",
    href: "/services",
    cta: "Explore services",
    image: "/images/living-room-mopping.webp",
    alt: "Instaclean professional mopping a bright living room floor",
  },
  {
    badge: "Available now",
    title: "Smarter Workforce Management",
    body: "Tools for managing workers, schedules, salaries, and records.",
    detail: "Instaclean Manage gives households and businesses one place to onboard, schedule and pay the people they employ.",
    href: MANAGE_LINK,
    external: true,
    cta: "Open Instaclean Manage",
    image: "/images/manage-team-briefing.webp",
    alt: "Property supervisor briefing a cleaning team in an apartment lobby",
  },
  {
    badge: "In development",
    title: "Worker Empowerment",
    body: "Training, skills development, professional identities, and verified work histories.",
    detail: "Every job should add to a worker's skills and to a record they own and can take to their next employer.",
    href: "/careers",
    cta: "Careers at Instaclean",
    image: "/images/worker-training.webp",
    alt: "Senior professional showing two new team members how to fold towels",
  },
  {
    badge: "Coming soon",
    tone: "pay" as const,
    title: "Financial Inclusion",
    body: "Pay2own-enabled device ownership and future access to financial services through responsible partnerships.",
    detail: "Starting with smartphones on clear installment plans, offered with partners, never as a bank or lender.",
    href: "/pay2own",
    cta: "Discover Pay2own",
    image: "/images/pay2own-licensed-financing.jpg",
    alt: "Pay2own poster for licensed phone financing, backed by Boston Premier Microfinance Limited",
  },
];

export default function VisionPage() {
  return (
    <main id="main-content" className="bg-paper text-ink">
      <PageHero title="Building the operating system for homes" lede="Making it easier to manage homes, empower workers, and unlock financial opportunities across Africa.">
        <div className="flex flex-wrap gap-3">
          <YellowButton href="/book-a-service">Book a service</YellowButton>
          <Link href="/about" className="inline-flex h-12 items-center rounded-full border border-ink/20 px-7 font-semibold no-underline hover:border-ink">About Instaclean</Link>
        </div>
      </PageHero>
      <Container className="pb-8">
        <img src="/images/vision-planning.jpg" alt="A woman in a blue blazer looking up at colorful notes on a glass wall" className="aspect-[16/7] w-full rounded-2xl object-cover object-[center_35%]" />
      </Container>
      <Container className="grid gap-10 py-12 lg:grid-cols-12">
        <h2 className="text-4xl font-bold tracking-tight md:text-6xl lg:col-span-5">A home runs on more than one service</h2>
        <dl className="grid gap-6 lg:col-span-7">
          {[
            ["Getting help", "Finding reliable help for a home should be easy."],
            ["Employing people well", "Agreements, schedules and pay should be clear for the household and the worker alike."],
            ["Work that adds up", "Steady, documented work should count for something when a worker wants to grow."],
          ].map(([title, body]) => (
            <div key={title} className="border-t-2 border-ink pt-4">
              <dt className="text-xl font-bold">{title}</dt>
              <dd className="mt-2 text-lg text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </Container>
      <Container className="pb-8">
        <p className="max-w-3xl text-lg text-muted">Our ambition is to build essential infrastructure for homes and household workers across Africa, starting in Ghana with home services.</p>
      </Container>
      <section className="bg-white">
        <Container className="py-20">
          <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">Four pillars, one home platform</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">Home services and Instaclean Manage are available now. Training and Pay2own are still in development.</p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {pillars.map((pillar) => {
              const live = pillar.badge === "Available now";
              const pay = "tone" in pillar && pillar.tone === "pay";
              const ctaClass = `mt-4 inline-block font-semibold underline decoration-2 underline-offset-4 ${pay ? "text-pay-navy decoration-pay-navy" : "decoration-yellow"}`;
              return (
                <article key={pillar.title} className={`overflow-hidden rounded-2xl ${pay ? "bg-pay text-pay-navy" : live ? "bg-white" : "bg-paper"}`}>
                  <img src={pillar.image} alt={pillar.alt} className={`w-full ${pay ? "aspect-square object-contain bg-white" : `aspect-[16/9] object-cover ${live ? "" : "saturate-50"}`}`} />
                  <div className="p-6">
                    <p className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${live ? "bg-yellow text-ink" : pay ? "bg-pay-navy text-white" : "bg-line text-muted"}`}>{pillar.badge}</p>
                    {pay ? (
                      <span className="mt-4 flex w-fit rounded-xl bg-white px-3 py-2">
                        <img src="/brand/pay2own-logo-light.png" alt="" className="h-8 w-auto" />
                      </span>
                    ) : null}
                    <h3 className="mt-3 text-2xl font-bold">{pillar.title}</h3>
                    <p className="mt-3 font-semibold">{pillar.body}</p>
                    <p className={`mt-2 leading-relaxed ${pay ? "text-pay-navy/80" : "text-muted"}`}>{pillar.detail}</p>
                    {"external" in pillar && pillar.external ? (
                      <a href={pillar.href} className={ctaClass}>{pillar.cta}</a>
                    ) : (
                      <Link href={pillar.href} className={ctaClass}>{pillar.cta}</Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
      <section className="bg-navy text-white">
        <Container className="py-16">
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Be part of what comes next</h2>
          <p className="mt-4 max-w-2xl text-lg text-mist">Whether you book a service today, join as a professional or want to explore a partnership, you&apos;re part of the bigger mission.</p>
          <div className="mt-8"><YellowButton href="/careers">Explore careers</YellowButton></div>
        </Container>
      </section>
    </main>
  );
}
