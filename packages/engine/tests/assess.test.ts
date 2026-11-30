import { describe, expect, test } from "bun:test";
import { type AssessDeps, assess } from "../src/assess";
import type {
  AssessPorts,
  AssessSuccess,
  ItemDef,
  RuleSet,
  ServiceId,
  Source,
  ValidationContext,
  ValidationResult,
} from "../src/contract";
import { classifyReply, ok, scriptedInvoke } from "./support";

const NOTIFY: ServiceId = "food-premises-notification";
const LICENSE: ServiceId = "food-premises-license";
const SRC = (id: string): Source => ({
  id,
  title: id,
  url: `https://example.invalid/${id}`,
  locator: "l",
  checkedOn: "2026-11-30",
  effectiveDate: null,
});
const ITEMS: ItemDef[] = [
  { id: "id-card", label: "บัตรประชาชน", serviceIds: [NOTIFY, LICENSE], sourceIds: ["s1"] },
  { id: "lic-plan", label: "แผนผังร้าน", serviceIds: [LICENSE], sourceIds: ["s2"] },
];
function rulesFor(serviceId: ServiceId): RuleSet {
  const items = ITEMS.filter((i) => i.serviceIds.includes(serviceId));
  return {
    serviceId,
    registry: { items: ITEMS },
    rules: items.map((item) => ({ id: `r-${item.id}`, item, applies: true, required: true })),
    sources: [SRC("s1"), SRC("s2")],
    dataStatus: "verified",
    reviewed: true,
  };
}
const TEXT = "ฉันเป็นคนไทย จะเปิดร้านอาหารที่เขตราชเทวี ในนามตัวเอง และจะไปยื่นเรื่องเอง";
const reply = () =>
  classifyReply({
    district: ["ratchathewi", "เขตราชเทวี"],
    nationality: ["thai", "ฉันเป็นคนไทย"],
    applicant_type: ["natural_person", "ในนามตัวเอง"],
    filing: ["self", "จะไปยื่นเรื่องเอง"],
    premises_type: ["fixed_food_premises", "ร้านอาหาร"],
  });

const deps: AssessDeps = {
  expect: ({ rules, request }) => ({
    status: "not_ready",
    items: rules.rules
      .filter((r) => r.applies)
      .map((r) => ({
        id: r.item.id,
        required: r.required,
        state: request.missingItemIds.has(r.item.id)
          ? ("missing" as const)
          : request.declaredItemIds.has(r.item.id)
            ? ("declared" as const)
            : ("unconfirmed" as const),
      })),
  }),
};
/** Echoes what the model would return: the data in the explain payload, with reasons added. */
function modelEcho(ctx: ValidationContext, status = "not_ready") {
  const rules = ctx.rules;
  return {
    serviceId: rules.serviceId,
    status,
    questions: [],
    checklist: rules.rules.map((r) => ({
      id: r.item.id,
      label: r.item.label,
      reason: "จำเป็นต้องใช้",
      required: r.required,
      sourceIds: r.item.sourceIds,
      state: "unconfirmed",
    })),
    sources: rules.sources.map((s) => ({ id: s.id })),
    dataStatus: rules.dataStatus,
  };
}
interface Harness {
  ports: AssessPorts;
  calls: { catalog: number; rules: ServiceId[]; validated: number };
}
function harness(
  over: Partial<AssessPorts> & { explain?: Parameters<typeof scriptedInvoke>[0] } = {},
): Harness & { invoke: ReturnType<typeof scriptedInvoke> } {
  const calls = { catalog: 0, rules: [] as ServiceId[], validated: 0 };
  const invoke = scriptedInvoke(ok(reply()), over.explain ?? ok({ placeholder: true }));
  const ports: AssessPorts = {
    mode: "live",
    invoke,
    async loadCatalog() {
      calls.catalog += 1;
      return { ok: true, catalog: { items: ITEMS }, revision: "rev1" };
    },
    async loadRules(serviceId) {
      calls.rules.push(serviceId);
      return { ok: true, rules: rulesFor(serviceId) };
    },
    validateAssessment(raw, ctx): ValidationResult {
      calls.validated += 1;
      void raw;
      const m = modelEcho(ctx);
      return {
        ok: true,
        value: {
          serviceId: ctx.rules.serviceId,
          status: m.status as AssessSuccess["status"],
          questions: [],
          checklist: m.checklist.map((c) => ({ ...c, state: c.state as "unconfirmed" })),
          sources: [],
          dataStatus: "verified",
        },
      };
    },
    ...over,
  };
  return { ports, calls, invoke };
}
const req = (extra: Record<string, unknown> = {}) => ({ situation: TEXT, ...extra });

