import { describe, expect, test } from "bun:test";
import type { AssessSuccess } from "../src/contract";
import { type IntakeOutcome, runIntake } from "../src/intake";
import { classifyReply, ok, scriptedInvoke } from "./support";

// Thai sample texts used across the suite. Each fact the reply states quotes the text exactly.
const CAFE_80_NO_SCOPE = "อยากเปิดร้านกาแฟเล็ก ๆ ขนาด 80 ตารางเมตร";
const ALL_BUT_DISTRICT = "ฉันเป็นคนไทย จะเปิดร้านอาหารขนาด 120 ตร.ม. ในนามตัวเอง และจะไปยื่นเรื่องเอง";
const ALL_BUT_AREA = "ฉันเป็นคนไทย จะเปิดร้านอาหารที่เขตราชเทวี ในนามตัวเอง และจะไปยื่นเรื่องเอง";
const FULL_120 = "ฉันเป็นคนไทย จะเปิดร้านอาหารที่เขตราชเทวี ขนาด 120 ตร.ม. ในนามตัวเอง และจะไปยื่นเรื่องเอง";
const BANGRAK = "ฉันเป็นคนไทย จะเปิดร้านอาหารที่เขตบางรัก ขนาด 120 ตร.ม. ในนามตัวเอง และจะไปยื่นเรื่องเอง";
const FOOD_CART = "จะขายอาหารด้วยรถเข็นแถวเขตราชเทวี";

const applicant = {
  nationality: ["thai", "ฉันเป็นคนไทย"],
  applicant_type: ["natural_person", "ในนามตัวเอง"],
  filing: ["self", "จะไปยื่นเรื่องเอง"],
  premises_type: ["fixed_food_premises", "ร้านอาหาร"],
} as const satisfies Parameters<typeof classifyReply>[0];

/** Reply for FULL_120: every fact stated, 120 m² in Ratchathewi. */
const fullReply = () =>
  classifyReply({
    ...applicant,
    district: ["ratchathewi", "เขตราชเทวี"],
    area_sqm: ["120", "120 ตร.ม."],
  });

function body(outcome: IntakeOutcome): AssessSuccess {
  if (outcome.kind !== "respond") throw new Error(`expected respond, got ${outcome.kind}`);
  return outcome.body;
}

function expectNoRoute(result: AssessSuccess, status: AssessSuccess["status"]) {
  expect(result.status).toBe(status);
  expect(result.serviceId).toBeNull();
  expect(result.checklist).toEqual([]);
  expect(result.sources).toEqual([]);
}

describe("unstated facts stay unknown (T02, T05)", () => {
  test("text without district or nationality never fills them", async () => {
    const invoke = scriptedInvoke(
      ok(
        classifyReply({
          premises_type: ["fixed_food_premises", "ร้านกาแฟ"],
          area_sqm: ["80", "80 ตารางเมตร"],
        }),
      ),
    );
    const outcome = await runIntake({ situation: CAFE_80_NO_SCOPE }, { invoke, mode: "fixture" });
    if (outcome.kind !== "respond") throw new Error(outcome.kind);
    expect(outcome.facts.district).toBe("unknown");
    expect(outcome.facts.nationality).toBe("unknown");
    expect(outcome.facts.areaMicro).toBe(80_000_000n);
    expectNoRoute(outcome.body, "needs_information");
    expect(outcome.body.questions.map((q) => q.key)).toEqual([
      "district",
      "applicant_type",
      "nationality",
      "filing",
    ]);
  });

  test("a model that claims a district without quoting it is rejected, not trusted", async () => {
    const invoke = scriptedInvoke(
      ok(
        classifyReply({
          district: ["ratchathewi", "เขตราชเทวี"],
          premises_type: ["fixed_food_premises", "ร้านกาแฟ"],
        }),
      ),
    );
    const outcome = await runIntake({ situation: CAFE_80_NO_SCOPE }, { invoke, mode: "fixture" });
    expect(outcome).toEqual({
      kind: "error",
      body: { error: expect.objectContaining({ code: "assessment_unavailable", retryable: true }) },
    });
  });
});

