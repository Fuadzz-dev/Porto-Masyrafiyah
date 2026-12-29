# AGENTS.md

## 1. Project Overview & Stack

- **Repo:** `figcraft-opencode-source-main` (not a git repository).
- **Purpose:** source bundle for building the personal portfolio website “Masyrafiyah” from the FigCraft design file `desain-portofolio.figcraft`.
- **Current files in root:**
  - `desain-portofolio.figcraft` — source design (zip: `document.json` + `images/`), **read-only, never modify**.
  - `website.md` — main deliverable from this session: complete Indonesian build brief (~95 KB, 1260 lines).
  - `public/foto/hero.jpg` (2268×4032, 9:16, **not used in the design**) and `public/og-image.png` (1440×760, for OG/Twitter meta) — pre-existing, leave untouched.
- **Website is built** with plain HTML + CSS + vanilla JS, no build step and no dependencies. Files: `index.html`, `styles.css`, `main.js`, `site.js` (central config), `server.mjs` (static server + `/api/kontak` stub, no npm packages), `kebijakan-privasi.html`, `kebijakan-cookie.html`; assets in `public/` (`fonts/`, `foto/masyrafiyah.jpg`, `ikon/`, `favicon.svg`, `og-image.png`). Run: `node server.mjs [port]` (default 3000).
- **FigCraft MCP:** server `figcraft-app` at `127.0.0.1:7979` (MCP-over-HTTP, call via `execute` → `tools["figcraft-app"].*`; not reachable with plain curl). Useful functions: `export_assets`, `compare_design`, `screenshot`, `design_context`, `inspect_document`, `get_node`, `design.audit`.

## 2. Completed Work

- **Design analysis of `desain-portofolio.figcraft`:**
  - 2 frames only: Desktop `#1942` 1440×3972, Mobile `#3684` 390×4830. No components, no auto-layout, no prototype links. 10 slightly rotated nodes (Hero desktop −0.14°, coffee icon −0.27°, 8 washi tapes ±4°/±5°).
  - 86 variables (68 colors, 6 space, 2 radius, 7 type, 3 tracking); 51 bound to layers/stops, 35 unbound. 15 text styles + local overrides (style S:7 “Entry 32” unused).
  - 85 export assets: 84 SVG + 1 JPG (`2020f8490fadc544.jpg`, the Hero portrait, 1024×1280). 3 images in the archive: 1 used (portrait), 1 identical to `public/foto/hero.jpg` (unused), 1 unreferenced.
- **Wrote `website.md`** (Indonesian), sections:
  - Header/how-to-use; §0 quick summary; §1 design source & project state; §2 design tokens (§2.1 core colors, §2.2 hue pairs, §2.3 air/night gradients, §2.4 shadows/edges/radius, §2.5 typography + font loading, §2.6 text styles & local overrides, §2.7 copy-paste CSS `:root` block);
  - §3 assets & icons (§3.1 images, §3.2 icon principles, §3.3 export hash → canonical name → layer-ID table for all 85 assets + shared-hash notes, §3.4 CSS decoration recipes: color ribbons, squiggle SVG master path + per-title variants, washi tape, stickers);
  - §4 layout specs per section with section-relative coordinates for desktop & mobile (§4.0 map/grid/anchors, §4.1 Navbar, §4.2 Hero, §4.3 Keahlian, §4.4 Proyek, §4.5 Pendidikan, §4.6 Kontak, §4.7 Footer);
  - §5 verbatim copy inventory + recommended metadata/extra texts; §6 component breakdown & interactive states; §7 interactions, anchors, social config, contact-form validation/anti-spam/backend flow; §8 responsive breakpoints, fluid type, accessibility incl. computed WCAG contrast table + color-mix fix; §9 FigCraft MCP workflow (export, Playwright capture, `compare_design`); §10 implementation checklist; §11 QA checklist (18 items); §12 appendix (unused tokens, easy-to-miss details, list of recommended decisions).
