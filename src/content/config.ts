import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    author: z.string(),
    ogImage: z.string().optional(),
    tags: z.array(z.string()).optional(),
    language: z.enum(['da', 'en']),
  }),
});

const videos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    embedUrl: z.string(),
    pubDate: z.date(),
    category: z.string(),
    tags: z.array(z.string()).optional(),
    language: z.enum(['da', 'en']),
  }),
});

const podcasts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string(),
    links: z.array(z.object({ label: z.string(), url: z.string() })),
    pubDate: z.date(),
    tags: z.array(z.string()).optional(),
    language: z.enum(['da', 'en']),
  }),
});

const deals = defineCollection({
  type: 'content',
  schema: z.object({
    companyName: z.string(),
    description: z.string(),
    promoCode: z.string(),
    website: z.string(),
    logo: z.string().optional(),
    category: z.string(),
    language: z.enum(['da', 'en']),
  }),
});

const support = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    language: z.enum(['da', 'en']),
  }),
});

// 3D print designs: one Markdown file each, see "Adding a 3D print" in README.md
const prints = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** 4:3 picture for the card and link previews, and on the page when there is no 3D view */
    image: z.string(),
    /** Describes the picture for screen readers */
    imageAlt: z.string(),
    /** Optional 3D views, one per version. `path` is a .glb under /public, `image` a 4:3
     *  picture of that version, shown until the 3D view has loaded */
    models: z
      .array(z.object({ name: z.string(), path: z.string(), image: z.string(), imageAlt: z.string() }))
      .default([]),
    /** Buttons under the 3D view. `turn` and `tilt` say where it is seen from, in degrees:
     *  0 and 0 is straight at the front of the model */
    views: z.array(z.object({ label: z.string(), turn: z.number(), tilt: z.number().default(0) })).default([]),
    /** Files under /public. Sizes are read at build time */
    files: z.array(z.object({ label: z.string(), note: z.string().optional(), path: z.string() })).min(1),
    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    /** Place in the list, lowest first. Without one, a design comes after those that have one, newest first */
    order: z.number().default(Infinity),
    pubDate: z.date(),
    language: z.enum(['da', 'en']),
  }),
});

export const collections = { blog, videos, podcasts, deals, support, prints };