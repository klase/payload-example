import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    resizeOptions: {
      withoutEnlargement: true,
    },
    adminThumbnail: 'small',
    imageSizes: [
      {
        name: 'small',
        width: 100,
        height: 100,
      },
      {
        name: 'large',
        width: 1000,
        height: 1000,
      },
    ],
  },
}
