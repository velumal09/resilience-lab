import { createState, step, applyFault, run, CONTROLS } from "./sim.js?v=17";
import { SCENARIOS, CATEGORIES } from "./scenarios.js?v=17";

const $ = (id) => document.getElementById(id);
const cmp = { "<": (a, b) => a < b, ">": (a, b) => a > b };
const MONTH_BUDGET = 280 * 86400 * 30 * 0.001;   // failed requests allowed per month at 99.9 percent

// ---------------------------------------------------------------- switch metadata
// key: [label, what it does, funny line when it is the wrong pick, group]
const CTL = {
  autoscale: ["Autoscaling (HPA)", "Adds replicas as load grows, one at a time.", "More pods! Throwing hardware at a problem. Sometimes it works. Not here.", "Scale"],
  prescale: ["Pre-scale (higher minReplicas)", "Run at full size before the load arrives.", "Pre-scaling is pricey and this is not a capacity problem.", "Scale"],
  loadShed: ["Load shedding", "Reject the excess fast to keep serving the rest.", "Shedding load is rude to users and this is not an overload.", "Scale"],
  multiAz: ["3 zones with headroom", "Spread over three zones and run with spare capacity.", "Multi-zone is wise. No zone failed here.", "Scale"],
  rebalance: ["L7 balancing + max connection age", "Balance per request and recycle long-lived connections.", "Balancing is fine here. Load was spread evenly.", "Scale"],
  keda: ["KEDA (scale on queue lag)", "Scales workers on queue backlog, not CPU.", "KEDA scales workers. This is not a queue problem.", "Scale"],
  retries: ["Retries", "Clients retry failed calls.", "Retries? You just invited every client to hit refresh together.", "Resilience"],
  retryBudget: ["Retry budget", "Retries may add at most 10 percent extra load.", "A budget for retries is wise. Sadly nothing here is retrying.", "Resilience"],
  retryJitter: ["Retry jitter", "Retries wait a random time so they do not arrive in waves.", "Jitter is lovely. It is not the problem tonight.", "Resilience"],
  breaker: ["Circuit breaker", "Stops calling a failing dependency and fails fast.", "The breaker tripped and nothing improved. Breakers shed pain, they do not remove the cause.", "Resilience"],
  timeouts: ["Tight timeouts", "Calls give up fast so threads are released.", "Tighter timeouts alone will not rescue this.", "Resilience"],
  bulkhead: ["Bulkheads", "Separate thread pools per dependency.", "Walls between pools are great when one dependency is slow. Is one?", "Resilience"],
  tenantLimit: ["Per-tenant rate limits", "No single customer can use more than its share.", "Tenant limits help against one loud customer. Is there one?", "Resilience"],
  failOpen: ["Cache fail-open", "If the cache is slow, skip it and go to the source.", "Skipping a healthy cache just makes the database work harder.", "Resilience"],
  clientLimiter: ["Client rate limiter + queue + cache", "Stay under the vendor's quota by smoothing and caching.", "Limiting our own calls only matters if the vendor is limiting us.", "Resilience"],
  backpressure: ["Backpressure on producers", "Bound the queue and slow the producers down.", "Backpressure helps when producers flood a queue. Is one?", "Resilience"],
  failover: ["DB failover", "A standby database takes over in 5 seconds.", "Failover is for dead databases. This one is alive and just grumpy.", "Data"],
  fencing: ["Fencing and a writer lease", "Only one node can ever be the writer.", "Fencing is for split brain. Nobody has two heads here.", "Data"],
  pooler: ["DB connection pooler", "Many app connections share a few database connections.", "A pooler is smart. The database was not out of connections.", "Data"],
  dbIndex: ["Add the DB index", "Queries use an index instead of scanning the table.", "An index for a query that is not slow. Bold.", "Data"],
  coalesce: ["Single flight cache", "One fetch per key, everyone else waits for it.", "Single flight only helps when many ask for the same missing key.", "Data"],
  readYourWrites: ["Read-your-writes routing", "Read from the primary right after a write.", "Routing reads to the primary changed nothing, there is no lag problem here.", "Data"],
  shardSplit: ["Split the hot shard / salt keys", "Spread a hot key over several shards.", "The shards were evenly loaded. You split a perfectly good shard.", "Data"],
  diskFix: ["Free and grow the disk", "Clean up space and expand the volume.", "Disk space was fine. You cleaned a room that was not messy.", "Data"],
  dlq: ["Dead-letter queue", "Messages that keep failing are set aside after 3 tries.", "A DLQ is a fine idea. No message is stuck here.", "Data"],
  nodeLocalDns: ["NodeLocal DNS cache", "Each node caches DNS answers.", "DNS caching is great. DNS was not the villain.", "Network and edge"],
  keepAlive: ["Keep-alive / connection reuse", "Reuse connections instead of opening new ones.", "Reusing connections is good hygiene. It does not fix this.", "Network and edge"],
  waf: ["WAF and bot rate limits", "Block abusive traffic at the edge.", "The WAF blocked nothing useful. These are real customers.", "Network and edge"],
  certRenew: ["Renew the certificate", "Issue a new TLS certificate and reload it.", "A fresh certificate, and still nothing. The old one was fine.", "Network and edge"],
  probeFix: ["Fix the health probes", "Liveness is cheap, readiness is separate, add a startup probe.", "Probes are fine here. Leave them alone.", "Network and edge"],
  oobAccess: ["Out-of-band access", "A management path that does not depend on production.", "A fancy back door. The front door was not the problem.", "Network and edge"],
  canary: ["Canary release", "New versions get 10 percent first and roll back on errors.", "Canary releases only matter if a bad release shipped.", "Delivery and ops"],
  rollback: ["Roll back the release", "Go back to the previous version now.", "Rolling back? Nothing was deployed.", "Delivery and ops"],
  deployVerify: ["Verify every host, add a kill switch", "Check that all hosts run the same version and keep a stop button.", "All hosts match. Verification found nothing to verify.", "Delivery and ops"],
  memFix: ["Fix the memory leak", "Find the leak and size memory properly.", "No memory leak here. Heap profiles all around, nothing found.", "Delivery and ops"],
  imageCache: ["Mirror and pre-pull images", "Images live on nodes and in your own registry, so new pods start without the outside registry.", "Image caching is fine. Pods were not stuck pulling.", "Scale"],
  meshFix: ["Fix mesh certificates", "Repair the issuer and restart sidecars with stale certificates.", "The mesh certificates were fine. Nice try.", "Network and edge"],
  jitterBackoff: ["Backoff with jitter", "Clients wait a random, growing time before reconnecting.", "Jitter helps when everyone reconnects at once. Did they?", "Resilience"],
  hotKeyFix: ["Local cache and key salting", "Hot keys are served from memory in each pod or spread over copies.", "No hot key here. The cache was evenly loaded.", "Data"],
  tlsResume: ["TLS resumption and keep-alive", "Reuse sessions and connections so handshakes are rare.", "Handshakes were not the CPU problem.", "Network and edge"],
  safeInit: ["Safe client init (timeout, fallback, flag)", "A new integration starts with a short timeout, safe defaults and a flag, in one environment first.", "Initialization was not the problem here.", "Delivery and ops"],
  standbySync: ["Keep the standby in lockstep", "The standby runs the same versions and is tested with real traffic.", "The standby was not the problem.", "Delivery and ops"],
  connReuse: ["Reuse connections, raise conntrack", "Keep-alive and pooling plus a bigger table.", "Connections were fine. The table was not the problem.", "Network and edge"],
  mssClamp: ["Clamp MSS and fix MTU", "Packets fit the tunnel and ICMP gets through.", "Packet size was not the issue.", "Network and edge"],
  timeoutOrder: ["Order the timeouts", "Client idle time shorter than every layer in the path.", "Timeouts were already ordered.", "Network and edge"],
  batchQueries: ["Batch the queries", "One query instead of one per row.", "The queries were already batched.", "Data"],
  eventVersions: ["Version events and key by entity", "Old events cannot overwrite new state.", "Ordering was fine here.", "Data"],
  idempotency: ["Idempotency keys", "The same event applied twice has no extra effect.", "No duplicates were happening.", "Data"],
  asyncLogging: ["Async, bounded logging", "Logs never block requests. They drop when full.", "Logging was not blocking anything.", "Delivery and ops"],
  shallowHealth: ["Shallow health checks", "Health reflects this pod, not shared dependencies.", "The health checks were fine.", "Delivery and ops"],
  noErrorCache: ["Do not cache errors", "Only real answers are cached.", "Errors were not being cached.", "Data"],
  cacheKeyFix: ["Fix the cache key and headers", "Personal responses are never shared.", "Nothing personal was cached.", "Network and edge"],
  reservations: ["Reserve stock at checkout", "Stock is held for the buyer and updated by events.", "Stock data was fresh enough.", "Data"],
  singlePricing: ["One pricing source of truth", "Every layer reads the same versioned price.", "Prices already agreed.", "Data"],
  pinDeps: ["Pin dependencies", "Builds are reproducible.", "Dependencies were pinned already.", "Delivery and ops"],
  testDarkPaths: ["Test the dark corners", "Rarely used code paths have tests.", "That path was already tested.", "Delivery and ops"],
  bigIds: ["Migrate to 64-bit IDs", "Expand and contract to a bigger type.", "IDs had plenty of room.", "Data"],
  txnTimeout: ["Transaction timeouts and vacuum", "No client can hold a transaction forever.", "No transaction was stuck.", "Data"],
  batchCalls: ["Batch the cross-site calls", "Fewer round trips per request.", "Calls were already batched.", "Network and edge"],
  offlineMode: ["Offline mode at the edge", "Stores keep selling and sync later.", "The link was fine.", "Scale"],
  fixSelectors: ["Match selector, labels and port", "Service selector and pod labels agree, endpoints are filled.", "Labels and selectors already matched.", "Network and edge"],
  allowDns: ["Allow DNS in the network policy", "Egress to cluster DNS is permitted along with real dependencies.", "DNS was not blocked.", "Network and edge"],
  webhookPolicy: ["HA webhook, safe failure policy", "Several replicas, system namespaces excluded, a break-glass path.", "The webhook was healthy.", "Delivery and ops"],
  reloadConfig: ["Roll pods on config change", "A config hash in the pod template triggers a rolling update.", "Pods already had the latest config.", "Delivery and ops"],
  fastEviction: ["Shorter toleration and spread", "Replicas spread out and faster recovery from a dead node.", "No node had failed.", "Scale"],
  setRequests: ["Set requests and limits", "Real requests and quotas so the scheduler can plan.", "Requests were already set.", "Scale"],
  pinImages: ["Pin images by digest", "Every pod runs the exact same image.", "Images were already pinned.", "Delivery and ops"],
  etcdMaintenance: ["Compact, defrag, auto-compaction", "Free etcd space, clear the alarm and keep it small.", "etcd had plenty of room.", "Delivery and ops"],
  rotatePullSecret: ["Rotate and automate pull credentials", "Short-lived credentials that refresh on their own.", "Image pulls were working.", "Delivery and ops"],
  holdUntilReady: ["Wait for the sidecar", "The app starts only when its proxy is ready.", "The proxy was already ready.", "Delivery and ops"],
  jobIsolate: ["Move the batch job to a replica", "Heavy jobs run on a replica with limits, off peak.", "No batch job was hurting the database.", "Data"],
};
const GROUPS = ["Scale", "Resilience", "Data", "Network and edge", "Delivery and ops"];
const FAULTS = { killReplica: "Kill a replica", killDb: "Kill DB primary", flushCache: "Flush the cache", azLoss: "Lose a zone", badDeploy: "Bad deploy", poison: "Poison message", carrierSlow: "Slow carrier", carrier429: "Carrier 429s", slowQuery: "Slow query", lowMaxConn: "Low DB connection limit", dnsAmplify: "DNS amplification", natTight: "Tight NAT", noisyTenant: "Noisy tenant", botFlood: "Bot flood", lbSkew: "Unbalanced load", livenessKill: "Trigger-happy liveness probe", diskFull: "Disk full", certExpired: "Certificate expires", replicaLag: "Replica lag", cacheSlow: "Slow cache", leak: "Memory leak", splitBrain: "Split brain", lockout: "Network down, tools inside it", partialDeploy: "Half-deployed release", hotPartition: "Hot shard", producerFlood: "Producer flood", registryDown: "Registry outage", meshCert: "Mesh certs go stale", reconnectStorm: "Reconnect storm", hotKey: "Hot cache key", tlsCpu: "TLS handshake CPU", batchJob: "Batch job at peak", sdkInitHang: "Dormant integration switched on", standbyDrift: "Failover to a drifted standby", conntrackFull: "Conntrack table full", mtuBlackhole: "MTU blackhole", idleReset: "Idle connection resets", nPlusOne: "N plus one queries", outOfOrder: "Out-of-order events", dupDelivery: "Duplicate deliveries", logBlocking: "Blocking log pipeline", deepHealth: "Deep health check", negCache: "Cached errors", cdnVary: "CDN cache poisoning", staleInventory: "Stale inventory", priceDrift: "Price drift", floatingDeps: "Floating dependency", darkPathBug: "Untested branch breaks", idOverflow: "ID overflow", bloatedTxn: "Long open transaction", chattyHybrid: "Chatty cross-site calls", storeOffline: "Store link down", svcSelector: "Service has no endpoints", netpolDns: "Policy blocks DNS", webhookDown: "Admission webhook down", staleConfig: "Stale ConfigMap in pods", slowEviction: "Dead node, slow eviction", noRequests: "No resource requests", latestTag: "Mutable image tag", etcdFull: "etcd is full", pullSecret: "Pull token expires", sidecarRace: "App beats its sidecar" };
const ALT = { "no-autoscale": ["prescale"], "overload-collapse": ["autoscale", "prescale"] };
const ICON = { "Compute and scaling": "⚙️", "Networking": "🌐", "Database": "🗄️", "Cache": "⚡", "Threads and dependencies": "🧵", "Queues and async": "📬", "Isolation and blast radius": "🧱", "Releases and change": "🚀", "Operations": "🛠️", "Famous public incidents": "🏛️", "Incident response method": "🧭" };
const PAGER = ["📟 3:07 AM. The pager screams. The coffee machine is not ready.", "📟 Friday, 4:58 PM. Of course.", "📟 Your phone buzzes mid-dinner. Everyone at the table knows.", "📟 A VP just asked 'is it down?' in the channel.", "📟 The status page is green. The customers disagree.", "📟 You were just about to close the laptop."];
const WIN = ["🎉 Green again. Nobody will ever know how close it was.", "🧯 Fire out. Postmortem tomorrow, pizza tonight.", "🏆 Pager silenced. Legend.", "😎 The error budget lives to fight another day.", "🚀 Fixed. Your manager updates the slide: 'resilient'."];
const ST = (() => { try { return JSON.parse(localStorage.getItem("rl-stats") || "{}"); } catch { return {}; } })();
const saveST = () => { try { localStorage.setItem("rl-stats", JSON.stringify(ST)); } catch { /* ignore */ } };
const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(1) + "K" : String(Math.round(n)));
const clock = (m) => `T+${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

// ---------------------------------------------------------------- the live console
function createConsole() {
  const el = $("consoleTpl").content.firstElementChild.cloneNode(true);
  const q = (c) => el.querySelector(c);
  const C = { el, s: null, timer: null, getCtl: () => ({}), incident: false, resolved: false, t0: 0, failed: 0, markers: [], okStreak: 0, prev: null, onTick: null, wasHealthy: true };
  C.minutes = () => (C.incident ? (C.resolvedAt ?? C.s.t) - C.t0 : 0);
  C.log = (msg, kind = "") => { const d = document.createElement("div"); d.innerHTML = `<span class="t">${clock(C.minutes())}</span><span class="${kind}">${esc(msg)}</span>`; const l = q(".log"); l.appendChild(d); l.scrollTop = l.scrollHeight; };
  C.mark = (label, color) => C.markers.push({ t: C.s.t, label, color });
  C.stop = () => { clearInterval(C.timer); C.timer = null; };
  C.start = ({ title, cfg, faults, getCtl, breakLabel, incident }) => {
    C.stop(); C.getCtl = getCtl; C.s = createState(cfg || {}); C.incident = false; C.resolved = false; C.resolvedAt = null; C.failed = 0; C.markers = []; C.okStreak = 0; C.prev = null; C.wasHealthy = true;
    q(".ctitle").textContent = title || "Live dashboard"; q(".log").innerHTML = "";
    run(C.s, { ...getCtl(), spike: 1, queueSpike: 1 }, 3);
    C.log("Healthy. Baseline traffic is flowing.", "ok");
    for (const f of faults || []) applyFault(C.s, f);
    if ((faults && faults.length) || incident) C.begin(breakLabel);
    C.render(C.s.history[C.s.history.length - 1]);
    C.timer = setInterval(C.tick, 700);
  };
  C.begin = (label) => { if (C.incident) return; C.incident = true; C.t0 = C.s.t; C.mark("Incident", "#f87171"); C.log("PAGE: " + (label || "Something broke."), "bad"); };
  C.fault = (name) => { if (C.resolved) { C.resolved = false; C.incident = false; C.failed = 0; C.resolvedAt = null; C.markers = []; } applyFault(C.s, name); C.begin(FAULTS[name]); if (C.incident) C.log("Fault injected: " + (FAULTS[name] || name), "bad"); };
  C.advance = () => {
    const r = step(C.s, C.getCtl());
    if (C.incident && !C.resolved) C.failed += (r.errorRate / 100) * r.rps * 60;
    const healthy = r.availability >= 99 && r.lagSec < 5;
    if (C.prev) {
      if (C.prev.replicas !== r.replicas) C.log(`Replicas ${C.prev.replicas} to ${r.replicas}`, "warn");
      if (C.prev.breaker !== r.breaker) C.log(`Circuit breaker ${r.breaker}`, "warn");
      if (C.prev.dbUp !== r.dbUp) C.log(r.dbUp ? "Database primary is back." : "Database primary is DOWN.", r.dbUp ? "ok" : "bad");
      if (C.wasHealthy && !healthy && C.incident) C.log(`Alert: success rate ${r.availability.toFixed(1)}%`, "bad");
      if (!C.wasHealthy && healthy && C.incident) C.log("Metrics back to normal.", "ok");
    }
    C.wasHealthy = healthy; C.prev = r; C.okStreak = healthy ? C.okStreak + 1 : 0;
    return r;
  };
  C.tick = () => { const r = C.advance(); C.render(r); if (C.onTick) C.onTick(r); };
  C.settle = () => { let r; for (let i = 0; i < 40; i++) { r = C.advance(); if (C.okStreak >= 3) break; } C.render(r); };
  C.resolve = () => { if (C.resolved) return; C.resolved = true; C.resolvedAt = C.s.t; C.mark("Resolved", "#34d399"); C.log(`RESOLVED after ${C.s.t - C.t0} min.`, "ok"); C.render(C.prev); };
  C.render = (r) => {
    if (!r) return;
    const h = r.availability >= 99 && r.lagSec < 5;
    q(".av").textContent = r.availability.toFixed(1) + "%";
    const bar = q(".avbar"); bar.style.width = Math.max(2, r.availability) + "%"; bar.style.background = r.availability >= 99 ? "var(--ok)" : r.availability >= 90 ? "var(--warn)" : "var(--bad)";
    const burn = (C.failed / MONTH_BUDGET) * 100;
    q(".burn").textContent = burn.toFixed(burn < 10 ? 1 : 0) + "%"; const bb = q(".bbar"); bb.style.width = Math.min(100, burn) + "%"; bb.style.background = burn > 80 ? "var(--bad)" : burn > 30 ? "var(--warn)" : "var(--ok)";
    q(".fail").textContent = fmt(C.failed); q(".p95").textContent = r.p95 + " ms";
    q(".rep").textContent = r.replicas; q(".ut").textContent = isFinite(r.util) ? Math.round(r.util * 100) + "%" : "n/a"; q(".dbl").textContent = r.dbLoad;
    q(".ch").textContent = Math.round(r.cacheHit * 100) + "%"; q(".thr").textContent = Math.round(r.threadUse * 100) + "%"; q(".lag").textContent = r.lagSec >= 9999 ? "stuck" : r.lagSec.toFixed(0) + " s";
    q(".clk").textContent = clock(C.minutes());
    const mitigating = Object.entries(C.getCtl()).some(([k, v]) => v === true && CTL[k] && !(C.baseOn || {})[k]);
    const st = q(".status");
    const label = !C.incident ? "healthy" : C.resolved ? "resolved" : mitigating && !h ? "mitigating" : h && C.okStreak >= 3 ? "resolved" : "incident";
    st.className = "status " + label; st.textContent = label.toUpperCase();
    if (C.incident && !C.resolved && label === "resolved" && C.autoResolve !== false) C.resolve();
    C.draw();
  };
  C.draw = () => {
    for (const [cls, fn] of [[".c1", drawRate], [".c2", drawLat]]) {
      const cv = q(cls), dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 500, hgt = 150;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = hgt * dpr; }
      const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, hgt); fn(g, w, hgt, C);
    }
  };
  return C;
}
function frame(g, w, h) {
  g.font = "10px system-ui"; g.fillStyle = "#6f7c96"; g.strokeStyle = "#1c2640"; g.lineWidth = 1;
  for (const f of [0, 0.5, 1]) { const y = h - 16 - f * (h - 26); g.beginPath(); g.moveTo(30, y); g.lineTo(w, y); g.stroke(); }
}
function view(C) { const hist = C.s.history, n = Math.min(90, hist.length), rows = hist.slice(-n), first = hist.length - n; return { rows, first, n }; }
function xOf(i, n, w) { return 30 + (i / Math.max(1, n - 1)) * (w - 36); }
function markers(g, C, w, h, first, n) {
  for (const m of C.markers) {
    const i = m.t - 1 - first; if (i < 0 || i > n - 1) continue; const x = xOf(i, n, w);
    g.strokeStyle = m.color; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(x, 6); g.lineTo(x, h - 16); g.stroke(); g.setLineDash([]);
    g.fillStyle = m.color; g.fillText(m.label, Math.min(x + 3, w - 60), 12);
  }
}
function drawRate(g, w, h, C) {
  frame(g, w, h); const { rows, first, n } = view(C);
  g.fillStyle = "#6f7c96"; g.fillText("100%", 2, 14); g.fillText("50%", 4, h / 2 + 2); g.fillText("0", 14, h - 14);
  const y = (v) => h - 16 - (v / 100) * (h - 26);
  rows.forEach((r, i) => {
    if (!i) return; const a = rows[i - 1], x0 = xOf(i - 1, n, w), x1 = xOf(i, n, w), col = r.availability >= 99 ? "#34d399" : r.availability >= 90 ? "#fbbf24" : "#f87171";
    g.fillStyle = col + "22"; g.beginPath(); g.moveTo(x0, h - 16); g.lineTo(x0, y(a.availability)); g.lineTo(x1, y(r.availability)); g.lineTo(x1, h - 16); g.fill();
    g.strokeStyle = col; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0, y(a.availability)); g.lineTo(x1, y(r.availability)); g.stroke();
  });
  markers(g, C, w, h, first, n);
}
function drawLat(g, w, h, C) {
  frame(g, w, h); const { rows, first, n } = view(C);
  g.fillStyle = "#6f7c96"; g.fillText("1000ms / 60s", 2, 14); g.fillText("0", 14, h - 14);
  const y = (f) => h - 16 - Math.min(1, f) * (h - 26);
  for (const [color, f] of [["#fbbf24", (r) => r.p95 / 1000], ["#5eb4ff", (r) => r.lagSec / 60]]) {
    g.strokeStyle = color; g.lineWidth = 2; g.beginPath(); rows.forEach((r, i) => { const x = xOf(i, n, w); i ? g.lineTo(x, y(f(r))) : g.moveTo(x, y(f(r))); }); g.stroke();
  }
  markers(g, C, w, h, first, n);
}

// ---------------------------------------------------------------- shared pieces
const boolControls = Object.keys(CONTROLS).filter((k) => typeof CONTROLS[k] === "boolean" && CTL[k]);
function buildChips(host, infoId, state, onToggle, locked = {}) {
  host.innerHTML = "";
  for (const g of GROUPS) {
    const keys = boolControls.filter((k) => CTL[k][3] === g); if (!keys.length) continue;
    const h = document.createElement("div"); h.className = "grp"; h.textContent = g; host.appendChild(h);
    const row = document.createElement("div"); row.className = "chips"; host.appendChild(row);
    for (const k of keys) {
      const b = document.createElement("button"); b.className = "chip" + (state[k] || locked[k] ? " on" : "") + (locked[k] ? " locked" : "");
      b.textContent = CTL[k][0] + (locked[k] ? " (already on)" : ""); b.title = CTL[k][1];
      const info = () => { $(infoId).textContent = CTL[k][0] + ": " + CTL[k][1]; };
      b.onmouseenter = info; b.onfocus = info;
      b.onclick = () => { info(); if (locked[k]) return; state[k] = !state[k]; b.classList.toggle("on", state[k]); onToggle(k, state[k]); };
      row.appendChild(b);
    }
  }
}
const sec = (icon, h, t, open = true) => `<details class="sec" ${open ? "open" : ""}><summary>${icon} ${h}</summary><div class="body"><p>${t}</p></div></details>`;
function levelsTop(sc) {
  const terms = (sc.terms || []).map(([t, d]) => `<li><b>${esc(String(t))}</b> ${esc(String(d))}</li>`).join("");
  const basics = sc.basics ? `<details class="sec lvl" open><summary>🌱 In plain words <span class="lv">Beginner</span></summary><div class="body"><p>${esc(String(sc.basics))}</p>${terms ? `<ul class="terms">${terms}</ul>` : ""}</div></details>` : "";
  const steps = sc.steps && sc.steps.length ? `<details class="sec lvl" open><summary>🪜 Step by step: how it unfolds <span class="lv">All levels</span></summary><div class="body"><ol class="steps">${sc.steps.map((x) => `<li>${esc(String(x))}</li>`).join("")}</ol></div></details>` : "";
  return basics + steps;
}
const levelsBottom = (sc) => (sc.advanced ? `<details class="sec lvl" open><summary>🧠 Going deeper <span class="lv">Advanced</span></summary><div class="body"><p>${esc(String(sc.advanced))}</p></div></details>` : "");
function sectionsHtml(sc) {
  return levelsTop(sc) + sec("👀", "What you see", sc.symptom) + sec("🔬", "Why it happens (the mechanics)", sc.why) + sec("🔎", "How to confirm it", sc.detect) +
    sec("🧯", "Fix now", sc.fixNow) + sec("🏗️", "Fix for good", sc.fixLong) + sec("⚖️", "Trade-offs", sc.tradeoff) +
    levelsBottom(sc) + `<details class="sec" open><summary>🎤 Say it in an interview</summary><div class="body"><p class="say">${sc.talk}</p></div></details>` +
    (sc.sources ? `<p class="src">Sources: ${sc.sources.map((u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace("https://", "")}</a>`).join(", ")}</p>` : "");
}
const factsHtml = (sc) => `<div class="facts"><div class="fact t"><h4>⚡ Trigger</h4><p>${sc.trigger}</p></div><div class="fact r"><h4>🌱 Underlying root cause</h4><p>${sc.rootCause}</p></div><div class="fact l"><h4>🎓 Lesson learned</h4><p>${sc.lesson}</p></div></div>`;
const badges = (sc) => (sc.sim ? '<span class="badge run">Runnable</span>' : '<span class="badge exp">Explained</span>') + (sc.category === "Famous public incidents" ? ' <span class="badge fam">Public incident</span>' : "");

