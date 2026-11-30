// Anmelde-Wege für PPS Books – v26 (Eric 30.11.: „Ja, bau mal um“ – Google für alle Apps, wie Lens v18 und Scout v7).
// Voraussetzung: In Supabase „Web Login“ ist der Anbieter Google aktiv und https://books.prophotoskills.workers.dev/**
// ist als Redirect-URL eingetragen (Brain 1_web/28_scout/ANLEITUNG_google-login_v1.md).
// Auf false stellen blendet den Knopf überall aus.
// In der Android-App (books-android) bleibt er aus, bis die Hülle den Rückweg in die App kann (wie PPS Coach).
export const GOOGLE_LOGIN = true;
