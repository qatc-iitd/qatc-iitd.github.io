import { getCollection, type CollectionEntry } from "astro:content";

// Site-wide settings. Replace placeholders here.
export const site = {
  name: "Quantitative & Algorithmic Trading Club",
  short: "QATC",
  institution: "IIT Delhi",
  tagline: "Quantitative finance and algorithmic trading for every IIT Delhi student. No finance background needed.",
  description: "The Quantitative & Algorithmic Trading Club: a student-led club at IIT Delhi for quantitative finance and algorithmic trading, founded in 2026.",
  email: "qatc.iitd@gmail.com",
  instagram: "https://www.instagram.com/qatc.iitd/",
  linkedin: "https://www.linkedin.com/company/109654057/",
  joinUrl: "#", // where "Join QATC" ultimately goes (form, group link)
};

// A link counts only once it is filled in; "#" and empty mean "not set yet".
export const real = (url?: string) => (url && url !== "#" ? url : undefined);

// Order of groups on the Team page. Groups not listed here follow, in file order.
export const teamGroups = ["Leadership", "Coordinators", "Faculty advisor"];

// Order of sections on the Resources page. Sections not listed here follow.
export const resourceSections: string[] = [];

export const nav = [
  { href: "/about/", label: "About" },
  { href: "/events/", label: "Events" },
  { href: "/resources/", label: "Resources" },
  { href: "/team/", label: "Team" },
  { href: "/sponsors/", label: "Sponsors" },
];

// Academic session runs July to June, e.g. "Session 2026–27".
export function session(now = new Date()): string {
  const y = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
  return `Session ${y}–${String(y + 1).slice(2)}`;
}

const tz = "Asia/Kolkata";
export const day = (d: Date) => d.toLocaleDateString("en-GB", { day: "2-digit", timeZone: tz });
export const mon = (d: Date) => d.toLocaleDateString("en-GB", { month: "short", timeZone: tz }).slice(0, 3);
const weekday = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", timeZone: tz });
const longDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: tz });
export const iso = (d: Date) => d.toISOString().slice(0, 10);

type Ev = CollectionEntry<"events">;

// Today's date in India, as midnight UTC, to compare with event dates (also midnight UTC).
const todayIST = () => new Date(new Date().toLocaleDateString("en-CA", { timeZone: tz }));

// An event counts as past only after its last day.
const lastDay = (e: Ev) => e.data.endDate ?? e.data.date;
export const isPast = (e: Ev) => lastDay(e) < todayIST();

const longMonthYear = (d: Date) => d.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: tz });
const num = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", timeZone: tz });

// "Saturday, 24 October 2026" or "Thursday–Sunday, 12–15 November 2026"
export function fullWhen(e: Ev): string {
  const a = e.data.date, b = e.data.endDate;
  if (!b) return `${weekday(a)}, ${longDate(a)}`;
  const sameMonth = mon(a) === mon(b);
  const range = sameMonth ? `${num(a)}–${num(b)} ${longMonthYear(b)}` : `${num(a)} ${mon(a)} – ${longDate(b)}`;
  return `${weekday(a)}–${weekday(b)}, ${range}`;
}

// "Saturday" or "12–15 Nov", for short meta lines
export const shortWhen = (e: Ev) =>
  e.data.endDate ? `${num(e.data.date)}–${num(e.data.endDate)} ${mon(e.data.endDate)}` : weekday(e.data.date);

// Upcoming vs past is decided when the site is built, so rebuild after an event passes.
export async function getEvents() {
  const all = await getCollection("events");
  const upcoming = all.filter((e) => !isPast(e)).sort((a, b) => +a.data.date - +b.data.date);
  const past = all.filter((e) => isPast(e)).sort((a, b) => +b.data.date - +a.data.date);
  return { upcoming, past, next: upcoming[0] as Ev | undefined };
}

export const eventHref = (e: Ev) => `/events/${e.id}/`;
