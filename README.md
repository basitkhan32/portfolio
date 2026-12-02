# Abdul Basit Khan · Portfolio

Portfolio for Abdul Basit Khan, a DevOps and Site Reliability Engineer based in Islamabad, Pakistan. It covers production platform work at X-42, NETS International Communications, and Gubloo Technologies, along with open-source projects, skills, and credentials.

**Live site** [basitkhan32.github.io/portfolio](https://basitkhan32.github.io/portfolio/)

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000/portfolio/](http://localhost:3000/portfolio/). Run `pnpm lint` to check the source and `pnpm build` to generate the static site.

## Project structure

- `src/app/portfolio-data.ts` holds the experience, projects, skills, certifications, and contact links.
- `src/app/page.tsx` renders the portfolio, and `src/app/globals.css` defines its styling.
- `src/app/layout.tsx` defines the page metadata, and `src/layout/` contains the site navigation and footer.

## Deployment

The site uses Next.js with TypeScript and Tailwind CSS. On pushes to `main`, [the GitHub Actions workflow](.github/workflows/deploy.yml) builds the static export into `out/` and deploys it to GitHub Pages under `/portfolio`.
