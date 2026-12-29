# Methul Jayasinghe — Portfolio

A cinematic, single-page portfolio for **Methul Jayasinghe** — Software Engineer & Electrical Engineering undergraduate.

> Quietly building. Constantly evolving.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion and a lightweight Three.js / React Three Fiber ambient scene.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run lint
npx tsc --noEmit
```

Copy `.env.example` to `.env.local` if you want to override the canonical site URL (not required for local development):

| Variable               | Purpose                                                               | Default                           |
| ---------------------- | --------------------------------------------------------------------- | --------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, Open Graph images, sitemap and robots  | `https://methuljayasinghe.com`    |

---

## What's inside

- **Hero** — a full-bleed cinematic dark hero matching the reference: left-aligned copy (availability status with pulsing dot, two-line headline "Turning ideas / into things that work." with the accent word in electric blue, description, terminal-style typewriter bar `>_`, solid blue "Explore my work ↗" and outline "Let's connect" CTAs) and a centered "Scroll to explore" cue. The right side of the hero is a living particle sculpture (Canvas 2D, ~28k core particles covering every opaque cell of the portrait plus boundary halo particles, orbital 3D rings with beads, sparkles, ambient stardust and crystal shards) built from the supplied photograph (`public/images/my-image.png`). The sculpture is anchored to the bottom-right corner so the shoulders bleed off the right edge and the torso bleeds off the bottom edge while the head stays fully in view (geometry shared via `components/hero/portrait-layout.ts`). It assembles on entry (~3.5s, with motion trails) and then keeps moving as a 3D scene; particles get pseudo-3D depth from luminance plus pointer-driven yaw/pitch, and there is a static portrait for small screens, reduced-motion visitors and browsers without a 2D canvas context.
- **Blender particle project** — `blender-project/` contains an editable Blender 5.3 project (`particle_project.blend`), particle data (`particles.json`), preview renders for the three animation states (DISPERSED → RECONSTRUCTION → COMPLETE), an animation preview video (`particle_animation_preview.mp4`), and the rebuild scripts (`generate_particles.py`, `build_scene.py`, `render_phase.py`). See `blender-project/README.md` for the workflow.
- **Ambient background** — a fixed, scroll- and pointer-reactive WebGL layer (wireframe shapes, constellations, drifting stars) that lazily mounts only on capable, non-reduced-motion devices. A pure CSS grid/glow layer always sits underneath as the fallback.
- **Selected Work** — four data-driven project cards with a full case-study modal (overview, contribution, technology badges, media gallery with images + video, challenges & solutions, and conditional live/source links).
- **About / Capabilities / Beyond the Screen / Currently / Get in Touch** — narrative sections driven by a single content file.
- **Contact** — direct channels only (email with copy-to-clipboard, GitHub, LinkedIn), no form and no backend.
- **Footer, back-to-top, metadata, JSON-LD, sitemap and robots** — all wired up.

---

## Editing content

Everything a visitor reads lives in `data/` — components are presentational.

### Site-wide copy — `data/site.ts`

| Export              | What it controls                                                                  |
| ------------------- | --------------------------------------------------------------------------------- |
| `siteConfig`        | Name, role, canonical URL, description, location, email, GitHub, LinkedIn, footer |
| `navItems`          | Navbar + footer links and the section ids they scroll to                           |
| `heroContent`       | Headline split (top / lead / accent / tail), description, typewriter phrases, buttons, scroll cue |
| `identityStatement` | Closing statement between Contact and Footer                                      |
| `aboutContent`      | Lead, paragraphs, highlight cards and education entries                            |
| `skillsContent`     | Capability categories and their tools                                              |
| `interestsContent`  | "Beyond the Screen" interest cards                                                 |
| `currentlyContent`  | "Currently" focus list                                                             |
| `contactContent`    | Contact section label, heading and calls to action                                 |

### Projects — `data/projects.ts`

The `projects` array is the single source of truth for both the Work grid and the case-study modal. Add or reorder objects and both update automatically.

```ts
{
  id: "my-project",              // unique slug
  index: "05",                   // number shown on the card
  name: "My Project",
  category: "Web Development",
  description: "One short sentence shown on the card.",
  status: { label: "Project overview", tone: "neutral" }, // or tone: "live"
  tags: ["Next.js", "TypeScript"],   // labels on the card
  stack: ["nextjs", "react"],        // badge ids — see data/tech.ts
  cover: { type: "art", variant: "edulearn" }
      | { type: "image", src: "/projects/my-project/cover.webp", alt: "…" },
  liveUrl: "https://…",          // optional — button only renders when valid
  sourceUrl: "https://…",        // optional — button only renders when valid
  overview: { what, problem, why, users },
  contribution: ["…"],
  media: [ /* images + videos, see below */ ],
  challenges: [{ challenge: "…", solution: "…" }],
}
```

**Media gallery** — list any mix of images and videos; the modal renders them in order with prev/next controls, thumbnails and keyboard support.

