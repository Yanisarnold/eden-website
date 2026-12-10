import Link from "next/link";
import { BUSINESS, roadNameWithoutNumber } from "@/data/business";
import { EnquiryButton } from "@/components/EnquiryModal";
import { FeeButton } from "@/components/FeeButton";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { getNurseryPhotos } from "@/sanity/lib/nursery-photos";

const photos = await getNurseryPhotos();

export function NurserCard() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {BUSINESS.locations.map((location, index) => {
        const gallery = photos[location.slug] ?? [];
        const address = `${roadNameWithoutNumber(location.line1)}, ${location.line2}, ${location.city}, ${location.postcode}`;
        const phone = "phone" in location ? location.phone : BUSINESS.phone;
        const ofsted =
          "ofsted" in location ? String(location.ofsted ?? "") : "";
        const tags: string[] =
          "tags" in location && Array.isArray(location.tags)
            ? (location.tags as string[])
            : [];
        const inspectionResult = false;
        return (
          <article
            key={location.shortName}
            className="group flex min-h-full flex-col overflow-hidden rounded-[1.8rem] border border-charcoal/10 bg-white shadow-[0_12px_35px_rgba(64,93,37,0.06)] transition duration-300 hover:-translate-y-1 hover:border-eden-green/45 hover:shadow-[0_20px_45px_rgba(64,93,37,0.12)]"
          >
            {gallery.length ? (
              <PhotoCarousel photos={gallery} eager={index < 2}>
                <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-eden-green shadow-sm">
                  {location.comingSoon ? "Opening soon" : "Eden nursery"}
                </span>
                {ofsted && (
                  <span className="pointer-events-none absolute right-4 top-4 z-10 flex items-center gap-2 rounded-2xl bg-white px-3 py-1.5 text-[13px] text-charcoal shadow-md">
                    <span className="h-[18px] w-[18px] rounded-full bg-green-500" />
                    Ofsted <b className="font-semibold">{ofsted}</b>
                  </span>
                )}
              </PhotoCarousel>
            ) : (
              <div className="flex aspect-[2] items-center justify-center gap-3 bg-sage-soft text-3xl text-eden-green">
                Eden {location.shortName}
              </div>
            )}
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <h3
                className="text-3xl font-light text-charcoal"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                {location.shortName}
                  {/* {ofsted ? (
              <div className="flex flex-col items-start gap-2">
                  <span className="flex items-center gap-3">
                    {[0].map((i) => (
                      <span
                        key={i}
                        className="h-5 w-5 shrink-0 rounded-full bg-[#2ecc40]"
                      />
                    ))}
                    </span> 
                </div>
            ) : (
              <p>No inspection result yet.</p>
            )} */}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-light">
                {address}
              </p>

              {location.hours && (
                <p className="mt-3 flex items-center gap-2 text-sm font-medium text-charcoal">
                  <svg
                    className="shrink-0 text-eden-green"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  {location.hours.replace(/^open\s+/i, "")}
                </p>
              )}
              {tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-eden-gold/50 bg-eden-gold/10 px-3.5 py-1.5 text-[13px] font-medium text-charcoal"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <a
                  href={phone.telUrl}
                  className="text-eden-green underline decoration-eden-gold underline-offset-4 hover:text-eden-green"
                >
                  {phone.display}
                </a>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-eden-green underline decoration-eden-gold underline-offset-4 hover:text-eden-green"
                >
                  Email us
                </a>
              </div>

              <div className="mt-auto pt-6">
                <Link
                  href={`/locations/${location.slug}`}
                  className="flex w-full items-center justify-center rounded-full bg-eden-green px-5 py-3.5 text-center text-xs font-medium uppercase tracking-[0.16em] text-white transition hover:bg-sage-dark"
                >
                  Explore location
                </Link>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <FeeButton
                    slug={location.slug}
                    location={location.shortName}
                    className="flex items-center justify-center rounded-full border border-eden-green/20 bg-sage-soft/60 px-3 py-3 text-center text-[11px] font-medium uppercase tracking-[0.08em] text-eden-green transition hover:border-eden-green/40 hover:bg-sage-soft"
                  />
                  <EnquiryButton
                    intent={
                      location.comingSoon ? "Register interest" : "Book a tour"
                    }
                    location={location.shortName}
                    className="flex items-center justify-center rounded-full border border-eden-green/20 bg-sage-soft/60 px-3 py-3 text-center text-[11px] font-medium uppercase tracking-[0.08em] text-eden-green transition hover:border-eden-green/40 hover:bg-sage-soft"
                  >
                    {location.comingSoon ? "Register" : "Book"}
                  </EnquiryButton>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
