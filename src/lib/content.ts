import { getCollection, type CollectionEntry } from 'astro:content';
import { tagSlug } from './site';

export type EventEntry = CollectionEntry<'events'>;
export type ProjectEntry = CollectionEntry<'projects'>;

const published = <T extends { data: { draft: boolean } }>(e: T) => !e.data.draft;

/** Published events, newest first. */
export async function getEvents(): Promise<EventEntry[]> {
  const events = (await getCollection('events')).filter(published);
  return events.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Published projects by weight, then title. */
export async function getProjects(): Promise<ProjectEntry[]> {
  const items = (await getCollection('projects')).filter(published);
  return items.sort((a, b) => a.data.weight - b.data.weight || a.data.title.localeCompare(b.data.title, 'de'));
}

/** Whether a project has its own page (it has body text). */
export function hasPage(project: ProjectEntry): boolean {
  return Boolean(project.body?.trim());
}

/** Where a project card links to: its own page, else its link, else its repository. */
export function projectHref(project: ProjectEntry): string | undefined {
  if (hasPage(project)) return `/projekte/${project.id}/`;
  return project.data.link ?? (project.data.repo ? `https://github.com/${project.data.repo}` : undefined);
}

/** Projects that list the given event under `events`. */
export async function getProjectsForEvent(eventId: string): Promise<ProjectEntry[]> {
  return (await getProjects()).filter((p) => p.data.events.some((e) => e.id === eventId));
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
