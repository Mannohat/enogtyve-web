# enogtyve.org

Source code for [enogtyve.org](https://enogtyve.org) — Danmarks Bitcoin-fællesskab. Built with [Astro 5](https://astro.build) and deployed on Netlify.

## Tech stack

- **Astro 5** — static site generator
- **Netlify** — hosting, edge redirects, serverless functions
- **Pagefind** — client-side search
- **Netlify Functions** — server-side proxies for Stacker News (GraphQL) and BTC price (CoinGecko)

## Project structure

```
src/
  components/       Reusable Astro components (Header, Footer, home sections)
  content/          Markdown content collections (blog, podcasts)
  data/             Shared typed data (events.ts — conferences and meetup)
  layouts/          Page layouts (BaseLayout, ArticleLayout, ResourcePageLayout)
  pages/
    da/             Danish pages (primary language)
    en/             English pages (index + privacy policy)
    404.astro       Bilingual 404 page
  styles/           Global CSS
netlify/
  functions/        Serverless functions (stacker-news.js, btc-price.js)
public/
  images/           Logos, icons, content images
```

## Local development

Requires [Node.js](https://nodejs.org) and the [Netlify CLI](https://docs.netlify.com/cli/get-started/).

```sh
npm install
npm run netlify     # starts Astro dev server + Netlify functions locally
```

The `netlify` script runs `netlify dev`, which wires up the serverless functions at `/.netlify/functions/*` alongside the Astro dev server. Using plain `npm run dev` skips the functions, so the Stacker News feed and BTC price stat will not load.

## Build

```sh
npm run build       # outputs to dist/
```

## Adding a 3D print

Every file in `src/content/prints/da/` becomes a card on `/da/idevaerksted/3d-print/` and a page of its own. The English twins are in `src/content/prints/en/` and `/en/buidl/3d-prints/`.

1. Put the print files in `public/downloads/<name>/` (plain 3MF files without printer settings, so they work with any brand of printer) and a 4:3 picture in `public/images/buidl/`.
2. Copy `src/content/prints/da/goldfish-kabinet.md` to `<name>.md`, and change the fields at the top and the text below them. `models` (a `.glb` and a picture for each version, for the 3D view; with several versions, the page starts with `image`, so let it show them all), `views` (buttons that show the model from a fixed side) and `specs` can be left out. `order` sets the place in the list; without it, the design comes after those that have one.
3. Write the English version in `src/content/prints/en/<english-name>.md`, with the same files, and add the pair to `daToEn` and `EN_LIVE` in `src/i18n/routes.ts`.
4. Run `npm run build`. It stops if a file is missing.

## Contributing

Suggestions for new bookmarks, resources, or events can be submitted via the "Foreslå ressource" form on the [Bogmærker](https://enogtyve.org/da/faellesskab/bookmarks) page, or by opening an issue on GitHub.

Pull requests are welcome. Please run `npm run build` and confirm it completes without errors before opening a PR.
