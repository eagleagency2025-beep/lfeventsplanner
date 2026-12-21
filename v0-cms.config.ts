import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfólio de eventos',
      schema: z.object({
        title: z.string().min(1),
        titlePt: z.string().optional(),
        titleEs: z.string().optional(),
        description: fields.textarea().optional(),
        descriptionPt: fields.textarea().optional(),
        descriptionEs: fields.textarea().optional(),
        status: z.enum(['draft', 'published']).default('published'),
        category: z.enum(['weddings', 'coordination', 'celebrations']).default('weddings'),
        image: fields.image(),
      }),
    }),
  },
})
