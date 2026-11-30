import { describe, expect, test } from "bun:test";
import { postAssessment } from "../src/assessment/client";
import type { AssessRequest, FetchLike } from "../src/assessment/types";
import { fixtureFetch, fixtureRequests, fixtureResponse, rawFetch } from "./support/fixture-fetch";

const missingArea = fixtureRequests.missingArea as AssessRequest;

describe("postAssessment with the approved test double (no network)", () => {
  test("posts the request as JSON to the same-origin endpoint once", async () => {
    const { fetchLike, calls } = fixtureFetch("needs_information_missing_area");
    const outcome = await postAssessment(fetchLike, missingArea);
    expect(outcome).toEqual({
      kind: "success",
      body: fixtureResponse("needs_information_missing_area").body as never,
    });
    expect(calls).toHaveLength(1);
    expect(calls[0]?.input).toBe("/api/assess");
    expect(calls[0]?.init.method).toBe("POST");
    expect(calls[0]?.body).toEqual(missingArea);
  });

  test.each(["partial_notification_route", "partial_license_route", "unsupported"] as const)(
    "accepts the %s success body",
    async (name) => {
      const { fetchLike } = fixtureFetch(name);
      expect((await postAssessment(fetchLike, missingArea)).kind).toBe("success");
    },
  );

  test.each([
    ["invalid_request", 400, false],
    ["assessment_unavailable", 503, true],
    ["timeout", 504, true],
  ] as const)(
    "%s keeps its trusted Thai message and is not retried",
    async (name, status, retryable) => {
      const { fetchLike, calls } = fixtureFetch(name);
      const outcome = await postAssessment(fetchLike, missingArea);
      expect(outcome).toEqual({ kind: "error", status, body: fixtureResponse(name).body as never });
      expect(outcome.kind === "error" && outcome.body.error.retryable).toBe(retryable);
      expect(calls).toHaveLength(1);
    },
  );

  test("a thrown fetch becomes a network outcome", async () => {
    const failing: FetchLike = async () => {
      throw new TypeError("Failed to fetch");
    };
    expect(await postAssessment(failing, missingArea)).toEqual({ kind: "network" });
  });

  test("a 200 with the wrong shape is never treated as a result", async () => {
    expect(await postAssessment(rawFetch(200, { status: "ready" }), missingArea)).toEqual({
      kind: "unexpected",
      status: 200,
    });
  });
});
