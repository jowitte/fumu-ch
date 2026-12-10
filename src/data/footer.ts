// Site footer: an overview of the whole website in columns, rendered by
// src/components/Footer.astro at the bottom of every page (Jochen, 2026-12-10;
// plan docs/plans/2026-12-10-footer-overview.md).
//
// A column lists fixed links and placeholders that expand from the content:
// «pillars» from the registry in src/data/pillars.ts, «themes» from
// src/data/series.ts (only themes with at least one published Perspektive).
// A new pillar or theme therefore shows up here without touching this file.

import type { Series } from './series';

export type FooterLink = { href: string; label: string; external?: boolean };
export type FooterSource = 'pillars' | 'themes';
type FooterEntry = FooterLink | { from: FooterSource };
export type FooterColumnSpec = { title: string; entries: readonly FooterEntry[] };
export type FooterColumn = { title: string; links: FooterLink[] };

export const footer: readonly FooterColumnSpec[] = [
  {
    title: 'Leistungen',
    entries: [{ href: '/was-wir-tun/', label: 'Was wir tun' }, { from: 'pillars' }],
  },
  {
    title: 'Perspektiven',
    entries: [
      { href: '/perspektiven/', label: 'Alle Perspektiven' },
      { from: 'themes' },
      { href: '/ai-crawler-radar/', label: 'AI-Crawler-Radar' },
      { href: '/rss.xml', label: 'RSS-Feed' },
    ],
  },
  // The planned update section gets its link here, below «Über fumu», once the
  // page exists (vault note fumu.ch, task «Update-Section»).
  {
    title: 'fumu',
    entries: [
      { href: '/about/', label: 'Über fumu' },
      { href: '/kontakt/', label: 'Kontakt' },
      { href: 'mailto:hello@fumu.ch', label: 'hello@fumu.ch' },
      { href: 'https://www.linkedin.com/company/fumu-gmbh/', label: 'LinkedIn', external: true },
    ],
  },
  {
    title: 'Rechtliches',
    entries: [
      { href: '/impressum/', label: 'Impressum' },
      { href: '/datenschutz/', label: 'Datenschutz' },
      { href: '/agb/', label: 'AGB' },
    ],
  },
];

/** Replaces each placeholder with the links of its source, in place. */
export const resolveFooter = (
  spec: readonly FooterColumnSpec[],
  sources: Record<FooterSource, FooterLink[]>,
): FooterColumn[] =>
  spec.map(column => ({
    title: column.title,
    links: column.entries.flatMap(entry => ('from' in entry ? sources[entry.from] : [entry])),
  }));

/**
 * Theme pages that have at least one published Perspektive, in registry order
 * (the order of /perspektiven/themen/). A theme without posts would link to an
 * empty page.
 */
export const themeLinks = (
  registry: Record<string, Pick<Series, 'name'>>,
  publishedSeries: Iterable<string | undefined>,
): FooterLink[] => {
  const used = new Set(publishedSeries);
  return Object.entries(registry)
    .filter(([slug]) => used.has(slug))
    .map(([slug, theme]) => ({ href: `/perspektiven/themen/${slug}/`, label: theme.name }));
};
