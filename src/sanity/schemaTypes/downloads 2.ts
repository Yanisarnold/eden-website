import { defineField, defineType } from "sanity";

const pdfField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "file",
    options: { accept: "application/pdf" },
  });

export const downloads = defineType({
  name: "downloads",
  title: "Fee PDFs",
  type: "document",
  fields: [
    pdfField("pdf", "All nurseries fees (PDF)"),
    pdfField("croydon", "Croydon fees (PDF)"),
    pdfField("streatham", "Streatham fees (PDF)"),
    pdfField("rochester", "Rochester fees (PDF)"),
    pdfField("holdenPark", "Holden Park fees (PDF)"),
  ],
  preview: { prepare: () => ({ title: "Fee PDFs" }) },
});
