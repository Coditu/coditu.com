/**
 * Every German string on the site. German is the primary language.
 *
 * ENTWURF — written by the engineering side, not yet edited by a native
 * speaker. `messages/en.ts` must have exactly the same shape (`Messages`).
 *
 * Invent nothing: no metrics, clients, testimonials or promises that are not
 * in docs/00-CONTEXT.md or confirmed by the team. Placeholders that must be
 * filled before a production deploy are written as PLACEHOLDER in square brackets;
 * `scripts/deploy-production.sh` refuses to ship while any are left.
 */
import { NUMBERS as N } from "@/lib/numbers";
import type { ClientResult } from "@/lib/results";
import { CONTACT_EMAIL } from "@/lib/site-config";

export type LegalLine = string | { label: string; href: string };
export type LegalSection = { heading: string; lines: LegalLine[] };

const de = {
  locale: "de-DE",

  meta: {
    title: "Coditu — SharePoint-Webparts und interne Apps",
    description:
      "Coditu entwickelt SharePoint- und SPFx-Webparts und interne Apps für Organisationen in Deutschland. Ein Team von der Skizze bis zum Betrieb.",
    ogAlt: "Coditu — Sie wählen die Bausteine, wir bauen Ihre App",
  },

  /** Section ids on the home page. Language-specific, so URLs stay German. */
  anchors: {
    services: "leistungen",
    intranet: "intranet",
    baukasten: "baukasten",
    process: "arbeitsweise",
    reference: "referenz",
    security: "sicherheit",
    team: "team",
    faq: "faq",
    contact: "kontakt",
  },

  skipLink: "Zum Inhalt springen",

  nav: {
    homeLabel: "Coditu Startseite",
    mainLabel: "Hauptnavigation",
    links: [
      { section: "services" as const, label: "Leistungen" },
      { section: "reference" as const, label: "Projekte" },
      { section: "process" as const, label: "Arbeitsweise" },
      { section: "team" as const, label: "Team" },
      { section: "contact" as const, label: "Kontakt" },
    ],
    blog: "Blog",
    booking: "Gespräch buchen",
    themeToggle: "Hell / Dunkel umschalten",
    linkedin: "Coditu auf LinkedIn",
    menu: "Menü",
  },

  language: {
    groupLabel: "Sprache",
    /** The other language's name, in that language. */
    switchTo: "English",
  },

  /**
   * The intent-triggered offer panel (components/site/offer-panel.client.tsx):
   * bottom-right on desktop, a sticky bar on mobile, shown once per visitor
   * after 40 % scroll, 25 s, or exit-intent, never again once dismissed. The
   * one public offer, unchanged everywhere it appears — docs/02-POSITIONING.md
   * "The offer panel" and "The free offer". Reuses the free-task mailto flow
   * (see `hero.freeTask`), marked „Panel" the way the intranet section marks
   * its own copy „Intranet".
   */
  panelSection: {
    title: "Ein Webpart. Kostenlos. In 3 Tagen.",
    fine: "1 Webpart pro Kunde · in bis zu 3 Tagen",
    cta: "Kostenlos anfragen",
    close: "Angebot schließen",
    subject: "Kleine Aufgabe gratis – Panel",
    body: "Hallo Coditu,\n\nunser kostenloses Webpart (Screenshot oder Beschreibung):\n\n\nWo es laufen soll (z. B. SharePoint):\n",
  },

  /**
   * Hero. ENTWURF — Adam überarbeitet den Text.
   * docs/02-POSITIONING.md: the Baukasten headline, not a workflow claim —
   * the only line a competitor cannot copy by rewriting their own headline.
   */
  hero: {
    label: "SharePoint · Interne Apps",
    /**
     * The blue period is added by the component, after whatever is here —
     * written with no trailing period so it lands on "App".
     */
    title: "Sie wählen die Bausteine. Wir bauen Ihre App",
    lead: "Wir bauen interne Software für kleine und mittlere Unternehmen: fertige Bausteine für Ihr Microsoft 365, in Ihrem Design, mit Ihrem Login. Jeden Schritt sehen Sie auf einem gemeinsamen Board.",
    /**
     * The free small task: one per client, one screen or one feature, in up to
     * 3 days. Not a demo: we build what they ask for. The CTA opens a mail
     * whose subject sets these requests apart from „Projektanfrage“.
     */
    cta: "Kleine Aufgabe gratis sichern",
    freeTask: {
      line: "Schicken Sie uns eine kleine Anfrage, wir setzen sie kostenlos um.",
      fine: "1 Aufgabe pro Kunde · ein Screen oder eine Funktion · in bis zu 3 Tagen",
      subject: "Kleine Aufgabe gratis",
      body: "Hallo Coditu,\n\nunsere kleine Aufgabe (ein Screen oder eine Funktion):\n\n\nWo sie laufen soll (z. B. SharePoint):\n",
    },
    booking: "Gespräch buchen",
    /**
     * The hero picture: you pick building blocks, they become a booking app.
     * Example data, marked „Beispiel“; close to a kind of app we really built
     * (NVRMiss: booking and calendar) and to the real Baukasten (see
     * `baukastenSection`) — "Dashboard", "Freigabe" etc. are real block
     * categories named there too, not invented for this picture.
     */
    request: {
      example: "Beispiel",
      summary: "Beispiel: Aus Bausteinen entsteht eine Buchungs-App – mit Dashboard, Buchungen, Kalender und Login.",
      picker: {
        title: "Baukasten",
        hint: "Bausteine wählen",
        /**
         * The four blocks you "pick"; they fly into the app, in this order:
         * its page title, the bookings table, the calendar card, the
         * sign-in. Exactly four — the app has four places.
         */
        blocks: ["Dashboard", "Buchungen", "Kalender", "Login"],
        /** More of the catalogue, shown but never picked — texture, not story. */
        more: ["Formular", "Freigabe", "Verzeichnis"],
      },
      app: {
        name: "Raumbuchung",
        /** The logged-in avatar's initials — example data, no real person. */
        initials: "AB",
        live: "Live",
        nav: ["Übersicht", "Räume", "Team"],
        newBooking: "Neue Buchung",
        stats: [
          { label: "Heute", value: "6" },
          { label: "Freie Räume", value: "3" },
        ],
        /** Monday to Friday; the calendar card marks Thursday as today. */
        days: ["Mo", "Di", "Mi", "Do", "Fr"],
        columns: ["Raum", "Zeit", "Status"],
        confirmed: "Bestätigt",
        pending: "Offen",
        rows: [
          { room: "Raum 1", time: "09:00", pending: false },
          { room: "Raum 2", time: "11:30", pending: false },
          { room: "Saal", time: "14:00", pending: true },
        ],
      },
    },
    /** The three numbers under the buttons. Values: lib/numbers.ts. */
    numbers: [
      { value: N.webPartsAndExtensions, text: "Webparts & Erweiterungen" },
      { value: N.internalApps, text: "interne Apps gebaut" },
      { value: `${N.firstVersionDays} Tage`, text: "bis zur ersten Version" },
    ],
    team: {
      listLabel: "Das Team",
      line: "Ihr Team · Berlin · Kairo",
      members: [
        { slug: "mohamed-tamer", hub: "cairo" as const, name: "Mohamed Tamer", role: "Frontend Lead" },
        { slug: "abdelrahman-elkhateeb", hub: "cairo" as const, name: "Abdelrahman Elkhateeb", role: "Frontend Engineer" },
        { slug: "ahmed-yehia", hub: "cairo" as const, name: "Ahmed Yehia", role: "Backend & DevOps" },
        { slug: "adam-nafie", hub: "berlin" as const, name: "Adam Nafie", role: "Kundenbetreuung & Partnerschaften" },
      ],
    },
  },

  /**
   * Services: one card per kind of work, each with a coded mockup of a real
   * project, rebuilt with example data (no client names, no real people).
   * `rows[0]` and `rows[1]` are linked from blog posts (`service:` in
   * content/blog) — keep that order. `labels` are the callouts on the mockup,
   * in the order the component pins them. The one number here is from real
   * sprint data — add none.
   */
  servicesSection: {
    title: "Was wir bauen – und welches Problem es löst",
    intro: "Drei Beispiele aus echten Projekten, nachgebaut mit Beispieldaten.",
    caption: "Nachbau · Beispieldaten",
    result: "Ergebnis",
    more: { label: "Nicht sicher, was passt? Schicken Sie uns Ihre Skizze.", subject: "Projektidee" },
    rows: [
      {
        title: "SharePoint-Webparts",
        problem: "„Unser Intranet ist unübersichtlich und veraltet.“",
        text: "Webparts, die sich in Ihre bestehenden SharePoint-Seiten einfügen und Ihre Listen live zeigen.",
        result: `${N.webPartsAndExtensions} Webparts und Erweiterungen für eine Organisation, meist ${N.webPartDays} Tage pro Webpart.`,
        labels: ["Filter nach Bereich", "Vier Wochen im Blick", "Live aus SharePoint"],
        summary:
          "Nachbau eines Kalender-Webparts im Intranet: ein Filter nach Bereich, vier Wochen mit markierten Terminen und daneben die nächsten Termine aus einer SharePoint-Liste.",
      },
      {
        title: "Interne Apps",
        problem: "„Das läuft bei uns noch über Papier, Excel und E-Mail.“",
        text: "Kleine, fokussierte Apps nach Ihrer Skizze – für Anträge, Onboarding oder den Redaktionsplan.",
        result: `Erste Version in ${N.firstVersionDays} Tagen, mit Microsoft-Login und Rechten nach Gruppen.`,
        labels: ["Login mit Microsoft", "Daten in SharePoint", "Status auf einen Blick"],
        summary:
          "Nachbau eines Redaktionsplans: angemeldet mit Microsoft, eine Woche mit einer Zeile je Kanal, jeder Beitrag mit Bereich, Status und Redakteurin.",
      },
      {
        title: "Websites & Web-Apps",
        problem: "„Unsere Website ist langsam oder wirkt veraltet.“",
        text: "Schnelle Websites und Produktseiten, gebaut, um bei Google gefunden zu werden.",
        result: "Eine Seite, die sofort sagt, was Sie anbieten – auf dem Handy wie am Schreibtisch.",
        labels: ["Klare Botschaft", "Produkt statt Stockfoto", "Ein nächster Schritt"],
        summary:
          "Nachbau der Startseite von NVRMiss: eine Überschrift, ein Button für den Beta-Zugang und kleine Einblicke ins Produkt – Anrufe, Erinnerungen, Kalender.",
      },
    ],
    /** Mockup 01: the SPFx calendar web part. Day numbers and dots are in the component. */
    calendar: {
      site: "Intranet",
      page: "Startseite",
      search: "Suchen",
      title: "Termine",
      filterLabel: "Bereich",
      filter: "Alle Bereiche",
      range: "Okt. – Nov. 2026",
      weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      place: "Ort",
      events: [
        { date: "22.10.", title: "Teamtag Verwaltung", time: "09:00 – 12:00", area: "Verwaltung", place: "Raum 2.14" },
        { date: "23.10.", title: "Schulung neues Produkt", time: "13:30 – 15:00", area: "Vertrieb", place: "Raum 1.03" },
        { date: "27.10.", title: "Erste-Hilfe-Kurs", time: "Ganztägig", area: "Produktion", place: "Halle 2" },
      ],
    },
    /** Mockup 02: the editorial planner. `channel` and `day` index the lists, `status` indexes `statuses`. */
    planner: {
      app: "Redaktionsplan",
      login: "Microsoft",
      initials: "NS",
      today: "Heute",
      range: "19.–23. Okt. 2026",
      add: "Beitrag planen",
      days: ["Mo 19.", "Di 20.", "Mi 21.", "Do 22.", "Fr 23."],
      channels: ["Intranet", "LinkedIn", "Instagram", "Newsletter"],
      statuses: ["Geplant", "Entwurf", "Veröffentlicht"],
      entries: [
        { channel: 0, day: 0, title: "Tag der offenen Tür", area: "Vertrieb", status: 2, editor: "Paul W." },
        { channel: 0, day: 3, title: "Erste-Hilfe-Kurs", area: "Produktion", status: 0, editor: "Paul W." },
        { channel: 1, day: 1, title: "Neuer Standort eröffnet", area: "Vertrieb", status: 2, editor: "Tom R." },
        { channel: 1, day: 3, title: "Wir suchen Verstärkung", area: "Personal", status: 1, editor: "Nora S." },
        { channel: 2, day: 0, title: "Ein Tag in Halle 2", area: "Produktion", status: 2, editor: "Tom R." },
        { channel: 2, day: 2, title: "Ausbildung in 60 Sekunden", area: "Personal", status: 1, editor: "Paul W." },
        { channel: 3, day: 4, title: "Newsletter Oktober", area: "Verwaltung", status: 0, editor: "Nora S." },
      ],
    },
    /** Mockup 03: the NVRMiss home page, in our German rendering. */
    website: {
      brand: "NVRMiss",
      nav: ["Funktionen", "Ablauf", "Preise", "FAQ"],
      demo: "Demo anfragen",
      badge: "Bald verfügbar · Offene Beta",
      headline: ["Kein Anruf verpasst.", "Kein Auftrag verpasst."],
      lead: "Nimmt Anrufe rund um die Uhr an, prüft die Anfrage und bucht den Termin – während Sie arbeiten.",
      cta: "Beta-Zugang sichern",
      secondary: "Demo ansehen",
      fine: "Ohne Kreditkarte · in Minuten eingerichtet",
      calls: {
        title: "Anrufe heute",
        rows: [
          { text: "Wasserschaden Bad", status: "Gebucht" },
          { text: "Angebot Heizung", status: "Rückruf" },
        ],
      },
      reminder: { title: "Erinnerung", text: "Wartung Klimaanlage", time: "14:30 – 15:30" },
      sync: { title: "Kalender-Sync", text: "Google · Outlook" },
    },
  },

  /**
   * The intranet offer, our flagship: old SharePoint web parts redesigned, an
   * admin app for news, data stays in the client's Microsoft 365. Mockups are
   * example data: no client, no real people, and no name, department or text
   * taken from a client project. The CTA is the hero's free small task, with
   * the same subject plus „Intranet“: one offer, not two.
   */
  intranetSection: {
    title: "Ihr Intranet, neu gedacht",
    intro: "Viele SharePoint-Intranets wirken veraltet und sind im Alltag mühsam zu bedienen.",
    caption: "Beispiel · Beispieldaten",
    /** The three posts on the news page, before and after, and on the live intranet under the new one. */
    news: [
      {
        title: "Neue Kantine ab 2. November",
        area: "Verwaltung",
        date: "21.10.2026",
        by: "Kommunikation",
        teaser: "Mittagessen gibt es dann von 11:30 bis 14:00 Uhr. Die Speisekarte steht jede Woche hier im Intranet.",
      },
      {
        title: "Erste-Hilfe-Kurse: neue Termine",
        area: "Produktion",
        date: "19.10.2026",
        by: "Arbeitsschutz",
        teaser: "Für November und Dezember gibt es neue Termine. Die Anmeldung läuft über Ihre Leitung.",
      },
      {
        title: "Mobiles Arbeiten: Was sich ändert",
        area: "Personal",
        date: "15.10.2026",
        by: "Personalabteilung",
        teaser: "Ab Januar gilt eine neue Vereinbarung. Die wichtigsten Punkte haben wir kurz zusammengefasst.",
      },
    ],
    compare: {
      before: "Vorher",
      after: "Nachher",
      control: "Vorher und Nachher vergleichen",
      hint: "Zum Vergleichen ziehen",
      summary:
        "Beispiel: dieselbe News-Seite zweimal. Vorher ein klassisches SharePoint-Intranet mit grauer Leiste, Linkliste und kleiner Tabelle, nachher unser Design mit Bereichsfilter und großen Karten.",
    },
    /** The „before“: generic classic SharePoint, no Microsoft names or marks. */
    classic: {
      site: "Intranet",
      suite: ["Websites", "Dokumente"],
      tabs: ["Durchsuchen", "Seite"],
      actions: ["Freigeben", "Folgen", "Bearbeiten"],
      breadcrumb: "Startseite › Neuigkeiten",
      nav: ["Startseite", "Neuigkeiten", "Dokumente", "Termine", "Kontakte", "Websiteinhalte"],
      heading: "Neuigkeiten",
      add: "Neues Element",
      columns: ["Titel", "Geändert", "Geändert von"],
    },
    modern: {
      site: "Intranet",
      nav: ["Start", "Aktuelles", "Termine", "Team"],
      search: "Suchen",
      heading: "Aktuelles",
      filters: ["Alle", "Verwaltung", "Produktion", "Personal"],
      read: "Weiterlesen",
      more: "Alle News",
    },
    /** Staff publish a post in the admin; it appears on the intranet next to it. */
    admin: {
      title: "So pflegt Ihr Team die News",
      app: "News-App",
      login: "Microsoft",
      initials: "TR",
      heading: "Beitrag bearbeiten",
      draft: "Entwurf",
      published: "Veröffentlicht",
      fields: { area: "Bereich", title: "Titel", teaser: "Teaser", date: "Datum" },
      post: {
        title: "Grippeimpfung im Haus ab 3. November",
        area: "Personal",
        date: "23.10.2026",
        by: "Personalabteilung",
        teaser: "Der Betriebsarzt impft an drei Tagen im Haus. Bitte melden Sie sich bis zum 30. Oktober an.",
      },
      save: "Als Entwurf speichern",
      publish: "Veröffentlichen",
      done: "Jetzt im Intranet sichtbar",
      page: "Startseite",
      fresh: "Neu",
      summary:
        "Beispiel: Eine Mitarbeiterin bearbeitet in unserer News-App einen News-Beitrag und veröffentlicht ihn. Daneben erscheint er oben auf der Startseite des Intranets.",
    },
    trust: [
      { title: "Bleibt in Ihrem Microsoft 365", text: "Beiträge, Termine und Seiten liegen weiter in Ihren SharePoint-Listen." },
      { title: "Gleicher Login, gleiche Rechte", text: "Ihr Team meldet sich mit dem Microsoft-Konto an. Wer was bearbeiten darf, regeln Ihre Gruppen." },
      { title: "Keine Migration nötig", text: "Ihre Inhalte bleiben, wo sie sind. Wir erneuern die Oberfläche." },
    ],
    /** The steps are on the web parts service page; this id is the link target. */
    stepsId: "ablauf",
    stepsTitle: "So läuft es ab",
    stepsIntro:
      "Das erste Webpart gestalten wir kostenlos neu, in bis zu 3 Tagen. Gefällt es Ihnen, erneuern wir Schritt für Schritt Ihr ganzes Intranet.",
    steps: [
      { title: "Skizze oder Screenshot", text: "Ein Bild vom alten Webpart oder ein Foto vom Whiteboard genügt für den Anfang." },
      { title: "Schätzung", text: "Vor dem Start bekommen Sie eine Schätzung. Danach entscheiden Sie." },
      {
        title: "Bauen und testen",
        text: `Ein neues Webpart braucht meist ${N.webPartHours} Stunden. Getestet wird mit Ihren echten Inhalten und Rechten.`,
      },
      {
        title: "Freigeben und einfügen",
        text: "Jemand mit Admin-Rechten gibt das Paket im App-Katalog frei. Danach fügt Ihre Redaktion das Webpart auf jeder Seite ein.",
      },
    ],
    cta: "Webpart kostenlos neu gestalten lassen",
    fine: "Ihre kleine Gratis-Aufgabe · 1 pro Kunde · in bis zu 3 Tagen",
    subject: "Kleine Aufgabe gratis – Intranet",
    body: "Hallo Coditu,\n\nbitte gestalten Sie dieses Webpart kostenlos neu (Screenshot im Anhang).\n\nWas uns daran stört:\n\n",
  },

  /**
   * The Baukasten: our flagship offer, the last part of „Was wir bauen“ (docs/02-POSITIONING.md "Baukasten
   * permissions" — full anonymised description cleared by the team). The
   * client stays anonymous — no name, no logo — per docs/00-CONTEXT.md rule
   * 5 (the EVIM mark is third-party and does not go on the public site
   * without their written permission). "6+ apps" and the four app types are
   * real, from docs/02-POSITIONING.md; add nothing beyond them.
   */
  baukastenSection: {
    title: "Der Baukasten",
    intro:
      "Unser Flaggschiff: eine Bibliothek aus Bausteinen für Ihr Microsoft 365 – in Ihrem Design, mit Ihrem Login, auf Ihrem Server.",
    points: [
      {
        title: "Bausteine, die zusammenpassen",
        text: "React-Komponenten in Ihrem Design, die sich wie Bausteine zusammenstecken lassen – ein Formular, eine Freigabe, ein Dashboard.",
      },
      {
        title: "Anmeldung mit Microsoft Entra",
        text: "Jede Person meldet sich mit ihrem Microsoft-Konto an und sieht nur, was ihre Rechte erlauben.",
      },
      {
        title: "Auf Ihrem eigenen Server",
        text: "Läuft auf Ihrer Intranet-Domain. Ihre Daten verlassen Ihr System nicht.",
      },
      {
        title: "Für Anträge, Freigaben und mehr",
        text: "Formulare, Freigaben, Dashboards und Verzeichnisse – aus denselben Bausteinen zusammengesetzt.",
      },
    ],
    proof: {
      text: `${N.internalApps} interne Apps für eine Organisation in Deutschland gebaut`,
      types: ["Anträge", "Onboarding", "News", "Redaktionsplan"],
    },
  },

  /**
   * How we work: an example board, then the four steps. The board is example
   * data, marked „Beispiel“. Columns in order: Skizze, In Arbeit (active),
   * Review, Live (done). The weekly-sprint proof lives here, not in Services.
   */
  processSection: {
    title: "So arbeiten wir – und Sie sehen jeden Schritt",
    intro:
      "Jede Aufgabe steht auf einem gemeinsamen Board. Sie sehen, was gerade entsteht, was auf Ihr Feedback wartet und was live ist.",
    board: {
      label: "Projektboard",
      example: "Beispiel",
      footer: ["Alle Angaben beispielhaft", "Ansicht für Kunden · nur lesen"],
      columns: [
        {
          name: "Skizze",
          tasks: [
            { title: "Redaktionsplan", tag: "App", who: "Adam Nafie" },
            { title: "Feld „Kostenstelle“ im Antrag", tag: "Änderung", who: "Ahmed Yehia" },
          ],
        },
        {
          name: "In Arbeit",
          tasks: [{ title: "Onboarding-Checkliste", tag: "App", who: "Abdelrahman Elkhateeb" }],
        },
        {
          name: "Review",
          tasks: [
            { title: "Neuer Link in der Hauptnavigation", tag: "Webpart", who: "Mohamed Tamer" },
            { title: "Banner auf der Startseite", tag: "Webpart", who: "Mohamed Tamer" },
          ],
        },
        {
          name: "Live",
          tasks: [{ title: "Intranet-News mit Freigabe", tag: "Webpart", who: "Abdelrahman Elkhateeb" }],
        },
      ],
    },
    proofLabel: "Aus der Praxis",
    steps: [
      {
        title: "Skizze & Gespräch",
        text: "Sie schicken uns eine Skizze, ein Foto oder ein paar Sätze. Im Gespräch klären wir, was die App können muss.",
      },
      {
        title: `Erste Version in ${N.firstVersionDays} Tagen`,
        text: `Zuerst bekommen Sie etwas zum Anklicken. Eine erste App-Version braucht bei uns etwa ${N.firstAppHours} Stunden Arbeit.`,
      },
      {
        title: "Wöchentlicher Sprint & Feedback",
        text: "Jede Woche zeigen wir, was fertig ist, und Sie sagen, was sich ändern soll. Das Board zeigt, woran wir gerade arbeiten.",
        proof: "Seit fast einem Jahr wöchentliche Sprints mit demselben Kunden",
      },
      {
        title: "Livegang & Wartung",
        text: "Wenn alles passt, geht die App live. Danach bleiben wir ansprechbar – für Änderungen und Wartung, wenn Sie sie brauchen.",
      },
    ],
  },

  /**
   * Our projects on the home page: up to three cards, key fact first, then two
   * smaller projects. Only facts already public on this site and no links until
   * the client has approved the project pages.
   */
  referenceSection: {
    title: "Aus unseren Projekten",
    intro:
      "Für eine Organisation in Deutschland bauen und betreuen wir das SharePoint-Intranet. Seit fast einem Jahr, in wöchentlichen Sprints.",
    cards: [
      {
        kind: "SharePoint-Intranet",
        fact: `${N.webPartsAndExtensions} Webparts & Erweiterungen`,
        text: "Bausteine für News, Navigation, Suche, Personen und Umfragen.",
      },
      {
        project: "news" as const,
        kind: "News-App",
        fact: "Schreiben, veröffentlichen, im Intranet sehen",
        text: "Eine App für die Redaktion, mit Entwurf, Bereich und Microsoft-Login.",
      },
      {
        project: "editorial" as const,
        kind: "Redaktionsplan",
        fact: "Alle Kanäle einer Woche auf einen Blick",
        text: "Jeder Beitrag zeigt Bereich, Status und die zuständige Person.",
      },
      /** Not a delivered client project: keep the word „Prototyp“. */
      {
        project: "onboarding" as const,
        kind: "Onboarding · Prototyp",
        fact: "Eine Checkliste für jede neue Person",
        text: "Ein Prototyp mit Beispieldaten: Aufgaben, zuständiges Team und Stand.",
      },
    ],
    /** Shown on a card once its project page is approved (lib/projects.ts). */
    cardLink: "Projekt ansehen",
    moreTitle: "Weitere Projekte",
    /**
     * Real projects, public/work/thumbs/<slug>.webp. `line` says only what the
     * screenshot shows.
     * TODO(team): NVRMiss — stack, public link and status (live or beta) are
     * not written down anywhere. Add them once confirmed.
     * TODO(team): Nile Atelier — docs/00-CONTEXT.md calls it a "partner portal"
     * (partner onboarding, document routing), but the screenshot is a fashion
     * label's website. Confirm which, plus stack and public link.
     */
    projects: [
      {
        slug: "nvrmiss",
        name: "NVRMiss",
        kind: "Produktseite",
        line: "Produktseite für eine B2B-Software für Servicebetriebe: Funktionen, Ablauf, Preise, FAQ.",
        alt: "Startseite von NVRMiss",
      },
      {
        slug: "nile-atelier",
        name: "Nile Atelier",
        kind: "Website",
        line: "Website für eine ägyptische Modemarke, mit Kollektion und Journal.",
        alt: "Startseite von Nile Atelier",
      },
    ],
  },

  /**
   * The intranet project in full, on the web parts service page. The client
   * stays anonymous — no name, no logo, no screenshot of theirs. Every number is
   * real data from that project; add none. The page drawing is our own,
   * marked „Beispiel“, and shows kinds of web parts, not the client's content.
   */
  intranetProject: {
    title: "Ein Intranet, Woche für Woche gebaut",
    intro:
      "Für eine Organisation in Deutschland bauen und betreuen wir das SharePoint-Intranet. Seit fast einem Jahr, in wöchentlichen Sprints.",
    titleBlock: [
      { label: "Kunde", value: "Eine Organisation in Deutschland" },
      { label: "Projekt", value: "SharePoint-Intranet" },
      { label: "Zeitraum", value: "Fast ein Jahr · wöchentliche Sprints" },
    ],
    footer: ["Kunde anonym", "Abbildung beispielhaft"],
    facts: [
      { value: N.webPartsAndExtensions, text: "Webparts und Erweiterungen für eine Organisation" },
      { value: `${N.webPartHours} Std.`, text: `für ein neues Webpart, meist ${N.webPartDays} Tage` },
      { value: `${N.firstAppHours} Std.`, text: "für die erste Version einer internen App" },
      { value: `≤ ${N.changeHours} Std.`, text: "für die meisten Änderungswünsche" },
    ],
    built: [
      {
        title: "Webparts",
        text: "Bausteine, aus denen sich die Seiten des Intranets zusammensetzen.",
        items: ["News & Kommunikation", "Navigation & Suche", "Personen & Organigramm", "Seitenaufbau", "Medien & Umfragen"],
      },
      {
        title: "Interne Apps",
        text: "Eigenständige Apps im Intranet – für die Redaktion und für neue Kolleginnen und Kollegen.",
        items: ["News-Editor", "Redaktionsplan", "Onboarding"],
      },
    ],
    /** Our own drawing of an intranet home page built from web parts. */
    page: {
      example: "Beispiel",
      caption: "Beispiel: eine Intranet-Startseite aus Webparts. Eigene Darstellung, keine Kundendaten.",
      parts: {
        nav: "Hauptnavigation",
        news: "Aktuelles",
        links: "Schnellzugriff",
        people: "Jubiläen",
        events: "Kalender",
      },
    },
  },

  /**
   * A client's own words (components/site/testimonial.tsx). Stays `null`, and the
   * home page shows nothing, until there is a real quote the client approved.
   * `from` never names the client, e.g. „Projektleitung, eine Organisation in Deutschland“.
   */
  testimonial: null as { quote: string; from: string } | null,

  /**
   * Project pages (app/[lang]/projects/[slug]), hidden until the client approves
   * them — see lib/projects.ts. Anonymous on purpose: no client, no real app
   * names, departments or texts, no data from the project. What the apps do is
   * what the blog already says about these kinds of app. `results` stays empty
   * until there are measured, approved figures.
   */
  projectPages: {
    labels: {
      field: "Bereich",
      time: "Zeitrahmen",
      tools: "Werkzeuge",
      problem: "Das Problem",
      solution: "Die Lösung",
      example: "Anonymisiert · Abbildungen mit Beispieldaten",
      next: "Haben Sie einen ähnlichen Ablauf?",
    },
    news: {
      slug: "intranet-news-app",
      meta: {
        title: "News-App für das Intranet",
        description: "Eine kleine App, mit der eine Redaktion Intranet-News schreibt, als Entwurf speichert und veröffentlicht.",
      },
      title: "News schreiben und im Intranet veröffentlichen",
      intro: "Eine kleine App, mit der eine Redaktion ihre Intranet-News selbst pflegt.",
      field: "Interne Kommunikation",
      time: `Erste Version in ${N.firstVersionDays} Tagen`,
      tools: "React · Microsoft-Login · SharePoint",
      problem:
        "In vielen Organisationen schreibt nur die Kommunikation die Intranet-News. Beiträge kommen per E-Mail dort an. Das wird schnell zum Engpass.",
      solution:
        "In der App legt die Redaktion einen Beitrag an, speichert ihn als Entwurf und veröffentlicht ihn. Danach steht er oben auf der Startseite des Intranets.",
      points: [
        "Entwurf und Veröffentlichung sind getrennt.",
        "Angemeldet wird mit dem Microsoft-Konto. Rechte kommen aus Ihren Gruppen.",
        "Die Beiträge liegen in SharePoint-Listen.",
      ],
      results: [] as ClientResult[],
    },
    editorial: {
      slug: "redaktionsplan-app",
      meta: {
        title: "Redaktionsplan als App",
        description: "Eine App, die zeigt, was diese Woche auf welchem Kanal erscheint und wer daran arbeitet.",
      },
      title: "Ein Redaktionsplan für alle Kanäle",
      intro: "Eine App, die zeigt, was diese Woche erscheint und wer daran arbeitet.",
      field: "Redaktion & Kommunikation",
      time: `Erste Version in ${N.firstVersionDays} Tagen`,
      tools: "React · Microsoft-Login · SharePoint",
      problem:
        "Themen werden oft per E-Mail geplant oder in einer Excel-Datei, die gerade jemand anderes geöffnet hat. Wer den Stand wissen will, muss fragen.",
      solution: "Der Redaktionsplan sammelt alle Themen an einem Ort: eine Woche, eine Zeile je Kanal.",
      points: [
        "Jeder Beitrag zeigt Bereich, Status und die zuständige Person.",
        "Die Woche lässt sich nach Status filtern.",
        "Angemeldet wird mit Microsoft, die Daten liegen in SharePoint.",
      ],
      results: [] as ClientResult[],
    },
    /** A prototype, not a client project: say so, and promise no client use. */
    onboarding: {
      slug: "onboarding-checkliste",
      meta: {
        title: "Onboarding-Checkliste als App",
        description: "Ein Prototyp: eine Checkliste für jede neue Person, mit Startdatum, Team und Ansprechperson.",
      },
      title: "Eine Checkliste für jeden neuen Start",
      intro: "Ein Prototyp mit Beispieldaten: Alle Beteiligten sehen, was für eine neue Person schon erledigt ist.",
      field: "Personal & Teams",
      time: "Prototyp",
      tools: "React-Bausteine",
      problem:
        "Neue Kolleginnen und Kollegen wissen am ersten Tag oft nicht, was auf sie zukommt. Und im Team weiß niemand genau, was schon erledigt ist.",
      solution: "Die App legt für jede neue Person eine Liste an: mit Startdatum, Team und Ansprechperson.",
      points: [
        "Alle Beteiligten sehen, was offen ist.",
        "Jede Aufgabe zeigt, welches Team sie erledigt.",
        "Niemand muss nachfragen, ob der Laptop bestellt wurde.",
      ],
      results: [] as ClientResult[],
    },
    onboardingMock: {
      app: "Onboarding",
      person: "Nora S.",
      start: "Start am 2. November · Vertrieb · Ansprechperson Paul W.",
      progress: "3 von 5 erledigt",
      done: "Erledigt",
      open: "Offen",
      tasks: [
        { title: "Laptop bestellen", team: "IT", done: true },
        { title: "Zugänge einrichten", team: "IT", done: true },
        { title: "Arbeitsplatz vorbereiten", team: "Vertrieb", done: true },
        { title: "Rundgang planen", team: "Personal", done: false },
        { title: "Erste Woche besprechen", team: "Vertrieb", done: false },
      ],
      summary:
        "Beispiel: die Onboarding-Checkliste einer neuen Kollegin. Drei von fünf Aufgaben sind erledigt, jede zeigt das zuständige Team.",
    },
  },

  /** Labels for confirmed client results (components/site/client-results.tsx). */
  clientResults: {
    title: "Ergebnisse",
    before: "Vorher",
    after: "Nachher",
    method: "So haben wir gerechnet",
  },

  /**
   * Security & data: `short` and `more` are the block on the home page, the rest
   * is its own page (`pages.security`): four confirmed points and our own
   * drawing of where the work lives. See docs/02-POSITIONING.md "DSGVO and security claims" for
   * what is confirmed. A fifth point was cut rather than published
   * unconfirmed — add it back once the team confirms it.
   */
  securitySection: {
    title: "Was mit Ihren Daten passiert",
    intro: "Wie wir mit Ihren Daten, Ihren Zugängen und Ihrem Code umgehen.",
    meta: {
      title: "Daten & Sicherheit",
      description: "Wo Ihre Daten liegen, wer Zugriff hat und wem der Code gehört, wenn Coditu in Ihrem Microsoft 365 baut.",
    },
    short: [
      "Ihre Daten bleiben in Ihrem Microsoft 365.",
      "Wer was sehen darf, regeln Ihre eigenen Gruppen.",
      "Code und Dokumentation bekommen Sie.",
    ],
    more: "Alles zu Daten und Sicherheit",
    cta: "Anfrage senden",
    points: [
      {
        title: "Ihre Daten bleiben in Ihrem System",
        text: "Wir bauen direkt in Ihrem Microsoft 365 und SharePoint. Ihre Daten liegen bei Microsoft, nicht bei uns – wir haben keine eigenen Server dafür.",
      },
      {
        title: "Rechte bleiben in Ihrer Hand",
        text: "Sie geben uns Zugriff auf Ihr Microsoft 365. Wer was sehen und bearbeiten darf, regeln Ihre eigenen Berechtigungsgruppen.",
      },
      {
        title: "Saubere Übergabe",
        text: "Sie bekommen den Code, die Dokumentation und die volle Kontrolle. Sie sind nicht an uns gebunden.",
      },
      {
        title: "Keine Passwörter im Code",
        text: "Schlüssel und Passwörter liegen in einem eigenen, geschützten Speicher – nie im Code und nie im Chat.",
      },
    ],
    /** Our own drawing: the web parts and apps sit inside the client's tenant. */
    tenant: {
      example: "Beispiel",
      tenant: "Ihr Microsoft 365",
      site: "SharePoint Online",
      parts: ["Webparts", "Interne Apps"],
      us: "Coditu",
      build: "Umsetzung",
      caption: "Beispiel: Webparts und Apps laufen in Ihrem SharePoint. Eigene Darstellung.",
    },
  },

  /**
   * Keyword landing pages (app/[lang]/services/[slug]/page.tsx) —
   * docs/02-POSITIONING.md "Search" phase 2, from the playbook's move #7:
   * "one landing page each for terms like 'SPFx Entwickler' and
   * 'SharePoint Webparts entwickeln lassen'". `slug` is per language, on
   * purpose a real localized URL segment — the keyword IS the point here.
   * Every fact repeats what's already published elsewhere (servicesSection,
   * referenceSection) — invent nothing new for SEO's sake. No price figures:
   * see "Prices" in docs/02-POSITIONING.md for why the site states only that
   * rates are below the German market average, never a number.
   * Add a new key here, its slug in both files, and its entry in
   * `lib/landing-pages.ts`'s registry, to add a page.
   */
  landingPages: {
    /** On the web parts page. The same web parts the blog lists, plus the calendar from the services. */
    examples: {
      title: "Was ein Webpart sein kann",
      intro: "Solche Bausteine haben wir für eine Organisation in Deutschland gebaut. Den Kalender können Sie hier ausprobieren.",
      items: [
        { title: "Hauptnavigation", text: "Alle wichtigen Seiten in einem Menü." },
        { title: "News-Übersicht", text: "Neue Beiträge mit Bereich und Datum." },
        { title: "Kalender", text: "Termine aus Ihren Listen, nach Bereich gefiltert." },
        { title: "Organigramm", text: "Zeigt, wer zu welchem Team gehört." },
        { title: "Personenverzeichnis", text: "Kolleginnen und Kollegen suchen und finden." },
        { title: "Jubiläen", text: "Zeigt, wer ein Jubiläum feiert." },
        { title: "Umfragen", text: "Eine kurze Frage, direkt im Intranet beantwortet." },
        { title: "Video-Karussell", text: "Mehrere Videos in einem Baustein." },
      ],
    },
    sharepointWebparts: {
      slug: "sharepoint-webparts-entwickeln-lassen",
      meta: {
        title: "SharePoint-Webparts entwickeln lassen",
        description:
          `SharePoint- und SPFx-Webparts für Ihr Intranet, in Ihrem Design, live aus Ihren SharePoint-Listen. Meist ${N.webPartDays} Tage pro Webpart, zu Sätzen unter dem deutschen Marktdurchschnitt.`,
      },
      title: "SharePoint-Webparts entwickeln lassen",
      intro:
        "Veraltete oder starre Webparts in Ihrem Intranet? Wir gestalten sie neu – in Ihrem Design, live aus Ihren bestehenden SharePoint-Listen.",
      points: [
        {
          title: "In Ihrem Design",
          text: "Kein Standard-Layout. Jedes Webpart wird nach Ihrer Marke und Ihrem Intranet gestaltet.",
        },
        {
          title: "Live aus SharePoint",
          text: "Keine Kopie der Daten. Ihre Listen bleiben die Quelle, das Webpart zeigt sie nur neu an.",
        },
        {
          title: `Meist ${N.webPartDays} Tage`,
          text: "Ein einzelnes Webpart braucht selten länger – siehe die Zahlen unten, aus einem echten Projekt.",
        },
      ],
      proofLabel: "Aus einem echten Projekt",
      priceLine: "Der Preis richtet sich nach dem Aufwand – unsere Sätze liegen unter dem deutschen Marktdurchschnitt.",
      cta: "Webpart kostenlos neu gestalten lassen",
      subject: "Kleine Aufgabe gratis – SharePoint Webparts",
      body: "Hallo Coditu,\n\nbitte gestalten Sie dieses Webpart kostenlos neu (Screenshot im Anhang).\n\nWas uns daran stört:\n\n",
      faq: {
        title: "Fragen zu SharePoint-Webparts",
        items: [
          {
            question: "Reicht nicht ein Standard-Webpart?",
            answer: "Oft ja. Für Text, Bilder, Links und einfache News reichen die Webparts, die SharePoint mitbringt. Dann sagen wir Ihnen das. Ein eigenes Webpart lohnt sich, wenn die Einstellungen nicht mehr reichen.",
          },
          {
            question: "Brauchen wir eine zusätzliche Microsoft-Lizenz?",
            answer: "Nein. Die Webparts laufen in Ihrem bestehenden SharePoint Online. Weitere Kosten entstehen nur, wenn ein Webpart einen externen Dienst nutzt.",
          },
          {
            question: "Wovon hängt der Aufwand ab?",
            answer: "Vor allem von den Daten, den Einstellungen, der Gestaltung, der Bedienung, den Rechten und der Zahl der Sprachen. Inhalte aus einer Liste zu zeigen, geht schneller als mehrere Quellen zu verbinden.",
          },
          {
            question: "Was müssen wir bei uns vorbereiten?",
            answer: "Eine Skizze oder einen Screenshot. Und jemanden mit Admin-Rechten, der das fertige Paket im App-Katalog Ihres SharePoint freigibt.",
          },
          {
            question: "Geht das auch mit SharePoint Server im eigenen Rechenzentrum?",
            answer: "Unsere Webparts bauen wir für SharePoint Online. Wenn Sie SharePoint Server selbst betreiben, sprechen Sie uns bitte zuerst an.",
          },
        ],
      },
    },
    spfxDeveloper: {
      slug: "spfx-entwickler",
      meta: {
        title: "SPFx-Entwickler",
        description:
          "SPFx-Entwicklung für SharePoint und Microsoft 365: ein Team, keine Subunternehmer, wöchentliche Sprints, zu Sätzen unter dem deutschen Marktdurchschnitt.",
      },
      title: "SPFx-Entwickler",
      intro:
        "Auf der Suche nach SPFx-Entwicklung für Ihr SharePoint? Wir übernehmen Konzept, Umsetzung und Betrieb – als ein Team, nicht als Subunternehmer.",
      points: [
        {
          title: "Ein Team, keine Subunternehmer",
          text: "Dieselben Leute von der ersten Skizze bis zum Betrieb danach. Nichts wird weitergereicht.",
        },
        {
          title: "Wöchentliche Sprints",
          text: "Jede Woche zeigen wir, was fertig ist, auf einem gemeinsamen Board. Sie sagen, was sich ändern soll.",
        },
        {
          title: "Mit den Rechten der Person",
          text: "Ein SPFx-Webpart läuft direkt auf Ihrer SharePoint-Seite. Es zeigt nur, was die angemeldete Person sehen darf.",
        },
      ],
      proofLabel: "Aus einem echten Projekt",
      priceLine: "Wir rechnen nach Aufwand ab – stundenweise oder zum Festpreis je Webpart oder Projekt, zu Sätzen unter dem deutschen Marktdurchschnitt.",
      cta: "Kleine Aufgabe gratis sichern",
      subject: "Kleine Aufgabe gratis – SPFx",
      body: "Hallo Coditu,\n\nunsere kleine Aufgabe (ein Screen oder eine Funktion):\n\n\nWo sie laufen soll (z. B. SharePoint):\n",
      faq: {
        title: "Fragen zu SPFx",
        items: [
          {
            question: "Was ist SPFx?",
            answer: "SPFx steht für SharePoint Framework. Damit baut man eigene Webparts für SharePoint Online. Es ist das Entwicklungsmodell von Microsoft.",
          },
          {
            question: "Wann lohnt sich eine eigene Entwicklung?",
            answer: "Wenn Daten an mehreren Orten liegen, wenn eigene Filter oder Freigaben nötig sind oder wenn dieselbe Lösung auf vielen Seiten gebraucht wird.",
          },
          {
            question: "Welche Wartung braucht ein SPFx-Webpart?",
            answer: "Microsoft entwickelt SPFx weiter. Ein eigenes Webpart sollte deshalb von Zeit zu Zeit auf eine neue Version gebracht werden. Auch die Barrierefreiheit muss mitgebaut und geprüft werden.",
          },
        ],
      },
    },
    berlin: {
      slug: "sharepoint-entwicklung-berlin",
      meta: {
        title: "SharePoint-Entwicklung Berlin",
        description: "SharePoint- und SPFx-Entwicklung mit festem Ansprechpartner in Berlin. Wöchentliche Sprints, zu Sätzen unter dem deutschen Marktdurchschnitt.",
      },
      title: "SharePoint-Entwicklung Berlin",
      intro:
        "SharePoint- und SPFx-Entwicklung mit einem festen Kontakt in Berlin. Entwickelt wird in Kairo, von unserem eigenen Team.",
      points: [
        {
          title: "Ansprechpartner in Berlin",
          text: "Adam Nafie ist Ihr fester Kontakt, vom ersten Gespräch bis nach dem Start.",
        },
        {
          title: "Deutsch oder Englisch",
          text: "Gespräche führen wir in der Sprache, die Ihnen lieber ist.",
        },
        {
          title: "Höchstens eine Stunde Unterschied",
          text: "Berlin und Kairo liegen zeitlich nah beieinander. Das macht kurze Rückfragen einfach.",
        },
      ],
      proofLabel: "Aus einem echten Projekt",
      priceLine: "Sie bekommen vor dem Start eine Schätzung. Unsere Sätze liegen unter dem deutschen Marktdurchschnitt.",
      cta: "Kleine Aufgabe gratis sichern",
      subject: "Kleine Aufgabe gratis – Berlin",
      body: "Hallo Coditu,\n\nunsere kleine Aufgabe (ein Screen oder eine Funktion):\n\n\nWo sie laufen soll (z. B. SharePoint):\n",
      faq: {
        title: "Fragen aus Berlin",
        items: [
          {
            question: "Wer entwickelt unsere Lösung?",
            answer: "Unser eigenes Team in Kairo. Wir geben keine Arbeit an Subunternehmer weiter.",
          },
          {
            question: "Wie fangen wir an?",
            answer: "Schicken Sie uns eine Skizze, ein Foto oder ein paar Sätze. Danach klären wir im Gespräch, was Sie brauchen.",
          },
          {
            question: "Bauen Sie auch etwas anderes als SharePoint?",
            answer: "Ja. Wir bauen auch interne Apps, Websites und Frontends und betreuen sie nach dem Start.",
          },
        ],
      },
    },
    bavaria: {
      slug: "sharepoint-entwicklung-bayern",
      meta: {
        title: "SharePoint-Entwicklung Bayern",
        description:
          "SharePoint- und SPFx-Entwicklung für Unternehmen in Bayern. Projekte können über das Förderprogramm Digitalbonus.Bayern förderfähig sein. Sätze unter dem deutschen Marktdurchschnitt.",
      },
      title: "SharePoint-Entwicklung Bayern",
      intro:
        "Webparts, interne Apps und Websites für Ihr Unternehmen in Bayern. Mit einer Schätzung vor dem Start und auf Wunsch zum Festpreis.",
      points: [
        {
          title: "Förderung prüfen: Digitalbonus.Bayern",
          text: "Für kleine und mittlere Unternehmen in Bayern gibt es ein öffentliches Förderprogramm. Ob Ihr Projekt passt, entscheidet der Freistaat Bayern.",
        },
        {
          title: "Festpreis oder Stunden",
          text: "Sie wählen: ein Festpreis je Webpart oder Projekt, oder eine Abrechnung nach Stunden.",
        },
        {
          title: "Klein anfangen",
          text: `Beginnen Sie mit einem einzelnen Webpart. Ein neues braucht bei uns meist ${N.webPartHours} Stunden.`,
        },
      ],
      proofLabel: "Aus einem echten Projekt",
      priceLine: "Der Aufwand bestimmt den Preis. Im Vergleich zum deutschen Marktdurchschnitt liegen unsere Sätze darunter.",
      cta: "Kleine Aufgabe gratis sichern",
      subject: "Kleine Aufgabe gratis – Bayern",
      body: "Hallo Coditu,\n\nunsere kleine Aufgabe (ein Screen oder eine Funktion):\n\n\nWo sie laufen soll (z. B. SharePoint):\n",
      faq: {
        title: "Fragen aus Bayern",
        items: [
          {
            question: "Können wir für das Projekt eine Förderung bekommen?",
            answer: "Vielleicht. Digitalbonus.Bayern richtet sich an Unternehmen mit bis zu 249 Mitarbeitenden und läuft bis Ende 2027. Bitte prüfen Sie die aktuellen Bedingungen direkt beim Freistaat Bayern, bevor Sie ein Projekt starten.",
          },
          {
            question: "Was kostet eine Änderung nach dem Start?",
            answer: `Die meisten Änderungswünsche brauchen höchstens ${N.changeHours} Stunden Arbeit. Abgerechnet wird pro Anfrage.`,
          },
          {
            question: "Gibt es bei größeren Projekten Rabatt?",
            answer: "Ja. Dazu kommen kleine Extras. Was das für Ihr Projekt heißt, besprechen wir vor dem Start.",
          },
        ],
      },
    },
    nrw: {
      slug: "sharepoint-entwicklung-nrw",
      meta: {
        title: "SharePoint-Entwicklung Nordrhein-Westfalen",
        description: "SharePoint- und SPFx-Entwicklung für Unternehmen in Nordrhein-Westfalen. Komplett online, mit einem gemeinsamen Board und Ergebnissen jede Woche.",
      },
      title: "SharePoint-Entwicklung Nordrhein-Westfalen",
      intro:
        "SharePoint-Webparts, interne Apps und Websites für Unternehmen in Nordrhein-Westfalen. Die Zusammenarbeit läuft komplett online.",
      points: [
        {
          title: "Ohne Anfahrt",
          text: "Gespräche und Feedback laufen online. Ihr Ansprechpartner sitzt in Berlin, das Entwicklungsteam in Kairo.",
        },
        {
          title: "Ein Board für alle Beteiligten",
          text: "Jede Aufgabe steht auf einem gemeinsamen Board. Sie sehen, was entsteht und was auf Ihre Antwort wartet.",
        },
        {
          title: "Ein Baustein, viele Seiten",
          text: "Ihre Redaktion setzt ein Webpart auf jeder Seite ein und passt es über die Einstellungen an.",
        },
      ],
      proofLabel: "Aus einem echten Projekt",
      priceLine: "Abgerechnet wird nach Aufwand, zu Sätzen unter dem deutschen Marktdurchschnitt.",
      cta: "Kleine Aufgabe gratis sichern",
      subject: "Kleine Aufgabe gratis – NRW",
      body: "Hallo Coditu,\n\nunsere kleine Aufgabe (ein Screen oder eine Funktion):\n\n\nWo sie laufen soll (z. B. SharePoint):\n",
      faq: {
        title: "Fragen aus Nordrhein-Westfalen",
        items: [
          {
            question: "Wie oft sehen wir Ergebnisse?",
            answer: "Jede Woche. Wir arbeiten in wöchentlichen Sprints und zeigen Ihnen am Ende, was fertig ist.",
          },
          {
            question: "Wo liegen unsere Daten?",
            answer: "In Ihrem eigenen Microsoft 365 und SharePoint. Wir betreiben dafür keine eigenen Server.",
          },
          {
            question: "Sind wir danach an Sie gebunden?",
            answer: "Nein. Code und Dokumentation gehören Ihnen. Damit kann auch jemand anderes weiterarbeiten.",
          },
        ],
      },
    },
  },

  /**
   * FAQ. Every answer repeats what Services, How we work and Security already
   * say — no new promises. Also the FAQPage JSON-LD, so plain text only.
   * TODO(team): taking over an existing project is not written down anywhere
   * (docs/02-POSITIONING.md, "still open"). Confirm the answer, then add the
   * question back — do not guess at it meanwhile.
   */
  faqSection: {
    title: "Häufige Fragen",
    intro: "Kurze Antworten zu Kosten, Tempo, Zusammenarbeit und Ihrem Code.",
    items: [
      {
        question: "Was kostet ein Projekt?",
        answer:
          "Der Preis richtet sich nach dem Aufwand – unsere Sätze liegen deutlich unter dem deutschen Marktdurchschnitt für SharePoint-Entwicklung. Bei größeren Projekten gibt es Rabatt und kleine Extras obendrauf. Vor dem Start bekommen Sie von uns eine Schätzung.",
      },
      {
        question: "Wie schnell gibt es eine erste Version?",
        answer:
          `Ein neues Webpart braucht meist ${N.webPartDays} Tage. Auch die erste Version einer internen App steht in ${N.firstVersionDays} Tagen.`,
      },
      {
        question: "Arbeiten Sie nur mit SharePoint und Microsoft 365?",
        answer:
          "Nein. Wir bauen SharePoint-Webparts, interne Apps, Websites und Frontends – und betreuen sie nach dem Start.",
      },
      {
        question: "Wie läuft die Zusammenarbeit ab?",
        answer:
          "Wir arbeiten in wöchentlichen Sprints. Jede Woche zeigen wir, was fertig ist, und Sie sagen, was sich ändern soll. Dabei haben Sie einen festen Ansprechpartner.",
        link: { section: "process" as const, label: "So arbeiten wir" },
      },
      {
        question: "Sie sitzen in Berlin und Kairo. Wie funktioniert das?",
        answer:
          "Ihr fester Ansprechpartner ist Adam Nafie in Berlin. Zwischen Berlin und Kairo liegt höchstens eine Stunde Zeitunterschied. Gespräche führen wir auf Deutsch oder Englisch.",
      },
      {
        question: "Wem gehört der Code?",
        answer: "Ihnen. Sie bekommen den Code, die Dokumentation und die volle Kontrolle. Sie sind nicht an uns gebunden.",
      },
      {
        question: "Was passiert nach dem Livegang?",
        answer:
          "Wir bleiben ansprechbar – für Änderungen und Wartung, wenn Sie sie brauchen. Abgerechnet wird pro Anfrage.",
      },
    ],
  },

  /**
   * Contact: the last section. No form — there is no backend to send it to.
   */
  contactSection: {
    title: "Schicken Sie uns Ihre Anfrage",
    intro: "Ein paar Sätze reichen. Haben Sie eine Skizze oder Dateien, hängen Sie sie gern an.",
    email: {
      label: "E-Mail schreiben",
      subject: "Projektanfrage",
      body: "Hallo Coditu,\n\nunsere Idee in ein paar Sätzen:\n\n\nGern hängen wir auch ein Foto unserer Skizze an.\n",
      or: "Oder direkt an",
    },
    booking: "Gespräch buchen",
    reply: "Sie bekommen eine persönliche Antwort von Adam in Berlin.",
    contactTitle: "Ihr Ansprechpartner in Berlin",
    contactText: "Vom ersten Gespräch bis zum Livegang sprechen Sie mit derselben Person.",
    teamTitle: "Ihr Team in Kairo",
  },

  /**
   * The blog: index, article page and the box at the end of each post. The
   * posts themselves are Markdown files in content/blog/de/.
   */
  blog: {
    title: "Blog",
    description:
      "Antworten auf Fragen, die uns Kunden zu SharePoint, SPFx-Webparts, Power Apps und internen Apps stellen.",
    intro: "Kurze Antworten auf die Fragen, die vor einem Projekt kommen: zu SharePoint, Webparts und internen Apps.",
    all: "Alle Artikel",
    updated: "Aktualisiert",
    readingTime: "{minutes} Min. Lesezeit",
    draft: "Entwurf",
    /** Only on previews: production never shows a post under review. */
    draftNote: "Nur in der Vorschau sichtbar, nicht live. Offen: {review}.",
    tableLabel: "Tabelle, seitlich scrollbar",
    end: {
      title: "Passt das zu Ihrem Vorhaben?",
      text: "Schicken Sie uns ein paar Sätze oder eine Skizze. Vor dem Start bekommen Sie von uns eine Schätzung.",
      cta: "Anfrage senden",
      service: "Leistung: {service}",
      reference: "Unsere Projekte",
    },
  },

  footer: {
    description: "SharePoint-Webparts, interne Apps und Websites. Ein Team von der Skizze bis zum Betrieb.",
    sectionsTitle: "Übersicht",
    sections: [
      { section: "services" as const, label: "Leistungen" },
      { section: "reference" as const, label: "Projekte" },
      { section: "process" as const, label: "Arbeitsweise" },
      { section: "security" as const, label: "Sicherheit & Daten" },
      { section: "faq" as const, label: "Häufige Fragen" },
      { section: "contact" as const, label: "Kontakt" },
    ],
    locations: "Berlin · Kairo",
    legalTitle: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
    contactTitle: "Kontakt",
    languageTitle: "Sprache",
    linkedin: "LinkedIn",
  },

  legal: {
    sheetLabel: "Rechtliches",
    imprint: {
      title: "Impressum",
      description: "Impressum und Anbieterkennzeichnung von Coditu.",
      sections: <LegalSection[]>[
        {
          heading: "Angaben gemäß § 5 DDG",
          lines: [
            "1TO1 Consultancy & Management Services",
            "18 Merghany Street",
            "Heliopolis, Kairo, Ägypten",
            "Coditu ist eine Marke von 1TO1 Consultancy & Management Services.",
          ],
        },
        {
          heading: "Vertreten durch",
          lines: ["Ahmed Nafie, Geschäftsführer", { label: "+20 115 532 0685", href: "tel:+201155320685" }],
        },
        {
          heading: "Kontakt",
          lines: [{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }],
        },
      ],
    },
    privacy: {
      title: "Datenschutzerklärung",
      description: "Wie Coditu personenbezogene Daten auf dieser Website verarbeitet.",
      sections: <LegalSection[]>[
        {
          heading: "1. Verantwortlicher",
          lines: [
            { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ],
        },
        {
          heading: "2. Hosting",
          lines: [
            "Diese Website wird bei Vercel Inc. gehostet.",
          ],
        },
        {
          heading: "3. Server-Logdateien",
          lines: [
            "Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch notwendige Daten, zum Beispiel IP-Adresse, Datum und Uhrzeit sowie die aufgerufene Seite.",
          ],
        },
        {
          heading: "4. Kontakt per E-Mail",
          lines: [
            "Wenn Sie uns schreiben, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu beantworten.",
          ],
        },
        {
          heading: "5. Cookies, Schriftarten und Analyse",
          lines: [
            "Diese Website setzt keine Cookies und nutzt keine Analyse- oder Tracking-Werkzeuge.",
            "Schriftarten werden von unserem eigenen Server geladen. Es wird keine Verbindung zu Google aufgebaut.",
          ],
        },
        {
          heading: "6. Ihre Rechte",
          lines: [
            "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO).",
            "Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO).",
          ],
        },
      ],
    },
  },

  notFound: {
    title: "Seite nicht gefunden",
    body: "Diese Seite gibt es nicht.",
    home: "Zur Startseite",
  },
};

export type Messages = typeof de;

export default de;
