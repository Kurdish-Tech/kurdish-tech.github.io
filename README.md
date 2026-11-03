# kurdishtech.org

The official Kurdish Tech website, in three languages: Kurdî at `/`, العربية at `/ar/`, English at `/en/`.

No framework and no dependencies, just Node 20+. One template (`src/page.mjs`) renders every language from its content file.

## Work on it

```console
npm run dev      # http://localhost:4321, rebuilds and reloads on every save
npm run build    # writes the finished site to dist/
```

| To change | Edit |
|---|---|
| Any text | `src/content/ku.mjs`, `ar.mjs`, `en.mjs` (same keys in each) |
| Links, numbers, email | `src/site.mjs` |
| Layout and sections | `src/page.mjs` |
| Look | `src/styles.css` (colours are the variables at the top) |
| Interactions | `src/main.js` |

When a project moves to its own subdomain (for example `ferheng.kurdishtech.org`), change its link in `src/site.mjs`. Every page picks it up.

## Brand

`python scripts/make-logo.py` regenerates the logo files in `public/brand/` and `public/favicon.svg`: a 21-ray sun held by two red arcs. Colours: ink `#14171F`, gold `#F2B33D`, red `#D7372F`.

`public/brand/kurdish-tech-instagram-1080.png` is the profile picture for social accounts.

`npm run og` redraws the link-preview images in `public/og/` after a headline changes. It needs a local Chrome.

## Publish (Cloudflare Pages)

1. Push this folder to a GitHub repository.
2. In Cloudflare, go to Workers & Pages, create a Pages project, and connect the repository.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Under the project's Custom domains, add `kurdishtech.org` and `www.kurdishtech.org`.
4. Turn on Email Routing for the domain, then forward `hello@kurdishtech.org` to your inbox. Until you do, the email link on the site does not work.

`public/_headers` sets the caching and security headers. `dist/sitemap.xml` and `robots.txt` are generated for search engines.
