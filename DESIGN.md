---
name: Dealer Transparency
description: Performance instruments for auto dealerships. The CRM is the odometer; this is the rest of the dash.
colors:
  dash-charcoal: "#121417"
  dash-well: "#0d0f12"
  lcd-black: "#000000"
  dash-rule: "#2a3038"
  on-dash: "#ffffff"
  on-dash-muted: "#b4bcc6"
  on-dash-faint: "#8a94a1"
  sheet: "#f5f7f8"
  sheet-white: "#ffffff"
  ink: "#121417"
  ink-soft: "#2a3038"
  muted: "#4b5563"
  muted-slate: "#64748b"
  hairline: "#d9dee4"
  signal-teal: "#2dd4bf"
  signal-teal-bright: "#5eead4"
  deep-teal: "#0f766e"
  on-teal: "#0b1215"
  caution-amber: "#f59e0b"
  caution-amber-ink: "#7c4a03"
  caution-amber-wash: "#fde7b0"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 5.2vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  instrument-name:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 5vw, 4rem)"
    fontWeight: 700
    lineHeight: 0.9
  pull:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 4rem)"
    fontWeight: 700
    lineHeight: 0.98
  title:
    fontFamily: "Barlow, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.25
  lede:
    fontFamily: "Barlow, ui-sans-serif, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Barlow, ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"tnum\" 1"
  legend:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.12em"
  nav:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    letterSpacing: "0.1em"
  readout:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.12em"
  button:
    fontFamily: "Barlow, ui-sans-serif, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    letterSpacing: "-0.005em"
rounded:
  hairline: "2px"
  sm: "4px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
components:
  button-primary:
    backgroundColor: "{colors.signal-teal}"
    textColor: "{colors.on-teal}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.signal-teal-bright}"
  button-primary-lg:
    backgroundColor: "{colors.signal-teal}"
    textColor: "{colors.on-teal}"
    rounded: "{rounded.sm}"
    padding: "16px 24px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dash}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-ink-hover:
    backgroundColor: "{colors.ink-soft}"
  button-dash:
    backgroundColor: "transparent"
    textColor: "{colors.on-dash}"
    rounded: "{rounded.sm}"
    padding: "16px 24px"
  nav-bar:
    backgroundColor: "{colors.dash-charcoal}"
    textColor: "{colors.on-dash-muted}"
    typography: "{typography.nav}"
    height: "64px"
  lcd-readout:
    backgroundColor: "{colors.lcd-black}"
    textColor: "{colors.signal-teal}"
    typography: "{typography.readout}"
    padding: "8px 16px"
  status-lamp:
    textColor: "{colors.ink-soft}"
    typography: "{typography.legend}"
  gear-strip:
    backgroundColor: "{colors.dash-charcoal}"
    rounded: "{rounded.sm}"
    padding: "6px"
  product-mark:
    backgroundColor: "{colors.dash-charcoal}"
    textColor: "{colors.signal-teal}"
    size: "72px"
  report-list:
    backgroundColor: "{colors.dash-well}"
    textColor: "{colors.on-dash-muted}"
    rounded: "{rounded.sm}"
    padding: "24px"
---

# Design System: Dealer Transparency

## Overview

**Creative North Star: "The Rest of the Dash"**

A dealer's CRM is the odometer: it counts leads, appointments and sales. Dealer Transparency draws the rest of a car's night-lit instrument cluster, the gauges that show how the store is actually being driven between those milestones. The whole site is built from that one object. The dash is matte charcoal and the display is a modern digital driver display: thin arc rings with hairline tick bezels, big condensed readouts, and amber tell-tales that come on only when something needs attention. The visitor is a dealer principal or GM who has sat behind a cluster thousands of times, so the metaphor needs no explanation.

Dark charcoal sections are the dash: the opening cluster and the closing Health Report request. Between them, the reading is done on bright slate-white sheets with charcoal ink and slate hairlines, like a service report laid on the passenger seat. Type is the cluster's own: Barlow Condensed in capitals for headlines and legends, with condensed figures for readouts, with Barlow for anything a person reads in sentences.

