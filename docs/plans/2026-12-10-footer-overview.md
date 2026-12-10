# Footer as an overview of the site

Status 2026-12-10, branch `main`. Task «Fusszeile von fumu.ch zur Übersicht über die ganze Website ausbauen» in the vault note fumu.ch (stream fumu Marketing). Model: onelog.ch (repo onelog-website, commit `603be35`).

## Context

Until now the plum base ended in one line: copyright on the left, AI-Crawler-Radar, Impressum, Datenschutz, AGB and hello@fumu.ch on the right. Jochen wants an overview of the whole site at the bottom of every page, as on onelog.ch: columns with a title, below a fine line only the copyright.

## Decisions (Jochen, 2026-12-10, all as proposed)

1. Four columns, not five: «Über fumu» and «Kontakt» share the column «fumu» (on its own, «Über fumu» would have had one link).
2. Column titles: «Leistungen», «Perspektiven», «fumu», «Rechtliches».
3. The LinkedIn company page becomes visible in the footer (so far only in the JSON-LD).
4. The planned update section gets its link in the column «fumu» once the page exists; no dead link before.
5. The newsletter line above the footer stays; «Newsletter» does not appear again in a column.
6. The RSS feed is listed under «Perspektiven».

## Columns

| Column | Links | Source |
| --- | --- | --- |
| Leistungen | Was wir tun, then every pillar | `src/data/pillars.ts` |
| Perspektiven | Alle Perspektiven, every theme with a published post, AI-Crawler-Radar, RSS-Feed | `src/data/series.ts` plus `isPublished` |
| fumu | Über fumu, Kontakt, hello@fumu.ch, LinkedIn | `src/data/footer.ts` |
| Rechtliches | Impressum, Datenschutz, AGB | `src/data/footer.ts` |

## Implementation

- `src/data/footer.ts`: column spec (fixed links plus placeholders `{ from: 'pillars' | 'themes' }`), `resolveFooter` and `themeLinks`. Tests in `footer.test.ts`, including one that fails when a fixed internal link has no route.
- `src/components/Footer.astro`: renders the columns as one `nav` with a heading per column, `aria-current` on the current page, external links in a new tab. No JavaScript. Replaces the old `footer.fuss` in `Sockel.astro`.
- Layout: all columns side by side (`repeat(var(--columns), auto)`, `space-between`) down to 640 px, two columns below. Four columns still fit a tablet in portrait; at 820 px two columns looked lost.
- Colours by rule 6: column titles as labels in blush (caps, 13 px), links in saffron (`--link`), copyright in blush. Both hairlines sit on `.container` elements and span the side margins like the other lines of the base.
- No soft hyphens needed: fumu.ch sets no `hyphens: auto`, and no label is a single long word.

## Steps

- [x] Propose columns, Jochen decides
- [x] `footer.ts` with tests, `Footer.astro`, wire into `Sockel.astro`
- [x] `npm run build`, `npx vitest run`, `scripts/overflow-check.mjs` at 400 px
- [x] Screenshots at 1440, 1024, 820, 660 and 400 px
- [x] Repo CLAUDE.md: footer under Design-System > Sockel
- [x] Local review by Jochen
- [x] Deploy on Jochen's go
