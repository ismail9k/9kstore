# 9k Store — Brand Guidelines

Status: v1 · 2026-10-18

[`docs/brief.md`](../brief.md) says what the site does. [`DESIGN.md`](../../DESIGN.md)
holds the design system: colors, type, layout, shapes, components, the hanging
rail, and the do's and don'ts. This file keeps what it doesn't: the style
reference, how product photos are shot, and the decision record. Where the
brief and the design disagree, the brief wins on features and the design wins
on looks.

## The reference

[`reference.webp`](reference.webp) is the style to follow: the off-white
page, the heavy headline, the tees hanging on a metal rail, the green pill
button. Copy the style, not the features. The reference shows a cart, a
search icon, a cart count and an "Only 3 left" badge; 9k Store has none of
these. Customers order one product at a time on WhatsApp (see the brief's
non-goals). Stock counts are in the brief's backlog, not v1.

The reference's headline is heavier than Plex Sans Arabic's 700, and its
spaced-out, uppercase eyebrow line ("NEW COLLECTION") is an English-only
treatment.

## The hanging rail

What hangs on it today is the oversized tee in grey, black, green and cream.
Tapping a hanging tee opens `/<lang>/p/<slug>?color=<color>`. Prices, sizes
and codes inside Arabic text are wrapped as `<bdi dir="ltr">`.

## Photography

Product photos live in [`photos/`](photos/). Every new product should be shot
the same way, so it can hang on the rail and sit in the grid next to the
others.

- **Cutouts on a transparent background.** The page's off-white shows
  through.
- **Square, centered, same scale.** The current set is 1200 × 1200 WebP, with
  the garment filling about the same width in every frame.
- **Two shots per color:**
  - **Hanger:** front view, on a natural wooden hanger with a dark metal hook,
    hook at the top center. Used on the rail and in the product page gallery.
  - **Flat:** front view, no hanger. Used on grid cards.
- **Soft, even light** and no hard shadows. The page supplies the setting, so
  the photo shouldn't.
- File names: `<product>-<color>-<shot>.webp`, for example
  `tee-black-hanger.webp`.
- On the site, photos are served as resized, phone-sized copies in modern
  formats, never the 1200px originals. The catalog has to be usable on 4G in
  about 2 seconds.

## Calls made by Claude (open to change)

- The three in-between shades and their values.
- Arabic pages show prices as "850 جنيه", matching the brief's Arabic order
  message. English pages show "850 EGP". (The early mockups used "EGP" in
  both.)
- The order button is brand green, not WhatsApp green.
- No dark mode.
- Product name weight 700; labels and prices 600.
- The selected color uses an offset ring, so it stays visible on the green
  swatch.

## Open items

- The logo files (the wordmark in `DESIGN.md` stands in).
- The headline wording in Arabic and English.
- The Instagram handle and WhatsApp number for the footer.
