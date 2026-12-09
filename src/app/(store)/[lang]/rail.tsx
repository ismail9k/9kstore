import Link from "next/link";
import type { CSSProperties } from "react";

import { Photo } from "@/components/photo";
import { hookOffset, nameIn, railItems, type Product } from "@/lib/catalog";
import { dirOf, withLocale, type Locale } from "@/lib/i18n/locales";

import { RailScroll } from "./rail-scroll";
import { middleIndex } from "./rail-snap";

/**
 * The hanging rail: a bar drawn in CSS, as long as the row of tees with a
 * wall mount at each end, with the featured
 * product's colors hanging from it, each linking to that color on the
 * product page. Always LTR: it is a picture of a rail, not text.
 * The photos are shot with the hook at the top center, below a transparent
 * margin that differs per photo, so each tee is aligned by its own hook:
 * its `--hook` (`hookOffset`, the hook's top as a fraction of the box width,
 * measured at upload) pulls it up by `--hook × --tee` plus the bar's 6px,
 * under the bar (drawn above it), so the top of every hook meets the bar's
 * top edge.
 *
 * Full bleed: `RailScroll`'s 100vw box with -50vw margins, centered by its
 * flex-column parent (`self-center`), so it reaches both viewport edges. 100vw
 * counts an always-visible scrollbar, so the page's `<main>` clips the
 * overhang. The classic `relative inset-x-1/2` offset is left out: in a
 * centered flex column it shifts the box by half the column and makes the
 * page scroll sideways. Where the tees run off the edges, `RailScroll` lets
 * them be swiped or dragged along and opens on the middle one; the row is
 * padded by the overlap so the outer tees' overhang is part of the scroll
 * width on both sides.
 *
 * Every photographed color hangs side by side, sleeves almost touching:
 * `--tee` is a tee's width and the overlap margins are f = 1/18 of it at
 * every width (the cutouts have empty sides; this leaves a small gap).
 * `RailScroll`'s opening shift assumes this f. Up to four tees keep the full
 * widths (46vw, 26vw from sm, 272px from lg), so the outer two run off a
 * phone's edges and fit wider screens. With more, a tee is the smallest of:
 * - the full width;
 * - `100vw / ((n - 1)(1 - 2f))`: n - 1 pitches span the viewport, so the
 *   first and last tees are at least half on screen;
 * - `(100vw - 88px) / (n(1 - 2f) + 6f - 2)`: the first tee, whose right
 *   side lies under the second, keeps at least 44px on screen to tap (the
 *   last tee lies on top and keeps more). Solving "visible part minus the
 *   2f overlap >= 44px" for the tee width gives this bound.
 * With f = 1/18 each bound reduces to the integer form below.
 * Every tee keeps a 44px target up to 8 colors at 390px (the viewport
 * divided by 44px is the hard limit).
 */
const FULL = "[--tee:46vw] sm:[--tee:26vw] lg:[--tee:272px]";
const FIT =
  "[--tee:min(46vw,calc(100vw*9/(8*(var(--n)_-_1))),calc((100vw_-_88px)*9/(8*var(--n)_-_15)))] " +
  "sm:[--tee:min(26vw,calc(100vw*9/(8*(var(--n)_-_1))),calc((100vw_-_88px)*9/(8*var(--n)_-_15)))] " +
  "lg:[--tee:min(272px,calc(100vw*9/(8*(var(--n)_-_1))),calc((100vw_-_88px)*9/(8*var(--n)_-_15)))]";

export function Rail({ product, locale }: { product: Product; locale: Locale }) {
  const name = nameIn(product, locale);
  const items = railItems(product);

  return (
    <RailScroll
      count={items.length}
      middle={middleIndex(items.length, dirOf(locale))}
      className={items.length > 4 ? FIT : FULL}
    >
      {/* The bar spans the row only, a wall mount at each end; the top padding keeps the mounts inside the scroller's clip. */}
      <div className="mx-auto w-max pt-3">
        <div aria-hidden className="relative z-10 h-[6px] w-full rounded-full bg-gradient-to-b from-[#8a8a8a] to-foreground">
          {["-start-3", "-end-3"].map((side) => (
            <span
              key={side}
              className={`absolute top-1/2 ${side} grid size-6 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-b from-[#8a8a8a] to-foreground`}
            >
              <span className="size-3 rounded-full bg-foreground" />
            </span>
          ))}
        </div>
        <div className="flex items-start justify-center px-[calc(var(--tee)/18)]">
          {items.map(({ color, photo }) => (
            <Link
              key={color.key}
              href={withLocale(locale, `/p/${product.slug}`, `?color=${color.key}`)}
              aria-label={`${name} — ${nameIn(color, locale)}`}
              style={{ "--hook": hookOffset(photo) } as CSSProperties}
              data-tee
              draggable={false}
              className="mt-[calc(var(--hook)*var(--tee)*-1_-_6px)] -mx-[calc(var(--tee)/18)] block w-(--tee) shrink-0"
            >
              {/* sizes: the full widths, an upper bound for the slot (a shrunk tee may fetch one width class larger). */}
              <Photo
                photo={photo}
                alt=""
                sizes="(min-width: 1024px) 272px, (min-width: 640px) 26vw, 46vw"
                priority
                draggable={false}
                className="w-full"
              />
            </Link>
          ))}
        </div>
      </div>
    </RailScroll>
  );
}
