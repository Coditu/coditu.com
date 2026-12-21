import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { confirmedResults } from "@/lib/results";
import de from "@/messages/de";
import en from "@/messages/en";

/** `lib/projects.ts` decides once per build, so load it afresh for each environment. */
async function load(nodeEnv: string, vercelEnv: string) {
  vi.resetModules();
  vi.stubEnv("NODE_ENV", nodeEnv);
  vi.stubEnv("VERCEL_ENV", vercelEnv);
  return import("@/lib/projects");
}
afterEach(() => vi.unstubAllEnvs());

describe("project pages", () => {
  it("unapproved pages exist in development and on previews, and in no other build", async () => {
    expect((await load("development", "")).visibleProjects()).toHaveLength(3);
    expect((await load("production", "preview")).visibleProjects()).toHaveLength(3);
    for (const vercelEnv of ["production", ""]) {
      const { visibleProjects, approvedProjects } = await load("production", vercelEnv);
      expect(visibleProjects()).toEqual(approvedProjects());
    }
  });

  it("every published page has a card on the home page to reach it by", async () => {
    const { approvedProjects } = await load("production", "production");
    for (const t of [de, en]) {
      const linked = t.referenceSection.cards.flatMap((card) => card.project ?? []);
      expect(linked).toEqual(expect.arrayContaining(approvedProjects()));
    }
  });

  it("no unconfirmed result sits in the copy", () => {
    for (const t of [de, en]) {
      for (const key of ["news", "editorial", "onboarding"] as const) {
        const { results } = t.projectPages[key];
        expect(confirmedResults(results)).toEqual(results);
      }
    }
  });

  it("the example data stays neutral: no sector or app names that point to a client", () => {
    const copy = ["de", "en"].map((lang) => readFileSync(resolve(import.meta.dirname, `../messages/${lang}.ts`), "utf8")).join("\n");
    expect(copy).not.toMatch(/\b(Pflege|Jugend|Kita|Bildung|Care|Youth|day-care)\b|News[- ]?Cent(er|re)|News-Redaktion|Redaktionskalender/);
  });
});
