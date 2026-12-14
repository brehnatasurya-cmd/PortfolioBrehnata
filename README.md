# Brehnata.dev portfolio

Portfolio website built with Next.js App Router, TypeScript, Tailwind CSS, and Lucide icons. Project content lives in `src/data/projects.ts`.

## Run locally

```bash
npm install
npm run dev
```

To make the contact form open a prepared email, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONTACT_EMAIL` to the portfolio owner's address. Without it, the form shows a configuration message after validating its fields.

Project screenshots, live demo URLs, repository URLs, CV, social profiles, and personal experience are marked as placeholders until the owner supplies the real information. Update the matching fields in `src/data/projects.ts` and the labeled areas in `src/app/page.tsx`.

## Project links and previews

Each project has a `demoUrl` for its live preview and external link. The demo is embedded in project cards and detail pages; the demo link remains available if the deployed site blocks embedding. Set `repositoryUrl` to show a source link when available. A local screenshot can replace the live embed: put it in `public/images/projects/` and set `previewImage` to a path such as `/images/projects/osis-election.webp`. WebP or JPG is recommended.
