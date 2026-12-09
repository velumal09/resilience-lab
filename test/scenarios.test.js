import test from "node:test";
import assert from "node:assert/strict";
import { SCENARIOS, CATEGORIES } from "../docs/scenarios.js";
import { runScenario, CONTROLS } from "../docs/sim.js";

const LEVEL_TEXT = ["basics", "advanced"];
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

test("every scenario has beginner, step by step and advanced teaching notes", () => {
  for (const s of SCENARIOS) {
    assert.ok(s.basics && s.basics.length > 150, `${s.id}: basics too short`);
    assert.ok(s.advanced && s.advanced.length > 200, `${s.id}: advanced too short`);
    assert.ok(Array.isArray(s.steps) && s.steps.length >= 5 && s.steps.every((x) => x.length > 20), `${s.id}: needs 5 or more real steps`);
    assert.ok(Array.isArray(s.terms) && s.terms.length >= 2 && s.terms.every((p) => p.length === 2 && p[0] && p[1].length > 15), `${s.id}: needs a glossary`);
    for (const f of LEVEL_TEXT) assert.ok(!s[f].includes(";"), `${s.id}.${f} has a semicolon`);
    for (const x of [...s.steps, ...s.terms.flat()]) assert.ok(!x.includes(";"), `${s.id}: semicolon in steps or terms`);
  }
});
