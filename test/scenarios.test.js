import test from "node:test";
import assert from "node:assert/strict";
import { SCENARIOS, CATEGORIES } from "../docs/scenarios.js";
import { runScenario } from "../docs/sim.js";

const FIELDS = ["symptom", "why", "detect", "fixNow", "fixLong", "tradeoff", "talk"];
const cmp = { "<": (a, b) => a < b, ">": (a, b) => a > b };

test("catalog is well formed", () => {
  const ids = new Set();
  for (const s of SCENARIOS) {
    assert.ok(!ids.has(s.id), `duplicate id ${s.id}`);
    ids.add(s.id);
    assert.ok(CATEGORIES.includes(s.category), `${s.id}: unknown category`);
    for (const f of FIELDS) assert.ok(s[f] && s[f].length > (f === "fixNow" ? 25 : 60), `${s.id}: ${f} is missing or too short`);
  }
  assert.ok(SCENARIOS.length >= 30);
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
