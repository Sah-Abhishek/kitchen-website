# Myfamily Kitchen — modern rebuild

A modern, parallax-driven rebuild of [myfamilykitchen.in](https://myfamilykitchen.in),
built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** and
**Framer Motion**. All original information is preserved — only the experience is reimagined.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## What's inside

- **Parallax everywhere** — hero background, spice/curry bands, drifting image
  layers (`components/Parallax.tsx`), all GPU-accelerated (`transform`/`opacity` only).
- **Emil Kowalski animation craft** — custom `ease-out` curves, `scale(0.97)`
  press feedback, scroll-reveal stagger (30–80ms), sub-300ms UI motion, and full
  `prefers-reduced-motion` support.
- **Imagery** from Unsplash, each with a warm fallback colour so the layout never breaks.
- **Single source of content** — all copy lives in `lib/content.ts`, taken verbatim
  from the original site (about, mission/vision, meal plans, weekly menu, contact).

## Structure

```
app/            layout, global styles, page composition
components/     Nav, Hero, About, Quality, Services, WeeklyMenu, Sourcing, Contact, Footer
lib/content.ts  all site copy (verbatim)
lib/images.ts   Unsplash image map
```
