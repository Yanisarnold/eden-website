import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { NURSERY_PHOTOS, type NurseryPhoto } from "../../data/nursery-media"; // adjust to your file's real name/path

export async function getNurseryPhotos(): Promise<
  Record<string, NurseryPhoto[]>
> {
  const docs: { slug: string; photos?: SanityPhoto[] }[] = await client.fetch(
    `*[_type == "nurseryLocation"]{ slug, photos[]{ alt, asset, crop, hotspot } }`,
  );
  const result = { ...NURSERY_PHOTOS };
  for (const doc of docs) {
    if (!doc.photos?.length) continue;
    result[doc.slug] = doc.photos.map((p) => ({
      src: urlFor(p).width(1200).height(810).fit("crop").auto("format").url(),
      alt: p.alt ?? `Eden ${doc.slug} nursery`,
    }));
  }
  return result;
}

type SanityPhoto = {
  alt?: string;
  asset?: { _ref: string };
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number; height: number; width: number };
};
