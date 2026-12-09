import type { Settings } from "@/lib/catalog";
import type { Locale } from "@/lib/i18n/locales";
import { getMessages } from "@/lib/i18n/messages";

const linkClass =
  "hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary-foreground/50";

/** The store footer: a green block with the wordmark at the start, Instagram and WhatsApp (when set) at the end. */
export function SiteFooter({ locale, settings }: { locale: Locale; settings: Settings }) {
  const t = getMessages(locale);

  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-8">
        <span dir="ltr" className="text-2xl font-bold">
          9k store
        </span>
        <nav className="ms-auto flex items-center text-sm [&>*+*]:ms-4 [&>*+*]:border-s [&>*+*]:border-primary-foreground/40 [&>*+*]:ps-4">
          {settings.instagramUrl !== "" && (
            <a href={settings.instagramUrl} target="_blank" rel="noopener" className={linkClass}>
              {t.footer.instagram}
            </a>
          )}
          {settings.whatsappNumber !== "" && (
            <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noopener" className={linkClass}>
              {t.footer.whatsapp}
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
