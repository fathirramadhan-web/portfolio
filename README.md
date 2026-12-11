# Editorial Portfolio & Project Case Studies — Fathir Hidayah Ramadhan

A minimalist editorial portfolio inspired by [revanferdinand.net](https://revanferdinand.net) with dedicated per-project case study pages inspired by [tukucode.com](https://tukucode.com), built with vanilla HTML, CSS, and JavaScript.

## Live

Enable GitHub Pages: **Settings → Pages → Deploy from branch → `main` → `/ (root)`**.

## Structure

```text
├── index.html                 Main portfolio (hero, featured projects, about, experience, certificates, contact)
├── case-study.html            Dynamic case-study template loaded via ?slug=<slug>
├── css/
│   ├── style.css              Portfolio layout, light/dark tokens, filters, accordion, reveal
│   ├── case-study.css         Case-study editorial layout, architecture flow, gallery
│   └── portfolio-layout.css   Shared reading layout + badge/tooltip controls
├── js/
│   ├── projects-data.js       window.PORTFOLIO_PROJECTS — data for all 13 featured projects
│   ├── case-study.js          Renders case-study.html?slug=<slug> + next-project navigation
│   └── main.js                Theme toggle, category filters, show-more, accordion, scroll reveal
└── assets/
    ├── avatar.jpg             Hero / navigation avatar
    ├── me.jpg                 About portrait
    ├── favicon.svg            Browser tab icon
    ├── cv/                    Downloadable CV (PDF)
    ├── certificates/          Certificate previews (PNG/WebP) and source PDFs
    ├── organizations/         Employer/organization badges for experience entries
    ├── og-image.jpg           Social/Open Graph preview image (1200×630)
    └── projects/<slug>/       Per-project cover.png and screenshot galleries
```

## Features

- **Light / dark theme toggle** — respects system preference on first load and persists manual overrides in `localStorage`.
- **Project category filter + show more** — filter featured projects by category (`tools`, `web`, `app`) and progressively expand hidden cards.
- **Experience timeline with organization badges** — collapsible entries with Diskominfo Kabupaten Cirebon and Telkomsel badges.
- **Certificates gallery** — Dicoding (Python, Visualisasi Data, JavaScript, Data Science, AI), TOEFL Prediction Test, plus additional certificates (AI, Machine Learning Pemula, Software Quality Assurance, Web3 Blockchain).
- **Scroll reveal** — subtle IntersectionObserver entrance animations across sections and cards.
- **13 dedicated case-study pages** — `case-study.html?slug=<slug>` powered by `window.PORTFOLIO_PROJECTS` (`js/projects-data.js`), each presenting:
  - Background & Context
  - Key Responsibilities
  - System Architecture (with architecture flow strip + tech stack pills)
  - Challenges & Engineering Solutions
  - Screenshots & Gallery
  - Next Project navigation (wraps around the 13 featured projects)

### Featured Case-Study Slugs

`tara` · `avia` · `gaskarir` · `clipperin` · `rina` · `rameen` · `kapibrew` · `sakulink` · `sepurku` · `moneyku` · `pdfin` · `unscroll` · `simaset`

## Run locally

```bash
python -m http.server
```

Open `http://localhost:8000`. Navigate to any case study directly, for example `http://localhost:8000/case-study.html?slug=tara`.

> **GitHub Pages note:** `case-study.html?slug=<slug>` works on GitHub Pages because routing uses a standard query parameter (`?slug=...`) resolved client-side by `js/case-study.js` — no server rewrites or hash routing required.
