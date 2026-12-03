import type { CollectionConfig } from "payload"

export const Categories: CollectionConfig = {
  slug: "categories",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: { description: "URL-safe identifier, e.g. rings" },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      admin: {
        description:
          "Square or near-square product shot works best (e.g. 800×800px). " +
          "After uploading, open the image and drag the FOCAL POINT (crosshair) " +
          "onto the main subject — the category card crops around that point so " +
          "the jewelry stays centred on all screen sizes.",
      },
    },
    {
      name: "cardPreview",
      type: "ui",
      admin: {
        components: {
          Field: "/components/admin/CategoryCardPreview#CategoryCardPreview",
        },
      },
    },
  ],
}
