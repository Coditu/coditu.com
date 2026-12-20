import { describe, expect, it } from "vitest";

import { landingKeys } from "@/lib/landing-pages";
import de from "@/messages/de";
import en from "@/messages/en";

describe("service pages", () => {
  it("no two pages share a sentence: each says something of its own", () => {
    for (const t of [de, en]) {
      const texts = landingKeys.flatMap((key) => {
        const p = t.landingPages[key];
        return [
          p.meta.description,
          p.intro,
          p.priceLine,
          ...p.points.flatMap((point) => [point.title, point.text]),
          ...p.faq.items.flatMap((item) => [item.question, item.answer]),
        ].flatMap((text) => text.split(/(?<=[.!?]) /));
      });
      const repeated = texts.filter((text, i) => text.length > 20 && texts.indexOf(text) !== i);
      expect(repeated).toEqual([]);
    }
  });
});
