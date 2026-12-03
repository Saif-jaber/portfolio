# Saif Gaber | Portfolio

Personal portfolio for Saif Gaber, full-stack web developer. Built with React 19, TypeScript, Vite, React Router, and GSAP.

## Commands

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build
npm run preview    # serve the production build
npm run lint       # oxlint
npm run resume     # regenerate public/Saif_Gaber_Resume.pdf
npm run og         # regenerate public/og-image.jpg
npm run verify     # build checks in a headless browser
```

`npm run verify` uses the local Chrome install at
`C:/Program Files/Google/Chrome/Application/chrome.exe`.

## Editing content

- All profile, project, skills, and experience copy lives in `src/content.ts`.
- Colors, type, spacing, and shared components live in `src/index.css`.
- Case-study pages are generated from `FLAGSHIPS` by `src/components/CaseStudy.tsx`.
- Replace `public/Saif_Gaber_Resume.pdf` when the final resume is ready.
- The resume generator is `scripts/generate-resume.mjs`; update it before running
  `npm run resume`.

## Deployment

The app uses client-side routing. Config for SPA fallbacks is included for both
Vercel (`vercel.json`) and Netlify (`public/_redirects`).

After deploying, replace the relative `og:image` paths in `index.html` with the
absolute URL of the deployed domain so social previews resolve correctly.
Canonical URLs are generated at runtime from the current origin.
