import { getFeeDocuments } from "@/sanity/lib/getDownloads";

export async function DownloadButton() {
  const { all: url } = await getFeeDocuments();
  if (!url) return null;

  return (
    <a
      href={url}
      download
      className="inline-flex rounded-full bg-eden-green px-7 py-3 text-white"
    >
      Download all fees (PDF)
    </a>
  );
}
