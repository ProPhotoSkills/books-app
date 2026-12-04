# PPS Books – Lese-App (books-app)

> **Neu in v35 (Eric 04.12.):** Tab-Titel im Regal „PPS Books – deine Photoguides, immer dabei“, folgt der Sprache (8 Sprachen, `src/lib/titel.ts`). Auch Beschreibung, og:title und Manifest-Name. Wissensseiten und Leser behalten ihre Titel.

> **Neu in v34 (Eric 04.12.):** Knopf „Hilfe“ aus der Handy-Leiste entfernt (er öffnete nur die Support-Mail, die weiter in der Fußzeile steht). Die Leiste hat jetzt vier Knöpfe: Regal · Wissen · **Lesen** · Konto. Geändert: `src/components/books-leiste.tsx`, `src/components/unten-leiste.tsx` (Anzahl der Knöpfe frei), `src/lib/version.ts`.

> **Neu in v33 (Eric 04.12.: Handy-Leiste wie Scout v21, PPS UI-Standard v4):** Auf dem Handy (unter 640 px) steht unten eine feste Leiste: Regal · Wissen · **Lesen** (gelber Knopf in der Mitte, öffnet das zuletzt gelesene Buch; noch keins gelesen → Bücherliste) · Hilfe · Konto. Der Umschalter Regal | Wissen oben ist auf dem Handy ausgeblendet. Neue Dateien: `src/components/unten-leiste.tsx`, `src/components/books-leiste.tsx`. Am Desktop unverändert.

> **Neu in v32 (Eric 04.12., Wissensseiten nach PPS UI-Standard v3):** Wissen-Übersicht und Buch-Wissensseiten haben jetzt dieselbe Breite wie das Regal (max. 1152 px), oben dasselbe Satz-Feld und den Umschalter Regal | Wissen (Wissen aktiv), alle Abstände zwischen Kästen 20 px. Großer gelber Titel „Wissen“ entfällt. Umschalter als eigene Komponente `src/components/umschalter.tsx` (Regal und Wissen nutzen dieselbe).

> **Neu in v31 (Eric 04.12., PPS UI-Standard v3 wie Scout v20 / Lens v22):** Kopfleiste mit App-Marke (Books-Icon 44/34 px, „Books“ dunkel, ProPhotoSkills-Logo daneben bzw. auf dem Handy mit „by“ darunter), Anmelden auf dem Handy nur als Icon, großer gelber Titel im Regal entfällt, alle Abstände zwischen Kästen 20 px. Kopfleiste 61 px (Handy 51 px).

> **Neu in v30 (Eric 01.12.):** hellere Fassung des Books-Icons (Brain 1_web/17_books-app/ICON_books_v1.png) überall eingesetzt: Titel-Icon, Favicons, App-Icons 192/512, Apple-Touch-Icon, icon.png. Sonst wie v29.

> **Neu in v29 (Eric 01.12., wie Scout v17 / Lens v21):** Aussehen nach PPS UI-Standard (Brain 15_PPS_CI/UI).
> Regal-Kopf im Raster: links Books-Icon + gelbes „Books“ + Satz-Feld (`shelf.about`, 13 px, 8 Sprachen),
> rechts Umschalter Regal | Wissen (gelbe Fläche, aktiv schwarz; ersetzt den Link „Wissen zu den Photoguides“).
> Kopfleiste so niedrig wie Scout (Logo 28/22 px), Abstand oben wie Scout, Rundung 12 px / Knöpfe 8 px,
> dunkle Fußzeile mit dezenter Version „Books v29“. Funktionen unverändert.
>
> **Neu in v27:** Google-Knopf erscheint erst, wenn sicher ein Browser (auch User-Agent „PPS…Android“ wird erkannt).
> **Neu in v26:** „Mit Google anmelden“ auf Anmelden und Registrieren (wie Lens v18). Gleiche E-Mail = gleiches Konto,
> Kauf über Digistore hängt an der E-Mail. Vor dem Hochladen in Supabase „Web Login“ Google aktivieren und
> `https://books.prophotoskills.workers.dev/**` als Redirect-URL eintragen (Brain 1_web/28_scout/ANLEITUNG_google-login_v1.md).
> In der Android-App bleibt der Knopf aus. Ausschalten: `GOOGLE_LOGIN = false` in src/lib/login-optionen.ts.

Die Lese-App von ProPhotoSkills: Regal mit den Büchern, Leser im Browser.
Gleicher Aufbau wie der KI-Coach (Repo `app`): TanStack Start + React + Tailwind, läuft auf Cloudflare Workers.

## Stand books-app_v2
- In der App liegen **keine Bücher**. Regal, Cover und EPUBs kommen vom Tor **books-gate**, das das Repo books ausliest.
- Flaggen wie auf prophotoskills.com (8 Sprachen): stellen App-Texte UND Buch-Ausgabe um.
- Gibt es ein Buch nicht in der gewählten Sprache, steht es abgedunkelt mit den vorhandenen Sprachen da.
- Leser (epub.js): Blättern, Inhalt, Schriftgröße, Hell/Sepia/Dunkel, Lesestand je Buch und Sprache.
- Adresse des Tors: Build-Variable `VITE_BOOKS_GATE_URL`, sonst https://books-gate.prophotoskills.workers.dev
- Nächste Stufe: Anmeldung (Web Login) + nur gekaufte Bücher

## Google-Play-Regel
Reine Lese-App: kein Kaufknopf, keine Links zu Digistore oder Produktseiten.

## Befehle
- `npm install` – einmal
- `npm run dev` – lokal ansehen (http://localhost:5173)
- `npm run build` – so baut auch Cloudflare