describe("FR-02 / FR-04 focused follow-up questions", () => {
  test("only district missing asks only for the district", async () => {
    const invoke = scriptedInvoke(
      ok(classifyReply({ ...applicant, area_sqm: ["120", "120 ตร.ม."] })),
    );
    const result = body(
      await runIntake({ situation: ALL_BUT_DISTRICT }, { invoke, mode: "fixture" }),
    );
    expectNoRoute(result, "needs_information");
    expect(result.questions).toHaveLength(1);
    expect(result.questions[0]?.key).toBe("district");
    expect(result.questions[0]?.text).toContain("เขต");
  });

  test("only area missing asks only for the area (T05)", async () => {
    const invoke = scriptedInvoke(
      ok(classifyReply({ ...applicant, district: ["ratchathewi", "เขตราชเทวี"] })),
    );
    const result = body(await runIntake({ situation: ALL_BUT_AREA }, { invoke, mode: "fixture" }));
    expectNoRoute(result, "needs_information");
    expect(result.questions.map((q) => q.key)).toEqual(["area_sqm"]);
    expect(result.questions[0]?.text).toContain("ตารางเมตร");
  });

  test("answering district 'unknown' gives a way forward and does not ask again", async () => {
    const invoke = scriptedInvoke(
      ok(classifyReply({ ...applicant, area_sqm: ["120", "120 ตร.ม."] })),
    );
    const result = body(
      await runIntake(
        { situation: ALL_BUT_DISTRICT, answers: { district: "unknown" } },
        { invoke, mode: "fixture" },
      ),
    );
    expectNoRoute(result, "needs_information");
    expect(result.questions).toEqual([]);
    expect(result.notice).toContain("ไม่ถามซ้ำ");
    expect(result.notice).toContain("สำนักงานเขต");
  });

  test("answering area 'unknown' keeps other questions but drops the area one", async () => {
    const invoke = scriptedInvoke(
      ok(classifyReply({ premises_type: ["fixed_food_premises", "ร้านกาแฟ"] })),
    );
    const result = body(
      await runIntake(
        { situation: CAFE_80_NO_SCOPE, answers: { area_sqm: "unknown" } },
        { invoke, mode: "fixture" },
      ),
    );
    const keys = result.questions.map((q) => q.key);
    expect(keys).not.toContain("area_sqm");
    expect(keys).toContain("district");
    expect(result.notice).toContain("พื้นที่ร้าน");
  });
});

describe("unsupported only for clearly out-of-scope facts (T08)", () => {
  test("a stated district outside Ratchathewi returns unsupported with a referral", async () => {
    const invoke = scriptedInvoke(
      ok(
        classifyReply({
          ...applicant,
          district: ["other", "เขตบางรัก"],
          area_sqm: ["120", "120 ตร.ม."],
        }),
      ),
    );
    const result = body(await runIntake({ situation: BANGRAK }, { invoke, mode: "fixture" }));
    expectNoRoute(result, "unsupported");
    expect(result.questions).toEqual([]);
    expect(result.notice).toContain("ราชเทวี");
    expect(result.notice).toContain("สำนักงานเขต");
  });

  test("a stated non-fixed activity (food cart) returns unsupported", async () => {
    const invoke = scriptedInvoke(
      ok(
        classifyReply({
          district: ["ratchathewi", "เขตราชเทวี"],
          premises_type: ["other", "รถเข็น"],
        }),
      ),
    );
    const result = body(await runIntake({ situation: FOOD_CART }, { invoke, mode: "fixture" }));
    expectNoRoute(result, "unsupported");
  });

  test("an unknown district is a question, never unsupported", async () => {
    const invoke = scriptedInvoke(
      ok(classifyReply({ premises_type: ["fixed_food_premises", "ร้านกาแฟ"] })),
    );
    const result = body(
      await runIntake({ situation: CAFE_80_NO_SCOPE }, { invoke, mode: "fixture" }),
    );
    expect(result.status).toBe("needs_information");
  });

  test("area above the 300 m² pilot scope is unsupported", async () => {
    const invoke = scriptedInvoke(ok(fullReply()));
    const result = body(
      await runIntake(
        { situation: FULL_120, answers: { area_sqm: "300.5" } },
        { invoke, mode: "fixture" },
      ),
    );
    expectNoRoute(result, "unsupported");
  });
});

describe("edited answers override extracted text", () => {
  test("edited area changes the route away from the narrative value (T04)", async () => {
    const invoke = scriptedInvoke(ok(fullReply()));
    const outcome = await runIntake(
      { situation: FULL_120, answers: { area_sqm: "250" } },
      { invoke, mode: "fixture" },
    );
    expect(outcome).toMatchObject({ kind: "routed", serviceId: "food-premises-license" });
  });

  test("edited district overrides a district stated in the text", async () => {
    const invoke = scriptedInvoke(ok(fullReply()));
    const result = body(
      await runIntake(
        { situation: FULL_120, answers: { district: "other" } },
        { invoke, mode: "fixture" },
      ),
    );
    expect(result.status).toBe("unsupported");
  });

  test("an edited answer fills a fact the text did not state", async () => {
    const invoke = scriptedInvoke(
      ok(classifyReply({ ...applicant, area_sqm: ["120", "120 ตร.ม."] })),
    );
    const outcome = await runIntake(
      { situation: ALL_BUT_DISTRICT, answers: { district: "ratchathewi" } },
      { invoke, mode: "fixture" },
    );
    expect(outcome).toMatchObject({ kind: "routed", serviceId: "food-premises-notification" });
  });

  test("an explicit 'unknown' answer overrides a value stated in older prose", async () => {
    const invoke = scriptedInvoke(ok(fullReply()));
    const result = body(
      await runIntake(
        { situation: FULL_120, answers: { area_sqm: "unknown" } },
        { invoke, mode: "fixture" },
      ),
    );
    expectNoRoute(result, "needs_information");
    expect(result.questions).toEqual([]);
  });
});

