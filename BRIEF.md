# Build brief: recorda.io

This repo is the website for **Recorda**, an iPhone and iPad app by Nutshoo LLC. It replaces the old Wix site at recorda.io and is hosted on **GitHub Pages**. The design was agreed with the founders in a design canvas; this repo starts from an export of that design.

Read this whole file before changing anything. Ask the founder (Chad) before doing anything listed under "Do not".

## What's here

| Path | What it is |
|---|---|
| `index.html` | The agreed landing page, exported from the design canvas. Inline styles throughout. Looks right; needs cleaning up (see tasks). |
| `assets/img/*.webp` | The 8 screenshots used on the page, already web-sized (iPhone 17 Pro Max and iPad Pro 13-inch). |
| `assets/fonts/` | Montserrat Alternates Bold (OFL licence, same file the iOS app ships). |
| `content/privacy.md` | Draft privacy policy text. Becomes the `/privacy/` page. Items in [brackets] await founder decisions: keep them visible, don't invent answers. |
| `content/support.md` | Draft support page text. Becomes the `/support/` page. |
| `docs/brand-palette.md` | The colour palette shared with the iOS app. Use these values; don't add new colours. |

## Decisions already made

- **Static site on GitHub Pages**, plain HTML and CSS, no framework and no build step. `.nojekyll` is present so files are served as-is.
- **Fonts:** Montserrat Alternates Bold for the wordmark and section titles; Figtree (400, 800) for headings and body; Jost (400) for accents.
- **Colours:** from `docs/brand-palette.md`. Header and dark bands are header indigo `#2B2272`; brand indigo `#5B45C8` for buttons and accents; lilac `#C7BDF6` for highlights; page background `#F2F2F7`; ink `#1C1B22`.
- **Logo:** a new logo is still being designed. Launch with the **wordmark only** ("Recorda" in Montserrat Alternates Bold). The small circle-and-arrow icon in the header and footer is a placeholder: remove it.
- **Contact:** email only, `support@nutshoo.com`. No contact form.
- **Analytics:** Cloudflare Web Analytics (no cookies, so no cookie banner). The snippet is already in `index.html`'s `<head>`; put the same snippet in every page.
- **No pricing page** at launch.

## Tasks

1. **Clean up `index.html` without changing how it looks.** Move inline styles into `assets/site.css` using CSS custom properties named after the palette roles. Keep the layout, copy and imagery as they are. Remove leftover canvas markup.
2. **Make it work on phones.** At about 400px wide: the header navigation must fit (wrap or a simple menu button), the hero stacks text above the devices, the device images scale down without cropping, and the How it Works rows stack image pairs under their captions. No horizontal scrolling at any width.
3. **Self-host all fonts.** Add Figtree (400, 800) and Jost (400) as `.woff2` files in `assets/fonts/` (both are OFL; get them from Google Fonts or Fontsource), convert Montserrat Alternates to `.woff2`, use `@font-face` with `font-display: swap`, and **remove the Google Fonts `<link>`**. The privacy policy says the site uses only GitHub and Cloudflare, so the page must not load anything from Google.
4. **App Store badge.** Replace the hand-made "Download on the App Store" button with Apple's official badge artwork (from Apple's marketing resources), linking to https://apps.apple.com/us/app/recorda/id1474748983. Use it in the hero and the footer.
5. **Add `/privacy/` and `/support/` pages** (`privacy/index.html`, `support/index.html`) from the markdown in `content/`, with the same header, footer, fonts and colours as the home page, in a comfortable reading layout. Drop the `<!-- DRAFT -->` comments from the published pages but keep the [bracketed] placeholders visible. Link both pages from the footer.
6. **Links must work under a sub-path.** Until the domain is switched, the site is served at `https://nutshoo.com/recorda-website/`. Use relative links (`privacy/`, `../support/`, `assets/...`) everywhere, not root-relative ones (`/privacy/`), so everything works both there and at `https://recorda.io/` later.
7. **Head tags on every page:** `lang="en"`, viewport, title, description, the analytics snippet, a favicon and an `apple-touch-icon`. Until the new logo exists, make the icon an interim placeholder: a white "R" in Montserrat Alternates Bold on brand indigo, as SVG plus PNGs. Add Open Graph and Twitter card tags with a 1200×630 share image made from the hero.
8. **Copy button** in the Contact section copies `support@nutshoo.com` (a small script is already at the end of `index.html`; keep it working on every browser, with a fallback).
9. **Add `404.html`** in the same style, linking home.
10. **Accessibility basics:** keep the image alt texts, give links and buttons visible focus styles, check colour contrast against the palette, one `h1` per page.
11. **README.md:** short description of the repo, how to preview locally (`python3 -m http.server`), and how publishing works.

When done, open a pull request, list anything you couldn't do, and tell Chad how to turn on Pages: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.

## Do not

- **Do not add a `CNAME` file or set a custom domain yet.** recorda.io still points at Wix. Adding the domain before DNS moves would make the test site redirect to the old site. That happens in the cutover below, when Chad says so.
- Do not add a contact form, cookies, other trackers, or third-party embeds (maps, video players, fonts from CDNs).
- Do not add a pricing page or change the marketing copy beyond what the tasks ask. Flag copy issues in the PR instead.
- Do not touch the `nutshoo/recorda-ios` or `nutshoo/public-policies` repos from this task.

## Later: switching recorda.io to this site (only when Chad says go)

1. In GitHub organization settings, **verify recorda.io** under Pages verified domains (this stops anyone else's repo claiming the domain).
2. At **Hover**, DNS for recorda.io:
   - Replace the Wix records for the bare domain with GitHub Pages' four **A records**: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (optionally the matching AAAA records from GitHub's docs). Check these against GitHub's current documentation before entering them.
   - Set **`www`** as a **CNAME** to `nutshoo.github.io`.
   - **Leave the MX record alone** (it handles recorda.io mail at Hover).
3. Add a `CNAME` file containing `recorda.io`, or set the custom domain in **Settings → Pages**. Wait for the certificate, then tick **Enforce HTTPS**.
4. Check `https://recorda.io`, `https://www.recorda.io` (must redirect to recorda.io; the App Store's Marketing URL uses www), `/privacy/` and `/support/`.
5. Cancel the Wix plan before its 11 Dec renewal.

## Links that must keep working

- App Store **Marketing URL**: `https://www.recorda.io` (served by this site after the switch).
- App Store **Support URL**: `https://nutshoo.com` (the `nutshoo.github.io` repo, not this one).
- App Store **Privacy Policy URL**: the `privacy.md` file in `nutshoo/public-policies` on GitHub (not this one). These two move to `recorda.io/support/` and `recorda.io/privacy/` in a later app release.
