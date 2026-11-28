import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const person = z.object({
  name: z.string(),
  instagram: z.string().optional(),
});

/** One event (a "Referenz"): a folder with index.md and its photos. */
const events = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/events', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      draft: z.boolean().default(false),
      /** Free-text date shown instead of `date`, e.g. "27.03. – 05.04.2024". */
      eventDate: z.string().optional(),
      heroSubHeading: z.string().optional(),
      heroBackground: image().optional(),
      thumbnail: image().optional(),
      tags: z.array(z.string()).default([]),
      images: z.array(image()).default([]),
      crew: z.array(z.object({ role: z.string(), members: z.array(person) })).default([]),
      thanks: z.array(person).default([]),
    }),
});

/** Software projects shown under /software/. */
const software = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/software', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      draft: z.boolean().default(false),
      weight: z.number().default(0),
      heroHeading: z.string().optional(),
      heroSubHeading: z.string().optional(),
      logo: image().optional(),
      category: z.string().optional(),
      link: z.string().url().optional(),
      linkLabel: z.string().optional(),
    }),
});

/** A tile or strip: home page quarters and the service cards on /events/. */
const tile = ({ image }: { image: () => z.ZodType }) =>
  z.object({
    title: z.string(),
    weight: z.number().default(0),
    background: image().optional(),
    button: z.string().optional(),
    buttonLink: z.string().optional(),
    theme: z.string().optional(),
    backgroundBlur: z.string().optional(),
    backgroundGradient: z.string().optional(),
  });

const home = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/home' }),
  schema: tile,
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: tile,
});

const partners = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/partners' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      weight: z.number().default(0),
      draft: z.boolean().default(false),
      image: image(),
      background: image().optional(),
      button: z.string().optional(),
      buttonLink: z.string().optional(),
    }),
});

/** Stand-alone pages: imprint, privacy, contact, and the intro texts of section pages. */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      heroHeading: z.string().optional(),
      heroSubHeading: z.string().optional(),
      heroBackground: image().optional(),
    }),
});

export const collections = { events, software, home, services, partners, pages };
