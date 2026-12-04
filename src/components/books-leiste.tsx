import { useNavigate, useRouterState } from "@tanstack/react-router";
import { BookOpen, LibraryBig, Lightbulb, UserRound } from "lucide-react";

import { UntenLeiste } from "@/components/unten-leiste";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { load } from "@/lib/storage";

// v33 (Eric 04.12.: „Books und Lens bitte genauso“ wie Scout v21): Handy-Leiste unten
// Regal · Wissen · Lesen (gelb: zuletzt gelesenes Buch weiterlesen) · Konto
// v34 (Eric 04.12.): „Hilfe“ entfernt (war nur die Support-Mail aus der Fußzeile) – jetzt vier Knöpfe
export const ZULETZT = "ppsb_zuletzt";

export function BooksLeiste() {
  const { t } = useI18n();
  const { session, abmelden } = useAuth();
  const navigate = useNavigate();
  const pfad = useRouterState({ select: (s) => s.location.pathname });
  const anmelden = () => void navigate({ to: "/anmelden", search: { weiter: undefined } });
  return (
    <UntenLeiste
      label="Books"
      punkte={[
        {
          id: "regal",
          label: t("nav.shelf"),
          icon: LibraryBig,
          aktiv: pfad === "/",
          onClick: () => (pfad === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : void navigate({ to: "/" })),
        },
        { id: "wissen", label: t("nav.wissen"), icon: Lightbulb, aktiv: pfad.startsWith("/wissen"), onClick: () => void navigate({ to: "/wissen" }) },
        {
          id: "lesen",
          label: t("nav.read"),
          icon: BookOpen,
          mitte: true,
          onClick: () => {
            const z = load<{ buch: string; sprache: string } | null>(ZULETZT, null);
            if (z?.buch && z.sprache) return void navigate({ to: "/lesen/$buch/$sprache", params: { buch: z.buch, sprache: z.sprache } });
            // noch nichts gelesen → zu den Büchern im Regal
            const zeig = () => document.getElementById("regal-liste")?.scrollIntoView({ behavior: "smooth", block: "start" });
            if (pfad === "/") zeig();
            else void navigate({ to: "/" }).then(() => setTimeout(zeig, 300));
          },
        },
        {
          id: "konto",
          label: session ? t("nav.account") : t("auth.login"),
          icon: UserRound,
          aktiv: ["/anmelden", "/registrieren", "/passwort"].some((p) => pfad.startsWith(p)),
          onClick: () => {
            if (!session) return anmelden();
            if (window.confirm(`${session.user.email}\n${t("auth.logout")}?`)) void abmelden();
          },
        },
      ]}
    />
  );
}
