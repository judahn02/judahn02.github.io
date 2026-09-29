# TODO

## Contact and links
- [ ] Add LinkedIn URL to `linkedin` in `src/data/profile.ts` (buttons appear automatically once set)
- [ ] Get a proper Tufts CS email and update `email` (user and domain) in `src/data/profile.ts`

## Content
- [ ] Write the About me text (`about` in `src/data/profile.ts`, currently "Coming soon.")
- [ ] Add a photo to replace the "JN" placeholder (`public/brand-mark.svg`, `public/favicon.svg`, About page art)
- [ ] Add a public CV PDF at `public/cv.pdf`, **without home address or phone number**; the CV page turns on the download and preview automatically
- [ ] Add projects to `src/data/projects.ts`, then rename `src/pages/_projects.astro` to `projects.astro` and drop `hidden: true` in `src/components/AppShell.astro`
- [ ] Update the research summary in `src/data/research.ts` once PhD research is underway
- [ ] Optional: social share image (`og:image` was removed from `src/layouts/BaseLayout.astro`)

## Deploy
- [x] GitHub repo Settings → Pages → Source: **GitHub Actions**
- [x] Delete the old `docs/` folder once the new site is live
