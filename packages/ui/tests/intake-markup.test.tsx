import { describe, expect, test } from "bun:test";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderToStaticMarkup } from "react-dom/server";
import { AssessmentIntake } from "../src/assessment/AssessmentIntake";
import { copy } from "../src/assessment/copy";
import type { FetchLike } from "../src/assessment/types";

const neverCalled: FetchLike = async () => {
  throw new Error("fetch must not be called while rendering");
};

function render(backHref?: string) {
  return renderToStaticMarkup(
    <QueryClientProvider client={new QueryClient()}>
      <AssessmentIntake fetch={neverCalled} backHref={backHref} />
    </QueryClientProvider>,
  );
}

describe("S02 describe step markup", () => {
  const html = render();

  test("the description field has a visible label tied to it", () => {
    const id = html.match(/<textarea[^>]*id="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain(`<label for="${id}" class="bma-label">${copy.situationLabel}</label>`);
  });

  test("privacy hint and counter are announced with the field", () => {
    const describedBy = html.match(/<textarea[^>]*aria-describedby="([^"]+)"/)?.[1] ?? "";
    expect(describedBy.split(" ")).toHaveLength(2);
    for (const id of describedBy.split(" ")) expect(html).toContain(`id="${id}"`);
    expect(html).toContain(copy.privacyHint);
    expect(html).toContain(copy.counter(0));
  });

  test("Thai page with the logo, one h1 and the example card from the design", () => {
    expect(html).toContain('lang="th"');
    expect(html).toContain(`alt="${copy.brandAlt}"`);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain(copy.exampleTitle);
    expect(html).toContain(copy.useExample);
  });

  test("no error is shown before the person submits", () => {
    expect(html).not.toContain("aria-invalid");
    expect(html).not.toContain(copy.situationEmpty);
  });

  test("back link appears only when S01 exists", () => {
    expect(html).not.toContain(`>${copy.back}<`);
    expect(render("/")).toContain(copy.back);
  });
});
