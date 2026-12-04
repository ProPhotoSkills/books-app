import { Link } from "@tanstack/react-router";
import { BookOpen, Lightbulb } from "lucide-react";

import { useI18n } from "@/lib/i18n";

// v33: auf dem Handy ausgeblendet – dort steckt er in der Leiste unten · v32: Umschalter Regal | Wissen (PPS UI-Standard v3) – gleich im Regal und auf allen Wissensseiten
const AN = "inline-flex flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[#111] px-3 py-2 text-sm font-bold text-white shadow";
const AUS = "inline-flex flex-1 items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-sm font-bold text-stone-900 transition hover:bg-black/5";

export function BooksUmschalter({ aktiv }: { aktiv: "regal" | "wissen" }) {
  const { t } = useI18n();
  return (
    <nav className="hidden w-full rounded-[12px] sm:flex bg-[#f8e800] p-[5px] shadow-[0_10px_24px_rgba(0,0,0,0.18)]" aria-label="Books">
      {aktiv === "regal" ? (
        <span aria-current="page" className={AN}><BookOpen className="h-4 w-4" /> {t("nav.shelf")}</span>
      ) : (
        <Link to="/" className={AUS}><BookOpen className="h-4 w-4" /> {t("nav.shelf")}</Link>
      )}
      {aktiv === "wissen" ? (
        <Link to="/wissen" aria-current="page" className={AN}><Lightbulb className="h-4 w-4" /> {t("nav.wissen")}</Link>
      ) : (
        <Link to="/wissen" className={AUS}><Lightbulb className="h-4 w-4" /> {t("nav.wissen")}</Link>
      )}
    </nav>
  );
}
