import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

// One Markdown file per event in src/content/events/.
// The file name becomes the page address: 2026-11-14-intro-workshop.md -> /events/2026-11-14-intro-workshop/
const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(), // YYYY-MM-DD (first day)
    endDate: z.coerce.date().optional(), // last day, for events that run over several days
    time: z.string().optional(), // e.g. "6:00 pm"
    access: z.string().optional(), // who can take part, e.g. "IIT Delhi students graduating 2029 or later"
    venue: z.string(),
    kind: z.string(), // e.g. Workshop, Competition, Talk
    summary: z.string(),
    register: z.string().optional(), // registration link, if any
  }),
});

// What the club does: one Markdown file per activity in src/content/activities/.
const activities = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/activities" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
  }),
});

// Team and sponsors are short lists, so each lives in one YAML file.
const team = defineCollection({
  loader: file("src/data/team.yaml"),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    affiliation: z.string().optional(), // e.g. a faculty member's department, shown under the name
    group: z.string(),
    order: z.number(),
    linkedin: z.string().optional(),
  }),
});

const sponsors = defineCollection({
  loader: file("src/data/sponsors.yaml"),
  schema: z.object({
    name: z.string(),
    blurb: z.string(),
    order: z.number(),
    url: z.string().optional(),
    logo: z.string().optional(), // path under public/, e.g. /sponsors/acme.svg (shown in white)
    logoHeight: z.number().optional(), // px; raise it for logos that look small next to the others (default 40)
  }),
});

// Resources: a short list, kept in one YAML file and grouped by 'section' on the page.
const resources = defineCollection({
  loader: file("src/data/resources.yaml"),
  schema: z.object({
    title: z.string(),
    section: z.string(),
    note: z.string(), // one line on what it is and who it suits
    order: z.number(),
    kind: z.string().optional(), // e.g. Book, Course, Problem set, Article
    url: z.string().optional(),
  }),
});

export const collections = { events, activities, team, sponsors, resources };
