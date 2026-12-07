# Ogunbanjo Oladayo Ayomide — Portfolio

A static React and Tailwind portfolio with Home, About, Work, FAQ, and Contact pages. It is configured for Vercel using Vite's `dist` output and a React Router rewrite. The site uses local/system fonts and local public assets. It needs no server, database, or environment variables.

## Deploy to Vercel

From the project folder, authenticate with Vercel and deploy with the CLI:

```bash
pnpm install --frozen-lockfile
pnpm dlx vercel login
pnpm dlx vercel --prod
```

On first deploy, the CLI asks you to choose your Vercel account or team and create/link a project. `vercel.json` already sets the Vite build and output settings. The site can also be imported from a Git provider in the Vercel dashboard; connect the repository and choose the production branch for automatic deployments.

## Run locally

Use Node.js 20+ and pnpm 11.25.0:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Build locally with `pnpm build`.

## Add your portrait

Place your image at `public/portrait.jpg`, then change the default path in `src/components/PortraitFrame.jsx` to `/portrait.jpg`. The frame uses `object-fit: cover`; a vertical photo works best. `public/portrait-placeholder.svg` is a temporary initials graphic, not a generated portrait.

## Update project links

Edit `src/data/projects.js` to update project names, URLs, or categories. The five existing links came from the portfolio owner's supplied list.
