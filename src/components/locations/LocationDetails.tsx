import Link from "next/link";
import { LOCATION_SERVICES } from "@/data/business";
import type { LocationData } from "./location-utils";

const visitSteps = [
  "Tell us your child's age, preferred start date and the days you need.",
  "We'll confirm current spaces, funding options and the room that matches their age.",
  "Visit the nursery to meet the team, see the rooms and ask any final questions.",
];

export function LocationDetails({ location }: { location: LocationData }) {
  const roomNames = location.services
    .map((key) => LOCATION_SERVICES[key].title)
    .join(" and ");

  const locationFacts = [
    `Area: ${location.localArea}`,
    `Rooms: ${roomNames}`,
    `Availability: ${location.availability.headline}`,
    ...("hours" in location ? [`Opening hours: ${location.hours}`] : []),
  ];

  return (
    <section className="border-y border-charcoal/10 bg-surface-warm py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 lg:grid-cols-2">
        {/* Left: at a glance */}
        <div className="rounded-[2rem] border border-charcoal/10 bg-white p-7 shadow-[0_18px_50px_rgba(43,42,38,0.06)] md:p-9">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-mauve-dark">
            Nursery details
          </p>
          <h2
            className="mb-8 text-4xl font-light text-charcoal md:text-5xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Eden {location.shortName} at a glance.
          </h2>
          <div className="divide-y divide-charcoal/10">
            {locationFacts.map((item) => (
              <div key={item} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <span
                  className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-sage-soft text-sm text-eden-green"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <p className="leading-relaxed text-charcoal-light">{item}</p>
              </div>
            ))}
          </div>
          <Link
            href="/locations"
            className="mt-8 inline-flex rounded-full border border-eden-green/20 bg-sage-soft/70 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-eden-green transition hover:border-eden-green/40 hover:bg-sage-soft"
          >
            Compare nurseries
          </Link>
        </div>

        {/* Right: plan your visit */}
        <div className="rounded-[2rem] bg-eden-green p-7 text-white shadow-[0_22px_60px_rgba(64,93,37,0.18)] md:p-9">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-white/70">
            Plan your visit
          </p>
          <h2
            className="mb-8 text-4xl font-light text-white md:text-5xl"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Come and see the nursery in person.
          </h2>
          <div className="divide-y divide-white/20">
            {visitSteps.map((item) => (
              <div key={item} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <span
                  className="mt-2 h-2 w-2 flex-none rounded-full bg-eden-gold"
                  aria-hidden="true"
                />
                <p className="leading-relaxed text-white/85">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
