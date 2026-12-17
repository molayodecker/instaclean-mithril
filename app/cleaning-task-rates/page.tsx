import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, YellowButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cleaning task rates",
  description:
    "Standard cleaning rates by task. Deep cleaning is GH₵300 to GH₵400. Transport is based on distance.",
};

const rates = [
  ["Bedroom", "GH₵120.00"],
  ["Bathroom", "GH₵150.00"],
  ["Kitchen", "GH₵150.00"],
  ["Hall", "GH₵150.00"],
  ["Dining area", "GH₵100.00"],
  ["Compound", "GH₵150.00"],
  ["Windows (1 window)", "GH₵10.00"],
  ["Windows (5 windows)", "GH₵50.00"],
  ["Windows (10 windows)", "GH₵100.00"],
  ["Other small task", "GH₵100.00"],
  ["Laundry (one basket)", "GH₵100.00"],
  ["Ironing (one basket)", "GH₵150.00"],
];

export default function CleaningTaskRatesPage() {
  return (
    <main id="main-content" className="bg-paper text-ink">
      <PageHero
        title="Cleaning task rates"
        lede="Standard cleaning is priced by the task. Deep cleaning is its own price, GH₵300 to GH₵400. Transport is based on distance."
      >
        <div className="flex flex-wrap gap-3">
          <YellowButton href="#standard">Standard cleaning</YellowButton>
          <a
            href="#deep"
            className="inline-flex h-12 items-center rounded-full border border-ink/20 px-7 font-semibold no-underline hover:border-ink"
          >
            Deep cleaning
          </a>
        </div>
      </PageHero>

      <section id="standard" className="scroll-mt-24">
      <Container className="pb-8">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Standard cleaning</h2>
          <p className="mt-4 text-lg text-muted">
            Day-to-day cleaning. Each task has its own rate.
          </p>
        </div>
        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-white">
          <table className="w-full text-left">
            <caption className="sr-only">Standard cleaning task rates in Ghana cedis</caption>
            <thead className="bg-navy text-white">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Service category
                </th>
                <th scope="col" className="px-5 py-4 text-right font-semibold">
                  Pricing / rate (GH₵)
                </th>
              </tr>
            </thead>
            <tbody>
              {rates.map(([task, price], index) => (
                <tr key={task} className={index % 2 === 0 ? "bg-white" : "bg-paper"}>
                  <th scope="row" className="px-5 py-4 font-semibold">
                    {task}
                  </th>
                  <td className="px-5 py-4 text-right tabular-nums">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
      </section>

      <section id="deep" className="scroll-mt-24 bg-navy text-white">
        <Container className="py-16 md:py-20">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold tracking-tight md:text-6xl">Deep cleaning</h2>
            <p className="mt-4 text-lg text-mist">
              A thorough clean that uses machines. This price stands on its own. It is not added to the standard rates.
            </p>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-yellow">Deep cleaning</p>
              <p className="mt-3 text-5xl font-bold tracking-tight">GH₵300–400</p>
              <p className="mt-3 text-mist">
                For the thorough clean and the machines.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-yellow">Transport</p>
              <p className="mt-3 text-5xl font-bold tracking-tight">By distance</p>
              <p className="mt-3 text-mist">
                Based on how far the home is. The machines have to be brought there.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <p className="max-w-3xl text-lg text-muted">
          These are one-off task rates. They are not the monthly salary for a housekeeper placement.{" "}
          <Link
            href="/hire-a-housekeeper"
            className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-4"
          >
            Hire a housekeeper
          </Link>{" "}
          covers the agency fee, who you pay, and how the monthly amount is agreed. Ready to book a visit?{" "}
          <Link
            href="/book-a-service"
            className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-4"
          >
            Book a service
          </Link>
          .
        </p>
      </Container>
    </main>
  );
}
