---
version: alpha
name: Ismail9k
description: The look of 9k Store, an off-white shop wall with one green.
colors:
  primary: "#1F4F34"
  primary-foreground: "#F1EDE7"
  background: "#F1EDE7"
  foreground: "#0A0A0A"
  card: "#F1EDE7"
  card-foreground: "#0A0A0A"
  popover: "#F1EDE7"
  popover-foreground: "#0A0A0A"
  secondary: "#E7E2DA"
  secondary-foreground: "#0A0A0A"
  muted: "#E7E2DA"
  muted-foreground: "#5B5957"
  accent: "#E7E2DA"
  accent-foreground: "#0A0A0A"
  border: "#D3CFCA"
  input: "#D3CFCA"
  ring: "#1F4F34"
  destructive: "#0A0A0A"
  faded: "#95928F"
  mid-grey: "#494742"
typography:
  headline:
    fontFamily: IBM Plex Sans Arabic
    fontWeight: 700
    lineHeight: 1.05
  product-name:
    fontFamily: IBM Plex Sans Arabic
    fontWeight: 700
  label:
    fontFamily: IBM Plex Sans Arabic
    fontWeight: 600
  eyebrow-en:
    fontFamily: IBM Plex Sans Arabic
    fontWeight: 600
    letterSpacing: 0.2em
  body:
    fontFamily: IBM Plex Sans Arabic
    fontWeight: 400
rounded:
  chip: 8px
  tile: 10px
  full: 9999px
spacing:
  page-margin: 16px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
  photo-tile:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.tile}"
  size-chip:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
  size-chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
  size-chip-sold-out:
    textColor: "{colors.faded}"
  badge-sold-out:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
  price:
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  rail-bar:
    backgroundColor: "{colors.mid-grey}"
    height: 6px
    rounded: "{rounded.full}"
---

# Ismail9k

## Overview

The site should feel like the brand's own shop wall: off-white, quiet, with
the clothes hanging on a rail doing most of the work. One green, used
sparingly, marks the brand and whatever the customer has picked.

Arabic is the first design: right-to-left, laid out for Arabic, not English
flipped over. There is no dark mode; the site stays off-white even when the
phone is set to dark.

## Colors

Three colors, and shades mixed from them. Nothing else is added.

