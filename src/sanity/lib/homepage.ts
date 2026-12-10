import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

export async function getHomepageHero() {
  const doc = await client.fetch(`*[_type == "homepage"][0]{ heroImages }`);
  return (doc?.heroImages ?? [])
    .filter((img: any) => img?.asset)
    .map((img: any) => ({
      src: urlFor(img).width(1920).auto("format").url(),
      alt: img.alt ?? "",
    }));
}