describe("area threshold routing (T02, T03, T04)", () => {
  const cases: Array<[string, string]> = [
    ["80", "food-premises-notification"],
    ["200", "food-premises-notification"],
    ["200.000001", "food-premises-license"],
    ["200.1", "food-premises-license"],
    ["300", "food-premises-license"],
  ];
  for (const [area, serviceId] of cases) {
    test(`${area} m² routes to ${serviceId}`, async () => {
      const invoke = scriptedInvoke(ok(fullReply()));
      const outcome = await runIntake(
        { situation: FULL_120, answers: { area_sqm: area } },
        { invoke, mode: "fixture" },
      );
      expect(outcome).toMatchObject({ kind: "routed", serviceId });
    });
  }
});

describe("invalid requests return 400 before any invoke (T06)", () => {
  const bad: Array<[string, { situation: unknown; answers?: unknown }]> = [
    ["empty situation", { situation: "   " }],
    ["non-string situation", { situation: 42 }],
    ["situation over 2000 code points", { situation: "ก".repeat(2001) }],
    ["negative area", { situation: FULL_120, answers: { area_sqm: "-5" } }],
    ["zero area", { situation: FULL_120, answers: { area_sqm: "0" } }],
    ["exponent area", { situation: FULL_120, answers: { area_sqm: "1e3" } }],
    ["non-numeric area", { situation: FULL_120, answers: { area_sqm: "สองร้อย" } }],
    ["seven decimals", { situation: FULL_120, answers: { area_sqm: "1.1234567" } }],
    ["unknown answer key", { situation: FULL_120, answers: { city: "bangkok" } }],
    ["bad enum value", { situation: FULL_120, answers: { district: "bangrak" } }],
    ["non-string answer", { situation: FULL_120, answers: { area_sqm: 120 } }],
    ["array answers", { situation: FULL_120, answers: [] }],
  ];
  for (const [name, request] of bad) {
    test(name, async () => {
      const invoke = scriptedInvoke();
      const outcome = await runIntake(request, { invoke, mode: "fixture" });
      expect(outcome).toEqual({
        kind: "error",
        body: { error: expect.objectContaining({ code: "invalid_request", retryable: false }) },
      });
      expect(invoke.calls).toHaveLength(0);
    });
  }
});

describe("port failures never become a result (T09, T11)", () => {
  test("classify timeout maps to timeout, retryable, single call", async () => {
    const invoke = scriptedInvoke({ ok: false, reason: "timeout" });
    const outcome = await runIntake({ situation: FULL_120 }, { invoke, mode: "live" });
    expect(outcome).toEqual({
      kind: "error",
      body: { error: expect.objectContaining({ code: "timeout", retryable: true }) },
    });
    expect(invoke.calls).toHaveLength(1);
  });

  test("classify failure maps to assessment_unavailable, single call", async () => {
    const invoke = scriptedInvoke({ ok: false, reason: "failure" });
    const outcome = await runIntake({ situation: FULL_120 }, { invoke, mode: "live" });
    expect(outcome).toMatchObject({
      kind: "error",
      body: { error: { code: "assessment_unavailable" } },
    });
    expect(invoke.calls).toHaveLength(1);
  });

  test("a throwing port maps to assessment_unavailable", async () => {
    const invoke = scriptedInvoke(new Error("spawn failed"));
    const outcome = await runIntake({ situation: FULL_120 }, { invoke, mode: "live" });
    expect(outcome).toMatchObject({
      kind: "error",
      body: { error: { code: "assessment_unavailable" } },
    });
  });

  test("malformed model output maps to assessment_unavailable, single call", async () => {
    const invoke = scriptedInvoke(ok("ร้านนี้น่าจะอยู่ราชเทวีครับ"));
    const outcome = await runIntake({ situation: FULL_120 }, { invoke, mode: "live" });
    expect(outcome).toMatchObject({
      kind: "error",
      body: { error: { code: "assessment_unavailable" } },
    });
    expect(invoke.calls).toHaveLength(1);
  });
});

describe("intake never claims readiness", () => {
  test("no intake outcome is ready or carries a checklist", async () => {
    const scenarios: Array<[string, unknown, Record<string, string>?]> = [
      [CAFE_80_NO_SCOPE, classifyReply({ premises_type: ["fixed_food_premises", "ร้านกาแฟ"] })],
      [FULL_120, fullReply()],
      [BANGRAK, classifyReply({ district: ["other", "เขตบางรัก"] })],
      [FULL_120, fullReply(), { area_sqm: "unknown", district: "unknown" }],
    ];
    for (const [situation, reply, answers] of scenarios) {
      const outcome = await runIntake(
        { situation, answers },
        { invoke: scriptedInvoke(ok(reply)), mode: "live" },
      );
      if (outcome.kind === "respond") {
        expect(outcome.body.status).not.toBe("ready");
        expect(outcome.body.checklist).toEqual([]);
        expect(outcome.body.mode).toBe("live");
      } else {
        expect(outcome.kind).toBe("routed");
      }
    }
  });
});
