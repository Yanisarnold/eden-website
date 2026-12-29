import { LOCATION_SERVICES, type Service } from "@/data/business";
import { EnquiryButton } from "@/components/admission/EnquiryModal";
import { getNurseryLabel, type LocationData } from "./location-utils";

export function LocationRooms({ location }: { location: LocationData }) {
  const locationServices = location.services.map(
    (key) => LOCATION_SERVICES[key],
  );

  return (
    <section className="border-b border-charcoal/10 bg-white py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs tracking-[0.4em] uppercase text-mauve-dark mb-5">
            Rooms at {getNurseryLabel(location)}
          </p>
          <h2
            className="text-4xl md:text-5xl font-light text-charcoal mb-5"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Rooms and age groups at this nursery.
          </h2>
          <p className="text-charcoal-light leading-relaxed">
            Children are supported in age-appropriate groups, with routines,
            activities and care shaped around their stage. Ask the team which
            room best fits your child and what spaces are currently available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {locationServices.map((service, index) => {
            const { ageOverrides }: Service = service;
            const age = ageOverrides?.[location.shortName] ?? service.age;

            return (
              <article
                key={service.title}
                className="relative flex flex-col overflow-hidden rounded-[2rem] border border-eden-green/15 bg-white p-7 shadow-[0_18px_50px_rgba(43,42,38,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(64,93,37,0.12)] md:p-8"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5 bg-eden-green"
                  aria-hidden="true"
                />
                <div className="mb-6 flex items-center justify-between gap-4">
                  <p className="rounded-full bg-sage-soft px-4 py-2 text-[10px] uppercase tracking-[0.26em] text-mauve-dark">
                    {age}
                  </p>
                  <span
                    className="grid h-10 w-10 flex-none place-items-center rounded-full border border-eden-gold/45 bg-surface-warm text-xs font-medium text-eden-green"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                </div>
                <h3
                  className="mb-3 text-3xl font-light text-charcoal"
                  style={{ fontFamily: "var(--font-fraunces)" }}
                >
                  {service.title}
                </h3>
                <p className="mb-8 text-sm leading-relaxed text-charcoal-light">
                  {service.summary}
                </p>
                <EnquiryButton
                  intent={`Enquiry about ${service.title}`}
                  location={location.shortName}
                  className="mt-auto inline-flex items-center justify-between gap-4 rounded-full bg-eden-green px-6 py-4 text-left text-[11px] font-medium uppercase tracking-[0.16em] text-white transition hover:bg-sage-dark"
                >
                  <span>Enquire about {service.title}</span>
                  <span aria-hidden="true">→</span>
                </EnquiryButton>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
