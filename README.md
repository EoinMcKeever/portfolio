# EMK Portfolio

A Next.js portfolio for Eoin Mc Keever. The first build includes the homepage, About, Experience, Projects, the Automated CI/CD Pipeline case study, Contact, Privacy and recovery pages. The content pages render at build time. The only application endpoint is `POST /api/contact`.

## Run locally

Use Node.js 24 and npm. Open the extracted folder containing `package.json` in VS Code. In its terminal, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Save an edit in `src/components/hero.tsx` to see it in the browser. Stop the server with Ctrl+C.

No account, domain, home server or environment file is needed for local review. The default theme follows the device. Choose light, dark or system in the header.

## Edit content

| Change | File |
| --- | --- |
| Introduction | `src/components/hero.tsx` |
| Professional links, capabilities and qualifications | `src/data/profile.ts` |
| Dated roles | `src/data/experience.ts` |
| Additional role with dates pending review | `src/app/experience/page.tsx` |
| Project metadata and technology names | `src/data/projects.ts` |
| Case study narrative and evidence | `src/content/projects/git-push-cd-pipeline.mdx` and `src/components/study.tsx` |
| Design tokens, navigation and shared styling | `src/app/globals.css` |
| Page layouts | `src/styles/home.css` and `src/styles/pages.css` |
| Downloadable CV | `public/documents/eoin-mc-keever-cv.pdf` |

The dashboard illustration summarises a documented Ubuntu lab run. The case study explains which parts used substitutes. The repository link goes to the separate [pipeline project](https://github.com/EoinMcKeever/git-push-cd-pipeline).

To add another case study, create a trusted local MDX body in `src/content/projects`, register its component, section anchors and evidence link in `src/app/projects/[slug]/page.tsx`, then add a unique record in `src/data/projects.ts`. Set `published` to true only after checking the facts. The gallery filters appear automatically when two projects are published. Keep confidential work outside a public repository, including unpublished drafts.

## Check changes

```sh
npm run check
```

This checks formatting, lint, strict TypeScript, content, form behaviour, mocked API integrations, coverage and the production build. To run the production server after the check, use `npm start`.

The Playwright suite uses a separate production server on port 3100. To run it after building, use the following commands.

```sh
npx playwright install chromium firefox webkit
npm run test:e2e
```

GitHub Actions is configured to run the checks on pull requests into main and pushes to main. The source archive includes the workflow and pull request template. Repository protection, preview deployments and hosting need to be configured separately.

## Contact behaviour

Local and preview builds have a private draft box and direct LinkedIn and GitHub links. Copying a draft only writes to the clipboard. The disabled API returns 503. Automated tests mock both providers.

For a Vercel production deployment, set `SITE_ORIGIN` to the final root HTTPS origin without a trailing slash. This enables the sitemap and indexing in production. Review the real domain first. Other builds request no indexing.

Email delivery requires the production environment and every contact setting in `.env.example` at build time and runtime. Use a verified sending address, a fixed recipient, a random secret of at least 32 characters for short-lived rate-limit keys, and server-only Resend and Upstash credentials. Set `CONTACT_ENABLED=true` only after configuration review. Rebuild when changing form availability. Never commit credentials.

The handler validates origin, JSON size, the honeypot and all fields. It expects Vercel’s trusted client IP header. Provisional limits are 16 KiB per body, five attempts per client in 15 minutes, ten delivery attempts per client in 24 hours and fifty total in 24 hours. An unavailable quota service prevents delivery. Verify provider plans, the header, concurrent limits, controlled delivery and privacy wording before activation.

## Before publishing

Review the draft CV, factual copy, professional links. The public CV omits private contact information. Add a portrait and credential links only when verified. The blog, live GitHub statistics and demos belong to the later release.

Review the remaining security headers and deployment settings, complete browser and device testing, measure Lighthouse performance and confirm privacy and monitoring arrangements. Analytics, Turnstile, live email, external monitoring and DNS are unconfigured. No merge or deployment is required to review this build.

The [requirements](docs/requirements.md), [design](docs/design-system.md), [architecture](docs/architecture.md), [testing strategy](docs/testing-strategy.md) and [deployment notes](docs/deployment.md) describe the target release. The original concept boards stay in the private design package. The app uses locally optimised artwork and the fonts and icons listed in `THIRD_PARTY_NOTICES.txt`.
