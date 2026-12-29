import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUSINESS } from "@/data/business";
import { getNurseryPhotos } from "@/sanity/lib/nursery-photos";
import { GallerySlideshow } from "@/components/home/GallerySlideShows";
import { LocationHero } from "@/components/locations/LocationHero";
import { LocationDetails } from "@/components/locations/LocationDetails";
import { LocationRooms } from "@/components/locations/LocationRooms";
import { LocationActivities } from "@/components/locations/LocationActivities";
import { LocationCta } from "@/components/locations/LocationCta";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BUSINESS.locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = BUSINESS.locations.find((item) => item.slug === slug);
  if (!location) return {};
  const titleName = location.shortName.toLowerCase().includes("nursery")
    ? location.shortName
    : `${location.shortName} Nursery`;

  return {
    title: `${titleName} | Eden Childcare`,
    description: `${location.strapline} ${location.display}.`,
  };
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const location = BUSINESS.locations.find((item) => item.slug === slug);
  if (!location) notFound();

  const photos = await getNurseryPhotos();
  const gallery = photos[slug] ?? [];

  return (
    <>
      <LocationHero location={location} heroPhoto={gallery[0]} />

      {gallery.length > 1 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <GallerySlideshow slides={gallery} />
          </div>
        </section>
      )}
      <LocationDetails location={location} />
      <LocationRooms location={location} />
      <LocationActivities location={location} />
      <LocationCta location={location} />
    </>
  );
}
