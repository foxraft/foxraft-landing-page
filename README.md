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
| Solutions (each entry gets its own page) | `src/data/solutions.ts` |
| Products | `src/data/products.ts` |
| Tools | `src/data/tools.ts` |
| Industries | `src/data/industries.ts` |
| Product, Service and Results as a Service | `src/data/delivery.ts` |
| The five steps and the questions | `src/data/process.ts` |
| Everything on the homepage (hero sheets, demo scenarios, before and after examples) | `src/data/landing.ts` |
| "Definition of done" exercise | `src/data/definition.ts` |
| About page exercises | `src/data/about.ts` |
| Name, tagline, address and menu | `src/data/site.ts` |

A new solution appears in the directory, filters, industry pages, tool builder and sitemap by itself. A new product also needs a demo, listed in `src/app/products/page.tsx`.

## Connect the contact form

The form is in preview until it has somewhere to send enquiries, and it tells visitors that nothing was sent. To connect it, set this when building:

```
NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://your-endpoint
```

It sends a JSON `POST` with `name`, `email`, `company`, `industry`, `problem`, `model` and `more`. The checks and the sending code are in `src/lib/enquiry.ts`.

## Design rules

- Colours are set once, at the top of `src/app/globals.css`. White first, fox orange `#f47735` for emphasis.
- Text on orange is always ink. Orange is never used for small text on white, because it's too faint to read.
- The fox head marks a delivered result. Don't use it as decoration.
- Anything made up (prices, figures, case studies) says so next to it.

## Good to know

- `brand/` holds the original logo files. The logo on the page is drawn in `src/components/brand/logo.tsx`.
- `public/*.html` redirect the old site's addresses to the new ones.
- The font, Geist, is in `src/fonts` under the SIL Open Font License.
- The homepage sections are in `src/components/sections/landing`.
