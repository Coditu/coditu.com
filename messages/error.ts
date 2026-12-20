/**
 * The crash page (app/global-error.tsx), both languages. A file of its own:
 * that page is client code loaded with every page, so importing de.ts and
 * en.ts there shipped the whole site's copy to every visitor.
 */
export const errorMessages = [
  {
    locale: "de-DE",
    title: "Die Seite konnte nicht geladen werden.",
    body: "Neu laden ist sicher. Wenn der Fehler bleibt, schreiben Sie uns.",
    retry: "Neu laden",
  },
  {
    locale: "en-GB",
    title: "The page could not be loaded.",
    body: "A reload won't cause any harm. If the error persists, write to us.",
    retry: "Reload",
  },
];
