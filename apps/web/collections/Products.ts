import type { CollectionConfig } from "payload"

function toSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

export const Products: CollectionConfig = {
  slug: "products",
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.title && !data?.slug) {
          data.slug = toSlug(data.title)
        }
        return data
      },
    ],
  },
  access: {
    read: () => true,
  },
  admin: {
    components: {
      beforeListTable: [
        {
          path: "@/components/admin/AssignNavItemAction#AssignNavItemAction",
        },
      ],
    },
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
      admin: {
        hidden: true,
      },
    },
    {
      name: "sku",
      type: "text",
    },
    {
      name: "price",
      type: "number",
      required: true,
    },
    {
      name: "compareAtPrice",
      type: "number",
    },
    {
      name: "images",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      admin: {
        description: "Default product images shown before any option is selected.",
      },
    },
    {
      name: "variantImages",
      type: "array",
      label: "Images by Variant",
      admin: {
        description: "Upload a full set of images for each colour or variant. The option value must match exactly what you typed in Options (e.g. Gold, Silver).",
      },
      fields: [
        {
          name: "optionValue",
          type: "text",
          required: true,
          admin: {
            description: "Must match the option value exactly, e.g. Gold",
          },
        },
        {
          name: "images",
          type: "upload",
          relationTo: "media",
          hasMany: true,
          required: true,
        },
        {
          name: "maxQuantity",
          type: "number",
          admin: {
            description: "Max units a customer can add to cart for this variant. Leave blank to use the product-level limit or site default (10).",
          },
        },
      ],
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
    },
    {
      name: "collection",
      type: "relationship",
      relationTo: "collections",
    },
    {
      name: "materials",
      type: "array",
      fields: [
        {
          name: "material",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "options",
      type: "array",
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
        },
        {
          name: "values",
          type: "array",
          fields: [
            {
              name: "value",
              type: "text",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "description",
      type: "richText",
    },
    {
      name: "craftsmanship",
      type: "richText",
    },
    {
      name: "isNew",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "isFeatured",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "inStock",
      type: "checkbox",
      defaultValue: true,
    },
    {
      name: "maxQuantity",
      type: "number",
      admin: {
        description: "Maximum units a customer can add to cart. Leave blank to use the site default (10).",
      },
    },
    {
      name: "codAvailable",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description: "Allow Cash on Delivery for this product.",
      },
    },
  ],
}