```ts
// Image
{ type: "image", src: "/projects/my-project/shot-1.webp", alt: "…", caption: "…", width: 1600, height: 900 }

// Video (poster shown until opened)
{ type: "video", src: "/projects/my-project/demo.mp4", poster: "/projects/my-project/poster.webp", alt: "…", caption: "…", width: 1280, height: 720, duration: "1:24" }
```

When `media` is empty, the modal shows an honest **“Product media coming soon”** panel instead of a placeholder screenshot.

**Artwork covers** — projects without real screenshots use an abstract SVG cover (`components/projects/ProjectArtwork.tsx`) in one of three variants: `starevents`, `edulearn`, `car-rental`. Once real screenshots exist, switch `cover.type` to `"image"` and add them to `media`.

**Technology badges** — badge ids resolve through `data/tech.ts` (`techCatalog`) to an icon + label. Add new entries there if you introduce a tool that isn't listed yet.

**Icons** — badge icons come from `react-icons` and `lucide-react`; `components/icons/TechIcon.tsx` maps ids to components.

### Assets

| Path                                    | Purpose                                                         |
| --------------------------------------- | --------------------------------------------------------------- |
| `public/images/portrait.jpg`            | Original supplied photograph (About, JSON-LD, fallback source) |
| `public/images/my-image.png` | Supplied photograph used as the hero portrait source (canvas particle engine + static fallback) |
| `public/brand/logo.png`                 | Navbar / footer / OG monogram                                   |
| `public/projects/<project-id>/…`        | Covers, gallery screenshots, videos and posters                 |
| `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` | Favicons                                           |
| `app/opengraph-image.jpg`               | 1200×630 social share card (Open Graph / Twitter)               |

---

## Notes on content honesty

- **Real details** — name, role, location ("Sri Lanka"), email, GitHub, LinkedIn, Olive Table links, Olive Table case-study narrative, and the live demo URL come from verified sources. Olive Table screenshots and the walkthrough video were captured from the real application recording.
- **Narrative to review** — the case-study copy for **StarEvents**, **EduLearn** and **Car Rental Application** (overview, contribution, challenges) is placeholder narrative drafted from the short project descriptions. Replace it in `data/projects.ts` with the specifics of what you actually built before sharing widely. They have no fabricated screenshots or live links; media shows the coming-soon state.
- **WhatsApp** is not listed because no number was supplied. To enable it, set `whatsapp: "https://wa.me/<number>"` in `data/site.ts` — the Contact section and footer will pick it up automatically.
- No testimonials, awards, dates, university names or metrics are invented anywhere on the page.

---

## Architecture

```
app/
  layout.tsx            fonts, metadata, Open Graph, JSON-LD, skip link
  page.tsx              section assembly
  globals.css           design tokens, utilities, keyframes, reduced-motion rules
  icon.png / apple-icon.png / favicon.ico / opengraph-image.jpg
  robots.ts, sitemap.ts
components/
  background/           AmbientBackground (R3F loader), Scene (WebGL), scroll-store
  hero/                 Hero (layout/copy/typewriter/scroll cue), ParticleHero (Canvas 2D particle engine), Typewriter, portrait-intro
  layout/               Navbar (scroll spy + mobile menu), Footer, BackToTop
  projects/             Projects, ProjectCard, ProjectArtwork, ProjectModal, MediaGallery
  sections/             About, Skills, Interests, Currently, IdentityStatement, Contact
  ui/                   Reveal, SectionHeading, usePrefersReducedMotion
  icons/                TechIcon
data/                   site.ts, projects.ts, tech.ts
public/                 brand, images, project media
```

### Design tokens

Defined in `app/globals.css` via Tailwind v4 `@theme`:

- Surfaces: `#080D18` (bg), `#0B1220` (bg2), `#111B2B` (card), `#162338` (raised)
- Accents: `#2563EB` (accent), `#38BDF8` (sky), `#60A5FA` (highlight), `#22C55E` (success)
- Text: `#F1F5F9` (ink), `#AAB7CA` (muted), `#8996AA` (dim), lines `#25334A`
- Type: **Space Grotesk** (display), **Inter** (body), **JetBrains Mono** (labels/meta) via `next/font`

### Motion & accessibility

- All scroll reveals, modal transitions and the typewriter respect `prefers-reduced-motion`. The preference is read through a hydration-safe hook (`components/ui/usePrefersReducedMotion.ts`) so server and client markup always match.
- With reduced motion enabled, the WebGL background does not mount and the hero renders the static portrait instead of the particle field.
- Case-study modal and mobile menu: focus trap, `Escape` to close, focus restoration, body scroll lock, `aria-modal` / `role="dialog"`, and visible focus rings.
- Semantic landmarks, skip-to-content link, labelled sections, alt text on project media and a keyboard-accessible gallery.

---

## Deployment

Works on any Node.js host or on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the production origin (for example `https://your-domain.com`) so canonical URLs, Open Graph images, `sitemap.xml` and `robots.txt` point at the right place, then run `npm run build` and `npm run start`.