describe("assess", () => {
  test("missing area asks a follow-up and does no service-specific lookup", async () => {
    const h = harness();
    const out = (await assess(req(), h.ports, deps)) as AssessSuccess;
    expect(out.status).toBe("needs_information");
    expect(out.serviceId).toBeNull();
    expect(h.calls.rules).toEqual([]);
    expect(h.calls.catalog).toBe(0);
    expect(h.invoke.calls.map((c) => c.stage)).toEqual(["classify"]);
  });

  test("routes 200 to notification and 200.01 to license, using the latest facts", async () => {
    const a = harness();
    const r200 = (await assess(
      req({ answers: { area_sqm: "200" } }),
      a.ports,
      deps,
    )) as AssessSuccess;
    expect(r200.serviceId).toBe(NOTIFY);
    const b = harness();
    const r201 = (await assess(
      req({ answers: { area_sqm: "200.01" } }),
      b.ports,
      deps,
    )) as AssessSuccess;
    expect(r201.serviceId).toBe(LICENSE);
    expect(a.calls.rules).toEqual([NOTIFY]);
    expect(b.calls.rules).toEqual([LICENSE]);
    const explainA = a.invoke.calls[1]?.payload ?? "";
    const explainB = b.invoke.calls[1]?.payload ?? "";
    expect(explainA).toContain("food-premises-notification");
    expect(explainA).toContain("200");
    expect(explainB).toContain("food-premises-license");
    expect(explainB).toContain("200.01");
    expect(explainB).toContain("lic-plan");
    expect(explainA).not.toContain("lic-plan");
  });

  test("returns the trusted mode and a notice, and calls invoke exactly twice", async () => {
    const h = harness();
    const out = (await assess(
      req({ answers: { area_sqm: "120" } }),
      h.ports,
      deps,
    )) as AssessSuccess;
    expect(out.mode).toBe("live");
    expect(out.notice.length).toBeGreaterThan(0);
    expect(h.invoke.calls.map((c) => c.stage)).toEqual(["classify", "explain"]);
  });

  test("an explain failure is 503 and an explain timeout is 504, with no further invoke", async () => {
    const f = harness({ explain: { ok: false, reason: "failure" } });
    const out = await assess(req({ answers: { area_sqm: "120" } }), f.ports, deps);
    expect(out).toMatchObject({ error: { code: "assessment_unavailable", retryable: true } });
    expect(f.invoke.calls.length).toBe(2);
    const t = harness({ explain: { ok: false, reason: "timeout" } });
    expect(await assess(req({ answers: { area_sqm: "120" } }), t.ports, deps)).toMatchObject({
      error: { code: "timeout", retryable: true },
    });
    expect(f.calls.validated).toBe(0);
  });

  test("a classify timeout is 504 and nothing else runs", async () => {
    const invoke = scriptedInvoke({ ok: false, reason: "timeout" });
    const h = harness();
    const out = await assess(req(), { ...h.ports, invoke }, deps);
    expect(out).toMatchObject({ error: { code: "timeout" } });
    expect(invoke.calls.length).toBe(1);
    expect(h.calls.rules).toEqual([]);
  });

  test("a rejected model response is 503", async () => {
    const h = harness({ validateAssessment: () => ({ ok: false }) });
    const out = await assess(req({ answers: { area_sqm: "120" } }), h.ports, deps);
    expect(out).toMatchObject({ error: { code: "assessment_unavailable" } });
  });

  test("a registry failure is 503", async () => {
    const h = harness({ loadRules: async () => ({ ok: false }) });
    const out = await assess(req({ answers: { area_sqm: "120" } }), h.ports, deps);
    expect(out).toMatchObject({ error: { code: "assessment_unavailable" } });
    expect(h.invoke.calls.map((c) => c.stage)).toEqual(["classify"]);
  });

  test("an unknown item ID is 400 before any inference", async () => {
    const h = harness();
    const out = await assess(req({ declaredItems: ["x-unknown"] }), h.ports, deps);
    expect(out).toMatchObject({ error: { code: "invalid_request", retryable: false } });
    expect(h.invoke.calls.length).toBe(0);
  });

  test("duplicate IDs and a declared and missing pair are 400 before any catalog lookup", async () => {
    const h = harness();
    expect(
      await assess(req({ declaredItems: ["id-card", "id-card"] }), h.ports, deps),
    ).toMatchObject({
      error: { code: "invalid_request" },
    });
    expect(
      await assess(
        req({ declaredItems: ["id-card"], answers: { "item.id-card": "missing" } }),
        h.ports,
        deps,
      ),
    ).toMatchObject({ error: { code: "invalid_request" } });
    expect(h.calls.catalog).toBe(0);
    expect(h.invoke.calls.length).toBe(0);
  });

  test("a known ID with the catalog unavailable is 503 and nothing is inferred", async () => {
    const h = harness({ loadCatalog: async () => ({ ok: false }) });
    const out = await assess(req({ declaredItems: ["id-card"] }), h.ports, deps);
    expect(out).toMatchObject({ error: { code: "assessment_unavailable", retryable: true } });
    expect(h.invoke.calls.length).toBe(0);
  });

  test("a license-only ID is ignored once the area moves to the notification route", async () => {
    const h = harness();
    const out = (await assess(
      req({ declaredItems: ["lic-plan"], answers: { area_sqm: "150" } }),
      h.ports,
      deps,
    )) as AssessSuccess;
    expect(out.serviceId).toBe(NOTIFY);
    expect(h.calls.catalog).toBe(1);
    expect(h.invoke.calls[1]?.payload).not.toContain("lic-plan");
  });

  test("a rule set from another catalog revision is 503", async () => {
    const h = harness({
      loadRules: async (serviceId) => ({
        ok: true,
        rules: { ...rulesFor(serviceId), revision: "rev2" } as RuleSet,
      }),
    });
    const out = await assess(
      req({ declaredItems: ["id-card"], answers: { area_sqm: "120" } }),
      h.ports,
      deps,
    );
    expect(out).toMatchObject({ error: { code: "assessment_unavailable" } });
  });

  test("a ready result is refused outside live mode", async () => {
    const h = harness({ mode: "fixture" });
    const readyDeps: AssessDeps = { expect: (i) => ({ ...deps.expect(i), status: "ready" }) };
    const out = await assess(req({ answers: { area_sqm: "120" } }), h.ports, readyDeps);
    expect(out).toMatchObject({ error: { code: "assessment_unavailable" } });
  });

  test("a model reply given as a fenced JSON string is parsed before validation", async () => {
    let seen: unknown;
    const h = harness({
      explain: ok('```json\n{"a":1}\n```'),
      validateAssessment: (raw) => {
        seen = raw;
        return { ok: false };
      },
    });
    await assess(req({ answers: { area_sqm: "120" } }), h.ports, deps);
    expect(seen).toEqual({ a: 1 });
  });

  test("a thrown port never escapes", async () => {
    const h = harness({
      loadRules: async () => {
        throw new Error("boom");
      },
    });
    const out = await assess(req({ answers: { area_sqm: "120" } }), h.ports, deps);
    expect(out).toMatchObject({ error: { code: "assessment_unavailable" } });
  });
});
