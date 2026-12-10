import { cache } from "react";
import { client } from "@/sanity/lib/client";
import { FEE_DOCUMENTS } from "@/data/fee-documents";

const file = (f: string) => `${f}.asset->{ url, originalFilename }`;

export const getFeeDocuments = cache(
  async (): Promise<Record<string, string | null>> => {
    const docs = await client.fetch(`*[_type == "downloads"][0]{
    "all": ${file("pdf")},
    "croydon": ${file("croydon")},
    "streatham": ${file("streatham")},
    "rochester": ${file("rochester")},
    "holden-park": ${file("holdenPark")}
  }`);

    const result: Record<string, string | null> = { ...FEE_DOCUMENTS };
    for (const [slug, f] of Object.entries(docs ?? {}) as [string, any][]) {
      if (f?.url) {
        result[slug] =
          `${f.url}?dl=${encodeURIComponent(f.originalFilename ?? "fees.pdf")}`;
      }
    }
    return result;
  },
);
