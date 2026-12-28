import { Link } from "react-router-dom";
import heroImg from "../assets/hero.jpeg";

export default function Landing() {
  return (
    <div>
      {/* Dark Forest Hero */}
      <section className="bg-forest-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-solar uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-solar" />
              <span>Neighbourhood Solar / Kenya</span>
            </div>

            <h1 className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Sharing Energy. Empowering Communities. Lighting Futures.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Share your surplus solar energy, find power close to home, and
              put more of what your neighbourhood generates to good use.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-solar px-6 py-3 text-sm font-semibold text-forest-950 shadow-sm transition hover:bg-solar-hover"
              >
                <span>Join Power Soko</span>
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                How it works
              </Link>
            </div>
          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-forest-800 shadow-2xl">
              <img
                src={heroImg}
                alt="Kenyan household with rooftop solar panels"
                className="h-[340px] w-full object-cover sm:h-[400px]"
              />    
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest-950/90 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-solar" />
                <span>Solar energy in motion</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 3-Column Feature Strip */}
      <section >
        <div className="mx-auto grid p-30 gap-6 sm:grid-cols-3 border-t border-sand-dark/60 py-4 bg-sand">
          <div className="flex items-center gap-3 bg-sand text-sm font-semibold text-forest-900">
            <SolarPanelMiniIcon className="h-5 w-5 shrink-0 text-forest-900" />
            <span>Locally generated solar</span>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-forest-900 sm:justify-center">
            <MeterMiniIcon className="h-5 w-5 shrink-0 text-forest-900" />
            <span>Connected-meter insights</span>
          </div>

          <div className="flex items-center gap-3 text-sm font-semibold text-forest-900 sm:justify-end">
            <CommunityMiniIcon className="h-5 w-5 shrink-0 text-forest-900" />
            <span>Built for Kenyan communities</span>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="flex items-center py-4 gap-2 text-xs font-semibold tracking-[0.14em] text-forest-800 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-solar py-4" />
            <span>The Platform</span>
          </div>

          <h2 className="mt-2 text-2xl font-bold text-forest-900 sm:text-3xl">
            Make the most of local power
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-forest-800/80 sm:text-base">
            Power Soko brings generation, sharing, and energy tracking into one
            place.
          </p>
          
          

          <div className="mt-8 bg-cream grid gap-6 py-6 md:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-forest-900">
               <SolarPanelMiniIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-forest-900">
                Share surplus power
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
                Turn extra generation into an offer and set the terms that work
                for your household.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-forest-900">
                <HomeMiniIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-forest-900">
                Find energy nearby
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
                Compare offers from verified local producers by price, distance,
                and availability.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-sand-dark/60 bg-white p-7 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-forest-900">
                <ChartMiniIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-forest-900">
                Understand your energy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
                See what you generate, use, and share with readings from your
                connected meter.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SolarPanelMiniIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 15l3-9h10l3 9H4z" />
      <path strokeLinecap="round" d="M9 6l-1.5 9M15 6l1.5 9M5.5 10.5h13M12 15v4M8 19h8" />
    </svg>
  );
}

function MeterMiniIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path strokeLinecap="round" d="M8 9h8M8 14h3M14 14h2" />
    </svg>
  );
}

function CommunityMiniIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <circle cx="9" cy="8" r="3" />
      <path strokeLinecap="round" d="M4 18c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
      <circle cx="16.5" cy="9.5" r="2.2" />
      <path strokeLinecap="round" d="M16.5 14c1.9 0 3.5 1.3 3.5 3.2" />
    </svg>
  );
}

function HomeMiniIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
    </svg>
  );
}

function ChartMiniIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M5 15l4-4 4 3 6-7" />
    </svg>
  );
}