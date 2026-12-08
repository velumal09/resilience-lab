import test from "node:test";
import assert from "node:assert/strict";
import { createState, step, run, killReplica, killDbPrimary, applyFault } from "../docs/sim.js";

test("healthy system serves everything", () => {
  const s = createState();
  const r = run(s, {}, 10);
  assert.equal(r.availability, 100);
  assert.ok(r.p95 < 500);
});

test("same inputs give the same result", () => {
  const a = createState(), b = createState();
  run(a, { spike: 2 }, 20);
  run(b, { spike: 2 }, 20);
  assert.deepEqual(a.history, b.history);
});

test("losing a replica at 280 rps with 4 replicas causes overload", () => {
  const s = createState();
  killReplica(s);
  const r = run(s, {}, 5);
  assert.ok(r.availability < 100);
});

test("autoscaling restores capacity after losing replicas", () => {
  const s = createState();
  killReplica(s); killReplica(s);
  const r = run(s, { autoscale: true }, 15);
  assert.equal(r.availability, 100);
  assert.ok(s.replicas >= 4);
});

test("database down without failover stays down", () => {
  const s = createState();
  killDbPrimary(s);
  const r = run(s, {}, 30);
  assert.ok(r.availability <= 70);
});

test("failover brings the database back in 5 seconds", () => {
  const s = createState();
  killDbPrimary(s);
  run(s, { failover: true }, 4);
  assert.equal(s.dbUp, false);
  const r = run(s, { failover: true }, 3);
  assert.equal(s.dbUp, true);
  assert.equal(r.availability, 100);
});

test("traffic spike hurts unless autoscaling is on", () => {
  const off = createState(), on = createState();
  const a = run(off, { spike: 3 }, 30);
  const b = run(on, { spike: 3, autoscale: true }, 30);
  assert.ok(a.availability < 60);
  assert.equal(b.availability, 100);
});

test("retries rescue slow requests when there is headroom", () => {
  const plain = createState({ replicas: 8 }), retry = createState({ replicas: 8 });
  const a = run(plain, { latencyMs: 450 }, 10);
  const b = run(retry, { latencyMs: 450, retries: true }, 10);
  assert.ok(a.availability < 100);
  assert.ok(b.availability > a.availability);
});

test("retries cause a retry storm when capacity is tight", () => {
  const plain = createState(), retry = createState();
  const a = run(plain, { latencyMs: 700 }, 10);
  const b = run(retry, { latencyMs: 700, retries: true }, 10);
  assert.ok(b.availability <= a.availability);
});

test("retries do not rescue a dead database", () => {
  const d1 = createState(), d2 = createState();
  killDbPrimary(d1); killDbPrimary(d2);
  const c = run(d1, {}, 10), d = run(d2, { retries: true }, 10);
  assert.ok(d.availability <= c.availability);
});

test("circuit breaker opens during a dependency outage and gives fast failures", () => {
  const s = createState();
  applyFault(s, "carrierSlow");
  const rows = [];
  for (let i = 0; i < 12; i++) rows.push(step(s, { breaker: true }));
  assert.ok(rows.some((r) => r.breaker === "open"));
  assert.ok(rows.some((r) => r.p95 <= 20));
});
