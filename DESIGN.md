---
name: Samuel Evan HB Portfolio
description: A calm, sharp one-page portfolio where a finance student's record and his working tools read in one skim.
colors:
  accent: "#0c5a86"
  accent-strong: "#094a6e"
  ink: "#12212d"
  text: "#34495a"
  muted: "#586a78"
  marker: "#8a9cab"
  line-strong: "#b9cfdf"
  line: "#d7e4ed"
  soft: "#f3f8fb"
  tint: "#dbeaf5"
  tint-2: "#c4ddf0"
  bg: "#edf4f9"
  paper: "#ffffff"
  selection: "#c4ddf0"
  up: "#11805b"
  status-live-ink: "#0b6b4b"
  status-live-bg: "#e2f0eb"
  blob-1: "#8ccaf0"
  blob-2: "#86dcb5"
  blob-3: "#f6d38b"
  viewer-scrim: "rgba(2, 6, 23, 0.86)"
typography:
  display:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.375rem, 4.6vw, 3.875rem)"
    fontWeight: 640
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  display-close:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.5rem)"
    fontWeight: 640
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.75rem, 2.6vw, 2.125rem)"
    fontWeight: 620
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  figure:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 620
    lineHeight: 1.2
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\""
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.012em"
  lede:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9875rem"
    fontWeight: 400
    lineHeight: 1.65
  button:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 560
    lineHeight: 1.2
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
  label-sm:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 550
    lineHeight: 1.65
rounded:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  portrait: "22px"
  pill: "999px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  sm-plus: "14px"
  md: "18px"
  lg: "24px"
  xl: "28px"
  2xl: "32px"
  3xl: "40px"
  gutter: "clamp(20px, 4vw, 40px)"
  section: "clamp(64px, 9vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
    textColor: "{colors.paper}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    padding: "13px 22px"
  button-ghost-hover:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  nav-link-hover:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
  lang-switch:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "3px"
  lang-switch-option:
    textColor: "{colors.muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    padding: "4px 11px"
  lang-switch-option-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  status-live:
    backgroundColor: "{colors.status-live-bg}"
    textColor: "{colors.status-live-ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  status-private:
    backgroundColor: "{colors.status-private-bg}"
    textColor: "{colors.status-private-ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  tag:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  cert-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "5px 12px 5px 5px"
  cert-button-hover:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
  project-row:
    rounded: "{rounded.xl}"
    padding: "22px"
  project-row-hover:
    backgroundColor: "{colors.soft}"
  project-shot:
    backgroundColor: "{colors.soft}"
    rounded: "{rounded.md}"
  channel-row:
    textColor: "{colors.ink}"
    padding: "18px 4px"
  channel-row-hover:
    backgroundColor: "{colors.soft}"
  gallery-tile:
    rounded: "{rounded.lg}"
  viewer-control:
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    size: "44px"
---

# Design System: Samuel Evan HB Portfolio

## Overview

**Creative North Star: "The Clean Record"**

The site is a record, set down plainly: who Samuel is, what he has won, and what he has built, each fact sitting on its own hairline-ruled row with the proof one click away. It is the category-standard personal portfolio, executed with care rather than with a concept. White paper, slate ink, one working blue, one sans family. Nothing decorates; every element either states a fact, shows proof (a certificate, a screenshot, a photo), or moves the visitor toward WhatsApp or email.

Density is calm and skimmable. Each section is a two-column spread: a short heading and one muted line on the left (sticky on desktop), the content on the right. Rows are divided by 1px rules instead of being boxed in cards, so a recruiter can scan dates, titles and numbers down one edge. Depth is almost absent: three soft shadows exist in the whole system, and each marks something you can act on or look at closely.

The system refuses the incumbent look it replaced: the centered hero, the icon-card grid, and the glowing-blue template. Motion is one orchestrated hero entrance plus quiet state changes; under reduced motion, it all stops.

