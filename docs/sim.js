// Deterministic tick-based model of a small API service.
// Parts: replicas behind a load balancer, a worker thread pool, a carrier-style third party,
// a cache, a database with a connection limit, DNS, NAT, a queue with consumers, and deploys.
// One tick is one second. No randomness, so a scenario always gives the same result.

export const DEFAULTS = {
  baseRps: 280,          // normal traffic, 70% utilisation with 4 replicas
  cap: 100,              // requests per second one replica can serve
  replicas: 4,
  maxReplicas: 12,
  baseLatency: 60,       // ms at low load
  timeout: 1000,         // client timeout in ms
  dbFailoverTicks: 5,
  readShare: 0.5,        // share of requests that are cacheable reads
  writeShare: 0.3,       // share that always needs the database
  cacheHit: 0.9,
  dbCap: 320,            // database queries per second
  maxConn: 150,          // database max connections
  connPerReplica: 10,
  threadsPerReplica: 20,
  carrierShare: 0.3,     // share of requests that call the third party
  carrierLatency: 150,   // ms
  dnsCap: 1000,          // DNS queries per second the cluster resolver handles
  natCap: 1500,          // new outbound connections per second through NAT
  msgRate: 100,          // queue messages per second
  consumers: 4,
  perConsumer: 30,       // messages per second per consumer
  maxConsumers: 20,
  noisyExtra: 700,       // extra rps from a noisy tenant
  botExtra: 1500,        // extra rps of bot traffic
  carrierRateLimit: 40,  // carrier calls per second before it answers 429
};


// Simple faults described as data: a share of requests that fail, extra database load, extra latency or lost capacity.
// Each one goes away when its fix control is on. This keeps new runnable scenarios small.
export const FAULT_TABLE = {
  conntrackFull:   { fix: "connReuse",     fail: 0.25 },
  mtuBlackhole:    { fix: "mssClamp",      fail: 0.15 },
  idleReset:       { fix: "timeoutOrder",  fail: 0.06 },
  nPlusOne:        { fix: "batchQueries",  dbExtra: 420 },
  outOfOrder:      { fix: "eventVersions", fail: 0.12 },
  dupDelivery:     { fix: "idempotency",   fail: 0.1 },
  logBlocking:     { fix: "asyncLogging",  capMul: 0.45 },
  deepHealth:      { fix: "shallowHealth", fail: 0.7 },
  negCache:        { fix: "noErrorCache",  fail: 0.2 },
  cdnVary:         { fix: "cacheKeyFix",   fail: 0.12 },
  staleInventory:  { fix: "reservations",  fail: 0.12 },
  priceDrift:      { fix: "singlePricing", fail: 0.1 },
  floatingDeps:    { fix: "pinDeps",       fail: 0.5 },
  darkPathBug:     { fix: "testDarkPaths", fail: 0.15 },
  idOverflow:      { fix: "bigIds",        fail: 0.3 },
  bloatedTxn:      { fix: "txnTimeout",    dbExtra: 300 },
  chattyHybrid:    { fix: "batchCalls",    latAdd: 550 },
  storeOffline:    { fix: "offlineMode",   fail: 0.3 },
  svcSelector:     { fix: "fixSelectors",  fail: 0.5 },
  netpolDns:       { fix: "allowDns",      fail: 0.8 },
  webhookDown:     { fix: "webhookPolicy", fail: 0.3 },
  staleConfig:     { fix: "reloadConfig",  fail: 0.18 },
  slowEviction:    { fix: "fastEviction",  fail: 0.25 },
  noRequests:      { fix: "setRequests",   capMul: 0.8 },
  latestTag:       { fix: "pinImages",     fail: 0.12 },
  etcdFull:        { fix: "etcdMaintenance", fail: 0.4 },
  pullSecret:      { fix: "rotatePullSecret", fail: 0.15 },
  sidecarRace:     { fix: "holdUntilReady", fail: 0.08 },
};

