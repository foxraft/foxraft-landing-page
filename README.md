# foxraft.com

The foxraft website: React, TypeScript, Tailwind CSS, Radix and Motion, built with Vite into plain files.

## Run it

```bash
npm install
npm run dev       # work on it, with live reload
npm run build     # make the finished site in dist/
npm run preview   # see dist/ the way the live host serves it
npm run check     # type-check
```

Needs Node 20.19 or newer. A push to `main` puts the site live.

## Connect the contact form

Open `src/lib/settings.ts` and fill in one of these:

- `formEndpoint`: the address a form service such as Formspree gives you. Briefs arrive in your inbox.
- `email`: your address. The visitor's own email app opens with the brief written.

While both are empty, the contact page tells visitors that nothing was sent.

## Where things are

| What | Where |
|---|---|
| Example jobs | `src/content/jobs.ts` |
| Questions and answers | `src/content/questions.ts` |
| Ways to buy, and the "Would we take it?" cards | `src/content/ways.ts` |
| Product demos' data | `src/content/products.ts` |
| Fit check questions and scoring | `src/content/fit.ts` |
| Page titles, descriptions and addresses | `src/lib/pages.ts` |
| Colours, type sizes and the x-to-fox mark | `src/styles/index.css` |
| Logo and profile pictures | `brand/` |
| The logo drawn on the page | `src/components/mark.tsx` |

## Rules of the design

- Three colours: black, white and fox orange `#ff6a2b`. Nothing else, apart from black or white at part strength.
- Orange is a fill with black on it, or text on black. It's never text on white, where it's too faint to read.
- A plain **x** is work to do. The **fox** is work that's done. Use them for that and nothing else.
- Made-up data is labelled as made up.

## Good to know

- The logo is a redraw of the designer's direction C. When their final file arrives, replace the files in `brand/` and `public/`, and the shapes in `src/components/mark.tsx`.
- Pages end in `.html` because the host serves exact file names only. `/services` would be "Not Found".
- Every build gives scripts and styles new names, so visitors never get an old version from their browser.
