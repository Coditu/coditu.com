import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ClientResults } from "@/components/site/client-results";
import type { ClientResult } from "@/lib/results";

const result = (confirmed: boolean, label: string): ClientResult => ({
  confirmed, label, value: "v", before: "b", after: "a", method: "m",
});
const render = (results: ClientResult[]) => renderToStaticMarkup(<ClientResults locale="de" results={results} />);

describe("ClientResults", () => {
  it("renders nothing without a confirmed result", () => {
    expect(render([])).toBe("");
    expect(render([result(false, "Schätzung")])).toBe("");
  });

  it("shows only the confirmed ones, with how they were calculated", () => {
    const html = render([result(true, "Gemessen"), result(false, "Schätzung")]);
    expect(html).toContain("Gemessen");
    expect(html).toContain("So haben wir gerechnet: m");
    expect(html).not.toContain("Schätzung");
  });
});
