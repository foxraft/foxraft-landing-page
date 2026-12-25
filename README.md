# foxraft-landing-page

The website for [foxraft.com](https://foxraft.com): AI that takes on whole jobs, priced per result.

Plain HTML, CSS and JavaScript. No framework and no dependencies.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: river scene, how it works, example jobs, FAQ, contact form |
| `services.html` | Results, outcomes and custom builds, and the jobs we take on |
| `products.html` | Products in planning, with early-access links |
| `tools.html` | Free tools: fit check, cost per result, brief builder |
| `404.html` | Page not found (uses root-relative paths, so it works at any address) |

## Code

| File | What it does |
|---|---|
| `css/site.css` | All styles, day and night themes |
| `js/theme.js` | Picks day or night before the page draws (saved choice, else local time) |
| `js/config.js` | **Site settings** and the example jobs shared by the home page and the brief builder |
| `js/site.js` | Theme toggle, example picker, scrolling raft, contact form |
| `js/scene.js` | The animated river scene in the home page hero (home page only) |
| `js/tools.js` | The three free tools (tools page only) |

The header and footer are repeated in every page, so change all five when the navigation changes.

## Before launch: connect the contact form

Set **one** of these in `js/config.js`:

- `formEndpoint`: the URL from a form service such as Formspree. Messages are posted to it as JSON.
- `email`: a public address. The form then opens the visitor's mail app with the message filled in.

With both empty, the form tells visitors nothing was sent.

## Run locally

Open `index.html` in a browser, or serve the folder so root-relative paths (used by `404.html`) work:

```bash
python3 -m http.server 8000
```

## Build

```bash
npm run build
```

Copies the site into `dist/`, which is what gets deployed.

## Hosting notes

The site is served by Amazon CloudFront. For `404.html` to be shown for missing addresses, the host must be told to use it (for example a CloudFront custom error response for 404 → `/404.html`, or an Amplify rewrite rule). Until then visitors see a plain "Not Found".
