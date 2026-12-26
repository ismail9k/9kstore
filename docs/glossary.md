# Glossary

What each word means in this project. An entry defines a word; rules and limits live in the code or the docs it points to.

## Catalog
| Term | Meaning here | Where it lives |
| --- | --- | --- |
| Owner | The one person who runs the shop and the only admin user. There are no other accounts | `src/lib/auth/` |
| Color | An option of one product, with an Arabic and an English name, a swatch and its own photos. Not one of the brand's colors, which are in `DESIGN.md` | `src/lib/catalog/schema.ts` |
| Color key | The fixed id of a color inside a product, such as `black`. It is what `?color=` carries, so renaming the color doesn't break links | `src/lib/catalog/helpers.ts` |
| Slug | The product's part of its URL. The admin calls it "Link name" | `src/lib/catalog/slug.ts` |
| Code | An optional short product code, such as `TEE-01`, written in the order message. Not the slug | `src/lib/catalog/schema.ts` |
| Sold out | A mark on one color and size pair. A product counts as sold out only when every pair is. It stays visible, unlike a hidden one | `src/lib/catalog/helpers.ts` |
| Draft | A product that was never published. Its link answers 404 | `linkState()` in `src/lib/catalog/helpers.ts` |
| Hidden | Not published now. If it was published before, its link shows the "no longer available" page | `linkState()` in `src/lib/catalog/helpers.ts` |
| `was_published` | Whether a product has ever been published. This is what separates a hidden product from a draft | `migrations/0003_was_published.sql` |
| Featured product | The first product in the owner's order that has a photo. It fills the rail and the promotion banner. There is no setting for it | `featuredProduct()` in `src/lib/catalog/helpers.ts` |

## Ordering
| Term | Meaning here | Where it lives |
| --- | --- | --- |
| Order | A WhatsApp message for one product in one color and size. Not a record: the site stores none | `src/lib/order/message.ts` |
| Greeting | The message's first line, which the owner edits in each language | `/admin/settings` |
| Order route | The address the order button links to. It decides between WhatsApp and a notice | `src/app/(store)/[lang]/p/[slug]/order/route.ts` |
| Notice | Why a tap didn't reach WhatsApp: `sold-out`, `changed` (the price) or `failed` | `src/lib/order/decide.ts` |

## Look and photos
| Term | Meaning here | Where it lives |
| --- | --- | --- |
| Hanging rail | The home page's opening image: the featured product's colors hanging from a bar | `src/app/(store)/[lang]/rail.tsx`, `DESIGN.md` |
| Hanger shot, flat shot | The two photos taken of each color. The first photo of a color is used on cards; the second hangs on the rail | `docs/brand/guidelines.md`, `railPhoto()` in `src/lib/catalog/helpers.ts` |
| Hook top | How far down a photo its hanger's hook starts, measured at upload so every tee meets the bar | `src/app/(admin)/admin/photos/hook.ts` |
| Master | The stored copy of an upload that every other size is made from. Not always the original file: JPEGs are re-encoded | `src/lib/photos/process.ts` |
| Variant | One of the fixed resized copies of a master | `src/lib/photos/variants.ts` |

## Language
| Term | Meaning here | Where it lives |
| --- | --- | --- |
| Remembered language | The choice in the `9k_lang` cookie. It is used only on the bare domain; everywhere else the URL's language wins | `src/lib/i18n/gate.ts` |
| Isolate | Wrapping a price, size or code so it reads left to right inside Arabic text | `src/components/ltr.tsx`, `src/lib/i18n/format.ts` |

## Running it
| Term | Meaning here | Where it lives |
| --- | --- | --- |
| Shared page | A page that Workers Cache may serve to everyone: the catalog and product pages only | `src/lib/cache/pages.ts` |
| Purge | Dropping cached pages by tag after an admin write | `src/lib/cache/purge.ts` |
| Preview | A branch's copy of the site on the staging Worker. Not `pnpm preview`, which runs the built Worker on your own machine, and not a link preview, the card a chat app shows | `wrangler.jsonc`, `src/lib/site/metadata.ts` |
| Known device | A browser that has logged in to the admin before. It has its own limit on login tries, and no access by itself | `src/lib/auth/device.ts` |
| Session version | A number stored in D1 and in every login cookie. Raising it, as logging out does, ends all sessions | `src/lib/auth/store.ts` |
