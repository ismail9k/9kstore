import Link from "next/link";
import { Suspense } from "react";

import { LanguageToggle } from "@/components/site/language-toggle";
import { withLocale, type Locale } from "@/lib/i18n/locales";
import { getMessages } from "@/lib/i18n/messages";

/** The slim store header, stuck to the top: wordmark, language pill at the row's end, hairline below. Over the home page's wall it starts see-through (`globals.css`). */
export function SiteHeader({ locale, storeName }: { locale: Locale; storeName: string }) {
  const t = getMessages(locale);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-4 px-4 py-3">
        <Link href={withLocale(locale, "/")} dir="ltr" className="font-bold text-primary" aria-label={storeName}>
          9k store
        </Link>
        <div className="ms-auto">
          <Suspense fallback={null}>
            <LanguageToggle locale={locale} label={t.header.switchLanguage} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
