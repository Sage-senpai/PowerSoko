import { Link } from "react-router-dom";
import aboutHeroImg from "../assets/about-hero.jpeg";

const values = [
  {
    title: "Community first",
    body: "Help neighbours make decisions about where their energy comes from and how it's shared.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
        <circle cx="9" cy="8" r="3" />
        <path strokeLinecap="round" d="M4 18c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
        <circle cx="16.5" cy="9.5" r="2.2" />
        <path strokeLinecap="round" d="M16.5 14c1.9 0 3.5 1.3 3.5 3.2" />
      </svg>
    ),
  },
  {
    title: "Clear information",
    body: "Show what an offer includes, what it costs, and how much energy is available.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M5 15l4-4 4 3 6-7" />
      </svg>
    ),
  },
  {
    title: "Better use of solar",
    body: "Make it easier to put locally generated energy to work instead of leaving surplus unused.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
];

export default function AboutUs() {
  return (
    <div>
      {/* Dark Forest Hero */}
      <section className="bg-forest-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-20">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-solar uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>About Power Soko</span>
            </div>

            <h1 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
              Energy that belongs to the community.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
              Power Soko connects Kenyan households so they can make better use
              of locally generated solar energy.
            </p>

            <div className="mt-8">
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3 text-sm font-semibold text-forest-950 shadow-sm transition hover:bg-solar-hover"
              >
                <span>How it works</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Image Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-forest-800 shadow-2xl">
              <img
                src={aboutHeroImg}
                alt="Kenyan home in Homa Bay"
                className="h-[340px] w-full object-cover sm:h-[400px]"
              />
              <div className="absolute bottom-3.5 left-3.5 rounded-md bg-forest-950/85 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-sm">
                Homa Bay, Kenya · Brian Ayara · CC BY-SA 4.0
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest-800 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>Why We Exist</span>
            </div>
            <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-forest-900 sm:text-4xl">
              Sharing Energy. Empowering Communities. Lighting Futures.
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-forest-800/85 sm:text-base lg:col-span-6">
            <p>
              Solar power is already part of daily life for many Kenyan
              households. Yet the energy a home produces and what it uses
              don&apos;t always match.
            </p>
            <p>
              Power Soko gives households a place to log their surplus and share
              it with neighbours. A connected meter and a clear transaction
              record make each exchange easier to understand.
            </p>
          </div>
        </div>
      </section>

      {/* What We Value */}
      <section className="bg-sand py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest-800 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-solar" />
            <span>What We Value</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">
            What guides our work
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand">
                  {item.icon}
                </div>
                <h3 className="mt-6 text-lg font-bold text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Bigger Picture */}
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest-800 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>The Bigger Picture</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">
              A better-connected local grid.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-forest-800/85 sm:text-base">
              Behind every energy exchange are real homes, real meter readings,
              and shared decisions about how local power is used.
            </p>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-forest-900">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 15l3-9h10l3 9H4z" />
                  <path strokeLinecap="round" d="M9 6l-1.5 9M15 6l1.5 9M5.5 10.5h13M12 15v4M8 19h8" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-forest-900">
                  For solar households
                </h3>
                <p className="mt-1 text-sm text-forest-800/80">
                  More options for what to do with extra generation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-forest-900">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 14a4 4 0 005.66 0l2.83-2.83a4 4 0 00-5.66-5.66L11.5 6.84" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 10a4 4 0 00-5.66 0l-2.83 2.83a4 4 0 005.66 5.66l1.33-1.33" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-forest-900">
                  For local communities
                </h3>
                <p className="mt-1 text-sm text-forest-800/80">
                  A better view of the clean energy available nearby.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-sand py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-forest-900 px-8 py-10 text-white sm:flex-row sm:items-center sm:px-12">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Find your place in the network.
              </h2>
              <p className="mt-1.5 text-sm text-white/80">
                Start with what your household can share or what it needs.
              </p>
            </div>
            <Link
              to="/register"
              className="inline-flex shrink-0 items-center gap-5 rounded-lg bg-solar px-5 py-3 text-sm font-semibold text-forest-950 transition hover:bg-solar-hover"
            >
              <span>Join Power Soko</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}