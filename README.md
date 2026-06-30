# Akash Chauhan — Portfolio

A conversion-focused portfolio for **Akash Chauhan**, Software Engineer.
Built as a fast, fully static site that highlights services and case studies —
designed to turn visitors into clients.

> Editorial, restrained, and human. Light & dark themes. Engineered for performance, accessibility, and SEO.

---

## ✨ Highlights

- **Next.js 15** (App Router) with **TypeScript** and **static export** — deploys anywhere, no server required.
- **Editorial design system** (Linear/Vercel-inspired): near-monochrome palette, a single restrained accent, hairline borders, strong type hierarchy — no gradients, glow, or glassmorphism.
- **Light & dark themes** with a persisted, system-aware toggle and no flash of the wrong theme on load.
- **Tailwind CSS** with semantic CSS-variable design tokens; **Inter** for text and **JetBrains Mono** for labels/metadata.
- **Subtle, purposeful motion** (Framer Motion): quiet scroll reveals only — reduced-motion aware.
- **Accessible & SEO-ready** — semantic HTML, Open Graph, Twitter cards, JSON-LD, sitemap, robots, and a generated social image.
- **Content-driven** — every editable string lives in `src/content/` and `src/constants/`, not in components.

## 🧱 Tech stack

| Area        | Choice                                             |
| ----------- | -------------------------------------------------- |
| Framework   | Next.js 15 (App Router, `output: "export"`)        |
| Language    | TypeScript                                         |
| Styling     | Tailwind CSS + CSS-variable design tokens          |
| Theming     | Light/dark via class + persisted toggle            |
| Animation   | Framer Motion (subtle scroll reveals)              |
| Forms       | React Hook Form + Zod                              |
| Icons       | Lucide React                                       |
| Fonts       | Inter (text) + JetBrains Mono (labels)             |
| Hosting     | GitHub Pages (via GitHub Actions)                  |

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# open http://localhost:3000

# 3. Type-check, lint, and build
npm run typecheck
npm run lint
npm run build   # outputs a static site to ./out
```

## 📁 Project structure

```
src/
├── app/                  # App Router: layout, page, robots, sitemap, manifest
├── components/
│   ├── theme/            # ThemeProvider + light/dark toggle
│   ├── layout/           # Navbar, footer
│   ├── sections/         # Hero, About, Skills, Experience, Projects, Services, …
│   └── ui/               # Reusable primitives (button, badge, reveal, section, …)
├── constants/            # Site config + navigation
├── content/              # All editable copy, grouped by section
├── hooks/                # Custom hooks (active section, count-up)
├── lib/                  # Utilities, SEO/JSON-LD, contact schema
├── styles/               # Global CSS + design tokens
└── types/                # Shared TypeScript types
public/                   # Favicons, OG image, manifest assets, .nojekyll
```

## ✏️ Customizing the content

Almost everything is data. Start here:

- **Identity, URLs, email, socials:** [`src/constants/site.ts`](src/constants/site.ts)
- **Navigation:** [`src/constants/nav.ts`](src/constants/nav.ts)
- **Section copy:** the files in [`src/content/`](src/content/) (`hero.ts`, `about.ts`, `projects.ts`, `services.ts`, …)

### Add your photo

The hero currently shows a styled monogram placeholder. To use a real photo:

1. Add a square image at `public/portrait.jpg` (or `.png` / `.webp`).
2. Open [`src/components/sections/hero-portrait.tsx`](src/components/sections/hero-portrait.tsx) and follow the comment block at the top of the file to swap the monogram for a `next/image`.

### Add project screenshots (optional)

Project covers use clean, themed monogram placeholders. To use real screenshots, add images under `public/projects/<slug>.png` and update [`src/components/sections/project-visual.tsx`](src/components/sections/project-visual.tsx) to render them.

### Add a “Download Resume” button (optional)

The resume CTA is intentionally omitted to avoid a broken link. To enable it:

1. Add your PDF at `public/resume.pdf`.
2. Add a `LinkButton` (download) in [`src/components/sections/hero.tsx`](src/components/sections/hero.tsx) pointing to `/resume.pdf`.

### Hook up the contact form (Formspree)

The contact form works out of the box via a `mailto:` fallback. For real
submissions:

1. Create a free form at [formspree.io](https://formspree.io).
2. Paste your endpoint into `formspreeEndpoint` in [`src/constants/site.ts`](src/constants/site.ts), e.g. `https://formspree.io/f/abcdwxyz`.

The form includes client-side validation (Zod) and a honeypot for spam.

## 🌐 Deploying to GitHub Pages

This repo is configured to deploy as a **user site** at the domain root
(`https://AkashChauhan3503.github.io`).

1. Create a repository named **`AkashChauhan3503.github.io`** and push this code to the `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the static export and publishes it automatically.

> Because the site is served at the root, no `basePath` is needed. If you instead
> deploy to a **project repo** (e.g. `username.github.io/portfolio`), set
> `basePath: "/portfolio"` and `assetPrefix: "/portfolio/"` in
> [`next.config.mjs`](next.config.mjs), and update `siteConfig.url` accordingly.

### Using a custom domain later

1. Add your domain in **Settings → Pages → Custom domain** (this creates a `CNAME`).
   To keep it in the build, also add a `public/CNAME` file containing just your
   domain, e.g. `www.yourdomain.com`.
2. At your DNS provider:
   - For an apex domain (`yourdomain.com`), add `A` records to GitHub Pages IPs
     (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
   - For a `www` subdomain, add a `CNAME` record pointing to `AkashChauhan3503.github.io`.
3. Update `url` in [`src/constants/site.ts`](src/constants/site.ts) to your custom domain so canonical URLs, the sitemap, and Open Graph tags are correct.
4. Enable **Enforce HTTPS** once the certificate is provisioned.

## 📊 Analytics (optional)

The site is Vercel Analytics compatible. If you later host on Vercel, install
`@vercel/analytics` and render `<Analytics />` in `src/app/layout.tsx`.

## 📄 License

[MIT](LICENSE) © Akash Chauhan
