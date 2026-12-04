import { createFileRoute } from "@tanstack/react-router";

import { WissenRahmen, WeitereBuecher } from "@/components/wissen-seite";
import { useI18n } from "@/lib/i18n";
import { LABEL, SEITE, istSprache } from "@/lib/wissen";

// v22: Übersicht der Wissensseiten – /wissen
export const Route = createFileRoute("/wissen/")({
  head: () => ({
    meta: [
      { title: "Wissen zu den Photoguides | PPS Books" },
      {
        name: "description",
        content: LABEL.de.uebersichtDesc,
      },
    ],
    links: [{ rel: "canonical", href: `${SEITE}/wissen` }],
  }),
  component: Uebersicht,
});

// v25: Übersicht folgt der Sprache oben rechts (Server-HTML bleibt Deutsch; Karten führen in /wissen/<buch>/<sprache>)
function Uebersicht() {
  const { lang } = useI18n();
  const s = istSprache(lang) ? lang : "de";
  return (
    <WissenRahmen sprache={s}>
      {/* v32: Satz steht oben im Satz-Feld (UI-Standard v3), kein großer gelber Titel mehr */}
      <h1 className="sr-only">{LABEL[s].wissen}</h1>
      <WeitereBuecher sprache={s} />
    </WissenRahmen>
  );
}
