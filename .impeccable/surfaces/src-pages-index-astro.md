---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/about.astro","src/pages/events/index.astro","src/pages/team.astro","src/pages/sponsors.astro"]
---

# Site: Home, About, Events, Resources, Team, Sponsors

Scope: the QATC website's five pages plus per-event detail pages. Home is Persuade; About, Resources, Team and Sponsors are Read; Events is Read with an action. Audience and product truth live in PRODUCT.md.

Primary action: come to an event. The next event appears in working form (date, title, venue, details/register) inside the home hero. "Join QATC" is secondary. Content is placeholder until the club supplies it; no invented names, stats, tiers or quotes.

Chosen direction: Direction 1, Research journal (user-chosen from four HTML sketches in directions/; sketch at directions/1-journal.html is the composition the build matches).

Home is only the title page (title, tagline, next event); it does not repeat sections from the other pages. Each of About, Events, Team and Sponsors exists only on its own page (user decision, 2026-10-26).

Memorable moment: the home page reads as a paper's title page, and the next event sits inside its Abstract.

Unresolved: join process, sponsor names and logos, team names and groups, event data, tagline, hosting.

## Direction contract

THESIS: The club as a publication. Every page is a page of one journal: title page, contents, listings, masthead, acknowledgements. Refuses the category default of a centred hero over three icon cards and a sponsor logo wall.

OWN-WORLD: Pure black ground, white ink, grey-white secondary (#b9b9b9). Gloock display serif for titles and big dates; Source Serif 4 for text with true small caps for meta. Hairline white rules separate entries; a double rule opens closing sections. Green #4BCB30 only on primary buttons and the masthead strap rule that copies the logo lockup (white caps, green caps on a green rule). Red only inside the logo. Square buttons, no radii, no shadows, no cards.

STORY: A curious first-year sees a serious, beautifully set club, sees the next event on the first screen and goes to it, then uses the masthead to visit each page on its own. Inner pages keep the journal grammar: About as an article with sidenotes, Events as forthcoming listings plus an archive of back issues, Team as an editorial masthead, Sponsors as acknowledgements, Resources as a reading list.

FIRST VIEWPORT: Masthead row (wordmark left, nav centre, issue line right), then the logo-grammar strap. Below, the club name in Gloock at ~6rem across columns 1-9, "IIT Delhi" in small caps under it. Columns 10-12 hold the Abstract: tagline, a rule, then Next event with big date, title, venue and the green primary button; "Join QATC" as a text link under it.

FORM: Research journal title page; #3 on my ordered list, pinned by the user. seed:9b63119983fdabcb

Signature interaction and motion: link underlines grow from the left on hover and focus (transform only, ~220ms); current page holds the underline. Below-the-fold sections settle into place once on scroll (8px rise and fade, 600ms, 50ms stagger; user request 2026-10-27). A ribbon of fine white strands (RibbonField) sits behind Home's title page and each inner page's title band: sharp folds, light mesh, dissolving ends; draws in once, mesh drifts slowly, sparkles breathe; never crosses body text (user approved 2026-10-27). Hover motion is gated to fine pointers. Nothing loops; reduced motion keeps only a short fade.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
