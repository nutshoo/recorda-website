# recorda-website

The website for [Recorda](https://apps.apple.com/us/app/recorda/id1474748983), an iPhone and iPad app by Nutshoo LLC. It is plain HTML and CSS with no framework and no build step, hosted on GitHub Pages.

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `privacy/index.html`, `support/index.html` | Privacy policy and support pages (source text in `content/`) |
| `404.html` | Page GitHub Pages shows for any missing URL |
| `assets/site.css` | All styles. Colours are custom properties named after the roles in `docs/brand-palette.md` |
| `assets/site.js` | The Copy button in the Contact section |
| `assets/fonts/` | Self-hosted Montserrat Alternates, Figtree and Jost (`.woff2`, OFL licences alongside) |
| `assets/img/` | Screenshots, the App Store badge and the share image (`og-image.png`) |
| `assets/icons/` | Interim favicon and Apple touch icon (white "R" on brand indigo) until the new logo is ready |

## Preview locally

From the repo root:

```bash
python3 -m http.server
```

Then open http://localhost:8000. All links are relative, so the site works at the domain root and under a sub-path. The 404 page only appears on GitHub Pages, but you can open `404.html` directly to check how it looks.

## Publishing

GitHub Pages serves the `main` branch from the repo root (Settings → Pages → Build and deployment → Deploy from a branch → `main` / root). Every push to `main` is live within a minute or two. `.nojekyll` makes Pages serve the files as they are.

The site is at https://recorda.io. The `CNAME` file holds the custom domain; GitHub manages it from Settings → Pages, so don't edit or delete it. DNS is at Hover (nameservers `ns1.hover.com` / `ns2.hover.com`), with the records listed in [issue #2](https://github.com/nutshoo/recorda-website/issues/2). The old address, nutshoo.com/recorda-website/, redirects here.

The `og:url`, `og:image` and `twitter:image` tags in each page's `<head>` use absolute `https://recorda.io/` URLs, because share previews need them. Update them if the domain ever changes.

## Rules

- No third-party requests other than Cloudflare Web Analytics. The privacy policy names only GitHub and Cloudflare, so don't add fonts, embeds or scripts from other hosts.
- Use relative links (`privacy/`, `../assets/...`), never root-relative (`/privacy/`).
- Colours come from `docs/brand-palette.md` only.
