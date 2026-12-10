import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { footer, resolveFooter, themeLinks, type FooterColumnSpec } from './footer';

describe('resolveFooter', () => {
  it('expands placeholders in place and keeps fixed links around them', () => {
    const spec: FooterColumnSpec[] = [
      {
        title: 'A',
        entries: [{ href: '/a/', label: 'A' }, { from: 'themes' }, { href: '/z/', label: 'Z' }],
      },
      { title: 'B', entries: [{ from: 'pillars' }] },
    ];
    const columns = resolveFooter(spec, {
      pillars: [{ href: '/p/', label: 'P' }],
      themes: [
        { href: '/t1/', label: 'T1' },
        { href: '/t2/', label: 'T2' },
      ],
    });
    expect(columns.map(c => c.links.map(l => l.href))).toEqual([['/a/', '/t1/', '/t2/', '/z/'], ['/p/']]);
  });

  it('leaves no trace of a source without entries', () => {
    const [column] = resolveFooter([{ title: 'A', entries: [{ from: 'pillars' }] }], { pillars: [], themes: [] });
    expect(column.links).toEqual([]);
  });
});

describe('themeLinks', () => {
  const registry = { b: { name: 'Bee' }, a: { name: 'Ay' }, c: { name: 'Cee' } };

  it('keeps registry order and drops themes without published posts', () => {
    expect(themeLinks(registry, ['c', undefined, 'b', 'c'])).toEqual([
      { href: '/perspektiven/themen/b/', label: 'Bee' },
      { href: '/perspektiven/themen/c/', label: 'Cee' },
    ]);
  });
});

describe('footer', () => {
  // Fixed internal links must point at a page; a renamed route breaks here
  // instead of leaving a dead link at the bottom of every page.
  const routeFile = (href: string) => {
    const path = href.replace(/^\/|\/$/g, '');
    return [`src/pages/${path}.astro`, `src/pages/${path}/index.astro`, `src/pages/${path}.ts`].find(existsSync);
  };

  const internal = footer.flatMap(c => c.entries).filter(e => 'href' in e && e.href.startsWith('/'));

  it.each(internal.map(e => ('href' in e ? e.href : '')))('%s has a route', href => {
    expect(routeFile(href)).toBeDefined();
  });

  it('marks every link to another host as external', () => {
    const links = footer.flatMap(c => c.entries).filter(e => 'href' in e && e.href.startsWith('http'));
    expect(links.every(e => 'external' in e && e.external)).toBe(true);
  });
});
