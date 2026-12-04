import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { I18nProvider } from "../lib/i18n";
import { AuthProvider } from "../lib/auth";
import { CookieBanner } from "../components/cookie-banner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <p className="mt-4 text-muted-foreground">Diese Seite gibt es nicht.</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[8px] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Zum Regal
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      // v15: ohne viewport-fit=cover (wie KI-Coach) – sonst legt Android/Capacitor 8 die Seite unter die
      // Statusleiste und Anmelden/Sprachen sind auf dem Handy nicht antippbar (Eric 15.11.)
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PPS Books" },
      { name: "description", content: "PPS Books – deine Photoguides, immer dabei: die ProPhotoSkills-Bücher lesen, im Browser und in der App, in 8 Sprachen." },
      // v35: og-Angaben für geteilte Links
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "PPS Books" },
      { property: "og:title", content: "PPS Books – deine Photoguides, immer dabei" },
      { name: "author", content: "ProPhotoSkills" },
      // v20: Bing-Verifizierung (Eric 22.11.: „Der Bing-Tag fehlt in der Books-App“) – gleicher Code
      // wie KI-Coach und public/BingSiteAuth.xml (Brain 0_grundlagen/02_infrastruktur/bing-webmaster/).
      { name: "msvalidate.01", content: "9B1007E353A46F4EAEBA52F1CAD547DC" },
      // v21: für Suchmaschinen freigegeben (Eric 22.11.: „ja klar – beide Apps freigeben“), wie KI-Coach
      { name: "robots", content: "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large" },
      { name: "theme-color", content: "#f8e800" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: () => (
    <I18nProvider>
      <AuthProvider>
        <Outlet />
        <CookieBanner />
      </AuthProvider>
    </I18nProvider>
  ),
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
