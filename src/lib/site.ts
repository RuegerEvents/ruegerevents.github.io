export const site = {
  title: 'Rüger Events | Mehr als nur Veranstaltungstechnik',
  description: 'Rüger Events ist Ihr Partner für Veranstaltungstechnik, Planung, Organisation und mehr.',
  url: 'https://rueger.events',
  businessName: 'Rüger Events - Software und Veranstaltungstechnik',
  email: 'hannes@rueger.events',
};

export const mainMenu = [
  { name: 'Veranstaltungstechnik', url: '/events/' },
  { name: 'Projekte', url: '/projekte/' },
  { name: 'Produktentwicklung', url: '/products/' },
  { name: 'Partner', url: '/partners/' },
];

/** Sister brands, linked from the home page and the footer. */
export const brands = [
  {
    id: 'dein-ticket-shop',
    name: 'Dein-Ticket.Shop',
    url: 'https://about.dein-ticket.shop',
    text: 'Ticketing für Veranstaltungen aller Art: Vorverkauf, Abendkasse und Einlass, konform mit KassenSichV und DSFinV-K.',
    cta: 'Zu Dein-Ticket.Shop',
  },
  {
    id: 'tekkonaut',
    name: 'Tekkonaut',
    url: 'https://tekkonaut.com',
    text: 'Hardware und Software für Medien, Broadcast, Audio, Video und Licht – die Technik hinter der Show.',
    cta: 'Zu Tekkonaut',
  },
];

export const social = [
  { name: 'GitHub', link: 'https://github.com/RuegerEvents', image: '/social/github.svg' },
  { name: 'Email', link: `mailto:${site.email}`, image: '/social/email.svg' },
];

/** Same slug Hugo built for tag pages: lower case, spaces to dashes. */
export function tagSlug(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

/** dd.mm.yyyy, the format the Hugo site used. */
export function formatDate(date: Date): string {
  const d = String(date.getUTCDate()).padStart(2, '0');
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${d}.${m}.${date.getUTCFullYear()}`;
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', ndash: '–', mdash: '—', hellip: '…' };

function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
      if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
      return entities[e] ?? m;
    });
}

/** Plain-text teaser cut at a word boundary, like Hugo's `truncate 120 "..."`. */
export function excerpt(html: string | undefined, length = 120): string {
  const text = plainText(html ?? '').trim();
  if ([...text].length <= length) return text;
  const cut = [...text].slice(0, length).join('');
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd() + '...';
}

/** Turns a link from frontmatter into a usable href: site paths become root-relative, like Hugo's relURL. */
export function href(link: string | undefined): string | undefined {
  if (!link) return undefined;
  if (/^([a-z]+:|\/|#)/i.test(link)) return link;
  return '/' + link;
}
