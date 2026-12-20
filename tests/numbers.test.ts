import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { NUMBERS as N } from "@/lib/numbers";

const root = resolve(import.meta.dirname, "..");
/** "5 bis 10" and "5 to 10" read as "5–10". */
const read = (file: string) => readFileSync(resolve(root, file), "utf8").replace(/(\d+) (?:bis|to) (\d+)/g, "$1–$2");
const posts = (lang: string) => readdirSync(resolve(root, "content/blog", lang)).map((file) => read(`content/blog/${lang}/${file}`)).join("\n");

describe("plain-text copies agree with lib/numbers.ts", () => {
  it("llms.txt", () => {
    const text = read("public/llms.txt");
    expect(text).toContain(`${N.webPartsAndExtensions} web parts and extensions`);
    expect(text).toContain(`usually ${N.webPartHours} hours of work`);
    expect(text).toContain(`typically takes ${N.firstAppHours} hours`);
    expect(text).toContain(`usually takes ${N.webPartDays} days`);
    expect(text).toContain(`also ready in ${N.firstVersionDays} days`);
  });

  it.each([
    ["de", "Stunden", "Arbeitstage", "Webparts"],
    ["en", "hours", "working days", "web parts"],
  ])("blog, %s: every range of hours or days and every web part count is one of ours", (lang, hours, days, webParts) => {
    const text = posts(lang);
    const ranges = (unit: string) => new Set([...text.matchAll(new RegExp(`(\\d+–\\d+) ${unit}`, "g"))].map((m) => m[1]));
    expect(ranges(hours)).toEqual(new Set([N.webPartHours, N.firstAppHours]));
    expect(ranges(days)).toEqual(new Set([N.webPartDays]));
    const counts = new Set([...text.matchAll(new RegExp(`(\\d{2,}) ${webParts}`, "g"))].map((m) => m[1]));
    expect(counts).toEqual(new Set([N.webPartsAndExtensions]));
  });
});
