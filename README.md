# resilience-lab

[![ci](https://github.com/velumal09/resilience-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/velumal09/resilience-lab/actions/workflows/ci.yml)

A browser chaos and failover simulator. Kill replicas, kill the database, add latency, spike traffic. Then turn retries, a circuit breaker, autoscaling and DB failover on and off to see what each one really does. [Try it](https://velumal09.github.io/resilience-lab/).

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

Same service, 8 seconds in, from the model tests and a quick script (4 replicas at 70% load):

| Scenario | Availability | p95 |
|---|---|---|
| Healthy | 100% | 400 ms |
| DB primary dead, no failover | 20% | 400 ms |
| DB primary dead, failover on | 100% after 5 s | 400 ms |
| Traffic x3, no autoscaling | 0% | 1000 ms (timeouts) |
| Traffic x3, autoscaling on | 100% (12 replicas) | 400 ms |

## What it teaches

- Retries rescue slow requests when there is headroom. With tight capacity they add load and cause a retry storm.
- Retries do nothing for a dead database.
- A circuit breaker turns slow failures into fast ones and protects capacity. It does not fix the cause.
- Autoscaling takes one replica per second, so a sudden spike still hurts for a while.
- Failover turns a long outage into a short one.

## Design notes

- `docs/sim.js` is a pure, deterministic model. One tick is one second and there is no randomness, so a scenario always gives the same result and is easy to test.
- Latency grows as `base / (1 - utilisation)`, a simple queueing curve. Past the client timeout, requests fail.
- Retries add traffic in proportion to the last error rate. They rescue only timeout failures.
- The UI is plain HTML and one module. No build step, no dependencies.
- It is a teaching model. It is not a capacity planning tool.

## License

MIT