// Mitigations. All off by default. A scenario sets some of these as its fix.
export const CONTROLS = {
  spike: 1, latencyMs: 0, queueSpike: 1,
  retries: false, retryBudget: false, retryJitter: false, breaker: false,
  autoscale: false, prescale: false, failover: false, timeouts: false, bulkhead: false,
  loadShed: false, coalesce: false, pooler: false, dbIndex: false,
  keda: false, dlq: false, nodeLocalDns: false, keepAlive: false,
  canary: false, rollback: false, multiAz: false, tenantLimit: false,
  probeFix: false, clientLimiter: false, diskFix: false, rebalance: false, waf: false,
  certRenew: false, readYourWrites: false, failOpen: false, memFix: false,
  fencing: false, oobAccess: false, deployVerify: false, shardSplit: false, backpressure: false,
  imageCache: false, meshFix: false, jitterBackoff: false, hotKeyFix: false, tlsResume: false, jobIsolate: false, safeInit: false, standbySync: false,
  connReuse: false, mssClamp: false, timeoutOrder: false, batchQueries: false, eventVersions: false, idempotency: false, asyncLogging: false, shallowHealth: false, noErrorCache: false, cacheKeyFix: false, reservations: false, singlePricing: false, pinDeps: false, testDarkPaths: false, bigIds: false, txnTimeout: false, batchCalls: false, offlineMode: false, fixSelectors: false, allowDns: false, webhookPolicy: false, reloadConfig: false, fastEviction: false, setRequests: false, pinImages: false, etcdMaintenance: false, rotatePullSecret: false, holdUntilReady: false,
};

export function createState(cfg = {}) {
  const c = { ...DEFAULTS, ...cfg };
  return {
    cfg: c, t: 0, replicas: c.replicas, dbUp: true, dbDownTicks: 0,
    breaker: "closed", breakerTicks: 0, lastErr: 0,
    cacheHit: c.cacheHit, consumers: c.consumers, backlog: 0, poisonTicks: 0,
    faults: {}, deployTicks: 0, lastCtl: {}, history: [],
  };
}

// Breakages. Each is a one-shot event or a standing fault.
export function applyFault(s, name) {
  const f = s.faults;
  switch (name) {
    case "killReplica": s.replicas = Math.max(0, s.replicas - 1); break;
    case "killDb": s.dbUp = false; s.dbDownTicks = 0; break;
    case "flushCache": s.cacheHit = 0; break;
    case "azLoss": s.replicas = Math.max(0, s.replicas - Math.round(s.replicas * (s.lastCtl.multiAz ? 1 / 3 : 1 / 2))); break;
    case "badDeploy": f.badDeploy = true; s.deployTicks = 0; break;
    case "poison": f.poison = true; s.poisonTicks = 0; break;
    default: f[name] = true;
  }
}
export const killReplica = (s) => applyFault(s, "killReplica");
export const killDbPrimary = (s) => applyFault(s, "killDb");

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const over = (demand, cap) => (demand <= cap ? 0 : cap <= 0 ? 1 : 1 - cap / demand);
const round = (x) => Math.round(x * 100) / 100;

