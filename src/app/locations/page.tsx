import type { Metadata } from "next";
import { whatsappLink } from "@/data/business";
import { LocationMapClient } from "@/components/map/LocationMapClient";
import { EnquiryButton } from "@/components/admission/EnquiryModal";
import { NurserCard } from "@/components/cards/NurseryCards";

export const metadata: Metadata = {
  title: "Our Nurseries |Eden Childcare",
  description:
    "Find Eden Childcare nurseries in Croydon, Streatham, Rochester and Holden Park in Tunbridge Wells.",
};

export default function LocationsPage() {
  return (
    <>
      <section className="bg-white py-8 md:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <LocationMapClient />
        </div>
      </section>

      <section id="nurseries" className="bg-white pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-xs tracking-[0.35em] uppercase text-eden-green">
                Our nursery locations
              </p>
              <h2
                className="text-4xl font-light text-charcoal md:text-5xl"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                A warm welcome, wherever you start.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-charcoal-light">
              Every location has its own page with the address, rooms, map and
              quickest route to ask about a place.
            </p>
          </div>
          {/* nurseries card on all nurseries pages */}
          <NurserCard />
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-surface-warm py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-xs tracking-[0.4em] uppercase text-eden-green">
              Admissions
            </p>
            <h2
              className="text-4xl font-light leading-tight text-charcoal md:text-5xl"
              style={{ fontFamily: "var(--font-fraunces)" }}
            >
              Find the Eden nursery closest to you.
            </h2>
          </div>
          <div className="space-y-5 leading-relaxed text-charcoal-light">
            <p>
              For current availability, funded places and tour times, contact
              the Eden team directly. We&apos;ll confirm spaces at the nursery
              nearest you and help arrange a visit.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <EnquiryButton
                intent="Book a tour"
                className="rounded-full bg-eden-green px-8 py-4 text-center text-xs font-medium tracking-[0.25em] uppercase text-white transition hover:bg-sage-dark"
              >
                Book a tour
              </EnquiryButton>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-eden-green/20 bg-sage-soft/70 px-8 py-4 text-center text-xs font-medium uppercase tracking-[0.25em] text-eden-green transition hover:border-eden-green/40 hover:bg-sage-soft"
              >
                WhatsApp Eden
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
