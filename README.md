# Abdullah Fahim | Portfolio (v2)

Next.js 16, React 19, Tailwind CSS 3, Framer Motion, react-three-fiber.

## Run it

```bash
npm install
npm run dev
```

Keep your existing `public/` folder (the same file names are used):
`Abdullah.png`, `auctixlab.jpg`, `majlisgo.jpg`,
`dcstimes.jpg`, `Abdullah_CV.pdf`, `designs/*`. Missing images fall back to a styled placeholder.

Contact form needs `EMAIL_USER` and `EMAIL_PASS` in `.env.local` (unchanged from before).
Optional: `NEXT_PUBLIC_SITE_URL=https://your-domain` for correct social-share metadata.

## Where to edit things

- `src/data/site.js`: all text, links, experience, projects, skills, education, CV file.
- `src/app/blog/data.js`: blog posts (unchanged format).
- Colours: CSS variables at the top of `src/app/globals.css`.

## Features

- Dark charcoal theme with a muted sand accent, Anybody (variable width) and Instrument Sans fonts, self-hosted.
- 3D network scene in the hero (SDN-inspired), pauses off-screen, simplified on phones, static for reduced motion.
- Circular profile photo with hover magnifier lens and click-to-expand view.
- Ctrl/Cmd + K command palette, custom cursor, page transitions, scroll progress, back-to-top.
- Projects filter, design gallery lightbox (keyboard, zoom, download), blog search, filters, contents list, reading progress.

## Deployment note

The contact form and design gallery use API routes, so they need a Node host (Vercel, etc.).
GitHub Pages is static and cannot run them; the included workflow targets Pages.
