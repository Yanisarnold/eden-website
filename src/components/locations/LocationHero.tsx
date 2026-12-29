import Image from "next/image";
import type { LocationData } from "./location-utils";
import { VisitCard } from "./VisitCard";

export function LocationHero({
  location,
  heroPhoto,
}: {
  location: LocationData;
  heroPhoto?: { src: string };
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-charcoal/10 bg-ivory pb-16 pt-20 md:pb-24 md:pt-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        {heroPhoto && (
          <Image
            src={heroPhoto.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-80"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/85 via-ivory/78 to-ivory" />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-end gap-10 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.4em] uppercase text-mauve-dark mb-6">
            {location.comingSoon ? "Eden — new nursery" : "Eden"}
          </p>
          <h1
            className="text-5xl md:text-7xl font-light leading-tight text-charcoal"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            {location.comingSoon ? (
              <>
                Opening
                <br />
                <span className="script text-mauve">September 2026.</span>
              </>
            ) : (
              <>
                {location.shortName}
                <br />
                <span className="script text-mauve">nursery care.</span>
              </>
            )}
          </h1>
          <p className="mt-8 text-lg text-charcoal-light leading-relaxed max-w-2xl">
            {location.overview}
          </p>
        </div>

        <VisitCard location={location} />
      </div>
    </section>
  );
}
