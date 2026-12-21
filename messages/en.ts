/**
 * Every English string on the site. Same shape as `messages/de.ts`, which is
 * the primary language. DRAFT — translated from the German draft.
 */
import { NUMBERS as N } from "@/lib/numbers";
import { CONTACT_EMAIL } from "@/lib/site-config";

import type { LegalSection, Messages } from "./de";

const en: Messages = {
  locale: "en-GB",

  meta: {
    title: "Coditu — SharePoint web parts and internal apps",
    description:
      "Coditu builds SharePoint and SPFx web parts and internal apps for organisations in Germany. One team from sketch to operation.",
    ogAlt: "Coditu — You pick the building blocks, we build your app",
  },

  anchors: {
    services: "services",
    intranet: "intranet",
    baukasten: "baukasten",
    process: "how-we-work",
    reference: "reference",
    security: "security",
    team: "team",
    faq: "faq",
    contact: "contact",
  },

  skipLink: "Skip to content",

  nav: {
    homeLabel: "Coditu home",
    mainLabel: "Main navigation",
    links: [
      { section: "services", label: "Services" },
      { section: "reference", label: "Projects" },
      { section: "process", label: "How we work" },
      { section: "team", label: "Team" },
      { section: "contact", label: "Contact" },
    ],
    blog: "Blog",
    booking: "Book a call",
    themeToggle: "Toggle light / dark mode",
    linkedin: "Coditu on LinkedIn",
    menu: "Menu",
  },

  language: {
    groupLabel: "Language",
    switchTo: "Deutsch",
  },

  panelSection: {
    title: "One web part. Free. In 3 days.",
    fine: "1 web part per client · in up to 3 days",
    cta: "Request it free",
    close: "Close offer",
    subject: "Free small task – Panel",
    body: "Hello Coditu,\n\nour free web part (screenshot or description):\n\n\nWhere it should run (e.g. SharePoint):\n",
  },

  hero: {
    label: "SharePoint · Internal apps",
    // The blue period is added by the component, with no trailing period
    // here so it lands on "app".
    title: "You pick the building blocks. We build your app",
    lead: "We build internal software for small and mid-size companies: ready-made building blocks for your Microsoft 365, in your design, with your login. You see every step on a shared board.",
    cta: "Try us free with a small task",
    freeTask: {
      line: "Send us a small request, we'll build it for free.",
      fine: "1 task per client · one screen or one feature · in up to 3 days",
      subject: "Free small task",
      body: "Hello Coditu,\n\nOur small task (one screen or one feature):\n\n\nWhere it should run (e.g. SharePoint):\n",
    },
    booking: "Book a call",
    request: {
      example: "Example",
      summary: "Example: building blocks become a booking app – with a dashboard, bookings, a calendar and a login.",
      picker: {
        title: "Baukasten",
        hint: "Pick your blocks",
        blocks: ["Dashboard", "Bookings", "Calendar", "Login"],
        more: ["Form", "Approval", "Directory"],
      },
      app: {
        name: "Room booking",
        /** The logged-in avatar's initials — example data, no real person. */
        initials: "AB",
        live: "Live",
        nav: ["Overview", "Rooms", "Team"],
        newBooking: "New booking",
        stats: [
          { label: "Today", value: "6" },
          { label: "Free rooms", value: "3" },
        ],
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        columns: ["Room", "Time", "Status"],
        confirmed: "Confirmed",
        pending: "Pending",
        rows: [
          { room: "Room 1", time: "09:00", pending: false },
          { room: "Room 2", time: "11:30", pending: false },
          { room: "Hall", time: "14:00", pending: true },
        ],
      },
    },
    numbers: [
      { value: N.webPartsAndExtensions, text: "web parts & extensions" },
      { value: N.internalApps, text: "internal apps built" },
      { value: `${N.firstVersionDays} days`, text: "to the first version" },
    ],
    team: {
      listLabel: "The team",
      line: "Your team · Berlin · Cairo",
      members: [
        { slug: "mohamed-tamer", hub: "cairo", name: "Mohamed Tamer", role: "Frontend Lead" },
        { slug: "abdelrahman-elkhateeb", hub: "cairo", name: "Abdelrahman Elkhateeb", role: "Frontend Engineer" },
        { slug: "ahmed-yehia", hub: "cairo", name: "Ahmed Yehia", role: "Backend & DevOps" },
        { slug: "adam-nafie", hub: "berlin", name: "Adam Nafie", role: "Client partnerships" },
      ],
    },
  },

  servicesSection: {
    title: "What we build — and the problem it solves",
    intro: "Three examples from real projects, rebuilt with example data.",
    caption: "Rebuild · example data",
    result: "Result",
    more: { label: "Not sure what fits? Send us your sketch.", subject: "Project enquiry" },
    rows: [
      {
        title: "SharePoint web parts",
        problem: "“Our intranet is cluttered and out of date.”",
        text: "Web parts that slot into your existing SharePoint pages and show your lists live.",
        result: `${N.webPartsAndExtensions} web parts and extensions for one organisation, mostly ${N.webPartDays} days per web part.`,
        labels: ["Filter by area", "Four weeks at a glance", "Live from SharePoint"],
        summary:
          "Rebuild of a calendar web part on an intranet: a filter by area, four weeks with marked events and, beside them, the next events from a SharePoint list.",
      },
      {
        title: "Internal apps",
        problem: "“We still do this on paper, in Excel and by e-mail.”",
        text: "Small, focused apps built from your sketch — for requests, onboarding or the editorial plan.",
        result: `A first version in ${N.firstVersionDays} days, with Microsoft sign-in and rights by group.`,
        labels: ["Sign in with Microsoft", "Data in SharePoint", "Status at a glance"],
        summary:
          "Rebuild of an editorial planner: signed in with Microsoft, one week with a row per channel, each post with its area, status and editor.",
      },
      {
        title: "Websites & web apps",
        problem: "“Our website is slow or looks dated.”",
        text: "Fast websites and product pages, built to be found on Google.",
        result: "A page that says straight away what you offer — on a phone as on a desk.",
        labels: ["A clear message", "Product, not stock photos", "One next step"],
        summary:
          "Rebuild of the NVRMiss home page: one headline, one button for beta access and small glimpses of the product — calls, reminders, calendar.",
      },
    ],
    calendar: {
      site: "Intranet",
      page: "Home",
      search: "Search",
      title: "Events",
      filterLabel: "Area",
      filter: "All areas",
      range: "Oct – Nov 2026",
      weekdays: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
      place: "Where",
      events: [
        { date: "22 Oct", title: "Admin team day", time: "09:00 – 12:00", area: "Admin", place: "Room 2.14" },
        { date: "23 Oct", title: "New product training", time: "13:30 – 15:00", area: "Sales", place: "Room 1.03" },
        { date: "27 Oct", title: "First-aid course", time: "All day", area: "Production", place: "Hall 2" },
      ],
    },
    planner: {
      app: "Editorial plan",
      login: "Microsoft",
      initials: "NS",
      today: "Today",
      range: "19–23 Oct 2026",
      add: "Plan a post",
      days: ["Mon 19", "Tue 20", "Wed 21", "Thu 22", "Fri 23"],
      channels: ["Intranet", "LinkedIn", "Instagram", "Newsletter"],
      statuses: ["Planned", "Draft", "Published"],
      entries: [
        { channel: 0, day: 0, title: "Open day", area: "Sales", status: 2, editor: "Paul W." },
        { channel: 0, day: 3, title: "First-aid course", area: "Production", status: 0, editor: "Paul W." },
        { channel: 1, day: 1, title: "New site opens", area: "Sales", status: 2, editor: "Tom R." },
        { channel: 1, day: 3, title: "We are hiring", area: "HR", status: 1, editor: "Nora S." },
        { channel: 2, day: 0, title: "A day in Hall 2", area: "Production", status: 2, editor: "Tom R." },
        { channel: 2, day: 2, title: "Apprenticeship in 60 seconds", area: "HR", status: 1, editor: "Paul W." },
        { channel: 3, day: 4, title: "October newsletter", area: "Admin", status: 0, editor: "Nora S." },
      ],
    },
    website: {
      brand: "NVRMiss",
      nav: ["Features", "How it works", "Pricing", "FAQ"],
      demo: "Get a demo",
      badge: "Launching soon · open beta",
      headline: ["Never miss a call.", "Never miss a job."],
      lead: "Answers calls around the clock, qualifies the request and books the job — while you focus on the work.",
      cta: "Get beta access",
      secondary: "Watch demo",
      fine: "No credit card · set up in minutes",
      calls: {
        title: "Today's calls",
        rows: [
          { text: "Leaking bathroom", status: "Booked" },
          { text: "Heating quote", status: "Call back" },
        ],
      },
      reminder: { title: "Reminder", text: "AC maintenance", time: "14:30 – 15:30" },
      sync: { title: "Calendar sync", text: "Google · Outlook" },
    },
  },

  intranetSection: {
    title: "Your intranet, modernised",
    intro: "Many SharePoint intranets look dated and are hard to use day to day.",
    caption: "Example · sample data",
    news: [
      {
        title: "New canteen from 2 November",
        area: "Administration",
        date: "21 Oct 2026",
        by: "Communications",
        teaser: "Lunch will be served from 11:30 to 14:00. The menu goes up here on the intranet every week.",
      },
      {
        title: "First aid courses: new dates",
        area: "Production",
        date: "19 Oct 2026",
        by: "Work safety",
        teaser: "New dates are open for November and December. Sign up through your manager.",
      },
      {
        title: "Remote working: what changes",
        area: "HR",
        date: "15 Oct 2026",
        by: "HR team",
        teaser: "A new agreement applies from January. We have summed up the main points.",
      },
    ],
    compare: {
      before: "Before",
      after: "After",
      control: "Compare before and after",
      hint: "Drag to compare",
      summary:
        "Example: the same news page twice. Before, a classic SharePoint intranet with a grey bar, a list of links and a small table; after, our design with an area filter and large cards.",
    },
    classic: {
      site: "Intranet",
      suite: ["Sites", "Documents"],
      tabs: ["Browse", "Page"],
      actions: ["Share", "Follow", "Edit"],
      breadcrumb: "Home › News",
      nav: ["Home", "News", "Documents", "Events", "Contacts", "Site contents"],
      heading: "News",
      add: "New item",
      columns: ["Title", "Modified", "Modified by"],
    },
    modern: {
      site: "Intranet",
      nav: ["Home", "News", "Events", "Team"],
      search: "Search",
      heading: "News",
      filters: ["All", "Administration", "Production", "HR"],
      read: "Read more",
      more: "All news",
    },
    admin: {
      title: "How your team keeps the news up to date",
      app: "News app",
      login: "Microsoft",
      initials: "TR",
      heading: "Edit post",
      draft: "Draft",
      published: "Published",
      fields: { area: "Area", title: "Title", teaser: "Teaser", date: "Date" },
      post: {
        title: "Flu jabs on site from 3 November",
        area: "HR",
        date: "23 Oct 2026",
        by: "HR team",
        teaser: "The company doctor will vaccinate on three days on site. Please sign up by 30 October.",
      },
      save: "Save as draft",
      publish: "Publish",
      done: "Now live on the intranet",
      page: "Home",
      fresh: "New",
      summary:
        "Example: a member of staff edits a news post in our news app and publishes it. Next to it, the post appears at the top of the intranet home page.",
    },
    trust: [
      { title: "Stays in your Microsoft 365", text: "Posts, events and pages stay in your SharePoint lists." },
      { title: "Same login & permissions", text: "Your team signs in with their Microsoft account. Your groups decide who may edit what." },
      { title: "Nothing to migrate", text: "Your content stays where it is. We renew the interface." },
    ],
    /** The steps are on the web parts service page; this id is the link target. */
    stepsId: "how-it-works",
    stepsTitle: "How it works",
    stepsIntro:
      "We redesign the first web part for free, in up to 3 days. If you like it, we renew the rest of your intranet step by step.",
    steps: [
      { title: "Sketch or screenshot", text: "A picture of the old web part or a photo of the whiteboard is enough to start." },
      { title: "Estimate", text: "You get an estimate before we start. Then you decide." },
      {
        title: "Build and test",
        text: `A new web part usually takes ${N.webPartHours} hours. We test it with your real content and permissions.`,
      },
      {
        title: "Approve and add",
        text: "Someone with admin rights approves the package in the app catalogue. Your editors then add the web part to any page.",
      },
    ],
    cta: "Get one web part redesigned free",
    fine: "Your free small task · 1 per client · in up to 3 days",
    subject: "Free small task – Intranet",
    body: "Hello Coditu,\n\nplease redesign this web part for free (screenshot attached).\n\nWhat bothers us about it:\n\n",
  },

  // See messages/de.ts "baukastenSection" — same shape, same numbers.
  baukastenSection: {
    title: "The Baukasten",
    intro:
      "Our flagship — we call it the Baukasten: a library of building blocks for your Microsoft 365, in your design, with your login, on your own server.",
    points: [
      {
        title: "Blocks that fit together",
        text: "React components in your design that snap together like building blocks — a form, an approval, a dashboard.",
      },
      {
        title: "Sign-in with Microsoft Entra",
        text: "Everyone signs in with their Microsoft account and sees only what their permissions allow.",
      },
      {
        title: "On your own server",
        text: "Runs on your intranet domain. Your data never leaves your system.",
      },
      {
        title: "For requests, approvals and more",
        text: "Forms, approvals, dashboards and directories — built from the same blocks.",
      },
    ],
    proof: {
      text: `${N.internalApps} internal apps built for one organisation in Germany`,
      types: ["Requests", "Onboarding", "News", "Editorial plan"],
    },
  },

  processSection: {
    title: "How we work — and you see every step",
    intro:
      "Every task sits on a shared board. You see what is being built, what is waiting for your feedback and what is live.",
    board: {
      label: "Project board",
      example: "Example",
      footer: ["All data is illustrative", "Client view · read-only"],
      columns: [
        {
          name: "Sketch",
          tasks: [
            { title: "Editorial calendar", tag: "App", who: "Adam Nafie" },
            { title: "“Cost centre” field in the request", tag: "Change", who: "Ahmed Yehia" },
          ],
        },
        {
          name: "In progress",
          tasks: [{ title: "Onboarding checklist", tag: "App", who: "Abdelrahman Elkhateeb" }],
        },
        {
          name: "Review",
          tasks: [
            { title: "New link in the main navigation", tag: "Web part", who: "Mohamed Tamer" },
            { title: "Banner on the home page", tag: "Web part", who: "Mohamed Tamer" },
          ],
        },
        {
          name: "Live",
          tasks: [{ title: "Intranet news with approval", tag: "Web part", who: "Abdelrahman Elkhateeb" }],
        },
      ],
    },
    proofLabel: "From practice",
    steps: [
      {
        title: "Sketch & call",
        text: "You send us a sketch, a photo or a few sentences. On a call we work out what the app has to do.",
      },
      {
        title: `First version in ${N.firstVersionDays} days`,
        text: `First you get something to click through. A first app version takes us about ${N.firstAppHours} hours of work.`,
      },
      {
        title: "Weekly sprint & feedback",
        text: "Every week we show what is done and you tell us what should change. The board shows what we are working on.",
        proof: "Weekly sprints with the same client for almost a year",
      },
      {
        title: "Go live & maintenance",
        text: "When everything fits, the app goes live. After that we stay on hand for changes and maintenance when you need them.",
      },
    ],
  },

  referenceSection: {
    title: "From our projects",
    intro:
      "For an organisation in Germany we build and maintain its SharePoint intranet. For almost a year, in weekly sprints.",
    cards: [
      {
        kind: "SharePoint intranet",
        fact: `${N.webPartsAndExtensions} web parts & extensions`,
        text: "Building blocks for news, navigation, search, people and polls.",
      },
      {
        project: "news",
        kind: "News app",
        fact: "Write, publish, see it on the intranet",
        text: "An app for the editorial team, with drafts, areas and Microsoft sign-in.",
      },
      {
        project: "editorial",
        kind: "Editorial plan",
        fact: "Every channel of the week at a glance",
        text: "Each post shows its area, its status and who is responsible.",
      },
      {
        project: "onboarding",
        kind: "Onboarding · prototype",
        fact: "A checklist for every new person",
        text: "A prototype with sample data: tasks, the team in charge and progress.",
      },
    ],
    cardLink: "View project",
    moreTitle: "More projects",
    // TODO(team): see messages/de.ts — NVRMiss and Nile Atelier details to confirm.
    projects: [
      {
        slug: "nvrmiss",
        name: "NVRMiss",
        kind: "Product site",
        line: "Product site for B2B software for service businesses: features, how it works, pricing, FAQ.",
        alt: "NVRMiss home page",
      },
      {
        slug: "nile-atelier",
        name: "Nile Atelier",
        kind: "Website",
        line: "Website for an Egyptian fashion label, with collection and journal.",
        alt: "Nile Atelier home page",
      },
    ],
  },

  intranetProject: {
    title: "One intranet, built week by week",
    intro:
      "For an organisation in Germany we build and maintain its SharePoint intranet. For almost a year, in weekly sprints.",
    titleBlock: [
      { label: "Client", value: "An organisation in Germany" },
      { label: "Project", value: "SharePoint intranet" },
      { label: "Period", value: "Almost a year · weekly sprints" },
    ],
    footer: ["Client anonymous", "Illustration only"],
    facts: [
      { value: N.webPartsAndExtensions, text: "web parts and extensions for one organisation" },
      { value: `${N.webPartHours} h`, text: `for a new web part, mostly ${N.webPartDays} days` },
      { value: `${N.firstAppHours} h`, text: "for the first version of an internal app" },
      { value: `≤ ${N.changeHours} h`, text: "for most change requests" },
    ],
    built: [
      {
        title: "Web parts",
        text: "The building blocks the intranet's pages are made of.",
        items: ["News & communication", "Navigation & search", "People & org chart", "Page layout", "Media & polls"],
      },
      {
        title: "Internal apps",
        text: "Standalone apps inside the intranet — for the editorial team and for new colleagues.",
        items: ["News editor", "Editorial calendar", "Onboarding"],
      },
    ],
    page: {
      example: "Example",
      caption: "Example: an intranet home page made of web parts. Our own drawing, no client data.",
      parts: {
        nav: "Main navigation",
        news: "News",
        links: "Shortcuts",
        people: "Anniversaries",
        events: "Calendar",
      },
    },
  },

  testimonial: null,

  // See messages/de.ts "projectPages": anonymous on purpose, hidden until approved.
  projectPages: {
    labels: {
      field: "Area",
      time: "Timeframe",
      tools: "Tools",
      problem: "The problem",
      solution: "The solution",
      example: "Anonymised · pictures show sample data",
      next: "Do you have a similar process?",
    },
    news: {
      slug: "intranet-news-app",
      meta: {
        title: "News app for the intranet",
        description: "A small app for an editorial team to write intranet news, save drafts and publish.",
      },
      title: "Write news and publish it on the intranet",
      intro: "A small app that lets an editorial team look after its own intranet news.",
      field: "Internal communications",
      time: `First version in ${N.firstVersionDays} days`,
      tools: "React · Microsoft sign-in · SharePoint",
      problem:
        "In many organisations only the communications team writes the intranet news. Posts reach them by email. That soon becomes a bottleneck.",
      solution:
        "In the app, the editorial team creates a post, saves it as a draft and publishes it. It then sits at the top of the intranet home page.",
      points: [
        "Saving a draft and publishing are separate steps.",
        "People sign in with their Microsoft account. Your groups set the permissions.",
        "The posts live in SharePoint lists.",
      ],
      results: [],
    },
    editorial: {
      slug: "editorial-plan-app",
      meta: {
        title: "An editorial plan as an app",
        description: "An app that shows what is coming out on which channel this week and who is working on it.",
      },
      title: "One editorial plan for every channel",
      intro: "An app that shows what is coming out this week and who is working on it.",
      field: "Editorial & communications",
      time: `First version in ${N.firstVersionDays} days`,
      tools: "React · Microsoft sign-in · SharePoint",
      problem:
        "Topics are often planned by email, or in an Excel file that someone else has open right now. To find out where things stand, you have to ask.",
      solution: "The editorial plan collects every topic in one place: one week, one row per channel.",
      points: [
        "Each post shows its area, its status and who is responsible.",
        "The week can be filtered by status.",
        "People sign in with Microsoft and the data lives in SharePoint.",
      ],
      results: [],
    },
    onboarding: {
      slug: "onboarding-checklist",
      meta: {
        title: "An onboarding checklist as an app",
        description: "A prototype: a checklist for each new person, with start date, team and contact person.",
      },
      title: "A checklist for every new start",
      intro: "A prototype with sample data: everyone involved sees what has already been done for a new person.",
      field: "HR & teams",
      time: "Prototype",
      tools: "React building blocks",
      problem:
        "New colleagues often do not know what to expect on their first day. And nobody on the team knows exactly what has already been done.",
      solution: "The app creates a list for each new person, with start date, team and contact person.",
      points: [
        "Everyone involved sees what is still open.",
        "Each task shows which team takes care of it.",
        "Nobody has to ask whether the laptop has been ordered.",
      ],
      results: [],
    },
    onboardingMock: {
      app: "Onboarding",
      person: "Nora S.",
      start: "Starts on 2 November · Sales · contact person Paul W.",
      progress: "3 of 5 done",
      done: "Done",
      open: "Open",
      tasks: [
        { title: "Order laptop", team: "IT", done: true },
        { title: "Set up accounts", team: "IT", done: true },
        { title: "Prepare workplace", team: "Sales", done: true },
        { title: "Plan the tour", team: "HR", done: false },
        { title: "Talk through week one", team: "Sales", done: false },
      ],
      summary:
        "Example: a new colleague's onboarding checklist. Three of five tasks are done, and each shows the team in charge.",
    },
  },

  clientResults: {
    title: "Results",
    before: "Before",
    after: "After",
    method: "How we calculated this",
  },

  // See docs/02-POSITIONING.md "DSGVO and security claims" for what is
  // confirmed. A fifth point was cut rather than published unconfirmed —
  // add it back once the team confirms it.
  securitySection: {
    title: "What happens to your data",
    intro: "How we handle your data, your access and your code.",
    meta: {
      title: "Data & security",
      description: "Where your data lives, who has access and who gets the code when Coditu builds in your Microsoft 365.",
    },
    short: [
      "Your data stays in your Microsoft 365.",
      "Your own groups control who can see what.",
      "You get the code and the documentation.",
    ],
    more: "Everything on data and security",
    cta: "Send a request",
    points: [
      {
        title: "Your data stays in your system",
        text: "We build directly inside your Microsoft 365 and SharePoint. Your data lives with Microsoft, not with us — we have no servers of our own for it.",
      },
      {
        title: "Permissions stay in your hands",
        text: "You grant us access to your Microsoft 365. Your own permission groups control who can see and edit what.",
      },
      {
        title: "A clean handover",
        text: "You get the code, the documentation and full control. There is no lock-in.",
      },
      {
        title: "No passwords in code",
        text: "Keys and passwords live in their own protected store — never in code and never in chat.",
      },
    ],
    tenant: {
      example: "Example",
      tenant: "Your Microsoft 365",
      site: "SharePoint Online",
      parts: ["Web parts", "Internal apps"],
      us: "Coditu",
      build: "Build",
      caption: "Example: web parts and apps run in your SharePoint. Our own drawing.",
    },
  },

  // See messages/de.ts "landingPages" — same shape, same facts, a
  // genuinely different (not translated 1:1) English search phrase. No price
  // figures: see "Prices" in docs/02-POSITIONING.md for why the site states
  // only that rates are below the German market average, never a number.
  landingPages: {
    examples: {
      title: "What a web part can be",
      intro: "We have built blocks like these for an organisation in Germany. You can try the calendar here.",
      items: [
        { title: "Main navigation", text: "All the important pages in one menu." },
        { title: "News overview", text: "New posts with their area and date." },
        { title: "Calendar", text: "Events from your lists, filtered by area." },
        { title: "Organisation chart", text: "Shows who belongs to which team." },
        { title: "People directory", text: "Search for colleagues and find them." },
        { title: "Anniversaries", text: "Shows who is celebrating one." },
        { title: "Polls", text: "A short question, answered right on the intranet." },
        { title: "Video carousel", text: "Several videos in one block." },
      ],
    },
    sharepointWebparts: {
      slug: "sharepoint-web-parts-development",
      meta: {
        title: "SharePoint Web Parts Development",
        description:
          `SharePoint and SPFx web parts for your intranet, in your design, live from your SharePoint lists. Usually ${N.webPartDays} days per web part, at rates below the German market average.`,
      },
      title: "SharePoint Web Parts Development",
      intro:
        "Outdated or rigid web parts in your intranet? We redesign them — in your design, live from your existing SharePoint lists.",
      points: [
        {
          title: "In your design",
          text: "No standard layout. Every web part is designed to match your brand and your intranet.",
        },
        {
          title: "Live from SharePoint",
          text: "No copy of your data. Your lists stay the source; the web part just shows them differently.",
        },
        {
          title: `Usually ${N.webPartDays} days`,
          text: "A single web part rarely takes longer — see the numbers below, from a real project.",
        },
      ],
      proofLabel: "From a real project",
      priceLine: "The price depends on the amount of work — our rates sit below the German market average.",
      cta: "Get one web part redesigned free",
      subject: "Free small task – SharePoint Web Parts",
      body: "Hello Coditu,\n\nplease redesign this web part for free (screenshot attached).\n\nWhat bothers us about it:\n\n",
      faq: {
        title: "Questions about SharePoint web parts",
        items: [
          {
            question: "Isn't a standard web part enough?",
            answer: "Often it is. For text, images, links and simple news, the web parts that come with SharePoint will do. If so, we tell you. A custom web part pays off once the settings no longer go far enough.",
          },
          {
            question: "Do we need an extra Microsoft licence?",
            answer: "No. The web parts run in your existing SharePoint Online. Further costs only arise if a web part uses an external service.",
          },
          {
            question: "What decides how much work it is?",
            answer: "Mainly the data, the settings, the design, the controls, the permissions and the number of languages. Showing content from one list is quicker than connecting several sources.",
          },
          {
            question: "What do we need to prepare?",
            answer: "A sketch or a screenshot. And someone with admin rights who approves the finished package in your SharePoint app catalogue.",
          },
          {
            question: "Does this work with SharePoint Server in our own data centre?",
            answer: "We build our web parts for SharePoint Online. If you run SharePoint Server yourselves, please talk to us first.",
          },
        ],
      },
    },
    spfxDeveloper: {
      slug: "spfx-developer",
      meta: {
        title: "SPFx Developer",
        description: "SPFx development for SharePoint and Microsoft 365: one team, no subcontractors, weekly sprints, at rates below the German market average.",
      },
      title: "SPFx Developer",
      intro:
        "Looking for SPFx development for your SharePoint? We own the concept, the build and what comes after — as one team, not a subcontractor.",
      points: [
        {
          title: "One team, no subcontractors",
          text: "The same people from the first sketch to the operation after. Nothing gets handed off.",
        },
        {
          title: "Weekly sprints",
          text: "Every week we show what's done, on a shared board. You tell us what should change.",
        },
        {
          title: "With each person's permissions",
          text: "An SPFx web part runs right on your SharePoint page. It only shows what the signed-in person is allowed to see.",
        },
      ],
      proofLabel: "From a real project",
      priceLine: "We bill by effort — hourly, or at a fixed price per web part or project, at rates below the German market average.",
      cta: "Try us free with a small task",
      subject: "Free small task – SPFx",
      body: "Hello Coditu,\n\nOur small task (one screen or one feature):\n\n\nWhere it should run (e.g. SharePoint):\n",
      faq: {
        title: "Questions about SPFx",
        items: [
          {
            question: "What is SPFx?",
            answer: "SPFx stands for SharePoint Framework. It is used to build custom web parts for SharePoint Online, and it is Microsoft's own development model.",
          },
          {
            question: "When is custom development worth it?",
            answer: "When data sits in several places, when you need your own filters or approvals, or when many pages need the same solution.",
          },
          {
            question: "What upkeep does an SPFx web part need?",
            answer: "Microsoft keeps developing SPFx. A custom web part should therefore be moved to a newer version from time to time. Accessibility also has to be built in and checked.",
          },
        ],
      },
    },
    berlin: {
      slug: "sharepoint-development-berlin",
      meta: {
        title: "SharePoint Development Berlin",
        description: "SharePoint and SPFx development with a fixed contact based in Berlin. Weekly sprints, at rates below the German market average.",
      },
      title: "SharePoint Development Berlin",
      intro:
        "SharePoint and SPFx development with a fixed contact in Berlin. The building happens in Cairo, by our own team.",
      points: [
        {
          title: "A contact based in Berlin",
          text: "Adam Nafie is your fixed contact, from the first call until after launch.",
        },
        {
          title: "German or English",
          text: "We hold calls in whichever language you prefer.",
        },
        {
          title: "At most one hour apart",
          text: "Berlin and Cairo are close on the clock. That keeps quick questions easy.",
        },
      ],
      proofLabel: "From a real project",
      priceLine: "You get an estimate before we start. Our rates sit below the German market average.",
      cta: "Try us free with a small task",
      subject: "Free small task – Berlin",
      body: "Hello Coditu,\n\nOur small task (one screen or one feature):\n\n\nWhere it should run (e.g. SharePoint):\n",
      faq: {
        title: "Questions from Berlin",
        items: [
          {
            question: "Who builds our solution?",
            answer: "Our own team in Cairo. We do not pass work on to subcontractors.",
          },
          {
            question: "How do we begin?",
            answer: "Send us a sketch, a photo or a few sentences. On a call we then work out what you need.",
          },
          {
            question: "Do you build anything other than SharePoint?",
            answer: "Yes. We also build internal apps, websites and frontends, and look after them after launch.",
          },
        ],
      },
    },
    bavaria: {
      slug: "sharepoint-development-bavaria",
      meta: {
        title: "SharePoint Development Bavaria",
        description:
          "SharePoint and SPFx development for companies in Bavaria. Projects may qualify for the Digitalbonus.Bayern public funding programme. Rates below the German market average.",
      },
      title: "SharePoint Development Bavaria",
      intro:
        "Web parts, internal apps and websites for your company in Bavaria. With an estimate before we start and a fixed price if you want one.",
      points: [
        {
          title: "Check the funding: Digitalbonus.Bayern",
          text: "There is a public funding programme for small and medium-sized companies in Bavaria. The Free State of Bavaria decides whether your project qualifies.",
        },
        {
          title: "Fixed price or hours",
          text: "You choose: a fixed price per web part or project, or billing by the hour.",
        },
        {
          title: "Start small",
          text: `Begin with a single web part. A new one usually takes us ${N.webPartHours} hours.`,
        },
      ],
      proofLabel: "From a real project",
      priceLine: "The amount of work sets the price. Compared with the German market average, our rates are lower.",
      cta: "Try us free with a small task",
      subject: "Free small task – Bavaria",
      body: "Hello Coditu,\n\nOur small task (one screen or one feature):\n\n\nWhere it should run (e.g. SharePoint):\n",
      faq: {
        title: "Questions from Bavaria",
        items: [
          {
            question: "Can we get funding for the project?",
            answer: "Maybe. Digitalbonus.Bayern is for companies with up to 249 staff and runs until the end of 2027. Please check the current conditions directly with the Free State of Bavaria before you start a project.",
          },
          {
            question: "What does a change cost after launch?",
            answer: `Most change requests take at most ${N.changeHours} hours of work. We bill per request.`,
          },
          {
            question: "Is there a discount on larger projects?",
            answer: "Yes, along with small extras. We talk through what that means for your project before we start.",
          },
        ],
      },
    },
    nrw: {
      slug: "sharepoint-development-nrw",
      meta: {
        title: "SharePoint Development North Rhine-Westphalia",
        description: "SharePoint and SPFx development for companies in North Rhine-Westphalia. Entirely online, with a shared board and results every week.",
      },
      title: "SharePoint Development North Rhine-Westphalia",
      intro:
        "SharePoint web parts, internal apps and websites for companies in North Rhine-Westphalia. We work together entirely online.",
      points: [
        {
          title: "No travel",
          text: "Calls and feedback happen online. Your contact is based in Berlin, the development team in Cairo.",
        },
        {
          title: "One board for everyone involved",
          text: "Every task sits on a shared board. You see what is being built and what is waiting for your answer.",
        },
        {
          title: "One block, many pages",
          text: "Your editors place a web part on any page and adjust it through its settings.",
        },
      ],
      proofLabel: "From a real project",
      priceLine: "We bill by effort, at rates below the German market average.",
      cta: "Try us free with a small task",
      subject: "Free small task – NRW",
      body: "Hello Coditu,\n\nOur small task (one screen or one feature):\n\n\nWhere it should run (e.g. SharePoint):\n",
      faq: {
        title: "Questions from North Rhine-Westphalia",
        items: [
          {
            question: "How often do we see results?",
            answer: "Every week. We work in weekly sprints and show you what is done at the end of each one.",
          },
          {
            question: "Where is our data kept?",
            answer: "In your own Microsoft 365 and SharePoint. We run no servers of our own for it.",
          },
          {
            question: "Are we tied to you afterwards?",
            answer: "No. The code and the documentation are yours. Someone else can carry on with them.",
          },
        ],
      },
    },
  },

  // TODO(team): see messages/de.ts — taking over an existing project is open.
  faqSection: {
    title: "Common questions",
    intro: "Short answers on cost, speed, working together and your code.",
    items: [
      {
        question: "What does a project cost?",
        answer:
          "The price depends on the amount of work – our rates sit well below the German market average for SharePoint development. Larger projects get a discount, plus a little extra on top. Before we start, you get an estimate from us.",
      },
      {
        question: "How soon is there a first version?",
        answer: `A new web part usually takes ${N.webPartDays} days. The first version of an internal app is also ready in ${N.firstVersionDays} days.`,
      },
      {
        question: "Do you only work with SharePoint and Microsoft 365?",
        answer: "No. We build SharePoint web parts, internal apps, websites and frontends — and look after them after launch.",
      },
      {
        question: "What does working together look like?",
        answer:
          "We work in weekly sprints. Every week we show what is done and you tell us what should change. You have one fixed contact.",
        link: { section: "process" as const, label: "How we work" },
      },
      {
        question: "You are in Berlin and Cairo. How does that work?",
        answer:
          "Your fixed contact is Adam Nafie in Berlin. Berlin and Cairo are at most one hour apart. We talk with you in German or English.",
      },
      {
        question: "Who owns the code?",
        answer: "You do. You get the code, the documentation and full control. There is no lock-in.",
      },
      {
        question: "What happens after go-live?",
        answer: "We stay on hand for changes and maintenance when you need them. Billed per request.",
      },
    ],
  },

  contactSection: {
    title: "Send us your request",
    intro: "A few sentences are enough. If you have a sketch or files, attach them.",
    email: {
      label: "Write an email",
      subject: "Project request",
      body: "Hello Coditu,\n\nOur idea in a few sentences:\n\n\nWe are happy to attach a photo of our sketch.\n",
      or: "Or straight to",
    },
    booking: "Book a call",
    reply: "You get a personal reply from Adam in Berlin.",
    contactTitle: "Your contact in Berlin",
    contactText: "From the first call to go-live, you talk to the same person.",
    teamTitle: "Your team in Cairo",
  },

  blog: {
    title: "Blog",
    description: "Answers to the questions clients ask us about SharePoint, SPFx web parts, Power Apps and internal apps.",
    intro: "Short answers to the questions that come before a project: SharePoint, web parts and internal apps.",
    all: "All articles",
    updated: "Updated",
    readingTime: "{minutes} min read",
    draft: "Draft",
    draftNote: "Visible on previews only, not live. Open: {review}.",
    tableLabel: "Table, scrolls sideways",
    end: {
      title: "Does this fit your project?",
      text: "Send us a few sentences or a sketch. Before we start, you get an estimate from us.",
      cta: "Send a request",
      service: "Service: {service}",
      reference: "Our projects",
    },
  },

  footer: {
    description: "SharePoint web parts, internal apps and websites. One team from sketch to operation.",
    sectionsTitle: "Overview",
    sections: [
      { section: "services", label: "Services" },
      { section: "reference", label: "Projects" },
      { section: "process", label: "How we work" },
      { section: "security", label: "Security & data" },
      { section: "faq", label: "Common questions" },
      { section: "contact", label: "Contact" },
    ],
    locations: "Berlin · Cairo",
    legalTitle: "Legal",
    imprint: "Legal notice",
    privacy: "Privacy policy",
    contactTitle: "Contact",
    languageTitle: "Language",
    linkedin: "LinkedIn",
  },

  legal: {
    sheetLabel: "Legal",
    imprint: {
      title: "Legal notice",
      description: "Legal notice and provider identification for Coditu.",
      sections: <LegalSection[]>[
        {
          heading: "Information according to § 5 DDG",
          lines: [
            "1TO1 Consultancy & Management Services",
            "18 Merghany Street",
            "Heliopolis, Cairo, Egypt",
            "Coditu is a brand of 1TO1 Consultancy & Management Services.",
          ],
        },
        {
          heading: "Represented by",
          lines: ["Ahmed Nafie, Managing Director", { label: "+20 115 532 0685", href: "tel:+201155320685" }],
        },
        {
          heading: "Contact",
          lines: [{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }],
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      description: "How Coditu processes personal data on this website.",
      sections: <LegalSection[]>[
        {
          heading: "1. Controller",
          lines: [
            { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
          ],
        },
        {
          heading: "2. Hosting",
          lines: [
            "This website is hosted by Vercel Inc.",
          ],
        },
        {
          heading: "3. Server log files",
          lines: [
            "When you open the website, the hosting provider processes technically necessary data, for example IP address, date and time, and the page requested.",
          ],
        },
        {
          heading: "4. Contact by email",
          lines: [
            "When you write to us, we process your details to answer your request.",
          ],
        },
        {
          heading: "5. Cookies, fonts and analytics",
          lines: [
            "This website sets no cookies and uses no analytics or tracking tools.",
            "Fonts are loaded from our own server. No connection to Google is made.",
          ],
        },
        {
          heading: "6. Your rights",
          lines: [
            "You have the right of access, rectification, erasure, restriction of processing, data portability and objection (Art. 15–21 GDPR).",
            "You can lodge a complaint with a data protection supervisory authority (Art. 77 GDPR).",
          ],
        },
      ],
    },
  },

  notFound: {
    title: "Page not found",
    body: "This page does not exist.",
    home: "Go to the home page",
  },
};

export default en;
