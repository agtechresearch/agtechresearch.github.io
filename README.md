# AgTech Research Lab Website

Official academic website for the **AgTech Research Lab (Intelligent Agricultural Systems & Robotics Laboratory)** at **Sejong University**, operated in collaboration with **Digilog Inc.**

- **Production URL:** [https://www.agtechlab.kr](https://www.agtechlab.kr)
- **Framework:** [Astro 4](https://astro.build/) + [Tailwind CSS 3](https://tailwindcss.com/) + TypeScript (Strict Mode)
- **Deployment:** Automated static build & deployment to GitHub Pages via GitHub Actions

---

## 1. Architecture & Directory Structure

All website content is strictly typed and separated from UI templates. **Lab members only need to edit the TypeScript data files inside `src/data/`** to update members, publications, R&D grants, awards, scholarships, patents & tech transfers, and gallery milestones.

```text
agtechresearch.github.io/
├── .github/workflows/
│   └── deploy.yml            # Automatic Astro build & GitHub Pages deployment on push to main
├── public/
│   ├── CNAME                 # Custom domain configuration (www.agtechlab.kr)
│   ├── robots.txt            # Crawler rules & sitemap pointer
│   ├── .nojekyll             # Disables Jekyll processing on GitHub Pages
│   ├── favicon.png           # Site favicon & touch icons (favicon-32x32.png, apple-touch-icon.png)
│   ├── achievements/         # Legacy HTML redirect stub (/achievements/ -> /gallery/)
│   ├── *.html                # Legacy HTML redirect stubs (contact, gallery, introduction, members, publications, research)
│   └── images/
│       ├── figures/          # Research pillar architecture diagrams
│       ├── home/             # Homepage hero showcase & hardware platform photos
│       ├── logo/             # Lab wordmarks & emblem assets (dark/light)
│       ├── simulations/      # Isaac Sim, Gazebo/PX4 UAV, and EnergyPlus 3D visuals
│       ├── gallery/          # Field trials, conferences, and milestone archive photos
│       └── members/          # PI, member, and alumni profile portraits
├── src/
│   ├── types/
│   │   └── content.ts        # TypeScript interfaces and unions governing all structured content
│   ├── data/                 # ★ EDIT THESE FILES FOR CONTENT UPDATES ★
│   │   ├── site.ts           # Hero copy, auto-computed metrics, 4 pillars, platforms, funders, contact & recruiting
│   │   ├── members.ts        # PI profile, Ph.D./M.S./Undergrad/Staff members, and Alumni
│   │   ├── projects.ts       # Ongoing and completed national/regional R&D grants
│   │   ├── publications.ts   # Journal/conference papers (2022–present), DOIs, awards & BibTeX
│   │   └── achievements.ts   # Awards, scholarships, and unified milestones (IP, conferences, field trials)
│   ├── components/           # Shared Astro UI components (Navbar, Footer, PageHeader)
│   ├── layouts/              # Global base layout, metadata, SEO/JSON-LD, navigation & footer
│   ├── pages/                # Active routes (/, /research, /publications, /members, /gallery, /404, /sitemap.xml)
│   ├── styles/               # Global CSS & Tailwind layers
│   └── utils/                # Build-time image dimension reader (imageMeta.ts) for CLS prevention
├── astro.config.mjs          # Astro configuration (site: https://www.agtechlab.kr, format: directory)
├── tailwind.config.mjs       # Academic color palette & typography configuration
├── tsconfig.json             # Strict TypeScript config with @/* -> src/* path alias
└── package.json
```

---

## 2. Local Development & Build

### Prerequisites
- **Node.js 20+** and `npm`

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server with hot reload (http://localhost:4321)
npm run dev

# 3. Type-check TypeScript data & page types without modifying files
npx tsc --noEmit

# 4. Build production static site into ./dist
npm run build

# 5. Preview production build locally
npm run preview
```

---

## 3. Automated Deployment (GitHub Actions)

Whenever changes are pushed (or merged via Pull Request) to the `main` branch:
1. `.github/workflows/deploy.yml` spins up an Ubuntu runner with Node.js 20.
2. Runs `npm ci` and `npm run build` to compile static assets into `./dist`.
3. Publishes `./dist` directly to **GitHub Pages** (`https://www.agtechlab.kr`).

> **Note:** In GitHub repository **Settings → Pages**, ensure **Build and deployment → Source** is set to **GitHub Actions**. If a TypeScript syntax or schema error is introduced in `src/data/*.ts`, the build step fails safely without overwriting the live website. Legacy static HTML files in `public/` (`achievements/index.html`, `contact.html`, `gallery.html`, `introduction.html`, `members.html`, `publications.html`, `research.html`) remain as client/canonical redirects to the active directory routes.

---

## 4. Content Maintenance Guide

All website pages, filters, cross-links, and BibTeX exports derive directly from the typed files in `src/data/`. Edit the relevant data file in `src/data/` and verify with `npx tsc --noEmit`.

### A. Members & Alumni (`src/data/members.ts`)
- **Profile Photos (Optional):** Upload portraits to `public/images/members/<surname>-<givenname>.jpg` and set `photo: '/images/members/<surname>-<givenname>.jpg'`. If no portrait is available, omit `photo` and set two-letter `initials` (e.g., `'SK'`) to render a monogram avatar automatically.
- **Current Members (`members`):** Set `group` to `'phd' | 'masters' | 'undergrad' | 'staff'`. When a student advances from M.S. to Ph.D., update `group: 'phd'` and document the combined period in `period`.
- **Alumni (`alumni`):** Move graduated researchers from `members` to `alumni` and specify `degree` (`'Postdoc' | 'Ph.D.' | 'M.S.' | 'B.S. / Research Intern'`), `cohort`, `researchTopic`, and `currentPosition`.

### B. Publications & BibTeX (`src/data/publications.ts`)
Add new entries at the top of the corresponding year section (keeping reverse-chronological order):
- **`type`:** `'journal-intl' | 'conf-intl' | 'journal-dom' | 'conf-dom' | 'preprint'`
- **`format`:** `'journal' | 'workshop' | 'proceedings' | 'preprint' | 'oral' | 'poster'`
- **`indexing`:** Must match the union in `src/types/content.ts`:
  `'SCIE' | 'WoS (ESCI) · Scopus' | 'ESCI' | 'Scopus' | 'IEEE' | 'ASABE' | 'ActaHortic' | 'KCI' | 'KCI / Domestic' | 'arXiv'`
- **`labAuthors`:** List lab-affiliated authors matching the spelling in `authors` for automatic bold highlighting.
- **`correspondingAuthors`:** Always use full names matching `authors` (e.g., `['Hyun Kwon Suh']` or `['Pieter M. Blok', 'Hyun Kwon Suh']`), rather than abbreviated initials.
- **`doi` / `url`:** Use full `https://doi.org/...` URLs for `doi`; for proceedings/preprints without a DOI, provide `url` and `urlLabel` (e.g., `'DBpia'`, `'ICRA Workshop'`).
- **`projectId`:** Reference an `id` from `src/data/projects.ts` to cross-link the paper with its funding grant.
- **`featured`:** Set `featured: true` to surface selected papers on the homepage (top 6 featured entries).
- **`bibtex`:** Provide a valid BibTeX entry in backticks with balanced braces, unique citation keys, and curly-brace protection around acronyms and proper nouns inside `title={...}` (e.g., `{ChamDog}`, `{YOLOv11}`, `{UAV}`, `{CO2}`, `{EnergyPlus}`, `{Korean}`).

### C. Research Grants (`src/data/projects.ts`)
- Add new grants to `projects` with `status: 'ongoing'`, `domain` (`'Robotics & Harvesting' | 'Computer Vision' | 'Greenhouse & Energy' | 'Sensing & AI'`), `funder`, `grantNo`, and `period`.
- Update completed grants to `status: 'completed'` with their final `period`.

### D. Awards, Scholarships, Patents & Gallery Milestones (`src/data/achievements.ts`)
`src/data/achievements.ts` manages three typed exports:
- **`awards` (`AwardItem[]`):** Formal academic paper awards and honors (`relatedDoi` links to the awarded publication).
- **`scholarships` (`ScholarshipItem[]`):** Graduate research scholarships (displayed under **Awards & Scholarships**, e.g., AI Seoul Tech Scholarship cohorts) with structured `recipients` lists.
- **`milestones` (`MilestoneItem[]`):** Unified chronological ledger powering `/gallery` and homepage highlights. Each entry uses a `MilestoneCategory`:
  `'Award & Honor' | 'Scholarship' | 'Patent & Tech Transfer' | 'International Conference' | 'Domestic Conference' | 'Field & Robotics'`
  - Entries with `image` (typically `/images/gallery/<filename>.jpg`) appear in the photographic archive on `/gallery`.
  - Text-only `'Award & Honor'` / `'Scholarship'` entries populate **Awards & Scholarships**, and `'Patent & Tech Transfer'` entries populate **Patents & Tech Transfer**.

### E. Site Config & Auto-Computed Headline Metrics (`src/data/site.ts` & `src/pages/index.astro`)
All four headline metrics in both `siteConfig.metrics` (`src/data/site.ts`) and `homeMetrics` (`src/pages/index.astro`) are computed automatically from the data files—never update metric numbers manually:
1. **Published Papers:** Count of `publications` where `format` is `'journal' | 'workshop' | 'proceedings' | 'preprint'`.
2. **Conference Presentations:** Count of `publications` where `format` is `'oral' | 'poster'`.
3. **Sponsored Grants:** Total count of `projects` (`projects.length`).
4. **Patents & Transfers:** Count of `milestones` where `category === 'Patent & Tech Transfer'`.

Edit `siteConfig.pillars`, `siteConfig.platforms`, `siteConfig.funders`, `siteConfig.recruiting`, or `siteConfig.contact` in `src/data/site.ts` to update research themes, hardware/simulation platforms, funding partners, student recruiting tracks, or lab contact info.

---

## 5. Contact

- **Laboratory:** AgTech Research Lab, Chungmugwan Room 502B, Sejong University, 209 Neungdong-ro, Gwangjin-gu, Seoul 05006, Republic of Korea
- **Principal Investigator:** Prof. Hyun Kwon Suh (`davidsuh79@sejong.ac.kr`, `+82-2-3408-3879`)
- **GitHub Organization:** [https://github.com/agtechresearch](https://github.com/agtechresearch)
