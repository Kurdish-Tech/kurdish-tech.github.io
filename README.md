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

When a project moves to its own subdomain (for example `ferheng.kurdishtech.org`), change its link in `src/site.mjs`. Every page picks it up.

## Look

One idea carries the site: the logo's sun. It says real Kurdish words, and as you scroll it rises until night becomes day while its 21 rays come down and turn into the tokens-per-word chart (rounded up, the six bars need exactly 21 pieces). It sets again behind the footer.

- Colours: ink `#14171F`, gold `#F2B33D`, red `#D7372F`, day `#FBFBFC`.
- Type: Beiruti for headings and Kurdish words, Vazirmatn for text. Both cover every Kurmancî and Soranî letter.
- Movement belongs to the sun. The dictionary and everything below it stay still until someone touches them, and `prefers-reduced-motion` stops all of it.
- Phones come first: the sun takes the room the text leaves, measured on the visible screen with the address bar showing.
- Product pictures in `public/img/` are real captures, cropped and nothing else.

`src/main.js` draws the sun on a canvas and runs the search and the project list. Without scripts the page still reads in full.

`npm run words -- <Ferheng public/data>` rebuilds `public/assets/words.json`, the list behind the home page search: Kurmancî entries with an Arabic meaning, and Soranî and Zazakî entries with a short equivalent. It is an extract of Ferheng, whose entries come from the Kurdish and Zazakî Wiktionaries (CC BY-SA 4.0). Run it after the dictionary changes.

The seven recordings in `public/audio/` are Ferheng's own (synthetic voice, atenax/kurmanci-tts-piper, MIT), each checked by ear.

`python scripts/make-logo.py` regenerates the logo files in `public/brand/` and `public/favicon.svg`: a 21-ray sun held by two red arcs. `public/brand/kurdish-tech-instagram-1080.png` is the profile picture for social accounts.

`npm run og` redraws the link-preview images in `public/og/` after a headline changes. It needs a local Chrome.

## Publish (Cloudflare Pages)

1. Push this folder to a GitHub repository.
2. In Cloudflare, go to Workers & Pages, create a Pages project, and connect the repository.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Under the project's Custom domains, add `kurdishtech.org` and `www.kurdishtech.org`.
4. Turn on Email Routing for the domain, then forward `hello@kurdishtech.org` to your inbox. Until you do, the email link on the site does not work.

`public/_headers` sets the caching and security headers. `dist/sitemap.xml` and `robots.txt` are generated for search engines.
