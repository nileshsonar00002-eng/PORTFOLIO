# Nilesh Bagul — Personal Portfolio

An editorial, high-contrast personal portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Motion** (`motion/react`).

## Features

- **Editorial Design System:** Flat, hairline-bordered paper & ink palette (`#F2F0EA` / `#111111` / `#2745FF` cobalt) with light-theme default and a persistent light/dark theme toggle.
- **Typography:** Space Grotesk (headings), Inter (body), and JetBrains Mono (uppercase labels).
- **Motion & Reduced Motion:** Scroll progress bar, staggered hero lines, `<Reveal>` fade-ups, viewport-triggered `<Counter>` numbers, CSS marquee, and scroll-linked progress line — all respecting `prefers-reduced-motion`.
- **Work & Case Studies:** Featured **O2CITY** case study plus **RoadTok**, **SAVE SAHYADRI**, and **quitzZ** with lazy-loaded WebP screenshots and official logos.
- **Environment-Driven Contact:** Public contact email and WhatsApp number loaded from Vite environment variables (no hardcoded personal contact info).

## Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run linter (oxlint, 0 warnings)
npm run lint

# Run unit tests (Vitest + Testing Library)
npm test

# Build for production (TypeScript strict check + Vite bundle)
npm run build

# Preview production build locally
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your public contact details:

```env
VITE_CONTACT_EMAIL=your-email@example.com
VITE_WHATSAPP_NUMBER=919999999999
```

- `VITE_CONTACT_EMAIL`: Used for the `mailto:` action and contact dialog.
- `VITE_WHATSAPP_NUMBER`: Country code + digits only (no `+` or spaces), used for `https://wa.me/<number>`.

## Deploying on Vercel

1. Push the repository to GitHub (or connect your repo in the Vercel dashboard).
2. Set the Framework Preset to **Vite** (`npm run build`, output directory `dist`).
3. Add `VITE_CONTACT_EMAIL` and `VITE_WHATSAPP_NUMBER` under **Project Settings → Environment Variables**.
4. Deploy.
