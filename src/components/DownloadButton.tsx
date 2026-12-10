import { getDownload } from "@/sanity/lib/getDownloads"; // use the file where you put getDownload

export async function DownloadButton() {
  const file = await getDownload();
  if (!file) return null;

  return (
    <a
      href={file.href}
      download
      className="inline-flex rounded-full bg-eden-green px-7 py-3 text-white"
    >
      {file.label}
    </a>
  );
}
