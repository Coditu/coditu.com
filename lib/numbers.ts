/**
 * Every number the site states about our own work, edited here and nowhere
 * else. `messages/*.ts` builds its sentences from these. `public/llms.txt` and
 * `content/blog/` are plain text and repeat some of them by hand;
 * `tests/numbers.test.ts` fails when they disagree.
 *
 * Only confirmed values (docs/02-POSITIONING.md, "Credibility").
 */
export const NUMBERS = {
  /** 37 web parts + 3 SharePoint extensions, counted 2026-12-20. Not "over 40". */
  webPartsAndExtensions: "40",
  /** Built, not "in use": how many are live with the client is not confirmed. */
  internalApps: "6+",
  /** Days until the first version of an internal app. */
  firstVersionDays: "1–2",
  /** Days for one new web part. */
  webPartDays: "1–2",
  webPartHours: "5–10",
  firstAppHours: "10–14",
  /** Upper limit for most change requests. */
  changeHours: "2",
} as const;
