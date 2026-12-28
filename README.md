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
| Northstar Industries, the invented pump maker on the Platform and product pages | `src/data/northstar.ts` |
| The invented hospital in the healthcare examples | `src/data/hospital.ts` |
| Industries | `src/data/industries.ts` |
| The three longer stories on Industries, and their short overview on the homepage | `src/data/stories.ts` |
| What you receive, on the homepage | `src/data/deliverables.ts` |
| The three labels: Available today, Built per engagement, Platform direction | `src/data/status.ts` |
| The five phases, the plan and the questions, on the homepage and on Approach | `src/data/engagement.ts` |
| The platform's six layers and the deployment options on the homepage | `src/data/platform.ts` |
| "Definition of done" exercise on Approach | `src/data/definition.ts` |
| About page | `src/data/about.ts` |
| Name, tagline and address | `src/data/site.ts` |
| Main menu | `src/data/menu.ts` |

The menu calls `/products` "Platform" and `/how-we-work` "Approach". The addresses stay as they are, because the old redirects and any existing links point to them.

### The three products

| Product | Its job | Built on these layers |
|---|---|---|
| Span | Connect: join the systems, find what depends on what | Data, Knowledge |
| Bearing | Decide: set out the options and recommend one, then wait for a person | Models, Knowledge |
| Den | Execute: carry out the approved plan, within permissions, on the record | Agents, Execution, Governance |

Keep to these roles in every example. Running models privately, and who may use which data, belong to the platform's layers and the deployment choice, not to one product. Each product can be a starting point, and together they carry one problem from the first warning to the finished work.

### Facts that several pages share

Every number about the pump lives in `northstar.ts`, and every number about the hospital in `hospital.ts`. The product pages, the Platform page and the manufacturing and healthcare examples read them from there. Sentences in `stories.ts` and `platform.ts` repeat a few of them, so search for the old value when you change a fact. Then check that the sums still work out: 14 patients, 9 free beds and 5 cleared to leave, for example, or 9 days from 9 March to 18 March.

The product screens are in `src/components/sections/northstar`: a stage for each product, the event feed, and the state that carries a choice from one product to the next. Each product page shows its own. The homepage has no example, only an overview: `src/components/sections/home/products.tsx`.

Each product has its own page. Each industry has one worked example on one product, in `src/data/industries.ts`, and a line about the same case for each of the other two. A new product needs a mark in `src/components/brand/product-mark.tsx`, a stage listed in `src/app/products/[id]/page.tsx` and `src/components/sections/northstar/journey.tsx`, an entry in `northstar.ts`, a line in each industry’s `others` and an address in `src/data/site.ts`.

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

- Colours are set once, at the top of `src/app/globals.css`. Fox orange `#f47735` is for primary buttons, selected states, important events and key figures.
- There are two grounds: graphite `#17191b` (`night`) and warm white `#f2f0eb` (`day`). Every page is dark except the 404 page. On the homepage, your control, how it runs, what you receive and industries are light. On the other pages `Closing` is the light area.
- To make a page dark, wrap it in `NightPage` and export `nightViewport`. For a light section, give `Section` the `day` prop. Both grounds redefine the shared colours (`ink`, `soft`, `line`, `edge`, `paper`, `white`, `ground`), so a component written with those names works on either.
- Text on orange is always ink. Orange is never used for small text on a light ground, because it's too faint to read. On the dark ground it's fine.
- The fox head marks a delivered result. Don't use it as decoration.
- Anything made up says so next to it, with `Sim` or `Note`. Don't publish prices for Foxraft's work.
- The one call to action is "Start a conversation", and it goes to `/contact`. Add `?product=`, `?industry=` or `?problem=` to fill in part of the form.
- Say "payments are tied to agreed milestones", never "pay when it's finished".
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
- The hero film is in `public/hero`: a wide cut, a square one for phones, each in AV1 with H.264 as a fallback, and its first and last frames. The grade is part of these files, set per scene, and on wide screens the last scene is moved right to leave calm water behind the headline. The player is `hero-film.tsx`, and its opening comment lists the scenes. The original is `brand/foxraft-film-20s.mp4`, outside `public` so it isn't deployed.
- The homepage runs in this order: hero, problem, products, platform, your control, how it runs, what you receive, industries, questions and contact. Each section has one headline, one picture and one thing to do. Worked examples and detail belong on the other pages. Earlier versions are in git: the shorter homepage at `99b36c3`, and the capability demos, architecture diagram and delivery section at `9b5a9f9`.
- The rest of `src/components/sections` is one folder per page.