export function step(s, ctl = {}) {
  const c = s.cfg, f = s.faults;
  const k = { ...CONTROLS, ...ctl };
  s.lastCtl = k;
  const load = c.baseRps * k.spike;
  let tblFail = 0, tblDb = 0, tblLat = 0, tblCap = 1;
  for (const [name, e] of Object.entries(FAULT_TABLE)) {
    if (!f[name] || k[e.fix]) continue;
    if (e.fail) tblFail = 1 - (1 - tblFail) * (1 - e.fail);
    tblDb += e.dbExtra || 0; tblLat += e.latAdd || 0; tblCap *= e.capMul || 1;
  }

  if (f.certExpired && k.certRenew) f.certExpired = false;
  if (f.splitBrain && k.fencing) f.splitBrain = false;
  if (f.partialDeploy && k.deployVerify) f.partialDeploy = false;
  if (f.lockout && k.oobAccess) { s.lockoutTicks = (s.lockoutTicks || 0) + 1; if (s.lockoutTicks >= 5) f.lockout = false; }

  // ---- deploys: a bad version fails 40% of the requests it serves
  if (f.badDeploy) {
    s.deployTicks++;
    if (k.rollback || (k.canary && s.deployTicks > 3)) f.badDeploy = false;
  }
  const badShare = f.badDeploy ? (k.canary ? 0.1 : 1) : 0;
  const deployFail = badShare * 0.4;

  // ---- scaling. The autoscaler adds one replica per tick. Prescaling runs at max.
  if (k.autoscale || k.prescale) {
    const floor = k.prescale ? c.maxReplicas : c.replicas;
    const target = Math.min(c.maxReplicas, Math.max(floor, Math.ceil(load / (c.cap * 0.6))));
    if (f.registryDown && !k.imageCache) { /* new pods cannot pull their image, so scale-out is stuck */ }
    else if (s.replicas < target) s.replicas = k.prescale ? target : s.replicas + 1;
    else if (s.replicas > target && !k.prescale) s.replicas--;
  }
  const eff = s.replicas * (k.multiAz ? 1.5 : 1) * (f.lbSkew && !k.rebalance ? 0.5 : 1) * (f.tlsCpu && !k.tlsResume ? 0.45 : 1) * tblCap;   // N+1 per zone means running with headroom

  // ---- database failover
  if (!s.dbUp && k.failover) {
    s.dbDownTicks++;
    if (s.dbDownTicks >= c.dbFailoverTicks) { s.dbUp = true; s.dbDownTicks = 0; }
  }

  // ---- circuit breaker sheds most traffic with a fast failure
  let offered = load, shed = 0;
  if (k.breaker && s.breaker === "open") { shed = load * 0.9; offered = load - shed; }

  // ---- retries multiply traffic. A budget caps the extra load. Jitter spreads it out.
  let amp = 1;
  if (k.retries) amp = 1 + Math.min(k.retryBudget ? 0.1 : 2, s.lastErr * (k.retryJitter ? 1 : 2));
  let arrivals = offered * amp;

  // ---- noisy tenant: extra traffic from one customer
  arrivals += f.noisyTenant ? (k.tenantLimit ? 50 : c.noisyExtra) : 0;
  arrivals += f.botFlood ? (k.waf ? 20 : c.botExtra) : 0;
  if (f.reconnectStorm) { s.stormTicks = (s.stormTicks || 0) + 1; arrivals += s.stormTicks > 12 ? 0 : k.jitterBackoff ? 25 : 1400; }

  // ---- load shedding: serve what fits, reject the rest immediately
  const capacity = eff * c.cap;
  let shedLoad = 0;
  if (k.loadShed && arrivals > capacity * 0.7) { shedLoad = arrivals - capacity * 0.7; arrivals = capacity * 0.7; }
  const util = capacity > 0 ? arrivals / capacity : Infinity;

  // ---- latency (queueing curve) and timeouts
  const slowDb = (f.slowQuery && !k.dbIndex ? 600 : 0) + (f.cacheSlow && !k.failOpen ? 700 : 0);
  const lat = capacity > 0 ? c.baseLatency / (1 - Math.min(util, 0.95)) + k.latencyMs + slowDb + tblLat : c.timeout * 2;
  const p95Raw = lat * 2;
  const timeoutFail = p95Raw > c.timeout ? Math.min(1, (p95Raw - c.timeout) / c.timeout) : 0;
  const transient = k.retries ? Math.pow(timeoutFail, 3) : timeoutFail;
  const overloadFail = arrivals > 0 ? over(arrivals, capacity) : 0;

  // ---- cache and database
  const miss = f.cacheSlow && k.failOpen ? 1 : 1 - s.cacheHit;
  const stampede = k.coalesce ? 1 : 1 + 2 * miss;           // duplicate fetches for the same key
  const dbLoad = arrivals * (c.readShare * miss * stampede + c.writeShare) + (f.batchJob && !k.jobIsolate ? 330 : 0) + tblDb;
  const dbCap = c.dbCap * (f.slowQuery && !k.dbIndex ? 0.15 : 1);
  const conns = k.pooler ? 20 : eff * c.connPerReplica;
  const maxConn = f.lowMaxConn ? 40 : c.maxConn;
  let dbOver = over(dbLoad, dbCap);
  if (dbOver > 0.2) dbOver = over(dbLoad, dbCap * 0.5);   // a saturated database thrashes and gets slower
  const dbBad = s.dbUp ? Math.max(dbOver, over(conns, maxConn)) : 1;
  const dbNeed = c.writeShare + c.readShare * miss;
  const dbFail = dbNeed * dbBad;
  if (s.cacheHit < c.cacheHit) s.cacheHit = Math.min(c.cacheHit, s.cacheHit + 0.04);

  // ---- worker threads and the third party (Little's law: threads = rate x time held)
  const workers = eff * c.threadsPerReplica;
  const carrierLat = f.carrierSlow ? 10000 : c.carrierLatency;
  const hold = k.timeouts ? Math.min(carrierLat, 800) : carrierLat;
  const cs = c.carrierShare;
  const dLocal = arrivals * (1 - cs) * (lat / 1000), dCar = arrivals * cs * (hold / 1000);
  const carrierDown = carrierLat > c.timeout;
  const threadFail = k.bulkhead
    ? (1 - cs) * over(dLocal, workers * (1 - cs)) + cs * (carrierDown ? 0 : over(dCar, workers * cs))
    : over(dLocal + dCar, workers);
  const limited = f.carrier429 ? over(arrivals * cs * (k.clientLimiter ? 0.4 : 1), c.carrierRateLimit) : 0;
  const carrierFail = carrierDown ? cs : cs * limited;
  const diskFail = f.diskFull && !k.diskFix ? c.writeShare : 0;
  const lagFail = f.replicaLag && !k.readYourWrites ? c.readShare * 0.3 : 0;
  const certFail = f.certExpired || f.lockout ? 1 : 0;
  const splitFail = f.splitBrain ? c.writeShare : 0;
  const partialFail = f.partialDeploy ? 0.125 : 0;
  const shardFail = f.hotPartition && !k.shardSplit ? 0.25 : 0;
  const meshFail = f.meshCert && !k.meshFix ? 0.3 : 0;
  const hotKeyFail = f.hotKey && !k.hotKeyFix ? 0.2 : 0;
  const initFail = f.sdkInitHang && !k.safeInit ? 0.6 : 0;
  const driftFail = f.standbyDrift && !k.standbySync ? 0.4 : 0;

  // ---- DNS and NAT
  const lookups = (f.dnsAmplify ? 6 : 1) / (k.nodeLocalDns ? 8 : 1);
  const dnsFail = over(arrivals * lookups, c.dnsCap);
  const natFail = over(arrivals * (k.keepAlive ? 0.05 : 1), f.natTight ? 150 : c.natCap);

  // ---- combine
  const inner = capacity > 0
    ? 1 - (1 - dbFail) * (1 - overloadFail) * (1 - transient) * (1 - threadFail)
        * (1 - carrierFail) * (1 - deployFail) * (1 - dnsFail) * (1 - natFail)
        * (1 - diskFail) * (1 - lagFail) * (1 - certFail) * (1 - splitFail) * (1 - partialFail) * (1 - shardFail) * (1 - meshFail) * (1 - hotKeyFail) * (1 - initFail) * (1 - driftFail) * (1 - tblFail)
    : 1;
  const shedAll = (shed + shedLoad) / Math.max(1, load);
  const userFail = clamp01(shedAll + (1 - shedAll) * inner);

  if (k.breaker) {
    if (s.breaker === "closed" && inner > 0.5) { s.breaker = "open"; s.breakerTicks = 5; }
    else if (s.breaker === "open" && --s.breakerTicks <= 0) s.breaker = "half";
    else if (s.breaker === "half") s.breaker = inner < 0.2 ? "closed" : "open";
    if (s.breaker === "open" && s.breakerTicks <= 0) s.breakerTicks = 5;
  } else s.breaker = "closed";
  s.lastErr = inner;
  // an aggressive liveness probe kills pods that answer slowly under load, which makes the rest slower
  if (f.livenessKill && !k.probeFix && p95Raw > 500) s.replicas = Math.max(1, s.replicas - 1);
  // a memory leak: pods are OOMKilled one by one
  if (f.leak && !k.memFix && (s.t + 1) % 3 === 0) s.replicas = Math.max(0, s.replicas - 1);

  // ---- queue and consumers (async side, separate from API availability)
  const produce = c.msgRate * k.queueSpike * (f.producerFlood && !k.backpressure ? 6 : 1);
  if (k.keda) {
    const want = Math.min(c.maxConsumers, Math.ceil((produce + s.backlog / 30) / c.perConsumer));
    if (s.consumers < want) s.consumers = Math.min(want, s.consumers + 2);
    else if (s.consumers > want && s.backlog < 1) s.consumers--;
  }   // a CPU-based HPA does not scale consumers: they wait on I/O, so CPU stays low
  let poisoned = 0;
  if (f.poison) { s.poisonTicks++; if (k.dlq && s.poisonTicks > 3) f.poison = false; else poisoned = 1; }
  const consumeCap = Math.max(0, s.consumers - poisoned) * c.perConsumer;
  const consumed = Math.min(consumeCap, produce + s.backlog);
  s.backlog = Math.max(0, s.backlog + produce - consumed);
  const lag = consumeCap > 0 ? s.backlog / consumeCap : s.backlog > 0 ? 9999 : 0;

  s.t++;
  const row = {
    t: s.t, rps: Math.round(load), replicas: s.replicas, dbUp: s.dbUp, breaker: s.breaker, util,
    availability: round(100 * (1 - userFail)), errorRate: round(100 * userFail),
    p95: Math.round(shedAll > 0.5 ? 20 : Math.min(p95Raw, c.timeout)),
    cacheHit: round(s.cacheHit), dbLoad: Math.round(dbLoad), conns: Math.round(conns),
    threadUse: workers > 0 ? round((dLocal + dCar) / workers) : 9,
    backlog: Math.round(s.backlog), lagSec: Math.min(9999, round(lag)), consumers: s.consumers,
  };
  s.history.push(row);
  return row;
}

export function run(s, ctl, ticks) {
  let r;
  for (let i = 0; i < ticks; i++) r = step(s, typeof ctl === "function" ? ctl(s) : ctl);
  return r;
}

// Run a scenario: baseline controls, apply the faults, run, and return the scored metric.
// With avg=true the score is the mean over the whole run, otherwise the mean of the last 3 ticks.
export function runScenario(sc, withFix) {
  const s = createState(sc.sim.cfg || {});
  const base = { ...(sc.sim.ctl || {}) };
  const ctl = withFix ? { ...base, ...sc.sim.fix } : base;
  run(s, { ...ctl, spike: 1, queueSpike: 1 }, 3);
  for (const f of sc.sim.faults || []) applyFault(s, f);
  const rows = [];
  for (let i = 0; i < (sc.sim.ticks ?? 30); i++) rows.push(step(s, ctl));
  const key = sc.sim.metric || "availability";
  const tail = sc.sim.avg ? rows : rows.slice(-3);
  return tail.reduce((a, r) => a + r[key], 0) / tail.length;
}