The system rejects the category default: a dark SaaS hero, a dashboard screenshot and an "AI-powered" badge. It also refuses glow halos, glass, stock car photography and anything from aviation. This is a car dashboard for car dealers.

**Key Characteristics:**
- Charcoal dash sections bracket bright slate-white reading sheets.
- One accent, signal teal, used the way a lit display segment is: sparingly, on the thing that matters.
- Amber appears only as a caution signal.
- Condensed uppercase legends and condensed figures; plain sentence-case body.
- Flat: depth comes from tone (charcoal, well, LCD black), never from shadow or blur.
- One signature motion, the ignition self-test, on first load.

## Colors

Charcoal and slate-white do almost all the work, one signal teal carries the accent, and amber is held back for caution.

### Primary
- **Signal Teal** (#2dd4bf): the cluster's "what we show you" arc and readout, the lit gear cell, primary button fills, LCD readout digits and the teal half of the hero headline. A fill or a lit element on dark surfaces. Hover brightens it to **Signal Teal Bright** (#5eead4), which is also the focus-ring colour on dark sections.
- **Deep Teal** (#0f766e): teal as text or a small mark on light sheets. Used for inline links, the "What we answer" column header, the RADAR row label in the follow-up chart, the live status-lamp dot and the two most recent ledger dates.
- **On Teal** (#0b1215): text set on a signal-teal fill.

### Tertiary
- **Caution Amber** (#f59e0b): the cluster's tell-tale icons and the amber status lamp. **Caution Amber Ink** (#7c4a03) on **Caution Amber Wash** (#fde7b0) is the light-sheet form, used for the "Cold / lost" stop flag in the follow-up chart.

### Neutral
- **Dash Charcoal** (#121417): the dash. Hero, header bar, closing report section, product-mark bezels and the gear strip.
- **Dash Well** (#0d0f12): one step deeper than the dash. Footer, cluster housing and the report checklist panel.
- **LCD Black** (#000000): LCD readout wells.
- **Dash Rule** (#2a3038): hairlines and borders on dark surfaces. The same value is **Ink Soft** on light sheets, used for aside text and lamp words.
- **On Dash** (#ffffff), **On Dash Muted** (#b4bcc6), **On Dash Faint** (#8a94a1): text on charcoal, for headlines, then ledes and nav, then notes and captions.
- **Sheet** (#f5f7f8) and **Sheet White** (#ffffff): the two reading surfaces, alternated section by section.
- **Ink** (#121417): headings and strong text on sheets; also the 2px top rule on tables and lists.
- **Muted** (#4b5563): ledes, body copy on sheets and table left column. **Muted Slate** (#64748b) is reserved for the chart bars of the tools that stop.
- **Hairline** (#d9dee4): 1px rules between rows and sections on sheets.

### Named Rules
**The Signal Rule.** Signal teal (#2dd4bf) is a fill or a lit element; it never sets text on a light sheet. On sheets, teal text is deep teal (#0f766e).

**The Tell-tale Rule.** Amber means caution and nothing else. If an amber element is not warning the reader that something has been missed, gone cold, gone unanswered or is not yet in service, it should not be amber.

## Typography

**Display Font:** Barlow Condensed (500, 600, 700), with Arial Narrow and sans-serif as fallback. The cluster's own lettering: narrow, upright and set in capitals.
**Body Font:** Barlow (400, 500, 600, 700), with ui-sans-serif as fallback. The same family at normal width, so legends and sentences read as one system. Tabular figures are on site-wide.

### Hierarchy
- **Display** (Barlow Condensed 700, clamp 2.75rem to 4.75rem, line-height 0.92, -0.01em, uppercase): the hero h1 only. The second sentence breaks to its own line in signal teal.
- **Headline** (Barlow Condensed 700, clamp 2.25rem to 3.75rem, line-height 0.98, -0.01em, uppercase, balanced): section h2s. The closing report title uses the same voice slightly larger (clamp 2.5rem to 4.5rem, 0.95).
- **Instrument Name** (Barlow Condensed 700, clamp 2.75rem to 4rem, line-height 0.9): product names BOS, RADAR, PACE and MILES.
- **Pull** (Barlow Condensed 700, clamp 2rem to 4rem, 0.98, uppercase, max 22ch): one-line statements that close a sheet.
- **Title** (Barlow 600, clamp 1.375rem to 1.75rem, 1.25): the lead sentence of each instrument.
- **Lede** (Barlow 400, 1.125rem, 1.6, max 46ch on the dash and 62ch on sheets): the paragraph under a headline.
- **Body** (Barlow 400, 1.0625rem, 1.6, max 64ch): running copy.
- **Legend** (Barlow Condensed 600 to 700, 0.8125rem to 0.9375rem, 0.08em to 0.14em tracking, uppercase): cluster source lines, the gear word, chart axis, table column headers and status-lamp words. Legends belong to the instrument or table they label.
- **Readout** (Barlow Condensed 600, 2.5rem, line-height 1, 0.12em): figures inside LCD readouts.
- **Nav** (Barlow Condensed 600, 1.0625rem, 0.1em, uppercase): header and footer links.

### Named Rules
**The Legend Rule.** Condensed capitals are for things a driver glances at: headlines, legends and readout figures. Anything read as a sentence is Barlow in sentence case.

## Layout

- **Container:** max-width 1240px, centred, with 24px side padding. The header and footer share it.
- **Spacing:** a 4px scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96). Sheet sections pad 96px top and bottom; section heads sit 48px above their content.
- **Section rhythm:** dash (charcoal hero), then sheet (#f5f7f8, cross-check), sheet white (follow-up chart), sheet (instruments), sheet white (founder), then dash again (Health Report). Light sections are divided by a 1px hairline. The page opens and closes on charcoal.
- **Hero at 1040px and up:** a two-column grid (11fr text, 13fr cluster) with the headline aligned to the bottom of the top row and the lede, buttons and note beneath it.
- **Hero below 1040px:** the order is headline, buttons, cluster, lede, then the note. The cluster sits above the fold next to the call to action, and the lede follows it. Below 640px the cluster reflows: the gear pill on top, the two rings side by side, then the tell-tales in a 2 × 2 grid.
- **Two-column rows:** instruments use a 300px identity column (900px and up), founder a 260px sticky identity column (900px and up), the follow-up chart a 260px label column (820px and up), and the report a 7fr / 5fr split (960px and up). Each collapses to one column below its breakpoint.
- **Breakpoints observed:** 640px, 720px, 768px (header and footer), 820px, 900px, 960px, 1040px.
- **Header:** sticky, 64px tall, on dash charcoal.

### Named Rules
**The Dash and Sheet Rule.** Charcoal opens and closes the page; everything read in between sits on light sheets that alternate #f5f7f8 and #ffffff. Never stack two charcoal sections, and never put long reading on charcoal.

## Elevation & Depth

The system is flat. There are no box shadows, glows, blurs or translucent glass layers anywhere on the home page or the site chrome. Depth on dark surfaces comes from tone, in three steps: dash charcoal (#121417), then dash well (#0d0f12), then LCD black (#000000). Each is bounded by a 1px dash-rule (#2a3038) edge. On sheets, structure comes from hairlines (1px #d9dee4) and a heavier 2px ink rule that opens tables, lists and instrument rows.

**Shadow Vocabulary:** none.

### Named Rules
**The Flat Dash Rule.** If something needs to stand forward, give it a deeper tone or a rule, not a shadow. Glow halos and glass are out, including around the arcs and tell-tales.

## Shapes

Corners are nearly square. Buttons, the gear strip, the report panel, the founder photo and focus rings use a 4px radius. The lit gear cell and the wordmark squares use 2px. The one exception is the cluster panel, a display bezel at 28px (20px below 640px). The gear pill is fully rounded, and its cells, product-mark bezels and status-lamp dots are true circles. Rules are 1px hairlines, except a 2px ink rule along the top of the cross-check table, the instrument rows, the ledger and the chart axis.

## Components

### Instrument Cluster (signature)
The hero is a modern digital driver display, built in HTML with two small SVG rings. The scale is carried by hairline ticks alone, with no printed numbers on it.
- **Panel:** a #0b0d10 display panel with a 1px #23282f edge and a 28px bezel radius, laid out as a three-column grid (CRM ring, centre, our ring) over a full-width tell-tale strip.
- **Arc rings:** two thin 270° arcs (radius 88 in a 200 viewBox, 7px round-capped stroke on a #1d2228 track), each inside a hairline tick bezel of 55 ticks, slate #3a414a with every ninth tick heavier in #6b7480. The left ring is a dim #9aa3ad arc filled all the way, for "1,000 leads logged, what your CRM shows". The right ring is a signal-teal arc filled to 31.2%, for "312 still have live potential, what we show you".
- **Readouts:** inside each ring, a big Barlow Condensed 600 figure (clamp 2.25rem to 3.5rem, tabular), #f5f7f8 for the CRM ring and signal teal for ours. Beneath it sits a Barlow label in #c9d0d8 and a condensed-caps source line in #7d8793.
- **Gear pill:** in the centre, an A · D · M selector (Assess, Develop, Measure) styled like a P R N D selector. It is a hairline-bordered pill of three 30px round cells. The lit cell is a signal-teal fill with on-teal text, and unlit letters are #5b646f. The current word sits beneath in condensed caps.
- **Tell-tale strip:** under a #1d2228 hairline, four 26px stroked icons with a condensed count and a short Barlow label: 47 missed buying signals, 126 conversations went cold, 18 unanswered questions and 6 reps with coaching due. Off is #3a414a and on is caution amber.
- **Below 640px:** the gear pill moves to the top row, the two rings sit side by side at smaller type, the tell-tales fold into a 2 × 2 grid, and the bezel radius drops to 20px.
- **Example labelling:** the panel's accessible name begins "Example reading" and spells out every figure. The visible caption "Example reading, for illustration. Your Dealer Health Report reads your store." always sits beneath the cluster.

### Ignition Self-Test (signature motion)
This is the one signature motion. On load the cluster runs a car's ignition check:
1. **Off:** the arcs are empty, the readouts are at 0 and dimmed to 25%, and no gear cell is lit.
2. **On, at 200ms:** both arcs draw to their example readings through stroke-dashoffset over 1400ms with cubic-bezier(0.16, 1, 0.3, 1). Every figure counts up over 1400ms with an ease-out quart, every tell-tale lights amber, and the A cell lights.
3. **Gear steps:** the gear steps to D at 700ms and to M at 1050ms.
4. **Settle, at 1500ms:** the coaching-due tell-tale dims to #6b7480, and the other three stay amber.
5. **Return, at 1600ms:** the gear returns to A.

With reduced motion, the cluster goes straight to the settled state, with final figures and no count. Tell-tales and gear cells switch in 150ms linear, like a bulb, not a fade.

### Buttons
Rectangular, 4px radius, Barlow 600, with a 1px border.
- **Primary:** signal-teal fill with on-teal text (#0b1215). Padding is 12px × 20px, or 16px × 24px in the hero and report. Hover brightens to #5eead4.
- **Ink:** a charcoal fill with white text, for calls to action on light sheets. Hover goes to #2a3038.
- **Dash:** transparent with a #4a525c border and white text, as the secondary button on charcoal. Hover turns the border white.
- **All buttons:** colour transitions take 150ms ease-out, and active nudges the button down 1px. Focus shows a 2px signal-teal outline offset 2px, which is #5eead4 on dark sections.

### Navigation
A sticky 64px dash bar holds the wordmark (teal double-square mark, Dealer in 400, Transparency in 800), then BOS · RADAR · PACE · MILES as nav links and a primary "Get a Health Report" button. Nav links are on-dash-muted and turn white on hover. Below 768px a toggle opens a stacked menu at 1.25rem with a full-width primary button. The footer is a dash-well band with the wordmark, a one-line description, the same links plus Contact, the copyright line and the patent-pending mark.

### Product Marks
Each product gets a 72px circle in dash charcoal with a signal-teal line icon (2.6px round-capped stroke), drawn as a tell-tale in the same icon language as the warning lights. RADAR has a circular return arrow with a centre dot, PACE a key with a ring and two bits, and MILES a rectangular readout with three segments. BOS uses the gear strip instead: A · D · M cells (34 × 46px) on a charcoal strip with the A cell lit teal.

### LCD Readouts
These hold proof figures only (70%+, $3M, $5M). The figure sits in a black well with a 1px dash-rule border, set in Barlow Condensed 600 at 2.5rem with 0.12em tracking in signal teal, with 8px × 16px padding. A muted Barlow caption in sentence case (0.875rem) sits beneath. Each readout is 180 to 300px wide and wraps in a row.

### Status Lamps
A 10px round tell-tale dot followed by its word in condensed caps (0.875rem, 0.12em, ink soft). A deep-teal dot means live or early access. An amber dot means coming soon, a caution state because the product is not yet in service.

### Cross-check Table
A two-column ARIA table under a 2px ink top rule. The header row is legend type: "What your CRM reports" in muted and "What we answer" in deep teal. Body rows are 1.0625rem with 16px vertical padding and 1px hairlines between them; the left column is muted and the right column is ink at 600. The two columns stay side by side on mobile, with the gap tightened to 16px.

### Follow-up Chart
A timeline of horizontal lanes (Lead in to Month 6+) on a quarter-gridded #eef1f4 track. Bars for the tools that stop are muted slate, the customer's bar is ink and RADAR's bar is signal teal on a taller 16px track. RADAR's lane is set off by a dashed hairline and its label is deep teal. The "Cold / lost" stop flag is amber ink on amber wash. Bars scale in from the left over 1000ms with staggered delays. A muted 0.875rem caption beneath it reads "Illustrative. Typical patterns, not measured from your store."

### Health Report Panel
A dash-well panel with a 1px dash-rule border, 4px radius and 24px padding. A condensed-caps heading sits over a list split by dash-rule lines, with an 8px signal-teal dot leading each item.

### Section Reveal
Sheet content fades up 14px over 600ms ease-out as it enters the viewport, once. This is supporting motion, not a second signature.

## Do's and Don'ts

### Do:
- **Do** open every section with the headline itself. Put the condensed-caps headline first, with nothing stacked above it.
- **Do** use signal teal (#2dd4bf) as a fill on charcoal and deep teal (#0f766e) for teal text on light sheets.
- **Do** keep caution amber (#f59e0b) for caution: the cluster's tell-tales, the not-yet-in-service lamp and stop flags.
- **Do** label every demo reading as an example, in visible text near the instrument and in its accessible name.
- **Do** set proof figures in LCD readouts, and only figures that have a source in PRODUCT.md.
- **Do** keep the mobile hero order: headline, buttons, cluster, lede.
- **Do** describe RADAR as rules-based follow-up that works alongside a dealer's AI tools.
- **Do** keep corners at 4px and surfaces flat.

### Don't:
- **Don't** put eyebrows, kickers, overlines or pill labels above headings. The user rejects them as AI slop.
- **Don't** use glow halos, drop shadows on the cluster, glass, backdrop blur or translucent panels.
- **Don't** use aviation references (cockpits, six-packs, altimeters, flight language). This is for auto dealers; every instrument is from a car.
- **Don't** claim AI writes, times or analyses RADAR's messages, or badge anything "AI-powered".
- **Don't** disclose or diagram BOS methodology: its framework, algorithms, behavioural classifications, metric calculations, recommendation logic, architecture or how communications are processed. Assess, Develop and Measure are outcomes, not a method.
- **Don't** present a demo reading as a real dealership's data.
- **Don't** bring back round analogue gauges in the cluster or the product marks. The user rejected them as "hokey"; the cluster is a digital display.
- **Don't** add a second signature animation; the ignition self-test is the only one.
- **Don't** use stock car photography, dashboard screenshots or named CRM logos.
- **Don't** set signal teal (#2dd4bf) as text on #f5f7f8 or #ffffff.
