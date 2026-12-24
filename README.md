# Ruj Michael Garcia · Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, and CSS. The homepage features a project carousel, an interactive architecture diagram, and a tech stack. The project archive and detail pages use the same data as the carousel.

## Run locally

Use Node.js 20.9 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to check changes. Use `npm start` after a successful build to preview the production site.

## Find a file

| Location | Contents |
| --- | --- |
| [src/app](src/app) | Routes, root layout, browser icons, and shared styles |
| [src/components](src/components) | Shared navigation, loader, entry animations, icons, and section layout |
| [src/components/home](src/components/home) | Hero, architecture diagram, About, tech stack, and contact controls |
| [src/components/projects](src/components/projects) | Selected projects, carousel controls, archive cards, shared project labels and links |
| [src/data](src/data) | Projects, contact links, and tech stack entries |
| [src/styles](src/styles) | Navigation, hero, homepage sections, projects, and motion styles |
| [public/images](public/images) | Portrait and project screenshots |

The [root layout](src/app/layout.tsx) imports [globals.css](src/app/globals.css) first, then the feature styles. Edit shared colors, type sizes, and spacing in `:root`. Each feature stylesheet includes its responsive rules.

## Update the portfolio

- **Projects** — Edit [projects.ts](src/data/projects.ts). Array order controls the [homepage](src/app/page.tsx) carousel and [archive](src/app/projects/page.tsx). Each unique `id` becomes the URL slug for its [detail page](src/app/projects/%5Bslug%5D/page.tsx). Keep published IDs stable.
- **Screenshots** — Put a 16:9 image in `public/images` and set `image` to its public path, such as `/images/kiri-house.jpg`.
- **Project links** — Use `githubUrl` for public source code or `liveUrl` for a demo. If both are present, the source link takes priority. The `challenges` array supplies the optional Deployment section.
- **Tech stack** — Each entry in [stack.ts](src/data/stack.ts) pairs a symbol ID from [marks.svg](public/marks.svg) with a display name. Icon sources are listed in [marks-license.txt](public/marks-license.txt).
- **Contact** — The sidebar and contact section share [contact.ts](src/data/contact.ts).
- **Branding** — Keep [icon.svg](src/app/icon.svg), [favicon.ico](src/app/favicon.ico), and the inline [BrandMark](src/components/BrandMark.tsx) in sync. The navbar and loading screen share the inline mark.

## Generated files

Next.js writes build output and caches to `.next/`. npm installs dependencies in `node_modules/`. Both directories are ignored by Git. Keep source files and reusable checks outside these directories.
