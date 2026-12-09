import Link from "next/link";

import { Price } from "@/components/price";
import { Button } from "@/components/ui/button";
import { isSoldOut, nameIn, type Product } from "@/lib/catalog";
import { withLocale, type Locale } from "@/lib/i18n/locales";
import type { Messages } from "@/lib/i18n/messages";

import { SoldOutBadge } from "./product-card";
import { Rail } from "./rail";

/**
 * The home page's opening shot: the rail hanging on a photographed wall,
 * full bleed under the see-through header. It stays put (sticky) while the
 * page below slides over it; `globals.css` dims it as it is covered and turns
 * the header solid, both driven by the page's scroll.
 */
export function HeroWall({ product, locale }: { product: Product; locale: Locale }) {
  return (
    <section data-hero className="sticky top-0 flex min-h-[60svh] flex-col items-center justify-center bg-muted pt-16 pb-10">
      {/* A plain <img>: two ready-made sizes in public/brand, nothing for next/image to do. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/wall-1672.webp"
        srcSet="/brand/wall-836.webp 836w, /brand/wall-1672.webp 1672w"
        sizes="100vw"
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover object-[30%_50%]"
      />
      <Rail product={product} locale={locale} />
    </section>
  );
}

/**
 * The promotion banner under the wall: the featured product's name, price and
 * one button at the start of a light green card; at the end, the collar of the
 * green tee's cutout runs off the card's edge (mirrored in LTR, so the
 * shoulder always faces the text).
 * shortcut: the cutout is a fixed crop of the green tee (public/brand/promo-tee.webp); make it a per-product photo when the featured product can be something else.
 */
export function PromoBanner({ product, locale, t }: { product: Product; locale: Locale; t: Messages }) {
  return (
    <section className="relative mt-10 flex min-h-44 items-center overflow-hidden rounded-[14px] bg-primary/15 md:min-h-48">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/promo-tee.webp"
        alt=""
        loading="lazy"
        className="absolute inset-y-0 end-0 h-full w-[42%] object-cover object-[75%_top] md:w-[55%] ltr:-scale-x-100"
      />
      <div className="relative flex max-w-[58%] flex-col items-start gap-1 p-6 md:max-w-none md:px-8">
        <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-primary md:text-[2rem]">
          {nameIn(product, locale)}
          {isSoldOut(product) && <SoldOutBadge label={t.product.soldOut} />}
        </h1>
        <Price value={product.priceEgp} locale={locale} className="text-lg font-semibold text-primary md:text-xl" />
        <Button asChild className="mt-3 h-10 w-44 rounded-[10px] text-base md:w-52">
          <Link href={withLocale(locale, `/p/${product.slug}`)}>{t.home.shopNow}</Link>
        </Button>
      </div>
    </section>
  );
}
