import { getMessages, locales, type Locale } from "@/lib/i18n";

/**
 * Project pages (app/[lang]/projects/[slug]/page.tsx). `approved` is the one
 * switch: `true` only once the client has agreed to the page. It puts the page
 * on the live site, into the sitemap and search engines, and links its card on
 * the home page. Copy in messages/*.ts "projectPages".
 */
const approved = { news: false, editorial: false, onboarding: false };
export type ProjectKey = keyof typeof approved;

export const isApproved = (key: ProjectKey) => approved[key];
export const approvedProjects = () => (Object.keys(approved) as ProjectKey[]).filter(isApproved);

/** Unapproved pages exist only in `next dev` and on preview deployments; any other build leaves them out. */
const showDrafts = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";
export const visibleProjects = () => (showDrafts ? (Object.keys(approved) as ProjectKey[]) : approvedProjects());

/** This page's path in every language — for hreflang, the language switch and the sitemap. */
export const projectPaths = (key: ProjectKey) =>
  Object.fromEntries(locales.map((locale) => [locale, `/${locale}/projects/${getMessages(locale).projectPages[key].slug}`])) as Record<
    Locale,
    string
  >;

export const findProject = (lang: Locale, slug: string) =>
  visibleProjects().find((key) => getMessages(lang).projectPages[key].slug === slug);
