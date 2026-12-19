"use client";

import { useEffect, useState } from "react";
import { APP_LINK, WHATSAPP } from "@/lib/content";

const steps = [
  {
    step: "01",
    title: "Find your fit",
    body: "Browse cleaner profiles, experience, customer feedback, schedules, and rates.",
    icon: "/marketing/icons/experience.png",
    iconHover: "/marketing/icons/experience-hover.png",
    tilt: "-rotate-[5deg]",
  },
  {
    step: "02",
    title: "Book in minutes",
    body: "Choose the service and time that work for your home, office, and routine.",
    icon: "/marketing/icons/calendar.png",
    iconHover: "/marketing/icons/calendar-hover.png",
    tilt: "rotate-[5deg]",
  },
  {
    step: "03",
    title: "Manage with confidence",
    body: "If a professional is unavailable, choose another or contact support. Repeat bookings stay in your account.",
    icon: "/marketing/icons/verification.png",
    iconHover: "/marketing/icons/verification-hover.png",
    tilt: "-rotate-[5deg]",
  },
] as const;

const clips = [
  {
    src: "/marketing/notifications/lock-screen.gif",
    poster: "/marketing/notifications/lock-screen-poster.jpg",
    title: "Lock screen alerts",
    body: "See booking updates the moment they land.",
  },
  {
    src: "/marketing/notifications/booking-sms.gif",
    poster: "/marketing/notifications/booking-sms-poster.jpg",
    title: "SMS confirmations",
    body: "Get clear texts when your booking is confirmed.",
  },
  {
    src: "/marketing/notifications/booking-completed.gif",
    poster: "/marketing/notifications/booking-completed-poster.jpg",
    title: "Booking completed",
    body: "Know when the job is done and ready for review.",
  },
] as const;

const VIDEO_TITLE = "Booking a Cleaner on Instaclean";
const YOUTUBE_ID = "m2gNove2jaY";

function NotificationClip({
  src,
  poster,
  title,
  body,
}: {
  src: string;
  poster: string;
  title: string;
  body: string;
}) {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const showGif = !reduceMotion || play;

  return (
    <figure className="mx-auto flex w-full max-w-[300px] flex-col items-center sm:max-w-none">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] bg-black shadow-[0_28px_70px_-28px_rgba(2,8,23,0.55)] ring-1 ring-inset ring-white/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center pt-3">
          <span className="h-1.5 w-20 rounded-full bg-white/25" aria-hidden />
        </div>
        <img src={showGif ? src : poster} alt={title} className="h-full w-full object-cover object-top" />
        {!showGif ? (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/35"
            aria-label={`Play ${title} demo`}
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-yellow text-ink">
              <PlayIcon className="h-6 w-6 translate-x-0.5" />
            </span>
          </button>
        ) : null}
      </div>
      <figcaption className="mt-6 max-w-xs text-center">
        <p className="text-lg font-semibold tracking-tight text-ink">{title}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-base">{body}</p>
      </figcaption>
    </figure>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5L8 5.5z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.16-3.45-8.44zM12.07 21.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
    </svg>
  );
}

