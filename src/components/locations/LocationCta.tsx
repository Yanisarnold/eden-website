import { openStreetMapEmbedUrl } from "@/data/business";
import { EnquiryButton } from "@/components/admission/EnquiryModal";
import type { LocationData } from "./location-utils";

export function LocationCta({ location }: { location: LocationData }) {
  const mapEmbedUrl = openStreetMapEmbedUrl(location.coordinates);

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 px-6 lg:grid-cols-5">
        {/* Left: next step */}
        <div className="flex flex-col justify-between rounded-[2rem] bg-eden-green p-8 text-white shadow-[0_22px_60px_rgba(64,93,37,0.18)] md:p-10 lg:col-span-2">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.4em] text-white/70">
              Next Step
            </p>
            <h2
              className="mb-5 text-4xl font-light text-white"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              {location.comingSoon
                ? "Register your interest in our new nursery."
                : `Book a visit to Eden ${location.shortName}.`}
            </h2>
            <p className="leading-relaxed text-white/80">
              {location.comingSoon
                ? "Tell us your child's age and the days you'll need. We'll be in touch the moment enrolment opens for September 2026."
                : "Tell us your child's age, ideal start date and the days you need. The team will confirm current spaces and arrange the right tour time."}
            </p>
          </div>
          <EnquiryButton
            intent={location.comingSoon ? "Register interest" : "Book a tour"}
            location={location.shortName}
            className="mt-8 rounded-full bg-white px-8 py-4 text-center text-xs font-medium uppercase tracking-[0.22em] text-eden-green transition hover:bg-surface-warm"
          >
            {location.comingSoon
              ? "Register your interest"
              : `Enquire about ${location.shortName}`}
          </EnquiryButton>
        </div>

        {/* Right: map (or "coming soon" message) */}
        {location.comingSoon ? (
          <div className="flex min-h-[360px] items-center justify-center rounded-[2rem] border border-eden-green/15 bg-sage-soft/55 p-8 text-center lg:col-span-3">
            <p className="text-charcoal-light leading-relaxed">
              The exact location for our new nursery will be announced soon.
              Register your interest to hear first.
            </p>
          </div>
        ) : (
          <div className="min-h-[360px] overflow-hidden rounded-[2rem] border border-charcoal/10 bg-white shadow-[0_18px_50px_rgba(43,42,38,0.07)] lg:col-span-3">
            <iframe
              src={mapEmbedUrl}
              title={`Map for Eden ${location.shortName}`}
              width="100%"
              height="360"
              className="h-[360px] w-full"
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>
  );
}
