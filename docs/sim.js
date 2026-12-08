// Deterministic tick-based model of a small web service: N replicas plus one database.
// One tick = one second. No randomness, so every run of a scenario gives the same result.

export const DEFAULTS = {
  baseRps: 280,        // normal traffic (70% utilisation with 4 replicas)
  cap: 100,            // requests per second one replica can serve
  replicas: 4,         // baseline replica count
  maxReplicas: 12,     // autoscaler ceiling
  baseLatency: 60,     // ms at low load
  timeout: 1000,       // client timeout in ms
  dbFailoverTicks: 5,  // seconds to promote the standby
  dbShare: 0.8,        // share of requests that need the database
};

export const CONTROLS = {
  spike: 1,            // traffic multiplier
  latencyMs: 0,        // injected latency
  retries: false,
  breaker: false,
  autoscale: false,
  failover: false,
};

export function createState(cfg = {}) {
  const c = { ...DEFAULTS, ...cfg };
  return {
    cfg: c, t: 0, replicas: c.replicas, dbUp: true, dbDownTicks: 0,
    breaker: "closed", breakerTicks: 0, lastErr: 0, history: [],
  };
}

export function killReplica(s) { s.replicas = Math.max(0, s.replicas - 1); }
export function killDbPrimary(s) { s.dbUp = false; s.dbDownTicks = 0; }

export function step(s, ctl = {}) {
  const c = s.cfg;
  const k = { ...CONTROLS, ...ctl };
  const load = c.baseRps * k.spike;

  if (k.autoscale) {
    const target = Math.min(c.maxReplicas, Math.max(c.replicas, Math.ceil(load / (c.cap * 0.6))));
    if (s.replicas < target) s.replicas++;
    else if (s.replicas > target) s.replicas--;
  }

  if (!s.dbUp && k.failover) {
    s.dbDownTicks++;
    if (s.dbDownTicks >= c.dbFailoverTicks) { s.dbUp = true; s.dbDownTicks = 0; }
  }

  // Circuit breaker: when open it sheds 90% of traffic with a fast failure.
  let offered = load;
  let shed = 0;
  if (k.breaker && s.breaker === "open") {
    shed = load * 0.9;
    offered = load - shed;
  }

  // Retries multiply traffic when things are failing (a retry storm).
  const amp = k.retries ? 1 + Math.min(2, s.lastErr * 2) : 1;
  const arrivals = offered * amp;
  const capacity = s.replicas * c.cap;
  const util = capacity > 0 ? arrivals / capacity : Infinity;

  const served = Math.min(arrivals, capacity);
  const overloadFail = arrivals > 0 ? 1 - served / arrivals : 0;
  const dbFail = s.dbUp ? 0 : c.dbShare;
  const lat = capacity > 0 ? c.baseLatency / (1 - Math.min(util, 0.95)) + k.latencyMs : c.timeout * 2;
  const p95Raw = lat * 2;
  const timeoutFail = p95Raw > c.timeout ? Math.min(1, (p95Raw - c.timeout) / c.timeout) : 0;

  // Retries rescue transient timeouts. They do not rescue a dead database or lost capacity.
  const transient = k.retries ? Math.pow(timeoutFail, 3) : timeoutFail;
  const inner = capacity > 0 ? 1 - (1 - dbFail) * (1 - overloadFail) * (1 - transient) : 1;

  const shedShare = load > 0 ? shed / load : 0;
  const userFail = shedShare + (1 - shedShare) * inner;

  if (k.breaker) {
    if (s.breaker === "closed" && inner > 0.5) { s.breaker = "open"; s.breakerTicks = 5; }
    else if (s.breaker === "open" && --s.breakerTicks <= 0) s.breaker = "half";
    else if (s.breaker === "half") s.breaker = inner < 0.2 ? "closed" : "open";
    if (s.breaker === "open" && s.breakerTicks <= 0) s.breakerTicks = 5;
  } else {
    s.breaker = "closed";
  }

  s.lastErr = inner;
  s.t++;
  const row = {
    t: s.t,
    replicas: s.replicas,
    dbUp: s.dbUp,
    breaker: s.breaker,
    util,
    availability: round(100 * (1 - userFail)),
    errorRate: round(100 * userFail),
    p95: Math.round(shedShare > 0.5 ? 20 : Math.min(p95Raw, c.timeout)),
  };
  s.history.push(row);
  return row;
}

export function run(s, ctl, ticks) {
  let r;
  for (let i = 0; i < ticks; i++) r = step(s, typeof ctl === "function" ? ctl(s) : ctl);
  return r;
}

function round(x) { return Math.round(x * 100) / 100; }
