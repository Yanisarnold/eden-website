import { defineField, defineType } from "sanity";

export const homepage = defineType({
  name: "homepage",
  title: "Homepage cover",
  type: "document",
  fields: [
    defineField({
      name: "heroImages",
      title: "Cover images (slideshow, drag to reorder)",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt text", type: "string" }),
          ],
        },
      ],
      validation: (r) => r.required().min(1).max(6),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Homepage cover" }),
  },
});
