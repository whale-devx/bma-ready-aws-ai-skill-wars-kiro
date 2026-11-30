import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { type Draft, emptyDraft, prepareRequest, pruneDeclarations } from "../src/assessment/draft";
import {
  ChecklistStep,
  displayedState,
  HandoffStep,
  OverviewStep,
} from "../src/assessment/ResultViews";
import {
  resultCopy,
  safeHttpsUrl,
  serviceName,
  statusTag,
  thaiDate,
} from "../src/assessment/result-copy";
import type { AssessSuccess, ChecklistItem } from "../src/assessment/types";
import { fixtureResponse } from "./support/fixture-fetch";

const license = fixtureResponse("partial_license_route").body as AssessSuccess;
const notification = fixtureResponse("partial_notification_route").body as AssessSuccess;
const noop = () => {};
const ref = { current: null };

describe("declarations follow the contract channels", () => {
  test("declared → declaredItems, missing → answers item.<id>, unconfirmed → omitted", () => {
    const draft: Draft = {
      ...emptyDraft,
      situation: "ร้าน",
      declarations: { b: "declared", a: "declared", c: "missing" },
    };
    const result = prepareRequest(draft);
    expect(result.ok && result.request).toEqual({
      situation: "ร้าน",
      answers: { "item.c": "missing" },
      declaredItems: ["a", "b"],
    });
  });

  test("FR-06: missing then present shows the latest state; untouched items keep theirs", () => {
    const [first, second] = license.checklist as [ChecklistItem, ChecklistItem];
    let declarations: Draft["declarations"] = { [first.id]: "missing" };
    expect(displayedState(first, declarations)).toBe("missing");
    declarations = { [first.id]: "declared" };
    expect(displayedState(first, declarations)).toBe("declared");
    expect(displayedState(second, declarations)).toBe(second.state);
  });

  test("an unresolved item cannot be declared complete", () => {
    const item: ChecklistItem = { ...(license.checklist[0] as ChecklistItem), state: "unresolved" };
    expect(displayedState(item, { [item.id]: "declared" })).toBe("unresolved");
  });

  test("route change drops declarations for items no longer listed", () => {
    const kept = notification.checklist.map((i) => i.id);
    const declarations = {
      [kept[0] as string]: "declared",
      "license-only-item": "missing",
    } as const;
    expect(pruneDeclarations(declarations, kept)).toEqual({ [kept[0] as string]: "declared" });
  });
});

describe("S05 overview", () => {
  const html = renderToStaticMarkup(
    <OverviewStep
      ids="t"
      result={license}
      headingRef={ref}
      onChecklist={noop}
      onHandoff={noop}
      onEdit={noop}
      onDescribe={noop}
    />,
  );
  test("names the official procedure with the status in text", () => {
    expect(html).toContain(serviceName["food-premises-license"]);
    expect(html).toContain(statusTag.not_ready.label);
  });
  test("shows the partial-coverage notice and the server notice", () => {
    expect(html).toContain(resultCopy.partial);
    expect(html).toContain(license.notice);
  });
  test("never shows a ready or approval claim for this result", () => {
    expect(html).not.toContain(statusTag.ready.label);
    expect(html).not.toContain(resultCopy.notApproval);
  });
});

describe("S06 checklist", () => {
  const html = renderToStaticMarkup(
    <ChecklistStep
      ids="t"
      result={license}
      declarations={{}}
      unsent={0}
      headingRef={ref}
      onDeclare={noop}
      onOpenSource={noop}
      onRecheck={noop}
      onBack={noop}
      onHandoff={noop}
    />,
  );
  test("one row per item with label, reason, required tag and data-item-id", () => {
    for (const item of license.checklist) {
      expect(html).toContain(`data-item-id="${item.id}"`);
      expect(html).toContain(item.label);
      expect(html).toContain(item.reason);
    }
    expect(html).toContain(resultCopy.required);
  });
  test("each row has a named radio group and a keyboard-reachable source button", () => {
    expect(html.match(/<fieldset/g)).toHaveLength(license.checklist.length);
    expect(html.match(/<input type="radio"/g)).toHaveLength(license.checklist.length * 3);
    expect(html.match(new RegExp(`aria-label="${resultCopy.checkSource}: `, "g"))?.length).toBe(
      license.checklist.reduce((n, i) => n + i.sourceIds.length, 0),
    );
  });
  test("partial coverage is stated on the checklist too", () => {
    expect(html).toContain(resultCopy.partial);
  });
});

describe("S10 handoff and link safety", () => {
  test("only HTTPS destinations become links, opened in a new tab", () => {
    expect(safeHttpsUrl("https://gov.bangkok.go.th/ServiceDetail?id=1")).toBeTruthy();
    expect(safeHttpsUrl("http://gov.bangkok.go.th/")).toBeNull();
    expect(safeHttpsUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpsUrl("not a url")).toBeNull();
    const html = renderToStaticMarkup(
      <HandoffStep ids="t" result={license} headingRef={ref} onBack={noop} />,
    );
    expect(html).toContain(resultCopy.handoffNotice);
    expect(html).toContain('target="_blank" rel="noopener noreferrer"');
  });

  test("with no safe source it refers to the district office instead of inventing a link", () => {
    const result = {
      ...license,
      sources: [{ ...license.sources[0], url: "http://x" }],
    } as AssessSuccess;
    const html = renderToStaticMarkup(
      <HandoffStep ids="t" result={result} headingRef={ref} onBack={noop} />,
    );
    expect(html).toContain(resultCopy.noChannels);
    expect(html).not.toContain("<a ");
  });

  test("dates read in Thai", () => {
    expect(thaiDate("2026-11-30")).toBe("30 พฤศจิกายน 2569");
    expect(thaiDate("soon")).toBe("soon");
  });
});
