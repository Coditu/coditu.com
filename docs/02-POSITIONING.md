# 02 — Positioning, Rev. B (November 2026)

The decisions behind the November 2026 revamp, taken to make the site win German KMU clients.
Supersedes the positioning in `coditu-revamp-prompt.md` where the two disagree. Voice rules,
company facts and the "invent nothing" rule in `00-CONTEXT.md` still hold without exception.

---

## What changed and why

The previous site sold a **workflow** („Von der Mail zur App"). Any agency in Germany can claim a
workflow. The Baukasten — the component kit, the Entra login, the client-hosted backend — is a
**product**, and it is the only thing a competitor cannot copy by rewriting a headline. It was
absent from the site entirely. That is the revamp.

## Positioning

**Hero**

| | |
|---|---|
| DE | „Sie wählen die Bausteine. Wir bauen Ihre App." |
| EN | "You pick the building blocks. We build your app." |

„Von der Skizze zur App" moves down into the Arbeitsweise section, where step 01 is already
*Skizze & Gespräch*. It describes the process; it does not carry the pitch.

**Audience.** Kleine und mittlere Unternehmen (KMU), roughly 20–250 staff. The previous line
(„soziale Organisationen, Vereine und den Mittelstand") is retired as a *target*. The social-sector
project stays as the reference, anonymised — it is the only real proof and the warm-referral chain.

Known tension: companies under ~50 staff rarely run a SharePoint intranet, so web parts will not
apply to the bottom of the band. Internal apps still will.

**On AI.** Coditu is not an AI-native company and must not claim to be. The frame is: documented
components with a real API layer over SharePoint and Graph, permissions already modelled, so an
assistant can be attached without re-plumbing. *The client connects theirs, or Coditu connects one.*
Never a bare "KI-fähig" badge — a technical buyer discounts it instantly.

## Credibility: evidence, not adjectives

No seniority claim appears anywhere. The team's minimum experience is 3 years, which is *mid-level*
in the German market (junior 0–2, mid 3–5, senior 5–10). „Senior-Entwickler" would contradict itself
to exactly the buyer being targeted, and would draw scrutiny onto the rate instead of supporting it.

What runs instead, all of it already true:

- 40 Webparts and extensions for one organisation (37 web parts + 3 SharePoint extensions, counted
  2026-12-20), including complex ones — Organigramm, Kalender
- 6+ internal apps **built**. Not "in use" or "in production": how many the client runs is unconfirmed
- a first app version in 1–2 days

Every one of these lives in `lib/numbers.ts`, once
- almost a year of weekly sprints with the same client

## Prices

**No figures published anywhere, as of 2026-11-03.** Rev. B (above) published 600 €/70 €/h with a
build-time toggle to hide them; that toggle, the homepage pricing teaser, the dedicated pricing
page, and every `{{price:…}}` token in the blog/FAQ were all removed in the same change, per
Ahmed's explicit instruction. Nothing in this repo shows a Coditu euro figure to a visitor any
more — not a flag you can flip back on, a structural decision. If prices are ever published again,
that's new code, not a toggle.

**What stays, and why:** the real reason prices came off the site was a cloaking risk — showing a
different number to search engines/AI crawlers than to visitors is a Google-penalty-class move,
and there was no legitimate reason to want that split. The *positioning* underneath is unchanged:
Coditu's rates are deliberately below the German market median, and that claim is still worth
making for SEO/GEO — just without a number attached:

- German market context (real, citable): SharePoint/SPFx work averages ~95 €/h (junior 80–100,
  senior 120–160). This number is safe to state — it's the market's, not Coditu's own rate.
- The qualitative claim — "below the German market average" — appears in `messages/*.ts` (FAQ
  answer, landing page `priceLine`/meta descriptions) and in `public/llms.txt`'s Facts section.
- The German-market-cost blog post (`was-kostet-ein-sharepoint-webpart.md` /
  `sharepoint-web-part-cost.md`) is the one place with real detail — per the instruction that lives
  on a blog page, not the homepage. It states the market average, says Coditu's own rate sits
  below it, and that the exact number comes after a short conversation, not from the website.
- Billing model (per web part / per project / per hour) is still real and can still be described —
  it's the *number* that's gone, not the structure.

**Consequence for the content:** `servicesSection.rows[0].result` and `referenceSection.facts`
("5–10 Stunden" / "5 to 10 hours" per web part) still state real hours — hours were never the
cloaking risk, only euro amounts were. Those stay as they are.

## The free offer

**One** offer, published everywhere: „Ein Webpart. Kostenlos. In 3 Tagen." — one per organisation.

Not three. A free demo *and* a free prototype *and* two free web parts is not more generous; it is
unpriced work, and to a KMU buyer it signals an empty calendar.

The bespoke re-themed demo stays a **sales tool**, deployed on the top 3–5 leads per week and capped
at half a day (playbook). It is never advertised as a public promise.

Flow: short form (company, email, screenshot or description) → confirmation → Cal.com booking as the
optional next step. The lead is captured even if they never book.

## Page order

Revised 2026-12-20: shorter, with proof early.

1. Hero, with three numbers under the buttons (`lib/numbers.ts`)
2. **Before/after slider**, then the free-task CTA
3. What we build (three services), closed by the Baukasten
4. Projects: up to three cards, key fact first; NVRMiss and Nile Atelier as small items
5. How we work (board, weekly sprints)
6. Client testimonial: built (`components/site/testimonial.tsx`), renders nothing until
   `messages/*.ts` → `testimonial` holds a real, approved quote
7. Data & security: three lines, then a link to `/de/sicherheit` · `/en/security`
8. FAQ
9. Contact · Team (no form yet: there is no form service)

**Moved off the homepage, not deleted:**

| Content | Now on |
|---|---|
| Intranet: steps (now four), news desk mockup, three trust points | web parts service page |
| "Ein Intranet, Woche für Woche gebaut": title block, all four numbers, what we built, drawing | web parts service page |
| Security: four points and the drawing | the security page |

**A project card links to its page** once that page is published (below). The onboarding card says
"Prototyp": it is not a delivered client project.

## Service pages

Five, one per search phrase. **No two share a sentence** (`tests/landing-pages.test.ts`), so each
region has its own angle: Berlin the local contact, Bayern funding and fixed prices, NRW working
together online. Regional facts are only those already published: no offices, visits or clients
claimed there. Every page has its own short FAQ. The web parts page also has examples with the
working calendar, the four steps, the news desk and the intranet project. Funding wording stays
"check with the Free State of Bavaria": we do not promise a grant.

## Project pages

One template (`app/[lang]/projects/[slug]/page.tsx`): factual title, area / timeframe / tools,
problem, solution with a coded mockup, results, call to action. Three pages: news app, editorial
plan, onboarding checklist (described as a prototype).

- **Published by the team on 2026-12-21**, all three.
- **Hidden until approved.** `lib/projects.ts` → `approved` is the one switch per page. While it is
  `false` the page exists only in `next dev` and on previews, is `noindex`, unlinked and not in the
  sitemap; every other build leaves it out. Set to `true`, it goes live, into the sitemap, and its
  homepage card links to it. Only after the client has agreed.
- **Anonymous by decision (2026-12-20).** No client name, no real app names, departments, texts or
  data from the project, on these pages or in any mockup on the site. `tests/projects.test.ts`
  keeps the names that were removed from coming back.
- **Results** (`ClientResults`) show only entries with `confirmed: true`. Estimates never go in.

The slider is the strongest two seconds on the site: it makes the problem visceral before a word is
read. It was buried.

(A pricing teaser used to be on this page. Removed 2026-11-03 with the dedicated pricing page and
every `{{price:…}}` figure site-wide — see "Prices" below. `/de/pricing` and `/en/pricing`
308-redirect to the homepage.)

## Motion

**Functional scroll-driven motion only.** CSS scroll timelines (`animation-timeline: view()`),
near-zero JS, `prefers-reduced-motion` respected, every page still prerendered.

The rule: **scroll that reveals information is good; scroll that performs is not.** No scroll-jacking,
no pinned sections, no video scrubbing. The Apple product-page pattern was considered and rejected —
it sells desire to a consumer, while the visitor here is an IT lead with twenty minutes, and it would
blow both `npm run budgets` and `npm run lighthouse`.

Applied to: blocks snapping together (Baukasten), the slider wiping itself open on entry, web parts
assembling header → filter → cards.

The compare slider auto-sweeps once on first view, then a hand cursor wiggles twice and fades. It
demonstrates itself instead of asking the visitor to work it out.

**`components/site/hero-stage/` must be rebuilt.** It animates an inbox into an app — a literal
illustration of the retired headline.

## The offer panel

Silent. Bottom-right, slides in on 40% scroll / 25s / exit-intent, one border pulse, dismissible,
dismissal remembered in `localStorage`. Sticky bar on mobile.

No audio. Chrome and Safari block autoplay until the visitor interacts, so a cold visitor who reads
for five seconds without clicking hears nothing regardless — the feature would ship as risk and
deliver silence.

## DSGVO and security claims

Confirmed by the team, stated flatly, no hedging:

- Data lives in the client's own Microsoft 365 and SharePoint — Microsoft holds it, not Coditu;
  Coditu has no servers of its own in the loop (confirmed by Ahmed, unhedged — no "where possible")
- The client owns the code, the documentation and full control — no lock-in
- Keys and passwords live in a protected secret store, never in code, never in chat

A fifth, unconfirmed point was cut rather than published — `scripts/deploy-production.sh` already
refuses to deploy while `[TODO: …]` or `[PLACEHOLDER: …]` remain in `messages/`, and none do now.

## Search

Phase 1 — AI search: `llms.txt`, schema.org `Organization` + `Service`, `FAQPage` on the FAQ,
quotable fact blocks. Almost no German SharePoint shop has done this.

Phase 2 — keyword and region: `/de/spfx-entwickler`,
`/de/sharepoint-webparts-entwickeln-lassen`, regional pages (Berlin, Bayern, NRW) with the
Digitalbonus.Bayern angle. Every page needs an `/en` twin and an entry in `lib/i18n.ts` → `pages`.

## Language

All copy ships in `messages/de.ts` and `messages/en.ts` together. German is written first.

`de.ts` is marked ENTWURF — never reviewed by a native speaker. **One native-German pass over the
whole file, including the pre-existing copy, before the first outreach.** Slightly-off German on a
DSGVO page is what makes a German buyer quietly not reply.

## Still open

- Cal.com URL → `BOOKING_URL` in `lib/site-config.ts` (every booking CTA is dead until then)
- Taking over an existing codebase — yes / no / case-by-case
- Form endpoint: Next.js route handler + Resend (EU) recommended over US-hosted Formspree
- Which three web parts become genuinely interactive
- Who does the native-German review
