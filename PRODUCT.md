# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: **Astro**, built as a fully static site. Events, projects, and team members live as Markdown content collections, so adding an event means adding one file rather than editing page code. Static output keeps hosting portable (GitHub Pages, Vercel, Netlify, or any static host), which matters because hosting and maintainers are still undecided.

## Users

Undergraduate students at IIT Delhi, 1st through 4th year, who are curious about quant but not yet committed. They are exploring: they may have heard the word "quant," know someone who interned at a trading firm, or like maths and coding and are wondering where it leads. They arrive with little or no finance background and are deciding whether this is worth their time.

## Product Purpose

The website for the **Quantitative and Algorithmic Trading Club (QATC), IIT Delhi**: a student-led club founded in 2026 for quantitative finance and algorithmic trading. It exists to make curious students feel that quants do cool, interesting work, and to turn that curiosity into showing up.

Success: an exploring student leaves wanting to come to a QATC event (a workshop, talk, or competition).

## Positioning

QATC is where IIT Delhi students get hands-on with quant: they learn it in workshops, test it in competitions, build it in projects and research, and meet the firms that do it for real. The site should show students doing the work, not describe quant from the outside.

Its distinct domain (from the club's October 2026 formation proposal): the mathematically rigorous, programming-heavy, markets-specific intersection of probability, stochastic calculus, statistics and algorithmic trading. It is not a rival to existing IIT Delhi clubs: the Economics and Finance Club (general finance literacy, not rigorous or programming-heavy), IGTS (game theory, occasional quant-adjacent events), ANCC (algorithms, no markets), ARIES (general AI/ML), BnC (consulting) and DevClub (general software). Core domains: mathematical foundations; derivatives and instruments; trading strategies; research methodology; machine learning for markets; algorithmic trading systems; quant problem solving.

## Operating Context

- **Club activities:** sessions and workshops (Breaking Into Quant done; guest lectures and hands-on workshops planned); competitions (QuantStorm 2026 co-organised, "Think Beyond O(n²)" in progress, Global Market Making Games participation); the Research Team (strategies, microstructure, options and volatility, ML for markets; peer reviews, mentorship across batches); Winter of Quant (planned flagship project programme).
- **Structure:** faculty advisor Prof. Neeraj Joshi (Department of Mathematics); Overall Coordinator, Co-Overall Coordinator and Panel; then two coordinators for each of four verticals: Education, Competitions & Events, Research, and Outreach, Sponsorship & Operations. Names supplied 2026-12-09, in src/data/team.yaml.
- **Recruitment:** open to all departments, years and programmes, no finance background needed. The Research Team recruits via a form, then an interview for shortlisted candidates.
- **Primary next step:** come to an event. Events are the entry point for newcomers, so upcoming events must always be easy to find.
- **Content changes:** events, projects, and the team roster turn over through the year and with each academic cohort.

## Capabilities and Constraints

- Pages: Home, About, Events (with a page per event), Resources, Team, Sponsors. Resources content is pending from the user (page added 2026-10-26 with marked placeholders).
- Primary action on the site is coming to an event; "Join QATC" is secondary (confirmed 2026-10-26).
- The site informs and invites; it has no sign-in, member area, or application system.
- **Open decisions:** who maintains the site after launch, and where it is hosted. The stack is chosen so either can be decided later.
- A general membership sign-up link is not yet provided (joinUrl in src/lib/site.ts stays a marked placeholder).

## Brand Commitments

- Name: **Quantitative and Algorithmic Trading Club**, short form **QATC**, at **IIT Delhi**.
- An existing logo must be kept: public/qatc-logo.png (supplied 2026-10-25), used as-is, never redrawn.
- **Keep planned events secret** until the club announces them publicly (user, 2026-10-26: "let them be a surprise"). Do not mention Winter of Quant, "Think Beyond O(n²)", planned guest lectures or workshops, puzzle or strategy contests, reading groups, or the Quant Team's planned activities (peer reviews, meetups, mentorship) anywhere on the site. Only show what is already public, e.g. on the club's Instagram.
- Describe QATC as a **student-led club, founded in 2026**. Do **not** mention CAIC or claim affiliation with any council: QATC is not currently under CAIC (user, 2026-10-26).
- Contacts: qatc.iitd@gmail.com · instagram.com/qatc.iitd · linkedin.com/company/109654057.

## Evidence on Hand

In the project:

- Logo: public/qatc-logo.png.
- Events (src/content/events/): QuantStorm 2026; Global Market Making Games qualifier (24 Oct 2026, 150+ IIT Delhi students played); Breaking Into Quant (25 Oct 2026, online, 100+ attended although open only to 2029-or-later graduates); GMMG campus final (12–15 Nov 2026, top fifteen); GMMG world final 12 Dec 2026 (live streamed). Qualifier date 24 Oct 2026 confirmed by the user.
- Community claim (user, 2026-10-26): IIT Delhi has the most active quant community of any college in India, by a wide margin. Always shown with its evidence (the turnout figures above, QuantStorm and Quantfest results), never alone.
- Sponsors (src/data/sponsors.yaml): Jane Street and Optiver (Title Sponsors, QuantStorm 2026), QRT (Associate Title Sponsor).
- QuantStorm 2026 results (formation proposal): 2,118 registrations from 400+ institutions; 39 finalists from 14 campuses; IIT Delhi fielded 9 of 39 finalists, held rank 1 in both rounds and won outright; 98% of surveyed participants would return.
- Campus context (formation proposal; use sparingly): 75+ quant internship offers to IIT Delhi students last season (34 from foreign firms); 812 offline registrations and 144 regional qualifiers from IIT Delhi at IICPC Global Quantfest 2026.

- Sponsor logos (public/sponsors/): official SVGs taken from janestreet.com, optiver.com and qube-rt.com on 2026-10-26, shown in white via CSS.

Confirmed to exist, not yet in the project: real event photos.

Not provided, so do not fabricate: member counts, alumni placements, testimonials, or quotes. The QuantStorm winner is named in the proposal but kept off the site unless the user asks. Placeholder slots for these must be clearly marked as placeholders, never filled with invented numbers or names.

## Product Principles

1. **Show the work.** Make quant feel exciting through what members actually do: strategies, competitions, problems, and puzzles. Avoid abstract finance talk.
2. **Beginner-first.** Assume a first-year with zero finance background. Explain jargon or skip it; never make a visitor feel they are already behind.
3. **Every path leads to an event.** Whatever a visitor reads, the next event and how to attend are one step away.
4. **Real over claimed.** Use real photos, real firm names, and real member work. When something is missing, leave a visible gap rather than inventing it.
5. **Easy to keep current.** Content structure must survive yearly turnover of club leadership.
