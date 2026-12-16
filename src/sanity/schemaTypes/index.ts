import { type SchemaTypeDefinition } from "sanity";
import { blockContentType } from "./blockContentType";
import { location } from "./locations";
import { homepage } from "./homePageHero";
import { downloads } from "./downloads";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blockContentType, location, homepage, downloads],
};

// fixd
