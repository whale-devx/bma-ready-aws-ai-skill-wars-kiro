import { describe, expect, test } from "bun:test";
import { postAssessment } from "../src/assessment/client";
import { emptyDraft, prepareRequest } from "../src/assessment/draft";
import { clearStalePicks, createLatestGate } from "../src/assessment/latest";
import type { AssessSuccess, FetchLike } from "../src/assessment/types";
import { fixtureFetch, fixtureResponse } from "./support/fixture-fetch";

const situation = "ร้านกาแฟในเขตราชเทวี";
const body = (name: Parameters<typeof fixtureResponse>[0]) =>
  JSON.stringify(fixtureResponse(name).body);

describe("latest answer wins (fixture double, no network)", () => {
  test("a late reply for area 180 never replaces the reply for area 220", async () => {
    const releases: Array<() => void> = [];
    const fetchLike: FetchLike = (_input, init) =>
      new Promise((resolve) => {
        const area = JSON.parse(String(init.body)).answers.area_sqm;
        const name = area === "180" ? "partial_license_route" : "partial_notification_route";
        releases.push(() =>
          resolve(
            new Response(body(name), {
              status: 200,
              headers: { "content-type": "application/json" },
            }),
          ),
        );
      });

    const gate = createLatestGate();
    let shown: AssessSuccess | null = null;
    const send = async (area: string) => {
      const ticket = gate.begin();
      const outcome = await postAssessment(fetchLike, { situation, answers: { area_sqm: area } });
      if (gate.isLatest(ticket) && outcome.kind === "success") shown = outcome.body;
    };

    const first = send("180");
    const second = send("220");
    releases[1]?.(); // 220 answers first
    releases[0]?.(); // 180 answers last
    await Promise.all([first, second]);

    expect((shown as AssessSuccess | null)?.serviceId).toBe(
      (fixtureResponse("partial_notification_route").body as AssessSuccess).serviceId,
    );
  });

  test("cancelling makes a pending reply stale", () => {
    const gate = createLatestGate();
    const ticket = gate.begin();
    gate.invalidate();
    expect(gate.isLatest(ticket)).toBe(false);
  });
});

describe("retry after 503 and 504 (fixture double, no network)", () => {
  const picked = {
    ...emptyDraft,
    situation,
    area: { text: "220", unknown: false },
    declarations: { "sample-item-id-card": "declared" as const },
  };

  test.each(["assessment_unavailable", "timeout"] as const)(
    "%s keeps the entered values, clears stale picks, sends once and shows the new result",
    async (name) => {
      const { fetchLike, calls } = fixtureFetch(name, "partial_notification_route");
      const failed = prepareRequest(picked);
      if (!failed.ok) throw new Error("draft should be valid");
      const first = await postAssessment(fetchLike, failed.request);
      expect(first.kind === "error" && first.body.error.retryable).toBe(true);
      expect(calls).toHaveLength(1); // no automatic retry

      const kept = clearStalePicks(picked);
      expect(kept.situation).toBe(situation);
      expect(kept.area).toEqual({ text: "220", unknown: false });
      expect(kept.declarations).toEqual({});

      const again = prepareRequest(kept);
      if (!again.ok) throw new Error("kept draft should be valid");
      const second = await postAssessment(fetchLike, again.request);
      expect(second.kind).toBe("success");
      expect(calls).toHaveLength(2);
      expect(calls[1]?.body).toEqual({ situation, answers: { area_sqm: "220" } });
    },
  );

  test("400 is not retryable: the user must correct the data", async () => {
    const { fetchLike } = fixtureFetch("invalid_request");
    const outcome = await postAssessment(fetchLike, { situation });
    expect(outcome.kind === "error" && outcome.body.error.retryable).toBe(false);
  });
});

describe("stale document picks", () => {
  test("changed facts drop the picks, unchanged drafts are returned as is", () => {
    const withPicks = {
      ...emptyDraft,
      declarations: { a: "declared" as const, b: "missing" as const },
    };
    expect(clearStalePicks(withPicks).declarations).toEqual({});
    expect(clearStalePicks(emptyDraft)).toBe(emptyDraft);
  });
});
