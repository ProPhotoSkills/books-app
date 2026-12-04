import { useEffect } from "react";

import { useI18n } from "@/lib/i18n";

// v35 (Eric 04.12.): Tab-Titel „Name – Slogan“, folgt der gewählten Sprache.
// Server-HTML, og:title und Manifest tragen die deutsche Fassung.
export const SLOGAN: Record<string, string> = {"de": "deine Photoguides, immer dabei", "en": "your photoguides, always with you", "fr": "tes photoguides, toujours avec toi", "it": "le tue photoguide, sempre con te", "es": "tus photoguides, siempre contigo", "pt": "os teus photoguides, sempre contigo", "el": "οι photoguides σου, πάντα μαζί σου", "ja": "いつでも手元にフォトガイド"};
export const TITEL_DE = `PPS Books – ${SLOGAN.de}`;

export function useTitelMitSlogan() {
  const { lang } = useI18n();
  useEffect(() => {
    document.title = `PPS Books – ${SLOGAN[lang] ?? SLOGAN.de}`;
  }, [lang]);
}
