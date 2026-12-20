import { Link } from "react-router-dom";

const guideSteps = [
  {
    num: "01",
    title: "Source",
    subtitle: "Neighbourhood solar",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-solar">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Measure",
    subtitle: "Connected meter",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-solar">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path strokeLinecap="round" d="M8 9h8M8 14h4" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Match",
    subtitle: "Local marketplace",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-solar">
        <circle cx="9" cy="8" r="3" />
        <path strokeLinecap="round" d="M4 18c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
        <circle cx="17" cy="9" r="2.2" />
        <path strokeLinecap="round" d="M17 13.8c1.8 0 3.2 1.2 3.2 3" />
      </svg>
    ),
  },
];

const quickStartCards = [
  {
    num: "01",
    title: "Create an account",
    body: "Choose whether you want to share energy, buy it, or do both.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Verify your setup",
    body: "If you generate power, connect a supported meter and confirm your location.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path strokeLinecap="round" d="M8 9h8M8 14h4" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Explore or list",
    body: "Browse available energy or publish an offer for your own surplus.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 text-forest-900">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14a4 4 0 005.66 0l2.83-2.83a4 4 0 00-5.66-5.66L11.5 6.84" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 10a4 4 0 00-5.66 0l-2.83 2.83a4 4 0 005.66 5.66l1.33-1.33" />
      </svg>
    ),
  },
];

const faqs = [
  {
    q: "Do I need solar panels to join?",
    a: "No. You can join to find local energy without generating your own.",
  },
  {
    q: "Can I set an offer price?",
    a: "Yes. When you list surplus energy, you choose the price and amount available.",
  },
  {
    q: "What if my meter goes offline?",
    a: "Check its connection and last reading before listing any new surplus.",
  },
];

export default function HowItWorks() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-forest-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-solar uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>The Power Soko Guide</span>
            </div>

            <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
              Good energy travels locally.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
              See the path from solar generation to local energy offers, with
              connected meters keeping track along the way.
            </p>

            <div className="mt-8">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-solar px-5 py-3 text-sm font-semibold text-forest-950 transition hover:bg-solar-hover"
              >
                <span>Get started</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-forest-800/70 p-6">
              {guideSteps.map((step) => (
                <div
                  key={step.num}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-700/70">
                      {step.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {step.title}
                      </p>
                      <p className="text-xs text-white/70">{step.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-solar">{step.num}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start 3 Steps */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest-800 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-solar" />
            <span>Quick Start</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">
            Get connected in three steps
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {quickStartCards.map((card) => (
              <div
                key={card.num}
                className="rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand">
                    {card.icon}
                  </div>
                  <span className="text-xs font-semibold text-forest-800/60">
                    {card.num}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-forest-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metering & Readings */}
      <section className="bg-sand py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest-800 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>Metering &amp; Readings</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">
              Your meter makes it measurable.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-forest-800/85 sm:text-base">
              A connected meter logs what you generate and use. In My Energy,
              you can see the portion that&apos;s available to share.
            </p>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-forest-900">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M4 15l4-4 4 3 6-7" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-forest-900">
                  Usage at a glance
                </h3>
                <p className="mt-1 text-sm text-forest-800/80">
                  Track your own consumption and production over time.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-forest-900">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-forest-900">
                  A record for each exchange
                </h3>
                <p className="mt-1 text-sm text-forest-800/80">
                  Check the energy amount and transaction status in one place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest-800 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-solar" />
            <span>Good to Know</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">
            Common questions
          </h2>

          <div className="mt-8 divide-y divide-sand-dark/60 border-b border-sand-dark/60">
            {faqs.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="text-base font-bold text-forest-900">{item.q}</h3>
                <p className="mt-1.5 text-sm text-forest-800/80">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-sand py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-forest-900 px-8 py-10 text-white sm:flex-row sm:items-center sm:px-12">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Ready to get connected?
              </h2>
              <p className="mt-1.5 text-sm text-white/80">
                Set up a Power Soko account to start exploring your local energy
                network.
              </p>
            </div>
            <Link
              to="/register"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-solar px-5 py-3 text-sm font-semibold text-forest-950 transition hover:bg-solar-hover"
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