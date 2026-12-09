import test from "node:test";
import assert from "node:assert/strict";
import { SCENARIOS, CATEGORIES } from "../docs/scenarios.js";
import { runScenario, CONTROLS } from "../docs/sim.js";

const FIELDS = ["symptom", "why", "detect", "fixNow", "fixLong", "tradeoff", "talk", "trigger", "rootCause", "lesson"];
const cmp = { "<": (a, b) => a < b, ">": (a, b) => a > b };

test("catalog is well formed", () => {
  const ids = new Set();
  for (const s of SCENARIOS) {
    assert.ok(!ids.has(s.id), `duplicate id ${s.id}`);
    ids.add(s.id);
    assert.ok(CATEGORIES.includes(s.category), `${s.id}: unknown category`);
    for (const f of FIELDS) assert.ok(s[f] && s[f].length > (["fixNow", "trigger", "lesson"].includes(f) ? 20 : 40), `${s.id}: ${f} is missing or too short`);
  }
  assert.ok(SCENARIOS.length >= 110);
});

test("prose has no semicolons", () => {
  for (const s of SCENARIOS) for (const f of FIELDS) assert.ok(!s[f].includes(";"), `${s.id}.${f}`);
});

for (const sc of SCENARIOS.filter((s) => s.sim)) {
  test(`scenario ${sc.id}: the break hurts and the fix works`, () => {
    const [bo, bv] = sc.sim.bad, [go, gv] = sc.sim.good;
    const broken = runScenario(sc, false), fixed = runScenario(sc, true);
    assert.ok(cmp[bo](broken, bv), `${sc.id} broken score ${broken} should be ${bo} ${bv}`);
    assert.ok(cmp[go](fixed, gv), `${sc.id} fixed score ${fixed} should be ${go} ${gv}`);
  });
}

test("every fix is a known control", () => {
  for (const sc of SCENARIOS.filter((x) => x.sim)) {
    for (const k of Object.keys(sc.sim.fix)) assert.ok(k in CONTROLS, `${sc.id}: unknown control ${k}`);
    assert.ok(sc.sim.breakLabel && sc.sim.fixLabel, `${sc.id}: missing labels`);
  }
});

test("famous incidents cite a source", () => {
  const famous = SCENARIOS.filter((x) => x.category === "Famous public incidents");
  assert.ok(famous.length >= 8);
  for (const sc of famous) assert.ok(sc.sources && sc.sources.length && sc.sources.every((u) => u.startsWith("https://")), sc.id);
});
