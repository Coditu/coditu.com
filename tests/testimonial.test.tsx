import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";

import { Testimonial } from "@/components/site/testimonial";
import de from "@/messages/de";
import en from "@/messages/en";

it("shows nothing without a quote, and the quote with its source once there is one", () => {
  expect(renderToStaticMarkup(<Testimonial testimonial={null} />)).toBe("");
  const html = renderToStaticMarkup(<Testimonial testimonial={{ quote: "Q", from: "F" }} />);
  expect(html).toContain("Q</blockquote>");
  expect(html).toContain("F</figcaption>");
});

it("has a quote in both languages or in neither", () => {
  expect(de.testimonial === null).toBe(en.testimonial === null);
});
