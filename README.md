# AgTech Research Lab Website

Official academic website for the **AgTech Research Lab (Intelligent Agricultural Systems & Robotics Laboratory)** at **Sejong University**, operated in collaboration with **Digilog Inc.**

- **Production URL:** [https://www.agtechlab.kr](https://www.agtechlab.kr)
- **Framework:** [Astro 4](https://astro.build/) + [Tailwind CSS 3](https://tailwindcss.com/) + TypeScript (Strict Mode)
- **Deployment:** Automated static build & deployment to GitHub Pages via GitHub Actions

---

## 1. Architecture & Directory Structure

All website content is strictly typed and separated from UI templates. **Lab members only need to edit the TypeScript data files inside `src/data/`** to update members, publications, R&D projects, awards, fellowships, and gallery items.

```text
agtechresearch.github.io/
├── .github/workflows/
│   └── deploy.yml            # Automatic Astro build & GitHub Pages deployment on push to main
├── public/
│   └── images/
│       ├── members/          # Profile photos (e.g., park-hyeonji.jpg, suh-hyunkwon.jpg)
│       ├── gallery/          # Field trials, conferences, and lab activity photos
│       └── research/         # Lab overview & research project visuals
├── src/
│   ├── types/
│   │   └── content.ts        # TypeScript interfaces governing all structured content
│   ├── data/                 # ★ EDIT THESE FILES FOR CONTENT UPDATES ★
│   │   ├── site.ts           # Hero copy, lab metrics, 4 pillars, platforms, funders, contact & recruiting
│   │   ├── members.ts        # PI profile, Ph.D./M.S./Undergrad/Staff members, and Alumni
│   │   ├── projects.ts       # Ongoing and completed national R&D grants
│   │   ├── publications.ts   # Journal/conference papers (2022–present), DOIs, awards & BibTeX
│   │   └── achievements.ts   # Awards & honors, Seoul AI Tech fellowships, and lab activity gallery
│   ├── components/           # Reusable Astro UI components
│   ├── layouts/              # Global page layout, metadata, navigation & footer
│   ├── pages/                # Route pages (/, /research, /publications, /members, /achievements, /contact)
│   └── styles/               # Global styles & Tailwind layers
├── astro.config.mjs          # Astro configuration (site: https://www.agtechlab.kr)
├── tailwind.config.mjs       # Academic color palette & typography configuration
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

# 3. Build production static site into ./dist (also validates TypeScript types)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 3. Automated Deployment (GitHub Actions)

Whenever changes are pushed (or merged via Pull Request) to the `main` branch:
1. `.github/workflows/deploy.yml` spins up an Ubuntu runner with Node.js 20.
2. Runs `npm ci` and `npm run build` to compile static assets into `./dist`.
3. Publishes `./dist` directly to **GitHub Pages** (`https://www.agtechlab.kr`).

> **Note:** In GitHub repository **Settings → Pages**, ensure **Build and deployment → Source** is set to **GitHub Actions**. If a TypeScript syntax error is introduced in `src/data/*.ts`, the build step will fail safely without breaking the live website.

---

## 4. Content Maintenance Guide (연구원용 업데이트 가이드)

UI 코드를 건드리지 않고 **`src/data/*.ts` 파일만 수정**하면 홈페이지 전체(메인 지표, 필터, 관련 과제 링크, BibTeX 복사 등)에 자동 반영됩니다. GitHub 웹 에디터(연필 아이콘 ✏️) 또는 로컬 VS Code에서 수정 후 `main` 브랜치에 푸시하세요.

### A. 연구원 추가 / 졸업생 이동 (`src/data/members.ts`)
1. **프로필 사진 업로드 (선택):**
   - `public/images/members/영문성-영문이름.jpg` 형식으로 업로드합니다 (권장 비율 1:1 또는 4:5, 500KB 이하).
   - 데이터 파일에는 `public`을 제외한 웹 경로 `'/images/members/영문성-영문이름.jpg'`를 적습니다.
   - **사진이 없는 경우:** `photo` 필드를 생략하고 `initials: 'SK'` 처럼 영문 이니셜 2글자를 넣으면 자동으로 깔끔한 모노그램 아바타가 표시됩니다.
2. **재학생 추가 (`members` 배열):**
   - `group` 값을 `'phd' | 'masters' | 'undergrad' | 'staff'` 중 하나로 지정합니다.
   - 석사에서 박사로 진학한 경우 `group: 'phd'`로 변경하고 `period`에 `'M.S. 2023.02 – 2025.02 · Ph.D. 2025.03 – Present'` 형태로 이력을 병기합니다.
3. **졸업생 전환 (`alumni` 배열):**
   - 졸업 시 `members` 배열에서 항목을 잘라내어 하단 `alumni` 배열로 옮기고 `degree` (`'Postdoc' | 'Ph.D.' | 'M.S.' | 'B.S. / Research Intern'`), `cohort`, `currentPosition`을 입력합니다.

### B. 새 논문 등록 (`src/data/publications.ts`)
`publications` 배열의 **해당 연도 최상단**에 새 객체를 추가합니다.
- `type`: `'journal-intl'` (국제저널), `'conf-intl'` (국제학회), `'journal-dom'` (국내저널), `'conf-dom'` (국내학회), `'preprint'` (arXiv 등)
- `indexing`: `'SCIE' | 'Scopus' | 'IEEE' | 'ASABE' | 'ActaHortic' | 'KCI / Domestic' | 'arXiv'`
- `labAuthors`: `authors` 배열에 적힌 이름과 **철자가 정확히 일치하는 우리 연구실 소속 저자 배열**을 넣으면 웹에서 연구실 저자 하이라이트가 자동 적용됩니다.
- `correspondingAuthors`: 교신저자 표시용 (`['Hyun Kwon Suh', 'H. K. Suh']`).
- `doi`: 반드시 `https://doi.org/...` 전체 URL 형식으로 입력합니다 (개인 Google Drive나 편집 권한이 노출된 Google Slides 링크는 넣지 마세요).
- `projectId`: `src/data/projects.ts`의 과제 `id` (예: `'chamoe-robot-gares'`, `'vertical-farming-ipet'`)를 넣으면 과제와 논문이 자동 연결됩니다.
- `featured`: `true`로 설정하면 메인 페이지 주요 연구 성과에 노출됩니다.
- `bibtex`: 백틱(`` ` ``) 문자열로 BibTeX 원문을 넣어두면 방문자가 원클릭으로 인용 정보를 복사할 수 있습니다.

### C. 연구 과제 업데이트 (`src/data/projects.ts`)
- 신규 국가 R&D 과제 수주 시 `projects` 배열 상단에 추가하고 `status: 'ongoing'`으로 설정합니다.
- 종료된 과제는 `status: 'completed'`로 변경하고 `period`에 종료 연월을 기입합니다.
- `domain`은 `'Robotics & Harvesting' | 'Computer Vision' | 'Greenhouse & Energy' | 'Sensing & AI'` 중 하나를 선택합니다.

### D. 수상 · 장학금 · 학회/현장 갤러리 업데이트 (`src/data/achievements.ts`)
- **수상 (`awards`):** 우수논문상, 경진대회 수상 등을 추가합니다 (`relatedDoi`로 수상 논문 연결 가능).
- **장학금/펠로우십 (`scholarships`):** 서울 AI 테크 장학금 등 연구비/장학 수혜 내역과 수혜 학생 명단(`recipients`)을 연도별로 추가합니다.
- **연구실 활동 & 갤러리 (`activities`):**
  1. 사진을 `public/images/gallery/파일명.jpg`에 업로드합니다.
  2. `activities` 배열 상단에 항목을 추가하고 `category` (`'Conference' | 'Field & Robotics' | 'Greenhouse & Vision' | 'Lab Culture'`)와 `image: '/images/gallery/파일명.jpg'`를 입력합니다.

### E. 메인 수치 및 모집 공고 수정 (`src/data/site.ts`)
- 논문 수나 과제 수가 크게 늘어났을 때 `siteConfig.metrics`의 숫자를 업데이트합니다.
- 대학원생/학부연구생 모집 트랙이나 연락처 변경 시 `siteConfig.recruiting` 및 `siteConfig.contact`를 수정합니다.

---

## 5. Contact

- **Laboratory:** AgTech Research Lab, Chungmugwan Room 502B, Sejong University, 209 Neungdong-ro, Gwangjin-gu, Seoul 05006, Republic of Korea
- **Principal Investigator:** Prof. Hyun Kwon Suh (`davidsuh79@sejong.ac.kr`, `+82-2-3408-3879`)
- **GitHub Organization:** [https://github.com/agtechresearch](https://github.com/agtechresearch)
