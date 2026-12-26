# Architecture

One Next.js app on one Cloudflare Worker: a public, bilingual catalog and the owner's admin. What the product does is in the [brief](brief.md); reasons are in [decisions](decisions.md).

## Overview

```
Customer's browser ──> Workers Cache ──(miss)──> Worker (worker.ts -> OpenNext -> Next.js) ──> D1  products, settings, login state
      │                                                      │                             ──> R2  photos
      │                                                      │                             ──> Images  resizes uploads
      ├──> WhatsApp (after the order route's redirect)       └── /admin: the owner
      └──> PostHog (straight from the browser)
```

Next.js 16 (App Router) is bundled for Workers by OpenNext. Pages read D1 when they are requested; nothing is generated at build time. Workers Cache sits in front of the whole Worker, so a cached page never runs it.

There are three environments: production (`9k-store`, from `main`), staging (`9k-store-staging`, from `develop`) and local. Every other branch gets a preview on the staging Worker, with staging's database and photos. See the README's [Deploys](../README.md#deploys).

## Main parts

| Part | What it does | Where it lives |
| --- | --- | --- |
| Worker entry | Wraps OpenNext's worker and marks the catalog and product pages as cacheable | `worker.ts` |
| Router | Sends `/` to the remembered language and other unprefixed paths to Arabic; first check on `/admin` page loads | `src/proxy.ts` |
| Customer pages | Home (hero rail, promotion banner, grid) and product pages; sets `lang` and `dir` on `<html>` | `src/app/(store)/[lang]/` |
| Order route | Checks stock and price again, then redirects to WhatsApp or back to the page with a notice | `src/app/(store)/[lang]/p/[slug]/order/route.ts`, `src/lib/order/` |
| Language switch | Sets the `9k_lang` cookie and redirects back | `src/app/lang/[lang]/route.ts` |
| Admin | Login, product list, product form, settings; its own left-to-right English root layout | `src/app/(admin)/admin/` |
| Catalog | The product and settings schemas, the pure stock and slug rules, and every D1 read and write for them | `src/lib/catalog/` |
| Owner login | Password check, signed session cookie, guess limits, known devices | `src/lib/auth/` |
| Photos | Turns an upload into a master and variants; serves them and rebuilds a missing one | `src/app/(admin)/admin/photos/`, `src/app/photos/[id]/[file]/route.ts`, `src/lib/photos/` |
| Page cache | Decides which responses are shared and purges them after an admin write | `src/lib/cache/` |
| Languages | Locales, message catalog, price and left-to-right formatting | `src/lib/i18n/` |
| Links and previews | The site's origin, canonical, `hreflang` and Open Graph tags | `src/lib/site/` |
| Analytics | Starts PostHog on every page except `/admin`; the `order_tapped` event | `src/instrumentation-client.ts`, `src/lib/analytics/` |
| Database schema | Numbered D1 migrations, applied by hand, and a local seed | `migrations/` |

## How data moves

**A customer orders.**

1. `GET /ar/p/<slug>?color=<key>` is answered by Workers Cache, or rendered by `src/app/(store)/[lang]/p/[slug]/page.tsx` from D1.
2. The customer picks a color and a size in `product-view.tsx`. The order button is a plain link to the `order` route, carrying the color, the size and the price shown.
3. The order route reads the product and settings from D1 again, never from the cache. `decideOrder()` in `src/lib/order/decide.ts` sends the customer back with a notice if the size sold out or the price changed.
4. Otherwise `buildOrderMessage()` in `src/lib/order/message.ts` writes the message, and the route redirects to `https://wa.me/<number>?text=<message>`. Nothing about the order is stored.

**The owner saves a product.**

1. Each photo goes to `POST /admin/photos` first. The Images binding makes a master (long edge at most 2560 px), four WebP widths and one JPEG for link previews, all stored in R2 under `photos/<id>/`.
2. The form calls `saveProduct()` in `src/app/(admin)/admin/products/actions.ts`, which checks the session, validates with `productInputSchema`, and writes one row to D1.
3. `purgeProduct()` in `src/lib/cache/purge.ts` drops that product's cached pages and the catalog, so the next visit is fresh. If a purge fails, cached pages expire after an hour.

**Where data is stored.**

| Store | Holds | Can it be rebuilt? |
| --- | --- | --- |
| D1 `products`, `settings` | The catalog, the WhatsApp number, the greeting lines | No. Must never be lost |
| R2 `photos/<id>/master` | The master copy of each photo | No. Must never be lost |
| R2, the other files under `photos/<id>/` | Resized copies | Yes, from the master on the next request |
| D1 `login_attempts`, `auth_state` | Login limits and the session version | Yes |
| Workers Cache | Rendered pages and photo copies | Yes. Every deploy starts it empty |

A product's sizes, colors, photo references and sold-out pairs are JSON columns on its `products` row, not separate tables.

## Outside services

| Service | Used for | Configured in |
| --- | --- | --- |
| Cloudflare Workers and Workers Cache | Runs the site and caches its pages | `wrangler.jsonc` |
| Cloudflare D1 | Products, settings and login state. Without it only cached pages load | `DB` in `wrangler.jsonc` |
| Cloudflare R2 | Product photos | `PHOTOS` in `wrangler.jsonc` |
| Cloudflare Images | Processing uploads. Without it uploads fail; stored photos still show | `IMAGES` in `wrangler.jsonc` |
| Cloudflare Workers Builds | Every deploy and branch preview | The Cloudflare dashboard |
| GitHub Actions | Lint, typecheck, test and build on pull requests; never deploys | `.github/workflows/ci.yml` |
| WhatsApp (`wa.me` links) | Receiving orders. A plain link: no API and no key | The number in `/admin/settings` |
| PostHog | Page views, errors, session replay, `order_tapped`. Off when not configured | `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`, `NEXT_PUBLIC_POSTHOG_HOST` |
| Google Fonts | IBM Plex Sans Arabic, downloaded at build time only | `src/lib/i18n/font.ts` |

The Worker also needs two secrets, `ADMIN_PASSWORD` and `SESSION_SECRET`. Without them the admin shows "not set up" and the store still works. `PUBLIC_ORIGIN` is set for production only; elsewhere links use the request's own address.
