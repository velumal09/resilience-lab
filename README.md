# resilience-lab

[![ci](https://github.com/velumal09/resilience-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/velumal09/resilience-lab/actions/workflows/ci.yml)

**Learn SRE by breaking things.** 138 real incident scenarios and concepts explained in depth, 66 of them runnable with live charts. For each one you get what you see, a plain-words explanation for beginners, a numbered step-by-step timeline, a glossary, the trigger, the underlying root cause, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson learned and a short interview answer.

**[Open the live lab](https://velumal09.github.io/resilience-lab/)** or read everything in [SCENARIOS.md](SCENARIOS.md).

## The problem

Everyone says "add retries and a circuit breaker". Fewer people can say when retries make an outage worse, why autoscaling can break a database, or what actually went wrong in the big public outages. This lab makes those trade-offs visible in a minute, with no setup, and explains the concepts in detail.

## Three ways to use it

| Mode | What it is | Good for |
|---|---|---|
| **Learn** | A searchable library of 138 scenarios and concepts. Open one to read the full write-up. Runnable ones have a live console: replay the failure, replay with the fix on, or flip the fix while it runs. | Studying a concept in depth |
| **Fix-it quiz** | You are on call. A random incident starts, the clock runs, the error budget burns. You read the page, flip fix switches (they act on the live system) and take hints if stuck. Fix it and the graphs recover. You score points for speed, few hints and few wrong guesses. | Testing yourself, interview practice |
| **Sandbox** | No goal. Inject any of 26 faults, turn any of 35 fixes on and off, change traffic, message rate and latency. | Building intuition |

**Runnable** means the scenario is simulated (live charts, an incident clock, an error-budget meter and a fix you can apply). **Explained** means a deep-dive write-up without a simulation. **Public incident** means it is based on a published post-mortem and links to it.

## What the console shows

An incident clock (one tick is one minute of incident time), a status pill (healthy, incident, mitigating, resolved), requests succeeding, the share of a 99.9 percent monthly error budget already burned, the number of failed requests so far, p95 latency, annotated charts with markers for the incident, your fixes and the resolution, an event timeline, and gauges for replicas, utilisation, database load, cache hit rate, thread pool use and queue lag.

## What is covered

| Topic | Scenarios |
|---|---|
| Compute and scaling | HPA too slow for a burst, fixed fleet, overload collapse and load shedding, OOMKilled and leaks, CPU throttling, pods Pending, liveness probe spiral, CrashLoopBackOff, control plane overload |
| Networking | DNS amplification (ndots), NAT port exhaustion, zone loss, 502s on deploy, TLS expiry, unbalanced gRPC load, ingress 504s, regional failover and DNS |
| Database | primary failure, split brain and fencing, connection exhaustion when autoscaling, slow query, replica lag, migration locks, hot shards |
| Cache | stampede, hard dependency and hot key |
| Threads and dependencies | one slow carrier starves every thread (bulkheads), retry storms, timeout budgets, vendor 429s, GC pauses |
| Queues and async | lag with KEDA vs CPU HPA, poison messages and DLQ, duplicates and idempotency, backpressure, producer floods, consumer rebalances |
| Isolation and blast radius | noisy tenant, shared control plane and cells, bot floods, over-broad IAM |
| Releases and change | bad deploy and canary, config pushes, Terraform state, WAF false positives |
| Operations | alert fatigue and burn-rate alerts, untested restores, secret rotation and leaks, error budget policy, disk full, observability cost, clock skew and cron, postmortem follow-through, on-call burnout |
| Famous public incidents | Facebook 2021 (BGP and out-of-band access), Knight Capital 2012 (partial deploy), CrowdStrike 2024 (content update), Cloudflare 2019 (regex), GitLab 2017 (deleted database), AWS S3 2017 (typo), Roblox 2021 (shared control plane), Atlassian 2022 (script deleted sites), Reddit 2023 (Kubernetes upgrade), OpenAI 2024 (control plane overload), Datadog 2023 (automatic OS update), AWS 2025 (DynamoDB DNS), Cloudflare 2025 (generated file), Google Cloud 2025 (policy data crash), Azure Front Door 2025 (bypassed checks) |
| Incident response method | first 15 minutes and roles, latency triage, capacity planning for a launch, customer communication |

The public incident entries summarise the published post-mortems in my own words and link to the sources. Where a detail comes only from press reports, the text says so.

## Quick start

Open the [live demo](https://velumal09.github.io/resilience-lab/), or run it locally:

```bash
git clone https://github.com/velumal09/resilience-lab
cd resilience-lab
npm test                                 # model and catalog tests, Node 20+
python3 -m http.server -d docs 8000      # then open http://localhost:8000
```

## Example output

Same service (4 replicas at 70% load), a few minutes after the break:

| Scenario | Broken | Fixed |
|---|---|---|
| One carrier takes 10 s | 6% succeeding | 70% (the share that does not use that carrier), via bulkheads and timeouts |
| Traffic x3 on a fixed fleet | 0% | 33% with load shedding, 100% with autoscaling |
| Slow query | 14% | 100% with the index |
| Bot flood | 0% | 100% with WAF rules at the edge |
| DB primary dead | 65% | 100% with failover |
| Queue message rate x3 | 58 s lag | 0 s with KEDA |

## Design notes

- `docs/sim.js` is a pure, deterministic model. One tick is one minute of incident time, there is no randomness, so a scenario always gives the same result and is easy to test. It models replicas, a thread pool and a third-party dependency (Little's law), a cache, a database with a connection limit, DNS, NAT, a queue with consumers, deploys, zones and tenants.
- `docs/scenarios.js` is the catalog, `docs/insights.js` holds the trigger, root cause and lesson for the first batch, and `docs/batch2.js` and `docs/batch3.js` hold later batches with those fields inline. `docs/app.js` is the UI, plain JavaScript with no build step and no dependencies.
- Runnable scenarios carry their own break, fix and pass or fail thresholds. The tests run every one twice, broken and fixed, and check that the break hurts and the fix works, so the story and the model cannot drift apart. They also check that every entry has all the explanation fields, that famous incidents cite a source, and that the prose has no semicolons.
- `SCENARIOS.md` is generated from the catalog (`npm run docs`).
- It is a teaching model. It shows the shape of failures and why fixes work. It is not a capacity planning tool and the numbers are not predictions.

## Contributing

Yes, please. Anyone can fork the repo and open a pull request. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The short version: pick a failure you have seen or read about in a public post-mortem, write it up in the same format, run `npm test` and `npm run docs`, and open a PR. No employer or customer specifics, public and generic examples only. If you only have an idea, open a "Scenario idea" issue.

## License

MIT
