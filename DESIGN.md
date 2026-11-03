---
name: QATC, IIT Delhi
description: The Quantitative & Algorithmic Trading Club website, set as one research journal in white ink on black.
colors:
  ink-black: "#000000"
  paper-white: "#ffffff"
  margin-grey: "#b9b9b9"
  hairline: "rgba(255, 255, 255, .22)"
  hairline-strong: "rgba(255, 255, 255, .7)"
  strap-green: "#4bcb30"
typography:
  display-xl:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(3.25rem, 7.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.012em"
  display-l:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(2.75rem, 5.6vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  display-m:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(2rem, 3.4vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.05
  display-s:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(1.625rem, 2.4vw, 2.125rem)"
    fontWeight: 400
    lineHeight: 1.1
  date-numeral:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "2.75rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "lnum, tnum"
  standfirst:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.8vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  date-numeral-lead:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "lnum, tnum"
  date-numeral-narrow:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "lnum, tnum"
  date-numeral-compact:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "lnum, tnum"
  lead:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  small-caps:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontWeight: 400
    letterSpacing: "0.09em"
    fontFeature: "c2sc, smcp, lnum"
rounded:
  none: "0px"
spacing:
  space-1: "8px"
  space-2: "16px"
  space-3: "24px"
  space-4: "40px"
  space-5: "64px"
  space-6: "104px"
  gutter: "clamp(16px, 5vw, 64px)"
  col-gap: "clamp(16px, 2vw, 32px)"
components:
  button-primary:
    backgroundColor: "{colors.strap-green}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.none}"
    padding: "0 26px"
    height: "52px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "0 26px"
    height: "52px"
  nav-link:
    textColor: "{colors.paper-white}"
    typography: "{typography.body}"
    padding: "4px 0"
  listing-row:
    textColor: "{colors.paper-white}"
    padding: "24px 0"
  sidenote:
    textColor: "{colors.margin-grey}"
    padding: "16px 0 0"
---

# Design System: QATC, IIT Delhi

## Overview

**Creative North Star: "The Research Journal"**

Every page is a page of one journal set in white ink on a black ground. Home is the title page, with the next event sitting inside its Abstract. About reads as an article with sidenotes, Events as forthcoming listings plus an archive of back issues, Team as an editorial masthead, Sponsors as acknowledgements. Hierarchy comes from typesetting: a high-contrast display serif, a text serif with true small caps, hairline rules between entries and a twelve-column grid with hanging section titles. Nothing is boxed.

The density is generous and calm, more like a printed page than an app. The only colour beyond black, white and one grey belongs to the club's own logo. Green appears where the logo lockup's grammar is borrowed (the masthead strap) and on the one primary action per region. Red lives only inside the logo artwork. The surface is flat: no radii, no shadows, no cards, no fills behind content.

The logo is the club's PNG (640×640, on black), cropped with CSS geometry into a wordmark and a lockup. It is never redrawn, recoloured or traced.

**Key Characteristics:**
- Pure black ground, white ink, one grey for secondary text and meta.
- Gloock for titles and big date numerals; Source Serif 4 for everything else, with true small caps for meta.
- Hairline white rules separate entries; a stronger rule opens a list; a double rule opens closing sections.
- Section titles hang in columns 1–3, content starts at column 5.
- Square everything. Flat everything.
- Motion: underlines grow from the left on hover, and sections below the first screen settle into place once as they scroll into view.

## Colors

A monochrome journal page with one borrowed signal colour.

### Primary
- **Strap Green** (strap-green): Taken from the logo lockup. Used on the primary button (one per page region), on the masthead strap's rule and its second line of caps, and for the interaction states that must be seen: the focus outline, the text-selection fill and the skip link. Never used for headings, body text, decoration or backgrounds.

### Neutral
- **Ink Black** (ink-black): The page ground everywhere, including html, body and the theme colour. Also the text colour on green.
- **Paper White** (paper-white): Primary ink for headings, body text, the current nav item and ghost button text.
- **Margin Grey** (margin-grey): Secondary text: standfirsts on inner pages, meta lines, venues, month abbreviations, sidenotes, footer lists, empty states and placeholder copy.
- **Hairline** (hairline): The default 1px rule between list entries, under section tops and between footer rows.
- **Hairline Strong** (hairline-strong): The rule that opens a list or a block (first listing row, the Abstract, event facts, the masthead strap top, the footer top), the ghost button border, the double rule on closing sections and dashed placeholder outlines.

### Named Rules
**The Borrowed Green Rule.** Green is the logo's colour, not the site's. It appears only on the primary button, the masthead strap and focus/selection states. Secondary actions use the ghost button. If a second green fill appears in one region, one of them is wrong.

**The Logo-Only Red Rule.** The logo's red (#E52222) exists only inside the logo image. It is not a token and never appears in CSS.

## Typography

**Display Font:** Gloock (with Times New Roman, serif)
**Body Font:** Source Serif 4 Variable, optical sizing on (with Georgia, serif)
**Label Font:** Source Serif 4 at weight 600; meta uses the same face in true small caps

**Character:** A sharp, high-contrast display serif for titles over a sturdy, readable text serif. It reads like the cover and body of a printed paper, not a tech landing page.

### Hierarchy
- **Display XL** (400, clamp 3.25–6rem, 0.98, balanced): The home title-page heading only. Once per site.
- **Display L** (400, clamp 2.75–4.75rem, 1, balanced): The h1 on inner pages and event pages.
- **Display M** (400, clamp 2–2.75rem, 1.05): Hanging section titles; the event date line.
- **Display S** (400, clamp 1.625–2.125rem, 1.1): Entry titles in contents lists (activities).
- **Date Numeral** (Gloock 400, 2.75rem; 2.25rem under 900px; 3.25rem in the home Abstract; 1.75rem in compact lists; lining tabular figures): The day number in every date. The month follows in small caps grey.
- **Standfirst** (400, clamp 1.25–1.5rem, 1.4, max 34ch): Intro sentence under an inner-page h1, in grey.
- **Body** (400, 1.125rem, 1.55, prose max 65ch): Running text.
- **Lead** (400, 1.375rem, 1.4): One-line statements that sit above an action: the home tagline and next-event title, closing-section call-to-action text, Team names.
- **Nav** (400, 1.0625rem): Masthead navigation, the session line and the strap caps.
- **Label** (600, 1rem, 1.3, sentence case): Small structural headings inside a block, e.g. Abstract, Next event, footer column heads.
- **Small Caps** (true all-small-caps, 0.09em tracking, lining figures): Meta such as month names, event type, roles, the session line, fact terms and the byline under the home title. The masthead strap uses wider tracking (0.16em).

### Named Rules
**The True Small Caps Rule.** Meta is set with `font-variant-caps: all-small-caps`, never with uppercase text and a smaller font size.

**The Gloock Numerals Rule.** Big date numbers are set in the display face. Dates are a headline element in this journal, not a table cell.

## Layout

The page uses a 1320px max-width wrap with a fluid gutter and a twelve-column grid with a fluid column gap. Inner sections use one shell: a block with a hairline top and 104px vertical padding (64px under 900px), its title hanging in columns 1–3 and its content from column 5 to 12. Articles narrow the text to columns 5–9 and put sidenotes in columns 10–12. On the home title page the h1 spans columns 1–9 and the Abstract sits in 10–12, aligned to the bottom.

Listings are a three-part grid: date (7.5rem), title with small-caps type under it, venue right-aligned. Under 900px the venue drops under the title and the date column narrows to 5.5rem. At 900px and below every hanging title and body spans the full width, stacked. The spacing scale is 8, 16, 24, 40, 64 and 104px.

**The Hanging Title Rule.** Section titles hang in the left three columns and content starts at column five. The empty fourth column is the margin of the page, so don't fill it.

## Elevation & Depth

The system is flat. There are no shadows, no tonal surface layers and no fills behind content. Depth and grouping come entirely from rules (hairline, strong hairline, double) and from type scale. The only movement off the page plane is the primary button's 2px lift on hover.

**The Rules-Not-Boxes Rule.** Entries are separated by horizontal rules, never put inside cards, panels or tinted containers.

## Shapes

Every corner is square (0px radius) on buttons, placeholders and logo crops. Lines are horizontal: 1px hairlines between entries, a stronger 1px rule to open a list or a block, a 3px double rule to open closing sections. The one non-solid line is the 1px dashed strong-hairline outline that marks an empty sponsor-logo slot. The logo is shaped only by rectangular CSS crops of the club PNG (wordmark 566:266, lockup 566:350).

## Components

### Buttons
Square, solid, quietly tactile.
- **Shape:** square corners (0px), minimum height 52px, horizontal padding 26px, label in the text face at 600, 1.0625rem.
- **Primary:** green fill with black text and a green 1px border. Use one per page region, for the main action (Register, Event details, See upcoming events).
- **Hover / Focus:** lifts 2px over 160ms using the house ease (mouse and trackpad only; touch gets no hover motion); on press it returns to place. Focus shows the global 2px green outline offset 4px. Reduced motion removes the lift transition.
- **Ghost:** transparent with white text and a strong-hairline border that turns full white on hover. Used for every secondary action (How to join, Join QATC beside a primary).

### Underline Link
The signature hover motion.
- **Style:** inherits the surrounding colour and has no text-decoration. A 1px currentColor line sits 2px below and grows from the left (scaleX, 220ms, house ease cubic-bezier(0.23, 1, 0.32, 1)) on hover (fine pointers only) and focus.
- **Held state:** the current nav item and standalone text links (Join QATC, See upcoming events, breadcrumbs) keep the underline drawn. Links that wrap a listing row or a contents entry draw the underline on the title inside them.
- **Reduced motion:** the transition is removed and the underline appears instantly.

### Navigation (Masthead)
- **Row:** wordmark crop (92px wide) on the left, four nav links centred (1.0625rem), session line on the right in small caps grey.
- **Strap:** under the row, opened by a strong hairline: white small caps "Quantitative & Algorithmic", a green rule, green small caps "Trading Club IITD", then a short green rule. It copies the logo lockup's grammar. Under 900px the nav wraps to its own row and the white half of the strap is dropped.

### Listing Row
- **Structure:** Gloock day numeral + small-caps grey month · title (1.5rem) with small-caps event type under it · venue in grey, right-aligned.
- **Rules:** a strong hairline above the first row and a hairline under each row. 24px vertical padding (16px when compact).
- **Empty:** a grey sentence under a strong hairline. Never an invented entry.

### Sidenote / Facts
- **Sidenote:** grey, 1rem/1.5, opened by a hairline, in the right-hand columns beside the prose.
- **Facts list (event page):** small-caps grey terms over values, each row closed by a hairline, the list opened by a strong hairline.

### Placeholder Slot
Missing content stays visible as a gap. Unset links ("#") render as grey plain text ("Instagram link placeholder"), not as dead anchors. A missing sponsor logo is a dashed strong-hairline rectangle with "Logo" in small caps grey.

## Do's and Don'ts

### Do:
- **Do** keep the ground pure black (ink-black) and set all secondary text in margin-grey.
- **Do** use one green primary button per page region and the ghost button for every other action.
- **Do** separate entries with 1px hairlines, open lists with the strong hairline, and open closing sections with the 3px double rule.
- **Do** hang section titles in columns 1–3 and start content at column 5.
- **Do** set meta in true small caps and big date numerals in Gloock.
- **Do** use the club's PNG logo through the existing crops only.
- **Do** keep motion to four things: the growing underline, the 2px button and icon lift (both hover-gated to fine pointers), the once-only scroll reveal, and the ribbon (draw-in, slow mesh drift, sparkles). Remove the hover motion under reduced motion.

### Ribbon

- **What:** a ribbon of fine white strands (`src/components/RibbonField.astro`) with sharp mitred folds, a light crossing mesh inside it, two brighter edge lines with a faint halo, small sparkles on its corners, and ends that dissolve into the black. Approved 2026-10-27, from a gold line-ribbon reference translated to the site's white ink.
- **Home (`variant="hero"`):** behind the title page, following the logo's rising line: low plateau behind the title, climb, plateau, dip, then out through the top before the right-hand column.
- **Inner pages (`variant="band"`):** behind the title band of About, Events, each event page, Resources, Team and Sponsors. Enters from the top, right of the heading, drops to a low plateau, peaks, and leaves through the bottom-right. Anchored left so it moves clear of long event titles; on phones it falls outside the frame and the band stays plain.
- **Strength:** strands 15%, mesh 7%, edges 70% with a 7% halo, sparkles up to 90%. Home's ribbon drops to half strength under 900px.
- **Motion:** draws in once from the left (2.6s, house ease), then the mesh drifts slowly (60s per cycle, seamless loop) and the sparkles breathe (5.5s). Transform and opacity only; holds 60fps. Reduced motion: drawn complete and still.

### Scroll reveal

- **What:** below-the-fold section parts (hanging title, then body; at most four per section) fade from opacity 0 and rise 8px into place, staggered 50ms, 600ms on the house ease, triggered once by IntersectionObserver.
- **Never** on anything visible at load: the first screen never moves. No JS means everything is simply shown.
- **Reduced motion:** opacity-only 300ms fade, no movement.
- **Implementation:** `.reveal` / `.reveal.pending` in global.css, inline script at the end of Base.astro.
- **Do** show missing content as a marked placeholder in grey.

### Don't:
- **Don't** add radii, shadows, cards, tinted panels or gradients.
- **Don't** let the ribbon cross body text or the Home right-hand column; route it through empty space and keep its corners sharp (rounded folds were tried and rejected).
- **Don't** use green for text emphasis, headings, icons or backgrounds outside the primary button, the masthead strap and focus/selection.
- **Don't** use the logo's red anywhere outside the logo image.
- **Don't** redraw, trace, recolour or re-letter the logo.
- **Don't** fake small caps with uppercase text at a reduced size.
- **Don't** put small-caps or label lines above headings as kickers or eyebrows. Labels head a structural block (Abstract, Next event, footer columns) and small caps carry meta.
- **Don't** add looping, scroll-triggered or entrance animation.