- **Verified `website.md`:**
  - All 85 export hashes present and each sits near one of its real layer IDs (cross-checked against `export_assets({dryRun:true})`).
  - All internal markdown anchor links resolve; 51 tables column-consistent; 24 code fences balanced; no leftover `LANJUT`/`TODO` markers.
  - All `var(--…)` references resolve (tape and `--hue` locals documented with examples).
  - Fontshare URL (`https://api.fontshare.com/v2/css?f[]=sentient@300,301,400&display=swap`) and Google Fonts URL (`Hanken+Grotesk:wght@400`) were verified to return the needed `@font-face` rules.
  - Contrast ratios computed with WCAG 2.x formula and recorded in §8.3.

## 3. Current State & Pending Tasks

- **Social buttons:** the four hero social links use a third-party Uiverse button (`.socbtn`, expanding circle → 140 px pill on hover/focus, label from `data-label`). Credit comment sits in `index.html` and `styles.css`. Background per platform: X `#000`, Instagram gradient (`#feda75 → #fa7e1e → #d62976 → #962fbf → #4f5bd5`, 45deg, fallback `#d62976`), LinkedIn `#0a66c2`, GitHub `#24292e`; hover keeps the brand colour (the Uiverse red is removed). Brand SVG paths come from Simple Icons (CC0).

Education section (`#pendidikan`) now holds real data instead of placeholders: 4 rows (SDN 001 Polewali 2012–2018, SMP Negeri 1 Polewali 2019–2021, SMA Negeri 1 Polewali 2022–2024, Universitas Negeri Makassar / Teknik Komputer 2024–sekarang) with hues amber, rose, teal, blue. Desktop card height grew 492 → 528 px, rows 68 → 64 px each. On mobile the card uses flow layout (static chip/title/intro/rows/foot) because the names wrap; `.edu-row__text` is a wrapper span that only gets `display:flex` on mobile, so desktop absolute positions still work. `main.js` copies `innerHTML`, `data-label` and `aria-label` when it turns a `[data-social]` span into a link.
- **Site built and served.** Verified on `node server.mjs 3123`: `/`, `/kebijakan-privasi`, `/styles.css`, `/foto/masyrafiyah.jpg` return 200; `POST /api/kontak` validates and answers `{ok:true}` (stub only, sends no email).
- **GitHub Pages/static-host compatibility:** HTML, CSS, fonts, images, icons, and policy-page links use relative paths (including `public/` assets), so project-page subpaths do not break asset loading. `server.mjs` also accepts `/public/*` alongside the legacy root asset URLs. Local verification covered `/`, `/styles.css`, `/public/foto/masyrafiyah.jpg`, `/kebijakan-privasi.html`, and `/kebijakan-cookie.html`.
- **GitHub deployment:** repository `Fuadzz-dev/Porto-Masyrafiyah` is published on branch `main` with `.github/workflows/deploy-pages.yml`; GitHub Pages build type is `workflow` and the deployed project URL is `https://fuadzz-dev.github.io/Porto-Masyrafiyah/`.
- **Still to fill for production:** social URLs in `site.js` (all empty → rendered as plain text), real form endpoint (currently disabled for static hosting), production domain replacing `https://masyrafiyah.example` in `index.html` meta, then a visual review against the design (`compare_design`). The static form cannot send mail until a third-party form service or backend endpoint is configured.
- **Pending (optional / next session — nothing implemented yet):**
  1. Build the actual website following `website.md` §10 (Tahap 0–8).
  2. Export assets: `tools["figcraft-app"].export_assets({ dir: "<repo>\\.tmp-ekspor" })`, copy `2020f8490fadc544.jpg` → `public/foto/masyrafiyah.jpg`, rename SVGs → `public/ikon/<nama-kanonik>.svg` per §3.3, delete `.tmp-ekspor`.
  3. Fill in real values not present in the design: social URLs, form endpoint, `/kebijakan-privasi` and `/kebijakan-cookie` pages, production domain for canonical/OG, success/error messages (drafts in §5.7, §7.1).
  4. After a build exists: Playwright screenshots at 1440 and 390 wide, then `compare_design({ id: 1942 | 3684, image })` and review remaining differences (§9.3).
