# QATC website

The website of the Quantitative & Algorithmic Trading Club, IIT Delhi. Built with [Astro](https://astro.build) as a static site.

## Run it

Needs Node.js 22.12 or newer. Astro is pinned to 7.3.8 because Astro 7.4+ needs Node 22.22 or newer; upgrade Node before upgrading Astro.

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # writes the finished site to dist/
```

## What's where

| Path | What it is |
|---|---|
| `src/pages/` | One file per page: Home, About, Events (+ one page per event), Resources, Team, Sponsors |
| `src/content/`, `src/data/` | The content: events, activities, team, sponsors, resources |
| `src/lib/site.ts` | Site settings (tagline, links, menu) and date helpers |
| `src/components/`, `src/layouts/`, `src/styles/` | Masthead, footer, shared layout and the global stylesheet |
| `public/` | Logo, sponsor logos, link-preview card |
| `scripts/og-card/` | Source and renderer for the link-preview card |
| `PRODUCT.md` | Product facts and content rules (what the site may and may not say) |
| `DESIGN.md` | The design system: colours, type, spacing, components, motion |
| `directions/` | The four design directions explored before the build (reference only, not part of the site) |
| `.mcp.json` | Playwright MCP for Claude Code |
| `.claude/skills/` | Claude Code skills used on this project |

Upload the `dist/` folder to any static host (GitHub Pages, Vercel, Netlify).

Once you know the live address, set `site` in `astro.config.mjs` (e.g. `site: "https://your-domain"`) and rebuild. WhatsApp and LinkedIn need it to show the link-preview card.

### Link-preview card

`public/og-card.png` is the 1200×630 image shown when the site is shared. To change it, edit `scripts/og-card/card.html`, then run:

```bash
npm run og-card
```

## Edit content

Some of these still hold placeholders (coordinator names, the join link, resources, page intros).

| What | Where |
|---|---|
| Tagline, email, social links, join link | `src/lib/site.ts` |
| Events | `src/content/events/` (one Markdown file per event) |
| What we do | `src/content/activities/` (one file per activity) |
| Team | `src/data/team.yaml` (group order: `teamGroups` in `src/lib/site.ts`) |
| Sponsors | `src/data/sponsors.yaml` (logos go in `public/sponsors/`; shown in white; `logoHeight` resizes one) |
| Resources | `src/data/resources.yaml` (section order: `resourceSections` in `src/lib/site.ts`) |
| About page text | `src/pages/about.astro` |

### Add an event

Copy any file in `src/content/events/`, rename it (the name becomes the page address), and edit the top block:

```yaml
---
title: "Intro to market making"
date: 2026-11-14          # YYYY-MM-DD (first day)
endDate: 2026-11-15       # optional; for events over several days
time: "6:00 pm"           # optional
venue: "LHC 108"
kind: "Workshop"
summary: "One line shown in listings."
access: "All IIT Delhi students"  # optional; who can take part
register: "https://..."   # optional; adds a Register button
---
Longer description goes here.
```

Upcoming vs past is decided when the site is built (India time), so rebuild and re-upload after an event passes. Don't add events the club hasn't announced publicly yet (see `PRODUCT.md`).

## Design

The site is set as a research journal: black ground, white Gloock and Source Serif type, hairline rules, green only on primary buttons. Rules are in `DESIGN.md`; `directions/` holds the four directions explored before Direction 1 was chosen.
