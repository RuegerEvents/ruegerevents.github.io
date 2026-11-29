import { defineCollection, reference } from 'astro:content';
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

/**
 * Projects under /projekte/. An entry with body text gets its own page;
 * one without (archive, small contributions) links straight to `link` or the repo.
 */
const projects = defineCollection({
  loader: glob({
    pattern: ['*.md', '*/index.md'],
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\/index\.md$|\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** own: our own projects · client: built for a client · contribution: open source we contribute to · archive: no longer maintained */
      group: z.enum(['own', 'client', 'contribution', 'archive']),
      /** One line, shown on cards and as the page subtitle. */
      summary: z.string(),
      weight: z.number().default(100),
      draft: z.boolean().default(false),
      logo: image().optional(),
      /** Screenshot or photo for the card and the page. */
      image: image().optional(),
      /** GitHub repository as owner/name. */
      repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/).optional(),
      link: z.string().url().optional(),
      linkLabel: z.string().optional(),
      /** Who runs it, for the later split between Rüger Events, Tekkonaut and personal projects. */
      org: z.enum(['rueger-events', 'tekkonaut', 'openhaunt', 'personal']).optional(),
      /** Active years, e.g. "2019–2022"; mostly for the archive. */
      years: z.string().optional(),
      tags: z.array(z.string()).default([]),
      /** Events where this project was in use. */
      events: z.array(reference('events')).default([]),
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

export const collections = { events, projects, home, services, partners, pages };
