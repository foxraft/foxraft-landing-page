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
| Main menu, footer and sitemap | `src/data/menu.ts` |
| Name, tagline and address | `src/data/site.ts` |
| Blog posts | `src/data/posts.ts` |
| The five phases and the questions, in the documentation | `src/data/engagement.ts` |
| The labels: Available today, Built per engagement, Platform direction | `src/data/status.ts` |
| Any other page | the page in `src/app`, and its folder in `src/components/sections` |

The menu has five groups: Frontier Data (`/data`), Solutions, Test & Evals (`/evaluation`), Research and Company. A page added to `menu.ts` shows up in the menu, the footer and the sitemap.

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
- Pages are white with grey panels (`bg-paper`). Graphite (`night`) and warm white (`day`) are grounds that redefine the shared colours (`ink`, `soft`, `line`, `paper`, `white`), so components work on any of them. The header is always white, and hides while you scroll down.
- Wrap an inner page in `Page`, open it with `Hero` or `PlainHero`, build it from `src/components/kit`, and close it with `Band`.
- Text on orange is always ink. Orange is never used for small text on a light ground, because it's too faint to read. On the dark ground it's fine.
- The fox head marks a delivered result. Don't use it as decoration.
- Anything made up says so next to it, with `Sim` or `Note`. Don't publish prices for Foxraft's work.
- The one call to action is "Get started", and it goes to `/contact`. Add `?about=/data/experts`, `?industry=` or `?problem=` to fill in part of the form.
- Say "payments are tied to agreed milestones", never "pay when it's finished".
- Anything inside a drawing that can be selected uses the `chip` class and has a `Hint` above it. The verb is always "Select". Give each drawing one `nudge`, and never make something work by hover alone.
- Anything on offer carries a status: `<Status id="engagement" />`, or `<Note status="direction">` with a line of text. List something under Available today only if Foxraft can deliver it now.
- Hosting, model ownership, data separation and security are set in each agreement. Describe them as design aims, not promises.

## Good to know

- `brand/` holds the original logo files. The logo on the page is drawn in `src/components/brand/logo.tsx`.
- The `.html` files in `public` redirect old addresses to the new ones.
- The font, Geist, is in `src/fonts` under the SIL Open Font License.
- `src/components/kit` has the sections pages are made of, and `src/components/ui` the small parts. `Live`, in `src/components/drawing`, runs the loops in a drawing only while it's on screen.
- `src/components/layout/loader.tsx` is the fox loader. It plays on a full load and between pages. Its timings are at the top of that file, and its motion is under "The loader" in `globals.css`.
- The homepage film is `public/hero/stage*`: a wide cut and a square one for phones, each in AV1 with H.264 as a fallback. It and the six square pictures of the homepage ring (port, surgery, factory, rail, city and wind) are cut from clips made with AI. Every other picture in `public/scenes` is free stock, listed in `brand/PICTURES.md`. The clips are in `brand/clips` on the owner's computer, and aren't in the repository because of their size. Keep the "made with AI" labels next to them.
- The homepage is in `src/components/sections/landing`, in this order: stage (the film, then applications, data and evaluation), statement, ring, uses, bar, latest, invite.
- The rest of `src/components/sections` is one folder per group of pages.