export function HowInstacleanWorks() {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoOpen]);

  return (
    <div>
      <div className="max-w-3xl">
        <p className="inline-flex rounded-full bg-yellow px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink">How Instaclean works</p>
        <h2 id="how-it-works-heading" className="mt-5 text-balance text-[2.5rem] font-bold leading-[1.05] tracking-[-0.025em] text-ink md:text-6xl md:leading-none">
          Choice, clarity, and a cleaner space.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
          Instaclean makes it easier to find a professional who fits your needs, not just whoever happens to be available. Use the app to book, or ask us for a free quote.
        </p>
      </div>

      <div className="mt-10 inline-flex rounded-full bg-white p-1 ring-1 ring-line" role="tablist" aria-label="How to get started">
        <button
          type="button"
          role="tab"
          id="path-tab-app"
          aria-selected="true"
          aria-controls="path-panel-app"
          className="rounded-full bg-yellow px-5 py-2.5 text-sm font-semibold text-ink md:text-base"
        >
          Use the app
        </button>
        <a
          href="#quote"
          role="tab"
          id="path-tab-quote"
          aria-selected="false"
          className="rounded-full px-5 py-2.5 text-sm font-semibold text-muted no-underline hover:text-ink md:text-base"
          onClick={(event) => {
            const target = document.getElementById("quote");
            if (!target) return;
            event.preventDefault();
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
            history.replaceState(null, "", "#quote");
          }}
        >
          Get a free quote
        </a>
      </div>

      <div role="tabpanel" id="path-panel-app" aria-labelledby="path-tab-app">
      <div className="mt-10 flex flex-wrap gap-3">
        <a href={APP_LINK} className="inline-flex h-12 items-center justify-center rounded-xl bg-navy px-7 text-base font-semibold text-white no-underline hover:bg-navy-2">
          Get app
        </a>
        <a href={`${WHATSAPP}?text=book`} className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#128C7E] px-7 font-semibold text-white no-underline hover:bg-[#0e7368]">
          <WhatsAppIcon className="h-5 w-5" />
          Book on WhatsApp
        </a>
      </div>

      <div className="relative mt-16 grid gap-5 md:grid-cols-3 md:gap-6 lg:gap-8">
        {steps.map((item, index) => (
          <div key={item.step} className="relative">
            {index < steps.length - 1 ? (
              <span className="pointer-events-none absolute -right-4 top-14 z-10 hidden text-yellow lg:-right-5 lg:inline-flex xl:-right-6" aria-hidden>
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            ) : null}
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 min-w-12 items-center justify-center rounded-full bg-yellow px-3.5 text-base font-bold tabular-nums text-black">
                  {item.step}
                </span>
                <span className={`relative inline-flex h-14 w-14 shrink-0 ${item.tilt}`}>
                  <img src={item.icon} alt="" className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-0" />
                  <img src={item.iconHover} alt="" className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </div>
              <h3 className="mt-10 text-2xl font-bold tracking-tight text-ink md:text-[1.75rem]">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{item.body}</p>
            </article>
          </div>
        ))}
      </div>

      <div className="mt-28 lg:mt-36">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex rounded-full bg-yellow px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink">See it in action</p>
          <h2 id="how-to-book-heading" className="mt-6 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">
            How to Book on Instaclean
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
            Watch a short walkthrough of picking a service, choosing a time, and confirming your cleaner.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVideoOpen(true)}
          className="group relative mt-14 block w-full overflow-hidden rounded-2xl text-left lg:mt-16"
          aria-label={`Play video: ${VIDEO_TITLE}`}
        >
          <div className="relative aspect-video w-full bg-navy">
            <img src="/images/booking-walkthrough.jpg" alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" aria-hidden />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-ink shadow-lg transition group-hover:scale-105 sm:h-24 sm:w-24">
                <PlayIcon className="h-9 w-9 translate-x-0.5 sm:h-11 sm:w-11" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="inline-flex rounded-full bg-yellow px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Watch the walkthrough</p>
              <p className="mt-1.5 max-w-md text-base font-semibold text-white sm:text-lg">{VIDEO_TITLE}</p>
            </div>
          </div>
        </button>

        <div className="mt-24 lg:mt-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex rounded-full bg-yellow px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink">Notifications</p>
            <h3 className="mt-6 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">Stay updated</h3>
            <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
              From lock-screen alerts to SMS and job-complete notices, Instaclean keeps you informed at every step.
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-6xl justify-items-center gap-12 sm:grid-cols-3 sm:items-start sm:gap-8 lg:mt-16 lg:gap-12">
            {clips.map((clip) => (
              <NotificationClip key={clip.src} {...clip} />
            ))}
          </div>
        </div>
      </div>
      </div>

      {videoOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4" role="dialog" aria-modal="true" aria-label={VIDEO_TITLE}>
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Close video" onClick={() => setVideoOpen(false)} />
          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl bg-black">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink"
            >
              Close
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1`}
                title={VIDEO_TITLE}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
