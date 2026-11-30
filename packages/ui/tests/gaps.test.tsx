import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ChecklistStep, explainGaps, OverviewStep } from "../src/assessment/ResultViews";
import { resultCopy as rc } from "../src/assessment/result-copy";
import type { AssessSuccess, ChecklistItem } from "../src/assessment/types";
import { fixtureResponse } from "./support/fixture-fetch";

const notification = fixtureResponse("partial_notification_route").body as AssessSuccess;
const license = fixtureResponse("partial_license_route").body as AssessSuccess;
const missingArea = fixtureResponse("needs_information_missing_area").body as AssessSuccess;
const unsupported = fixtureResponse("unsupported").body as AssessSuccess;
const noop = () => {};
const ref = { current: null };

const item = (id: string, state: ChecklistItem["state"], required = true): ChecklistItem => ({
  id,
  label: id,
  reason: "r",
  required,
  sourceIds: ["s"],
  state,
});

/** Same shape as the observed live reply: 9 unconfirmed required items, 1 unresolved, partial. */
const liveShaped: AssessSuccess = {
  ...notification,
  checklist: [
    ...Array.from({ length: 9 }, (_, i) => item(`i${i}`, "unconfirmed")),
    item("u", "unresolved"),
  ],
};

describe("explainGaps uses only response fields", () => {
  test("live-shaped partial result: no questions, 9 to confirm, 1 unresolved, unreviewed sources", () => {
    expect(explainGaps(liveShaped)).toEqual([
      rc.gapNoQuestions,
      rc.gapUnconfirmed(9),
      rc.gapUnresolved(1),
      rc.gapReview,
    ]);
  });

  test("local declarations lower the count the person can still act on", () => {
    const declarations = Object.fromEntries(
      liveShaped.checklist.slice(0, 9).map((i) => [i.id, "declared" as const]),
    );
    expect(explainGaps(liveShaped, declarations)).toEqual([
      rc.gapNoQuestions,
      rc.gapUnresolved(1),
      rc.gapReview,
    ]);
  });

  test("items marked missing are counted separately", () => {
    expect(explainGaps(license)).toContain(rc.gapMissing(1));
    expect(explainGaps(license).some((g) => g.startsWith("ยังมี"))).toBe(false);
  });

  test("verified data adds no review line", () => {
    expect(explainGaps({ ...liveShaped, dataStatus: "verified" })).not.toContain(rc.gapReview);
  });

  test("no explanation when the route is unknown, unsupported or ready", () => {
    expect(explainGaps(missingArea)).toEqual([]);
    expect(explainGaps(unsupported)).toEqual([]);
    expect(explainGaps({ ...liveShaped, status: "ready", dataStatus: "verified" })).toEqual([]);
  });
});

describe("rendered explanations", () => {
  test("S05 lists the reasons under a heading", () => {
    const html = renderToStaticMarkup(
      <OverviewStep
        ids="t"
        result={liveShaped}
        headingRef={ref}
        onChecklist={noop}
        onHandoff={noop}
        onEdit={noop}
        onDescribe={noop}
      />,
    );
    expect(html).toContain(`>${rc.gapsTitle}</h2>`);
    expect(html).toContain(rc.gapUnconfirmed(9));
    expect(html).toContain(rc.gapReview);
  });

  const checklist = (declarations: Record<string, "declared" | "missing">) =>
    renderToStaticMarkup(
      <ChecklistStep
        ids="t"
        result={liveShaped}
        declarations={declarations}
        unsent={0}
        headingRef={ref}
        onDeclare={noop}
        onOpenSource={noop}
        onRecheck={noop}
        onBack={noop}
        onHandoff={noop}
      />,
    );

  test("S06 explains that confirming everything still cannot reach ready", () => {
    const all = Object.fromEntries(liveShaped.checklist.slice(0, 9).map((i) => [i.id, "declared"]));
    expect(checklist(all as never)).toContain(rc.allDeclaredButUnreviewed);
  });

  test("S06 does not show that note while items are still unconfirmed", () => {
    expect(checklist({})).not.toContain(rc.allDeclaredButUnreviewed);
  });
});
