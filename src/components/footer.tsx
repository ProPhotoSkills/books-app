import { useI18n } from "@/lib/i18n";
import { WEB_VERSION, useAppVersion } from "@/lib/version";
import { BooksLeiste } from "@/components/books-leiste";

/**
 * Schlichte Fußzeile. Bewusst NICHT die große PPS-Fußzeile aus dem KI-Coach:
 * die verlinkt auf Next Level, OnLocation, MemberAbo und den Shop – das ist in
 * einer reinen Lese-App laut Google-Play-Regel nicht erlaubt.
 * Erlaubt: Impressum, Datenschutz, Hilfe/Kontakt.
 */
export function Footer() {
  const { lang, t } = useI18n();
  const de = lang === "de";
  const app = useAppVersion(); // nur in der Android-App, sonst null
  return (
    <footer className="bg-[#292524] pb-[68px] text-sm text-stone-300 sm:pb-0">
      {/* v33: Handy-Leiste unten (nur unter 640 px) */}
      <BooksLeiste />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3">
        <span>
          © 2026 ProPhotoSkills · PPS Books
          {/* v29: Version dezent wie Scout v17 / Lens v21 */}
          <span className="ml-2 text-[11px] font-medium opacity-60">
            {app ? `${app} · ` : ""}Books v{WEB_VERSION}
          </span>
        </span>
        <nav className="flex flex-wrap gap-4">
          <a className="hover:text-white" href={de ? "https://prophotoskills.com/impressum/" : "https://prophotoskills.com/site-notice/"} target="_blank" rel="noreferrer">
            {t("footer.imprint")}
          </a>
          <a className="hover:text-white" href={de ? "https://prophotoskills.com/datenschutz/" : "https://prophotoskills.com/privacy-policy/"} target="_blank" rel="noreferrer">
            {t("footer.privacy")}
          </a>
          <a className="hover:text-white" href="mailto:support@prophotoskills.com">
            {t("footer.help")}
          </a>
        </nav>
      </div>
    </footer>
  );
}
