# Najla Haura Mumtazah — Developer Portfolio

A modern, responsive personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion**. The site presents Najla's profile, education, experience, technical skills, projects, certificates, and contact information in a dark, premium interface with an interactive particle hero, typing animation, and an optional 3D tilt portrait.

> This is a personal portfolio. All identity, education, experience, project, and certificate data belongs to Najla Haura Mumtazah and should not be reused as template content.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Customizing the site](#customizing-the-site)
  - [Profile and contact details](#profile-and-contact-details)
  - [About facts and age](#about-facts-and-age)
  - [Typing roles](#typing-roles)
  - [Skills and percentages](#skills-and-percentages)
  - [Experience and education](#experience-and-education)
  - [Projects](#projects)
  - [Certificates and PDFs](#certificates-and-pdfs)
  - [Replacing images and logos](#replacing-images-and-logos)
  - [Favicon and social metadata](#favicon-and-social-metadata)
- [Contact form behaviour](#contact-form-behaviour)
- [Responsive design and accessibility](#responsive-design-and-accessibility)
- [Build and deployment](#build-and-deployment)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Features

- **Interactive hero** — canvas particle field, mouse parallax, aurora glows, perspective grid, floating technology chips, and a real profile photo with a subtle 3D tilt.
- **Typing animation** — cycles through Web Developer, Frontend Developer, Backend Developer, Flutter Developer, and Full Stack Developer.
- **About section** — auto-calculated age from the birth date, birthplace, domicile, education, and personal summary.
- **Experience timeline** — internship history with roles, divisions, responsibilities, and technologies.
- **Skills with measured bars** — React 65%, Tailwind CSS 65%, Flutter 75%, Laravel 80%, MySQL 85%, plus additional skills and tools shown as chips. Bars animate into view and respect reduced-motion preferences.
- **Project gallery** — responsive project cards, image carousels with lazy loading, and a detail modal with keyboard/focus handling.
- **Certificate gallery** — category filters, in-page PDF preview modal, and links to open or download each certificate.
- **Contact section** — direct contact cards (WhatsApp, email, GitHub, LinkedIn), copy-email button, and a validated form that composes a `mailto:` draft locally.
- **Navigation** — sticky glass navbar, scroll progress bar, active-section indicator, smooth scrolling, and a mobile menu with Escape-to-close.
- **Responsive and accessible** — tested from 360 px phones through 1920 px desktops, no horizontal overflow, visible focus states, semantic headings, ARIA labels, and reduced-motion support.
- **Performance-minded** — lazy-loaded images and carousels, eager hero portrait with high fetch priority, and no heavy 3D library (particles are hand-written canvas).

---

## Tech stack

| Layer | Technology |
| --- | --- |
| UI library | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 + custom CSS in `src/index.css` |
| Animation | Framer Motion 11 + CSS keyframes |
| Icons | Inline SVG components (`src/components/icons.jsx`) and asset SVGs |
| Fonts | Inter and Space Grotesk via Google Fonts |
| Linting | ESLint 8 with `.eslintrc.cjs` |
| Post-processing | PostCSS + Autoprefixer |

### Runtime dependencies

```json
{
  "framer-motion": "^11.0.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

No UI component library, router, state manager, or 3D library is used.

---

## Getting started

### Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm** (or pnpm/yarn — commands below use npm)

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in a browser. Hot module replacement is enabled.

### Production build

```bash
npm run build
```

The optimized output is written to `dist/`. To preview the production build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

The project uses ESLint 8 with a legacy `.eslintrc.cjs` configuration and `--max-warnings 0`, so lint failures are treated as errors.

---

## Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR. |
| `npm run build` | Create an optimized production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Run ESLint over all `.js` and `.jsx` files. |

---

## Project structure

```text
WebsitePortfolio_najla/
├── public/
│   ├── favicon.png
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── documents/certificates/   # Certificate PDFs + cv/CV PDF
│   │   ├── logo/                     # Technology and tool SVG logos
│   │   ├── profile/                  # Profile photo, logo, favicon source
│   │   └── projects/                 # Project screenshots (per project)
│   ├── components/
│   │   ├── About.jsx
│   │   ├── CertificateModal.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ParticleField.jsx
│   │   ├── ProjectCarousel.jsx
│   │   ├── ProjectDetailModal.jsx
│   │   ├── Projects.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   ├── Typewriter.jsx
│   │   └── icons.jsx
│   ├── data/
│   │   ├── certificates.js
│   │   ├── education.js
│   │   ├── experience.js
│   │   ├── projects.js
│   │   ├── site.js
│   │   └── skills.js
│   ├── lib/
│   │   └── gallery.js                # Shared carousel fit helper
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .eslintrc.cjs
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

> `src/components/CosmicCarousel.jsx` and `src/components/Services.jsx` exist in the repository but are **not imported** by the site. They contain unrelated placeholder data and are not part of the rendered portfolio.

---

## Customizing the site

All editable content lives in `src/data/`. Avoid hard-coding personal data inside components so the site stays easy to maintain.

### Profile and contact details

Edit `src/data/site.js`:

```js
export const siteInfo = {
  name: 'Najla Haura Mumtazah',
  firstName: 'Najla',
  lastName: 'Mumtazah',
  title: 'Website Developer',
  subtitle: 'Flutter UI Developer',
  location: 'Karawang, West Java, Indonesia',
  domicile: 'Karawang, Indonesia',
  birthPlace: 'Jakarta, Indonesia',
  birthDate: '27 October 2007',
  birthDateISO: '2007-10-27',
  education: 'D4 Teknologi Rekayasa Perangkat Lunak, Politeknik IDN Bogor',
  email: 'najlahaura27@gmail.com',
  emailMailto: 'mailto:najlahaura27@gmail.com',
  github: 'https://github.com/Najla-cloud27',
  linkedin: 'https://www.linkedin.com/in/najla-haura-mumtazah-907564373/',
  whatsapp: 'https://wa.me/6285182879771',
  whatsappDisplay: '+62 851-8287-9771',
};
```

What depends on these fields:

- `name`, `firstName`, `lastName` — hero heading and portrait caption.
- `title`, `subtitle` — used in metadata/footer contexts.
- `location` — portrait caption and contact context.
- `email`, `emailMailto`, `whatsapp`, `whatsappDisplay`, `github`, `linkedin` — social links, contact cards, and the contact form.
- The **profile photo** is resolved from `src/assets/profile/najla-profile.jpeg`:

  ```js
  export const profileImg = new URL('../assets/profile/najla-profile.jpeg', import.meta.url).href;
  ```

- The **CV download** is resolved from `src/assets/documents/certificates/cv/`:

  ```js
  export const cvUrl = new URL(
    '../assets/documents/certificates/cv/Cv_ATS_Najla_Haura_Mumtazah (2).pdf',
    import.meta.url
  ).href;
  ```

If you replace the photo or CV, either keep the same filenames or update these two `new URL(...)` paths. Do not use stock or third-party photos for the hero portrait.

### About facts and age

`src/data/site.js` exposes an age helper:

```js
export function getAge(reference = new Date()) {
  // reads siteInfo.birthDateISO and calculates age, accounting for whether
  // the birthday has occurred this year
}
```

The About section calls `getAge()` on render, so the displayed age updates automatically. To change it, edit `birthDateISO` (machine-readable `YYYY-MM-DD`) and `birthDate` (display text) together.

### Typing roles

Edit the `typingRoles` array in `src/data/site.js`:

```js
export const typingRoles = [
  'Web Developer',
  'Frontend Developer',
  'Backend Developer',
  'Flutter Developer',
  'Full Stack Developer',
];
```

The hero's `Typewriter` component cycles through this list. With `prefers-reduced-motion: reduce`, it displays the first role statically.

### Skills and percentages

Edit `src/data/skills.js`. Each item uses:

```js
{
  id: 5,
  name: 'React',
  icon: 'react.svg',      // filename inside src/assets/logo/
  category: 'Frontend',   // Frontend | Backend | Mobile | Tools
  level: 65,              // omit this key to show the skill as a chip instead of a bar
}
```

Current measured percentages:

| Skill | Level |
| --- | --- |
| React | 65 |
| Tailwind CSS | 65 |
| Flutter | 75 |
| Laravel | 80 |
| MySQL | 85 |

Skills without a `level` render as compact chips and display **no invented percentage**. To add a skill, copy an existing object and make sure `icon` matches an SVG filename in `src/assets/logo/`. If the icon is missing, the UI falls back to the skill's first letter.

The displayed percentage comes from `aria-valuenow` and the animated bar width, so updating `level` is enough — no component edits required.

### Experience and education

- `src/data/experience.js` — array of internships/roles with `role`, `company`, `period`, `location`, `description` (array of bullet strings), `technologies`, and `current`.
- `src/data/education.js` — education history used by the About section.

Keep periods and descriptions factual. The timeline renders entries in the order they appear in the array.

### Projects

Edit `src/data/projects.js`. A project looks like:

```js
{
  id: 1,
  title: 'Fokusin',
  slug: 'fokusin',
  category: 'Mobile Application',
  description: 'A longer description shown in the detail modal.',
  techStack: ['Flutter', 'Laravel', 'REST API', 'MySQL'],
  images: [
    'projects/fokusin/gambar1.jpeg',
    'projects/fokusin/gambar2.jpeg',
  ],
  github: 'https://github.com/...',
  demo: '',
  isMobileApp: true,   // true renders 9:16 contain images; false uses 16:9
  featured: true,      // featured projects render in the main grid
}
```

**Image paths are relative to `src/assets/`.** For example, `projects/fokusin/gambar1.jpeg` resolves to `src/assets/projects/fokusin/gambar1.jpeg`.

To add a project:

1. Create a folder under `src/assets/projects/<your-slug>/` and add screenshots.
2. Add a new object to the array in `src/data/projects.js`.
3. Use forward slashes in paths, even on Windows.
4. Leave `demo` empty if there is no live demo — the UI hides empty links.

The carousel lazy-loads images, auto-advances every 5 seconds when hovered out (unless reduced motion is enabled), and shows a progress indicator for galleries with more than five images.

### Certificates and PDFs

Edit `src/data/certificates.js`:

```js
{
  id: 1,
  title: 'HTML Essentials',
  issuer: 'Cisco Networking Academy',
  date: '', // optional display date
  file: 'documents/certificates/HTML_Essentials_certificate_....pdf',
  category: 'Frontend', // used by the filter buttons
}
```

**PDF paths are relative to `src/assets/`.** Place new PDFs in `src/assets/documents/certificates/` and reference them as `documents/certificates/<filename>.pdf`.

The certificate card provides:

- **Preview** — opens the PDF in an in-page modal (`iframe`).
- **Open PDF** — opens the PDF in a new tab.
- **Download** — downloads the PDF.

Category filters are generated from the categories present in the data. Empty categories do not appear.

### Replacing images and logos

- **Profile photo:** `src/assets/profile/najla-profile.jpeg` (portrait orientation, roughly 3:4).
- **Navbar logo:** `src/assets/profile/logo-nh-128.png` (optimized 128 px thumbnail generated from the original `logo-nh.png`).
- **Technology/tool logos:** `src/assets/logo/*.svg`. Current filenames include `git.svg`, `github.svg`, `vscode.svg`, `postman-icon.svg`, `microsoft-word.svg`, `microsoft-excel.svg`, and `xampp-icon.svg`.
- **Project screenshots:** `src/assets/projects/<project>/...`.
- **Certificate PDFs:** `src/assets/documents/certificates/...`.
- **Favicon:** `public/favicon.png`.

When adding logos, prefer SVG with a transparent background so the dark glass cards stay clean. Vite fingerprints and copies everything imported through `import.meta.url`, `new URL(...)`, or `import.meta.glob`.

### Favicon and social metadata

Edit `index.html` to update:

- `<title>` and `meta[name="description"]`.
- Open Graph and Twitter card tags.
- `theme-color`.
- Google Fonts links (Inter and Space Grotesk).

Replace `public/favicon.png` to change the browser tab icon.

---

## Contact form behaviour

The contact form is intentionally **frontend-only**. On submit it:

1. Validates name (≥ 2 characters), email format, subject (≥ 3 characters), and message (≥ 10 characters).
2. Focuses the first invalid field and announces an error via `role="status"`.
3. If valid, composes a `mailto:` link containing the subject and message and opens the visitor's email app.
4. Displays a message explaining that **nothing is sent or stored by the website** and that the visitor must press Send in their email app.

There is no backend, API key, database, or third-party form service. If you later add a real form endpoint, update `Contact.jsx` and change the status copy so it accurately describes what happens — never claim delivery that did not occur.

The **Copy email** button uses the Clipboard API and falls back to an explanatory message if clipboard access is denied.

---

## Responsive design and accessibility

- **Breakpoints tested:** 360, 390, 768, 820, 1024, 1280, 1440, and 1920 px.
- **Layout:** single-column hero and content on phones, two-column cards on tablets and up. No horizontal overflow at any tested width.
- **Touch targets:** interactive controls are at least 28 px in both dimensions, including carousel arrows and dots.
- **Mobile navigation:** opens as an overlay, locks body scroll, closes on Escape or link selection.
- **Keyboard support:** modals trap focus, close on Escape, restore focus to the trigger, and expose labelled close buttons. Skip-to-content link is available.
- **Reduced motion:** `MotionConfig reducedMotion="user"` disables Framer Motion transforms, the typewriter becomes static, carousels stop auto-advancing, and CSS animations are minimized via `@media (prefers-reduced-motion: reduce)`.
- **Semantic structure:** one `h1`, section headings, landmark elements (`header`, `nav`, `main`, `footer`), and `aria-current` on the active nav link.
- **Images:** meaningful images have alt text; decorative images use empty alt text or `aria-hidden`.

If you add new interactive elements, keep these behaviors consistent.

---

## Build and deployment

The site is a static Vite build and can be hosted on any static host.

### Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.

No environment variables are required.

### Netlify

1. Connect the repository in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.

### GitHub Pages

1. Set the correct base path in `vite.config.js` if the site is served from a subpath:

   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/<repository-name>/',
   });
   ```

2. Build with `npm run build`.
3. Deploy the `dist/` folder using GitHub Actions or a tool such as `gh-pages`.

For a custom domain or root deployment, leave `base` as the default (`/`).

### Other static hosts

Upload the contents of `dist/` to any static file server. Because Vite fingerprints assets, the build is safe to cache aggressively; `index.html` should not be cached long-term.

---

## Troubleshooting

- **Blank page after deployment:** verify the `base` setting in `vite.config.js` matches the deployment path, then rebuild.
- **Images or PDFs 404:** confirm the path in `src/data/*.js` is relative to `src/assets/` and uses forward slashes.
- **ESLint config error:** this project uses ESLint 8 with `.eslintrc.cjs`. Do not add a flat `eslint.config.js` unless you intentionally migrate to ESLint 9.
- **Carousel arrows hidden on desktop:** they appear on hover or keyboard focus by design. On touch devices they remain visible at reduced opacity.
- **Email app does not open:** the contact form uses `mailto:`. Visitors without a configured mail client should use the direct email card or copy the address.
- **Animation feels heavy on low-end devices:** the particle canvas caps its device pixel ratio and respects reduced motion. Individual CSS animation utilities are defined in `src/index.css` if you want to tune or remove them.

---

## License

This repository contains personal portfolio content, images, and documents belonging to Najla Haura Mumtazah. The code structure may be referenced for learning, but the personal data, photos, certificates, and project write-ups should not be reused or republished without permission.
