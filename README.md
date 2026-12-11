# streetsfinechicken-web

The new website for Street's Fine Chicken (streetsfinechicken.com), replacing Popmenu. Built the same way as the Liberty Burger site.

Plan: [Streets Fine Chicken website rebuild plan](https://claude.ai/artifact/WhfJtZtRcMsL5J3hTSCzML) (pages, brand colors, redirect map, open questions).

## Run it

Needs Node 22+.

```sh
npm install
npm run dev     # http://localhost:3000
npm test        # redirect map and Toast menu tests
npm run build   # production build
```

## How it's put together

- **Next.js (App Router, TypeScript)**, deployed on Vercel. Pages are pre-built; the menu pages and catering re-read Toast every 15 minutes.
- **Restaurant details** (address, phone, hours, brunch and happy hour, order, delivery and gift card links) are in `src/data/site.ts`. Change them there and every page follows.
- **Menu:** `src/lib/toast.ts` reads the menu from Toast (Standard API access, read-only) when the `TOAST_*` variables are set in Vercel. The Toast menu named like "Food" feeds `/menu`, "Brunch" feeds `/menu/brunch`, "Bar" feeds `/menu/bar`, "Catering" feeds `/catering` (patterns in `src/data/menu.ts`). Until Toast is connected, or if it can't be reached, the pages show the built-in menu typed from the Dec 2026 printed menu (`src/data/menu.ts`, `src/data/catering.ts`). On a preview deployment, `/api/toast-menu` shows which Toast menus were found and which page each one feeds.
- **Ordering:** every Order button goes to Toast online ordering at order.streetsfinechicken.com, with UTM tags so Toast reports show website orders.
- **Redirects:** `next.config.ts` serves every `301` row of `docs/redirect-map.csv` as a permanent redirect. The map covers all 373 URLs in the old Popmenu sitemap (`docs/popmenu-sitemap-urls.txt`) plus 3 pages it left out. Regenerate it with `python3 scripts/redirects.py docs/popmenu-sitemap-urls.txt docs/redirect-map.csv`. Tests check that every old URL is covered, every target is a real page and nothing chains.
- **Forms** (contact, catering request, job application with resume) post to `app/api/form/route.ts`, which emails them through Resend. Set `RESEND_API_KEY`, `FORMS_EMAIL_FROM` and `FORMS_EMAIL_TO` in Vercel; until then the forms ask guests to call.
- **Google:** restaurant details (address, hours, menu, order link) and the menus are in the page as structured data. Only the production site can be indexed; Vercel previews are `noindex`.
- **SEO:** the fixes from Owner.com's SEO report (Dec 11, 2026, `docs/seo/`) are built in: home headline and page titles name Oak Lawn, Dallas and the searches people make; every page has its own description, Open Graph and Twitter card (`src/lib/seo.ts`, sharing image `public/og.png`); every image has alt text; Featured dishes, Our Story, guest reviews and an FAQ (with FAQPage data) on the home page; AI crawlers are allowed and `/llms.txt` summarizes the restaurant.
- **Brand:** the logo is the red rooster and blue wordmark from the Dec 2026 printed menu (Marco's choice), cut from the menu PDF into `public/brand/logo.png`, with the rooster alone as `public/brand/icon.png` and the favicon, illustrations cut from `Illustrations.ai` in `public/illustrations/`. Colors are only the ones from the current site and logo files, listed at the top of `app/globals.css`. Fonts: Baskervville (headings) and Inter (text), as on the current site.

## Before launch

- [ ] Toast API credentials and restaurant GUID added in Vercel; check `/api/toast-menu` on a preview
- [ ] Resend set up and the three `FORMS_*` variables added; send a test from each form
- [ ] Cedar Springs Toast gift card link (the current one is the Forest Lane store's) in `src/data/site.ts`
- [ ] Copy the 10 home page photos from Popmenu into `public/photos` (they are still loaded from Popmenu's image host, `src/data/photos.ts`)
- [ ] Point streetsfinechicken.com and www at Vercel in GoDaddy DNS (leave `order.` pointing at Toast)
- [ ] In Google Business Profile, add service options and the Instagram and Facebook links (the two items Owner's report marks missing there)
- [ ] Submit the new sitemap in Google Search Console, then cancel Popmenu