**Key Characteristics:**
- Light blue-grey ground with soft colour blobs, white cards, ink text, one sea blue (shared with Saevan's Dashboard).
- One variable sans (Hanken Grotesk) carries every role through weight (400 to 650) and tight negative tracking on large sizes.
- Hairline rules (1px, line) separate rows; image cards are used only where a picture leads (projects, certificates).
- Tabular numerals on every date, year, figure and phone number.
- Only real photos and real product screenshots; every certificate and gallery photo opens in one shared full-screen viewer.
- Bilingual (ID / EN) with a pill switch in the nav.

## Colors

Revised 2026-12-11: the palette now matches **Saevan's Dashboard** (owner's request), so the portfolio and the dashboard read as one brand. Light blue-grey ground, white cards, one sea blue, and three soft blurred colour blobs fixed behind the page (blue top-left, green right, sand bottom), at 50% opacity, exactly as on the dashboard.

### Primary
- **Sea Blue** (#0c5a86, dashboard `--brand`): the primary button fill ("Chat WhatsApp"), focus ring, caret, the last pipeline step, the semester bar, the Best Intern badge text.
- **Deep Sea Blue** (#094a6e): primary button hover; badge text.
- **Blue Wash** (#dbeaf5) and **Blue Wash 2** (#c4ddf0): badge fill, portrait placeholder, selection, pipeline line.

### Neutral
- **Ink** (#12212d): headings, strong text, values. **Text** (#34495a): body. **Muted** (#586a78): sub-lines, dates, labels. **Marker** (#8a9cab): bullets, resting arrows.
- **Hairline** (#d7e4ed) and **Hairline Strong** (#b9cfdf): rules, borders, hover borders, scrollbar.
- **Ground** (#edf4f9): the page background and translucent nav. **Paper** (#ffffff): cards, tiles, panels, controls. **Soft** (#f3f8fb): tags, hover washes, pipeline panels.

### Status (semantic only)
- **Live Green**: ink #0b6b4b on a 12% wash of #11805b with a #11805b dot ("Demo live", "Bisnis berjalan").
- **Private**: muted ink on soft fill with a hairline border and a lock icon.

### Named Rules
**The One Blue Rule.** Sea blue marks the main action (WhatsApp), focus, and a few progress/status details (semester bar, last pipeline step, badge). In-text links and nav links stay ink or slate; they rely on underline or hover wash, not colour.

**The Status-Only Green Rule.** Green appears only inside the Live status chip. It is a signal, not a second accent.

## Typography

**Display Font:** Hanken Grotesk, variable 100 to 900, self-hosted woff2 in latin and latin-ext subsets (with ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Hanken Grotesk (same stack)

**Character:** One grotesk does everything. Hierarchy comes from size and fine weight steps (550, 560, 600, 620, 640, 650) plus tighter tracking as size grows, so the page reads as calm and exact rather than loud.

### Hierarchy
- **Display** (640, clamp 2.375rem to 3.875rem, line-height 1.05, -0.035em): the hero H1 only, max 19ch.
- **Display Close** (640, clamp 2.25rem to 3.5rem, 1.05, -0.035em): the contact heading "Mari bicara." only.
- **Headline** (620, clamp 1.75rem to 2.125rem, 1.15, -0.025em): section headings (h2).
- **Figure** (620, 1.5rem, 1.2, -0.02em, tabular; 1.25rem under 640px): the four about-section facts (4.00, 9, 2x, 4).
- **Title** (600, 1.1875rem, 1.3, -0.012em): project, experience and education titles (h3). Skill group headings use 600 at 1rem.
- **Lede** (400, clamp 1.125rem to 1.25rem, 1.6): hero paragraph (max 36rem); contact lede uses 1.125rem (max 44ch).
- **Body** (400, 1.0625rem, 1.65; 1rem under 640px): all running copy. Prose max 62ch, project and note text max 60ch.
- **Body Small** (400, 0.9875rem): section sub-lines (max 28ch desktop, 48ch mobile), organisation lines, skill items, viewer caption.
- **Button** (560, 1rem, 1.2): primary and ghost buttons.
- **Label** (400, 0.875rem): dates, years, figcaption, footer, certificate button text (550), viewer count. Nav links use 0.9375rem.
- **Label Small** (550 to 600, 0.8125rem): status chips, language switch (600, +0.02em); tags and channel labels use the same size at 400.

### Named Rules
**The Tabular Facts Rule.** Every date, year, figure and phone number is set with tabular numerals, so columns of numbers line up on a skim.

**The One Family Rule.** No second typeface. New roles are made from size, weight and tracking inside Hanken Grotesk.

## Layout

- **Container:** max width 1120px, centred, with a fluid side gutter (clamp 20px to 40px).
- **Section rhythm:** every section after the hero has a 1px top rule and vertical padding of clamp 64px to 112px. The hero uses clamp 40px to 104px above and clamp 56px to 112px below.
- **Section spread:** a 4 : 8 column grid (heading left, content right), gap 32px vertical and clamp 32px to 80px horizontal. On desktop (from 901px) the heading block is sticky, 32px below the 68px nav. The gallery uses a stacked single column instead.
- **Hero:** 7 : 5 grid (text left, portrait right), gap clamp 32px to 88px, vertically centred. Portrait is 4:5.
- **Contact:** 5 : 7 grid (heading, lede and button left; channel list right).
- **Rows:** experience and education rows use a 168px date column plus content; award rows use a 64px year column, content, and a certificate button at the end; projects use a 220px screenshot column plus content.
- **Gallery:** a 12-column mosaic with 120px auto rows and 12px gaps: first photo 6 columns by 3 rows, next two 3 by 3, the rest 4 by 2.
- **Spacing:** no declared scale; the reused steps are 4, 8, 12, 14, 18, 24, 28, 32 and 40px (see frontmatter).
- **Breakpoints:** at 1020px nav link padding tightens. At 900px the nav collapses to a "Menu" button with a full-width dropdown of hairline rows; all spreads become one column; the portrait shrinks to a 112px thumbnail placed first beside its caption; project screenshots drop to 160px. At 640px body drops to 1rem, project screenshots stack above text, row dates stack above titles, skills become wrapped pills, the gallery becomes 2 columns with 150px rows, and hero buttons stretch to share the width.

## Elevation & Depth

The system is flat. Depth comes from hairline rules, the soft-paper hover wash, and the sticky translucent nav (white at 92% with saturate 1.4 and 10px blur, gaining a hairline bottom border after 8px of scroll). Only three shadows exist, each soft and long, never offset hard.

### Shadow Vocabulary
- **Action lift** (`box-shadow: 0 1px 2px rgba(15, 23, 42, 0.12), 0 8px 20px -12px rgba(15, 23, 42, 0.35)`): the primary button only.
- **Portrait drop** (`box-shadow: 0 30px 60px -36px rgba(15, 23, 42, 0.45)`): the hero portrait frame only.
- **Viewer drop** (`box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.7)`): the enlarged image inside the viewer.
- **Caption scrim** (gradient from rgba(15, 23, 42, 0.86) to transparent, plus `text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45)`): legibility for gallery captions over photos.

### Named Rules
**The Flat Rows Rule.** Rows, cards, chips and tags never carry a shadow. Hover is shown by the soft-paper wash, a border shift to hairline-strong, or a 1px to 2px nudge, not by lifting.

## Shapes

Gently rounded, never sharp and never blobby. Controls and frames use small radii (6px certificate thumbnails and focus ring, 8px nav links and viewer image, 10px screenshot frames and certificate buttons, 12px buttons and gallery tiles, 14px project rows). The portrait is the one large soft shape (22px, 18px at the mobile thumbnail size). Status chips, tags, the GPA pill and the language switch are full pills; viewer controls are 44px circles. Borders are always 1px. Images are clipped to their frame with `object-fit: cover`; screenshots anchor top-left, the portrait anchors at 50% 30%.

## Components

### Buttons
Confident but quiet: a solid blue action and a white outlined partner.
- **Shape:** gently rounded (12px), 13px 22px padding, 10px gap between icon and label, 1px border.
- **Primary:** accent fill, white label, action-lift shadow, WhatsApp icon first.
- **Hover / Focus:** primary darkens to accent-strong and rises 1px (transform eased with the house curve, 0.2s); `:active` returns to 0. Focus everywhere is a 2px accent outline offset 3px with a 6px radius.
- **Ghost:** white fill, ink label, hairline border; hover shifts border to hairline-strong and fill to soft paper.

### Chips
- **Status:** pill, label-small text, 3px 10px. Live = green wash with a 7px green dot; Private = slate wash with a lock icon.
- **Tags:** pill, 0.8125rem, soft-paper fill, hairline border, 2px 10px, 6px gaps.
- **GPA pill:** pill, ink 600 text at 0.9375rem, soft-paper fill, hairline border.

### Cards / Containers
Revised 2026-12-11 after the owner said the page felt "too texty": pictures now lead where a picture exists.
- **Image cards** (projects, awards): 14px radius, 1px hairline border, white fill, no shadow (Flat Rows Rule). The picture sits flush at the top (projects 16:9, certificates 10:7) above a padded body. Hover: border to hairline-strong, a 2px lift, the picture scales 1.03 to 1.04.
- **Private projects** have no screenshot; their picture is a numbered 4-step pipeline on soft paper, last step filled accent.
- **Award with no certificate**: same card, the picture area holds a muted trophy icon and "Sertifikat menyusul".
- **Fact tiles** (About): 4 bordered tiles, big tabular number over a muted label (2 columns under 640px).
- **Education panel**: one bordered panel with the IPK as a large number and an 8-segment semester bar (done = accent, current = half accent).
- **Experience rows** stay flat rows with hairline dividers, plus a 4:3 photo on the right (full width under 640px).
- Projects, Experience, Awards and Gallery use the stacked layout (heading row above full-width content); About, Education and Skills keep the two-column spread.

### Navigation
- Sticky 68px bar: brand name left (650, 1.0625rem, ink), section links and the ID / EN switch right.
- Links: 0.9375rem slate text, 8px 12px, 8px radius; hover = ink on soft paper; the current section (set by scroll position) is ink at weight 550.
- **Language switch:** pill group with a 3px inset and hairline border; the pressed option is an ink pill with white text; others are muted and turn ink on hover.
- **Mobile (900px and below):** a bordered "Menu" button (10px radius) opens a full-width white dropdown; links become 12px 4px rows split by hairlines. Escape closes it.

### Award Row (signature)
Year (muted, tabular) in a 64px column, title (ink, 600) over event name (muted, 0.9375rem), and a **certificate button** at the end: white, hairline border, 10px radius, a 46 by 32px thumbnail of the real certificate (6px radius) plus the word "Sertifikat". Hover shifts to soft paper and hairline-strong. Rows without a certificate show a muted "Sertifikat menyusul" note instead.

### Contact Channel Row
A full-width hairline row: 20px slate icon, a small muted label over an ink value (550), and an outbound arrow at the end. Hover washes the row soft paper, turns the arrow blue and nudges it 2px up-right.

### Image Viewer (signature)
A native `<dialog>` that fills the screen over the viewer scrim, fading in over 0.35s. Top bar holds a tabular "n / total" count and a close button; the image sits centred and contained with the viewer drop shadow and 8px radius; the caption is centred below. Prev / next controls are 44px translucent-white circles fixed at mid-height. A thin spinner shows while the large image loads. Arrow keys step through the set; closing returns focus to the opener. Certificates form one set; gallery photos form another.

### Gallery Tile
A full-bleed photo button (12px radius, zoom-in cursor) with its caption on a dark gradient scrim at the bottom. Hover scales the photo to 1.035 over 0.7s.

## Do's and Don'ts

### Do:
- **Do** keep the sea blue (#0c5a86) to the primary action, focus, and small progress/status details (The One Blue Rule).
- **Do** separate list items with 1px hairline rules (#e2e8f0) instead of boxing them in cards.
- **Do** set every date, year, figure and phone number in tabular numerals.
- **Do** use only real photos and real product screenshots; put screenshots in a 16:10 frame with a 1px hairline and 10px radius.
- **Do** open every certificate and gallery photo in the one shared viewer, with keyboard stepping and focus return.
- **Do** ease all motion with cubic-bezier(0.16, 1, 0.3, 1); start entrances from an already-visible state (transform only) and switch them off under prefers-reduced-motion.
- **Do** lay sections out as a heading column (4 parts, sticky on desktop) beside a content column (8 parts).

### Don't:
- **Don't** use a centered hero, an icon-card grid, or a glowing-blue template; the direction contract refuses the incumbent look.
- **Don't** add a second accent hue; green lives only inside the Live status chip.
- **Don't** add a second typeface; Hanken Grotesk carries every role.
- **Don't** put shadows on rows, chips, tags or containers; the three shadows belong to the primary button, the portrait and the viewer image.
- **Don't** add stock imagery, illustrations or decorative graphics.