- **Green (`primary`, #1F4F34):** the only accent. It marks the brand and what
  the customer has chosen: the logo, headlines, prices,
  the selected color's ring and the selected size, the primary button
  (including the WhatsApp order button), and focus rings (`ring`).
- **Off-white (`background`, #F1EDE7):** the page, and the text on green
  (`primary-foreground`).
- **Near-black (`foreground`, #0A0A0A):** text, and sold-out marks. It is also
  `destructive`: there is no red.
- **Photo tile (`muted`, `secondary`, `accent`, #E7E2DA):** behind flat photos
  in the product grid. `accent` is shadcn/ui's hover color; it stays this
  shade, not green, so green keeps meaning "chosen".
- **Muted text (`muted-foreground`, #5B5957):** near-black at 65% on
  off-white. Subtitles, the "4 colors" line, the footer.
- **Line (`border`, `input`, #D3CFCA):** near-black at 13% on off-white.
  Borders, dividers, unselected size chips.
- **Faded (`faded`, #95928F):** near-black at 40% on off-white. Sold-out size
  labels, always struck through as well.
- **Mid-grey (`mid-grey`, #494742):** the light end of the rail bar's
  gradient, which runs from mid-grey down to near-black.

Contrast: near-black on off-white 16.98, off-white on green 8.09, green on
off-white 8.09, green on photo tile 7.32, muted text on off-white 5.98, muted
text on photo tile 5.41. All pass AA for body text. The faded label (2.65) is
below AA on purpose: it marks a disabled control, so it always comes with the
strike-through and a "sold out" label, never fading alone.

Product colors are not brand colors. A swatch dot shows the real color of the
garment, which the owner sets in the admin.

## Typography

**IBM Plex Sans Arabic** for both Arabic and English. It covers both scripts,
so the two languages share one voice. Load weights 400, 500, 600 and 700 with
the Arabic and Latin subsets.

- **Headline (700):** large, with tight line height (1.05), in green. 700 is the heaviest weight Plex Sans Arabic comes in; get
  the impact from size and tight leading, not from a second, heavier font.
- **Product name (700).**
- **Label (600):** labels, buttons, prices, chips.
- **Body (400):** body and subtitles, in muted text color.
- **Eyebrow, English only (600, spaced 0.2em, uppercase):** in Arabic the same
  line is set at normal spacing and case.

Western digits (0–9) in both languages: "4 ألوان", not "٤ ألوان". Prices, sizes
and codes stay readable in right-to-left text: wrap them as a left-to-right
run so "850" and "XL" never flip or jump around the Arabic words.

## Layout

Mobile first, with 16px side margins (`page-margin`).

The home page opens with the hanging rail on a full-width photo of a warm
wall (`public/brand/wall-*.webp`), under a see-through header. The wall stays
put while the page slides up over it, dimming toward near-black as it is
covered. Below it: the promotion banner, a green "Shop products" heading,
then the product grid.

- **The promotion banner:** a card with 14px corners, tinted with green at
  15% on off-white. The featured product's name (the page's headline, in
  green), its price and a wide green button with 10px corners sit at the
  start. At the end, a crop of the green tee's cutout
  (`public/brand/promo-tee.webp`, collar and one shoulder) runs off the card's
  edges, the shoulder facing the text.

- **The header is slim and stays at the top:** the logo, a language pill, and
  a hairline divider below. Over the wall it starts see-through and turns
  off-white as the page scrolls. No cart, no search, no menu.
- **The footer is a green block:** the wordmark in off-white at the start,
  Instagram and WhatsApp links at the end, split by a thin off-white line.

## Shapes

- **Buttons are pills** (`rounded.full`), except the promotion banner's.
- **Tiles and chips have soft corners:** photo tiles 10px (`rounded.tile`),
  size chips 8px (`rounded.chip`).
- **Unselected chips** have a hairline border in the line shade.
- **The selected color dot** gets a green ring a few pixels outside the dot
  (an offset ring), so it stays visible on the green swatch.

## Components

Components come from **shadcn/ui**, on customer pages and in the admin, for
example @src/components/ui/button.tsx, @src/components/ui/badge.tsx and
@src/components/ui/toggle-group.tsx. The hanging rail is the one custom piece,
because no library has it.

- **Primary button:** green with off-white text, pill-shaped. One primary
  button per screen.
- **Selected states are green:** the selected size chip is filled green, and
  the selected color dot gets a green offset ring.
- **Sold out:** a sold-out size is struck through and faded. A product sold out
  in every color and size gets a small near-black pill with off-white text:
  "نفدت الكمية" / "Sold out". The message shown when a size sells out after
  the page was opened is near-black text too.
- **Logo:** until the owner's logo files arrive, the wordmark "9k store" in
  Plex Sans Arabic Bold, in green, always left-to-right, even on Arabic pages.

### The hanging rail

The brand's signature image: one metal bar with the tees hanging from it on
their wooden hangers. It appears in the home page's opening shot only; the
product grid uses flat photos on photo tiles, and the product page's color
picker uses swatch dots, not a mini rail.

- It carries every color of one featured product, the newest by default.
- The bar is drawn in code: about 6px high, a soft vertical gradient from
  mid-grey to near-black, as long as the row of tees, with a round wall mount
  (24px, the same gradient, a near-black center) at each end.
  Only the tees and hangers are photos.
- Each tee is aligned by its own hook (the first visible pixel from the top of
  the cutout) so the top of the hook sits on the bar, not by the image box.
- The tees hang side by side, sleeves almost touching. On a phone they run
  off both edges of the screen; the rail opens with the middle tee centered,
  and a sideways swipe (or a mouse drag that settles on the nearest tee)
  slides the tees and the bar along.
- Tapping a hanging tee opens that product's page with the color selected.

Photography rules (cutouts, square framing, hanger and flat shots, file names)
are in [`docs/brand/guidelines.md`](docs/brand/guidelines.md#photography).

## Do's and Don'ts

- Don't hand-roll a component shadcn/ui provides; use it.
- Don't add colors, or gradients other than on the rail's bar and mounts.
- Don't use green as a background band or header bar. The footer block and
  the promotion banner's 15% tint are the two green surfaces.
- Don't use red for sale or errors, blue for links, or WhatsApp's own green on
  the order button. The order button is brand green.
- Do mark sold out in near-black, never red, and never hide sold-out
  products.
- Don't let the faded shade carry meaning alone; pair it with the
  strike-through and a "sold out" label.
- Don't letter-space Arabic, or use Arabic-Indic digits.
- Don't use a white or grey photo backdrop, or mix photos shot in different
  styles. The home page's wall photo is the one backdrop; product photos
  stay cutouts.
- Don't show a cart, search, a cart count or stock counts ("Only 3 left").
- Don't make it look like a generic store template.
