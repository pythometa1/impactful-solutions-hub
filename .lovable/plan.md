# Jahirat Bazi — Digital Marketing Agency Website  
  
DONT USE OLD WEBSITE COLOR THEM I WANT FRESH THEME DARK THEM NOT LOOKS GOOD SO USE SOMTHING WHITE BASED DAY TIME THEME

A sophisticated, dark-editorial marketing site rebuilt from your legacy jahiratbazi.vercel.app, matching MageMarketer's service breadth but with a more premium, gallery-driven feel.

## Visual direction

- **Palette (locked from your pick):** ink `#0B0B0F` background, cream `#F5F1E8` text, vivid orange `#FF5B2E` primary accent, violet `#8A7CFF` secondary accent. All wired as semantic tokens in `src/styles.css` (oklch).
- **Type:** Fraunces (display serif) for oversized editorial headlines, Inter Tight (grotesk) for body/UI. Loaded via `<link>` in `__root.tsx`.
- **Feel:** Big serif headlines with italic accents, thin cream hairlines, oversized numerals, grain overlay, marquee tickers, magnetic hover buttons, subtle Motion-for-React reveal on scroll. No purple-on-white SaaS vibe, no stock gradients.

## Sitemap (each is its own TanStack route with unique head())

- `/` — Home
- `/services` — All 16 services grid
- `/services/$slug` — Individual service detail (dynamic route, one template, content per slug)
- `/work` — Portfolio gallery (the "Our Portfolio of Impactful Solutions" section, upgraded)
- `/reels` — Instagram video gallery
- `/about`
- `/contact`

## Home page composition

1. **Nav** — thin cream top bar: wordmark left, links right, orange "Start a project" pill.
2. **Hero** — full-viewport dark. Oversized serif headline ("Marketing that earns attention.") with an italic word in orange. Cream sub-copy, two CTAs (primary + ghost), tiny "24/7 support · Pune, India" meta row. Left rail shows a vertical "SCROLL" ticker.
3. **Client logo marquee** — infinite horizontal scroll of monochrome client marks on a cream strip.
4. **"How we help you grow" pillars** — 4 large cards with big numerals 01–04: Get More Leads, Make More Sales, Build Brand Awareness, Upskill Your Team.
5. **Services preview** — asymmetric bento of 6 featured services with a "View all 16 services →" link to `/services`.
6. **Portfolio teaser** — the upgraded gallery (see below), showing 6 latest projects with category filter chips.
7. **Instagram reels strip** — horizontal snap-scroll of 8 reel tiles.
8. **Process ribbon** — 4 steps: Discover → Strategize → Create → Optimize.
9. **Results counters** — 4 animated stats (campaigns, ROI lift, brands, reels shipped).
10. **Testimonials** — editorial-style pull quotes, 2 per row.
11. **CTA band** — oversized "Let's build your next campaign." + contact button.
12. **Footer** — dark, cream hairlines, columns for services / company / social / contact, orange underline hovers.

## Services (all 16, matching MageMarketer scope)

Strategy & Consulting · Social Media Marketing · Graphics Designing · Video Production · Performance Marketing · Website Development · E-Commerce Development · SEO · Answer Engine Optimization (AEO) · Email & WhatsApp Marketing · Platform Listing & Optimization (Amazon, Flipkart, Meesho) · Media Buying & Planning · Influencer Marketing · Podcast Marketing · Public Relations (PR) · Brand Kit Design.

Each service card: category tag, serif title, one-line promise, arrow. `/services/$slug` detail page has: hero with service name + intent line, "What you get" checklist, deliverables grid, mini case-study callout, FAQ, and CTA.

## Portfolio gallery (`/work`) — upgraded version of MageMarketer's "Our Work"

- **Header:** "Our Portfolio of Impactful Solutions" heading + your provided intro copy.
- **Filter chips:** All · Creative Design · Website · Reels · SEO · Performance Marketing (active chip pill in orange).
- **Layout:** masonry / broken-grid with mixed tile sizes (tall, wide, square). Hover reveals title, client, category, and metric ("+312% CTR"). Click opens a lightbox with cover image, project summary, services used, and results — no navigation away.
- Seeded with 12 placeholder projects across the 5 categories (AI-generated cover images per project).

## Instagram video gallery (`/reels`)

- Static curated grid (your pick): editable data file `src/data/reels.ts` with `{ thumbnail, title, category, permalink }`.
- Layout: 3-col on desktop / 2-col tablet / 1-col mobile snap grid. Each tile has 9:16 poster, play-icon overlay, subtle zoom on hover, category chip. Click → opens `permalink` on instagram.com in a new tab.
- Also embedded as a horizontal strip on the home page.
- Seeded with 8 placeholder reel entries + generated 9:16 covers.

## Global elements

- Sticky slim nav with scroll-shrink and active-route underline.
- Grain SVG overlay + soft orange radial glows on hero and CTA band.
- Motion for React: `whileInView` fades/slides, marquee via CSS `@keyframes`, magnetic buttons via pointer tracking.
- Full responsive: mobile-first, hamburger sheet nav, single-column stacks, gallery reflows to 1-col.
- SEO: unique title/description/og:title/og:description per route; og:image on service and work leaf routes derived from their hero image. JSON-LD `Organization` on `/`, `Service` on service pages.

## Technical notes

- Stack stays TanStack Start + Tailwind v4 + shadcn.
- All colors/gradients/shadows as semantic tokens in `src/styles.css` — no hardcoded `bg-black`/`text-white`.
- Fonts via `@fontsource/fraunces` and `@fontsource/inter-tight`, imported in `src/start.ts`; families declared under `@theme` in `src/styles.css`.
- New files: `src/components/site/{Nav,Footer,Marquee,SectionHeading,MagneticButton,GrainOverlay,ReelCard,ProjectCard,ServiceCard,Lightbox}.tsx`; `src/data/{services,projects,reels,testimonials}.ts`; routes `services.tsx`, `services.$slug.tsx`, `work.tsx`, `reels.tsx`, `about.tsx`, `contact.tsx`; replace `src/routes/index.tsx` placeholder with the real home.
- AI-generated imagery: agency hero backdrop, 12 project covers, 8 reel poster covers, 6 monochrome client logos.
- No backend needed at this stage; contact form is UI-only (mailto fallback). If you later want form submissions stored + email notifications, we'll enable Lovable Cloud in a follow-up.

## What I will NOT do

- No live Instagram API sync (you picked static grid).
- No CMS/admin — content lives in typed `src/data/*.ts` files you can edit.
- No blog, pricing table, or careers page unless you ask.

Approve and I'll build it end-to-end in one pass.