- **Temp working data (outside repo, may be cleared):** `C:\Users\ASUS\AppData\Local\Temp\opencode\porto-figcraft\` — `x/document.json` (extracted design), `local.txt` (section-relative coordinates), `digest-1942.txt`, `digest-3684.txt`, `variables.json`, `export-test/` (3 sample SVGs), `check-md.js` / `check-md2.js` (doc verification scripts; run with `node` from the repo root).

## 4. Known Constraints / Gotchas

- **Do not modify** `desain-portofolio.figcraft`, `public/foto/hero.jpg`, or `public/og-image.png`.
- `website.md` is written in **Indonesian**; content grounded in the design is factual, extras are explicitly marked **“Rekomendasi”** — keep that convention when editing. Coordinates in §4 are relative to the section (or to the card where stated), desktop first / mobile second.
- **Portrait photo:** Hero must use exported `2020f8490fadc544.jpg` → `public/foto/masyrafiyah.jpg` (4:5), not `hero.jpg` (9:16). Photo corners are square inside the rounded frame (frame radius 6.58 px desktop / 2 px mobile, padding 20/18 px).
- **Token offset:** digest `VariableID:n` = index `n−1` in `variables.json` order. `color/shadow #26160E` is unbound (counted among the 17 unbound colors) and used only through `shadow-key` / `shadow-ambient`. `hue-tangerine` appears only in the Footer ribbon strip; `hue-tangerine-soft` is unused.
- **Fonts:** design fonts are “Sentient Variable” (Light 300, Light Italic 300, Regular 400) and “Hanken Grotesk” Regular 400. Sentient is **not on Google Fonts** — load from Fontshare (`family='Sentient'`). Never add synthetic bold/italic.
- **FigCraft quirks:** `export_assets` writes content-hash file names (first 16 hex chars of SHA-256) and returns `{ assets, skipped }`; `dryRun:true` makes no files; `screenshot` returns inline PNG (no path); `compare_design` only accepts frame/component/instance IDs; `process`/`fs` are not available in the `execute` runtime. The design's `screenshot` only works on the open file.
- **Design-vs-recommendation corrections already baked into `website.md`:** footer desktop links right-aligned to the 1320 px container edge (design box ends at 1333); Hero desktop rotation/1.7 px overlap ignored; navbar made sticky with `scroll-margin-top` 88/100 px; small hue-on-soft text gets `color-mix(in srgb, var(--hue) 62%, var(--ink))` to pass AA (raw design fails: amber 2.54, coral 2.77, sage 3.14, rose 3.26, teal 3.50, mocha 4.00); gradients approximated with `radial-gradient(circle …)`.
- **Icon export dedup:** identical layers share one hash (e.g. `2d17132449dfe8eb.svg` = desktop sparkle for Kontak + Education card; `2eb680c4e9e29361.svg` = Pendidikan footnote sparkle + project 2 mobile status sparkle). Mobile contact sparkle `b75928fb9dac43cb.svg` and project 3 mobile status sparkle `190e8085f0e5bff0.svg` are separate files; bintang pendidikan 1 desktop is `78e83e579ae03bf0.svg`. Ombak, washi tape, ribbons and mobile sticker circles are CSS/SVG, **not** exported.
- **Education card** has no border and must be `overflow: visible` (washi tapes sit above/outside the top edge, negative y). Skill cards and project plakat DO clip their top ribbons.
- **Form:** the 2 px blue underline on “Nama” in the design illustrates the focus state; all other fields default to 1 px `rule-2`. Counter max 500; consent checkbox required.
- **User global instruction:** before ending a major task, update `./AGENTS.md` (keep the four-section structure above and preserve architecture notes).
