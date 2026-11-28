import { getCollection, type CollectionEntry } from 'astro:content';
import { tagSlug } from './site';

export type EventEntry = CollectionEntry<'events'>;
export type SoftwareEntry = CollectionEntry<'software'>;

const published = <T extends { data: { draft: boolean } }>(e: T) => !e.data.draft;

/** Published events, newest first. */
export async function getEvents(): Promise<EventEntry[]> {
  const events = (await getCollection('events')).filter(published);
  return events.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Published software entries by weight. */
export async function getSoftware(): Promise<SoftwareEntry[]> {
  const items = (await getCollection('software')).filter(published);
  return items.sort((a, b) => a.data.weight - b.data.weight || a.data.date.getTime() - b.data.date.getTime());
}

export type Tag = { slug: string; title: string; count: number };

/** All event tags, alphabetical by slug; spellings like "Follow Spot" and "Follow-Spot" share one page. */
export async function getTags(): Promise<Tag[]> {
  const tags = new Map<string, Tag>();
  for (const event of await getEvents()) {
    for (const title of new Set(event.data.tags)) {
      const slug = tagSlug(title);
      const tag = tags.get(slug) ?? { slug, title, count: 0 };
      tag.count++;
      tags.set(slug, tag);
    }
  }
  return [...tags.values()].sort((a, b) => a.slug.localeCompare(b.slug));
}
