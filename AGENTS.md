# AGENTS.md — Samuel Evan HB portfolio

Instructions for any AI agent (Claude Code, Codex, Gemini, Copilot, Antigravity...) working in this repo.

## What this is

- The personal portfolio of **Samuel Evan HB**: a Finance & Investment student at Universitas Cakrawala who also builds his own tools and co-founded Disqon.
- Live site: **https://saevan.github.io/** (GitHub Pages; repo `saevan/saevan.github.io`)
- A static one-page site. No framework, no build step, no npm. Plain HTML + CSS + vanilla JS.
- Audience: recruiters and people in finance, plus people looking for a builder. Positioning: "Finance + AI builder".

## Language rules for replies

- The owner writes in Indonesian. Reply in **basic English**: short sentences, common words, explain any technical term.
- The site itself is bilingual: **Indonesian (default) and English**, with an ID / EN switch.

## Files

```
site/                  <- the website (GitHub Pages publishes this folder)
  index.html           <- all content, Indonesian text
  main.js              <- English dictionary (EN) + language switch, nav, image viewer
  styles.css           <- all styles; colour tokens at the top (:root)
  assets/fonts/        <- Hanken Grotesk (self-hosted woff2)
  assets/img/          <- all images as .webp (large + "-sm" thumbnails)
  assets/favicon.svg
PRODUCT.md             <- who the site is for, facts, what may and may NOT appear
DESIGN.md              <- design system: colours, type, components, rules
.impeccable/design.json  <- machine-readable copy of DESIGN.md
.impeccable/surfaces/  <- the design direction brief for index.html
.github/workflows/pages.yml <- deploys site/ to GitHub Pages on every push to main
```

Read **PRODUCT.md** before changing content and **DESIGN.md** before changing the look.

## How to preview

```bash
cd site
python -m http.server 8765 --bind 127.0.0.1
# open http://127.0.0.1:8765/   (add ?lang=en for English)
```

Check desktop (1440 px), tablet (820 px) and phone (390 px) after any layout change.

## How to deploy

- Hosting: **GitHub Pages**. The workflow `.github/workflows/pages.yml` uploads the `site/` folder. **Every push to `main` goes live automatically** in about 1 minute.
- Check a deploy: `gh run list -R saevan/saevan.github.io --limit 3`
- Pushing changes the public site. Ask the owner before you push.
- **This repo is public.** Never commit secrets, private notes, private project names or anything the owner has not approved for the public.
- The old Netlify site (portfoliosamuelev.netlify.app) is retired; do not deploy there.
- The same account also serves https://saevan.github.io/saevan-dashboard/ from another repo; keep that path free.

## How the two languages work (important)

- Indonesian text lives in `index.html`. Each translatable element has a key:
  - `data-i18n="key"` -> plain text
  - `data-i18n-html="key"` -> text with HTML inside (for example `<strong>`)
  - `data-i18n-alt="key"` -> image alt text
  - `data-i18n-aria="key"` -> aria-label
- The English text for every key is in the `EN` object at the top of `site/main.js`.
- **When you add or change a text with a key, update both places.** A key with no EN entry stays Indonesian in English mode.
- Text with no key (brand names, course names in English) is the same in both languages.
- Quick check that every key has an English entry:
  ```bash
  cd site
  for k in $(grep -o 'data-i18n\(-html\|-alt\|-aria\)\?="[^"]*"' index.html | sed 's/.*="\(.*\)"/\1/' | sort -u); do
    grep -q "['\" ]$k['\"]\?:" main.js || echo "missing EN: $k"; done
  ```

## Content facts (keep them true)

- GPA (IPK): **3.98 / 4.00**, Semester **5 of 8** (Ganjil 2026/2027), 99 SKS taken. Source: the owner's KHS in TRACK (track.cakrawala.ac.id). Update when new grades come out; the number appears in 6 places (meta description, og:description, hero text, About fact tile, Education panel, and the same in `main.js` EN).
- Disqon: owner is **Co-founder**, since **2026** (a joint business). https://disqon.id
- Projects shown: Disqon, MEZS.id (live demo, demo data is fictional), Saevan's Dashboard (live), Trading strategy research (private, words only), YouTube data-video factory (private, no link).
- M-BPC 2025 has **no real certificate** yet; it shows "Sertifikat menyusul". Never use a stock photo as a certificate.
- See PRODUCT.md for the list of things that must NOT appear. Never invent testimonials, follower counts, returns or performance numbers.

## Design rules (short version; full rules in DESIGN.md)

- Colours match **Saevan's Dashboard**: ground `#edf4f9`, white cards, sea blue `#0c5a86`, soft blurred blobs behind the page. Use the CSS variables in `:root`, not new hex values.
- One font family: **Hanken Grotesk**. The owner decided to keep it (not IBM Plex).
- Clean, standard, calm look. The owner chose it over themed concepts: refine it, do not propose a new visual style unless asked.
- Pictures lead where a picture exists (project screenshots, certificates, photos). Keep text short.
- Cards have no shadow; hover = darker border + 2 px lift.
- Tabular numbers (`.num`) for dates, years and figures.
- Every image is `.webp`; add a `-sm` thumbnail for grids. Keep total page weight small.
- Respect `prefers-reduced-motion`. Keep the keyboard focus ring visible.

## Optional design check

If the Impeccable skill is installed, run its detector after UI edits:
```bash
~/.claude/skills/impeccable/scripts/impeccable detect site/index.html
```
It should report 0 anti-patterns.