// ---------------------------------------------------------------- Learn
let chosenCat = "All", chosenType = "All", search = "", cur = null;
const learnCon = createConsole();
function renderLearn() {
  const run_ = SCENARIOS.filter((x) => x.sim).length;
  $("kpis").innerHTML = [[SCENARIOS.length, "scenarios"], [run_, "runnable"], [SCENARIOS.length - run_, "explained"], [CATEGORIES.length, "topics"]].map(([n, l]) => `<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join("");
  $("types").innerHTML = ""; for (const t of ["All", "Runnable", "Explained"]) { const b = document.createElement("button"); b.className = "pill" + (t === chosenType ? " on" : ""); b.textContent = t; b.onclick = () => { chosenType = t; renderLearn(); }; $("types").appendChild(b); }
  $("cats").innerHTML = ""; for (const c of ["All topics", ...CATEGORIES]) { const v = c === "All topics" ? "All" : c; const b = document.createElement("button"); b.className = "pill" + (v === chosenCat ? " on" : ""); b.textContent = (ICON[v] ? ICON[v] + " " : "") + c; b.onclick = () => { chosenCat = v; renderLearn(); }; $("cats").appendChild(b); }
  const list = SCENARIOS.filter((x) => (chosenCat === "All" || x.category === chosenCat) && (chosenType === "All" || (chosenType === "Runnable") === !!x.sim) && (!search || (x.title + x.symptom + x.category + x.id).toLowerCase().includes(search)));
  $("grid").innerHTML = ""; if (!list.length) $("grid").innerHTML = '<p class="info">No scenarios match.</p>';
  for (const sc of list) { const d = document.createElement("div"); d.className = "cardx"; d.innerHTML = `<div class="row"><span class="ico">${ICON[sc.category]}</span>${badges(sc)}</div><h3>${sc.title}</h3><p>${sc.symptom}</p>`; d.onclick = () => openDetail(sc); $("grid").appendChild(d); }
}
$("q").oninput = (e) => { search = e.target.value.trim().toLowerCase(); renderLearn(); };
function closeDetail() { learnCon.stop(); document.body.classList.remove("open"); }
$("veil").onclick = closeDetail;
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDetail(); });
function openDetail(sc) {
  cur = sc; learnCon.stop(); const fixCtl = sc.sim ? sc.sim.fix : {}; let fixOn = false;
  $("drawer").innerHTML = `<button class="close" id="dClose">Close ✕</button><div class="row">${badges(sc)} <span class="info">${ICON[sc.category]} ${sc.category}</span></div><h2 style="margin:8px 0">${sc.title}</h2>${factsHtml(sc)}
    ${sc.sim ? `<div class="how"><b>Try it live.</b> The console below runs the incident. Pick one:<ul><li><b>Replay the failure</b> runs it with no fix so you see it break and the clock and error budget burn.</li><li><b>Replay with the fix already on</b> shows what the fix prevents.</li><li><b>Flip the fix</b> switches it on or off while running, so you see the graphs recover or collapse.</li></ul>
      <button class="btn bad" id="bBreak">▶ Replay the failure</button> <button class="btn good" id="bFixed">▶ Replay with the fix on</button> <button class="btn" id="bFix">⇄ Flip the fix</button> <button class="btn" id="bStop">■ Stop</button>
      <div class="info">Failure: ${sc.sim.breakLabel}. Fix: ${sc.sim.fixLabel}. Want to find the fix yourself? Try the Fix-it quiz.</div></div><div id="dCon"></div>` : '<div class="how">This scenario is a deep-dive write-up. No simulation, but the concepts are the same ones the runnable scenarios use.</div>'}
    ${sectionsHtml(sc)}`;
  $("dClose").onclick = closeDetail;
  if (sc.sim) {
    const baseOn = {}; for (const [k, v] of Object.entries(sc.sim.ctl || {})) if (v === true) baseOn[k] = true;
    const go = (withFix) => { fixOn = withFix; $("bFix").classList.toggle("on", fixOn); learnCon.baseOn = baseOn; $("dCon").appendChild(learnCon.el);
      learnCon.start({ title: sc.title + (withFix ? " (fix on from the start)" : " (no fix)"), cfg: sc.sim.cfg, faults: sc.sim.faults, incident: true, breakLabel: sc.sim.breakLabel, getCtl: () => ({ ...(sc.sim.ctl || {}), ...(fixOn ? fixCtl : {}) }) });
      if (withFix) { learnCon.mark("Fix on", "#5eb4ff"); learnCon.log("Fix enabled from the start: " + sc.sim.fixLabel, "you"); } };
    $("bBreak").onclick = () => go(false); $("bFixed").onclick = () => go(true);
    $("bFix").onclick = () => { if (!learnCon.s) return; fixOn = !fixOn; $("bFix").classList.toggle("on", fixOn); learnCon.mark(fixOn ? "Fix on" : "Fix off", "#5eb4ff"); learnCon.log((fixOn ? "You enabled: " : "You disabled: ") + sc.sim.fixLabel, "you"); };
    $("bStop").onclick = () => learnCon.stop();
  }
  document.body.classList.add("open"); $("drawer").scrollTop = 0;
}

// ---------------------------------------------------------------- Quiz
const quizCon = createConsole(); quizCon.autoResolve = false;
let quiz = null, toggled = {};
const renderStats = () => { $("qStats").textContent = ST.played ? ` Solved ${ST.solved || 0} of ${ST.played}. Best streak ${ST.best || 0}. Points ${ST.points || 0}.` : ""; };
const accepted = () => [...Object.keys(quiz.sc.sim.fix), ...(ALT[quiz.sc.id] || [])];
function scoreNow() { const mins = quizCon.minutes(); const tp = Math.max(0, Math.min(25, Math.round((mins - 100) * 0.5))); return Math.max(10, 100 - quiz.hintCost - quiz.wrong.size * 5 - tp); }
function renderScore() { const mins = quiz.solved ? quiz.mttr : quizCon.minutes(); $("qScore").innerHTML = [[quiz.solved ? quiz.final : scoreNow(), quiz.solved ? "final score" : "score if you win now"], [quiz.hints, "hints used"], [quiz.wrong.size, "wrong switches"], [mins + " min", quiz.solved ? "time to resolve" : "incident time (points drop after 100 min)"]].map(([n, l]) => `<div class="tile"><b>${n}</b><span>${l}</span></div>`).join(""); }
function newIncident() {
  const pool = SCENARIOS.filter((x) => x.sim && x.id !== (quiz && quiz.sc.id)); const sc = pool[Math.floor(Math.random() * pool.length)];
  quiz = { sc, hints: 0, hintCost: 0, wrong: new Set(), solved: false, gaveUp: false };
  toggled = {}; $("qBody").hidden = false; $("qWin").innerHTML = ""; $("qHint").hidden = true; $("qToast").textContent = ""; $("qConsole").appendChild(quizCon.el);
  $("qPager").innerHTML = `<b>${PAGER[Math.floor(Math.random() * PAGER.length)]}</b><p style="margin:.5em 0 0">${sc.symptom}</p>`;
  const locked = {}; for (const [k, v] of Object.entries(sc.sim.ctl || {})) if (v === true) locked[k] = true; quizCon.baseOn = locked;
  buildChips($("qChips"), "ctlInfo", toggled, (k, on) => {
    quizCon.mark((on ? "On: " : "Off: ") + CTL[k][0].split(" ")[0], "#5eb4ff"); quizCon.log((on ? "You enabled: " : "You disabled: ") + CTL[k][0], "you");
    if (on && !accepted().includes(k) && !quiz.solved) { $("qToast").textContent = CTL[k][2] + " (Tap it again to switch it off. Wrong switches can make things worse.)"; quiz.wrong.add(k); }
    else if (on && !quiz.solved) $("qToast").textContent = "Good instinct. Watch the dashboard for a few seconds."; else $("qToast").textContent = "";
    renderScore();
  }, locked);
  for (const id of ["qH1", "qH2", "qH3"]) $(id).disabled = false;
  quizCon.onTick = quizCheck;
  quizCon.start({ title: "Live production dashboard", cfg: sc.sim.cfg, faults: sc.sim.faults, incident: true, breakLabel: sc.sim.breakLabel, getCtl: () => ({ ...(sc.sim.ctl || {}), ...toggled }) });
  renderScore(); $("qBody").scrollIntoView({ behavior: "smooth" });
}
function quizCheck() {
  if (!quiz || quiz.solved || quiz.gaveUp) return; renderScore();
  const s = quizCon.s, sc = quiz.sc, good = sc.sim.good, key = sc.sim.metric === "lagSec" ? "lagSec" : "availability", last = s.history.slice(-3);
  const val = last.reduce((a, x) => a + x[key], 0) / 3;
  if (cmp[good[0]](val, good[1]) && accepted().some((k) => toggled[k]) && quizCon.okStreak >= 3) win();
}
function win() {
  quiz.solved = true; quiz.mttr = quizCon.minutes(); quiz.final = scoreNow(); quizCon.log("Fix confirmed. Letting the system settle.", "ok"); quizCon.settle(); quizCon.resolve(); quizCon.stop();
  ST.played = (ST.played || 0) + 1; ST.solved = (ST.solved || 0) + 1; ST.streak = (ST.streak || 0) + 1; ST.best = Math.max(ST.best || 0, ST.streak); ST.points = (ST.points || 0) + quiz.final; saveST(); renderStats(); renderScore();
  reveal(`<div class="win"><h2>${WIN[Math.floor(Math.random() * WIN.length)]}</h2><p><b>${quiz.sc.title}</b>. Resolved in <b>${quiz.mttr} min</b>, ${quiz.hints} hints, ${quiz.wrong.size} wrong switches. You scored <b>${quiz.final}</b>. Streak ${ST.streak}.</p></div>`);
}
function reveal(head) { $("qWin").innerHTML = head + `<div class="console"><div class="info">The fix: ${quiz.sc.sim.fixLabel}</div>${factsHtml(quiz.sc)}${sectionsHtml(quiz.sc)}</div>`; $("qWin").scrollIntoView({ behavior: "smooth" }); }
function hint(n) {
  if (!quiz || quiz.solved) return; const sc = quiz.sc, first = (t) => t.split(". ")[0] + ".";
  const text = n === 1 ? `Clue: this is a <b>${sc.category.toLowerCase()}</b> problem. Where to look: ${first(sc.detect)}` : n === 2 ? `What is going on: ${first(sc.why)}` : `The fix is: <b>${sc.sim.fixLabel}</b>. Flip the matching switch.`;
  quiz.hints++; quiz.hintCost += [0, 10, 15, 25][n]; renderScore(); $("qHint").hidden = false; $("qHint").innerHTML = text; $(`qH${n}`).disabled = true;
}
function giveUp() {
  if (!quiz || quiz.solved || quiz.gaveUp) return; quiz.gaveUp = true; ST.played = (ST.played || 0) + 1; ST.streak = 0; saveST(); renderStats();
  reveal(`<div class="pager"><h2>🏳️ You gave up. It happens to the best of us.</h2><p>The fix was: <b>${quiz.sc.sim.fixLabel}</b>. Flip it on above to watch the recovery, then read why below.</p></div>`);
}
$("qStart").onclick = newIncident; $("qNext").onclick = newIncident; $("qH1").onclick = () => hint(1); $("qH2").onclick = () => hint(2); $("qH3").onclick = () => hint(3); $("qGive").onclick = giveUp;

// ---------------------------------------------------------------- Sandbox
const playCon = createConsole(); playCon.autoResolve = true;
const extra = {}; let ptoggled = {};
function syncExtra() { extra.spike = +$("spikeR").value; extra.queueSpike = +$("qR").value; extra.latencyMs = +$("latR").value; $("spikeV").textContent = extra.spike; $("qV").textContent = extra.queueSpike; $("latV").textContent = extra.latencyMs; if (playCon.s && extra.spike > 1) playCon.begin("Traffic is up"); }
function enterPlay() {
  ptoggled = {}; $("pConsole").appendChild(playCon.el); playCon.baseOn = {};
  buildChips($("toggles"), "ctlInfo2", ptoggled, (k, on) => { playCon.mark((on ? "On: " : "Off: ") + CTL[k][0].split(" ")[0], "#5eb4ff"); playCon.log((on ? "You enabled: " : "You disabled: ") + CTL[k][0], "you"); });
  playCon.start({ title: "Sandbox dashboard", faults: [], getCtl: () => ({ ...ptoggled, ...extra }) });
}
function buildPlay() {
  $("faults").innerHTML = ""; for (const [k, v] of Object.entries(FAULTS)) { const b = document.createElement("button"); b.className = "btn bad"; b.textContent = v; b.onclick = () => { if (playCon.s) playCon.fault(k); }; $("faults").appendChild(b); }
  for (const id of ["spikeR", "qR", "latR"]) $(id).oninput = syncExtra; syncExtra(); $("resetPlay").onclick = enterPlay;
}

// ---------------------------------------------------------------- tabs
function tab(which) {
  learnCon.stop(); quizCon.stop(); playCon.stop(); closeDetail();
  for (const [id, t] of [["learn", "tabLearn"], ["quiz", "tabQuiz"], ["play", "tabPlay"]]) { $(id).hidden = id !== which; $(t).classList.toggle("on", id === which); }
  if (which === "play") enterPlay();
  if (which === "quiz") { quiz = null; $("qBody").hidden = true; renderStats(); }
  window.scrollTo({ top: 0 });
}
$("tabLearn").onclick = () => tab("learn"); $("tabQuiz").onclick = () => tab("quiz"); $("tabPlay").onclick = () => tab("play");
buildPlay(); renderLearn(); renderStats();
