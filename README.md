# foxraft.com

The Foxraft website. Next.js (App Router), TypeScript, Tailwind CSS and Motion, exported to plain files.

## Run it

```bash
npm install
npm run dev       # work on it, with live reload, at localhost:3000
npm run build     # make the finished site in dist/
npm run preview   # see dist/ the way a static host serves it, at localhost:4320
npm run check     # type-check and lint
```

Needs Node 20.19 or newer. A push to `main` puts the site live.

## Change the content

All content lives in `src/data`, away from the components. The types in `src/types` tell you what each entry needs.

| To change | Edit |
|---|---|
| Products and their use cases | `src/data/products.ts` |
| Industries | `src/data/industries.ts` |
| The three labels: Available today, Built per engagement, Platform direction | `src/data/status.ts` |
| The six organizational problems on Products | `src/data/problems.ts` |
| The five phases, the plan and the questions on How we work | `src/data/engagement.ts` |
| The platform's six layers and the deployment options on the homepage | `src/data/platform.ts` |
| "Definition of done" exercise on How we work | `src/data/definition.ts` |
| About page | `src/data/about.ts` |
| Name, tagline and address | `src/data/site.ts` |
| Main menu | `src/data/menu.ts` |

Each product has its own page. Each industry has one worked example on one product, in `src/data/industries.ts`. A new product needs a mark in `src/components/brand/product-mark.tsx`, a screen listed in `src/app/products/[id]/page.tsx`, a line in each industry’s `others` and an address in `src/data/site.ts`. The records inside the screens are invented and live in the screen files in `src/components/sections/products`.

## Connect the contact form

Set at least one of these when building. In Amplify they go under Environment variables, and a redeploy picks them up.

```
NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://your-endpoint
NEXT_PUBLIC_CONTACT_EMAIL=hello@example.com
```

- **Endpoint:** the form sends a JSON `POST` with `name`, `email`, `company`, `industry`, `problem`, `stage` and `more`. If it fails, visitors keep their answers and can use the email address, if there is one.
- **Email only:** the form opens the visitor's own mail app with their answers filled in. The address also appears on the page.
- **Neither:** the page says enquiries aren't open yet, before anyone starts typing.

Both values end up in the page, so don't put anything secret in them. The checks and the sending code are in `src/lib/enquiry.ts`.

## Design rules

- Colours are set once, at the top of `src/app/globals.css`. Fox orange `#f47735` is for emphasis.
- There are two grounds. Every page is dark except the 404 page, and `Closing` is the one light area on each.
- To make a page dark, wrap it in `NightPage` and export `nightViewport`. `night` redefines the shared colours (`ink`, `soft`, `line`, `paper`, `white`), so shared components need no changes. `day` switches a light area back.
- Text on orange is always ink. Orange is never used for small text on white, because it's too faint to read. On the dark ground it's fine.
- The fox head marks a delivered result. Don't use it as decoration.
- Anything made up says so next to it. Don't publish prices.
- Anything inside a drawing that can be selected uses the `chip` class and has a `Hint` above it. The verb is always "Select". Give each drawing one `nudge`, and never make something work by hover alone.
- Anything on offer carries a status: `<Status id="engagement" />`, or `<Note status="direction">` with a line of text. List something under Available today only if Foxraft can deliver it now.
- Hosting, model ownership, data separation and security are set in each agreement. Describe them as design aims, not promises.

## Good to know

- `brand/` holds the original logo files. The logo on the page is drawn in `src/components/brand/logo.tsx`.
- `public/*.html`, `public/solutions` and `public/tools` redirect old addresses to the new ones.
- The font, Geist, is in `src/fonts` under the SIL Open Font License.
- `src/components/ui` has the page building blocks (`Intro`, `Section`, `SectionHead`, `Choices`, `Button`), and `src/components/sections/closing.tsx` ends every dark page.
- `src/components/drawing` has the technical drawings. `iso.tsx` is the isometric kit, `raft.tsx` and `stack.tsx` are built from it, and `Live` runs loops only while they're on screen. `execution-map.tsx` is kept for future platform pages and isn't used yet.
- `src/components/layout/loader.tsx` is the fox loader. It plays on a full load and between pages. Its timings are at the top of that file, and its motion is under "The loader" in `globals.css`.
- The hero film is in `public/hero`: a wide cut, a square one for phones, each in AV1 with H.264 as a fallback, and its first and last frames. The grade is part of these files, set per scene, and on wide screens the last scene is moved right to leave calm water behind the headline. The scene captions and their timings are in `hero-film.tsx`. The original is `brand/foxraft-film-20s.mp4`, outside `public` so it isn't deployed.
- The homepage stays short: hero, platform, products, deployment, industries, closing. Detail belongs on the other pages. Its earlier sections (capability demos, architecture diagram, delivery, problem) are in git, at commit `9b5a9f9`.
- The rest of `src/components/sections` is one folder per page.
