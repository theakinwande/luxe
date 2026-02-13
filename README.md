# LUXE — Premium Real Estate

A luxury real estate marketing website built with a dark, editorial aesthetic. Featuring cinematic animations, an elegant gold-and-black design system, and production-optimized imagery.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0050?logo=framer)

## Pages

| Route              | Description                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `/`                | Home — Animated hero with letter-by-letter reveal, scrolling marquee, featured properties grid, about section, and CTA |
| `/about`           | Company philosophy and team member profiles                                                                            |
| `/properties`      | Filterable property listing by type (Modern Villa, Oceanfront, Penthouse, etc.)                                        |
| `/properties/[id]` | Property detail with image gallery, specs, features, and inquiry form                                                  |
| `/contact`         | Inquiry form with office info, direct contact details, and office hours                                                |

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, Tailwind CSS 4
- **Animations:** Framer Motion 12
- **Typography:** Inter, Playfair Display, Cormorant Garamond (via `next/font/google`)
- **Language:** TypeScript 5

## Design System

- **Theme:** Dark (#0a0a0a) with gold (#c9a96e) accents
- **Typography:** Sans (Inter), Serif (Playfair Display), Display (Cormorant Garamond)
- **Surface:** Layered dark tones (#111, #1a1a1a) with subtle borders (#222)
- **Interactions:** Scroll-triggered reveals, hover scale effects, parallax hero zoom
- **Custom:** Styled scrollbar, smooth scroll, gold text selection

## Image Optimization

All images are production-optimized via Next.js Image:

- **Formats:** AVIF + WebP auto-negotiation
- **Quality:** 75 (global), 50 for thumbnails
- **Loading:** `priority` on above-the-fold hero images, `lazy` for everything else
- **Caching:** 1-year `minimumCacheTTL` for external images
- **Sources:** Unsplash (properties), RandomUser (team portraits)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
app/
├── layout.tsx              # Root layout with fonts and metadata
├── page.tsx                # Home page
├── globals.css             # Design tokens and global styles
├── about/
│   └── page.tsx            # About page
├── contact/
│   └── page.tsx            # Contact page
├── properties/
│   ├── page.tsx            # Properties listing
│   ├── layout.tsx          # Properties layout
│   └── [id]/
│       ├── page.tsx        # Property detail (SSG)
│       └── PropertyDetail.tsx
├── components/
│   ├── Navbar.tsx          # Scroll-aware navigation
│   ├── Hero.tsx            # Full-viewport animated hero
│   ├── Marquee.tsx         # Infinite horizontal scroll ticker
│   ├── Properties.tsx      # Featured properties grid
│   ├── About.tsx           # Split-layout about section
│   ├── CTA.tsx             # Call-to-action with decorative rings
│   └── Footer.tsx          # Site footer
└── data/
    └── properties.ts       # Property listings data
```

## Deployment

Deploy to [Vercel](https://vercel.com) for the best experience with Next.js:

```bash
npx vercel
```

Or connect your GitHub repository for automatic deployments on push.
