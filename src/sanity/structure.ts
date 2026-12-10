import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .id("content")
    .items([
      S.listItem()
        .id("homepage")
        .title("Homepage cover")
        .child(S.document().schemaType("homepage").documentId("homepage")),
      S.listItem()
        .id("downloads")
        .title("Downloads (PDF)")
        .child(S.document().schemaType("downloads").documentId("downloads")),
      S.divider(),
      S.documentTypeListItem("nurseryLocation").title("Nursery photos"),
    ]);
