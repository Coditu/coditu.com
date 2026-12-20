import type { MetadataRoute } from "next";

import { blogIndexPaths, blogPath, getPosts, postPaths } from "@/lib/blog";
import type { Locale } from "@/lib/i18n";
import { locales, pages } from "@/lib/i18n";
import { landingKeys, landingPaths } from "@/lib/landing-pages";
import { approvedProjects, projectPaths } from "@/lib/projects";
import { getAbsoluteUrl } from "@/lib/site-url";

const languages = (paths: Partial<Record<Locale, string>>) =>
  Object.fromEntries(Object.entries(paths).map(([locale, path]) => [locale, getAbsoluteUrl(path)]));

/** Every page in both languages, then each language's blog, then the keyword landing pages and approved project pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  // No per-page "last changed" date is tracked for these (no CMS, no commit
  // metadata at build time) — omitting `lastModified` rather than stamping
  // every build with `new Date()`, which would claim every page changed on
  // every deploy whether or not it actually did. The blog below has a real
  // date (front matter `updated`) and keeps it.
  const landing = [...landingKeys.map(landingPaths), ...approvedProjects().map(projectPaths)].flatMap((paths) => {
    return locales.map((locale) => ({
      url: getAbsoluteUrl(paths[locale]),
      changeFrequency: "monthly" as const,
      priority: 0.5,
      alternates: { languages: languages(paths) },
    }));
  });

  const blog = locales.flatMap((locale) => {
    const posts = getPosts(locale);
    if (posts.length === 0) return [];
    return [
      { url: getAbsoluteUrl(blogPath(locale)), lastModified: posts.map((post) => post.updated).sort().at(-1), changeFrequency: "weekly" as const, priority: 0.6, alternates: { languages: languages(blogIndexPaths()) } },
      ...posts.map((post) => ({
        url: getAbsoluteUrl(blogPath(locale, post.slug)),
        lastModified: post.updated,
        changeFrequency: "monthly" as const,
        priority: 0.6,
        alternates: { languages: languages(postPaths(locale, post)) },
      })),
    ];
  });

  const site = Object.entries(pages).flatMap(([key, paths]) =>
    Object.values(paths).map((path) => ({
      url: getAbsoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: key === "home" ? 1 : 0.3,
      alternates: { languages: { de: getAbsoluteUrl(paths.de), en: getAbsoluteUrl(paths.en) } },
    }))
  );
  return [...site, ...blog, ...landing];
}
