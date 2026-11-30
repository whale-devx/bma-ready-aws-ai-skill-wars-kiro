import { describe, expect, it } from "bun:test";
import { app } from "../src/app";

describe("health", () => {
  it("returns ok for GET /api/health", async () => {
    const response = await app.fetch(new Request("http://localhost/api/health"));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("returns 404 for an unknown path", async () => {
    const response = await app.fetch(new Request("http://localhost/api/unknown"));
    expect(response.status).toBe(404);
  });
});
