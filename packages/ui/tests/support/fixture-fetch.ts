// Test-only helper over the MOB-approved U001 test double
// (packages/ui/tests/fixtures/assess-http.json). Never import from packages/ui/src or apps/web.
import type { FetchLike } from "../../src/assessment/types";
import fixtures from "../fixtures/assess-http.json";

export type ResponseName = (typeof fixtures.responses)[number]["name"];
export const fixtureRequests = fixtures.requests;

export function fixtureResponse(name: ResponseName) {
  const found = fixtures.responses.find((r) => r.name === name);
  if (!found) throw new Error(`no fixture response named ${name}`);
  return found;
}

export interface RecordedCall {
  input: string;
  init: RequestInit;
  body: unknown;
}

/** Answers each call with the next named fixture response. Never touches the network. */
export function fixtureFetch(...names: ResponseName[]) {
  const calls: RecordedCall[] = [];
  const fetchLike: FetchLike = async (input, init) => {
    calls.push({ input, init, body: JSON.parse(String(init.body)) });
    const name = names[calls.length - 1];
    if (!name) throw new Error(`unexpected fetch call #${calls.length}`);
    const { httpStatus, body } = fixtureResponse(name);
    return new Response(JSON.stringify(body), {
      status: httpStatus,
      headers: { "content-type": "application/json" },
    });
  };
  return { fetchLike, calls };
}

/** Raw responder for shapes the fixture deliberately does not contain (malformed bodies). */
export function rawFetch(status: number, body: unknown): FetchLike {
  return async () =>
    new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}
