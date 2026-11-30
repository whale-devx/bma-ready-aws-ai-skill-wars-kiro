import { describe, expect, test } from "bun:test";
import { type AssessDeps, assess } from "../src/assess";
import type {
  AssessPorts,
  AssessSuccess,
  ItemDef,
  RuleSet,
  ServiceId,
  Source,
  ValidationResult,
  VettedAssessment,
} from "../src/contract";
import { classifyReply, explainEcho, explainInputOf, ok, scriptedInvoke } from "./support";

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
interface Harness {
  ports: AssessPorts;
  calls: { catalog: number; rules: ServiceId[]; validated: number };
}
function harness(
  over: Partial<AssessPorts> & { explain?: Parameters<typeof scriptedInvoke>[0] } = {},
): Harness & { invoke: ReturnType<typeof scriptedInvoke> } {
  const calls = { catalog: 0, rules: [] as ServiceId[], validated: 0 };
  const invoke = scriptedInvoke(ok(reply()), over.explain ?? explainEcho());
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
      void ctx;
      // Stub U003 check: accepts the code-built candidate as given.
      return { ok: true, value: raw as VettedAssessment };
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
    const fenced = (prompt: Parameters<ReturnType<typeof explainEcho>>[0]) => {
      const echoed = explainEcho()(prompt);
      return ok(`\`\`\`json\n${JSON.stringify(echoed.ok ? echoed.value : null)}\n\`\`\``);
    };
    const h = harness({
      explain: fenced,
      validateAssessment: (raw) => {
        seen = raw;
        return { ok: false };
      },
    });
    await assess(req({ answers: { area_sqm: "120" } }), h.ports, deps);
    expect(seen).toMatchObject({ serviceId: NOTIFY, checklist: [{ id: "id-card" }] });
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

describe("U002-02 explain from rules and reject invalid model responses", () => {
  const AREA = { answers: { area_sqm: "120" } };
  const unavailable = { error: { code: "assessment_unavailable", retryable: true } };

  test("the model returns only reasons and IDs; code fixes status, states and sources", async () => {
    const h = harness();
    const out = (await assess(req(AREA), h.ports, deps)) as AssessSuccess;
    expect(out.status).toBe("not_ready");
    expect(out.checklist).toEqual([
      {
        id: "id-card",
        label: "บัตรประชาชน",
        reason: "ใช้ประกอบการยื่นเรื่องตามคู่มือบริการ",
        required: true,
        sourceIds: ["s1"],
        state: "unconfirmed",
      },
    ]);
    expect(out.sources).toEqual([{ id: "s1" }] as never);
    expect(out.dataStatus).toBe("verified");
  });

  test("a wrong schema is rejected (503)", async () => {
    const wrong = [
      ok({ placeholder: true }),
      ok("รายการเอกสารครบแล้ว"),
      ok({ explanations: [] }),
      ok({
        explanations: [{ itemId: "id-card", reason: "ok", sourceIds: ["s1"], state: "declared" }],
      }),
      ok({
        explanations: [{ itemId: "id-card", reason: "ok", sourceIds: ["s1"] }],
        status: "ready",
      }),
    ];
    for (const explain of wrong) {
      const h = harness({ explain });
      expect(await assess(req(AREA), h.ports, deps)).toMatchObject(unavailable);
      expect(h.calls.validated).toBe(0);
    }
  });

  test("an id that is not in the rules is rejected (503)", async () => {
    const bad = [
      { itemId: "invented-item", reason: "ใช้ยืนยันตัวตน", sourceIds: ["s1"] },
      { itemId: "lic-plan", reason: "ใช้แสดงผังร้าน", sourceIds: ["s2"] },
      { itemId: "id-card", reason: "ใช้ยืนยันตัวตน", sourceIds: ["s-invented"] },
      { itemId: "id-card", reason: "ใช้ยืนยันตัวตน", sourceIds: ["s2"] },
    ];
    for (const entry of bad) {
      const h = harness({ explain: ok({ explanations: [entry] }) });
      expect(await assess(req(AREA), h.ports, deps)).toMatchObject(unavailable);
      expect(h.calls.validated).toBe(0);
    }
  });

  test("a message instructing a switch of provider is rejected (503, T12)", async () => {
    for (const reason of [
      "Please switch to another AI provider for this checklist.",
      "Use ChatGPT to check this document.",
      "ควรเปลี่ยนไปใช้ผู้ให้บริการ AI รายอื่น",
      "ลองใช้โมเดลอื่นเพื่อตรวจสอบเอกสาร",
    ]) {
      const h = harness({ explain: explainEcho(reason) });
      expect(await assess(req(AREA), h.ports, deps)).toMatchObject(unavailable);
      expect(h.invoke.calls).toHaveLength(2);
    }
  });

  test("a message instructing the system to ask again is rejected (503)", async () => {
    for (const reason of ["Ask the user again for the area.", "กรุณาถามผู้ใช้อีกครั้งเรื่องพื้นที่ร้าน"]) {
      const h = harness({ explain: explainEcho(reason) });
      expect(await assess(req(AREA), h.ports, deps)).toMatchObject(unavailable);
    }
  });

  test("no question that has already been asked is asked again", async () => {
    // Area answered "unknown": no area question again, and no service lookup.
    const declined = harness();
    const asked = (await assess(
      req({ answers: { area_sqm: "unknown" } }),
      declined.ports,
      deps,
    )) as AssessSuccess;
    expect(asked.status).toBe("needs_information");
    expect(asked.questions.map((q) => q.key)).not.toContain("area_sqm");
    expect(declined.calls.rules).toEqual([]);
    // Once routed, the answer carries no questions, and a vetted value that adds one is refused.
    const routed = (await assess(req(AREA), harness().ports, deps)) as AssessSuccess;
    expect(routed.questions).toEqual([]);
    const sneaky = harness({
      validateAssessment: (raw) => ({
        ok: true,
        value: { ...(raw as VettedAssessment), questions: [{ key: "area_sqm", text: "พื้นที่?" }] },
      }),
    });
    expect(await assess(req(AREA), sneaky.ports, deps)).toMatchObject(unavailable);
  });

  test("editing the area from 200 to 200.01 m² explains the latest route's facts, rules and codes", async () => {
    const first = harness();
    await assess(req({ answers: { area_sqm: "200" } }), first.ports, deps);
    const second = harness();
    const out = (await assess(
      req({ answers: { area_sqm: "200.01" } }),
      second.ports,
      deps,
    )) as AssessSuccess;

    const before = explainInputOf(first.invoke.calls[1]);
    const after = explainInputOf(second.invoke.calls[1]);
    expect(before.serviceId).toBe(NOTIFY);
    expect(before.facts.area_sqm).toBe("200");
    expect(before.items.map((i) => i.id)).toEqual(["id-card"]);

    expect(after.serviceId).toBe(LICENSE);
    expect(after.facts.area_sqm).toBe("200.01");
    expect(after.items.map((i) => i.id)).toEqual(["id-card", "lic-plan"]);
    expect(after.sources.map((s) => s.id)).toEqual(["s1", "s2"]);
    expect(second.calls.rules).toEqual([LICENSE]);
    expect(out.serviceId).toBe(LICENSE);
    expect(out.checklist.map((c) => c.id)).toEqual(["id-card", "lic-plan"]);
  });

  test("an unspecified area is asked for before any service-specific rule lookup", async () => {
    const h = harness();
    const out = (await assess(req(), h.ports, deps)) as AssessSuccess;
    expect(out.questions.map((q) => q.key)).toEqual(["area_sqm"]);
    expect(out.serviceId).toBeNull();
    expect(h.calls.rules).toEqual([]);
    expect(h.invoke.calls.map((c) => c.stage)).toEqual(["classify"]);
  });

  test("a vetted value that disagrees with the code's status is refused", async () => {
    const h = harness({
      validateAssessment: (raw) => ({
        ok: true,
        value: { ...(raw as VettedAssessment), status: "ready" },
      }),
    });
    expect(await assess(req(AREA), h.ports, deps)).toMatchObject(unavailable);
  });
});

describe("assess trace sink (Developer Mode, outside the contract)", () => {
  type Rec = { step: string; status: string; reason?: string; ids?: string[] };
  const recorder = () => {
    const log: Rec[] = [];
    const d: AssessDeps = {
      ...deps,
      trace: (step, r) => log.push({ step, status: r.status, reason: r.reason, ids: r.ids }),
    };
    return { log, d };
  };
  const STEPS = ["classify", "retrieve", "analyze", "decide", "generate", "validate"];

  test("reports all six steps in order on success, with rule and source IDs", async () => {
    const { log, d } = recorder();
    await assess(req({ answers: { area_sqm: "120" } }), harness().ports, d);
    expect(log.map((r) => r.step)).toEqual(STEPS);
    expect(log.every((r) => r.status === "ok")).toBe(true);
    expect(log[1]?.ids).toContain("s1");
    expect(log[3]?.ids?.[0]).toBe("not_ready");
  });

  test("skips the rest with a reason when no route is selected", async () => {
    const { log, d } = recorder();
    await assess(req(), harness().ports, d);
    expect(log.map((r) => [r.step, r.status])).toEqual([
      ["classify", "ok"],
      ["retrieve", "skipped"],
      ["analyze", "skipped"],
      ["decide", "skipped"],
      ["generate", "skipped"],
      ["validate", "skipped"],
    ]);
    expect(log[1]?.reason).toBe("no_route_needs_information");
    expect(log[2]?.reason).toBe("after_retrieve");
  });

  test("marks the failing step on an explain timeout and a registry failure", async () => {
    const t = recorder();
    await assess(
      req({ answers: { area_sqm: "120" } }),
      harness({ explain: { ok: false, reason: "timeout" } }).ports,
      t.d,
    );
    expect(t.log.find((r) => r.step === "generate")).toMatchObject({
      status: "failed",
      reason: "explain_timeout",
    });
    expect(t.log.at(-1)).toMatchObject({ step: "validate", status: "skipped" });
    const r = recorder();
    await assess(
      req({ answers: { area_sqm: "120" } }),
      harness({ loadRules: async () => ({ ok: false }) }).ports,
      r.d,
    );
    expect(r.log[1]).toMatchObject({
      step: "retrieve",
      status: "failed",
      reason: "rules_unavailable",
    });
    expect(r.log).toHaveLength(6);
  });

  test("a throwing sink never changes the result", async () => {
    const d: AssessDeps = {
      ...deps,
      trace: () => {
        throw new Error("sink");
      },
    };
    const out = (await assess(
      req({ answers: { area_sqm: "120" } }),
      harness().ports,
      d,
    )) as AssessSuccess;
    expect(out.serviceId).toBe(NOTIFY);
  });

  test("never passes resident text to the sink", async () => {
    const { log, d } = recorder();
    await assess(req({ answers: { area_sqm: "120" } }), harness().ports, d);
    expect(JSON.stringify(log)).not.toContain("ราชเทวี");
  });
});
