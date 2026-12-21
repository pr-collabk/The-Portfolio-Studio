# Priyanka Gupta's portfolio

A single-page React portfolio built with Vite. All illustration, font, and PDF assets are served locally.

## Getting started

Use Node.js 22.12 or newer and npm. Run these commands from the portfolio directory.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To make a production build and preview it, run the following commands.

```sh
npm run build
npm run preview
```

The production output is in `dist/` and can be served at the root of a static site.

## Updating the portfolio

- Edit `src/profile.js` to change contact links, projects, employment, skills, or education.
- Edit `src/App.jsx` to change the introduction and navigation.
- Replace `public/Priyanka-Gupta-Resume.pdf` to update the download. Check contact information in the PDF before sharing it publicly.
- The generated illustrations live in `public/images/`. The source prompts are in `ARTWORK.md`.
- The design, layout, and mobile breakpoints are in `src/styles.css`.

The site uses DM Sans, Manrope, and IBM Plex Mono via Fontsource, with Lucide and Simple Icons.
