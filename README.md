# resilience-lab

[![ci](https://github.com/velumal09/resilience-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/velumal09/resilience-lab/actions/workflows/ci.yml)

A browser chaos and failover simulator. Break a service in the ways real services break, then apply the fix and see why it works. Pick a scenario or use free play. [Try it](https://velumal09.github.io/resilience-lab/).

## The problem

Everyone says "add retries and a circuit breaker". Fewer people can say when retries make an outage worse. This lab makes the trade-offs visible in about a minute, with no setup.

## Quick start

Open the [live demo](https://velumal09.github.io/resilience-lab/), or run it locally:

```bash
git clone https://github.com/velumal09/resilience-lab
cd resilience-lab
npm test                 # model tests, needs Node 20+
python3 -m http.server -d docs 8000
```

## Example output

Same service (4 replicas at 70% load), a few seconds after the break:

| Scenario | Broken | Fixed |
|---|---|---|
| One carrier takes 10 s | 6% available | 70% (the share that does not use that carrier), via bulkheads and timeouts |
| Traffic x3 on a fixed fleet | 0% | 33% with load shedding, 100% with autoscaling |
| Slow query | 14% | 100% with the index |
| DB primary dead | 65% | 100% with failover |
| Queue message rate x3 | 58 s lag | 0 s with KEDA |

## What is in it

52 real failure scenarios with a detailed explanation of each: what you see, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs and a short interview answer. 25 of them are runnable. There are three ways to use them: read and replay them in the library, play the Fix-it quiz (an incident starts, you read the page, flip switches, take hints, and win points), or break things freely in the sandbox. Read them all in [SCENARIOS.md](SCENARIOS.md).

| Area | Scenarios |
|---|---|
| Compute and scaling | HPA too slow for a burst, fixed fleet, overload collapse and load shedding, OOMKilled and leaks, CPU throttling, pods stuck Pending, liveness probe spiral, CrashLoopBackOff, control plane overload |
| Networking | DNS amplification (ndots), NAT port exhaustion, zone loss, 502s on deploy, TLS expiry |
| Database | primary failure, connection exhaustion when autoscaling, slow query, replica lag, migration locks |
| Cache | stampede, hard dependency and hot key |
| Threads and dependencies | one slow carrier starves every thread (bulkheads), retry storms, timeout budgets |
| Queues and async | lag with KEDA vs CPU HPA, poison messages and DLQ, duplicates and idempotency, backpressure |
| Isolation and blast radius | noisy tenant, shared control plane and cells |
| Releases and change | bad deploy and canary, config pushes |
| Operations | alert fatigue and burn-rate alerts, untested restores, secret rotation, error budget policy, disk full, log and cardinality floods, clock skew and cron, Terraform state, leaked secrets, postmortem follow-through, on-call burnout |

The tests run every runnable scenario twice, broken and fixed, and check that the break hurts and the fix works. The story and the model cannot drift apart.

## Design notes

- `docs/scenarios.js` is the catalog. `docs/sim.js` is a pure, deterministic model. One tick is one second and there is no randomness, so a scenario always gives the same result and is easy to test.
- Latency grows as `base / (1 - utilisation)`, a simple queueing curve. Past the client timeout, requests fail.
- Retries add traffic in proportion to the last error rate. They rescue only timeout failures.
- The UI is plain HTML and one module. No build step, no dependencies.
- It is a teaching model. It is not a capacity planning tool.

## License

MIT
