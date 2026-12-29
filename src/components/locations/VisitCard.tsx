import {
  BUSINESS,
  roadNameWithoutNumber,
  whatsappLink,
  type LocationAvailability,
} from "@/data/business";
import type { LocationData } from "./location-utils";

export function VisitCard({ location }: { location: LocationData }) {
  const availability: LocationAvailability = location.availability;
  const locationPhone = "phone" in location ? location.phone : BUSINESS.phone;
  const locationWhatsApp = whatsappLink(
    `Hi Philomena, I found Eden Childcare online - could I ask about ${location.shortName} availability and book a tour?`,
  );

  return (
    <div className="rounded-[2rem] border border-charcoal/10 border-t-4 border-t-eden-gold bg-white/95 p-7 shadow-[0_22px_60px_rgba(43,42,38,0.10)] backdrop-blur-sm md:p-8 lg:col-span-5">
      <p className="text-[10px] tracking-[0.3em] uppercase text-mauve-dark mb-4">
        {location.comingSoon ? "Register your interest" : "Visit this nursery"}
      </p>

      {location.comingSoon ? (
        availability.note && (
          <p className="text-charcoal-light leading-relaxed mb-6">
            {availability.note}
          </p>
        )
      ) : (
        <address className="not-italic text-charcoal leading-relaxed mb-6">
          <span className="block font-medium">
            Eden Childcare {location.shortName}
          </span>
          <span className="block text-charcoal-light">
            {roadNameWithoutNumber(location.line1)}
          </span>
          <span className="block text-charcoal-light">{location.line2}</span>
          <span className="block text-charcoal-light">{location.city}</span>
          <span className="block text-charcoal-light">{location.postcode}</span>
          <a
            href={locationPhone.telUrl}
            className="mt-3 block text-eden-green underline decoration-eden-gold underline-offset-4"
          >
            {locationPhone.display}
          </a>
          <span className="mt-2 block text-sm text-charcoal-light">
            Opening hours: {location.hours}
          </span>
        </address>
      )}

      {!location.comingSoon && (
        <div className="mb-6 rounded-[1.75rem] border border-mauve/15 bg-mauve-soft/60 p-5">
          <p className="text-[10px] tracking-[0.28em] uppercase text-mauve-dark mb-2">
            {availability.label}
          </p>
          <p
            className="text-lg font-light text-charcoal"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            {availability.headline}
          </p>
          {availability.note && (
            <p className="mt-2 text-sm text-charcoal-light leading-relaxed">
              {availability.note}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
        <a
          href={locationWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-mauve px-6 py-3.5 text-center text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-mauve-dark"
        >
          {location.comingSoon ? "Register interest" : "Ask on WhatsApp"}
        </a>
        {!location.comingSoon && (
          <a
            href={location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-eden-green/20 bg-sage-soft/70 px-6 py-3.5 text-center text-xs font-medium uppercase tracking-[0.2em] text-mauve transition hover:border-eden-green/40 hover:bg-sage-soft"
          >
            Open in Maps
          </a>
        )}
      </div>

      {"googleReview" in location && location.googleReview && (
        <p>
          <a
            className="google-review mt-3 block text-eden-green underline decoration-eden-gold underline-offset-4 text-sm text-center"
            href={location.googleReview}
            target="_blank"
            rel="noopener noreferrer"
          >
            Already with us? Leave a Google review
          </a>
        </p>
      )}
    </div>
  );
}
