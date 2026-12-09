# Scenario catalog

Generated from `docs/scenarios.js` and `docs/insights.js`. Run `npm run docs` to refresh.

138 scenarios in 11 topics. **66 are runnable** in the [live lab](https://velumal09.github.io/resilience-lab/) (simulated, with live charts, an incident clock and a fix you can apply). **72 are explained** as deep-dive write-ups.

Every scenario answers the same questions: what you see, the trigger, the underlying root cause, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson learned and a short interview answer. Running example: an e-commerce shipping API that calls carrier APIs.

Scenarios marked *public incident* are based on the published post-mortems linked in each entry. They are summarised in my own words and I stick to what the sources state.

## Index

| Topic | Scenario | Type |
|---|---|---|
| Compute and scaling | [A traffic burst arrives faster than HPA can react](#hpa-too-slow) | Runnable |
| Compute and scaling | [A fixed fleet meets 3x traffic](#no-autoscale) | Runnable |
| Compute and scaling | [Overload collapse: everyone fails because no one is turned away](#overload-collapse) | Runnable |
| Compute and scaling | [Pods are OOMKilled and restart in a loop](#oom-killed) | Runnable |
| Compute and scaling | [CPU throttling: latency spikes while CPU graphs look fine](#cpu-throttling) | Explained |
| Compute and scaling | [Scale-out is blocked: pods stay Pending](#pods-pending) | Explained |
| Compute and scaling | [An aggressive liveness probe kills pods that are only slow](#liveness-spiral) | Runnable |
| Compute and scaling | [CrashLoopBackOff and ImagePullBackOff during a rollout](#crashloop-imagepull) | Explained |
| Compute and scaling | [The Kubernetes control plane is overloaded](#control-plane-overload) | Explained |
| Compute and scaling | [The container registry is down while traffic doubles](#registry-outage-scaleout) | Runnable |
| Compute and scaling | [A PodDisruptionBudget blocks a node drain](#pdb-blocks-drain) | Explained |
| Compute and scaling | [The autoscaler flaps up and down every few minutes](#hpa-flapping) | Explained |
| Compute and scaling | [Pods are Pending because new nodes take minutes to arrive](#node-scaleup-lag) | Explained |
| Compute and scaling | [The monitoring agent uses fifteen percent of every host](#monitoring-agent-overhead) | Explained |
| Compute and scaling | [A node dies and its pods take minutes to move](#node-notready-slow-eviction) | Runnable |
| Compute and scaling | [No resource requests: the node is overcommitted and pods get evicted](#no-requests-limits-overcommit) | Runnable |
| Compute and scaling | [A StatefulSet pod is stuck because its disk lives in another zone](#statefulset-volume-zone-stuck) | Explained |
| Compute and scaling | [Under pressure the important pods are evicted along with the batch jobs](#priority-class-eviction) | Explained |
| Compute and scaling | [Spot capacity is reclaimed in a wave and nothing can replace it](#spot-interruption-wave) | Explained |
| Networking | [DNS amplification overloads CoreDNS](#dns-amplification) | Runnable |
| Networking | [NAT and ephemeral port exhaustion on outbound calls](#nat-exhaustion) | Runnable |
| Networking | [An availability zone goes away](#az-loss) | Runnable |
| Networking | [502s during every deploy: bad health checks and no connection draining](#lb-draining) | Explained |
| Networking | [A TLS certificate expires](#tls-expiry) | Runnable |
| Networking | [Load is not balanced: one pod is on fire and the rest are idle](#lb-imbalance) | Runnable |
| Networking | [Random 504s from mismatched idle timeouts and body limits](#ingress-504) | Explained |
| Networking | [Regional failover is slow because of DNS caching](#region-failover-dns) | Explained |
| Networking | [Service mesh certificates rotate and 30 percent of calls fail](#mesh-cert-rotation) | Runnable |
| Networking | [Everyone reconnects at once after a restart](#reconnect-storm) | Runnable |
| Networking | [TLS handshakes eat the CPU after a restart](#tls-handshake-cpu) | Runnable |
| Networking | [The kernel connection tracking table fills up](#conntrack-table-full) | Runnable |
| Networking | [Small requests work and large ones hang](#mtu-blackhole) | Runnable |
| Networking | [Idle connections are cut in the middle by a load balancer](#idle-timeout-mismatch) | Runnable |
| Networking | [Replacing the VPN breaks every IP allowlist](#vpn-replacement-allowlists) | Explained |
| Networking | [Moving one tier to the cloud adds seconds to every page](#chatty-hybrid-latency) | Runnable |
| Networking | [The Service exists but sends traffic to nothing](#service-no-endpoints) | Runnable |
| Networking | [A default-deny NetworkPolicy breaks everything because DNS was forgotten](#network-policy-blocks-dns) | Runnable |
| Database | [The database primary dies](#db-failover) | Runnable |
| Database | [Autoscaling the app exhausts database connections](#db-connections) | Runnable |
| Database | [One slow query takes the database down](#slow-query) | Runnable |
| Database | [Replica lag: users do not see what they just saved](#replica-lag) | Runnable |
| Database | [A schema migration locks a hot table](#migration-lock) | Explained |
| Database | [Failover without fencing: two primaries accept writes](#db-split-brain) | Runnable |
| Database | [A hot shard or partition takes a disproportionate share of traffic](#hot-partition) | Runnable |
| Database | [A nightly batch job starves the live database](#batch-job-starves-oltp) | Runnable |
| Database | [One forgotten transaction bloats the database](#long-transaction-bloat) | Runnable |
| Database | [An auto-increment ID runs out of numbers](#int-id-overflow) | Runnable |
| Database | [A page makes one query to list and one per row](#n-plus-one) | Runnable |
| Cache | [Cache stampede after a flush or restart](#cache-stampede) | Runnable |
| Cache | [The cache is a hard dependency, and it has a hot key](#cache-hard-dependency) | Runnable |
| Cache | [One viral item melts a single cache shard](#hot-key-cache) | Runnable |
| Cache | [A temporary error gets cached as a permanent miss](#negative-cache-outage) | Runnable |
| Cache | [The CDN serves one user's response to another](#cdn-vary-poisoning) | Runnable |
| Cache | [The site says in stock and the store says it is not](#inventory-cache-staleness) | Runnable |
| Cache | [Customers see three different prices for the same item](#promo-price-inconsistency) | Runnable |
| Threads and dependencies | [One slow carrier takes down every carrier](#thread-exhaustion) | Runnable |
| Threads and dependencies | [A retry storm turns a blip into an outage](#retry-storm) | Runnable |
| Threads and dependencies | [Timeouts do not line up, so work is done for nobody](#timeout-budget) | Explained |
| Threads and dependencies | [The carrier rate limits you with 429s](#third-party-429) | Runnable |
| Threads and dependencies | [Garbage collection pauses look like network problems](#gc-pauses) | Explained |
| Queues and async | [Queue lag grows and CPU-based HPA does nothing](#queue-lag) | Runnable |
| Queues and async | [A poison message blocks a consumer forever](#poison-message) | Runnable |
| Queues and async | [At-least-once delivery creates duplicates](#duplicate-delivery) | Explained |
| Queues and async | [No backpressure: the queue fills the disk or the memory](#no-backpressure) | Explained |
| Queues and async | [A consumer rebalance storm stops processing](#consumer-rebalance) | Explained |
| Queues and async | [A producer floods the queue and nothing pushes back](#producer-flood) | Runnable |
| Queues and async | [Events arrive out of order and state ends up wrong](#out-of-order-events) | Runnable |
| Queues and async | [Slow jobs get processed twice because the lease expired](#visibility-timeout-duplicates) | Runnable |
| Queues and async | [The team believes the system delivers exactly once](#exactly-once-myth) | Explained |
| Isolation and blast radius | [A noisy tenant slows everyone down](#noisy-tenant) | Runnable |
| Isolation and blast radius | [Everything shares one control plane, so one mistake hits all of it](#blast-radius) | Explained |
| Isolation and blast radius | [A bot or DDoS flood drowns real customers](#bot-flood) | Runnable |
| Isolation and blast radius | [An over-broad IAM role turns a small bug into a big incident](#iam-overpermission) | Explained |
| Isolation and blast radius | [Credential stuffing hits many tenants at once](#credential-stuffing-multitenant) | Explained |
| Isolation and blast radius | [Deleted customers leave zombie data and cost behind](#tenant-cleanup-zombies) | Explained |
| Isolation and blast radius | [The store network is down and the stores must keep selling](#store-offline-mode) | Runnable |
| Releases and change | [A bad release goes to everyone at once](#bad-deploy) | Runnable |
| Releases and change | [A config or feature-flag change is a deploy without the safeguards](#config-push) | Explained |
| Releases and change | [A Terraform apply deletes something important, or the state lock is stuck](#terraform-state) | Explained |
| Releases and change | [A new WAF rule blocks legitimate customers](#waf-false-positive) | Explained |
| Releases and change | [Old feature flags turn into hidden production risk](#feature-flag-debt) | Explained |
| Releases and change | [An unpinned dependency changes and breaks the build](#unpinned-dependency-breaks) | Runnable |
| Releases and change | [Switching on a dormant integration activates code that never ran in production](#dormant-integration-activation) | Runnable |
| Releases and change | [Failing over to a standby that quietly drifted](#standby-drift-failover) | Runnable |
| Releases and change | [A language upgrade turns a latent bug into an outage](#language-upgrade-latent-bug) | Runnable |
| Releases and change | [One monitoring template change pages hundreds of teams](#monitoring-template-blast-radius) | Explained |
| Releases and change | [The admission webhook is down, so nothing can be created](#admission-webhook-outage) | Runnable |
| Releases and change | [The ConfigMap changed but the pods still use the old values](#configmap-stale-pods) | Runnable |
| Releases and change | [The :latest tag means different nodes run different code](#latest-tag-drift) | Runnable |
| Releases and change | [A hotfix with kubectl is silently reverted by GitOps](#gitops-hotfix-reverted) | Explained |
| Releases and change | [Ten clusters, ten slightly different configurations](#multi-cluster-rollout-drift) | Explained |
| Releases and change | [An expired registry token blocks every new pod](#pull-secret-expiry) | Runnable |
| Releases and change | [The app starts before its sidecar proxy and the first calls fail](#sidecar-startup-race) | Runnable |
| Operations | [Alert fatigue: the page that matters is ignored](#alert-fatigue) | Explained |
| Operations | [Backups exist but the restore has never been tested](#untested-restore) | Explained |
| Operations | [A secret rotation breaks production](#secret-rotation) | Explained |
| Operations | [The error budget is gone and nobody acts on it](#slo-policy) | Explained |
| Operations | [A disk fills up and writes start failing](#disk-full) | Runnable |
| Operations | [A log flood or cardinality explosion breaks observability](#observability-cost) | Explained |
| Operations | [A secret is committed to a repository](#secrets-in-git) | Explained |
| Operations | [Clock skew and everyone's cron at :00](#clock-skew-cron) | Explained |
| Operations | [The same incident happens again because actions never finish](#postmortem-no-actions) | Explained |
| Operations | [On-call burnout and a single point of knowledge](#oncall-burnout) | Explained |
| Operations | [The logging pipeline takes the application down with it](#logging-takes-down-service) | Runnable |
| Operations | [The health check depends on the database and kills every pod](#healthcheck-checks-db) | Runnable |
| Operations | [A daylight saving change breaks billing and schedules](#dst-timezone-bug) | Explained |
| Operations | [A token meant for one service is accepted by another](#token-audience-confusion) | Explained |
| Operations | [A few tenants cost far more than all the others](#per-tenant-cost-blindness) | Explained |
| Operations | [Alerts page the wrong team because ownership data is stale](#stale-ownership-routing) | Explained |
| Operations | [Synthetic checks are green while customers cannot check out](#synthetic-green-users-failing) | Explained |
| Operations | [The monitoring system is down and nobody knows](#monitoring-system-down) | Explained |
| Operations | [One outage creates four hundred tickets](#alert-ticket-storm) | Explained |
| Operations | [An operator reconciles in a hot loop and hammers the API server](#operator-reconcile-hotloop) | Explained |
| Operations | [Kubernetes Secrets are only base64, and many people can read them](#k8s-secrets-not-encrypted) | Explained |
| Operations | [etcd runs out of space and the whole cluster goes read-only](#etcd-space-exceeded) | Runnable |
| Operations | [The cluster's own certificates expire and the API goes dark](#control-plane-cert-expiry) | Explained |
| Operations | [The Job never finishes because its sidecar never stops](#job-stuck-sidecar-running) | Explained |
| Famous public incidents | [Facebook 2021: the tools to fix the outage depended on the network that was down](#famous-facebook-bgp) | Runnable |
| Famous public incidents | [Knight Capital 2012: one of eight servers kept the old code](#famous-knight-capital) | Runnable |
| Famous public incidents | [CrowdStrike 2024: a content update crashed millions of machines](#famous-crowdstrike) | Explained |
| Famous public incidents | [Cloudflare 2019: one regular expression used all the CPU worldwide](#famous-cloudflare-regex) | Explained |
| Famous public incidents | [GitLab 2017: a deleted database and five backup methods that did not work](#famous-gitlab-delete) | Explained |
| Famous public incidents | [AWS S3 2017: a debugging command removed far more capacity than intended](#famous-s3-typo) | Explained |
| Famous public incidents | [Roblox 2021: a service-discovery cluster under load caused a 73-hour outage](#famous-roblox-consul) | Explained |
| Famous public incidents | [Atlassian 2022: a maintenance script permanently deleted live customer sites](#famous-atlassian-delete) | Explained |
| Famous public incidents | [Reddit 2023: a Kubernetes upgrade removed a node label the network depended on](#famous-reddit-pi-day) | Explained |
| Famous public incidents | [OpenAI 2024: a new monitoring service overloaded the Kubernetes control plane](#famous-openai-telemetry) | Explained |
| Famous public incidents | [Datadog 2023: an automatic OS update deleted the network routes on many nodes](#famous-datadog-systemd) | Explained |
| Famous public incidents | [AWS 2025: a race in DNS automation left DynamoDB with an empty address](#famous-aws-dynamodb-dns-2025) | Explained |
| Famous public incidents | [Cloudflare 2025: a database permissions change doubled a file and crashed the proxy](#famous-cloudflare-bot-file-2025) | Explained |
| Famous public incidents | [Google Cloud 2025: a policy record with blank fields crashed a service worldwide](#famous-gcp-service-control-2025) | Explained |
| Famous public incidents | [Azure Front Door 2025: a bad configuration change bypassed the safety checks](#famous-azure-front-door-2025) | Explained |
| Incident response method | [The first 15 minutes of a major incident](#ic-first-15) | Explained |
| Incident response method | [Triage method: the service is slow, now what?](#latency-triage) | Explained |
| Incident response method | [Planning for a big launch or peak season](#capacity-launch) | Explained |
| Incident response method | [Customer communication during an incident](#status-comms) | Explained |
| Incident response method | [The AI triage agent gives a confident wrong answer](#ai-incident-agent-wrong) | Explained |
| Incident response method | [Peak season is coming. What do you do in the eight weeks before?](#peak-freeze-and-readiness) | Explained |

---

## Compute and scaling

<a id="hpa-too-slow"></a>
### A traffic burst arrives faster than HPA can react

*Runnable.* Failure: Traffic x3 with autoscaling on. Fix: Pre-scale before the burst (higher minReplicas).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A predictable burst (sale, email, top of the hour). | Scaling reacts to a lagging metric and capacity is added in minutes, but the burst arrives in seconds. Nobody planned for the known peak. | Know your peaks. Scale ahead of known events and on leading signals, and keep headroom for the unknown. |

**In plain words.** A service runs as several identical copies called pods. An autoscaler watches load and adds more pods when it rises. Think of a restaurant that only calls extra cooks after the queue is out the door. The cooks arrive in minutes, but the rush hit in seconds. In between, the few cooks you have are swamped and customers see errors.

**Step by step.**

1. Traffic triples within a few seconds at the top of the hour.
2. The 4 running pods hit 100 percent CPU and requests start to queue.
3. The autoscaler scrapes metrics about every 15 seconds, so it only notices after a delay.
4. It asks for more pods, but each step is capped, for example doubling at most per period.
5. New pods wait for a node, pull the image, start and pass the readiness check, which takes 1 to 3 minutes.
6. Meanwhile slow requests time out and clients retry, which adds even more load.
7. Pods finally become Ready one batch at a time and latency falls back to normal.
8. The replica graph looks like a staircase that was always one step behind.

**Key terms.** HPA: Horizontal Pod Autoscaler. A Kubernetes control loop that changes the number of pods based on a metric. Readiness probe: A check that tells Kubernetes a pod is ready to receive traffic. Leading signal: A metric that moves before the damage, like requests per second, unlike CPU which moves after. Headroom: Spare capacity kept ready so a burst does not have to wait for new machines.

**What you see.** Traffic triples at the top of the hour. Errors and timeouts for a few minutes, then everything recovers by itself. The graph of replicas looks like a staircase that was always one step behind.

**Why it happens.** HPA is a control loop, not a reflex. It scrapes metrics (about every 15 seconds), averages them, computes a desired count, then waits for new pods to schedule, pull the image, start and pass readiness. If a new node is needed, add the time Karpenter or Cluster Autoscaler takes to launch it. Total lag is often 2 to 5 minutes. Scale-up also has a stabilisation policy and a maximum step size. During the lag the existing pods take all the load, queueing delay rises, timeouts begin and retries add more load.

**How to confirm it.** Replica count rising for minutes while p95 is already high. HPA events show 'New size' steps. Pods Pending then ContainerCreating. CPU above target at the moment of the burst. Compare the burst start time to the first Ready pod.

**Going deeper (advanced).** The HPA control loop syncs every 15 seconds by default and computes desired = ceil(current * metric / target). Metrics-server data is itself delayed, and a new pod's CPU is often ignored while it is not yet Ready, which damps the response further. The scale-up path adds node provisioning on top, so look at the gap between the burst start, kube_horizontalpodautoscaler_status_desired_replicas and the first Ready time of the new pods. behavior.scaleUp policies (percent or pods per period) cap the step, so a 3x burst can need several periods. A partial fix is a higher minReplicas only. A fuller fix combines a leading signal such as request rate or queue depth, scheduled pre-scaling for known events, spare node headroom and load shedding for the gap.

**Fix now.** Manually raise minReplicas or scale the deployment. Turn on load shedding so the pods you have keep serving.

**Fix for good.** Raise minReplicas to cover the known peak floor. Add scheduled scaling (KEDA cron or a CronJob that patches the HPA) before known events like sales, top of hour jobs and email sends. Scale on a leading signal (requests per second, queue depth) instead of lagging CPU. Use placeholder pause pods or a Karpenter headroom buffer so nodes already exist. Make images small and cached. Tune behavior.scaleUp (allow doubling, short stabilisation window).

**Trade-offs.** Pre-scaling costs money all day. Aggressive scale-up causes flapping and can overload downstream systems like the database. Use scheduled scaling for known peaks and fast metrics for the unknown ones.

> **Say it in an interview.** HPA is a lagging control loop. For predictable bursts I scale ahead of time. For unpredictable ones I scale on a leading signal like RPS or queue depth and keep node headroom. I also shed load so the fleet I already have does not melt while new pods start.

<a id="no-autoscale"></a>
### A fixed fleet meets 3x traffic

*Runnable.* Failure: Traffic x3, no autoscaling. Fix: Turn on autoscaling (HPA).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A traffic increase the fleet was not sized for. | Capacity was a fixed guess. No one measured the per-pod limit, and nothing adds capacity when load grows. | Measure capacity, set an autoscaler with a max, and alert before the cliff. |

**In plain words.** Every service can only handle so much work at once, like a shop with a fixed number of checkout lanes. When customers arrive faster than the lanes can serve them, the line grows without limit. Here a marketing email sent three times the normal traffic to a fixed set of pods. The service did not slow down a little. It stopped answering in time at all, until someone added pods by hand.

**Step by step.**

1. A marketing email goes out and traffic rises to about 3 times normal.
2. Each pod was sized for the normal load, so utilisation passes 70 to 80 percent.
3. Queueing delay climbs steeply and p99 latency grows from milliseconds to seconds.
4. Above 100 percent utilisation the queue never drains and each request waits longer than its timeout.
5. Almost every request now times out and the load balancer shows 504 errors.
6. Someone notices the alerts, often 10 or more minutes later, and runs kubectl scale.
7. New pods start and the queue drains, and latency returns to normal.

**Key terms.** Utilisation: The share of a resource that is busy. 100 percent means no spare room at all. p99 latency: The time within which 99 out of 100 requests finish. It shows the slow tail. Resource request: The amount of CPU or memory a pod tells Kubernetes it needs, used for scheduling and autoscaling math.

**What you see.** A marketing email goes out. Latency climbs, then almost every request times out. Adding pods by hand fixes it, but only after someone notices.

**Why it happens.** A service has a capacity limit. Past about 70 to 80 percent utilisation, queueing delay grows sharply (the latency curve is roughly base divided by one minus utilisation). Past 100 percent the queue never drains, so every request waits longer than its timeout. The service does not degrade gently. It falls off a cliff.

**How to confirm it.** CPU or concurrency saturated on every pod. Latency percentiles diverge (p50 fine, p99 huge). Load balancer shows rising 5xx and 504. Request queue depth or in-flight requests at the limit.

**Going deeper (advanced).** Queueing theory says wait time grows roughly like 1 / (1 - utilisation), so the knee sits well below 100 percent. Find the real per-pod limit with a load test, then alert near 70 percent of it on in-flight requests, not only CPU. HPA percentages are computed against resource requests, so dishonest requests make the autoscaler scale too late or too early. Always set maxReplicas and alert when it is reached, otherwise a hot loop can scale itself into a large bill. A partial fix is adding an HPA with the default CPU target. A good fix also covers burst speed, downstream limits and what happens when max is hit.

**Fix now.** Scale out by hand with kubectl scale. Shed or rate limit non-critical traffic while the new pods start.

**Fix for good.** Enable HPA with sensible min and max. Set resource requests honestly so HPA percentages mean something. Add a PodDisruptionBudget so scale-down and node churn do not remove too much. Load test to find the real per-pod limit and set alerts at 70 percent of it.

**Trade-offs.** Autoscaling hides inefficiency and can scale a bug (a hot loop) into a big bill. Set a max and alert on it.

> **Say it in an interview.** Every service needs a known per-pod capacity, an autoscaler, a max, and an alert before the cliff. I measure the cliff with a load test rather than guess.

<a id="overload-collapse"></a>
### Overload collapse: everyone fails because no one is turned away

*Runnable.* Failure: Traffic x3 on a fixed fleet. Fix: Load shedding (reject the excess fast).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Load above capacity, often with retries on top. | The service accepts everything it is offered and has no admission control, so work that will time out is still done. | Say no early. Stable goodput under overload beats trying to serve everyone and serving no one. |

**In plain words.** When a service gets more work than it can handle, a healthy one serves what it can and says no to the rest. A collapsing one tries to serve everybody and ends up serving nobody. Picture a waiter who takes every order and delivers all of them cold, after the guests have left. The kitchen is busy all the time but no one eats. Turning some customers away early keeps the rest fed.

**Step by step.**

1. Traffic rises to 3 times what the service can handle.
2. The service accepts every request and puts it in a long queue.
3. Requests wait longer than the client timeout, so clients give up.
4. The server still processes those abandoned requests, so the work is wasted.
5. Clients retry, which adds more load on top of the original spike.
6. Pods show 100 percent CPU but almost no successful responses, so useful throughput drops near zero.
7. Even after the spike ends the retries keep the system saturated, so it stays down until load is shed.

**Key terms.** Goodput: The rate of useful, successful work, as opposed to the total requests handled. Load shedding: Deliberately rejecting some requests so the rest can be served well. Metastable failure: A failure that keeps going by itself after the original trigger has ended. Admission control: Rules in the service that decide which requests to accept or refuse at the door.

**What you see.** Traffic is 3x capacity. Instead of serving a third of requests, the service serves almost none. Goodput drops to near zero while the pods are 100 percent busy.

**Why it happens.** When requests queue past the client timeout, the work the server does is wasted. The client has already given up. Retries then add more load. The server spends all its time on requests that nobody is waiting for. This is called congestion collapse or metastable failure. It can persist after the spike ends because the retry traffic keeps the system saturated.

**How to confirm it.** High CPU with low successful throughput. In-flight requests at max. Server-side latency far above client timeouts. Rising retries. Success rate falls as load rises, which is the signature.

**Going deeper (advanced).** This is a metastable failure. A trigger such as a spike pushes the system into a state where a sustaining feedback loop, here wasted work plus retries, keeps it there after the trigger is gone. The signature is goodput falling as offered load rises. Look at server-side latency versus client timeout, in-flight requests, queue time and the ratio of outbound to inbound request rate. Use a concurrency limit per pod, a short bounded queue (prefer LIFO or drop-oldest so you serve requests that still matter), priority classes and deadline checks before starting work. Autoscaling alone is a partial fix because the collapse can happen faster than scale-up and the new pods inherit the retry flood.

**Fix now.** Shed load at the edge. Return 429 or 503 with Retry-After for the excess, ideally prioritising critical endpoints. Turn off retries upstream.

**Fix for good.** Build admission control into the service: a concurrency limit per pod (adaptive, like gradient or AIMD), a bounded queue with a short wait, and priority classes (label purchase beats tracking refresh). Propagate deadlines so the server drops requests that already expired. Add per-client rate limits. Test with a load generator that goes past capacity on purpose.

**Trade-offs.** Shedding means some users get errors on purpose. That is better than everyone getting errors. You need clear priorities and a client that handles 429 with backoff.

> **Say it in an interview.** A healthy service under overload keeps serving what it can. I use concurrency limits, short bounded queues, deadline propagation and priority-based shedding. The goal is stable goodput, not zero errors.

<a id="oom-killed"></a>
### Pods are OOMKilled and restart in a loop

*Runnable.* Failure: A memory leak kills a pod every few seconds. Fix: Find the leak and right-size memory (autoscaling only hides it).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A leak, a big payload or a traffic peak pushes memory over the limit. | Memory limits, heap sizing and caches were never tied together, and nothing watches working set against the limit. | Memory is a budget. Size heap to the limit, bound caches and alert on working set and restarts. |

**In plain words.** Each pod is given a memory limit, like a bag that can only hold so much. If the program tries to put more in, the operating system kills it without warning. Kubernetes then restarts the pod, and it fills up and dies again. If all pods fill up at the same speed they die close together, and the service loses capacity just when traffic is high.

**Step by step.**

1. A release or a traffic peak makes each pod use more memory over time.
2. Memory use climbs toward the container limit in a sawtooth pattern after each restart.
3. One pod crosses the limit and the kernel kills it with exit code 137.
4. Kubernetes restarts the pod, and its in-flight requests fail.
5. The other pods leak at the same rate, so they die minutes later, often close together.
6. Fewer pods carry the same load, so the rest use more memory and die faster.
7. Restart counts climb and the restarts back off, so capacity is low for long stretches.
8. Someone raises the limit or rolls back and the loop stops.

**Key terms.** OOMKilled: A pod state meaning the kernel killed the process for using more memory than its limit. Working set: The memory a process actively uses and that cannot be easily reclaimed. Cgroup: A Linux feature that limits and measures resources for a group of processes, such as a container. Canary: A small first slice of a rollout used to catch problems before everyone gets the change.

**What you see.** Pods restart every few minutes with exit code 137. Capacity drops, latency rises, and the restarts cluster at busy times. Sometimes the node itself starts evicting pods.

**Why it happens.** The memory limit is a hard cap enforced by the kernel cgroup. A leak, a big request payload, an unbounded in-memory cache, or a JVM or Node heap bigger than the container limit pushes the process over. The kernel kills it. When all pods leak at the same rate they die at about the same time, which removes capacity exactly when load is high. Requests set lower than limits can also let nodes overcommit and evict pods under node memory pressure.

**How to confirm it.** kubectl describe pod shows Last State Terminated Reason OOMKilled. Container memory working set rising in a sawtooth. Restart count climbing. Node conditions MemoryPressure. For JVM check heap versus limit and native memory.

**Going deeper (advanced).** The limit is enforced by the cgroup memory controller, and the kill shows as Reason OOMKilled with exit code 137 in the last container state. Watch container_memory_working_set_bytes against the limit, since that is the value the kernel acts on, not just RSS. For managed runtimes the heap is only part of the footprint, so leave room for native memory, thread stacks and buffers, and size the heap to roughly 70 to 75 percent of the limit. Requests below limits let nodes overcommit, which can cause node-level eviction instead of a clean per-container kill. A bigger limit is only a partial fix. A good fix finds the growth with a heap profile, bounds caches and payload sizes, and uses a canary so a leak appears on a few pods first.

**Fix now.** Raise the limit to buy time. Roll pods in a staggered way so they do not all die together. Roll back if a release started it.

**Fix for good.** Find the leak with heap profiles. Size the heap to about 70 to 75 percent of the limit. Bound caches and request body sizes. Set memory requests equal to limits so memory is never over-committed (full Guaranteed QoS also needs CPU requests equal to limits). Add a memory alert on working set over 80 percent of limit and on restart rate. Use a canary so a leak shows up on 5 percent of pods first.

**Trade-offs.** Bigger limits cost more and hide leaks. Restarts as a cure (periodic rolling restart) are a bandage, not a fix.

> **Say it in an interview.** OOMKilled is a signal about sizing or a leak. I confirm with working-set graphs, mitigate with a limit bump and staggered restarts, and fix with profiling, bounded caches and a canary that catches the leak early.

<a id="cpu-throttling"></a>
### CPU throttling: latency spikes while CPU graphs look fine

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A burst of work inside one scheduling period. | A CPU limit set from guesswork. The throttling metric is not on the dashboard, so averages looked healthy. | Average CPU lies. Watch throttled periods and be careful with CPU limits on latency-sensitive services. |

**In plain words.** A CPU limit gives a container a small time allowance in every tenth of a second. If the program uses its allowance early, it is frozen until the next tenth begins. Imagine being allowed to talk for a few seconds every minute and then having to stay silent. Average CPU can look low because the freezes are short, yet users feel every one as a delay.

**Step by step.**

1. A container has a CPU limit of 1 core, which means 100 ms of CPU time per 100 ms period.
2. A burst of work arrives and several threads run at once.
3. The threads use up the whole quota in the first 20 to 30 ms of the period.
4. The kernel freezes every thread in the container for the rest of that period.
5. Requests in flight wait up to 70 to 80 ms extra, so p99 latency jumps in steps.
6. The CPU graph averaged over a minute still shows around 40 percent, so nothing looks wrong.
7. Moving to a bigger node changes nothing, because the limit is still the limit.
8. Raising or removing the limit makes the spikes disappear.

**Key terms.** CPU limit: A hard cap on CPU time a container may use in each period. CFS quota: The Linux scheduler setting that enforces a CPU limit in short time windows. Throttling: Being forced to pause because a limit has been reached. CPU request: The share of CPU a pod is promised and the number the scheduler uses to place it.

**What you see.** p99 latency spikes in 100 ms steps. Average CPU shows 40 percent, so nothing looks wrong. Moving the pod to a bigger node does not help.

**Why it happens.** A CPU limit is enforced by the CFS quota in 100 ms periods. A multi-threaded app can burn its whole quota in the first few milliseconds of a period, because many threads run at once. Then it is frozen for the rest of that period. Average CPU hides this. The effect is worst for apps with many threads, GC bursts and cold starts.

**How to confirm it.** container_cpu_cfs_throttled_periods_total divided by container_cpu_cfs_periods_total. Anything above a few percent on a latency-sensitive service is a problem. Latency steps that match multiples of the CFS period.

**Going deeper (advanced).** The CFS bandwidth controller gives each cgroup a quota per period, with 100 ms as the common default. Parallel threads drain the quota faster than wall time, so a multi-threaded runtime with garbage collection bursts is hit hardest. Check the ratio container_cpu_cfs_throttled_periods_total over container_cpu_cfs_periods_total, and also container_cpu_cfs_throttled_seconds_total. Requests, not limits, drive scheduling and the CPU share under contention, so dropping the limit keeps fairness while removing the hard cap. Also size thread pools and runtime settings to the real CPU count, because runtimes may see the node's cores and start too many threads. Using the static CPU manager policy with whole-core Guaranteed pods is the strongest option for latency-critical pods.

**Fix now.** Raise or remove the CPU limit on the affected service (keep the request).

**Fix for good.** Set CPU requests for scheduling and HPA, and be careful with CPU limits on latency-sensitive services. Many teams drop CPU limits and keep memory limits. Size thread pools to the CPU you actually have. Use the static CPU manager policy for the most latency-critical pods.

**Trade-offs.** Without limits, a noisy pod can take CPU from neighbours. Requests still guarantee a share. Use quotas and monitoring to watch it.

> **Say it in an interview.** Average CPU lies. I watch throttled periods. For latency-critical services I keep a request, drop the CPU limit, and keep memory limits.

<a id="pods-pending"></a>
### Scale-out is blocked: pods stay Pending

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The autoscaler asks for more pods than the cluster can place. | Capacity limits (quota, IPs, instance availability, affinity) were never tested, so scale-out failed exactly when needed. | Autoscaling is only as good as the room under it. Test scale-to-max before you need it. |

**In plain words.** Autoscaling adds pods, but pods need somewhere to run. If the cluster has no free machines, no free network addresses or hits a quota, the new pods wait in a Pending state. It is like a hotel that wants to host more guests but has no free rooms and cannot build new ones. The autoscaler keeps asking for more pods and nothing happens, while users still suffer.

**Step by step.**

1. Load rises and the autoscaler asks for 20 pods but only 8 are running.
2. The scheduler cannot place the new pods, so they stay Pending.
3. The node autoscaler tries to add machines but the cloud returns a capacity or quota error for that instance type.
4. Or the subnet has no free IP addresses, so a pod cannot get a network address.
5. Meanwhile the 8 running pods stay overloaded and latency stays bad.
6. Someone reads the pod events and finds the real blocker, such as Insufficient cpu or a quota error.
7. They free room by removing low-priority workloads or widen the node pool, and the pods start.
8. After that the service catches up with the load.

**Key terms.** Pending: A pod state meaning it was accepted but not yet placed on a node. Quota: A cap on how many of a resource you may use, set by the cloud provider or the cluster admin. Preemption: Evicting lower-priority pods to make room for higher-priority ones. Node pool: A group of machines of similar type that the cluster can scale up or down.

**What you see.** HPA wants 20 pods and gets 8. New pods sit in Pending. Autoscaling shows desired greater than current for a long time while latency is bad.

**Why it happens.** Scaling needs real room. Common blockers are no node capacity and a slow node launch, cloud instance quota or capacity errors in one AZ, the VPC running out of IP addresses (the CNI gives each pod a VPC IP), pod anti-affinity or topology spread that cannot be satisfied, a ResourceQuota or LimitRange, a PodDisruptionBudget that stops old nodes from being drained and replaced, or an image pull rate limit.

**How to confirm it.** kubectl describe pod, look at the events: Insufficient cpu, no available IPs, node affinity, quota exceeded. Karpenter or Cluster Autoscaler logs. Subnet free IP count. Cloud service quota dashboards.

**Going deeper (advanced).** kubectl describe pod and its events name the blocker, for example Insufficient cpu, node affinity, topology spread or a failed IP assignment. Also read the node autoscaler logs and the cloud capacity or quota errors, since a single instance type or zone is a common choke point. With a VPC CNI each pod can take a real subnet IP, so subnet free-IP count and prefix delegation limits matter. Priority classes with preemption let critical pods evict batch pods, but preemption does not help when the cause is a quota. A good fix diversifies instance types and zones, plans IP space, alerts at about 80 percent of quotas and runs a scale-to-max test before the real event.

**Fix now.** Free capacity: scale down low-priority workloads (priority classes and preemption), add another instance family or AZ to the node pool, request a quota increase.

**Fix for good.** Use several instance types and all AZs in the node pool. Plan IP space (secondary CIDR or prefix delegation). Alert at 80 percent of quotas and free IPs. Use priority classes so critical services preempt batch work. Keep a headroom buffer. Run a regular game day that scales to the maximum.

**Trade-offs.** Headroom costs money. Spot capacity is cheap but can be reclaimed. Mix on-demand for the baseline and spot for burst.

> **Say it in an interview.** Autoscaling is only as good as the room under it. I check quotas, IPs, instance diversity and priorities, and I test scale-to-max before I need it.

<a id="liveness-spiral"></a>
### An aggressive liveness probe kills pods that are only slow

*Runnable.* Failure: Traffic rises 10 percent and slow pods get killed by the probe. Fix: Separate liveness from readiness and add a startup probe.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A small rise in load or latency. | Liveness probes check things that are slow under load, so the safety net removes capacity at the worst time. | Liveness is for deadlocks and readiness is for traffic. Keep liveness cheap and local. |

**In plain words.** Kubernetes runs small checks called probes to see if a container is healthy. A liveness probe means kill and restart this container if it is stuck. If that check is too strict, a busy but healthy container gets killed. It is like a manager who fires staff the moment they take a slow phone call. Here that made the remaining workers busier and caused more kills.

**Step by step.**

1. Traffic rises a little and each pod gets slightly slower.
2. The liveness endpoint calls the database and has a 1 second timeout, so it starts to time out on busy pods.
3. After a few failed checks Kubernetes restarts the slowest pod, and capacity drops.
4. The other pods take its share of requests, get slower and fail their own liveness checks.
5. Restarts chain across the deployment and within about a minute most pods are restarting or warming up.
6. Customers see timeouts and errors because few pods are ready to serve.
7. On-call loosens the probe and scales out by hand, and the pods stop flapping.

**Key terms.** Liveness probe: A check that tells Kubernetes to restart a container that looks stuck. Readiness probe: A check that tells Kubernetes whether a pod should receive traffic. Startup probe: A check that gives slow-starting apps time before other probes begin.

**What you see.** Traffic goes up slightly. A pod answers slowly, gets restarted, and the remaining pods take more load and also get restarted. Within a minute the whole deployment is flapping.

**Why it happens.** A liveness probe means 'kill me if I am stuck'. Teams often point it at an endpoint that calls the database or has a 1 second timeout. Under load that endpoint is slow, so Kubernetes restarts healthy but busy pods. Restarting removes capacity, which raises the load on the others, which makes them slower. It is a death spiral caused by the safety net.

**How to confirm it.** Restart counts rising on many pods at once. Events show 'Liveness probe failed' with timeouts, not connection refused. The restarts line up with load peaks. Pods restart while CPU is not at the limit.

**Going deeper (advanced).** Liveness answers one question, is the process deadlocked, and the answer should come from a cheap local check with generous thresholds. Readiness decides if a pod receives traffic and can safely depend on slower things. Never include shared dependencies in liveness, because a dependency blip then restarts every pod at once. Use a startup probe for slow boots so liveness does not need a long initial delay. Look at events for Liveness probe failed with a timeout message rather than connection refused, and check that restart counts rise together across many pods while CPU is below its limit. A partial fix raises only the timeout, which hides the symptom but keeps a dependency in the kill path.

**Fix now.** Loosen or remove the liveness probe (kubectl patch). Scale out by hand to stop the spiral.

**Fix for good.** Liveness only checks that the process is alive, with a cheap local endpoint and generous thresholds. Readiness decides if traffic should go to the pod. Use a startup probe for slow starts. Never check shared dependencies in liveness. Alert on restart rate. Test probes under load.

**Trade-offs.** A lenient liveness probe takes longer to catch a real deadlock. Cover that with a watchdog in the app or a longer timeout, not with a trigger-happy probe.

> **Say it in an interview.** Liveness is for deadlocks, readiness is for traffic. If liveness depends on a dependency or a tight timeout, the safety net becomes the outage.

<a id="crashloop-imagepull"></a>
### CrashLoopBackOff and ImagePullBackOff during a rollout

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A rollout with a bad config, secret, tag or registry problem. | The registry and secrets are single points of failure and rollouts can remove good pods before new ones are proven. | A stalled rollout is the safety net working. Keep old pods up and remove the registry as a single point of failure. |

**In plain words.** A rollout replaces old copies of an app with new ones. Sometimes the new copy cannot start. CrashLoopBackOff means the container starts and crashes again and again. ImagePullBackOff means Kubernetes cannot download the container image. It is like a replacement worker who keeps quitting on day one, or whose paperwork never arrives.

**Step by step.**

1. A new version is deployed with a bad config, missing secret, wrong image tag or broken registry access.
2. The first new pod either crashes on start or cannot pull its image.
3. Kubernetes restarts the crashed container with longer waits, up to 5 minutes between tries.
4. The new pods never pass readiness, so the rollout stalls below the desired count.
5. If maxUnavailable allows it, some old pods were already removed, so capacity is lower than normal.
6. On-call reads kubectl describe and the previous logs, then runs rollout undo to restore the old version.
7. The team fixes the secret, tag or credentials and adds safeguards before trying again.

**Key terms.** CrashLoopBackOff: A state where a container keeps crashing and Kubernetes waits longer between restarts. ImagePullBackOff: A state where Kubernetes cannot download the container image and retries slowly. Rollout: Replacing old pods with new ones in steps. Registry: A server that stores container images.

**What you see.** New pods never become Ready. kubectl shows CrashLoopBackOff or ImagePullBackOff. The rollout stalls, which is good, but capacity stays at the old level and someone has to unblock it.

**Why it happens.** CrashLoopBackOff means the container starts and exits repeatedly, often because of a bad config, a missing secret, a failed migration or a bug. Kubernetes waits longer between each restart (up to 5 minutes). ImagePullBackOff means the image cannot be fetched: a wrong tag, missing registry credentials, a registry outage, or a pull rate limit when many nodes pull at the same time.

**How to confirm it.** kubectl describe pod for events and exit codes. kubectl logs --previous for the last crash. Registry error messages (denied, not found, 429). Rollout status stuck below the desired count.

**Going deeper (advanced).** A stalled rollout is the safety net working, provided old pods stay up. Set maxUnavailable to 0 and use a surge so a bad version never removes good capacity, and add readiness and startup probes so unready pods get no traffic. For crashes, check the exit code and kubectl logs with the previous flag. For pulls, the event message tells you whether it is denied, not found or rate limited. Many nodes pulling at once can hit registry rate limits, so use a pull-through cache or mirror. A partial fix reverts without learning why, so the same failure returns.

**Fix now.** Roll back the deployment (kubectl rollout undo). Fix the secret, tag or credentials. Check that the rollout strategy kept the old pods running.

**Fix for good.** Use maxUnavailable 0 with a surge above 0 so a bad version never removes good pods before new ones are ready. Add startup and readiness probes. Use a pull-through cache or a registry mirror to avoid rate limits and outages. Pin images by digest. Validate config in CI. Alert on a rollout that does not finish in N minutes.

**Trade-offs.** A pull-through cache is one more thing to run. Digests make manual debugging harder to read.

> **Say it in an interview.** A stalled rollout is the safety net working. I make sure old pods stay up, roll back fast, and remove the registry as a single point of failure.

<a id="control-plane-overload"></a>
### The Kubernetes control plane is overloaded

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A noisy controller, monitoring agent or flood of objects. | Unbounded objects and clients with no limits against a shared API server and etcd. | The control plane is a shared resource. Clean up objects and watch API latency. |

**In plain words.** Kubernetes has a control plane, which is the part that records what should run and makes it happen. Your running apps are the data plane. If the control plane is overloaded, apps already running keep working, but you cannot change or scale anything. It is like a busy airport tower. Planes in the air keep flying, but no one can take off or land.

**Step by step.**

1. A controller in a hot loop, a monitoring agent or a flood of Jobs starts sending a very high rate of API requests.
2. The API server and etcd get busy and requests queue up.
3. kubectl commands slow down or time out.
4. Autoscalers and deployments react late because their own API calls are slow or throttled.
5. Existing pods keep serving traffic, but new pods cannot be scheduled and fixes cannot be applied quickly.
6. On-call finds the noisy client by its user agent and stops it, then deletes leaked objects.
7. API latency recovers and the team sets limits, cleanup rules and monitors.

**Key terms.** Control plane: The Kubernetes components that store desired state and make changes happen. etcd: The database where Kubernetes stores its state. Informer: A client pattern that watches for changes instead of repeatedly listing everything.

**What you see.** kubectl is slow or times out. Deployments and autoscaling react late. Existing pods keep serving, but nothing new can be scheduled or changed.

**Why it happens.** The API server and etcd have limits. A controller in a hot loop, thousands of Jobs or ConfigMaps, a monitoring agent listing everything every few seconds, or a bad operator can saturate them. Large objects and too many watches make it worse. Managed control planes scale, but they still have quotas.

**How to confirm it.** API server request latency and rate by client (user agent). etcd database size and request latency. Object counts per resource type. Throttled requests (429) from the API server.

**Going deeper (advanced).** Look at API server request latency and rate grouped by user agent, and at the throttled request rate. API Priority and Fairness should protect system traffic, but a noisy client can still crowd others in the same priority level. Check etcd database size and latency, and object counts per resource type. Common leaks are completed Jobs without ttlSecondsAfterFinished and unlimited ReplicaSet history. Use informers and watches, not polling lists, and set client-side rate limits in controllers. A partial fix kills one noisy client without limits, so the next one repeats it.

**Fix now.** Find the noisy client and stop it. Delete leaked objects (completed Jobs, old ReplicaSets). Increase API priority and fairness limits only if necessary.

**Fix for good.** Set ttlSecondsAfterFinished on Jobs. Limit revision history. Keep objects small. Use watches and informers, not polling. Rate limit controllers. Monitor object counts and API latency as SLIs. Split clusters when one gets too big.

**Trade-offs.** More, smaller clusters mean more to operate. One huge cluster has a bigger blast radius.

> **Say it in an interview.** The data plane can keep running while the control plane is sick, but you cannot scale or fix. I watch API latency and object counts, and I clean up Jobs and revisions.

<a id="registry-outage-scaleout"></a>
### The container registry is down while traffic doubles

*Runnable.* Failure: Traffic x3 and the registry is unreachable. Fix: Pre-pull images on nodes and mirror the registry in your own account.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A public registry rate limit or outage during a traffic peak. | The scale-out path depended on an external service nobody listed as a dependency. It had never been tested with that service down. | List what a new pod needs to start. Every item on that list is a dependency of your autoscaler. |

**In plain words.** A container image is a packaged copy of an app. A container registry is the place that stores these images, like a warehouse. To start a new copy of an app, the cluster must fetch the image first. If the warehouse is closed, new copies cannot start. Traffic doubles, the autoscaler asks for more copies, and none can arrive.

**Step by step.**

1. Traffic doubles and CPU on existing pods climbs past the target.
2. The autoscaler raises the desired replica count from 4 to 12.
3. New pods are scheduled on nodes that do not have the image yet.
4. The registry is slow or returns rate limit errors, so pulls fail.
5. Pods show ErrImagePull and then ImagePullBackOff, and retries become slower each time.
6. Ready replicas stay at 4 while desired stays at 12.
7. The 4 running pods are overloaded and latency and errors rise.
8. The team sheds load, points to a mirror, or waits for the registry to recover.

**Key terms.** Container registry: A service that stores and serves container images. ImagePullBackOff: A pod state meaning the image could not be fetched and Kubernetes is waiting before it tries again. HPA: Horizontal Pod Autoscaler, which changes the number of pods based on a metric. Pull-through cache: A local copy of a registry that fetches an image once and serves it after that.

**What you see.** Traffic climbs, the HPA asks for more pods, and the new pods sit in ImagePullBackOff. Existing pods are overloaded. The dashboard says desired 12, ready 4.

**Why it happens.** Autoscaling only works if a new pod can start. A start needs the image. If the registry is slow, rate limited or down, every new pod fails to pull. The fleet you already have carries all the load, and the autoscaler keeps asking for pods that cannot arrive.

**How to confirm it.** Pod events show ImagePullBackOff or ErrImagePull. Desired replicas far above ready replicas. Registry status page or 429 errors in kubelet logs. Nodes that already have the image start fine, new nodes do not.

**Going deeper (advanced).** Scale-out has a dependency chain beyond the autoscaler. Pods need the image, a node, an IP address, quota and config. Look at kubectl describe pod events, kubelet logs for 429 or timeout responses, and the gap between desired and ready replicas on the autoscaler. Nodes that already cached the image still start pods, so a node-local cache and pre-pull help. A pull-through cache or a mirror in the same region removes the external dependency. The image pull policy matters because Always forces a registry check on every start. A partial fix raises the replica floor. A full fix removes the registry from the critical start path and tests the outage.

**Fix now.** Point the deployment at a mirror or a cached tag if one exists. Scale up on nodes that already hold the image. Turn on load shedding so the pods you have keep serving.

**Fix for good.** Mirror the images you depend on into your own registry in the same region. Pre-pull or bake the image into the node image for critical services. Use a pull-through cache. Keep a minimum replica count high enough to survive a registry outage without scaling.

**Trade-offs.** Mirrors and baked images cost storage and a sync pipeline, and they can go stale. Higher minReplicas costs money all day. The cost is small compared with an outage that you cannot scale out of.

> **Say it in an interview.** Scale-out has hidden dependencies: the registry, the node pool, IP addresses and quota. I mirror critical images, pre-pull them, and keep enough baseline capacity that a registry outage does not stop us from surviving a peak.

<a id="pdb-blocks-drain"></a>
### A PodDisruptionBudget blocks a node drain

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A node upgrade or autoscaler scale-down that needs to evict pods. | The budget and the replica count were chosen separately, and the combination left no room to move. | A rule that blocks all change is not safety. It is a delayed incident. |

**In plain words.** A PodDisruptionBudget is a rule in Kubernetes that says how many copies of an app may be down at the same time. It protects users during maintenance. But if the rule says no copy may ever be down, then nothing can be moved. A node that needs to be emptied for an upgrade stays stuck. The safety rule has become a roadblock.

**Step by step.**

1. A team sets a budget so that all replicas must stay available.
2. Months later a node upgrade starts and the node is drained.
3. The drain tries to evict a pod from the app.
4. The budget allows zero disruptions, so the eviction is refused.
5. The drain retries again and again and prints that it would violate the budget.
6. The upgrade hangs for hours and the node stays cordoned.
7. An engineer scales the app up by one or edits the budget.
8. The pod moves, the drain finishes and the upgrade continues.

**Key terms.** PodDisruptionBudget: A Kubernetes rule limiting how many pods of an app can be down during voluntary disruptions. Drain: Safely evicting pods from a node before maintenance. Eviction: Asking Kubernetes to stop a pod so it can move elsewhere. Cordon: Marking a node so no new pods are placed on it.

**What you see.** A node upgrade hangs for hours. kubectl drain keeps saying it cannot evict a pod. Nothing is broken, nothing moves.

**Why it happens.** A PodDisruptionBudget says how many pods of a service may be down at once. If minAvailable equals the replica count, or only one replica exists, no eviction is ever allowed. The budget protects availability, and also freezes maintenance. Pods that are not ready count against the budget too.

**How to confirm it.** Drain output with Cannot evict pod as it would violate the pod's disruption budget. kubectl get pdb shows ALLOWED DISRUPTIONS 0. A deployment with one replica or a stuck unready pod.

**Going deeper (advanced).** Check kubectl get pdb for ALLOWED DISRUPTIONS and the app's ready replica count. The allowed number is computed from healthy pods, so an unready pod can reduce it to zero even when the budget looks fine. A budget with minAvailable equal to replicas, or one replica with minAvailable 1, can never allow a voluntary eviction. maxUnavailable is easier to reason about. Autoscaler scale-down and node rotation both respect the budget, so a stuck one can block cost savings too. Spread pods over zones so one node loss is safe. A partial fix is editing the budget during an upgrade. A full fix is a policy check and regular drain tests.

**Fix now.** Scale the deployment up by one so a pod can move. Fix the unready pod. As a last resort, edit the budget for the maintenance window and put it back.

**Fix for good.** Use maxUnavailable instead of an exact minAvailable. Run at least two or three replicas for anything with a budget. Add a check in CI that rejects budgets with zero allowed disruptions. Spread pods over zones.

**Trade-offs.** Looser budgets allow faster maintenance and slightly less headroom during it. Strict budgets feel safe but make upgrades a manual job, and manual jobs get skipped.

> **Say it in an interview.** A PDB is a contract between availability and operability. I size it so at least one disruption is always allowed, and I test node drains regularly so upgrades are boring.

<a id="hpa-flapping"></a>
### The autoscaler flaps up and down every few minutes

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A traffic level near a scaling threshold. | A noisy metric, a short or missing scale-down damping window, and slow pod startup. | Control loops need damping. Without it they oscillate. |

**In plain words.** An autoscaler adds or removes copies of an app depending on a measurement such as CPU use. If it reacts too fast, it can fight itself. More copies lower the CPU, so it removes some, then the CPU rises, so it adds some. It is like a heater that turns on and off every few seconds. The app keeps changing size and users feel the bumps.

**Step by step.**

1. Traffic sits close to the scaling threshold.
2. Average CPU goes above the target and the autoscaler adds pods.
3. The average falls below the target because the load is now shared.
4. After a short window the autoscaler removes pods.
5. The average rises again and the cycle repeats every few minutes.
6. Replica count swings between 4 and 12.
7. Each scale-down moves connections and each new pod needs warm-up, so latency spikes.
8. Costs and cold starts rise and nothing is stable.

**Key terms.** HPA: Horizontal Pod Autoscaler, which changes pod count from a metric. Stabilization window: A period over which the autoscaler looks back before it shrinks. Flapping: Rapid repeated switching between two states. Readiness gate: A check that keeps a pod out of traffic until it is ready.

**What you see.** Replica count swings between 4 and 12. Pods start and stop constantly. Latency spikes each time it scales down, and costs and cold starts go up.

**Why it happens.** The HPA reacts to a metric that changes because of its own actions. More pods lower the average CPU, which scales down, which raises the average CPU, which scales up. Short stabilization windows, a bursty metric and slow startup make it worse.

**How to confirm it.** A sawtooth in replica count and the metric that drives it. HPA events alternating between scale up and scale down. Latency spikes right after scale-down events.

**Going deeper (advanced).** This is a feedback loop with delay and without enough damping. The default scale-down stabilization is several minutes, but a custom short window removes it, and a bursty metric still causes swings. Look at the replica count graph next to the metric and the HPA events. Use behavior policies to limit how many pods are removed per period. Pick a smoother or leading metric, such as requests per second per pod, instead of instantaneous CPU. Fast startup and readiness gates stop cold pods from hurting latency. A partial fix is a higher minimum. A full fix makes the loop grow fast, shrink slowly and respond to a stable signal.

**Fix now.** Raise minReplicas to the stable level. Set a longer scale-down stabilization window.

**Fix for good.** Use a scale-down stabilization window of several minutes and a policy that removes few pods at a time. Scale on a smoother or leading metric like requests per second. Make startup fast. Add readiness gates so cold pods do not take traffic early.

**Trade-offs.** Slower scale-down costs a bit more for a while. Faster scale-up with slow scale-down is almost always the right asymmetry.

> **Say it in an interview.** Autoscalers are feedback loops. I make them quick to grow and slow to shrink, smooth the input signal, and watch for oscillation as a sign of a badly tuned loop.

<a id="node-scaleup-lag"></a>
### Pods are Pending because new nodes take minutes to arrive

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A burst that needs more nodes than are available. | Capacity planning assumed scale-out was instant, and no headroom was reserved. | The slowest layer sets your real reaction time. |

**In plain words.** In a cluster, apps run in pods and pods run on nodes, which are machines. Adding a pod is quick, but adding a machine is slow. It must be requested from the cloud, started, joined to the cluster and prepared. It is like adding a table to a restaurant that has no more room, so you must build a new room first. During a burst, pods wait while the burst passes.

**Step by step.**

1. A traffic burst arrives and the autoscaler asks for more pods.
2. The existing nodes have no room, so new pods stay Pending.
3. The node autoscaler asks the cloud for new machines.
4. The machines boot, join the cluster and pull images, which takes several minutes.
5. Meanwhile the existing pods are overloaded and latency rises.
6. Four to seven minutes later the new nodes become ready and the pods start.
7. By then the burst is often already over.
8. The cost was paid in customer errors.

**Key terms.** Pending: A pod state meaning it is waiting for a node. Node autoscaler: A tool that adds or removes machines for the cluster. Placeholder pod: A low priority pod that holds space and yields it to real pods. Resource request: The amount of CPU and memory a pod asks the scheduler to reserve.

**What you see.** The HPA scales pods fast, but they sit Pending for four to seven minutes. The burst is over before the capacity shows up.

**Why it happens.** Pods need a node. Adding a node means asking the cloud for an instance, booting an OS, joining the cluster, pulling images and passing checks. That chain takes minutes. The pod autoscaler looks fast and the node layer is the slow part.

**How to confirm it.** Pods in Pending with a FailedScheduling event, then a node appearing minutes later. Cluster autoscaler or Karpenter logs showing provisioning time. Instance capacity errors for the chosen instance type.

**Going deeper (advanced).** Pod scaling takes seconds, node scaling takes minutes, and the slowest layer defines your reaction time. Look for FailedScheduling events, the time from Pending to Running, and provisioning logs of the node autoscaler. Capacity errors for one instance type can stall you completely, so allow several types and zones. Low priority placeholder pods keep warm headroom that real pods preempt instantly. Pre-baked node images and image pre-pull cut node start time. Inflated resource requests waste space, so right-size them. A partial fix raises the node minimum. A full fix measures Pending to Ready as an SLI and reserves headroom on purpose.

**Fix now.** Manually add nodes or temporarily raise the node group minimum. Reduce what each pod requests if requests are inflated.

**Fix for good.** Keep warm headroom with low priority placeholder pods that real pods preempt. Allow several instance types so one capacity shortage does not block you. Use pre-baked node images and image pre-pull. Right-size requests so bin packing works.

**Trade-offs.** Headroom costs money all the time. Placeholder pods make it explicit and tunable. The alternative is paying with customer errors during the burst.

> **Say it in an interview.** Pod scale is quick and node scale is slow. I keep placeholder headroom, diversify instance types and measure the time from Pending to Ready as an SLI of the platform.

<a id="monitoring-agent-overhead"></a>
### The monitoring agent uses fifteen percent of every host

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The accumulation of agents and checks over several years. | Every team added instrumentation and nobody owned the total cost. | Anything with no owner and no budget grows until it hurts. |

**In plain words.** Monitoring tools often install a small program, called an agent, on every server. One agent collects logs, another collects metrics, another does security and another does tracing. Each one uses some CPU and memory. Added together, they can use a big slice of each server. It is like adding passengers to a car until there is no room for the cargo.

**Step by step.**

1. The team installs a log agent, a metrics agent, a security agent and a tracing agent over several years.
2. Each new integration adds more checks and more data.
3. CPU on each node never drops below a high baseline.
4. Capacity planning sees the high usage and recommends adding more nodes.
5. Costs grow because of the extra nodes and the extra data sent to vendors.
6. A profile of one node shows the agents among the top users of CPU and memory.
7. The team removes unused integrations, samples traces and drops low value logs, and the baseline falls.

**Key terms.** Agent: A small program on a host that collects and sends data. Overhead: Extra resources used by a tool, not by your own application. Sampling: Keeping only some of the data to save cost. Daemonset: A Kubernetes setup that runs one copy of a program on each node.

**What you see.** Hosts are busy and CPU never goes below a baseline. Capacity planning says add more nodes. A profile shows the agents for logs, metrics, security and tracing are among the top consumers.

**Why it happens.** Each tool installs its own agent. They scrape, parse, compress and ship. At high volume and with many custom checks, the total overhead is large. It grows with every new integration and nobody owns the sum.

**How to confirm it.** Per-process CPU and memory on a node, with agents ranked. Time series of agent resource use versus data volume. Hosts with the heaviest custom checks.

**Going deeper (advanced).** Rank processes by CPU and memory on a representative node and measure agent usage against data volume and number of custom checks. Set one overhead budget for all agents together and include it when you size nodes. Reduce scrape frequency, drop low value logs and metrics at the source, sample traces, and consider one shared collector for several signals. In containers, set resource requests and limits for agents, and remember that daemonset agents consume capacity on every node. Disabling a feature without telling the teams who rely on it is a partial fix because the data will return when they re-enable it.

**Fix now.** Disable unused integrations and heavy checks. Reduce scrape frequency and log volume on noisy services.

**Fix for good.** Set an overhead budget for all agents together. Use a single collector for several signals. Sample traces and drop low value logs at the source. Review integrations regularly. Include agent overhead when sizing nodes.

**Trade-offs.** Less data means less visibility. Decide which signals are worth their cost and be honest about what you give up.

> **Say it in an interview.** Observability has a cost on the hosts and on the bill. I budget agent overhead, consolidate collectors and drop low value data at the source.

<a id="node-notready-slow-eviction"></a>
### A node dies and its pods take minutes to move

*Runnable.* Failure: A node goes NotReady and the pods on it keep receiving traffic. Fix: Shorter toleration, good probes, spread across nodes and enough spare capacity.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A node hardware, kernel or network failure. | Defaults favoured safety over speed and replicas were not spread or backed by capacity. | Failure detection takes time. Design for the gap between the failure and the recovery. |

**In plain words.** Kubernetes runs your pods on machines called nodes. When a node stops responding, Kubernetes does not move the pods right away. It waits a few minutes first, in case the node comes back. During that wait, some users may still be sent to pods that cannot answer. It is like a manager who waits five minutes before assuming a late employee is not coming.

**Step by step.**

1. A node loses power or network and stops sending heartbeats.
2. After a short time the node is marked NotReady.
3. The pods on it get a default wait of about five minutes before eviction.
4. During the wait, some traffic still reaches pods that cannot respond.
5. Users see errors for a share of requests.
6. The wait ends and the pods are evicted and scheduled elsewhere.
7. New pods start, pass readiness checks and take traffic.
8. The error rate drops back to normal.

**Key terms.** Node: A machine that runs pods. NotReady: A node status meaning the control plane has lost contact with it. Taint and toleration: A mark on a node and a pod rule about how long to stay on a marked node. Eviction: Removing a pod from a node so it can run elsewhere.

**What you see.** A node crashes or loses network. For several minutes a share of requests fail. The pods on that node still show as Running in some views. Eventually new pods start elsewhere and things recover by themselves.

**Why it happens.** When a node stops reporting, Kubernetes waits before it acts. The node is first marked NotReady, then pods get a default toleration of about 300 seconds before they are evicted and rescheduled. During that time traffic can still be sent to pods that cannot answer. Stateful pods may wait even longer so the cluster does not run two copies. Spare capacity is also needed for the pods to land somewhere.

**How to confirm it.** Node status NotReady and the time pods stay on it. Endpoint lists that still include pods from the dead node. Request errors that match the node failure and end after about five minutes. Pods Pending after eviction because there is no room.

**Going deeper (advanced).** The node lifecycle controller adds not-ready and unreachable taints. Pods tolerate them for tolerationSeconds, which defaults to 300 when the DefaultTolerationSeconds admission plugin adds it. Endpoint removal depends on the pod Ready condition, which can lag behind the real failure. Stateful workloads rely on the delay so that two copies never write to the same data. Shorten tolerations for stateless pods only. Spread replicas with topology spread constraints and keep enough free capacity for the pods to land. Client-side retries to a different endpoint hide most of the gap. Node auto-repair tools can replace the machine faster than the default timers.

**Fix now.** Cordon and drain or delete the dead node object so pods reschedule now. Remove the dead pods from the Service endpoints. Add capacity if the pods are Pending.

**Fix for good.** Spread replicas across nodes and zones with topology spread constraints. Set shorter tolerationSeconds for not-ready and unreachable on stateless workloads. Use readiness probes and fast client retries to avoid the dead pod. Keep headroom so evicted pods can land. Use node auto-repair.

**Trade-offs.** Shorter tolerations recover faster but can cause needless pod churn during a brief network blip. Stateful workloads need the delay so two pods never write at once.

> **Say it in an interview.** Kubernetes waits before it evicts. I spread replicas, shorten tolerations for stateless pods, keep headroom and use clients that retry to a different pod.

<a id="no-requests-limits-overcommit"></a>
### No resource requests: the node is overcommitted and pods get evicted

*Runnable.* Failure: Pods run without requests or limits and fight for the same node. Fix: Set requests and limits from real usage and use quotas and defaults.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A traffic increase on a node that had been packed without requests. | The platform allowed workloads with no resource declarations. | The scheduler can only plan with the numbers you give it. |

**In plain words.** A request tells Kubernetes how much CPU and memory a pod needs, so it can choose a node with room. A limit caps how much the pod may use. If you set neither, Kubernetes thinks the pod needs nothing and packs far too many pods onto one machine. When they all get busy, the machine runs out and the pods without requests are the first to be thrown out.

**Step by step.**

1. Teams deploy workloads without CPU or memory requests.
2. The scheduler sees almost no requested resources and packs many pods on each node.
3. Traffic grows and the pods use more CPU and memory than the node has.
4. The node comes under pressure.
5. Pods with no requests are in the BestEffort class and are evicted first.
6. Neighbouring apps slow down because nothing limits the busy pod.
7. Autoscaling shows odd numbers because it has no request to compare against.
8. Teams add requests from real usage and the cluster becomes predictable.

**Key terms.** Request: The amount of CPU or memory the scheduler reserves for a pod. Limit: The most a pod is allowed to use. QoS class: A rank from requests and limits that decides who is evicted first. Overcommit: Promising more resources than a machine really has.

**What you see.** Under load some pods are slow, then evicted with messages about node pressure. Neighbouring apps suffer when one app gets busy. Autoscaling behaves oddly because utilisation numbers make no sense.

**Why it happens.** Without requests the scheduler thinks a pod needs nothing, so it packs far too many pods on a node. Pods with no requests and no limits are in the BestEffort class and are the first to be evicted when memory is short. The HPA also cannot compute CPU utilisation without a request. One busy pod can starve its neighbours because nothing limits it.

**How to confirm it.** Pods in BestEffort QoS. Node memory or CPU pressure and eviction events. Total requests far below real usage. HPA showing unknown for CPU. Pods from different teams slowing down together on the same node.

**Going deeper (advanced).** Quality of service classes come from requests and limits. Guaranteed means requests equal limits for every container, Burstable means some are set, BestEffort means none. Under memory pressure the kubelet evicts BestEffort first, then Burstable pods using more than their request. CPU requests set the share under contention, and CPU limits can throttle a pod even when the node has spare CPU, so many teams set memory limits and CPU requests but skip CPU limits. HPA percentages use the request as the base. Enforce sanity with LimitRange defaults, ResourceQuota per namespace and admission policy. Use VPA recommendations or real percentile usage to size.

**Fix now.** Set sensible requests and limits on the busiest workloads from observed usage. Move noisy pods off the shared nodes. Cordon the overloaded nodes while you fix it.

**Fix for good.** Require requests with a LimitRange default and a ResourceQuota per namespace. Right-size from real metrics with a tool such as VPA in recommendation mode. Use admission policy to reject pods with no requests. Review QoS classes for critical workloads.

**Trade-offs.** High requests waste money by reserving unused capacity. Low requests save money but risk eviction. Requests equal to limits give the most predictable behaviour at the cost of density.

> **Say it in an interview.** Requests drive scheduling, limits drive throttling and kills, and the two together set the QoS class. I enforce them with defaults and quotas and size them from real usage.

<a id="statefulset-volume-zone-stuck"></a>
### A StatefulSet pod is stuck because its disk lives in another zone

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A node failure or zone capacity shortage that forces a restart in the wrong place. | Pods with zonal storage were not backed by capacity in that zone. | State has gravity. Plan capacity where the data lives. |

**In plain words.** Some apps, like databases, need their own disk that keeps data when the pod restarts. A StatefulSet gives each pod its own disk and a stable name. On most clouds a disk lives in one data centre zone. If the pod must restart in a different zone, it cannot reach its disk and stays stuck. It is like a worker whose tools are locked in a building across town.

**Step by step.**

1. A StatefulSet runs three pods, each with its own disk in a certain zone.
2. A node or zone has a problem and one pod stops.
3. The pod must restart on a node in the same zone as its disk.
4. That zone has no free capacity, or the old node still holds the disk.
5. The pod stays Pending or ContainerCreating with a volume error.
6. The app runs with fewer copies and has less redundancy.
7. An engineer adds capacity in that zone or frees the old attachment.
8. The pod starts, reattaches its disk and rejoins the group.

**Key terms.** StatefulSet: A workload type where each pod has a stable name and its own storage. PersistentVolume: A piece of storage that outlives a pod. Node affinity: A rule that ties something to certain nodes or zones. WaitForFirstConsumer: A storage mode that creates the disk after the pod is placed.

**What you see.** After a node or zone problem, one pod of a StatefulSet stays Pending or ContainerCreating. Events say volume node affinity conflict, or that the volume cannot attach. The other replicas are fine and the app runs with fewer copies.

**Why it happens.** Each StatefulSet pod owns a PersistentVolumeClaim. On most clouds a block disk lives in one zone and can attach to only one node at a time. If the pod must restart in a zone that has no capacity, or the old node still holds the attachment, the pod cannot start. The disk follows the pod's identity, so the scheduler cannot simply place it anywhere.

**How to confirm it.** Events with volume node affinity conflict, FailedAttachVolume or Multi-Attach error. kubectl describe pod and kubectl get pv show the zone of the volume. Capacity per zone and any node taints in that zone.

**Going deeper (advanced).** A PersistentVolume carries node affinity for the zone it was created in, and the scheduler must respect it. volumeBindingMode WaitForFirstConsumer delays disk creation until a pod is scheduled, so the disk lands where compute exists. Multi-Attach errors come from a block volume still attached to a node that died, and the cloud may need a force detach after a timeout. Use a PodDisruptionBudget and topology spread to avoid losing two replicas together. For databases, application-level replication across zones is better than depending on one disk. Back up volumes with snapshots and test the restore path.

**Fix now.** Add capacity or uncordon a node in the zone that holds the disk. If the old node is gone, force detach the volume through the cloud provider and let the pod start. Do not delete the PVC unless you have a restore plan.

**Fix for good.** Use volumeBindingMode WaitForFirstConsumer so disks are created where pods can run. Keep node capacity in every zone the volumes live in. Use a PodDisruptionBudget and topology spread. Back up the volumes and test restores. For data stores, rely on application-level replication rather than a single disk.

**Trade-offs.** Zonal disks are fast and cheap but tie a pod to a zone. Replicated storage across zones is more flexible but slower and costs more.

> **Say it in an interview.** A StatefulSet pod is tied to its disk and a disk is tied to a zone. I keep capacity in every zone, bind volumes late and rely on replication, not on one disk.

<a id="priority-class-eviction"></a>
### Under pressure the important pods are evicted along with the batch jobs

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A resource shortage, such as a node loss or a traffic surge. | Every workload had the same default priority, so no one decided who loses. | Decide in advance what gets sacrificed first. Otherwise the cluster decides for you. |

**In plain words.** When a cluster runs short of room, something has to give. If every pod has the same importance, Kubernetes has no way to know that the payment service matters more than a nightly report. A PriorityClass is a label that says how important a pod is. With priorities, the cluster removes the least important work first and protects the most important.

**Step by step.**

1. A cluster runs a mix of critical services and batch jobs, all with the default priority.
2. A node fails or traffic grows and resources run short.
3. New critical pods cannot be placed because the room is taken.
4. Nothing allows them to push out the low-value jobs.
5. Some critical pods are evicted under node pressure along with batch pods.
6. Customers feel the effect while low-value work keeps running.
7. The team defines priority classes and assigns them.
8. In the next shortage the batch jobs give way first.

**Key terms.** PriorityClass: An object that gives pods a rank of importance. Preemption: Removing a lower-priority pod to make room for a higher-priority one. Node pressure eviction: The kubelet removing pods when the node is short of a resource. Headroom: Spare capacity kept free for surges and failures.

**What you see.** A cluster runs short of memory or room. The payment service and a batch report job both lose pods, or the critical pods sit Pending while low-value jobs keep running. Nobody chose who should lose out.

**Why it happens.** Without priorities the scheduler and the kubelet have no idea what matters most. When resources run short, eviction order follows resource use and quality of service, not business value. New critical pods may wait behind existing low-value pods because nothing allows them to take space. A PriorityClass gives each pod a rank, so important pods can preempt less important ones.

**How to confirm it.** Evicted or Pending critical pods while batch workloads keep running. Pod priority shown as zero for everything. Scheduler events mentioning insufficient resources. A post-incident review that cannot say why one workload lost.

**Going deeper (advanced).** Pod priority is an integer from a PriorityClass. The scheduler preempts lower-priority pods to place a higher-priority pending pod. The kubelet's node pressure eviction uses quality of service and usage relative to requests, not priority alone, so set requests properly as well. Built-in classes system-cluster-critical and system-node-critical are for platform components. Keep the number of classes small and do not give most workloads a high value, because that makes the ranking meaningless. Make preempted work safe to restart, and keep a little headroom so preemption is the exception.

**Fix now.** Scale down or pause the low-value workloads to free room. Add capacity. Give the critical pods a higher priority and let preemption work.

**Fix for good.** Define a few PriorityClasses such as critical, default and batch. Use system-cluster-critical only for platform components. Set requests so pods have a proper quality of service. Keep headroom. Avoid giving everything a high priority, since that cancels the effect.

**Trade-offs.** Preemption protects important work and can kill lower-priority jobs mid-run. Make batch work restartable.

> **Say it in an interview.** Under pressure Kubernetes needs a ranking. I define a small set of priority classes, protect critical services with them and make batch work easy to restart.

<a id="spot-interruption-wave"></a>
### Spot capacity is reclaimed in a wave and nothing can replace it

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The provider reclaims spot capacity in one pool. | The fleet depended on one cheap capacity pool with no fallback. | Cheap capacity is conditional capacity. Design for it to disappear. |

**In plain words.** Cloud providers sell spare machines cheaply as spot or preemptible instances. The catch is that they can take them back with very little warning. If your whole cluster runs on spot machines of one type, a single reclaim event can remove most of it at once, and the replacements may not be available. The cheap price becomes an outage.

**Step by step.**

1. A cluster runs most of its nodes on spot machines of one instance type.
2. The provider needs capacity back and sends interruption notices.
3. A large share of nodes terminate within a few minutes.
4. Pods on those nodes are evicted and need new homes.
5. The autoscaler asks for new machines of the same type.
6. The provider has no spare capacity of that type, so launches fail.
7. Pods stay Pending and the service runs on a fraction of its capacity.
8. The team adds on-demand nodes, more instance types and more zones.

**Key terms.** Spot instance: A discounted machine the provider can reclaim at short notice. Interruption notice: A warning that a machine is about to be taken back. Instance type: A specific machine size and family. On-demand: A machine that you keep until you release it, at the regular price.

**What you see.** A large share of nodes disappear within minutes. Pods go Pending because the autoscaler cannot find replacement machines of the same type. The service runs on a fraction of its capacity until capacity returns.

**Why it happens.** Spot or preemptible machines are cheap because the provider can take them back, usually with only a couple of minutes of warning. If the whole fleet is spot, and uses one instance type in one zone, a reclaim event can remove most of it at once. Everyone else is bidding for the same replacement capacity, so the autoscaler may fail to launch new nodes. The savings turn into an outage.

**How to confirm it.** A burst of node terminations with the spot interruption reason. Autoscaler logs showing insufficient capacity for the requested instance type. A sudden drop in ready nodes and a growing list of Pending pods. Capacity and price warnings from the provider.

**Going deeper (advanced).** Most providers give a short warning, for example two minutes on AWS, which is enough for a drain but not for slow shutdowns. Capacity pools are per instance type and zone, so diversity across many types and zones reduces the chance of losing everything together. Allocation strategies that favour capacity over lowest price lower interruption risk. Keep a baseline of on-demand nodes for critical and stateful pods, set PodDisruptionBudgets, and handle the termination notice with a drain. Use node taints so only tolerant workloads land on spot.

**Fix now.** Add on-demand capacity so critical pods can land. Allow more instance types and zones in the node group. Scale down non-critical work.

**Fix for good.** Keep a baseline of on-demand nodes for critical services and use spot for the flexible rest. Use many instance types and zones. Handle the termination notice with a drain. Use PodDisruptionBudgets and topology spread. Keep stateful and singleton pods off spot nodes.

**Trade-offs.** Spot can cut compute cost a lot. Each guard against reclaim, such as on-demand baseline and diversity, reduces the saving. Choose the mix with the business.

> **Say it in an interview.** Spot is a discount with a termination clause. I keep a baseline on on-demand, spread across many instance types and zones, and drain on the notice.

---

## Networking

<a id="dns-amplification"></a>
### DNS amplification overloads CoreDNS

*Runnable.* Failure: Each request now causes about 6 DNS lookups. Fix: NodeLocal DNSCache and fewer lookups.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Higher traffic or a release that stops caching DNS. | Default resolver settings multiply lookups and the cluster DNS is treated as plumbing, with no capacity plan or SLO. | DNS is a tier-0 dependency. Cache locally, reduce lookups and monitor it. |

**In plain words.** DNS is the phone book that turns a name like a website address into a number the computer can call. In Kubernetes every pod asks a small DNS service for this. By default a pod tries several wrong versions of a name before the right one, so each lookup becomes five or six. When many pods do this at once, the DNS service gets overloaded and everything that needs a name starts to pause or fail.

**Step by step.**

1. Traffic rises or a release stops reusing connections, so apps look up names far more often.
2. Each lookup of an external name is tried with several internal suffixes first because of the ndots setting.
3. Each attempt is also done twice, for IPv4 and for IPv6, so one lookup becomes 10 or more queries.
4. The DNS pods get busy and begin to drop or delay answers.
5. A dropped UDP packet is retried after 5 seconds, so users see delays of exactly 5 seconds.
6. Some queries fail completely with could not resolve host.
7. Many unrelated services show errors at the same moment, while their CPU looks fine.
8. Scaling DNS up or adding a local cache brings the lookups back under control.

**Key terms.** CoreDNS: The DNS server that runs inside a Kubernetes cluster and answers name lookups for pods. ndots: A resolver setting that decides how many dots a name needs before it is tried as is, not with search suffixes. NXDOMAIN: A DNS answer meaning the name does not exist. conntrack: A Linux table that tracks network connections and can drop packets when it is full or racing.

**What you see.** Random 5 second delays and 'could not resolve host' errors from many services at once. Pod CPU is fine. CoreDNS pods are busy or restarting.

**Why it happens.** Kubernetes sets ndots:5 by default. A name like api.carrier.com has fewer than 5 dots, so the resolver first tries every search domain (api.carrier.com.svc.cluster.local, .cluster.local, and so on) before the real name. One lookup becomes five or six, and each is also done for IPv4 and IPv6. Add apps that do not cache DNS or reuse connections and CoreDNS gets flooded. UDP packet drops in conntrack cause a 5 second timeout and retry, which is the classic 5 second delay.

**How to confirm it.** CoreDNS metrics: request rate, latency, SERVFAIL and timeout counts, cache hit ratio. Packet capture shows many NXDOMAIN for search-domain names. conntrack insert_failed and drop counters on nodes. Delays of exactly 5 seconds.

**Going deeper (advanced).** With ndots:5 any name with fewer than five dots walks the search list first, so each external lookup produces several NXDOMAIN answers and the CoreDNS request rate multiplies. The classic 5 second stall comes from a conntrack race that drops one of the parallel A and AAAA queries, so look at node conntrack insert_failed and drop counters. In CoreDNS watch coredns_dns_requests_total, response codes, request duration, cache hits and forward latency. NodeLocal DNSCache cuts load and avoids conntrack for DNS, and fully qualified names or a lower ndots reduce the multiplication at the source. Scaling CoreDNS alone is only a partial fix, because the multiplier and the missing client cache remain.

**Fix now.** Scale CoreDNS up. Use fully qualified names with a trailing dot for hot external hosts.

**Fix for good.** Run NodeLocal DNSCache so each node answers from cache over TCP to upstream. Set dnsConfig ndots to 2 for pods that mostly call external hosts. Make clients cache DNS and reuse connections (HTTP keep-alive, connection pools). Scale CoreDNS with cluster-proportional-autoscaler. Monitor CoreDNS as a tier-0 service.

**Trade-offs.** NodeLocal DNSCache is one more daemonset to run. Lower ndots can break short service names, so test cross-namespace lookups.

> **Say it in an interview.** When many things time out in a strange way, check DNS first. ndots:5 multiplies lookups. I fix it with NodeLocal cache, lower ndots, connection reuse and by treating CoreDNS as a critical service with its own SLO.

<a id="nat-exhaustion"></a>
### NAT and ephemeral port exhaustion on outbound calls

*Runnable.* Failure: Every call opens a new outbound connection through a small NAT. Fix: Reuse connections (keep-alive and pooling).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Traffic growth to a single destination. | Every request opens a new connection and the egress path has a fixed port budget nobody measured. | Reuse connections. Count your ports and alert before they run out. |

**In plain words.** When a server calls an outside service, each call uses a numbered slot called a port, and there are only about 55,000 of them per destination. A closed call keeps its slot for about a minute before it can be reused. If the app opens a new connection for every request, it runs out of slots quickly. New calls then fail, even though the outside service is perfectly healthy.

**Step by step.**

1. Traffic to one external API rises and the app opens a new connection for every request.
2. Each connection takes one source port on the shared outbound address.
3. Closed connections stay in TIME_WAIT for about 60 seconds, so ports are not freed quickly.
4. At a few hundred to a thousand new connections per second to the same destination, all ports are in use.
5. The NAT gateway starts dropping new connections and counts allocation errors.
6. Calls to that one destination fail with connect timeouts while other destinations still work.
7. The outside provider sees nothing wrong, because the packets never reached them.
8. Adding addresses or reusing connections frees ports and the errors stop.

**Key terms.** Ephemeral port: A short-lived port number the system picks for the client side of an outgoing connection. NAT gateway: A device that lets private machines reach the internet through shared public addresses. TIME_WAIT: A state where a closed connection is held for a while so late packets do not mix with new ones. Connection pool: A set of open connections that are reused instead of opening a new one each time.

**What you see.** Calls to a third-party API fail with connect timeouts or 'cannot assign requested address' only at higher traffic. The carrier says they see nothing wrong.

**Why it happens.** Each outbound TCP connection needs a unique source IP and port tuple to a destination. A NAT gateway or node has roughly 55,000 ephemeral ports per destination IP and port. Closed connections linger in TIME_WAIT for about 60 seconds. If every request opens a new connection to the same carrier IP, roughly 900 new connections per second use up all ports. The NAT gateway starts dropping or resetting new connections (ErrorPortAllocation).

**How to confirm it.** NAT gateway metrics ErrorPortAllocation and PacketsDropCount. ss -s showing a huge TIME_WAIT count. Errors only to one destination. Connect latency spikes while established connections work.

**Going deeper (advanced).** A connection is identified by source IP, source port, destination IP and destination port, so the port budget applies per destination tuple. A NAT gateway has a fixed number of simultaneous connections per unique destination for each public address, and failures show as ErrorPortAllocation along with dropped packets in its metrics. On the host side, check ss -s for TIME_WAIT counts and the ephemeral port range. The best fix is fewer new connections through keep-alive and pooling, and HTTP/2 multiplexing where it is supported. More egress addresses raise the budget but do not remove the cause. Remember pool limits per destination, so one client cannot starve others, and bypass NAT for cloud services through private endpoints.

**Fix now.** Add more NAT gateways or public IPs, spread across AZs. Reduce request rate to that destination.

**Fix for good.** Reuse connections with keep-alive and HTTP connection pools (one of the biggest wins). Use HTTP/2 multiplexing where the carrier supports it. Add several egress IPs. Use VPC endpoints or PrivateLink for AWS services to skip NAT. Keep per-destination pool limits so one client cannot take all ports.

**Trade-offs.** Long-lived connections need health checks and recycling (DNS changes, load balancer idle timeouts). Pools must be sized, otherwise they become the bottleneck themselves.

> **Say it in an interview.** Short-lived outbound connections burn ports. I fix with connection pools and keep-alive first, then add egress IPs and endpoints. I alert on ErrorPortAllocation before customers see it.

<a id="az-loss"></a>
### An availability zone goes away

*Runnable.* Failure: Lose half of the capacity (one of two zones). Fix: Spread over 3 zones with N+1 headroom.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A zone-level power, network or provider event. | Capacity was sized for normal load in all zones, not for losing one. Spread and headroom were never tested. | Design for N+1 zones, run with the headroom that implies, and rehearse an evacuation. |

**In plain words.** A cloud region is split into several availability zones, which are separate buildings with their own power and network. Spreading a service across them means one building failing should not stop it. But if the remaining zones are already nearly full, they cannot take over the lost zone's work. It is like three bridges sharing traffic. If one closes and the other two were already packed, everyone is stuck.

**Step by step.**

1. One zone loses power or network, so its machines and pods disappear at once.
2. Load balancers mark the targets in that zone as unhealthy and send everything to the others.
3. The surviving pods now carry 100 percent of the load with only 2/3 of the capacity, if there were three zones.
4. Utilisation goes past 100 percent and latency and errors rise.
5. If the database primary or a NAT gateway was in the lost zone, those paths fail too.
6. Autoscaling tries to add pods but may be limited by quotas, and cross-zone traffic spikes.
7. Operators move traffic away from the bad zone, scale up and fail the database over.
8. When the zone returns, capacity is rebalanced and costs from the extra traffic show up later.

**Key terms.** Availability zone: An isolated data centre group inside a region with separate power and networking. N+1: Having one extra unit of capacity beyond what normal load needs. topologySpreadConstraints: A Kubernetes setting that spreads pods evenly across zones or nodes. Zonal shift: Moving traffic away from one zone.

**What you see.** One AZ has a power or network event. A share of the pods and nodes vanish at once, about a third if you use three zones. The remaining pods are overloaded, and cross-zone traffic spikes.

**Why it happens.** If pods are packed in one or two zones, a zone loss removes 50 percent or more of the capacity at once. The survivors run above 100 percent. Even with pods spread out, if you run at 70 percent utilisation in three zones, losing one zone leaves 2/3 of capacity for 100 percent of the load, which is more than 100 percent. A zone event also takes out the load balancer targets, the database primary or replicas that were there, and sometimes the NAT gateway for that zone.

**How to confirm it.** Target health per zone at the load balancer. Node count per zone. Zone-level latency and errors. Database role change events. Sudden rise in cross-zone data transfer.

**Going deeper (advanced).** The rule is utilisation at most (N-1)/N when you must survive the loss of one of N zones, so about 66 percent for three zones, and lower is safer for burst room. Spread pods with topologySpreadConstraints and zone-aware autoscaling, and keep one NAT gateway per zone so egress does not depend on a single zone. Watch healthy host count per zone, per-zone latency and errors, and database role changes. Managed zonal shift or removing a zone's targets is the fast mitigation, but it only works if the other zones have the room. Rehearse the evacuation, because untested failover paths often hide a hardcoded zone, a pinned volume or a single-zone dependency.

**Fix now.** Shift traffic away from the bad zone (zonal shift or remove its targets). Scale up in healthy zones. Fail over the database if the primary was there.

**Fix for good.** Use topologySpreadConstraints across zones. Size for N+1 zones: with 3 zones run at no more than about 60 percent so two zones can carry everything. One NAT gateway per zone. Multi-AZ database with automatic failover. Practise zone evacuation as a game day. Make the autoscaler zone-aware.

**Trade-offs.** N+1 means paying for about 50 percent more capacity. Cross-zone traffic costs money and adds latency. Multi-region is a bigger step again and needs data replication decisions.

> **Say it in an interview.** I design for zone loss. Spread pods, run with headroom so two zones can carry the load, one NAT per zone, a multi-AZ database and a rehearsed evacuation. The capacity maths is: tolerate one of three zones means at most about 66 percent utilisation (so plan for roughly 60 percent in practice).

<a id="lb-draining"></a>
### 502s during every deploy: bad health checks and no connection draining

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Every rollout or scale-down. | Pod shutdown and load balancer deregistration are not coordinated, and idle timeouts differ between layers. | Zero-downtime deploys are a design with preStop, draining, honest readiness and aligned timeouts. Test it with traffic in CI. |

**In plain words.** When a new version is rolled out, old pods are shut down and replaced. The load balancer is the traffic cop that sends users to pods, and it learns about a shutdown a few seconds late. If the pod exits at once, the cop keeps sending users to a pod that is gone, and they see errors. Graceful draining means the pod keeps working a little while after it is told to stop.

**Step by step.**

1. A rollout starts and Kubernetes picks an old pod to stop.
2. It removes the pod from the endpoints list and sends SIGTERM at about the same time.
3. The app exits immediately on SIGTERM and drops its open connections.
4. The load balancer and proxies still route new requests to that pod for a few more seconds.
5. Those requests fail with 502 or 503 and users see errors.
6. In the other direction, a new pod may get traffic before it is truly ready, because its readiness check only tests the port.
7. Idle timeout mismatches add random connection resets on reused connections.
8. The rollout reports success, but each deploy leaves a short burst of errors.

**Key terms.** SIGTERM: A signal asking a process to shut down cleanly. preStop hook: A command Kubernetes runs before it sends SIGTERM, often used to wait a few seconds. Connection draining: Letting existing requests finish before a server is removed. Idle timeout: How long a connection can sit unused before it is closed.

**What you see.** A short burst of 502 and 503 on each rollout. Users see errors for a few seconds even though the rollout 'succeeded'.

**Why it happens.** When a pod is terminated, Kubernetes removes it from endpoints and sends SIGTERM at about the same time. The load balancer, ingress and kube-proxy learn about the removal a few seconds later. If the app exits immediately, requests still being routed to it fail. The opposite problem is a pod that receives traffic before it is ready because the readiness probe checks only that the port is open, not that dependencies and caches are warm. Idle timeout mismatches (load balancer 60 seconds, app 5 seconds) cause random resets on reused connections.

**How to confirm it.** 502 spikes line up with rollout times. ELB target deregistration timing. App logs show connection resets. Compare idle timeouts: client, load balancer, app server.

**Going deeper (advanced).** Endpoint removal and SIGTERM are not ordered, and the data plane (load balancer targets, ingress, kube-proxy rules) converges after a delay. A preStop sleep gives the data plane time to stop sending traffic, then the app should keep serving, fail its readiness, finish in-flight requests and exit within terminationGracePeriodSeconds, which has to be longer than the longest request plus the preStop. Set the load balancer deregistration delay to match. Align idle timeouts so the upstream-facing side closes last, meaning the app timeout is longer than the load balancer timeout. The partial fix is a preStop sleep alone. A good fix adds honest readiness, a graceful shutdown handler and a rollout test that sends steady traffic and fails on any error.

**Fix now.** Add a preStop sleep of 5 to 15 seconds. Slow down the rollout (maxUnavailable 0, maxSurge 25 percent).

**Fix for good.** On SIGTERM keep serving, fail readiness, finish in-flight requests, then exit. Set terminationGracePeriodSeconds above the longest request. Use a readiness probe that tests real readiness. Set the app idle timeout above the load balancer idle timeout. Use target group deregistration delay. Add a rollout test that sends steady traffic during deploy and fails on any error.

**Trade-offs.** Longer graceful shutdown slows deploys. Readiness that checks dependencies can cause a whole fleet to go unready when a dependency blips, so check only what this pod needs to serve.

> **Say it in an interview.** Zero-downtime deploys need preStop, graceful drain, honest readiness and aligned idle timeouts. I prove it with traffic running during a deploy in CI.

<a id="tls-expiry"></a>
### A TLS certificate expires

*Runnable.* Failure: The certificate expires at midnight. Fix: Renew the certificate and reload it everywhere.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A certificate reaches its end date. | Renewal relied on a person or on automation that was never monitored, and there was no inventory. | Expiry is certain. Automate renewal, alert on days left and test reload. |

**In plain words.** A TLS certificate is a digital ID card that lets browsers and services trust a server, and it has an end date. When the date passes, clients refuse to connect and show certificate errors. It is like a passport that expires without anyone noticing. Nothing was deployed and nothing was broken the day before, but every client fails at the same moment.

**Step by step.**

1. A certificate reaches its end date at midnight UTC.
2. Clients that check the date start rejecting the connection.
3. Every client fails at once, with errors such as certificate has expired.
4. Dashboards show a sudden drop to near zero for that service, though servers are healthy.
5. On-call finds that no deploy happened and the cause is the certificate.
6. They issue a new certificate and install it.
7. Pods that cached the old one still serve it, so they need a restart or reload.
8. After that clients connect again and the team adds expiry alerts.

**Key terms.** TLS certificate: A signed file that proves a server's identity and enables encrypted connections. ACME: A protocol that lets software request and renew certificates automatically. mTLS: Mutual TLS, where both sides present a certificate. Intermediate CA: A certificate between the server certificate and the trusted root, which must also be valid.

**What you see.** At exactly midnight UTC, calls to one service start failing with certificate errors. It affects every client at once. Nothing was deployed.

**Why it happens.** Certificates have a fixed end date. Manual renewal depends on a person or a calendar reminder. Automated renewal can quietly break (a DNS challenge token expired, the ACME rate limit, a changed ingress, a secret not reloaded by the pod). Internal mTLS certificates, intermediate CAs and client certificates expire too and are easier to forget. A renewed certificate does not help if the process never reloads it.

**How to confirm it.** Probe the expiry date from outside and inside (blackbox exporter or a cert-expiry checker). Alert at 30, 14 and 7 days. cert-manager Certificate not Ready. Compare the certificate served by each replica.

**Going deeper (advanced).** Renewal automation can fail silently. A DNS challenge may not complete, an issuer rate limit may apply, an ingress change may break the HTTP challenge, or a renewed secret may never be reloaded by the process. Probe the certificate actually served by each endpoint, not only the one in the secret store, and alert on days to expiry at several steps such as 30, 14 and 7. Include internal mTLS certificates, intermediate CAs and client certificates in the inventory, since these are easy to forget. A partial fix is a longer calendar reminder. A good fix is automated issuance, monitored expiry, tested reload and a break-glass manual path.

**Fix now.** Issue and install a new certificate. Restart or reload pods that cache the old one. Check intermediates and the full chain.

**Fix for good.** Automate with cert-manager or the cloud provider. Alert on days to expiry for every certificate including internal CAs. Reload certificates without restart (watch the file). Short-lived certificates force the automation to be tested every day. Keep an inventory. Run a quarterly drill.

**Trade-offs.** Short lifetimes increase dependency on the issuer being up. Keep a manual break-glass path and monitor issuance.

> **Say it in an interview.** Expiry is a boring outage that happens to good teams. I inventory every certificate, automate renewal, alert on days left and test reload behaviour.

<a id="lb-imbalance"></a>
### Load is not balanced: one pod is on fire and the rest are idle

*Runnable.* Failure: Long-lived connections pin most traffic to a few pods. Fix: L7 balancing and a maximum connection age.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Long-lived connections concentrate on a few pods. | Connection-level balancing for protocols that multiplex many requests on one connection. | Averages hide imbalance. Balance per request and recycle connections. |

**In plain words.** A load balancer spreads incoming work across several copies of a service. Some balancers spread connections, not individual requests. If one client opens a single long-lived connection and sends everything over it, one copy gets all that work. It is like a supermarket where everyone queues at the same till while others sit empty. Here the average looked fine but some pods were overloaded.

**Step by step.**

1. Clients using gRPC or HTTP/2 open a few long-lived connections and send many requests over each.
2. A layer 4 balancer or kube-proxy picks a pod once per connection, not per request.
3. By chance a few pods get more connections or busier clients than the others.
4. Those pods reach 100 percent CPU and requests to them time out, while the average CPU is still about 40 percent.
5. The autoscaler adds pods, but existing connections stay where they are, so the new pods get almost no traffic.
6. Customers see random slow or failed requests that retries sometimes fix.
7. Restarting clients or hot pods, or lowering connection max age, spreads connections and relieves the hot pods.

**Key terms.** Layer 4 balancing: Spreading network connections without looking at the individual requests inside them. gRPC: A request protocol that sends many calls over one long-lived HTTP/2 connection. Connection max age: A limit on how long a connection lives before it is closed so a new one is made.

**What you see.** Average CPU is 40 percent, yet some pods are at 100 percent and time out. After a scale-out the new pods get almost no traffic.

**Why it happens.** Layer 4 load balancers and kube-proxy balance connections, not requests. gRPC and HTTP/2 keep one connection open and send everything over it, so a client sticks to a single pod. New pods get traffic only when new connections open. Uneven client counts and long-lived connections skew the load, and averages hide it.

**How to confirm it.** Per-pod request rate and CPU (look at the spread, not the average). Connection counts per pod. New pods stay idle after scale-out.

**Going deeper (advanced).** Connection-level balancing breaks down for multiplexed protocols, because one connection carries many requests. Look at per-pod request rate, CPU and connection counts and use the spread (max against median) rather than the average. Fix it with request-level balancing in a layer 7 proxy, a mesh sidecar or client-side balancing, ideally with a least-request or power-of-two-choices policy. Set a maximum connection age with a grace period so clients reconnect and see new pods. Headless services with client-side balancing need DNS refresh to notice new pods. A partial fix is adding more pods, which does not move existing connections.

**Fix now.** Restart clients or the hot pods to rebalance. Lower the connection max age.

**Fix for good.** Use request-level (layer 7) balancing: a service mesh, Envoy, or client-side balancing for gRPC. Set maxConnectionAge with a grace period so connections recycle. Use least-request balancing. Watch the per-pod spread as a metric.

**Trade-offs.** Layer 7 proxies add a hop and latency. Short connection ages add handshake cost.

> **Say it in an interview.** Averages lie about balance. gRPC pins to one pod, so I balance at layer 7, recycle connections, and watch the spread across pods.

<a id="ingress-504"></a>
### Random 504s from mismatched idle timeouts and body limits

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Idle connections and slow requests meet different timeouts. | Timeouts were set per component with no end-to-end table. | Write down every hop's timeout and move long work to async. |

**In plain words.** A request often passes through several steps, such as a CDN, a load balancer, an ingress and the app. Each step has its own timer for how long it waits. If these timers do not fit together, a request can be cut off in the middle. It is like a relay race where one runner hangs up the phone before the next one answers. Here a few requests failed at random, and slow reports failed every time.

**Step by step.**

1. Each layer is set up on its own, with its own idle timeout and body size limit.
2. The load balancer keeps idle connections open for 60 seconds, but the app closes idle connections after 5 seconds.
3. The load balancer sends a request on a connection the app just closed, and the request fails with a 502 or 504.
4. Only a small share of requests hit that timing, so failures look random even at low load.
5. Separately, a report that takes 90 seconds is cut off at exactly 60 seconds by a limit in one hop.
6. Large uploads over the body size limit are rejected at one hop with an error.
7. The team makes the app idle timeout longer than the balancer's and moves long jobs to async.

**Key terms.** Idle timeout: How long a connection can sit unused before it is closed. Keep-alive: Keeping a connection open so it can be reused for more requests. 504: The HTTP status code for a gateway that timed out waiting for another server. Idempotent: Safe to repeat because doing it twice has the same effect as once.

**What you see.** A small percentage of requests fail with 502 or 504, even at low load. Retrying works. Large uploads or slow reports fail every time.

**Why it happens.** Every hop in the path has an idle timeout and a request size limit: CDN, load balancer, ingress, service mesh, app server. If the load balancer keeps idle connections for 60 seconds but the app closes them after 5, the balancer sometimes sends a request on a connection that was just closed. A long report that takes 90 seconds hits a 60 second limit and is cut off.

**How to confirm it.** Compare timeouts at each layer. Look at the error source in access logs (which hop returned the 504). Failures with a fixed duration (exactly 60 seconds).

**Going deeper (advanced).** The classic race is a keep-alive mismatch. The upstream server must keep idle connections open longer than the proxy in front of it, otherwise the proxy can reuse a connection just as it closes. Idle timeouts should grow as you go away from the user, while request deadlines should shrink so inner hops give up before outer ones. Find which hop answered by reading access logs at each layer, and look for failures at an exact duration like 60 seconds. Check body size limits too, since the smallest limit wins. A partial fix raises one timeout and leaves the table undocumented.

**Fix now.** Make the app keep-alive timeout longer than the load balancer idle timeout. Raise any timeout that cuts off long requests.

**Fix for good.** A written timeout table per hop. Idle timeouts should grow as you move away from the user, so the app outlasts the load balancer. Request deadlines should shrink as you move away from the user, so inner hops give up before outer ones. Move long work to async jobs with polling or webhooks. Raise body size limits intentionally. Use retries only for idempotent requests.

**Trade-offs.** Long timeouts hold resources. Async APIs need clients that can poll.

> **Say it in an interview.** Random 504s are almost always a timeout mismatch. I write down every hop's timeout, make the app idle timeout longer than the balancer's, and move long work to async.

<a id="region-failover-dns"></a>
### Regional failover is slow because of DNS caching

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A region fails and the runbook says to switch DNS. | Failover depends on DNS caching behaviour and a human decision, and was never rehearsed with real traffic. | State RTO and RPO, use faster failover than DNS and rehearse evacuation. |

**In plain words.** Big services run in more than one region, which is a separate data center area. If one region fails, traffic must move to another. One common way is to change DNS, which is the system that turns names into addresses. But many computers remember old DNS answers for a while. It is like moving shop but people keep walking to the old address because their map is out of date.

**Step by step.**

1. A region fails, and the runbook says to switch DNS to the healthy region.
2. A person has to decide, and health checks need several failed checks before they agree the region is down.
3. The DNS record is updated, but resolvers and clients keep the old answer until the TTL ends.
4. Ten minutes later some clients still go to the dead region, and some resolvers hold the old answer for an hour.
5. Some apps and runtimes cache DNS answers indefinitely and ignore the low TTL.
6. The healthy region takes load slowly, and replication lag decides how much recent data it has.
7. The team shifts traffic with a faster tool such as a global load balancer and later rehearses the whole process.

**Key terms.** TTL: Time to live, how long a DNS answer may be cached. RTO: Recovery time objective, how long an outage you accept. RPO: Recovery point objective, how much data loss you accept. Active-passive: A setup where one region serves traffic and the other waits as a backup.

**What you see.** A region fails. The runbook says to switch DNS. Ten minutes later some clients still go to the dead region and some resolvers are stuck for an hour.

**Why it happens.** DNS answers are cached by resolvers and clients for the TTL, and some ignore low TTLs. Applications and JVMs may cache indefinitely. Health-checked DNS needs several failed checks and then propagation. Failover that depends on a human decision also adds minutes. Data replication lag decides how much data the other region has.

**How to confirm it.** Traffic split by region during the failover. Requests still arriving at the failed region. Replication lag at the time of failure.

**Going deeper (advanced).** DNS failover is bounded by the TTL plus resolver behaviour, and some clients and runtimes cache longer than the TTL or forever. Health-checked DNS adds detection time, since several failed checks must happen before a record flips. Prefer mechanisms that move traffic without waiting for caches, such as anycast or a global accelerator with fast health checks. Decide in advance who or what triggers failover, and state RPO and RTO per service. Replication lag sets data loss, so check it at failure time. A passive region must be warm, with capacity, config and secrets, or it will fall over under the shifted load.

**Fix now.** Switch traffic with the fastest available control: global load balancer or anycast weights, not only DNS records. Accept some data loss only if the business decided so in advance.

**Fix for good.** Use anycast or a global accelerator that fails over in seconds. Keep DNS TTL at 60 seconds or less and check client caching behaviour. Automate health-based failover with a clear criterion. Rehearse region evacuation with real traffic. State RPO and RTO per service. Decide active-active versus active-passive for the data layer.

**Trade-offs.** Active-active needs conflict handling and costs about double. Active-passive is simpler and has a longer RTO and a warm-up risk.

> **Say it in an interview.** I state RTO and RPO, use fast failover mechanisms above DNS, rehearse the evacuation, and keep the passive region warm and tested.

<a id="mesh-cert-rotation"></a>
### Service mesh certificates rotate and 30 percent of calls fail

*Runnable.* Failure: Mesh mTLS certificates fail to rotate on some pods. Fix: Fix the issuer, restart stale sidecars and alert on certificate age.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A renewal failure in the mesh control plane or a rotated trust root. | Renewal was automatic and therefore unmonitored. The first sign of trouble was customer errors. | Automation that nobody watches is a time bomb with a long fuse. |

**In plain words.** A service mesh adds a small helper next to every app. The helpers encrypt traffic and check each other's identity using certificates, which are like short-lived ID badges. The badges renew by themselves. When renewal broke, some helpers kept an expired badge and others refused to talk to them. Some calls worked and some did not, which made it hard to understand.

**Step by step.**

1. The mesh issues each sidecar a certificate that lasts a short time.
2. A fault in the certificate issuer, trust bundle or renewal path stops new certificates from being issued.
3. Sidecars try to renew and fail quietly.
4. Certificates expire one by one at different times.
5. Peers reject the expired certificates with handshake errors.
6. About 30 percent of calls between some services fail with connection resets.
7. Restarting a pod gets it a fresh certificate only if the issuer works again.
8. The team repairs the issuer and restarts affected pods.

**Key terms.** Sidecar: A helper proxy that runs next to an app and handles its network traffic. Certificate: A signed digital badge that proves identity and enables encryption. Trust bundle: The set of root certificates that peers accept. Permissive mode: A mesh setting that allows both encrypted and plain traffic.

**What you see.** Calls between a few services fail with connection resets and TLS handshake errors. Only some pods are affected. Restarting a pod fixes it for that pod. Nothing was deployed.

**Why it happens.** Sidecar proxies hold short-lived workload certificates and renew them on a schedule. If the issuing CA, the trust bundle or the renewal path breaks, some sidecars keep an expired certificate. Their peers reject them. The failure is partial because each sidecar expires at a different moment.

**How to confirm it.** Handshake and certificate errors in the proxy logs. A certificate age or expiry metric per workload. Failures that follow specific pods instead of specific endpoints. The control plane shows issuance errors.

**Going deeper (advanced).** Because certificates expire at different moments, the failure is partial and follows pods, not endpoints. Check proxy logs for certificate or handshake errors, the certificate expiry metric per workload, and issuance error counts on the mesh control plane. Fix the root cause before restarting, or the restarted pods fail again. Permissive mode can bridge the gap but it drops mutual authentication and encryption, so time-box it. Lifetime is a tradeoff. Shorter lifetimes reduce exposure if one leaks and increase the dependency on the issuer. A partial fix is a restart. A full fix alerts on time to expiry and on issuance failure, and rehearses root CA rotation.

**Fix now.** Fix the issuer or trust bundle first. Then restart the pods holding stale certificates. If the mesh allows it, switch the affected namespace to permissive mode for a short time while you repair.

**Fix for good.** Alert on certificate time to expiry and on issuance failures. Use long enough lifetimes that a short control plane outage does not matter. Rehearse a root CA rotation in a test cluster. Keep a documented break-glass path.

**Trade-offs.** Short-lived certificates are safer if one leaks, but they make you depend on the issuer being up. Permissive mode removes the failure and also removes encryption and identity checks. Use it only as a time-boxed bridge.

> **Say it in an interview.** A mesh moves trust into the platform, so certificate renewal is now a tier-0 control loop. I alert on expiry and issuance failure, I rehearse CA rotation, and I know the break-glass mode and its cost.

<a id="reconnect-storm"></a>
### Everyone reconnects at once after a restart

*Runnable.* Failure: A gateway restarts and every client reconnects in the same second. Fix: Exponential backoff with jitter on clients, plus a connection rate limit.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A routine deploy or a brief network blip of a long-lived connection tier. | All clients had the same retry behavior and the server had no limit on how fast it accepted new connections. | Randomness is a reliability feature. Identical clients behave like one giant client. |

**In plain words.** Some apps keep a long-lived connection open to a server, like a phone call that stays on. When the server restarts, every call drops at once. All the clients then try to call back at the same moment. The server cannot handle that many new calls together and fails again. This repeating crowd is called a thundering herd.

**Step by step.**

1. A gateway pod is restarted for a normal deploy.
2. Tens of thousands of clients lose their connection at the same moment.
3. Each client waits the same fixed delay, such as one second, and retries.
4. All retries arrive together as one big wave.
5. The new pods spend their CPU on TLS handshakes and login for every client.
6. The pods slow down or fail health checks and are restarted.
7. The next wave of retries arrives and the cycle repeats every second or so.
8. Errors continue for minutes until the retries spread out or the load is limited.

**Key terms.** Thundering herd: Many clients acting at the same time and overloading a server. Backoff: Waiting longer after each failed attempt before retrying. Jitter: Random variation added to a delay so clients do not move together. Draining: Gracefully moving connections away from a server before it stops.

**What you see.** A WebSocket or push gateway restarts for a normal deploy. The new pods come up and are immediately flattened. Errors last for minutes after a restart that should take seconds.

**Why it happens.** When a server restarts, every connected client notices at the same time and retries at once. The first fixed retry delay lines them all up in one wave. The new server must do the expensive part (TLS, auth, state load) for every client together, so it falls over, and the next wave comes.

**How to confirm it.** A spike in new connections per second right after a restart. High CPU in TLS and auth. Client logs showing the same retry interval. Errors that repeat in waves with a fixed period.

**Going deeper (advanced).** Identical retry logic synchronises clients, so it behaves like one huge client. Exponential backoff alone is not enough, because clients that started together still stay aligned. Full jitter, which picks a random delay between zero and the cap, spreads them out. Server-side controls matter too, such as a per-pod accept rate, a draining period that sends clients a random reconnect delay, and cheap session resumption so a reconnect skips the expensive login. Watch new connections per second, handshake CPU and the accept queue. A partial fix is more pods. A full fix de-synchronises the clients and limits the intake rate.

**Fix now.** Rate limit new connections at the load balancer. Roll gateway pods one at a time with a long drain. Add capacity before the restart, not after.

**Fix for good.** Clients use exponential backoff with full jitter. Servers send a random reconnect delay when they drain. Cap connections per second per pod. Cheap resume tokens avoid a full login on reconnect.

**Trade-offs.** Jitter slows the average recovery a little. Draining slowly makes deploys longer. Both are small prices compared with a self-inflicted outage on every release.

> **Say it in an interview.** Synchronized clients are a thundering herd. I add jitter on the client, drain slowly on the server, and rate limit new connections so a restart never becomes an outage.

<a id="tls-handshake-cpu"></a>
### TLS handshakes eat the CPU after a restart

*Runnable.* Failure: Every request does a full TLS handshake and burns CPU. Fix: Session resumption, keep-alive and TLS offload at the edge.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A restart or traffic spike that creates many new connections at once. | Capacity was measured with warm, long-lived connections. The cold-start cost was never part of the model. | Measure cold as well as warm. The first request is the expensive one. |

**In plain words.** When your browser connects securely to a site, both sides first agree on secret keys. This opening conversation is called a TLS handshake and it takes real computing work. If every request opens a new connection, the server repeats that work again and again. After a restart or a spike, the CPU can be mostly busy with this opening conversation instead of serving pages.

**Step by step.**

1. A server restarts or a traffic spike brings many new clients.
2. Clients open new connections, and each needs a full handshake.
3. The key exchange and signature work uses CPU on each handshake.
4. CPU climbs while the application code itself stays mostly idle.
5. Latency rises for everyone, including clients that were already connected.
6. Profiles show cryptography functions on top.
7. The team terminates TLS at an edge layer or adds capacity.
8. Keep-alive and session resumption bring handshakes per second down and CPU recovers.

**Key terms.** TLS handshake: The opening exchange that sets up an encrypted connection. Session resumption: Reusing earlier handshake results to skip most of the work. Keep-alive: Holding a connection open to send many requests over it. ECDSA: A signature type that is cheaper than RSA for the server.

**What you see.** CPU is high but the application code looks idle. Latency is bad right after restarts and traffic spikes. Profiles show most time in cryptography.

**Why it happens.** A full TLS handshake is expensive, especially with RSA keys or many short connections. If clients do not reuse connections and sessions do not resume, each request pays that cost. Capacity that looked fine with warm connections disappears.

**How to confirm it.** CPU split in a profile shows crypto functions on top. New connections per second is close to requests per second. Low session resumption rate. Latency improves for clients that keep connections open.

**Going deeper (advanced).** Look at new connections per second against requests per second. A ratio near one means almost no reuse. Check the resumption rate and the certificate key type, since RSA signing costs more than ECDSA at the same security level. TLS 1.3 gives one-round handshakes and resumption through tickets, and HTTP/2 or HTTP/3 multiplex many requests on one connection. Session ticket keys need rotation and sharing across servers, or resumption fails behind a load balancer. Terminating at the edge moves the cost, so size that layer for handshakes. A partial fix is more CPU. A full fix cuts the number of handshakes.

**Fix now.** Terminate TLS at the load balancer or edge. Turn on keep-alive on both sides. Add capacity until the fix lands.

**Fix for good.** Enable TLS session tickets or TLS 1.3 resumption. Prefer ECDSA certificates. Use HTTP/2 or HTTP/3 to multiplex over one connection. Track handshakes per second as a capacity metric.

**Trade-offs.** Terminating TLS at the edge means traffic inside is plain unless you re-encrypt. Session tickets need key rotation done well. Both are manageable and worth it.

> **Say it in an interview.** Handshakes are a hidden cost per new connection. I reuse connections, resume sessions and measure handshakes per second so capacity planning reflects reality.

<a id="conntrack-table-full"></a>
### The kernel connection tracking table fills up

*Runnable.* Failure: The node connection tracking table is full. Fix: Reuse connections and raise the conntrack limit.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A traffic increase or a client that stops reusing connections. | A default kernel limit was never part of capacity planning and had no alert. | Every shared table has a size. Find it before it finds you. |

**In plain words.** The Linux kernel keeps a list of every network connection that passes through it so it can apply firewall and address translation rules. The list has a fixed size. On a busy machine with many short connections, it can fill up. When it is full, new connections are silently dropped. It is like a coat check that runs out of tickets, so new guests cannot leave their coats.

**Step by step.**

1. Traffic grows or a client stops reusing connections.
2. Each new connection adds an entry to the tracking table.
3. Closed connections stay in the table for a timeout period.
4. The table reaches its maximum size on a busy node.
5. The kernel logs that the table is full and drops new packets.
6. Connections time out at connect on that node, while CPU and memory look fine.
7. The problem follows nodes that host chatty pods.
8. The team raises the limit or reduces connection churn and the drops stop.

**Key terms.** conntrack: The kernel feature that tracks the state of network connections. NAT: Network address translation, which rewrites addresses on packets. kube-proxy: The Kubernetes component that sets up service routing rules. Connection churn: The rate at which connections are opened and closed.

**What you see.** Random connections time out or are dropped on busy nodes. Some requests hang at connect. dmesg shows nf_conntrack table full, dropping packet. CPU and memory look fine.

**Why it happens.** Linux tracks every connection through NAT and firewall rules in a fixed-size table. Busy nodes, short connections and long timeouts fill it. When it is full, the kernel silently drops new connections. Containers and kube-proxy rely on it heavily.

**How to confirm it.** The conntrack count versus its max on the node. Kernel log messages about the table. Connect timeouts, not read timeouts. Problems tied to specific nodes with many pods.

**Going deeper (advanced).** Compare the current conntrack count to nf_conntrack_max and watch the insert failed and drop counters in conntrack statistics. The timeout for connections in TIME_WAIT and for idle established connections both affect how long entries live. Raising the limit also needs a matching hash size and uses kernel memory. The real fix is fewer connections through keep-alive and pooling, and lower timeouts where safe. Some dataplanes based on eBPF skip conntrack for service traffic. Alert at a usage level well below full. A partial fix is a bigger table. A full fix reduces churn and monitors the fill level.

**Fix now.** Raise nf_conntrack_max and the hash size on the affected nodes. Move the noisiest workloads to other nodes.

**Fix for good.** Alert on conntrack usage above 70 percent. Reuse connections with keep-alive and pooling. Lower timeouts for closed connections. Use eBPF-based dataplanes that skip conntrack for service traffic. Spread chatty pods.

**Trade-offs.** A bigger table uses more kernel memory. Lower timeouts can break idle long connections. Keep-alive is the real fix and needs client changes.

> **Say it in an interview.** Networking limits hide in the kernel. I track conntrack usage, reuse connections, and know which workloads create short-lived connections at high rates.

<a id="mtu-blackhole"></a>
### Small requests work and large ones hang

*Runnable.* Failure: Large packets vanish inside a tunnel. Fix: Clamp MSS and allow the needed ICMP.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new tunnel, VPN or overlay network in the path. | The link size changed and a security rule hid the signal that tells senders to adapt. | Blocking diagnostics to be safe can make failures invisible. |

**In plain words.** Every network link can carry packets only up to a certain size, called the MTU. A tunnel adds extra wrapping, so the usable size gets smaller. Normally a device tells the sender to use smaller packets. If a firewall blocks that message, the sender never learns. Small packets get through and large ones vanish, like a parcel that is too big for a door nobody told you about.

**Step by step.**

1. A new tunnel or VPN is put into the path.
2. The tunnel adds headers, so the usable packet size shrinks.
3. Small requests and health checks still fit and pass.
4. A large packet is sent with the do-not-fragment bit set.
5. The router that cannot forward it sends an ICMP message saying the packet is too big.
6. A firewall drops that ICMP message, so the sender never sees it.
7. The sender keeps retrying the same large packet and the transfer hangs until timeout.
8. Lowering the MTU or clamping MSS makes the packets fit and transfers work.

**Key terms.** MTU: Maximum transmission unit, the largest packet a link can carry. MSS: Maximum segment size, the largest chunk of data TCP puts in one packet. ICMP: A control message protocol used for network error reports. Path MTU discovery: How a sender learns the smallest packet size that works along a path.

**What you see.** Health checks pass. Small API calls work. Uploads, large responses or some TLS handshakes hang until they time out. It only affects traffic through a new tunnel or VPN.

**Why it happens.** Each network link has a maximum packet size. Tunnels and overlays add headers, so the usable size shrinks. Large packets need fragmenting or the sender must learn the smaller size from ICMP messages. If a firewall drops those ICMP messages, the sender never learns, and large packets disappear silently.

**How to confirm it.** Ping with the do-not-fragment flag and increasing size to find the real limit. A packet capture showing retransmissions of full-size packets. Failures that depend on payload size, not on the endpoint.

**Going deeper (advanced).** This is a path MTU discovery failure. It depends on ICMP fragmentation needed messages, or the packet too big message in IPv6, reaching the sender. Test with ping using the do-not-fragment option and increasing sizes to find the real limit, and confirm with a packet capture that shows retransmitted full-size segments. Clamping TCP MSS at the tunnel edge fixes TCP without relying on ICMP, but it does not help UDP. Set a consistent MTU across overlays and underlays and account for every encapsulation layer. A partial fix is a lower MTU on one host. A full fix handles the whole path and keeps the needed ICMP types allowed.

**Fix now.** Lower the MTU on the interface or clamp the TCP MSS on the tunnel. Allow the needed ICMP messages through firewalls.

**Fix for good.** Set a consistent MTU across the whole path, including overlays. Clamp MSS at tunnel edges. Include a large-payload test in network acceptance checks. Do not block ICMP blindly.

**Trade-offs.** A smaller MTU means more packets for the same data and a little less throughput. It is a small cost for a path that works for every size.

> **Say it in an interview.** If small works and big hangs, I think MTU first. I find the real path MTU, clamp MSS and make sure ICMP is not blocked.

<a id="idle-timeout-mismatch"></a>
### Idle connections are cut in the middle by a load balancer

*Runnable.* Failure: Idle connections are cut by a load balancer. Fix: Order timeouts so the app gives up first and add keepalive.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A quiet period followed by new traffic on pooled connections. | Timeouts at different layers were set by different teams and never compared. | Draw the timeout chain on one page. Mismatches show up immediately. |

**In plain words.** Between a client and a server there are often devices such as load balancers that close connections which stay quiet for too long. The client may not know that. It keeps the connection in a pool and tries to use it later. It is like phoning a friend who already hung up. The first request on that dead connection fails, but a retry works.

**Step by step.**

1. A client opens a connection and keeps it in a pool for reuse.
2. No traffic flows on it for about a minute.
3. The load balancer reaches its idle timeout and drops the connection state.
4. The client still believes the connection is open.
5. The client sends a new request on the old connection.
6. The load balancer or server answers with a reset, or the request fails with a 502.
7. The client retries on a fresh connection and succeeds.
8. This repeats as a small trickle of random errors after quiet periods.

**Key terms.** Idle timeout: How long a connection may stay quiet before a device closes it. Connection pool: A set of open connections kept for reuse. Keepalive: Small periodic traffic that shows a connection is still in use. Idempotent: A request that is safe to repeat with the same result.

**What you see.** A trickle of requests fail with connection reset, but only on connections that were idle for a minute or so. Retrying works. It shows up as random 502 errors.

**Why it happens.** A load balancer, NAT or firewall drops idle connections after its idle timeout. If the client or server keeps the connection in its pool for longer, it will reuse a socket that is already dead. The first request on it fails.

**How to confirm it.** 502 or reset errors with a pattern near the idle timeout of a layer. Connection ages in the pool longer than the shortest timeout in the path. A packet capture showing a reset after an idle gap.

**Going deeper (advanced).** The idle timeout of every hop matters, including NAT gateways and firewalls. Compare the connection pool max idle time with the shortest timeout on the path. The client pool should drop idle sockets before the layer that silently kills them. A server behind a proxy should keep connections open longer than that proxy, or the server closes first and the proxy forwards a request into a closed socket. Keepalive probes help keep state alive in middle devices. Retries are safe only for idempotent requests. A partial fix is a retry. A full fix orders the timeouts and writes them in one place.

**Fix now.** Retry idempotent requests once on a fresh connection. Lower the pool idle time below the shortest timeout.

**Fix for good.** Order timeouts so the client pool idle time is shorter than the load balancer idle timeout, and the server keep-alive is longer than the load balancer's. Turn on TCP keepalive or HTTP keep-alive pings. Document every idle timeout in the path.

**Trade-offs.** Shorter pool idle times open more connections and cost handshakes. Keepalive adds small traffic. Both are cheap.

> **Say it in an interview.** Timeouts must be ordered along the whole path. Whoever reuses a connection must give it up before the layer that silently drops it. The connection pool should never hold a socket longer than the path allows.

<a id="vpn-replacement-allowlists"></a>
### Replacing the VPN breaks every IP allowlist

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Cutover of the engineering access network to a new product. | IP addresses were used as identity in many places and no list of those places existed. | If an address is used as identity, you have a hidden dependency on it. Find them all before you move. |

**In plain words.** Many systems only let in connections from a known list of IP addresses. For years engineers came through one VPN, so the VPN's addresses were copied into many lists. When the company swaps to a new access product, the engineers appear from new addresses. Doors that used to open are now shut, and nobody has a full list of those doors.

**Step by step.**

1. The team switches engineers to a new access product that sends traffic from different IP addresses.
2. Some services work because they use identity based rules.
3. Cluster API endpoints, databases and admin tools time out because their allowlists name the old addresses.
4. Command line tools fail with certificate errors because the new product inspects TLS and the tools do not trust its certificate.
5. Engineers hunt through cloud firewalls, WAF rules, vendor consoles and wikis for the old addresses.
6. Private endpoints turn out to need new access routes, not just new addresses.
7. The old path is kept alive longer while the team builds an inventory and fixes the entries one by one.

**Key terms.** Allowlist: A list of addresses or users that are permitted access. Egress IP: The public address your traffic appears to come from. TLS inspection: A proxy that decrypts and re-encrypts traffic to look at it. Zero trust: Access based on identity and device checks, not on network location.

**What you see.** After a move to a new zero trust access product, engineers cannot reach clusters, databases or admin tools. Some services work and others time out. Security group, firewall and WAF rules all reference the old egress addresses.

**Why it happens.** Years of allowlists were built around the egress IPs of the old VPN. Those IPs are copied into cloud firewalls, API server access lists, WAF rules, SaaS admin consoles and vendor allowlists. The new product egresses from different addresses, and private endpoints need new access paths, not just new IPs. Nobody has a full inventory.

**How to confirm it.** Connection timeouts to specific endpoints after the cutover. A grep for the old IP ranges in infrastructure code and consoles. TLS errors because the new product inspects traffic and tools do not trust its certificate.

**Going deeper (advanced).** Search infrastructure code, cloud consoles and SaaS admin settings for the old egress ranges before the cutover and keep that inventory. Private endpoints need a defined route through the new product, with the right DNS and ports, so adding the new public addresses will not fix them. TLS inspection breaks clients that use their own trust store, so a command line tool or language runtime may need an extra CA bundle even when the browser works. Test the real tools, not only a browser. Run old and new in parallel for a long overlap and move to identity based access where possible. Adding addresses everywhere is a partial fix because it keeps IP address as identity.

**Fix now.** Add the new egress addresses where needed. Fix the trust store for tools that fail on inspected TLS. Keep the old path alive until the inventory is done.

**Fix for good.** Build an inventory of every place that allowlists the access network before the migration. Prefer identity based access over IP allowlists. Run the old and new in parallel with a long overlap. Test tools, not just browsers. Plan for private endpoints and certificates.

**Trade-offs.** A long overlap costs money and keeps the old attack surface open for a while. Identity based access takes more design work than adding IPs.

> **Say it in an interview.** Network access migrations fail on the long tail of allowlists and inspected TLS. I inventory first, run both paths in parallel and move toward identity based access.

<a id="chatty-hybrid-latency"></a>
### Moving one tier to the cloud adds seconds to every page

*Runnable.* Failure: Forty calls cross a slow link per page. Fix: Batch calls and move chatty tiers together.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A partial migration that separates tiers across a slower link. | The application was designed with the assumption that the network is free. | The speed of light is a design constraint. Count your round trips. |

**In plain words.** Every call between two places on a network takes a little time, called latency. Inside one data center that time is tiny, so an app can make dozens of small calls per page without trouble. If you move part of the system far away, each call takes much longer. Forty small calls then add up to a slow page. It is like walking to the shop forty times instead of making one trip.

**Step by step.**

1. The team moves the web tier to the cloud and leaves the database in the old data center.
2. Each query between them now takes about 20 milliseconds instead of under one.
3. A page makes forty queries one after another.
4. Forty calls at 20 milliseconds add about 800 milliseconds, plus the rest of the page work.
5. Pages that took 200 milliseconds now take seconds.
6. CPU, memory and bandwidth all look normal, so nothing seems broken.
7. A trace shows many short sequential calls and the team adds batching, caching or moves the database closer.

**Key terms.** Latency: The time a request takes to travel and be answered. Round trip: A message going to a server and the reply coming back. Chatty design: A design that makes many small calls. N plus 1 query: Running one query for a list and then one more for every item.

**What you see.** After moving the web tier to the cloud while the database stays in a data center, pages become slow. Nothing is broken. CPU and bandwidth are fine. Each page now takes seconds.

**Why it happens.** Every call across the link now pays a round trip of tens of milliseconds. A page that makes forty small queries was fast when they were sub-millisecond. Now forty round trips add up to a second or more. Chatty designs hide in low latency networks.

**How to confirm it.** Traces showing many sequential short calls to the same remote system. Latency growth that scales with the number of calls. A round trip time measurement between the two sites.

**Going deeper (advanced).** Latency multiplies with the number of sequential round trips, so the metric to watch is calls per request, not only bandwidth. Look at traces for repeated short spans to the same remote system, which is a sign of the N plus 1 query pattern. Measure round trip time between the sites before you migrate and test with added delay. Fixes are batching, joins, fewer calls per request, read replicas or caches near the web tier, and moving tiers that talk a lot together. Caches and replicas add staleness. Parallelizing the calls helps but is a partial fix if the number of calls stays high.

**Fix now.** Put a cache or a read replica near the web tier. Batch queries for the slowest pages.

**Fix for good.** Reduce round trips with batching, joins and fewer calls per request. Move related tiers together. Test with realistic network latency before migrating. Plan migrations by data affinity, not by tier.

**Trade-offs.** Caches and replicas add staleness and complexity. Moving everything at once is risky, so use a staged plan with latency tests.

> **Say it in an interview.** Latency is a hidden dependency in migrations. I measure calls per request, test with added network delay and migrate tiers that talk a lot together.

<a id="service-no-endpoints"></a>
### The Service exists but sends traffic to nothing

*Runnable.* Failure: The Service selector no longer matches the pod labels. Fix: Match the selector, labels and target port, then check the endpoints.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A label rename or a port change in one manifest but not the other. | Two files had to agree and nothing checked that they did. | Healthy pods behind a Service with no endpoints is still an outage. Verify the wiring, not just the pods. |

**In plain words.** In Kubernetes a Service is a stable address that sends traffic to a group of pods. It finds those pods by matching labels, like finding people by the name tag on their shirt. If the tag on the pods changes but the Service still looks for the old tag, it finds nobody. The pods are healthy and running, yet the address leads nowhere.

**Step by step.**

1. A team renames a label in the Deployment during a release.
2. The Service selector still uses the old label, so it matches no pods.
3. Kubernetes accepts both objects because each one is valid on its own.
4. The endpoints list for the Service becomes empty or much shorter.
5. Callers using the Service name get timeouts or connection refused.
6. Calling a pod IP directly still works, which confuses the first look.
7. An engineer compares the selector with the pod labels and finds the mismatch.
8. The label or selector is fixed and endpoints fill up again.

**Key terms.** Selector: The label rule a Service uses to choose its pods. Endpoints: The list of pod addresses a Service currently sends traffic to. targetPort: The container port a Service forwards to. Label: A key and value tag attached to an object.

**What you see.** A new release goes out. The pods are Running and Ready. But calls through the Service time out or get connection refused. Calling a pod IP directly works.

**Why it happens.** A Service finds its pods by label selector and sends traffic to a port number. If a label was renamed in the Deployment, or the selector has a typo, or the targetPort does not match the container port, the Service has zero endpoints, or only some. Kubernetes does not warn you. The Service object is valid, it just points at nothing.

**How to confirm it.** kubectl get endpoints (or endpointslices) for the Service shows none or fewer than expected. Compare the Service selector with the pod labels. Check the targetPort against the container port. Calling the pod IP directly works while the Service name does not.

**Going deeper (advanced).** Endpoints and EndpointSlices are built by a controller that watches pods matching the selector and keeps only the Ready ones. A targetPort that does not match the container port gives endpoints that exist but refuse connections, which looks different from zero endpoints. Named ports let the Service follow a port change without edits. Add a rollout check that waits for at least a set number of ready endpoints and makes a real request through the Service. Alert on Services with zero endpoints, and exclude those that scale to zero on purpose. Headless Services and ExternalName Services behave differently, so check which type you have before debugging.

**Fix now.** Fix the label or the selector so they match. Fix the targetPort if it is wrong. Confirm the endpoints list now shows every ready pod.

**Fix for good.** Template the labels in one place so the Deployment and Service cannot drift. Add a post-deploy check that the Service has endpoints and answers a test request. Alert when a Service has zero endpoints for a few minutes. Use named ports.

**Trade-offs.** Strict checks in the pipeline slow releases a little. A zero-endpoint alert can be noisy for services that scale to zero on purpose, so exclude those.

> **Say it in an interview.** A Service is only a selector and a port. When it fails I check the endpoints first, then labels, then the target port. I add a deploy check so a mismatch never reaches users.

<a id="network-policy-blocks-dns"></a>
### A default-deny NetworkPolicy breaks everything because DNS was forgotten

*Runnable.* Failure: A deny-all egress policy is applied and DNS is not allowed. Fix: Allow egress to the cluster DNS and to the dependencies the app needs.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A security hardening change applied to many namespaces at once. | The policy template did not include DNS and there was no staged rollout or test. | Security controls are changes too. Stage them, test them from the workload, and include the basics like DNS. |

**In plain words.** A network policy is a firewall rule for pods. Default-deny means nothing is allowed unless a rule says so. Apps almost always need to look up names like database.internal before they can connect, and that lookup is itself network traffic. If the lookup is blocked, every connection that uses a name fails, even though the network between the pods is fine.

**Step by step.**

1. A security team applies a default-deny egress policy to many namespaces.
2. The policy contains no rule for DNS queries on port 53.
3. Pods can no longer ask the cluster DNS for addresses.
4. Every call that uses a name fails with a resolution error.
5. Health checks that call dependencies fail, and alerts fire for many services.
6. Engineers see healthy pods and no deploy, which makes the cause hard to spot.
7. Someone tests nslookup from inside a pod and sees it fail.
8. A DNS allow rule is added and the apps recover.

**Key terms.** NetworkPolicy: A rule that limits which pods can send or receive traffic. Default deny: A policy that blocks everything not explicitly allowed. Egress: Traffic leaving a pod. CoreDNS: The cluster component that answers name lookups.

**What you see.** A security team rolls out default-deny network policies. Soon the app logs name resolution errors for everything: the database, the cache, other services. Pods are healthy and nothing was deployed.

**Why it happens.** A default-deny egress policy blocks all outbound traffic from the selected pods, including the port 53 queries to the cluster DNS. Without DNS, every call that uses a name fails. The app looks completely broken while the network and the pods are fine. Policies are also allow-lists, so every real dependency needs an explicit rule.

**How to confirm it.** Errors like could not resolve host or temporary failure in name resolution right after a policy change. nslookup from inside a pod fails. Calling by IP works. The policy change appears in the audit log just before the errors start.

**Going deeper (advanced).** NetworkPolicy is enforced by the network plugin, not by Kubernetes itself, so a cluster without a supporting plugin ignores it silently. Egress rules should name the DNS pods in kube-system by namespace and pod label, and allow both UDP and TCP on port 53 because large answers use TCP. NodeLocal DNS Cache needs its own rule since pods then talk to a node-local address. Some plugins offer logging or an audit mode to see what a policy would block before enforcing it. Stage rollouts per namespace and test with a debug pod. Remember that policies are additive allow-lists, so one broad rule can undo a strict one.

**Fix now.** Add an egress rule that allows UDP and TCP port 53 to the DNS pods in kube-system. Then add rules for the real dependencies. If it is urgent, delete the new policy and reapply it in stages.

**Fix for good.** Roll out policies namespace by namespace, in audit or log mode first if your network plugin supports it. Ship a DNS-allow rule as part of every default-deny template. Test from a pod after each change. Keep a standard set of allowed egress targets per workload type.

**Trade-offs.** Default-deny greatly limits lateral movement after a breach. It costs more effort to define and keep rules per app, and it can break things quietly when dependencies change.

> **Say it in an interview.** Default-deny is good security, but egress needs DNS and real dependencies listed. I roll it out in stages, test from a pod, and keep a DNS rule in the template.

---

## Database

<a id="db-failover"></a>
### The database primary dies

*Runnable.* Failure: Kill the DB primary. Fix: Automatic failover to a standby.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Loss of the primary database node or zone. | A single writer with no tested, automated failover and clients that cannot reconnect cleanly. | State RPO and RTO, automate failover, make clients reconnect, and drill it. |

**In plain words.** Many systems write all changes to one main database called the primary, with copies called replicas. If the primary dies, nothing can be written until a replica takes over. Think of a single cashier. If they leave, no sales can be made until someone else sits down. The time it takes to notice and switch is the outage window.

**Step by step.**

1. The primary database node or its zone fails.
2. Writes start failing and any read that misses the cache fails too.
3. The health check needs several intervals to decide the primary is really gone.
4. A replica is promoted to be the new primary.
5. The endpoint or DNS record is pointed at the new primary, but clients may cache the old address.
6. App connection pools still hold dead connections and keep failing until they reconnect.
7. In-flight transactions are lost and some clients retry writes in unsafe ways.
8. After 1 to 3 minutes with automation, or much longer by hand, error rates return to normal.

**Key terms.** Primary: The database node that accepts writes. Replica: A copy of the database that follows the primary and can be promoted. RPO and RTO: Recovery point objective is how much data loss is acceptable. Recovery time objective is how long the outage may last. Split brain: A bad state where two nodes both think they are the primary.

**What you see.** Writes fail. Reads that miss the cache fail too. Error rate jumps to a third of traffic or more and stays until someone acts.

**Why it happens.** A single primary is a single point of failure for writes. Without automation a person has to notice, decide, promote a replica, and repoint the app, which takes many minutes. Even with automatic failover there is a window: detection (health check intervals), promotion, DNS change, and clients holding connections to the dead node. In-flight transactions are lost and clients need to reconnect.

**How to confirm it.** Primary unreachable, replication stopped, failover events in the managed service. App logs with connection refused or read-only transaction errors. Connection count drops to zero.

**Going deeper (advanced).** State your RPO (how much data you can lose) and RTO (how long you can be down) and measure them in drills. Managed failover typically takes tens of seconds to a couple of minutes, covering detection, promotion and DNS propagation, and clients need low DNS caching and connection retries with backoff to benefit. Asynchronous replication can lose the last committed transactions, while synchronous replication reduces that at a latency cost. Fencing the old primary is essential to avoid split brain. Retried writes must be idempotent, and during the window it is better to degrade, for example serve cached reads, than to fall over. A partial fix is automatic failover with clients that never reconnect.

**Fix now.** Promote the most up-to-date replica. Repoint the endpoint. Restart or reset app connection pools if they hold dead connections.

**Fix for good.** Use a managed multi-AZ database with automatic failover (typically 30 to 120 seconds). Keep DNS TTL low and have clients reconnect on failure with backoff. Apps must retry idempotent writes. Test failover regularly in production-like conditions. Measure RPO (data loss) and RTO (time). Add a read replica for read traffic and degrade gracefully (serve cached reads) during the window.

**Trade-offs.** Synchronous replication protects data but adds write latency. Asynchronous is faster but can lose the last few transactions. Failover can also cause split brain if fencing is weak.

> **Say it in an interview.** I state RPO and RTO up front. Multi-AZ with automatic failover, clients that reconnect, idempotent writes and a regular failover drill. During the window the service should degrade, for example serve cached reads, not fall over.

<a id="db-connections"></a>
### Autoscaling the app exhausts database connections

*Runnable.* Failure: Traffic x3 with autoscaling, small database connection limit. Fix: Connection pooler (PgBouncer or RDS Proxy).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Autoscaling adds pods during a spike. | Connection count scales with pod count while the database limit is fixed, and nothing sits between them. | Scaling stateless pods can break a stateful dependency. Pool connections and budget them from the database limit. |

**In plain words.** A database can only keep a limited number of connections open at once, like a phone line with a fixed number of calls. Each app pod keeps a handful of those connections ready. When autoscaling adds pods, the number of connections grows with them. At some point the database refuses new ones, so adding pods to help actually makes things worse.

**Step by step.**

1. Traffic rises and the autoscaler adds pods.
2. Each new pod opens its own pool of, for example, 10 connections.
3. Going from 10 to 30 pods raises connections from 100 to 300.
4. The database reaches its max_connections limit, though its CPU is still low.
5. New connections are refused with too many connections or reserved slot errors.
6. The new pods cannot serve requests, and old pods may fail when they try to open more.
7. More errors cause retries and a restart loop of pods that keep asking for connections.
8. Lowering the pool size, capping max pods or adding a pooler brings the connection count down.

**Key terms.** Connection pool: A set of reusable open database connections inside the app. max_connections: The database setting that caps how many clients can connect at once. PgBouncer: A lightweight pooler that sits between apps and Postgres and shares connections. Transaction pooling: A pooling mode that assigns a server connection only for the length of one transaction.

**What you see.** Traffic goes up and HPA adds pods, and errors go up instead of down. Logs say 'too many connections' or 'remaining connection slots are reserved'. The database CPU is low.

**Why it happens.** Each pod keeps a connection pool, for example 10 connections. Ten pods means 100 connections, twenty means 200. Postgres allocates memory per connection and has a hard max_connections. Scaling the stateless tier multiplies connections until the database refuses new ones. The bottleneck moved from the app to the database, and more pods make it worse. Idle connections waste a slot just by existing.

**How to confirm it.** pg_stat_activity count versus max_connections. Errors only on new connections. Connection count rises in step with replica count. Many idle connections.

**Going deeper (advanced).** Total connections equals replicas times pool size times processes per pod, and this must stay under max_connections minus reserved slots. Postgres uses a process and real memory per connection, so raising the limit is not free. A pooler in transaction mode such as PgBouncer lets thousands of client connections share a few dozen server connections, but it breaks session features like session-level prepared statements, advisory locks and SET. Set a max connection lifetime and timeouts. A partial fix is a bigger max_connections. A good fix budgets connections from the database side and decouples app scale from database load.

**Fix now.** Reduce pool size per pod. Cap HPA max. Kill idle connections. Raise max_connections only if memory allows.

**Fix for good.** Put a pooler in transaction mode (PgBouncer, RDS Proxy) in front of the database so thousands of client connections share a few dozen server connections. Size pools from total budget divided by max replicas. Set connection timeouts and a max lifetime. Use read replicas for reads. Alert at 70 percent of max_connections.

**Trade-offs.** Transaction pooling breaks session features (prepared statements, advisory locks, SET). A pooler is one more component that must be highly available.

> **Say it in an interview.** Scaling stateless pods can break a stateful dependency. I compute connections as replicas times pool size, and I use a pooler so app scale and database load are decoupled.

<a id="slow-query"></a>
### One slow query takes the database down

*Runnable.* Failure: A new query does a full table scan. Fix: Add the index and set a statement timeout.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A release with a new query on a large table. | No plan review or production-sized testing for new queries, and no statement timeouts to cap the damage. | One query can take down a database. Review plans, set timeouts and watch top SQL. |

**In plain words.** A database answers questions called queries. A query without a helpful index has to read the whole table, like finding a name by reading every page of a phone book. One such query can use up the database's time and memory. Other queries then wait behind it, and soon the whole app slows down, even parts that never use the slow query.

**Step by step.**

1. A new release adds a query on a large table that has no useful index.
2. The query reads the whole table and uses most of the CPU and disk reads.
3. Other queries wait longer, so each connection is busy for longer.
4. The connection pool fills up and app requests start to wait for a free connection.
5. Every endpoint slows down, including ones that do not use the new feature.
6. Rolling back the app does not help at first, because the slow queries already running keep going.
7. Someone finds the query in the top SQL view and terminates the sessions.
8. An index is added concurrently, or the feature is turned off, and load returns to normal.

**Key terms.** Index: A data structure that lets the database find rows without reading the whole table. Seq Scan: A plan step that reads every row of a table. EXPLAIN: A command that shows how the database plans to run a query. statement_timeout: A setting that cancels any query running longer than a set time.

**What you see.** After a release, database CPU hits 100 percent and every endpoint slows down, including ones that do not use the new feature. Rolling back the app does not help right away.

**Why it happens.** A query without a usable index scans the whole table. As the table grows the cost grows. It holds CPU, buffer cache and I/O. Other queries queue behind it, so connections stay busy longer, the pool fills, and the whole app waits. Long transactions also block vacuum and hold locks. Plans can flip suddenly when statistics change.

**How to confirm it.** pg_stat_statements top queries by total time. EXPLAIN (ANALYZE, BUFFERS) shows Seq Scan. Wait events for lock and I/O. Active query age. Database load by SQL in Performance Insights.

**Going deeper (advanced).** Use pg_stat_statements ordered by total time to find the offender, and EXPLAIN (ANALYZE, BUFFERS) to confirm a sequential scan or a bad join plan on production-sized data. Plans can flip when statistics change, so a query that was fine on staging can fall over later. Also look at wait events for lock and IO and at the age of active queries. CREATE INDEX CONCURRENTLY avoids blocking writes but takes longer and can leave an invalid index if it fails. Set statement_timeout and idle_in_transaction_session_timeout for the app role and use different values for batch roles. A partial fix is a rollback only, since the running sessions must also be stopped.

**Fix now.** Terminate the offending sessions (pg_terminate_backend). Add the missing index concurrently. Roll back or flag off the feature. Set statement_timeout for the app role.

**Fix for good.** Review query plans in code review for new queries on big tables. Run EXPLAIN against production-sized data in CI or staging. Set statement_timeout and idle_in_transaction_session_timeout. Use read replicas for heavy reads and reporting. Track slow query logs and top SQL as a dashboard. Paginate with keyset, not offset.

**Trade-offs.** Indexes speed reads and slow writes and use disk. Statement timeouts kill legitimate long jobs, so give batch roles a different timeout.

> **Say it in an interview.** One bad query can take the whole database. I find it with top-SQL, stop it, add the index concurrently, and prevent it with plan review, timeouts and production-sized test data.

<a id="replica-lag"></a>
### Replica lag: users do not see what they just saved

*Runnable.* Failure: Read replicas fall behind the primary. Fix: Read-your-writes routing (read from the primary right after a write).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Heavy writes or a batch job on the primary. | Reads were sent to replicas without deciding which reads may be stale, and lag was not monitored. | Replicas are eventually consistent. Decide per read, route read-after-write to the primary and alert on lag. |

**In plain words.** To handle more reads, many systems keep copies of the database called replicas that follow the main one. The copy is always a little behind, like a notice board updated after the real record. Usually the delay is tiny, but under heavy writes it can grow to minutes. A user saves something, the next page reads from a copy that is behind, and it looks like the data is gone.

**Step by step.**

1. A merchant saves a new shipment and the write goes to the primary.
2. A batch job is also writing heavily, so the replica falls behind.
3. The replica applies changes seconds or minutes after the primary.
4. The next page load reads from the replica and the shipment is not there yet.
5. The user sees not found, refreshes and it appears a few seconds later.
6. Reports built from the replica show old numbers and support tickets pile up.
7. If the primary failed now, the promoted replica would be missing recent writes.
8. Pausing the batch job or routing reads to the primary brings things back in line.

**Key terms.** Replication lag: How far a replica is behind the primary. Eventual consistency: A promise that all copies will match after a delay, not at once. Read-your-writes: A guarantee that a user sees their own recent changes.

**What you see.** A merchant creates a shipment and the next page says it does not exist. Refreshing a few seconds later shows it. Reports show old data.

**Why it happens.** Asynchronous replicas apply the primary's changes after a delay. Under heavy writes, long transactions, big batch updates or an undersized replica the lag grows from milliseconds to minutes. Reading from a replica right after a write breaks read-your-writes consistency. Lag also makes failover lossy because the replica to promote is behind.

**How to confirm it.** ReplicaLag metric and pg_stat_replication lag. Errors that disappear on retry. Support tickets about missing data. Lag spikes line up with batch jobs.

**Going deeper (advanced).** Monitor replication lag in seconds and bytes, for example the replica lag metric and pg_stat_replication write, flush and replay lag. Causes include long transactions on the replica that conflict with replay, large batch updates, undersized replicas and network limits. Read-your-writes can be restored by sending a user's reads to the primary for a short time after a write, by passing a version or position token, or by session stickiness. Bulk writes should be throttled in small batches. Decide per read what may be stale and document it for product teams. A partial fix is reading everything from the primary, which loses the benefit of replicas.

**Fix now.** Route the affected reads to the primary. Pause the batch job. Scale the replica.

**Fix for good.** Read-your-writes routing: read from the primary for a short time after a write by that user (session stickiness or a version token). Throttle bulk writes in small batches. Alert on lag above a threshold. Choose which reads can be stale on purpose and tell the product team.

**Trade-offs.** Reading more from the primary reduces the benefit of replicas. Synchronous replication keeps a replica caught up at commit time but adds latency to every write.

> **Say it in an interview.** Replicas are eventually consistent by design. I decide per read whether stale is fine, route read-after-write to the primary, and alert on lag.

<a id="migration-lock"></a>
### A schema migration locks a hot table

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A schema change run during normal traffic. | Migrations were not designed to be lock-safe or backward compatible, and were coupled to the deploy. | Use expand and contract, concurrent index builds and lock timeouts. Never couple a risky migration to an app rollout. |

**In plain words.** A schema migration changes the shape of a database table, such as adding a column. Some changes need to lock the whole table for a moment, so nobody else can read or write it. If another long query is still running, the change waits, and all new queries line up behind it. A change that should take one second can freeze the app, like a single car stopping at a one-lane bridge.

**Step by step.**

1. A deploy starts a migration that needs an exclusive lock on a busy table.
2. A long transaction is still open on that table, so the migration has to wait for it.
3. While waiting, the migration holds its place in the lock queue.
4. New queries on that table queue behind the waiting migration.
5. Requests pile up, connections fill and the app starts to time out.
6. Dashboards show many sessions waiting on a lock and a growing queue.
7. Someone cancels the migration or kills the blocking transaction.
8. The queue drains and the team redesigns the change to be lock-safe.

**Key terms.** Schema migration: A change to the structure of database tables. Exclusive lock: A lock that blocks all other access to a table while it is held. lock_timeout: A setting that makes a statement give up if it cannot get a lock quickly. Expand and contract: A pattern that adds the new structure first, moves code over, then removes the old structure later.

**What you see.** During a deploy, requests pile up and time out. The migration has been running for minutes. The database shows many sessions waiting on a lock.

**Why it happens.** Some DDL needs an exclusive lock, for example adding a column with a default on old versions, adding a foreign key or an index without CONCURRENTLY, or changing a type. The ALTER waits for existing transactions, and new queries queue behind the waiting ALTER. A single long transaction can turn a one-second change into a full outage.

**How to confirm it.** pg_locks and pg_stat_activity with wait_event_type Lock. The blocking query. Deploy and migration timestamps line up with the pile-up.

**Going deeper (advanced).** Look at pg_stat_activity with wait_event_type Lock and pg_blocking_pids to find the blocker, and pg_locks for the lock modes. The key gotcha is that a waiting ACCESS EXCLUSIVE request blocks all later requests, even simple reads, so setting lock_timeout and retrying is safer than waiting. Use CREATE INDEX CONCURRENTLY, add foreign keys as NOT VALID and validate later, and add a nullable column then backfill in small batches. Separate migrations from the app rollout and keep them backward compatible with the previous code version. A partial fix is a quiet window only, which fails again whenever a long transaction appears.

**Fix now.** Cancel the migration. Kill the blocking long transaction. Retry in a quiet window with a lock timeout.

**Fix for good.** Use expand and contract: add nullable column, backfill in small batches, deploy code that writes both, switch reads, then drop the old column in a later release. Create indexes concurrently. Set lock_timeout and retry. Run migrations separately from the app rollout and make them backward compatible so the old code still works.

**Trade-offs.** Expand and contract takes several releases. It is slower, and it is the price of zero downtime.

> **Say it in an interview.** Every migration must be backward compatible and lock-safe. I use expand and contract, concurrent index builds and lock timeouts, and I never couple a risky migration to an app deploy.

<a id="db-split-brain"></a>
### Failover without fencing: two primaries accept writes

*Runnable.* Failure: A failover promotes a standby but the old primary is still alive. Fix: Fencing (STONITH) and a single writer lease.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A network partition followed by a failover. | Failover logic cannot tell dead from unreachable and does not fence the old primary. | Fence before you promote. Use quorum and a writer lease, and test with partitions. |

**In plain words.** Many databases have one primary node that accepts writes and copies that follow it. If the primary seems to fail, a copy is promoted. Split brain happens when the old primary is not really dead and two nodes both accept writes. It is like two managers both signing different orders for the same shop. Here after a network blip customers saw records flip between two versions and some writes were lost.

**Step by step.**

1. A network problem makes the primary look unreachable to the failover system.
2. The failover system promotes a replica to primary, but the old primary is still running.
3. Some clients still reach the old primary and some reach the new one.
4. Both nodes accept writes, and their data begins to differ.
5. Customers see records flip between versions, and unique key conflicts appear.
6. On-call stops writes, picks one node as the source of truth and shuts the other down.
7. The team works out how to recover the lost writes and adds fencing and quorum.

**Key terms.** Split brain: A state where two nodes both believe they are the primary. Fencing: Making sure an old primary can no longer write before a new one takes over. Quorum: A majority of nodes that must agree before a decision counts. Lease: A time-limited right to act as the writer.

**What you see.** After a network blip and a failover, some writes succeed and then disappear, or fail with conflicts. Two nodes both think they are the primary. Customers see records that flip between two versions.

**Why it happens.** A failure detector cannot tell a dead node from a slow or partitioned one. If the system promotes a new primary while the old one is still running and reachable by some clients, both accept writes. Their data diverges. Merging it later is painful or impossible, so one side's writes are lost.

**How to confirm it.** Two nodes reporting the primary role. Replication errors about diverged timelines. Write conflicts and unique key violations. Clients connected to different primaries.

**Going deeper (advanced).** A failure detector cannot tell a dead node from a slow or partitioned one, so promotion without fencing is unsafe. Fence the old primary before promoting, by cutting its storage or network access or powering it off, and use a quorum with a lease so only one node can hold the writer role at a time. Check for two nodes reporting the primary role, timeline divergence errors in replication, and unique key violations. After divergence, reconciling is hard because writes to both sides may be valid, so decide ahead which side wins and how lost writes are handled. A partial fix lowers detection time, which makes false failovers more likely. Test with network partitions, not just clean shutdowns.

**Fix now.** Stop writes. Decide which node is the source of truth, shut the other one down (fence it), and plan how to reconcile the lost writes.

**Fix for good.** Fence the old primary before promoting: cut its storage or network access, or power it off. Use a quorum and a lease so only one node can hold the writer role at a time. Use managed databases or proven consensus tooling instead of home-made scripts. Test failover with network partitions, not just with clean shutdowns.

**Trade-offs.** Strict fencing can make a failover wait or fail rather than risk two writers. Availability is traded for consistency. For most data stores that is the right trade.

> **Say it in an interview.** A failover is safe only if the old primary is fenced. I use a quorum and a writer lease, and I test with partitions, not just with a clean shutdown.

<a id="hot-partition"></a>
### A hot shard or partition takes a disproportionate share of traffic

*Runnable.* Failure: One popular key or tenant lands on a single shard. Fix: Better shard key, key salting and splitting the hot shard.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A popular key, tenant or sequential ID. | A shard key with skewed access, and monitoring that looks at averages. | Sharding spreads data, not load. Watch the max per shard and design keys for even access. |

**In plain words.** To handle large data, a database splits it into pieces called shards or partitions, each on a different server. This only helps if the work is spread evenly. If one customer or one popular item gets most requests, one shard does most of the work. It is like a mall where everyone shops at one store. Here overall capacity looked fine, but one shard hit 100 percent and its requests timed out.

**Step by step.**

1. A single key, such as a very large merchant or a viral item, starts receiving a large share of requests.
2. All of its data lives on one shard, so that shard takes the traffic.
3. The shard's CPU or throughput hits its limit while others are mostly idle.
4. Requests for keys on that shard time out, and clients retry, adding load.
5. Average database metrics still look healthy, so the problem is easy to miss.
6. Adding nodes does not help because the hot key still maps to one node.
7. On-call caches the hot keys and throttles the noisy caller, and the team later changes the key design.

**Key terms.** Shard: One slice of a database held on its own server. Hot key: A key that receives far more requests than others. Salting: Adding a random or hashed suffix to a key to spread it over several shards.

**What you see.** Overall database and cache capacity looks fine, but one shard is at 100 percent and requests for the keys on it time out. Adding nodes does not help.

**Why it happens.** Sharding spreads data, not load. A skewed key (a huge merchant, a viral item, a sequential ID or timestamp prefix) sends a big share of requests to a single shard. Throughput is capped by that one node. Rebalancing moves data around but cannot split one key that is itself too hot.

**How to confirm it.** Per-shard CPU, requests and latency (look at max, not average). Top keys by request count. One partition throttled in managed stores like DynamoDB.

**Going deeper (advanced).** Sharding spreads data but not necessarily load. Watch the max per-shard CPU, request rate and latency, not the average, and list the top keys by request count. In managed stores one partition can be throttled while the table total is under its limit. Short-term fixes are caching the hot keys in front of the store, shedding or throttling the noisy caller and splitting the shard if supported. Long-term fixes are keys with high cardinality and even access, salting a hot key with a random or hashed suffix so writes spread and reads aggregate, and write buffers or queues for counters. A partial fix rebalances data and leaves the single hot key.

**Fix now.** Cache the hot keys in front of the store. Throttle or shed the noisy caller. Split the hot shard if the platform supports it.

**Fix for good.** Choose shard keys with high cardinality and even access. Add a random or hashed suffix (salting) to spread writes for a hot key, and aggregate on read. Use a write-behind buffer or a queue for counters. Monitor skew as a metric. Plan for the largest customers separately.

**Trade-offs.** Salting makes reads more complex (scatter and gather). Caching hot keys adds staleness.

> **Say it in an interview.** Averages hide hot shards. I watch the max per-shard load, pick keys for even access, and salt or cache the few keys that are too hot for one node.

<a id="batch-job-starves-oltp"></a>
### A nightly batch job starves the live database

*Runnable.* Failure: A heavy report job runs against the primary at peak. Fix: Run it on a replica with resource limits, off peak.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A scheduled report or backfill at a busy time. | Everything shared one database with no workload isolation, and no one owned the cron schedule. | A cron job is production traffic. Give it limits, an owner and a place that is not the primary. |

**In plain words.** A database serves customers, and a nightly job also reads huge amounts of it to build reports. Both share the same machine. It is like a shop doing a full stock count while customers are still trying to buy. The job grabs disk, CPU and memory, so customer queries slow down and some time out. When the job ends, things go back to normal.

**Step by step.**

1. A scheduled report starts at a busy hour.
2. It runs a huge scan on the same database that serves customers.
3. Disk reads rise and the memory cache fills with data from the scan.
4. Customer queries that were fast now wait for CPU and disk.
5. Connections pile up as each request takes longer.
6. Timeouts and errors increase and the app looks broken.
7. The job eventually finishes, or someone stops it.
8. Latency returns to normal until the next scheduled run.

**Key terms.** OLTP: Online transaction processing, the many small queries from live users. Buffer cache: Memory where the database keeps recently used data. Read replica: A copy of the database used for reads. Keyset pagination: Paging by the last seen key instead of by offset, which stays fast.

**What you see.** Every night, or every hour on the hour, latency climbs and a share of requests fail. It clears itself after a while. People blame the network.

**Why it happens.** A scheduled job scans big tables on the same database that serves customer traffic. It competes for CPU, I/O and buffer cache. Interactive queries slow down, connections pile up and timeouts start. The job is slow too, so the overlap is long.

**How to confirm it.** Failures line up with a cron schedule. Active sessions show the same long-running query. Disk I/O and buffer cache hit rate shift when the job starts. Query logs identify the job user.

**Going deeper (advanced).** The signature is a failure pattern that follows a schedule. Check active sessions for a long-running statement from one role, disk throughput, cache hit rate and lock waits. Heavy reads on a primary can also delay vacuum and increase replication lag. Move analytics to a replica or warehouse, and give the job its own role with a statement timeout and resource limits. Chunk work with keyset pagination rather than OFFSET so each batch is cheap and can be paused. Add sleeps between batches and alert on overruns. A partial fix is moving the schedule. A full fix isolates the workload so it cannot hurt customers at any hour.

**Fix now.** Pause or kill the job. Re-run it later with a smaller batch size. Throttle it with sleeps between batches.

**Fix for good.** Run analytics on a read replica or a warehouse. Give the job its own database role with resource limits and a statement timeout. Chunk the work with keyset pagination. Schedule outside peak and alert on jobs that overrun.

**Trade-offs.** Replicas lag, so reports may be a little stale. A separate warehouse adds a pipeline to maintain. Throttling makes the job slower, which is usually fine.

> **Say it in an interview.** Batch and interactive workloads need isolation. I move heavy jobs off the primary, limit them with roles and timeouts, and chunk the work so they cannot hurt customers.

<a id="long-transaction-bloat"></a>
### One forgotten transaction bloats the database

*Runnable.* Failure: A forgotten transaction bloats the tables. Fix: Idle-in-transaction timeout and vacuum.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A client that opened a transaction and never finished it. | No limit on transaction age and no alert, so the problem grew quietly for weeks. | Slow leaks need alerts on the leak, not on the symptoms. |

**In plain words.** Many databases keep old versions of rows for a while so that readers see a steady view. A cleanup process removes old versions when nobody needs them anymore. If one transaction stays open for days, the cleanup cannot remove anything newer than it. It is like a librarian who can never throw out old magazines because one reader might still want them. Tables grow and get slower.

**Step by step.**

1. An application opens a transaction and never finishes it, so the session sits idle in transaction.
2. Normal updates and deletes keep creating old row versions.
3. Cleanup runs but cannot remove versions that the old transaction might still see.
4. Dead rows pile up and tables and indexes grow.
5. Queries have to scan more pages and become slower week by week.
6. Disk usage keeps rising even though live data is not growing.
7. An engineer finds the oldest transaction by its start time.
8. The transaction is ended, cleanup runs, and growth stops, but the space may need a rebuild.

**Key terms.** MVCC: Multi-version concurrency control, which keeps old row versions so readers do not block writers. Vacuum: The process that clears dead row versions and frees space for reuse. Bloat: Wasted space in tables and indexes from dead rows. Idle in transaction: A session that began a transaction and is waiting without doing work.

**What you see.** Disk usage keeps growing, queries get slower week by week, and vacuum seems to run without freeing space. One session has been idle in transaction for days.

**Why it happens.** In databases with MVCC, old row versions can only be removed once no transaction might still need them. A long-running or idle transaction holds that cleanup back. Dead rows pile up, tables and indexes bloat and scans get slower.

**How to confirm it.** A query on active sessions ordered by transaction start time. Dead tuple counts rising. Autovacuum running often with little effect. Table size far larger than live data.

**Going deeper (advanced).** In PostgreSQL, the oldest transaction snapshot sets the horizon for vacuum, and replication slots or prepared transactions can hold it back too. Look at pg_stat_activity ordered by transaction start, dead tuple counts in table statistics and vacuum activity. Idle in transaction timeouts and statement timeouts stop the leak at its source, and a separate role with other limits serves legitimate long jobs. Vacuum marks space as reusable but does not usually return it to the operating system, so severe bloat needs an online rebuild with the right tool. Alert on the age of the oldest transaction. A partial fix is a single vacuum. A full fix removes what holds the horizon back.

**Fix now.** Find and end the old transaction. Run a vacuum. For severe bloat, rebuild the table or index online with the safe tooling for your database.

**Fix for good.** Set idle-in-transaction and statement timeouts. Alert on the age of the oldest transaction. Tune autovacuum for hot tables. Make sure application code does not keep transactions open while doing slow work.

**Trade-offs.** Timeouts can kill legitimate long jobs, so give those jobs their own role with different limits. Aggressive autovacuum uses I/O.

> **Say it in an interview.** The oldest open transaction decides how much garbage the database can collect. I alert on its age and enforce timeouts so no client can hold the system hostage.

<a id="int-id-overflow"></a>
### An auto-increment ID runs out of numbers

*Runnable.* Failure: Inserts fail because the ID type ran out. Fix: Online migration to 64-bit IDs.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The sequence passes the maximum value of its type. | A type chosen years ago for a smaller system, with no monitoring of how close it was getting. | Every counter has a ceiling. Put the date on a calendar. |

**In plain words.** Many tables give each new row the next number, like a ticket machine. A common number type can only count up to about 2.1 billion. Years ago that looked like plenty. When the counter hits the limit, no new rows can be added and inserts fail. Changing the type on a huge table is slow, so the repair feels urgent.

**Step by step.**

1. A table is created years ago with a 32-bit integer ID column.
2. The table grows steadily and nobody tracks how close the ID is to the limit.
3. The sequence passes about 2.1 billion.
4. The next insert fails with a value out of range error.
5. Everything that writes to that table starts to fail while the rest of the system works.
6. Changing the column type needs a rewrite that can lock the table for hours.
7. Engineers use a short bridge if one exists and start an online migration.
8. The new column is filled in batches, then reads and writes are switched over.

**Key terms.** Sequence: A database object that hands out the next number. Primary key: A column that uniquely identifies each row. Expand and contract: A migration style that adds the new thing, moves traffic, then removes the old thing. Backfill: Copying old data into a new column or table in the background.

**What you see.** Inserts suddenly start failing on one table with a value out of range error. Everything else works. The table has been growing for years and nobody planned for this day.

**Why it happens.** A 32-bit signed integer ends at about 2.1 billion. A busy table with a serial or auto-increment column can reach that number. The next insert fails, and changing the type on a huge table needs a rewrite that can lock it for hours.

**How to confirm it.** Compare the current maximum ID to the type limit for every table and sequence. Growth rate per day to predict the date. Insert errors on a single table.

**Going deeper (advanced).** Check every sequence and every integer primary key and foreign key, since a referencing column may be smaller than the one it points to. Compute the growth rate to predict the date and alert at set percentages of the range. A direct ALTER of the type rewrites the table and takes a strong lock in many engines, so use expand and contract. Add a new bigint column, backfill in batches, keep it in sync with a trigger or application writes, switch reads, then drop the old one. A bridge such as using the negative range works only if clients accept negative IDs. A partial fix delays the date. A full fix removes the ceiling.

**Fix now.** As a short bridge, if the column is signed and clients accept negative IDs, move the sequence into the negative range. Otherwise start the online migration to a bigger type right away.

**Fix for good.** Use 64-bit IDs for new tables. Alert at 50 and 80 percent of the range. Migrate with expand and contract: add a new column, backfill in batches, switch reads and writes, then drop the old one.

**Trade-offs.** Bigger IDs use more space in tables, indexes and foreign keys. The cost is small compared with a forced emergency migration.

> **Say it in an interview.** Capacity includes the limits of data types. I scan for sequences approaching their limit and migrate early using expand and contract.

<a id="n-plus-one"></a>
### A page makes one query to list and one per row

*Runnable.* Failure: A page runs one query per row. Fix: Batch with a join or eager loading.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A customer with a lot more data than anything in the test set. | Tests and staging used tiny data, and nothing measured work per request. | Performance bugs need production-shaped data to show up. |

**In plain words.** To show a list, code often asks the database for the list once and then asks again for details of each item. For 10 items that is 11 questions, which is fine. For 5000 items that is 5001 questions. Each question has travel time, so the page becomes very slow. It is like going to the shop once for each item on your shopping list.

**Step by step.**

1. A page loads a list of items with one query.
2. The code loops over the items and runs one more query for each, often hidden behind an object property.
3. With the small data set in development this is 11 queries and it feels fast.
4. A customer with thousands of rows opens the page in production.
5. Thousands of small queries run for one request.
6. Network round trips and connection use add up and latency grows with data size.
7. The database shows huge call counts for one cheap statement.
8. Eager loading or a join turns it into two or three queries and the page is fast again.

**Key terms.** N plus one: One query for a list plus one extra query per item. ORM: A library that maps database rows to objects in code. Eager loading: Fetching related data in advance in a few queries. Round trip: One request to the database and its response.

**What you see.** A page is fast in development and slow in production. Latency grows with the size of the customer's data. The database shows thousands of tiny identical queries per request.

**Why it happens.** Code loads a list, then loops and runs a query per item, often hidden behind an ORM property. With 10 rows that is 11 queries. With 5000 rows it is 5001. Network round trips dominate the time and the database does a lot of small work.

**How to confirm it.** A trace showing many repeated spans for the same query. Query count per request in APM. A statement with huge call counts and low time each.

**Going deeper (advanced).** The cost is round trips and per-query overhead, so each query being fast does not help. Look in traces for repeated identical spans and in pg_stat_statements or the equivalent for a statement with very high calls and low mean time. Fix with joins, batched loading by a list of keys, or eager loading in the ORM, and always paginate lists. Watch out for the opposite problem, since a large join can return duplicated rows and fetch columns that are not needed. Tests that count queries per request catch regressions, as do development tools that show the count. A partial fix is a cache. A full fix changes the access pattern and measures work per request.

**Fix now.** Add eager loading or a join for that endpoint. Add a limit and pagination.

**Fix for good.** Use batch loading or joins by default. Add query count assertions in tests for key endpoints. Show query counts in development. Cache stable lookups. Paginate everything that is a list.

**Trade-offs.** Big joins can be slow too, and eager loading can fetch more than needed. Measure and pick the right shape for each endpoint.

> **Say it in an interview.** I look at queries per request, not only query time. N plus one hides in code that looks innocent, so I add tests that count queries.

---

## Cache

<a id="cache-stampede"></a>
### Cache stampede after a flush or restart

*Runnable.* Failure: The cache is flushed (deploy, restart or failover). Fix: Request coalescing and stale-while-revalidate.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A cache restart, flush or mass expiry. | The database was sized for the warm-cache load and many requests miss the same key together. | A cache hides the real load. Coalesce misses, add jitter and test with a cold cache. |

**In plain words.** A cache keeps answers close by so the database does not have to work them out each time. If the cache is emptied or many entries expire together, every request goes to the database at once. Many of them ask the same question. It is like a library that loses its shelf of popular books and all readers walk to the archive at the same time.

**Step by step.**

1. A cache node restarts or a batch of keys with the same lifetime expires together.
2. Every request is now a cache miss and goes to the database.
3. Many requests ask for the same popular key and each one computes the value separately.
4. Database load jumps several times above normal and its latency rises.
5. Slower refills mean more requests pile up for the same keys.
6. Latency rises everywhere and some requests time out.
7. If the database survives, the cache slowly warms and hit rate recovers.
8. If it does not survive, the whole app goes down until load is cut.

**Key terms.** Cache hit ratio: The share of requests answered from the cache. TTL: Time to live. How long a cached value is kept before it expires. Single flight: Letting only one request fetch a missing value while others wait for it. Thundering herd: Many clients acting at the same moment and overloading something.

**What you see.** Right after a cache restart or a mass expiry, database load jumps several times above normal. Latency rises everywhere. The cache then slowly warms and things recover, unless the database falls over first.

**Why it happens.** With a cold cache every request is a miss. If many requests ask for the same key at the same moment they all go to the database, and all compute the same value (the thundering herd). The database slows down, so each refill takes longer, so more concurrent requests pile up for the same key. Same-TTL keys also expire together and cause a repeat every TTL.

**How to confirm it.** Cache hit ratio drops to near zero. Database queries per second and CPU spike. Many identical queries at the same time. Latency of cache-miss paths rises.

**Going deeper (advanced).** Watch cache hit ratio, database queries per second and the number of identical concurrent queries. Request coalescing (single flight) makes one request fetch while the others wait, stale-while-revalidate serves the old value during refresh, and random jitter on TTLs prevents synchronized expiry. Warm the hottest keys before shifting traffic to a fresh cache. Across many nodes, single flight needs a shared lock or a lease, otherwise each node still sends one request. A partial fix is jitter only. A good fix also protects the database with a concurrency limit, and tests with a cold cache on purpose.

**Fix now.** Rate limit or shed to protect the database. Warm the hottest keys. Serve stale data.

**Fix for good.** Request coalescing (single flight): one fetch per key and everyone else waits for it. Stale-while-revalidate: serve the old value while one request refreshes. Add random jitter to TTLs so keys do not expire together. Use a warm-up job before shifting traffic to a new cache. Make the cache highly available (replicas) so a single node loss is not a flush. Size the database for the cold-cache load or protect it with a limit.

**Trade-offs.** Serving stale data needs the product to accept staleness. Single flight adds a small wait for followers and a lock to manage across nodes.

> **Say it in an interview.** A cache hides the real load on the database. If it vanishes, the database sees the full load, multiplied by duplicate misses. I use single flight, stale-while-revalidate, TTL jitter and warm-up, and I load test with a cold cache.

<a id="cache-hard-dependency"></a>
### The cache is a hard dependency, and it has a hot key

*Runnable.* Failure: The cache gets slow (700 ms per call). Fix: Fail open with a short timeout and protect the database with single flight.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The cache becomes slow or unavailable. | Cache errors are treated as request errors and timeouts are longer than the call they save. | A cache must be a soft dependency: short timeout, fail open, and protect the source. |

**In plain words.** A cache is meant to be an extra speed-up. If the code treats a cache error as a fatal error, a slow or dead cache stops the whole service, even though the real data is safe in the database. Another problem is a hot key, one very popular item that always lands on the same cache server. Adding more servers does not help, because that one item still lives on a single server.

**Step by step.**

1. A cache node becomes slow or goes down.
2. The app waits on the cache with a timeout longer than the database call it was meant to save.
3. Threads pile up waiting for the cache and requests start to time out.
4. Cache errors are returned to users as request errors, so the API fails.
5. Meanwhile one very popular key keeps one shard at 100 percent CPU while others sit idle.
6. Large values and slow commands block that single-threaded server further.
7. Operators bypass the cache or add a local copy and the API recovers.

**Key terms.** Hard dependency: Something the service cannot work without. Fail open: Continue without the failed helper instead of returning an error. Hot key: A single key that gets far more traffic than others. Circuit breaker: A switch that stops calling a failing service for a while.

**What you see.** A Redis node is slow or down and the whole API fails, even though the data is still safe in the database. Or one key (a popular rate table) pins one shard at 100 percent CPU while others are idle.

**Why it happens.** Code that treats a cache error as a request error turns an optional speed-up into a critical dependency. Timeouts to the cache are often far longer than the database call they were meant to save. A hot key lives on one shard, so adding shards does not spread the load. Large values and slow commands (KEYS, big hashes) block a single-threaded Redis.

**How to confirm it.** Errors correlate with cache latency. Per-shard CPU imbalance. Redis slowlog. Commands per key (hot key detection). Client timeouts.

**Going deeper (advanced).** Fail open. Give cache calls a timeout of tens of milliseconds, wrap them in a circuit breaker and let the request continue to the source on error. Redis executes commands on one thread per shard, so one slow command such as KEYS or a huge hash blocks everything on that shard, which shows in the slowlog and latency monitoring. Find hot keys with per-key command stats or sampling, then replicate them with key suffixes or hold a short in-process copy. Note that failing open moves load to the database, so combine it with stampede protection. A partial fix is more shards, which does not spread a single hot key.

**Fix now.** Bypass the cache with a short timeout and fall back to the source. Add a local in-process cache for the hot key.

**Fix for good.** Fail open: the cache gets an aggressive timeout (tens of milliseconds) and a circuit breaker, and the request continues without it. Replicate hot keys (key suffixes, or a short local cache in each pod). Avoid big values and O(n) commands. Make cache nodes replicated with automatic failover. Document each cache as soft or hard.

**Trade-offs.** Failing open sends more load to the database, so it needs protection (see stampede). A local cache can serve slightly stale values.

> **Say it in an interview.** A cache should be a soft dependency. Short timeout, breaker and fallback, and I test by killing it on purpose. Hot keys need replication or a local cache, not more shards.

<a id="hot-key-cache"></a>
### One viral item melts a single cache shard

*Runnable.* Failure: One key gets a large share of all reads. Fix: Add a small in-process cache and replicate or salt the hot key.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A promotion, news event or viral link sends many reads to one object. | Capacity planning assumed even access. Real traffic follows a power law. | Averages hide hot spots. Always look at the busiest node, not the mean. |

**In plain words.** A cache is a fast memory that holds popular data so the database is not asked every time. A big cache is split over many machines and each key lives on one of them. If one item suddenly becomes very popular, the one machine that holds it takes all the requests. It is like one checkout lane in a store getting the whole queue while other lanes stand empty.

**Step by step.**

1. A promotion or a viral link makes one item very popular.
2. Requests for that key rise sharply.
3. All of them go to the one cache node that owns the key.
4. That node reaches 100 percent CPU and its network link fills.
5. Requests for that node, including other keys on it, begin to time out.
6. Averages across the cluster still look healthy, so dashboards say little.
7. Adding more nodes does not help because the key still lives on one node.
8. The team adds a local cache or copies of the key and load spreads out.

**Key terms.** Hot key: A single cache key that receives a very large share of traffic. Shard: One part of a data set that lives on its own node. TTL: Time to live, how long a cached value is kept before it expires. Request coalescing: Combining many identical requests into one call to the source.

**What you see.** Average cache and database metrics look fine. One cache node is at 100 percent CPU and its network is saturated. A slice of requests time out. It started with a promotion or a viral link.

**Why it happens.** A cache cluster spreads keys across nodes by hash. That spreads keys, not traffic. If one key receives a large share of reads, the node that owns it takes all of that load, and adding nodes does not help because the key still lives on one node.

**How to confirm it.** Per-node CPU and bytes out are very uneven. A top-keys report or sampled key access shows one key far ahead. Errors correlate with one shard, not with all of them.

**Going deeper (advanced).** Consistent hashing balances key count and says nothing about access frequency. Look at per-node CPU, bytes out and command rate, then sample key access, for example with the cache's built-in hot key tooling or a proxy that counts by key. In-process caching with a short TTL and request coalescing cut load on the shared cache a lot. Key salting spreads reads over several copies, but writes and invalidation must touch every copy, so the copy count should stay small. For public content a CDN is the better layer. A partial fix adds nodes. A full fix handles skew in design, detection and load tests.

**Fix now.** Put a short TTL in-process cache in front of the shared cache for that key. Or copy the key under several names and read a random one.

**Fix for good.** Detect hot keys automatically and promote them to a local cache. Use key salting for known hot objects. Consider request coalescing and CDN caching for public content. Load test with a skewed key distribution.

**Trade-offs.** Local caches can serve stale data for a few seconds and use more memory. Salted keys make invalidation harder because you must clear every copy.

> **Say it in an interview.** Cache scaling is about traffic distribution, not key distribution. I look at per-node load, add local caching for hot keys, and test with skewed access patterns.

<a id="negative-cache-outage"></a>
### A temporary error gets cached as a permanent miss

*Runnable.* Failure: A transient error is cached as a miss. Fix: Never cache transient errors, short TTL for real not-found.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A short outage of the data source. | The cache layer treated every response the same, including errors. | Caches preserve mistakes as faithfully as they preserve answers. |

**In plain words.** A cache stores answers to save work. Some caches also remember failures and empty answers, so a broken source is not asked again and again. That is fine for a real not found. But if the cache stores a temporary error and keeps it for an hour, the problem lasts long after the source is fixed. It is like writing the shop is closed on a sign during lunch and forgetting to remove it.

**Step by step.**

1. A data source has a brief outage of a few minutes.
2. Requests fail or return empty results during that time.
3. The cache stores the failed or empty responses with a normal long TTL.
4. The source recovers and works again.
5. The cache keeps serving the stored failures to users.
6. Users see not found or empty results for up to an hour.
7. Engineers check the source and it looks healthy.
8. A purge of the affected keys fixes it at once.

**Key terms.** Negative caching: Storing a not found or error result in a cache. TTL: How long a cached item is kept. Purge: Removing items from a cache on purpose. Serve stale: Returning an old cached value when the source is failing.

**What you see.** A dependency has a brief outage. It recovers in minutes, but users keep seeing not found or empty results for an hour. Purging the cache fixes it immediately.

**Why it happens.** Some caches also store failures or empty answers to protect the source. If the cache stores a timeout or a 404 caused by an outage, with a long TTL, the failure outlives the outage. DNS resolvers and CDNs do this too.

**How to confirm it.** Cached responses that are errors or empty bodies. A fix on the source that does not change user results until a purge. Cache keys with surprising TTLs on error responses.

**Going deeper (advanced).** Look at what is actually stored for the bad keys, such as status codes and body size, and compare their TTL to normal ones. Never cache transient errors such as timeouts and 5xx. Cache a true not found for a short time and mark it, because a cached miss protects the source from repeated lookups. HTTP caches follow the caching headers, and some caches apply default lifetimes to error status codes, so set the headers on errors explicitly. DNS has the same idea with negative caching. Serving stale good data during an outage, with a limit, is better than caching a failure. A partial fix is a purge. A full fix changes what may be stored.

**Fix now.** Purge the affected keys or the whole prefix. Lower the TTL temporarily.

**Fix for good.** Never cache transient errors. Cache real not-found with a short TTL. Mark errors as not cacheable with the correct headers. Test the outage case and check what is stored.

**Trade-offs.** Not caching errors means a failing source takes more load, so pair it with a breaker or serve-stale-on-error for known good data.

> **Say it in an interview.** A cache must distinguish a real answer from a failure. I cache not-found briefly, never cache transient errors, and prefer serving stale good data during an outage.

<a id="cdn-vary-poisoning"></a>
### The CDN serves one user's response to another

*Runnable.* Failure: The CDN serves one user's page to another. Fix: Private or no-store for personal data and correct Vary.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new endpoint or header change that made a personalized response cacheable. | Caching defaults were permissive and the cache key did not match what the response depended on. | The cache key must include everything the response depends on. |

**In plain words.** A CDN is a network of servers that keep copies of pages near users. It decides whether two requests are the same by looking at the address and a few headers. If a page changes by user, for example by language or login, and the CDN does not know, it saves the first version and shows it to everyone. A person can then see another person's page, like a shared newspaper with someone's private letter printed in it.

**Step by step.**

1. A page or API response depends on a cookie or a header such as language.
2. The response does not say that it is private or that it varies.
3. The first user requests the page and the CDN stores the response.
4. Another user asks for the same URL.
5. The CDN sees a cache hit and returns the stored copy.
6. The second user sees the first user's language or personal data.
7. Support gets reports and engineers see the same URL with different bodies.
8. A purge and a private or no-store header stop the leak.

**Key terms.** CDN: A content delivery network that serves cached copies from servers near users. Cache key: The values used to decide if two requests share a cached response. Vary: An HTTP header that lists request headers that change the response. Cache-Control: An HTTP header that tells caches how to store a response.

**What you see.** Users see content in the wrong language or, worse, someone else's data. It only happens on cached pages and disappears after a purge.

**Why it happens.** A CDN caches by URL and a few headers. If a response depends on a cookie, an Authorization header or Accept-Language and the cache key does not include it, the first response is stored and shown to everyone. Missing Cache-Control or a wrong Vary header causes it.

**How to confirm it.** The same URL returns different bodies for different users. Responses with Set-Cookie or personal data that are cache hits. CDN logs showing a hit on authenticated paths.

**Going deeper (advanced).** The cache key must contain everything the response depends on. The Vary header tells caches which request headers change the response, but high cardinality headers make the hit rate poor. For personal data, Cache-Control private or no-store is the safer instruction, and shared caches must not store responses that carry credentials unless the response allows it. Check CDN logs for hits on authenticated paths and compare bodies for the same URL from two identities. Treat caching as opt-in per path, and keep personalised APIs on a separate path or host. A partial fix is a purge. A full fix sets correct headers and adds a two-user test.

**Fix now.** Purge and set Cache-Control private or no-store on personalized responses. Disable caching for the affected path at the CDN.

**Fix for good.** Treat caching as opt-in per path. Send private, no-store for anything user-specific. Set correct Vary headers. Add tests that request as two users and compare. Keep personalized APIs on a different hostname or path prefix.

**Trade-offs.** Less caching means more origin load. Cache only what is truly public, and use edge compute or tokens for personalization.

> **Say it in an interview.** A shared cache is a place where data leaks happen. I default to no-store for user data, set Vary carefully and test with two identities.

<a id="inventory-cache-staleness"></a>
### The site says in stock and the store says it is not

*Runnable.* Failure: The site shows stock that is already gone. Fix: Event updates, soft reservations and a safety buffer.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A promotion that concentrates demand on a few items. | A cache tuned for average browsing was used for a decision that needs near-real-time truth. | Decide how stale each piece of data may be, and write it down per use. |

**In plain words.** A website often keeps a copy of stock numbers in a fast cache so pages load quickly. The real stock changes all the time in stores and warehouses. If the copy is a few minutes old, the site may show an item as available when the last one was sold. During a promotion many people try to buy the same few items. Orders get cancelled and customers get upset.

**Step by step.**

1. A promotion starts and a popular item has 20 units left in the real system.
2. The website shows stock from a cache that updates every few minutes.
3. Hundreds of customers add the item to the cart and place orders.
4. The real stock reaches zero in under a minute, but the cache still says available.
5. The site accepts orders for items that no longer exist.
6. The warehouse cannot fill them and the shop cancels the orders.
7. Customers are angry, support tickets spike and the team adds reservations and safety buffers.

**Key terms.** Cache: A fast copy of data kept close to where it is read. TTL: Time to live, how long a cached item may be used. Reservation: Holding stock for a buyer for a short time. Eventual consistency: Copies of data agree after a delay, not instantly.

**What you see.** Customers order an item shown as available. The warehouse or store has none. Cancellations, apologies and support tickets spike, mostly on popular items during promotions.

**Why it happens.** Inventory changes every second in many places: stores, warehouses, returns and reservations. The website reads a cached copy that is minutes old. Under a rush, the cache lags further behind and many customers claim the same last items. Showing exact numbers is expensive, so every shortcut becomes a business error.

**How to confirm it.** Cancellation rate by reason. Cache age and update lag for inventory data. Orders for items whose real stock hit zero earlier. Spikes tied to promotions.

**Going deeper (advanced).** Freshness is a business decision per use. Browsing can tolerate stale data, but the commit step needs authoritative stock. Reserve stock at add-to-cart or checkout with an expiry, and make the final decrement atomic in the source of truth. Update the cache from change events and measure the lag between source change and cache update. Show a low stock label or a range for hot items and keep a safety buffer. Track cancellations by reason as a reliability signal. A shorter cache TTL is a partial fix, because it raises load on the source and still leaves a race between read and purchase.

**Fix now.** Show conservative availability for hot items. Reserve stock at checkout. Pause the promotion on items that are nearly out.

**Fix for good.** Use event driven updates so the cache follows the source. Soft reservations at add-to-cart or checkout with expiry. Show ranges or a low stock label instead of exact counts. Keep a safety buffer for popular items. Reconcile stock regularly.

**Trade-offs.** Reservations hold stock that may never be bought. Safety buffers reduce sales slightly. Both beat canceling orders after a customer has been promised something.

> **Say it in an interview.** Cache freshness is a business decision. For hot inventory I use events, reservations and buffers, and I measure cancellation rate as a reliability signal.

<a id="promo-price-inconsistency"></a>
### Customers see three different prices for the same item

*Runnable.* Failure: Three layers show three prices. Fix: One pricing service with versioned snapshots.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A price or promotion change that propagates unevenly. | Pricing logic and caches were duplicated across services with no one owning consistency. | Every copy of a business rule is a chance for disagreement. |

**In plain words.** The price of a product can be stored and calculated in many places. The catalog, search, cart and checkout may each keep their own copy. When the price changes, each copy updates at a different time. A customer may see one price on the page, another in the cart and a third at checkout. That makes people lose trust and creates finance problems.

**Step by step.**

1. A new price and a promotion are loaded into the pricing system.
2. The product page cache updates within a minute and shows the new price.
3. The cart service holds an older price for ten minutes because of its cache time.
4. The checkout service applies the promotion rules itself and gets a third number.
5. A customer sees three different prices for the same item in one session.
6. Support and finance get calls about overcharges and refunds.
7. Engineers flush caches, make checkout the source of truth and plan a single pricing service.

**Key terms.** Source of truth: The one system whose data is treated as correct. Cache invalidation: Removing or updating cached data when the original changes. Snapshot: A saved, versioned copy of data at a point in time. Consistency check: A job that compares copies of data and reports differences.

**What you see.** A price change goes live. The product page shows the new price, the cart shows the old one and checkout charges a third. Support and finance both get angry calls.

**Why it happens.** Price is computed and cached in several places: catalog, search results, cart, checkout and promotion engines. Each has its own TTL and its own copy of the rules. A change does not reach all of them at the same moment, and some caches are keyed so that they miss the update.

**How to confirm it.** Compare the price returned by each service for a sample of items. Cache ages and invalidation lag per layer. Complaints that cluster right after price or promo loads.

**Going deeper (advanced).** Each copy of a business rule is a chance for disagreement, so own pricing in one service and have other services reference a versioned price snapshot. The cart should store the snapshot ID, and checkout should validate it and say clearly when a price has changed. Invalidate caches by event and not only by time. Run a sampling check that asks each layer for the price of a set of items and alerts when they differ. Schedule promotion changes with an overlap window so that in-flight carts stay valid. Shortening TTLs is a partial fix because it narrows the window without removing duplicated rules.

**Fix now.** Flush or shorten TTLs on price caches. Make checkout the source of truth and show a clear message when the price changes.

**Fix for good.** One pricing service as the source of truth. Versioned price snapshots that the cart and checkout reference. Invalidation by event. A consistency check that samples prices across layers and alerts on disagreement. Schedule promo changes with a safe overlap period.

**Trade-offs.** A single pricing service is a critical dependency, so it needs high availability and good caching of its own. Versioned snapshots add complexity but make disputes easy to resolve.

> **Say it in an interview.** Money data needs a single source of truth and a consistency monitor. I version prices, invalidate by event and sample across layers to catch drift early.

---

## Threads and dependencies

<a id="thread-exhaustion"></a>
### One slow carrier takes down every carrier

*Runnable.* Failure: One third-party API starts taking 10 seconds. Fix: Bulkheads (separate pools) plus tight timeouts.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| One dependency becomes slow, not down. | A shared thread pool with no per-dependency limit and long timeouts. Slowness consumes a shared resource. | Isolate dependencies with bulkheads, short timeouts and breakers. A slow dependency is worse than a dead one. |

**In plain words.** A server handles requests with a fixed set of workers called threads. If one outside service becomes slow, the workers that call it are stuck waiting. Soon all workers are waiting, and requests that never use that service have no worker to run on. It is like a shop where every cashier is stuck on the phone with one slow supplier, so no customer can be served.

**Step by step.**

1. One carrier API becomes slow, not down.
2. A call that took 150 ms now takes 10 seconds.
3. Each such call holds a thread about 65 times longer.
4. The shared thread pool fills with threads waiting on that carrier.
5. Requests for other carriers, and requests that call no carrier, wait for a free thread.
6. CPU stays low because threads are blocked on network reads, so pods look idle.
7. Latency rises across the whole API and timeouts appear.
8. Opening a circuit breaker or lowering timeouts frees threads and the other carriers recover.

**Key terms.** Thread pool: A fixed group of workers that handle requests. Bulkhead: A separate limited pool of resources per dependency, so one failure cannot use everything. Circuit breaker: A switch that stops calls to a failing dependency and fails fast instead. Little's law: A rule that the number of items in a system equals arrival rate times the time each stays.

**What you see.** One carrier API becomes slow, not down. Soon the whole API is slow, including requests for other carriers and requests that call no carrier. Pods look idle on CPU but nothing is served.

**Why it happens.** Threads are a shared resource. Little's law says threads in use equals request rate times time held. A call that normally holds a thread for 150 ms and now holds it for 10 seconds needs about 65 times more threads. The shared pool fills with threads waiting on the slow carrier. Every other request, even ones that never touch that carrier, waits for a free thread. CPU stays low because threads are blocked on I/O. A fast failure would have been better than a slow one.

**How to confirm it.** Thread pool active count at max, queue length growing. CPU low while latency is high. Outbound call latency to one destination spikes. Thread dumps show most threads in a socket read to the same host.

**Going deeper (advanced).** Little's law says concurrency equals arrival rate times time in system, so a 65-fold latency increase needs about 65 times the threads for the same rate, and a bounded pool saturates quickly. Evidence is a pool at max active count with a growing queue, low CPU, high latency, and thread dumps with most threads in a socket read to the same host. Bulkheads give each dependency its own bounded pool or semaphore. Timeouts must be shorter than the caller's deadline, and a breaker per dependency should fail fast with a clear error. Async I/O helps but does not remove the need for limits. A partial fix is a lower global timeout without bulkheads.

**Fix now.** Open the circuit for that carrier (fail fast with a clean 'carrier unavailable'). Lower timeouts. Restart does not help unless the carrier recovered.

**Fix for good.** Bulkheads: a separate, bounded pool (or semaphore) per dependency, so one carrier can use at most its share. Timeouts on every call, shorter than the caller's own deadline. Circuit breakers per carrier. Async or non-blocking I/O. Fallbacks like cached rates or 'try again later'. Deadline propagation. Per-dependency dashboards and alerts on saturation.

**Trade-offs.** Bulkheads waste some capacity (a quiet pool cannot lend threads). Tight timeouts cut off legitimately slow calls. Size from real latency percentiles.

> **Say it in an interview.** A carrier outage is the carrier's fault. A carrier outage that takes down other carriers is ours. I prevent it with a bulkhead per dependency, timeouts on every call, a breaker per carrier and a clean fast failure.

<a id="retry-storm"></a>
### A retry storm turns a blip into an outage

*Runnable.* Failure: A dependency gets slower and every client retries. Fix: Retry budget (cap extra load at 10 percent) with backoff.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A brief slowdown in a dependency. | Retries at several layers with no budget, no jitter and no deadline turn a blip into sustained overload. | Retries are a loan against capacity. Cap them, spread them and retry in one layer. |

**In plain words.** When a call fails, programs often try again. A few retries can hide a short glitch. But if the service is already struggling, every retry adds work to it, which makes more calls fail, which causes more retries. It is like many people redialling a busy phone line, which keeps the line busy. A 30 second slowdown can turn into a long outage.

**Step by step.**

1. A downstream service becomes slow for about 30 seconds.
2. Calls to it time out and each layer retries up to 3 times.
3. With three layers, one user request can turn into up to 27 calls.
4. Load on the struggling service rises to several times normal.
5. More calls fail, which causes even more retries.
6. All clients retry at the same moments, which creates waves of load.
7. The slowdown ends, but the retry traffic keeps the service saturated.
8. Operators disable retries and shed load, and only then does the system recover.

**Key terms.** Retry budget: A cap on how much extra traffic retries may add. Backoff: Waiting longer between each retry. Jitter: Random variation in wait time so clients do not retry together. Idempotent: Safe to repeat. Doing it twice has the same result as doing it once.

**What you see.** A downstream gets slow for 30 seconds. After it recovers, the system stays down. Request rate in the logs is 3 times the real user traffic.

**Why it happens.** Each failed call is retried, often by several layers. Three layers with three tries each means up to 27 calls for one user request. The retries add load to a system that is already struggling, which makes more calls fail, which causes more retries. This is positive feedback. Without jitter all clients retry at the same moments and create waves.

**How to confirm it.** Outbound request rate divided by inbound request rate climbing above 1. Spikes at regular intervals. Retry counters. The downstream sees more load during the incident than before it.

**Going deeper (advanced).** Retries multiply across layers, so total attempts equal the product of the attempts at each layer. Track the ratio of outbound to inbound requests and the retry counters, and a downstream that sees more load during the incident than before is a strong sign. Fixes are a retry at one layer only, a retry budget that caps retries to a share of the request rate, exponential backoff with full jitter, retries for idempotent and retriable errors only, and a deadline so retries stop when the caller has given up. Pair this with circuit breakers. A partial fix is jitter only, since the amplification from stacked layers remains.

**Fix now.** Disable retries or lower them on the hot path. Shed load. Open breakers. Wait for the queue to drain.

**Fix for good.** Retry in one layer only (usually the one closest to the user). Use a retry budget, for example retries may add at most 10 percent to the request rate. Exponential backoff with full jitter. Retry only idempotent and retriable errors (not 4xx). Use idempotency keys for writes. Pair with circuit breakers and deadlines so retries stop when the deadline is gone.

**Trade-offs.** Budgets mean some transient errors reach users. That is the price of stability. Retries are still right for rare, short blips when there is spare capacity.

> **Say it in an interview.** Retries are a loan against capacity. I cap them with a budget, add jitter, retry in one layer, and make writes idempotent. Otherwise they amplify the incident they were meant to hide.

<a id="timeout-budget"></a>
### Timeouts do not line up, so work is done for nobody

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A slow request that outlives its caller. | Timeouts were chosen per component with no end-to-end budget, and work is not cancelled when the client leaves. | Timeouts form a chain. Make each shorter than the one before and propagate deadlines. |

**In plain words.** A timeout is how long a program waits before giving up. In a chain of services, each step has its own timeout. If the outer step gives up after 30 seconds but the inner step keeps working for 45, the work is done for nobody. It is like cooking a meal after the guest has left. That wasted work still uses up capacity and may cause duplicates when the client tries again.

**Step by step.**

1. A request enters a chain of client, gateway, service and database, each with its own timeout.
2. The database is slow and the query has no timeout at all.
3. The client gives up after 30 seconds and shows an error.
4. The service keeps working and finishes at 45 seconds, for nobody.
5. That wasted work holds threads, connections and database time.
6. The client retries and now the old and new requests both run.
7. A write may happen twice, which creates duplicates.
8. Capacity looks full while goodput is low, until timeouts are lined up.

**Key terms.** Timeout: The longest time a caller will wait before giving up. Deadline propagation: Passing the time limit down to every service in a call chain. Goodput: The rate of useful work that still reaches a waiting caller. Idempotency key: A unique ID that lets a server recognise and ignore a repeated request.

**What you see.** Users get errors at 30 seconds, but the backend logs show the work finishing at 45 seconds. Capacity looks full while goodput is low. Duplicate orders appear after retries.

**Why it happens.** Each layer has its own timeout. If the client waits 30 seconds, the gateway 60, the service 120 and the database query has none, the client has long gone while the server is still working. That work is wasted and still uses threads, connections and database time. When the client retries, the old work and the new work both run, which can double-write.

**How to confirm it.** Compare timeouts layer by layer (client, CDN, load balancer, gateway, service, DB). Server-side durations above the client timeout. Requests that complete after the connection closed (499 in nginx).

**Going deeper (advanced).** Each downstream timeout must be smaller than its caller's remaining time, so build a budget from the outside in. Propagate a deadline in a header, check it before starting work and cancel when the client disconnects. Compare timeouts layer by layer and look at server-side durations that exceed the client timeout. Choose timeouts from latency percentiles, for example just above p99. A partial fix is lowering one timeout without checking the rest of the chain.

**Fix now.** Set a database statement timeout and a service timeout lower than the client's.

**Fix for good.** A timeout budget: each downstream timeout is smaller than its caller's remaining time. Propagate a deadline in a header and check it before doing work. Cancel work when the client disconnects. Make writes idempotent with keys so retries are safe.

**Trade-offs.** Tight timeouts will cut off some slow successes. Choose them from latency percentiles, for example just above p99.

> **Say it in an interview.** Timeouts form a chain, and each link must be shorter than the one before it. I propagate deadlines and make work cancellable so the system never does work no one is waiting for.

<a id="third-party-429"></a>
### The carrier rate limits you with 429s

*Runnable.* Failure: The carrier allows 40 calls per second and you send more. Fix: Client-side rate limiter, a queue and a rate cache.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Traffic growth or a burst of calls to a vendor. | No client-side rate limiting, caching or quota monitoring against a fixed vendor limit. | A vendor quota is a capacity limit. Smooth, cache and watch usage before the vendor tells you. |

**In plain words.** Many outside services limit how many calls you can make per second or per day. When you go over, they answer with a 429 error, which means too many requests. It is like a shop that only lets a few people in at a time. Here calls to a shipping carrier failed at busy hours even though the carrier itself was healthy.

**Step by step.**

1. Customer traffic grows, or a batch job starts, and calls to the carrier rise above the agreed quota.
2. The carrier begins answering some calls with 429 Too Many Requests, often with a Retry-After header.
3. Clients retry right away, so the number of calls grows and more of them are rejected.
4. Checkout shows missing shipping rates and label creation fails for a share of orders.
5. Errors follow the traffic curve, rising at peak and easing when it is quiet.
6. On-call pauses batch jobs, lowers concurrency and honours Retry-After, and the 429 rate falls.
7. The team adds a client-side limiter, a queue, caching and a quota alert.

**Key terms.** 429: The HTTP status code for too many requests. Token bucket: A rate limiter that allows calls only while it has tokens, refilled at a steady rate. Jitter: A small random delay added to retries so clients do not retry in sync. Quota: The number of calls a vendor allows in a time period.

**What you see.** Some shipping label and rate calls fail with 429 Too Many Requests at busy times. The carrier is up. Errors rise with traffic and fall when it is quiet.

**Why it happens.** Third parties set quotas per account, per second and per day. Your traffic grew, or a retry storm or a batch job pushed you over the limit. The server answers 429 and often asks you to slow down. If clients retry immediately, the 429s multiply.

**How to confirm it.** 429 count by destination and by endpoint. The Retry-After header. Calls per second to that vendor compared to the contract. Errors that match your busiest hours.

**Going deeper (advanced).** A vendor quota is a capacity limit you do not control, so enforce it on your side. Use a token bucket set a little under the contract limit, shared across all instances (a per-pod limiter multiplies the real rate by the pod count). Honour Retry-After, back off with jitter and cap retries so a rejection does not turn into a retry storm. Queue work that is not interactive and drain it at a steady rate. Cache safe results and collapse identical in-flight requests. A partial fix is a bigger quota with no limiter, which just moves the cliff.

**Fix now.** Reduce call rate: pause batch jobs, lower concurrency, honour Retry-After. Ask the vendor for a temporary higher limit.

**Fix for good.** Use a client-side rate limiter (token bucket) set a little under the vendor limit. Queue non-urgent calls and process them at a steady rate. Cache results that are safe to cache (rates for the same parcel). Collapse duplicate calls. Back off with jitter on 429. Track quota usage as a metric and alert at 80 percent. Negotiate quotas and have a second route or provider for critical paths.

**Trade-offs.** Queues add delay and limiters reject work, so decide which calls are interactive and which can wait.

> **Say it in an interview.** Quotas are a dependency's capacity limit. I limit and smooth on my side, cache what I can, honour Retry-After, and watch quota usage before the vendor shows me.

<a id="gc-pauses"></a>
### Garbage collection pauses look like network problems

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A traffic or allocation increase. | A heap and collector tuned for a different workload, and no GC pause metric. | Pause time is a metric. Size heap and CPU together and pick a low-pause collector. |

**In plain words.** Many programs manage memory with a garbage collector, which cleans up objects that are no longer needed. Sometimes it has to freeze the whole program for a moment while it works. This is called a pause. It is like a street sweeper that closes the road each time. Here those short freezes made health checks fail and looked like network trouble, though the network was fine.

**Step by step.**

1. Traffic or object creation rises and the heap fills faster.
2. The collector runs a stop-the-world pause and all request threads freeze for a second or two.
3. Requests in flight wait, and p99 latency jumps every few minutes.
4. The process cannot answer health checks during the pause, so the load balancer may take it out of the pool.
5. Load balancer logs show timeouts and the network team finds the network is clean.
6. The pod returns to the pool after the pause, and the pattern repeats.
7. The team reads GC logs, sees pauses line up with the spikes, and tunes the collector, heap and CPU.

**Key terms.** Garbage collection: Automatic cleanup of memory that a program no longer uses. Stop-the-world pause: A moment when all program threads freeze while the collector runs. p99 latency: The time within which 99 percent of requests finish.

**What you see.** Every few minutes p99 latency jumps for a second or two. Health checks flap. Load balancer logs show timeouts, and the network team says the network is fine.

**Why it happens.** A stop-the-world GC pause freezes all request threads. With a large heap and a lot of allocation, pauses grow. During a pause the process does not answer health checks, so it can be removed from the pool and then come back. Memory pressure and small CPU limits make collection slower.

**How to confirm it.** GC logs and pause times. Latency spikes that line up with GC events. Heap usage sawtooth. Allocation rate.

**Going deeper (advanced).** Periodic latency spikes with a clean network point at the runtime. Read GC logs for pause time and frequency, check heap occupancy after collection and allocation rate, and line these up with latency and health check failures. A larger heap can make some pauses longer, so size heap with the container memory limit and leave room for non-heap memory. Low CPU limits slow GC threads and throttling makes it worse, so check CPU throttling metrics. Collectors such as G1 or ZGC target short pauses at the cost of more CPU and memory. A partial fix adds heap with no pause metric and so cannot show whether it worked.

**Fix now.** Add CPU and check the heap size against the container limit. Restart the worst pods one at a time.

**Fix for good.** Pick a low-pause collector (G1 or ZGC for JVM) and tune the heap to the container limit. Reduce allocation (reuse buffers, avoid big temporary objects). Right-size CPU so GC threads can run. Make health checks tolerant of short pauses. Watch GC pause time as an SLI.

**Trade-offs.** Low-pause collectors use more CPU and memory. Smaller heaps collect faster and need more pods.

> **Say it in an interview.** When latency spikes are periodic and the network is clean, I look at GC. Pause time is a metric, and I size heap and CPU together.

---

## Queues and async

<a id="queue-lag"></a>
### Queue lag grows and CPU-based HPA does nothing

*Runnable.* Failure: Message rate triples. Fix: KEDA: scale consumers on queue lag.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A higher message rate than the consumers handle. | Consumers scale on CPU, which stays low for I/O-bound work. The real signal, backlog, is not used. | Scale async workers on lag. Pick the target from a freshness SLO. |

**In plain words.** A queue holds jobs until workers pick them up. If jobs arrive faster than workers finish them, the line grows and jobs are delayed by minutes and then hours. Autoscaling on CPU does not notice, because workers spend most of their time waiting on other services, not computing. It is like a checkout where the cashiers look relaxed while the queue goes out the door.

**Step by step.**

1. The rate of incoming messages becomes higher than the workers can process.
2. Workers spend their time waiting on databases and APIs, so CPU stays low.
3. The CPU-based autoscaler sees nothing to do and keeps the same number of workers.
4. Queue depth and the age of the oldest message begin to climb.
5. Labels, webhooks and tracking updates arrive minutes late, then hours late.
6. Customers and support notice before any alert fires.
7. Someone scales the workers by hand after checking the downstream can take it.
8. The backlog drains, and the team sets scaling on queue length or age.

**Key terms.** Queue depth: The number of messages waiting to be processed. Consumer lag: How far behind the consumers are, in messages or time. KEDA: A Kubernetes add-on that scales workloads based on events such as queue length. Freshness SLO: A target for how recent processed data must be.

**What you see.** Labels, webhooks or tracking updates arrive late by minutes and then by hours. The queue depth graph climbs. The consumer deployment is not scaling and its CPU is low.

**Why it happens.** Consumers spend most of their time waiting on I/O (database, carrier APIs), so CPU stays low. A CPU-based HPA sees nothing to do. The real signal is the backlog (messages waiting) and the age of the oldest message. Without scaling on it the consumers never catch up. When the producer rate is higher than the consume rate, the lag grows without limit.

**How to confirm it.** Queue depth and age of the oldest message (SQS ApproximateAgeOfOldestMessage, Kafka consumer group lag). Consumer CPU low. Processing time per message. Produced rate versus consumed rate.

**Going deeper (advanced).** Scale on backlog or message age, not CPU. KEDA can scale a deployment from queue length, Kafka consumer lag, or a Prometheus metric, with min and max replicas and a cooldown. For partitioned logs the number of partitions caps the useful number of consumers. Alert on age, because depth alone hides slow messages. More consumers mean more load on the database or API behind them, so add concurrency limits. A partial fix is a higher fixed replica count, which is just guessing at the right number.

**Fix now.** Scale consumers by hand. Check that the downstream can take the extra load before you do.

**Fix for good.** Use KEDA to scale on queue length or lag (ScaledObject with an SQS, Kafka, RabbitMQ or Prometheus trigger), with min and max replicas and a cooldown. Set the target from the SLO: lag under N seconds. For Kafka remember the partition count caps useful consumers. Add an alert on message age. Protect the downstream with concurrency limits.

**Trade-offs.** Scaling consumers pushes more load to the database and APIs behind them. Cap max replicas and use rate limits. Scale-to-zero saves money and adds a cold-start delay.

> **Say it in an interview.** Scale async workers on lag, not CPU. KEDA turns queue depth into replicas. I choose the target from a freshness SLO, cap the max to protect downstreams, and alert on the age of the oldest message.

<a id="poison-message"></a>
### A poison message blocks a consumer forever

*Runnable.* Failure: One malformed message that always fails. Fix: Dead-letter queue after 3 attempts.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| One malformed or unprocessable message. | No dead-letter path or attempt limit, so one bad message consumes capacity forever. | Every queue needs a DLQ, an alarm on it and a way to redrive. |

**In plain words.** A poison message is a job that can never be processed, for example because its data is broken. The worker tries, fails, and the queue hands it out again. This repeats forever. In some queues, the bad message also blocks every message behind it. Imagine a parcel that jams the sorting machine every time, so the belt keeps stopping.

**Step by step.**

1. A malformed message enters the queue.
2. A consumer picks it up and fails, by crashing or by raising an error.
3. The message returns to the queue after the visibility timeout.
4. Another attempt starts, and the same failure happens again.
5. Each retry wastes a consumer, so fleet capacity drops.
6. In an ordered or partitioned queue, messages behind it wait too.
7. The queue grows slowly and the same message ID repeats in the logs.
8. Someone parks the message and, after a fix, replays it, and the queue moves again.

**Key terms.** Dead-letter queue: A side queue where messages go after failing too many times. Visibility timeout: The time a message is hidden from others while one consumer works on it. Head-of-line blocking: A stuck item at the front that stops everything behind it. Redrive: Sending messages from the dead-letter queue back for processing.

**What you see.** The queue grows slowly but steadily, one consumer keeps crashing or looping, and the same message ID appears in the logs again and again.

**Why it happens.** A message that always fails (bad schema, missing record, bug) is retried over and over. With visibility timeouts it returns to the queue after each failure and a consumer picks it up again, wasting that consumer each time. In ordered or partitioned queues it blocks every message behind it (head-of-line blocking). The fleet loses capacity to the stuck consumer, so the backlog grows.

**How to confirm it.** Receive count of the same message climbing. Repeated error with the same ID. One partition lagging while others are fine. DLQ is missing or empty while the main queue ages.

**Going deeper (advanced).** Look at the receive count for the same message ID and at lag on a single partition while others are healthy. The standard fix is a dead-letter queue with a limit on delivery attempts, backoff between retries, an alarm on DLQ depth and a redrive tool to replay messages after a fix. Validate input at the edge so bad messages are rejected early. Consumers should be idempotent, because redrive may repeat work. Head-of-line blocking in ordered streams means you may need to skip the offset after saving the payload. A partial fix is a DLQ with no alarm, which hides data loss instead of solving it.

**Fix now.** Move the bad message out by hand to a parking queue. Skip the offset for a stuck partition after saving the payload.

**Fix for good.** Dead-letter queue after N attempts (maxReceiveCount) with an alarm on DLQ depth. Retry with backoff before the DLQ. Validate messages at the edge. Keep a redrive tool to replay after a fix. Consumers must be idempotent. Include trace IDs so a message can be followed end to end.

**Trade-offs.** A DLQ can hide data loss if no one looks at it. Make the alarm page a human, and own the redrive.

> **Say it in an interview.** Every queue needs a DLQ, an alarm on it and a redrive path. Poison messages should cost three attempts, not a consumer.

<a id="duplicate-delivery"></a>
### At-least-once delivery creates duplicates

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A consumer crash, rebalance or timeout after processing. | At-least-once delivery was treated like exactly-once and handlers are not idempotent. | Assume every message can arrive twice. Use idempotency keys and an outbox. |

**In plain words.** Most queues promise that a message will be delivered at least once. That means sometimes it will be delivered twice. If a worker finishes the job but crashes before saying so, the queue sends the message again. Without care, a customer gets charged twice. The fix is to make each job safe to repeat, like a lift button that does nothing extra when pressed again.

**Step by step.**

1. A consumer receives a message to charge a customer.
2. It does the work and charges the card.
3. The pod is killed by a deploy before it acknowledges the message.
4. The queue sees no acknowledgement and makes the message visible again.
5. Another consumer picks it up and charges the card a second time.
6. The same thing can happen when processing takes longer than the visibility timeout.
7. Finance finds duplicate ledger entries and a customer complains.
8. A correction is made, and the handler is later changed to be idempotent.

**Key terms.** At-least-once: A delivery promise where a message arrives one or more times, never zero. Idempotency key: A unique ID that makes a repeated operation have no extra effect. Outbox pattern: Saving an event in the database with the data change, then publishing it afterwards. Acknowledgement: A message from the consumer saying it finished the job.

**What you see.** A customer is charged twice, a label is bought twice, or a webhook arrives three times. It happens during deploys and during broker hiccups.

**Why it happens.** Most queues guarantee at-least-once delivery. If a consumer processes a message and crashes before it acknowledges, the message comes back. Network retries and visibility timeouts that are shorter than the processing time do the same. Exactly-once processing across systems is not something you get for free.

**How to confirm it.** Same business key processed twice. Message receive count above one on successful messages. Duplicate rows or ledger entries. Spikes during rollouts and rebalances.

**Going deeper (advanced).** At-least-once delivery plus a crash between the side effect and the acknowledgement is enough to produce duplicates, and the same happens on rebalances and visibility timeouts that are shorter than processing time. Store an idempotency key per operation with a unique constraint so a repeat becomes a no-op, and return the same result for the same key. The outbox pattern writes the event in the same database transaction as the state change, which makes publishing atomic. Extend visibility with a heartbeat for long jobs. Test by killing consumers mid-message. A partial fix is only raising the visibility timeout, which narrows the window but does not close it.

**Fix now.** Reverse duplicates through a finance or ledger correction. Increase the visibility timeout above the processing time.

**Fix for good.** Idempotent consumers: an idempotency key per operation stored with a unique constraint, so a repeat is a no-op. Use the outbox pattern to publish events atomically with the database write. Return the same result for the same key on the API. Heartbeat or extend visibility for long work. Test by killing consumers mid-message.

**Trade-offs.** Idempotency storage needs a retention window and costs a lookup. For payments it is not optional.

> **Say it in an interview.** Assume every message can arrive twice. I design idempotent handlers with keys and unique constraints and use an outbox for atomic publishing.

<a id="no-backpressure"></a>
### No backpressure: the queue fills the disk or the memory

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A producer faster than consumers for a long time. | The queue had no size or age limit, and producers were never told to slow down. | A queue is a buffer, not a bottomless pit. Bound it, expire stale work and push back. |

**In plain words.** A queue is a buffer between a fast sender and a slower worker. If the buffer has no limit and the sender is always faster, it keeps growing until the disk or memory is full. Before that, the jobs at the front may be hours old and no longer useful. Backpressure means telling the sender to slow down. A bath with no overflow will flood the house.

**Step by step.**

1. A producer sends messages faster than consumers can process them.
2. The queue accepts everything, so the sender never sees an error.
3. Queue depth grows steadily for hours.
4. The oldest messages become hours old, for example stale tracking updates or expired rate quotes.
5. Processing those old messages is wasted work.
6. The broker runs low on disk or memory and raises alarms.
7. If the broker fails, all queued work and new work is at risk.
8. Operators pause the producers, drop stale messages and add consumers.

**Key terms.** Backpressure: A signal that tells a sender to slow down because the receiver is full. TTL: Time to live. After this time an unprocessed message is discarded. Producer and consumer: The producer sends messages. The consumer receives and processes them. Broker: The server that stores and delivers queue messages.

**What you see.** A producer is faster than consumers for hours. The broker runs out of disk or memory, or the oldest messages are hours old and no longer useful.

**Why it happens.** An unbounded queue turns an overload into a delay and then into a crash. Delay has a cost: stale tracking updates or expired rate quotes are worthless. Without a limit the system never says no, so producers never slow down.

**How to confirm it.** Queue depth and age trending up for a long time. Broker disk and memory alarms. Producers never see an error.

**Going deeper (advanced).** An unbounded queue hides overload as latency until a resource limit turns it into a crash. Monitor the age of the oldest message, queue depth trend, broker disk and memory, and the ratio of produce rate to consume rate. Bound the queue and choose a policy, which can be to block the producer, reject with a clear error such as 429, or drop the lowest priority. Set a TTL so stale messages expire and use separate queues by priority. Rate limit producers too. A partial fix is a bigger disk, which delays the failure and keeps the delay problem.

**Fix now.** Pause or throttle the producers. Drop or expire messages that are no longer useful. Add consumers if the downstream allows.

**Fix for good.** Bound the queue and push back: block, reject with 429, or drop the lowest priority. Set a TTL on messages that go stale. Separate queues by priority. Rate limit producers. Alert on age, not only depth. Monitor the producer-to-consumer rate ratio.

**Trade-offs.** Rejecting work needs clients that handle it. Dropping messages needs a conscious decision about what may be lost.

> **Say it in an interview.** A queue is a buffer, not a bottomless pit. I bound it, set message TTLs, separate priorities and make sure producers feel backpressure.

<a id="consumer-rebalance"></a>
### A consumer rebalance storm stops processing

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A rolling deploy or scale event in the consumer group. | Poll intervals and batch sizes do not match processing time, so slow members are kicked out repeatedly. | Rebalances stop the group. Use cooperative rebalancing, static membership and short poll work. |

**In plain words.** In a message system such as Kafka, a group of consumers shares the work of reading messages. Each consumer is given some partitions, which are slices of the stream. When someone joins or leaves, the slices are shared out again and everyone pauses. It is like a group of friends re-dividing chores whenever one steps out. Here the group kept doing that, so almost nothing got done.

**Step by step.**

1. A rolling deploy or a scale-up changes the members of the consumer group.
2. The group starts a rebalance and processing pauses while partitions are reassigned.
3. A consumer with a large batch takes too long between polls and exceeds its poll interval.
4. The broker treats it as dead and removes it, which triggers another rebalance.
5. Others resume slowly after each pause, so more of them miss their deadlines and get removed.
6. Throughput drops near zero and lag grows on all partitions even though all consumers are running.
7. On-call stops scaling and deploys, raises the poll interval or lowers the batch size, and the group settles.

**Key terms.** Consumer group: A set of consumers that share the partitions of a topic. Partition: One ordered slice of a topic that only one group member reads at a time. Rebalance: Reassigning partitions among group members, which pauses reading. Lag: How far behind the consumer is from the newest message.

**What you see.** A Kafka consumer group keeps rebalancing. Throughput drops to near zero. Lag grows even though all consumers are running.

**Why it happens.** When members join or leave a group, partitions are reassigned and processing pauses. A consumer that takes too long between polls is kicked out, which causes a rebalance, which makes others slow to resume, which causes more kicks. Rolling deploys and autoscaling can trigger repeated rebalances. Consumers beyond the partition count sit idle.

**How to confirm it.** Rebalance count and duration. Consumer logs showing 'member left' and 'max.poll.interval exceeded'. Lag climbing across all partitions at once.

**Going deeper (advanced).** Rebalances pause consumption, and the eager protocol revokes every partition each time. Cooperative incremental rebalancing moves only the partitions that must move, and static group membership lets a restarting member return without a rebalance within the session timeout. Check the rebalance rate and duration and logs about leaving the group or exceeding max.poll.interval.ms. The poll interval must exceed the time to process one batch, so cut max.poll.records or move work to a worker pool and keep poll calls frequent. Consumers beyond the partition count sit idle, so more pods will not help. A partial fix raises the interval but leaves slow batches.

**Fix now.** Stop scaling or deploying. Raise max.poll.interval.ms or reduce max.poll.records so a batch finishes in time.

**Fix for good.** Use cooperative incremental rebalancing and static group membership so a restart does not move partitions. Keep processing per poll short, or hand work to a worker pool. Size consumers to the partition count. Scale slowly with a long cooldown. Alert on rebalance rate.

**Trade-offs.** Static membership delays failure detection. Cooperative rebalancing needs recent clients.

> **Say it in an interview.** Rebalances are stop-the-world for the group. I use cooperative rebalancing and static membership, keep poll work short, and scale with a cooldown.

<a id="producer-flood"></a>
### A producer floods the queue and nothing pushes back

*Runnable.* Failure: A producer sends 6 times the normal message rate. Fix: Backpressure: bound the queue and throttle the producer.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A batch job or buggy client floods the queue. | No per-producer limits and no bound on the queue. | Bound queues, rate limit producers and give priorities their own lanes. |

**In plain words.** A queue holds messages until a consumer is ready to process them. It smooths out short bursts. But if a producer sends far more than consumers can handle, the queue just grows. It is like a post office that keeps accepting parcels when the sorters can only handle so many an hour. Here one flood delayed all the normal and urgent work stuck behind it.

**Step by step.**

1. A batch job or buggy client starts publishing millions of messages.
2. Consumers process at a fixed rate that is much lower than the incoming rate.
3. Queue depth grows rapidly and the oldest message becomes hours old.
4. Normal and urgent messages sit behind the flood in the same queue.
5. Customers see delayed emails, jobs or updates, though nothing appears broken.
6. The broker may run low on memory or disk as the backlog grows.
7. On-call throttles the producer, moves the flood to a low-priority queue and purges messages that no longer matter.

**Key terms.** Backpressure: A signal that tells producers to slow down because consumers cannot keep up. Queue depth: The number of messages waiting in a queue. TTL: Time to live, how long a message stays valid before it is dropped.

**What you see.** A batch job or a buggy client sends millions of messages. Queue depth explodes, the oldest message is hours old, and normal work waits behind the flood.

**Why it happens.** Without a bound on the queue the producer never feels the consumer's limits. Consumers have a fixed rate, so the backlog only grows. Everything behind the flood waits, including urgent messages. Memory or disk on the broker may run out.

**How to confirm it.** Produced rate versus consumed rate. Queue depth and age of the oldest message growing steadily. A single producer or tenant responsible for most messages.

**Going deeper (advanced).** An unbounded queue hides overload until it becomes a delay problem or a broker resource problem. Compare produced rate with consumed rate and track queue depth and the age of the oldest message, since age maps directly to customer delay. Apply backpressure, by blocking the producer, returning 429 or dropping the lowest priority work. Add per-producer and per-tenant quotas, separate queues by priority so urgent work has its own lane, and set TTLs on messages that go stale. Be careful when purging, since some messages must not be lost and need an explicit rule. A partial fix adds consumers, which just moves the point of failure to the database or another dependency downstream.

**Fix now.** Pause or throttle the producer. Move the flood to a separate low-priority queue. Purge messages that are no longer useful.

**Fix for good.** Bound queues and apply backpressure: block the producer, return 429, or drop the lowest priority. Per-producer rate limits and quotas. Separate queues by priority and by tenant. TTLs on messages that go stale. Alert on age, not only depth.

**Trade-offs.** Backpressure means producers must handle rejection. Dropping messages needs a clear rule about what may be lost.

> **Say it in an interview.** A queue is a buffer, not a bottomless pit. I bound it, give priorities their own lanes, limit producers and alert on message age.

<a id="out-of-order-events"></a>
### Events arrive out of order and state ends up wrong

*Runnable.* Failure: Events arrive out of order. Fix: Key by entity, version events, ignore stale ones.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A retry or a rebalance that delivers an older event after a newer one. | The design assumed global ordering that the platform never promised. | Design for the delivery guarantees you have, not the ones you wish for. |

**In plain words.** A message queue passes events from one part of a system to another, like a conveyor belt. Events for the same order or user should be handled in the order they happened. But retries and several workers can shuffle the line. If a worker blindly applies whatever arrives, an old event can overwrite newer data. Then the screen shows the wrong status and nobody can say why.

**Step by step.**

1. A producer sends event 1 (order shipped) and then event 2 (order cancelled) for the same order, a few milliseconds apart.
2. Event 1 fails on its first delivery attempt because a consumer is slow, so the broker schedules a retry.
3. Event 2 goes to a different consumer and is applied right away, so the read model says cancelled.
4. The retry of event 1 arrives about 30 seconds later and the consumer applies it without checking its age.
5. The read model now says shipped, while the source of truth says cancelled.
6. A customer sees the wrong status and support cannot reproduce it because the timing was lucky.
7. Engineers rebuild the read model from the source and add a version check so stale events are dropped.

**Key terms.** Partition: A slice of a queue. Order is kept only inside one slice. Read model: A copy of data shaped for fast reads, built from events. Idempotent: Safe to run more than once with the same result. Sequence number: A counter on each event that shows which one is newer.

**What you see.** An order shows shipped, then pending. A user is deleted, then recreated by a late event. Data in the read model disagrees with the source and it is hard to reproduce.

**Why it happens.** Queues usually guarantee order only within a partition or a single consumer. Retries, parallel consumers and multiple partitions reorder events. A consumer that simply applies each event in the order received can overwrite newer state with older state.

**How to confirm it.** Events with decreasing version or timestamp for the same entity. Rare mismatches between the source of truth and the downstream copy. A trace that shows a retry delivering an old event late.

**Going deeper (advanced).** Most brokers order messages only within a partition, so the partition key must be the entity ID. Retries, consumer rebalances and republishing from a dead letter queue all break even that guarantee. A version or sequence number written by the single owner of the entity lets the consumer do a conditional update such as apply only if the new version is higher. Timestamps are a weak substitute because of clock skew between producers. Compare the source and the copy on a schedule and watch the age of the oldest unprocessed message. A partial fix is a single consumer, which gives ordering but caps throughput and still breaks on redelivery after a crash.

**Fix now.** Rebuild the downstream state from the source of truth. Pause the consumers that are reordering.

**Fix for good.** Partition by entity key so one entity is handled in order. Put a version or sequence number on each event and ignore stale ones. Make handlers idempotent. Reconcile read models against the source on a schedule.

**Trade-offs.** Strict ordering limits parallelism. Version checks need the producer to maintain a counter. Reconciliation costs compute and finds drift early.

> **Say it in an interview.** Order is not free. I key by entity, carry versions, make handlers idempotent and reconcile regularly, because at-least-once delivery will eventually reorder something.

<a id="visibility-timeout-duplicates"></a>
### Slow jobs get processed twice because the lease expired

*Runnable.* Failure: Slow jobs are processed twice. Fix: Idempotency keys and heartbeat the lease.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A job that runs longer than its lease. | The timeout was set once from the average job time, not the worst case. | Size leases from the tail, not the average. |

**In plain words.** When a worker picks a job from a queue, the queue hides it for a set time so nobody else takes it. This hiding time is called a visibility timeout. Think of a library book on loan with a due date. If the worker is slower than the due date, the queue assumes it died and lends the job to a second worker. Both finish the job, so the customer gets two emails or two charges.

**Step by step.**

1. A worker receives a job and the queue hides it for 30 seconds.
2. The job normally takes 5 seconds, so nobody ever noticed the short timeout.
3. One day a large job takes 45 seconds because a downstream call is slow.
4. At 30 seconds the job becomes visible again and a second worker receives it.
5. Both workers finish and both perform the side effect, such as sending an email or charging a card.
6. The first worker tries to delete the message with an expired receipt and the delete fails or is ignored.
7. Customers see duplicates only on the slowest jobs, which makes the bug look random until someone compares timings.

**Key terms.** Visibility timeout: How long a queue hides a message while one worker handles it. At-least-once delivery: The queue promises a message arrives one or more times, never zero. Idempotency key: A unique ID that lets a system spot and ignore a repeated request. Heartbeat: A regular signal that says this worker is still alive and working.

**What you see.** Customers get two emails or are charged twice. It only happens on the slowest jobs. The queue shows messages being redelivered while the first worker is still running.

**Why it happens.** Many queues hide a message for a visibility timeout while a worker processes it. If the job takes longer, the message becomes visible again and a second worker takes it. Both finish. Without idempotency, the side effect happens twice.

**How to confirm it.** The same message ID received more than once. Processing time near or above the visibility timeout. Duplicate side effects for the same business key.

**Going deeper (advanced).** The receipt handle from the first receive becomes stale after the timeout, so a late delete can fail and the second copy stays valid. Fixes are layered. Set the timeout above the p99.9 job time, extend it with a heartbeat while the job runs, and make the effect idempotent with a key stored atomically with the result. Check the metric for age of oldest message and the receive count on each message. A high receive count with a successful earlier run is the signature of this bug. Only raising the timeout is a partial fix, because it delays retries of truly dead workers and still fails on the next unusually slow job.

**Fix now.** Increase the visibility timeout above the longest job. Add a dedupe check on the business key before the side effect.

**Fix for good.** Extend the lease with a heartbeat while the job runs. Make every handler idempotent using an idempotency key stored with the result. Split slow jobs into steps. Alert when processing time approaches the timeout.

**Trade-offs.** A long timeout delays retries of really failed jobs. Idempotency keys need storage and a decision about how long to keep them.

> **Say it in an interview.** At-least-once means duplicates are normal. I make handlers idempotent, extend leases with heartbeats and watch processing time against the lease.

<a id="exactly-once-myth"></a>
### The team believes the system delivers exactly once

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A lost acknowledgement or a retry after a timeout. | A vendor feature description was treated as a guarantee for the whole system. | Read the boundary of every guarantee. It usually ends sooner than you think. |

**In plain words.** Sending a message over a network can always go wrong in a way where the sender does not know if it arrived. Imagine mailing a letter and never getting the receipt. You might send it again, and now the other side has two copies. People often hear that a broker offers exactly-once delivery and stop protecting against duplicates. Then a retry applies a payment twice.

**Step by step.**

1. A handler receives a payment event and writes it to a database.
2. The handler sends the acknowledgement back to the broker, but the network drops it.
3. The broker waits, sees no acknowledgement and delivers the same event again.
4. The handler has no dedupe, so it applies the payment a second time.
5. A customer is charged twice, or a balance is wrong.
6. Nobody expects this because the design review said the broker is exactly-once.
7. The team adds a table of processed event IDs and checks it in the same transaction as the state change.

**Key terms.** Acknowledgement: A reply that tells the broker a message was handled. Idempotent: Safe to repeat without changing the result. Transactional outbox: Saving the event in the same database transaction as the data, then publishing it later. Delivery guarantee: A rule about how often a message may arrive.

**What you see.** A design review says the broker gives exactly-once delivery, so handlers have no dedupe. After a network blip a payment event is applied twice and nobody can explain how.

**Why it happens.** Exactly-once across a network boundary is not something a broker can promise on its own. A message can be delivered, the acknowledgement lost, and the message sent again. Some systems offer exactly-once inside their own boundary, and the moment a handler writes to an outside system, that guarantee stops.

**How to confirm it.** Duplicate effects for one logical event. Redelivery counts in broker metrics. A handler that calls an external API without an idempotency key.

**Going deeper (advanced).** Exactly-once claims are normally scoped to a pipeline where reading, processing and writing happen inside one transactional system. The guarantee stops at any external call such as an email, a payment API or a second database. The reliable pattern is at-least-once delivery plus idempotent effects. Store the event ID with the result in the same transaction as the state change, and pass an idempotency key to external APIs that support one. Publishing needs the same care. A transactional outbox avoids the gap between committing data and publishing the event. Watch redelivery counts and the duplicate rate per handler. A dedupe window that expires before the longest possible retry is a partial fix.

**Fix now.** Find the duplicates and reverse them. Add a dedupe table keyed on the event ID to the affected handler.

**Fix for good.** Treat delivery as at-least-once and make the effect idempotent. Use idempotency keys for external calls. Store processed event IDs with the result in the same transaction as the state change. Use the transactional outbox pattern for publishing.

**Trade-offs.** Dedupe storage and extra writes add latency and cost. They are far cheaper than refunds and trust loss.

> **Say it in an interview.** I design for at-least-once delivery with idempotent effects. Exactly-once is an outcome you build with keys and transactions, not a setting you turn on.

---

## Isolation and blast radius

<a id="noisy-tenant"></a>
### A noisy tenant slows everyone down

*Runnable.* Failure: One customer sends a huge burst. Fix: Per-tenant rate limits and quotas.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| One customer runs a large burst. | Shared capacity is first come, first served, with no per-tenant fairness or quotas. | Fairness must be designed. Limit per tenant and isolate the largest ones. |

**In plain words.** In a shared service, many customers use the same servers, which are called tenants. If one customer sends a huge burst of work, it can take most of the capacity, and the others wait. It is like a shared kitchen where one person fills every burner and everyone else cannot cook. Fairness has to be designed in, because first come first served favours the loudest user.

**Step by step.**

1. One merchant starts a bulk import with a very high request rate.
2. Their requests share the same pods, threads and database connections as everyone else.
3. The pool is first come first served, so the big tenant takes most of it.
4. Other merchants find their requests waiting in the same queue.
5. Timeouts spread to accounts that did nothing unusual.
6. Support gets tickets from unrelated customers at the same moment.
7. Operators look at traffic by tenant and find one account dominating.
8. They throttle that tenant or move it to a separate pool, and the rest recover.

**Key terms.** Tenant: One customer or account that shares the system with others. Noisy neighbour: A user of shared resources whose heavy use hurts others. Token bucket: A rate limit method that allows bursts up to a size and refills at a steady rate. Fair queueing: Sharing capacity so every tenant gets a turn.

**What you see.** One merchant runs a bulk import. Every other merchant sees timeouts. Support tickets arrive from unrelated accounts at the same time.

**Why it happens.** In a shared pool, whoever sends the most gets the most. Capacity, threads, database connections and queue slots are all first come first served. One tenant can use the whole fleet. This is the noisy neighbour problem and it exists at every layer: pods on a node, tenants in a service, and queries in a database.

**How to confirm it.** Requests per tenant (top-N by count and by latency). One API key or account dominating traffic. Latency rises for everyone as that tenant ramps up.

**Going deeper (advanced).** Noisy neighbour effects exist at every layer. They show up in pods on a node, tenants in a service, and queries in a database. Observability by tenant is the first need, for example top-N by request count and by latency, because averages hide a single dominating tenant. Fix with per-tenant rate and concurrency limits at the gateway using token buckets, fair queueing so each tenant gets a share, clear 429 responses with Retry-After and quotas that can be raised for legitimate big customers. The largest tenants can get their own pools or cells. A partial fix is a global rate limit, which punishes everyone equally.

**Fix now.** Throttle or temporarily block the tenant. Move them to a separate pool.

**Fix for good.** Per-tenant rate limits and concurrency limits (token bucket) at the gateway. Fair queueing so each tenant gets a share. Quotas with clear 429 responses and Retry-After. Separate pools or cells for the largest tenants. Per-tenant cost and usage metrics. Resource quotas and limit ranges per namespace at the cluster level.

**Trade-offs.** Limits need sensible defaults and a way to raise them for legitimate big customers. Dedicated capacity costs more and is simpler to reason about.

> **Say it in an interview.** Shared infrastructure needs fairness. Per-tenant limits, fair queueing and the ability to isolate the big ones. Observability by tenant is what tells you which one is the problem.

<a id="blast-radius"></a>
### Everything shares one control plane, so one mistake hits all of it

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A change to something global (config, library, certificate). | Shared fate: a single control plane, pipeline or account serves every region and customer at once. | Know what is global. Use cells and staggered rollouts to shrink the blast radius. |

**In plain words.** Blast radius is how much of a product is hurt when one thing goes wrong. If everything shares one configuration store, one deploy pipeline or one account, a single mistake can reach every customer at once. It is like a building with a single circuit breaker. A short in one room darkens every floor. Splitting the system into independent parts keeps a failure small.

**Step by step.**

1. A team makes a change to something global, such as a shared config, a library or a certificate.
2. The change applies to every region and customer at the same time.
3. Nothing is staged, so there is no small first group to show the problem.
4. The defect is hit everywhere and errors rise in every region.
5. Failover does not help, because the standby copy shares the same change.
6. On-call tries to find the change while all customers are affected.
7. The change is rolled back everywhere.
8. Afterwards the team splits the system into cells and staggers future changes.

**Key terms.** Blast radius: How much of a system is affected by one failure or change. Cell-based architecture: Splitting a service into independent copies, each serving part of the customers. Control plane: The part that manages and configures the system, as opposed to the part that serves requests. Static stability: Continuing to work correctly even when the control plane is down.

**What you see.** A global configuration change, a shared library bump or a bad certificate takes down every region and every customer at once.

**Why it happens.** Shared things have shared fate: one config store, one deploy pipeline, one DNS zone, one database cluster, one account. Teams split the data plane into regions but keep a single global control plane. A change that applies everywhere at once has the whole product as its blast radius.

**How to confirm it.** Map dependencies and ask: what is global? Review incident history for changes that hit everything at once.

**Going deeper (advanced).** Map what is global, such as the config store, pipeline, DNS zone, shared database cluster, control plane and cloud account, and compare it with your incident history. In a cell-based design each cell is a full independent copy serving a slice of customers, and changes roll out cell by cell with bake time and automatic rollback. Keep the control plane out of the request path so the data plane keeps working if it fails, which is called static stability. Use separate accounts for different blast radii. A partial fix is multi-region with a single global config, because the shared change still lands everywhere.

**Fix now.** Roll back the global change. Fail over to a region or cell that did not receive it yet.

**Fix for good.** Cell-based architecture: independent copies (cells) each serving a slice of customers, so a failure hits one cell. Stagger every change by cell and region with bake time and automatic rollback. Keep the control plane out of the request path. Separate accounts per environment and per blast radius. Keep a way to operate without the control plane (static stability).

**Trade-offs.** Cells cost more and make cross-customer features and migrations harder. Pick the cell size from the blast radius you can accept.

> **Say it in an interview.** I ask what is shared. I reduce blast radius with cells, staggered rollouts, a data plane that works without the control plane, and separate accounts.

<a id="bot-flood"></a>
### A bot or DDoS flood drowns real customers

*Runnable.* Failure: 1500 extra requests per second of bot traffic. Fix: WAF rate-based rules and bot blocking at the edge.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Credential stuffing, scraping or a volumetric attack. | The origin is exposed to unfiltered traffic and scaling is the only defence. | Stop bad traffic at the edge with rate limits and bot controls, and rehearse the runbook. |

**In plain words.** A bot is a program that sends requests automatically. A flood of bot traffic can look like a sudden burst of real customers, but it brings no value. It is like a crowd of people entering a shop only to block the aisles. Here traffic quadrupled, mostly on login or search, and real customers could not get through.

**Step by step.**

1. Traffic to one or two endpoints, often login or search, rises to about four times normal with no business reason.
2. Requests come from a few networks or user agents and form a flat pattern around the clock.
3. The autoscaler adds pods and the load shifts to the database and cache.
4. Latency rises and real customers see timeouts.
5. Dashboards show high load but sales and logins fall, which points to bad traffic rather than demand.
6. On-call turns on rate-based WAF rules, blocks or challenges the offending sources and enables the CDN attack mode.
7. Load falls back to normal and the team adds edge rate limits and a rehearsed runbook.

**Key terms.** WAF: Web application firewall, a filter that blocks suspicious web requests. Credential stuffing: Trying stolen username and password pairs on many sites. ASN: A number that identifies a network operator on the internet. Count mode: A rule setting that records matches without blocking.

**What you see.** Traffic quadruples with no business reason. Most requests hit one or two endpoints, often login or search, from a few ASNs or user agents. Real customers time out.

**Why it happens.** Credential stuffing, scraping and volumetric attacks look like a traffic spike but are not worth serving. Scaling out to meet them is expensive and can push the load onto the database. The right place to stop them is as far from the origin as possible.

**How to confirm it.** Requests per IP, ASN, user agent and path. A high share of failed logins. Traffic from one country or cloud provider. A flat pattern around the clock.

**Going deeper (advanced).** Scaling to absorb abusive traffic is expensive and usually moves the bottleneck to the database, so stop it as far from the origin as possible. Look at requests per IP, ASN, user agent, path and the share of failed logins, and watch for a suspiciously even pattern across the day. Use rate-based rules per IP and per account on sensitive paths, bot scoring or challenges, and cache cheap pages at the edge. Credential stuffing often rotates IPs, so rate limit on the account and on signals like failed-login ratio, not just the source address. Start new rules in count mode to measure false positives, and then enforce. A partial fix blocks a few IPs and misses the next wave.

**Fix now.** Turn on rate-based WAF rules and block or challenge the offending IPs and ASNs. Enable the CDN's attack mode. Do not scale out blindly.

**Fix for good.** CDN and WAF in front of everything, with rate limits per IP and per account on sensitive paths. Bot management and CAPTCHA for login. Credential stuffing detection. Cache aggressively at the edge. Separate cheap and expensive endpoints. Practise an attack runbook.

**Trade-offs.** Aggressive rules block real users (false positives), so start in count mode, watch, and then enforce.

> **Say it in an interview.** Bad traffic should be stopped at the edge, not scaled for. Rate limits, WAF rules, bot controls and a rehearsed runbook, with count mode first to avoid false positives.

<a id="iam-overpermission"></a>
### An over-broad IAM role turns a small bug into a big incident

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A script bug or a stolen token. | Broad permissions granted for convenience and shared roles across workloads. | Least privilege per workload keeps mistakes and breaches small. |

**In plain words.** IAM is the system that decides who or what may do which action in a cloud account. Giving a role broad access is easy, so people do it for convenience. Then a small bug or a stolen token can do a lot of damage. It is like giving every employee the master key. Here a cleanup script deleted real data, or a hacked pod read secrets across the whole account.

**Step by step.**

1. A team gives a script or workload a role with wildcard permissions so it works without errors.
2. Several pods share a node role, so each pod inherits the same broad access.
3. A bug in the cleanup script matches production buckets as well as test ones.
4. The script deletes real data because nothing blocks it.
5. In another case an attacker takes over a pod and uses the node role to read secrets from the whole account.
6. On-call attaches a deny policy, rotates credentials and restores from versioned backups.
7. The team moves to per-workload roles, separate accounts and guardrails.

**Key terms.** IAM role: A set of permissions that a person or workload can assume. IRSA: A way to give a Kubernetes pod its own cloud role instead of the node's role. Service control policy: An organization-wide rule that sets the maximum permissions accounts can have.

**What you see.** A script meant to clean up test buckets deletes production data. Or a compromised pod uses its node role to read every secret in the account.

**Why it happens.** Convenience grants (admin, wildcard actions and resources) are easy and permanent. Pods that share a node role inherit its permissions. Automation with write access to everything has an unlimited blast radius when it has a bug or a stolen token.

**How to confirm it.** IAM Access Analyzer and unused-permission reports. Roles with Action star or Resource star. CloudTrail for unusual API calls by automation roles.

**Going deeper (advanced).** Broad roles turn small mistakes into large incidents. Use access analyzers and unused-permission reports to find roles with wildcard actions or resources, and review CloudTrail for unusual calls by automation roles. Give each workload its own role through IRSA or workload identity instead of relying on the node role, and block pods from reaching the node metadata credentials where possible. Separate production and non-production into different accounts, and add permission boundaries and organization-level service control policies as outer guardrails. Turn on versioning and deletion protection for data, and require human approval for destructive actions in prod. A partial fix tightens one role but leaves shared node roles and a single account.

**Fix now.** Attach a deny policy or remove the permission. Rotate credentials. Restore from versioned backups.

**Fix for good.** Least privilege per workload with IRSA or workload identity. Separate accounts for prod and non-prod. Permission boundaries and service control policies. Deletion protection and versioning on data. Review automation roles quarterly. Require a human approval for destructive actions in prod.

**Trade-offs.** Tight permissions slow development and cause access errors. Use generated policies from real usage to keep the friction low.

> **Say it in an interview.** I limit the blast radius with per-workload roles, separate accounts and guardrails like SCPs. I protect data with versioning and deletion protection. That keeps mistakes and compromises small.

<a id="credential-stuffing-multitenant"></a>
### Credential stuffing hits many tenants at once

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new set of leaked credentials being tried across many customers. | Detection and limits were built per tenant, so a distributed low-and-slow campaign was invisible. | Attackers choose the seam between your boundaries. Watch the whole platform, not only each tenant. |

**In plain words.** Credential stuffing means trying usernames and passwords stolen from other websites, hoping people reused them. A shared login service has many customers, called tenants. Attackers spread a few attempts across many tenants so that each one sees almost nothing. It is like many thieves trying one door each on a long street. No single house notices, but the whole street is being tested.

**Step by step.**

1. A list of leaked email and password pairs is published or sold.
2. The attacker sends logins through thousands of home-like IP addresses to avoid IP blocks.
3. Each tenant sees only a handful of failures, below its own alert threshold.
4. Some users reused their passwords, so a few attempts succeed.
5. The attacker triggers MFA push prompts for those accounts and some users approve them to stop the noise.
6. A few accounts are taken over and users call support about prompts they never started.
7. The platform team notices a platform-wide rise in failures, adds edge limits and notifies the affected tenants.

**Key terms.** Credential stuffing: Trying stolen passwords from one site on other sites. Tenant: One customer organization on a shared platform. MFA fatigue: Sending many approval prompts until a user taps yes. Low and slow: An attack kept quiet by using few requests at a time.

**What you see.** Failed logins jump across dozens of customer tenants. Each tenant sees only a small number, so per-tenant alerts stay quiet. A few accounts get taken over. Support gets calls about MFA prompts nobody asked for.

**Why it happens.** Attackers test leaked username and password pairs from other breaches. They spread low volume attempts across many tenants and many source IPs, so each tenant looks normal. Per-tenant limits do not see the whole campaign. IP blocks hit shared corporate NAT addresses and block real users.

**How to confirm it.** Platform-wide failed login rate and unique usernames per source. Many tenants with similar failure patterns at the same time. Residential proxy source IPs. A rise in MFA push requests and lockouts.

**Going deeper (advanced).** The signal lives at the platform level. Look at failed logins per unique username and per source across all tenants, the ratio of failures to successes, and the spread of tenants hit by the same sources. Per-IP blocks are weak against rotating proxies and risky behind shared corporate NAT. Layer controls such as edge rate limits, challenges, breached password checks, device and behavior signals, and MFA that resists fatigue, such as number matching. Lockouts need care because an attacker can use them to lock real users out on purpose. Per-tenant limits alone are a partial fix because the campaign is designed to stay under them.

**Fix now.** Add a rate limit and a challenge at the edge for the abusive pattern. Block known bad sources carefully. Tighten MFA fatigue protections like number matching. Notify affected tenants.

**Fix for good.** Global and per-tenant limits that work together. Risk based login with device and behavior signals. Breached password checks. Detections that look across tenants. Per-account lockout with care so attackers cannot lock out real users on purpose. A playbook for customer notification.

**Trade-offs.** Stricter limits and challenges add friction for real users. IP blocking has false positives behind shared NATs. Risk based rules need tuning and good signals.

> **Say it in an interview.** A multi-tenant platform needs defense that sees across tenants. I combine edge rate limits, risk scoring, breached password checks and platform-wide detection, and I plan how to tell customers.

<a id="tenant-cleanup-zombies"></a>
### Deleted customers leave zombie data and cost behind

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Customer churn over months and years. | Creating tenants was automated and deleting them was not, so the two drifted apart. | What you cannot delete, you pay for and you are liable for. |

**In plain words.** When a customer leaves a shared platform, their data should be removed from every place it lives. That includes databases, files, caches, search indexes, queues and backups. Deleting by hand or with a best-effort script always misses something. The leftovers keep costing money and may be personal data you are no longer allowed to keep.

**Step by step.**

1. A customer cancels and the account is marked as deleted in the main database.
2. A cleanup script removes the main records but nobody updates it when new datastores are added.
3. Files, search entries, cache keys and queue messages for that customer remain.
4. Scheduled jobs keep looping over the old customer ID and use compute for nothing.
5. After a year storage grows while revenue does not.
6. A compliance review finds personal data for customers who left long ago.
7. The team inventories the leftovers, gets approval and deletes them in batches, then builds a tracked deletion process.

**Key terms.** Tenant: One customer account on a shared platform. Soft delete: Marking data as deleted without removing it. Retention policy: A rule for how long data may be kept. Legal hold: A requirement to keep data because of a legal case.

**What you see.** Storage and database size keep growing even though customers churn. Jobs run for tenants that no longer exist. A compliance review finds personal data for customers that left a year ago.

**Why it happens.** Deleting a tenant touches many systems: databases, object stores, caches, search indexes, queues, backups, logs and vendors. If deletion is a manual or best-effort script, some of those are always missed. Soft deletes without a purge date keep data forever. Scheduled jobs keep iterating over dead tenants.

**How to confirm it.** Compare the list of active tenants with tenant IDs found in each datastore. Jobs processing IDs with no active record. Storage growth with no matching revenue growth.

**Going deeper (advanced).** Treat deletion as a lifecycle with states such as active, suspended, scheduled for deletion and deleted, each with an owner and a date. Keep a registry of every datastore that holds tenant data and drive deletion from it, so a new store must register itself. Add a verification job that compares active tenant IDs to the IDs found in each store and alerts on strays. Include backups, logs and vendor systems in the retention rules, and handle legal holds. A grace period with a recoverable backup protects against mistaken deletes. Cleaning up once is a partial fix because the same leak returns without the registry and the check.

**Fix now.** Inventory the leftovers, get approval and delete in batches with backups where policy requires.

**Fix for good.** Treat tenant deletion as a product feature with an owner. Keep a registry of every place tenant data lives, and drive deletion from it. Use a state machine: active, suspended, scheduled for deletion, deleted. Verify completion with an automated check. Include retention and legal holds.

**Trade-offs.** Hard deletion is risky if done by mistake, so use a grace period and backups. That means data lives a bit longer by design.

> **Say it in an interview.** Deletion is a lifecycle, not a script. I keep a registry of data locations, run deletion as a verified state machine and measure leftovers.

<a id="store-offline-mode"></a>
### The store network is down and the stores must keep selling

*Runnable.* Failure: The store link is down and registers stop. Fix: Offline-first edge with local data and a queue.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A WAN or provider outage affecting many sites. | The architecture assumed constant connectivity between the edge and the center. | Decide in advance what must keep working with no network, and test it. |

**In plain words.** A shop with cash registers connected to a central system depends on the network for every sale. If the link goes down, the registers cannot check prices or approve payments, even though the central system is fine. Lines grow and sales are lost. Stores need a plan to keep selling when the network fails, and to catch up when it returns.

**Step by step.**

1. A network link between a group of stores and the data center fails.
2. Registers try to look up a price or authorize a card and the requests time out.
3. Cashiers cannot complete sales and lines build up.
4. The cloud systems look healthy, so central dashboards show nothing wrong.
5. Store managers call the help desk, which finds many calls from the same area.
6. The team switches to a backup link or cellular and the stores use offline procedures.
7. When the link returns, queued sales sync and the team handles conflicts and declined payments.

**Key terms.** Edge: The places far from the data center, such as stores. WAN: A wide area network that links distant sites. Offline first: Designing a system to work without a connection. Sync: Sending local changes to the central system after reconnecting.

**What you see.** A link between stores and the data center fails. Registers cannot authorize or look up prices. Lines build up. The cloud is healthy and the stores are stuck.

**Why it happens.** Edge locations that depend on a central service for every transaction share its failure modes and the network's. Retail needs to keep taking orders when the link is down, so the edge needs local data, local decision making and a way to sync later. Without that, a network problem becomes lost sales.

**How to confirm it.** Store level connectivity and transaction success monitored per site. Registers with errors that cluster by site. WAN link health and failover status.

**Going deeper (advanced).** Design the edge to run alone. Keep a local copy of prices and products, a local durable queue of transactions, and clear limits for offline payments, such as a maximum amount and a maximum count. Sync should be idempotent with conflict rules, and each transaction needs a unique ID created at the edge. Monitor each site from the outside, since a site that is offline cannot report itself. Look at per-site transaction success and link status. Redundant links on separate providers help, but they are a partial fix without local operation. Run offline drills so staff know the procedure.

**Fix now.** Switch to a backup link such as cellular. Use the offline procedures at the registers. Communicate with stores clearly.

**Fix for good.** Design edge systems offline first: local cache of prices and products, local queue of transactions, safe limits for offline payments and automatic sync with conflict handling. Redundant links. Regular offline drills. Monitor each site from the outside.

**Trade-offs.** Offline modes accept some risk, for example payments that might be declined later. Set limits and accept that small loss rather than stopping sales.

> **Say it in an interview.** At the edge, the network is a failure mode, not a given. I design for offline operation with local data, queues and limits, and I drill it.

---

## Releases and change

<a id="bad-deploy"></a>
### A bad release goes to everyone at once

*Runnable.* Failure: A release fails 40 percent of requests. Fix: Canary release with automatic rollback.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new release with a defect that tests did not catch. | Releases go to everyone at once with manual detection and manual rollback. | Ship small, reversible changes. Canary with automatic analysis and roll back first. |

**In plain words.** Tests cannot copy real traffic and data perfectly, so some bugs only appear in production. If a release goes to every user at once, everyone is hit before anyone looks at the graphs. If rolling back is manual, it takes more minutes. The safer way is to send the new version to a few users first and watch. Like a restaurant that serves a new dish to one table before the whole room.

**Step by step.**

1. A new release passes tests and is deployed to all pods.
2. It contains a defect that tests did not cover, for example one triggered by real production data.
3. All users now hit the defect and the error rate rises within minutes.
4. Alerts fire, and it takes time for someone to notice and decide to roll back.
5. The rollback is manual and takes several more minutes.
6. If the release also changed the schema or config, the rollback is harder.
7. Error rates fall back to normal after the old version returns.
8. The team adds a canary and automatic rollback.

**Key terms.** Canary release: Sending a new version to a small share of traffic first. Rollback: Returning to the previous working version. Feature flag: A switch in the code that turns a feature on or off without a deploy. Burn-rate alert: An alert that fires when the error budget is being used up too fast.

**What you see.** Minutes after a deploy the error rate rises. The change passed tests. Rolling back takes a long time because it is manual.

**Why it happens.** Tests cannot cover production data, traffic shape and dependencies. A full rollout exposes 100 percent of users to the defect before anyone sees the graph. Manual rollback adds minutes of detection and decision. Changes that bundle code, schema and config are hard to roll back.

**How to confirm it.** Error rate and latency by version label. Deploy markers on dashboards. Burn-rate alert fires right after a rollout.

**Going deeper (advanced).** Compare error rate and latency by version label, and put deploy markers on dashboards so a rise can be tied to a rollout. A canary sends a small share, such as 1 to 5 percent, to the new version and compares it with the baseline automatically, then promotes or rolls back, for example with Argo Rollouts or Flagger. Canaries need enough traffic and good metrics to give a signal. Feature flags let code ship dark and be turned off in seconds, but flags must be cleaned up. Keep changes backward compatible so rollback is always possible. A partial fix is a canary without automatic analysis, which still depends on a person watching.

**Fix now.** Roll back first, debug after. Flag the feature off.

**Fix for good.** Canary: send 1 to 5 percent to the new version, compare error rate and latency to the baseline, and promote or roll back automatically (Argo Rollouts, Flagger). Use feature flags so code can ship dark and be turned off in seconds. Make every change backward compatible. Link deploy events to alerts. Keep deploys small and frequent.

**Trade-offs.** Canaries need enough traffic for a signal and good metrics, and they slow the pipeline. A flag adds code paths that must be cleaned up later.

> **Say it in an interview.** The unit of safety is a small, reversible change. Canary with automatic analysis, flags to turn things off in seconds, backward compatible changes, and rollback as the first reaction.

<a id="config-push"></a>
### A config or feature-flag change is a deploy without the safeguards

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A config or flag change applied everywhere. | Config bypasses the review, testing and staged rollout that code gets, and propagates instantly. | Config is production code. Validate it, stage it and keep a last-known-good fallback. |

**In plain words.** Config is the set of settings a program reads, such as flags, limits and environment variables. Think of it like the dials on a machine. Changing a dial is quick, so people forget it can break things as badly as new code. Here a setting was changed and it reached every server within seconds. Nobody tested it first and there was no way to roll it out slowly.

**Step by step.**

1. An engineer edits a flag or limit in the config system and saves it, with no review or staged rollout.
2. The config service pushes the new value to every host, often in under 10 seconds.
3. Hosts reload the value. A typo or a limit set too low changes behaviour on all of them at once.
4. Error rates and latency jump across the whole fleet. No deploy shows in the release log, so the first guesses are wrong.
5. On-call compares the audit log of config changes with the incident start time and finds the change.
6. The change is reverted or pinned back to the last known good value and hosts reload it.
7. Metrics recover within minutes. The team adds validation, staged rollout and a dashboard annotation for config changes.

**Key terms.** Feature flag: A switch in config that turns a behaviour on or off without a new deploy. Blast radius: How much of the system a single mistake can hurt. Last known good: The most recent config that was proven to work, kept as a fallback. Canary: A small first rollout to a few hosts to catch problems before everyone gets the change.

**What you see.** An outage starts with no code deploy. Someone changed a flag, a rate limit or an environment variable and it applied everywhere instantly.

**Why it happens.** Config often skips the review, the test and the staged rollout that code gets. It propagates in seconds. A typo, an unexpected combination of flags or a limit set too low can be as damaging as a bug. Config systems can also fail closed, taking everything down when they are unreachable.

**How to confirm it.** Audit log of config changes next to incident start time. Diff of the effective configuration between healthy and unhealthy hosts.

**Going deeper (advanced).** Dynamic config has the same blast radius as a code deploy but usually no canary, no schema check and no rollback tooling. Look at the audit log for the key, then diff the effective config (not just the source) between healthy and unhealthy hosts, since overrides and precedence rules often differ. A good fix pushes config through the same pipeline as code with validation, per-key sanity limits, percentage rollout and automatic rollback on SLO burn. A partial fix only adds a review step. Also plan for the config service being down. Hosts should cache last known good config on disk and fail static, otherwise the control path becomes a hard dependency.

**Fix now.** Revert the change from the audit log. Pin to the last known good config.

**Fix for good.** Treat config as code: review, validation (schema and sanity limits), staged rollout and automatic rollback. Show the blast radius before applying. Cache last known good config locally so the service can start when the config service is down. Annotate dashboards with config changes. Clean up old flags.

**Trade-offs.** Slower config changes hurt incident response. Keep a fast path with an audit trail and a second approver for high-risk keys.

> **Say it in an interview.** Config is production code. It needs validation, staged rollout, last-known-good fallback and an audit trail.

<a id="terraform-state"></a>
### A Terraform apply deletes something important, or the state lock is stuck

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An apply that replaces or destroys a resource. | Applies are allowed from laptops, state is big, and deletion protection is missing on stateful resources. | Infrastructure changes need reviewed plans, CI-only applies and deletion protection. |

**In plain words.** Terraform is a tool that creates and changes infrastructure from code. It keeps a state file that records what it thinks exists. If the code changes in the wrong way, Terraform can decide to delete something and make it again. A lock stops two people from changing things at once, but it can get stuck. It is like a builder with a plan who demolishes a wall because the plan was redrawn.

**Step by step.**

1. An engineer renames a resource or changes a setting that cannot be changed in place.
2. Terraform plans to destroy the database and create a new one, but the plan is not read closely.
3. The engineer runs the apply from a laptop, outside the normal review pipeline.
4. The apply fails halfway, or a crash leaves the state locked.
5. Other people cannot apply, and the real infrastructure no longer matches the state.
6. The team stops, finds who holds the lock and confirms the run is dead before unlocking.
7. They restore data from backups or state versions, then move applies into CI with reviewed plans and deletion protection.

**Key terms.** State file: Terraform's record of the resources it manages. State lock: A marker that stops two runs from changing the state at the same time. Drift: A difference between the real infrastructure and what the code and state say.

**What you see.** A plan shows a database being replaced, or an apply fails halfway and the state is locked. Someone ran terraform from a laptop.

**Why it happens.** Infrastructure as code makes a change in one place apply to everything that depends on it. A renamed resource looks like destroy and create. A changed immutable attribute forces replacement. Two people applying at once, or a crashed run, leave a lock. Drift from manual changes makes plans surprising. Remote state without locking invites corruption.

**How to confirm it.** Read the plan for 'must be replaced' and 'will be destroyed'. Compare state to reality (drift detection). Check who holds the lock.

**Going deeper (advanced).** Look for must be replaced and will be destroyed in plans, since a rename without a moved block or a change to an immutable attribute forces replacement. Use prevent_destroy and provider-level deletion protection on stateful resources. Do not force-unlock until you are sure the holder is gone, as two writers can corrupt state. Use remote state with locking and versioning so you can roll back a bad state. Run applies only from CI with a saved, reviewed plan, and add policy checks on plans. A partial fix unlocks the state without addressing why applies run on laptops.

**Fix now.** Stop. Do not force-unlock until you know the run is dead. Restore from state versioning or backups if a resource was destroyed.

**Fix for good.** All applies go through CI with a reviewed plan and no laptop applies. Remote state with locking and versioning. prevent_destroy and deletion protection on data stores. Policy checks (OPA or Sentinel) on plans. Small states split by blast radius. A plan-risk summary in the pull request. Regular drift detection.

**Trade-offs.** Strict pipelines slow urgent fixes. Keep a break-glass role with an audit trail.

> **Say it in an interview.** Infrastructure changes need the same discipline as code: reviewed plans, CI-only applies, deletion protection on stateful resources and state split by blast radius.

<a id="waf-false-positive"></a>
### A new WAF rule blocks legitimate customers

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new WAF rule goes live. | Security rules skip the staged rollout and edge errors are not in the SLI. | Security controls are changes too. Count mode first, then enforce. |

**In plain words.** A WAF is a filter in front of a website that blocks requests that look like attacks. Sometimes real customers send requests that look suspicious to the filter. It is like a security guard who stops honest visitors because their coat looks odd. Here a new rule blocked a group of merchants with 403 errors, and the dashboards still showed healthy services because the block happened before the app.

**Step by step.**

1. The security team adds a new WAF rule and turns it on in blocking mode straight away.
2. Some real requests match the pattern, such as JSON containing SQL words or a high rate from a shared egress IP.
3. The WAF returns 403 for those requests at the edge.
4. The app never sees them, so application error metrics and dashboards stay green.
5. Support tickets arrive from the affected merchants with the same pattern.
6. The team connects the tickets to the rule change and switches the rule to count mode.
7. They add an exception and later start new rules in count mode with edge 403 alerts.

**Key terms.** False positive: A harmless request that a filter wrongly treats as an attack. Count mode: A rule setting that records matches but does not block. Edge: The outer layer of your system, such as a CDN or firewall, closest to users.

**What you see.** After a security rule change, a set of merchants gets 403 errors. Support tickets arrive while dashboards show healthy services.

**Why it happens.** WAF rules match patterns, and real traffic can look like an attack (a JSON body with SQL words, an unusual user agent from an integration, a shared egress IP with a high rate). Security changes often skip the staged rollout that code gets, and the 403s are produced at the edge so application metrics do not see them.

**How to confirm it.** Edge metrics: blocked requests by rule and by customer. A jump in 403 after a rule change. Support tickets with the same pattern.

**Going deeper (advanced).** Security changes need the same staged rollout as code. Deploy rules in count mode, review matches by rule and by customer for a few days, and then enforce, perhaps for a small share of traffic first. Edge blocks are invisible to app metrics, so include edge 403 rate by rule in your SLIs and alert on a jump after any rule change. Check for common false positive sources, such as request bodies with code-like text, unusual user agents from integrations and shared NAT addresses hitting rate rules. Keep a fast rollback and a documented exception process. A partial fix adds an exception for one customer and leaves the process unchanged.

**Fix now.** Switch the rule to count mode or disable it. Add an exception for the affected traffic. Tell support.

**Fix for good.** Deploy new rules in count mode first, review the matches for a few days, and then enforce. Alert on 403 rate at the edge, by rule. Keep a fast rollback. Include edge errors in the SLI.

**Trade-offs.** Count mode delays protection. Use a short count period for urgent threats and a longer one for broad rules.

> **Say it in an interview.** Security controls are changes too. Count mode first, staged enforcement, edge-level SLIs and a fast rollback.

<a id="feature-flag-debt"></a>
### Old feature flags turn into hidden production risk

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An incident where someone flips an old flag and the result is a surprise. | Adding flags had a process and removing them did not. | If creating a thing has a process and deleting it does not, you will accumulate it forever. |

**In plain words.** A feature flag is an on and off switch in the code that lets a team turn a feature on without a new release. Flags are easy to add and rarely removed. Over time nobody remembers what each switch does. It is like a fuse box where nothing is labeled. During an incident someone flips one and something unrelated breaks.

**Step by step.**

1. A team adds a flag to roll out a feature slowly and promises to remove it later.
2. The feature reaches 100 percent and everyone moves on to the next project.
3. The flag stays in the code and the old branch stays untested.
4. Over a year the system collects dozens of flags and the number of combinations grows far beyond what tests cover.
5. The original authors leave or change teams, so no flag has a clear owner.
6. During an incident someone turns off an old flag hoping to help.
7. It enables a legacy path nobody has run in months and the incident gets worse.

**Key terms.** Feature flag: A switch that turns code paths on or off without a deploy. Kill switch: A flag kept to turn off a feature quickly in an emergency. Flag debt: The growing cost of flags nobody removed. Fallback value: The value the code uses when the flag service cannot answer.

**What you see.** Nobody knows what half the flags do. Turning one off during an incident breaks something unrelated. A flag that was set years ago blocks a new release.

**Why it happens.** Flags are cheap to add and expensive to remove. Over time, combinations multiply, tests only cover a few of them and the code has many paths nobody uses. A flag with no owner is a switch nobody dares to touch.

**How to confirm it.** Flags with no owner or expiry. Flags that have had the same value for months. Code paths guarded by flags that are 100 percent on everywhere.

**Going deeper (advanced).** Each boolean flag doubles the possible states, and tests usually cover only the default path and the new path. Release flags should have an owner, an expiry and a removal ticket created at the same time as the flag. Keep operational kill switches in a separate class, document what they do and test them on purpose. Use the flag platform's stale flag and last evaluated data to find flags that are fully on or never read. When removing a flag, first remove the dead branch in code and deploy, then archive the flag, so no running version still reads it. A cleanup that archives flags before the code is removed can cause the fallback value to be used.

**Fix now.** List flags by age and last change. Remove the ones that are fully rolled out. Document the ones that are kill switches.

**Fix for good.** Every flag has an owner, a purpose and a removal date. Create a removal ticket when the flag is created. Track stale flags on a dashboard. Test the default and the off path. Keep operational kill switches separate from release flags.

**Trade-offs.** Cleanup takes engineering time that feels unrewarding. Skipping it makes every later release riskier.

> **Say it in an interview.** Flags are temporary scaffolding. I require an owner and a removal date up front, and I keep a small set of long-lived kill switches that are tested on purpose.

<a id="unpinned-dependency-breaks"></a>
### An unpinned dependency changes and breaks the build

*Runnable.* Failure: A floating dependency changes under you. Fix: Pin versions and digests, update by reviewed PR.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An upstream release or removal of a package or image. | Builds depended on whatever was newest at that moment. | If it is not pinned, someone else is deploying to your production. |

**In plain words.** Software is built from many outside parts, such as libraries and base images. If a build says use the newest version, the result can change on its own. It is like a recipe that says use whatever flour is in the shop today. Your code did not change, but the build breaks because something upstream did.

**Step by step.**

1. A Dockerfile uses a base image tagged latest and a requirements file with no version limits.
2. Yesterday's build resolves to the old versions and works.
3. Overnight an upstream project publishes a new release with a changed default.
4. Today's build on the same commit pulls the new release.
5. The build fails or the app behaves differently in production.
6. Engineers roll back the code and nothing improves because the code was not the cause.
7. They compare resolved versions between the good and bad build, pin the old ones and rebuild.

**Key terms.** Lock file: A file that records the exact versions a build used. Image digest: A fingerprint that names one exact container image. Reproducible build: A build that gives the same result every time from the same input. Transitive dependency: A library that your library depends on.

**What you see.** Nothing in the repo changed, but the deploy fails or behaves differently today. The same commit built fine yesterday. Rolling back the code does not help.

**Why it happens.** A build that resolves the latest version of a package, a base image or a tool at build time is not reproducible. An upstream release, a yanked package or a changed default alters the output without any change in your repo.

**How to confirm it.** A diff of resolved dependency versions between a good and a bad build. Floating tags such as latest in Dockerfiles. Missing lock files.

**Going deeper (advanced).** A tag is a moving pointer, while a digest identifies exact content. Pin base images by digest and commit lock files with hashes where the tool supports it. Keep transitive dependencies in the lock file, because pinning only direct ones is a partial fix. Use an update bot so bumps arrive as reviewed pull requests with a passing build. A private mirror protects against upstream outages and against packages that are yanked or replaced. Record the resolved versions in the build output, so a diff between two builds is quick. Also rebuild images on a schedule to pick up security patches deliberately.

**Fix now.** Pin to the last known good versions and rebuild. Use the previous image by digest.

**Fix for good.** Commit lock files and pin base images by digest. Use a dependency update bot to propose bumps through normal review. Keep a private mirror or cache so upstream outages and removals do not block builds. Scan new versions before adoption.

**Trade-offs.** Pinning means you must update on purpose and watch for security fixes. A bot and a regular cadence make that routine.

> **Say it in an interview.** A build should be reproducible. I pin versions and digests, update through reviewed pull requests, and keep a mirror so upstream surprises do not become our incidents.

<a id="dormant-integration-activation"></a>
### Switching on a dormant integration activates code that never ran in production

*Runnable.* Failure: A config change turns on an integration that has never run in prod. Fix: Start it with a short timeout, safe defaults and a flag, in one environment first.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A config change that enables a dormant integration in every environment at once. | In this pattern the review stopped at config correctness. The newly activated code was never read, the history of the same change was never searched, and the rollout had no stages. | Purely additive config is not purely additive. Review what it switches on, not what it says. |

**In plain words.** Sometimes a service has code for a feature, such as talking to an outside flag or config service, but it has never really been switched on. A small config change, like adding an API key, turns it on. It looks harmless. But the code behind it has never run for real, so any bug in it appears for the first time in production.

**Step by step.**

1. An engineer opens a small pull request that adds an API key to a service's config.
2. The reviewer checks the name, the format and the render, and approves it as purely additive.
3. The change is deployed to every region at once.
4. The service starts its client library, which now runs an initialization path for the first time in production.
5. That path has a bug and waits on a lock with a very long default timeout, so a process-wide mutex stays held.
6. Requests block, health probes fail, pods restart and a large share of requests return 5xx.
7. The team reverts the config and the service recovers within a few minutes.

**Key terms.** Dormant code: Code that exists but has never run in production. Mutex: A lock that lets only one thread run a section of code at a time. Bake time: A waiting period after a rollout to see if problems appear. Blast radius: How much of the system a failure can affect.

**What you see.** A small config change adds an API key or enables an integration. It looked purely additive and the config review passed. Minutes later health checks fail, pods restart and a large share of requests return 5xx. Reverting the config fixes it.

**Why it happens.** The config was correct. What it activated was not. The service had a client library for years, but the code path that connects, polls or takes a lock had never been exercised in production because the key was missing. That path had a bug, such as a blocking initialization with a very long default timeout. A process-wide lock held during startup then freezes every request.

**How to confirm it.** Failures begin right after the config change. Threads blocked in the client init call. Probe failures and restarts across all environments that got the change. Search history for the same change: a previous revert is a strong warning.

**Going deeper (advanced).** The key question in review is what code does this change newly activate and when did it last run in production. Read the library's init, polling and locking code, check the runtime version for semantic changes, and search history for earlier reverts of the same change. A prior revert is strong evidence the cause is not yet fixed. Roll out to non-production with a bake time, then one cluster, then the rest, and never all regions at once for a never-exercised path. Client init needs a short timeout and a safe fallback, and an alert when the fallback is used. Watch thread dumps, probe failures and restart counts. Reverting without checking for state cached by the bad run is a partial fix.

**Fix now.** Revert the config. Confirm recovery, then restart anything that cached the bad state.

**Fix for good.** Before approving a config change, ask what code it turns on and when it last ran in production. Read that code. Search for earlier reverts of the same change. Roll out to one non-production environment with a bake time, then one cluster, then the rest. Give every client init a short timeout and a safe fallback. Put the new behavior behind a flag that starts off.

**Trade-offs.** Staged rollouts and bake times slow down a one-line change. That is the cost of not finding out in production. Safe fallbacks can hide a broken integration, so alert when the fallback is used.

> **Say it in an interview.** A config diff is only half of the review. I ask what code path it newly activates, whether it has ever run in production, and what happened the last time someone tried. Then I roll out in stages with a rollback ready.

<a id="standby-drift-failover"></a>
### Failing over to a standby that quietly drifted

*Runnable.* Failure: Traffic moves to the standby and it runs old code and old config. Fix: Keep the standby in lockstep and send it real traffic regularly.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A real incident that forces a failover to the standby. | Changes flowed to the active environment only, and nothing compared the two or exercised the standby. | You do not have a standby until you have failed over to it. |

**In plain words.** A standby is a spare copy of a system that waits to take over if the main one fails. Think of a spare tire in the trunk. If you never check it, it may be flat when you need it. Changes are usually made to the live system first, so the standby slowly falls behind. When you fail over, you find it cannot handle real traffic.

**Step by step.**

1. Releases and config changes are applied to the active cluster first, and the standby is meant to get them later.
2. Some changes are missed, such as a new secret or an environment variable.
3. Over several weeks the standby runs older images and old config, and no alert notices because it serves no traffic.
4. The active side has a serious problem and the runbook says to move traffic to the standby.
5. Traffic shifts and the standby starts to return errors for new features and missing settings.
6. The team now has two broken environments and must choose between failing back and a rushed update.
7. They roll the standby forward to the active version while moving traffic slowly, and recovery takes far longer than planned.

**Key terms.** Failover: Moving traffic from a failed system to a spare one. Configuration drift: Two environments slowly becoming different. Runbook: Written steps for handling a known situation. Drill: A planned practice of a failure response.

**What you see.** Primary has a problem and you move traffic to the standby cluster, the way the runbook says. Errors go up instead of down. The standby is running an older version, missing a config change or missing a secret.

**Why it happens.** A standby is only as good as its last test. Deploys, config and secrets are applied to the active side first, and the standby gets them later or never. Over weeks the two environments drift. Nobody notices because the standby serves no traffic and no alert compares the two.

**How to confirm it.** A diff of image tags, config and secrets between active and standby. Health of the standby under synthetic traffic. Failover drills that fail or never happen.

**Going deeper (advanced).** Compare image tags, config maps, secret presence and infrastructure versions between the two sides on a schedule and alert on any difference older than a set time. Promote releases to the standby through the same pipeline so there is no second manual path. Send a small share of real traffic, or run synthetic journeys, so the standby is proven under load, including warm caches and connection pool sizes. Check data replication lag and whether the standby has enough capacity, since autoscaling from a cold start can be slow. A drill that only checks that pods are running is a partial fix. The drill must complete a real user journey and include failing back.

**Fix now.** Fail back if possible. Otherwise roll the standby forward to the active version while shifting traffic gradually.

**Fix for good.** Automate promotion of every release to the standby with the same pipeline. Add a drift check that alerts when versions differ for more than a set time. Send a small share of real traffic to the standby all the time, or run scheduled failover drills. Treat both sides as active for config purposes.

**Trade-offs.** Keeping the standby in lockstep costs money and pipeline work. Sending live traffic to it carries a small risk, which is much smaller than finding out during a real failure.

> **Say it in an interview.** An untested standby is a hope, not a plan. I automate drift detection, deploy to both sides the same way and drill failover so the runbook is proven.

<a id="language-upgrade-latent-bug"></a>
### A language upgrade turns a latent bug into an outage

*Runnable.* Failure: An upgrade breaks a branch that was never tested. Fix: Turn warnings into errors and test rare paths.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A runtime upgrade rolled out to a service with an untested branch. | Rarely executed code had no tests and the upgrade path had no canary. | Code that never runs is not safe. It is just untested. |

**In plain words.** Programming languages change over time. A new major version can treat some old code differently. Most of the code is exercised by tests and daily use, so the problems show up quickly. But a corner that rarely runs, like error handling or a lock, may break only when it is finally used. It is like a spare room with a broken window that nobody found until guests arrived.

**Step by step.**

1. A team upgrades a service to a new major runtime version and the tests pass.
2. The service is deployed and runs fine for hours or days.
3. A rare branch runs for the first time under the new runtime, for example a retry or a lock.
4. The call that used to work now raises an error, because the language changed how it treats arguments.
5. The error repeats on every request that reaches the branch and error rates rise.
6. Engineers see a new exception type in the logs, always from the same file.
7. They fix the call or roll back the runtime, then add tests for the branch.

**Key terms.** Runtime: The program that runs your code, such as a language interpreter. Latent bug: A bug that exists but has not been triggered yet. Canary: A small first rollout used to catch problems early. Code coverage: A measure of how much code the tests actually run.

**What you see.** After a runtime version bump, one code path starts throwing errors that never happened before. Tests on the happy path passed. The error only shows when a rarely used branch is hit in production.

**Why it happens.** Major language versions change semantics. A well known example is the way some languages separate keyword arguments from positional hashes, so a call that worked now raises an error. Code that rarely runs, such as lock handling or a retry branch, has no tests that reach it.

**How to confirm it.** A new exception type in logs right after the upgrade, always in the same file. Coverage reports that show the failing branch was never tested. Release notes listing breaking changes.

**Going deeper (advanced).** Read the release notes for breaking changes, and turn deprecation warnings into errors in CI before the upgrade. A classic case is the split between keyword arguments and a trailing options hash, which turns a silent conversion into a runtime error. Coverage reports show branches the tests never reach. Canary the upgrade on low-risk services first and upgrade shared libraries ahead of the services that use them. In production, look for the first occurrence time of the new exception against the deploy time. Rolling back the runtime is a valid short-term step, but it is a partial fix unless the call is repaired and tested.

**Fix now.** Fix the call, or pin the older runtime until you can fix it. Roll back the upgrade if the blast radius is large.

**Fix for good.** Upgrade in steps with deprecation warnings turned into errors in CI. Measure coverage of rarely used paths and add tests for them. Canary the upgrade on low-risk services first. Keep shared libraries upgraded ahead of the services that use them.

**Trade-offs.** Stepwise upgrades take longer than one jump. Skipping them just moves the cost into an incident.

> **Say it in an interview.** Runtime upgrades expose code that was never exercised. I turn warnings into errors, test the dark corners and canary on low-risk services before the critical ones.

<a id="monitoring-template-blast-radius"></a>
### One monitoring template change pages hundreds of teams

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A change to a shared template. | Central automation was deployed everywhere at once with no staged rollout. | The more leverage a change has, the more careful its rollout must be. |

**In plain words.** Teams often define alerts as shared templates, so one change can update hundreds of alerts at once. That is useful for consistency. But a mistake in the shared template spreads everywhere in minutes. It is like changing a shared recipe card that every kitchen follows. If the card has a typo, every kitchen makes the wrong dish.

**Step by step.**

1. An engineer changes a shared alert template, for example a threshold or a metric name.
2. The change is merged and applied automatically to every service that uses the template.
3. Within minutes hundreds of alerts fire across unrelated applications.
4. Many teams are paged at the same time and the on-call channels fill up.
5. Nobody can tell which alerts are real, so real problems are hard to spot.
6. People find the common start time and the common alert name and link it to the recent merge.
7. The template is reverted, alerts are muted and teams are told what happened.

**Key terms.** Monitoring as code: Defining alerts and dashboards in version-controlled files. Template: A reusable definition that many alerts are built from. Blast radius: How much a single change can affect. Staged rollout: Releasing a change to small groups before everyone.

**What you see.** A shared alert template is updated. Within minutes hundreds of alerts fire across unrelated applications. Everybody is paged and nobody knows what is real.

**Why it happens.** Monitoring as code is powerful because one change applies everywhere. That also means one mistake applies everywhere. A threshold typo, a changed metric name or a new default hits every service that uses the template at once, with no canary and no review by the owners.

**How to confirm it.** A burst of new alerts across unrelated services with the same alert name and the same start time. A recent merge to the shared monitoring repository.

**Going deeper (advanced).** Treat shared monitoring code like production code. Render and validate the output in CI, for example with a diff of the generated alerts, and limit how many alerts one deploy can change. Roll out to a few services first and then widen. Version templates so teams can opt in to upgrades. Keep a one-click revert and a fast path for emergencies with extra review. To spot this in an incident, group alerts by name and by start time and check recent merges to the monitoring repository. Reverting the template may not clear alerts that are already open, so plan for a bulk cleanup.

**Fix now.** Revert the template change. Mute the affected alerts and acknowledge in bulk. Tell the on-call channels what happened.

**Fix for good.** Treat shared templates like production code: review, tests that render and validate output, canary on a few services, staged rollout and a one-click revert. Version templates so teams opt in to upgrades. Limit the number of alerts that can change in one deploy.

**Trade-offs.** Staged rollout means a template fix takes days to reach everyone. A safe pace is worth it. Emergency fixes can use a fast path with extra review.

> **Say it in an interview.** Shared automation has a shared blast radius. I put canaries, tests and revert paths in front of every platform-wide change, including monitoring.

<a id="admission-webhook-outage"></a>
### The admission webhook is down, so nothing can be created

*Runnable.* Failure: A policy webhook fails closed and blocks every pod creation. Fix: Run it highly available and set a safe failure policy and scope.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A policy engine upgrade or a node problem that takes the webhook pods down. | A critical gate was a single point of failure with no scope limits and no emergency bypass. | Anything on the request path of every create is critical infrastructure. Treat it that way. |

**In plain words.** Before Kubernetes saves a new object, it can ask other programs to approve or change it. These programs are called admission webhooks. They are like a security guard at the door. If the guard is told to refuse entry whenever they cannot be reached, and the guard falls asleep, nobody can get in. Here nobody can create or replace pods.

**Step by step.**

1. A policy engine runs as a webhook that checks every pod creation.
2. The webhook is set to fail closed, so no answer means reject.
3. The pods that run the webhook go down or become very slow.
4. The API server calls the webhook and times out.
5. Every pod creation in the matching namespaces is rejected.
6. Crashed pods are not replaced and deployments stall.
7. The webhook's own pods may be blocked too, which makes a deadlock.
8. Engineers remove or relax the webhook configuration and the cluster moves again.

**Key terms.** Admission webhook: An external program the API server asks to validate or change an object. failurePolicy: What the API server does when the webhook cannot be reached. Break-glass: A rare emergency way to bypass a control. Mutating: A webhook that changes an object before it is saved.

**What you see.** Deployments hang. Pods that die are not replaced. Scaling up does nothing. The error says failed calling webhook, and the webhook service has no healthy backends.

**Why it happens.** Admission controllers and webhooks run before an object is saved. If a validating or mutating webhook has failurePolicy Fail and its backend is down or slow, the API server rejects every matching request. That includes the pods that would replace crashed ones, and sometimes the webhook's own pods, which creates a deadlock. The control plane is up but nothing can change.

**How to confirm it.** Events and API errors that mention failed calling webhook, with timeouts or no endpoints. kubectl get validatingwebhookconfigurations and mutatingwebhookconfigurations show which one matches. Pod creation fails across many namespaces at the same time.

**Going deeper (advanced).** ValidatingWebhookConfiguration and MutatingWebhookConfiguration objects define rules, a failurePolicy and a timeout. failurePolicy Fail with a long timeout means every matching create waits and then fails. Use a namespaceSelector or objectSelector to exclude kube-system and the webhook's own namespace, and keep timeouts to a few seconds. Run several replicas with a PodDisruptionBudget and spread them over zones. Use Ignore for advisory checks and Fail only for rules that must hold, with a documented break-glass step that deletes the configuration. Newer clusters offer ValidatingAdmissionPolicy, which runs inside the API server with no network call.

**Fix now.** Restore the webhook backend if you can. If that is not possible, change the failurePolicy to Ignore or delete the webhook configuration so pods can be created, then bring the webhook back and re-enable it.

**Fix for good.** Run webhook backends with several replicas across zones and a PodDisruptionBudget. Exclude kube-system and the webhook's own namespace with a namespaceSelector. Keep timeouts short. Use failurePolicy Ignore for non-critical checks and Fail only for critical ones with a tested break-glass path.

**Trade-offs.** Fail-closed webhooks give strong guarantees but add a hard dependency to every change. Fail-open webhooks keep the cluster moving but let bad objects slip through during an outage.

> **Say it in an interview.** A webhook with failurePolicy Fail is a hard dependency on every create. I scope it, run it highly available, exclude system namespaces and keep a break-glass way to disable it.

<a id="configmap-stale-pods"></a>
### The ConfigMap changed but the pods still use the old values

*Runnable.* Failure: A config change is applied but running pods keep the old values. Fix: Roll the pods on config change or reload the config safely.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A config edit with no pod restart. | The config and the workload were deployed as separate things with no link between them. | A config change is not live until the running processes have read it. |

**In plain words.** A ConfigMap holds settings that pods can use. When a pod starts, it reads those settings. If you change the ConfigMap later, pods that are already running do not automatically notice for most ways of using it. It is like printing a rule book and then editing the master copy. Anyone holding the printed copy still follows the old rules until they get a new one.

**Step by step.**

1. An engineer edits a ConfigMap to change a setting.
2. Kubernetes stores the new value and shows it in kubectl.
3. Pods that read the value as an environment variable keep the old one.
4. Pods that mount it as a file may get the file update after a delay, but the app does not re-read it.
5. New pods that start later read the new value.
6. The fleet now runs a mix of old and new behaviour.
7. Users see inconsistent results depending on which pod answers.
8. A rolling restart makes every pod read the new value.

**Key terms.** ConfigMap: A Kubernetes object that stores non-secret settings. Rolling restart: Replacing pods a few at a time so the service stays up. subPath: A mount option that places one file in a folder and does not receive updates. Checksum annotation: A hash in the pod template that changes when config changes.

**What you see.** Someone updates a ConfigMap to fix a setting. The change shows in kubectl, yet the app still behaves the old way. Some pods behave differently from others, depending on when they started.

**Why it happens.** Values passed as environment variables are read once when the container starts, so a ConfigMap change never reaches a running pod. Files mounted from a ConfigMap do update, after a delay, but most apps read them only at startup. Mounts that use subPath never update at all. The cluster ends up with a mix of old and new behaviour.

**How to confirm it.** Compare the running behaviour with the ConfigMap. Check pod start times against the time of the change. Look at how the value reaches the app: env var, mounted file or subPath. A config hash annotation, if you have one, will differ between pods.

**Going deeper (advanced).** Environment variables are fixed at container start. Files from a ConfigMap volume are updated by the kubelet on a sync period, usually up to a minute or so, using an atomic symlink swap. A subPath mount never receives updates. Most apps need a reload signal or a file watcher to use the new file. A hash of the config in the pod template annotations turns each config change into a normal rolling update, with the same health gates and rollback as a code change. Helm checksum annotations and Kustomize configMapGenerator suffixes do this. Mark ConfigMaps immutable when you can, so changes always create a new object.

**Fix now.** Restart the pods in a rolling way, for example with kubectl rollout restart on the Deployment, so every pod reads the new value.

**Fix for good.** Put a hash of the config in the pod template annotations so any change triggers a rollout. Use tools such as Helm checksum annotations or Kustomize generated names. If the app supports live reload, use mounted files and a reload signal. Validate config before it is applied.

**Trade-offs.** Rolling on every config change is safe and simple but restarts pods, which has a cost for stateful or slow-starting apps. Live reload avoids restarts but needs app support and careful testing.

> **Say it in an interview.** Env vars from a ConfigMap are read at start, so a change does nothing until pods roll. I tie config to a rollout with a checksum annotation so the cluster never runs mixed config.

<a id="latest-tag-drift"></a>
### The :latest tag means different nodes run different code

*Runnable.* Failure: Pods use a mutable tag and each node cached a different image. Fix: Pin images by version or digest and promote the same artifact.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A node replacement or restart that pulls a newer image. | Deploys named a tag that could change, so the manifest no longer described what was running. | If the manifest does not pin the artifact, you cannot say what is running or roll it back. |

**In plain words.** A container image has a name and a tag, like app:latest. A tag is just a label and the owner can move it to point to a new build at any time. If the deployment says latest, two pods started on different days may run different code, and nobody can say which is which. It is like a recipe that says use the newest flour with no date on the bag.

**Step by step.**

1. The Deployment names an image with the latest tag.
2. A new build is pushed and the latest tag moves to it.
3. Existing pods keep running the old build.
4. A node is replaced or a pod restarts and pulls the new build.
5. The Deployment still looks identical, so Kubernetes starts no rollout.
6. Pods in the same group now run different versions.
7. Users see different behaviour depending on which pod answers.
8. The team pins an exact version and rolls it out to every pod.

**Key terms.** Tag: A movable label on a container image. Digest: A fixed hash that names exact image content. imagePullPolicy: A setting for when a node downloads an image. Immutable tag: A tag the registry will not allow to be moved.

**What you see.** Some pods behave differently from others in the same Deployment. A restart suddenly changes behaviour. A rollback does not bring back the old code. Nobody can say which version is running.

**Why it happens.** A tag such as latest can point to a different image tomorrow. Each node caches whatever it pulled first, and the default pull policy for latest is Always while other tags use IfNotPresent. New pods pull the newest image while older pods keep running the old one. The Deployment spec never changed, so Kubernetes sees nothing to roll out.

**How to confirm it.** Compare the image digest of running pods with kubectl get pods -o jsonpath on imageID. Different digests under one tag means drift. Behaviour that changes after a node replacement or pod restart is a strong hint.

**Going deeper (advanced).** The image pull policy defaults to Always for the latest tag and IfNotPresent for others, which is why behaviour differs by tag. Different nodes can also hold different cached layers of a mutable tag when the policy is IfNotPresent. A digest, written as image@sha256, names exact content and cannot move. Produce the artifact once in CI, record its digest, and promote the same digest through every environment. Turn on tag immutability in the registry and have admission policy reject latest. Show version or digest in a pod annotation and on dashboards so incidents can state what is running. Keep old versions available for rollback.

**Fix now.** Pin the Deployment to a specific version or digest that you know is good and roll it out so every pod runs the same image.

**Fix for good.** Never deploy mutable tags to production. Use immutable version tags or digests, produced once by CI and promoted unchanged through environments. Enable tag immutability in the registry. Record the version in an annotation and surface it in dashboards. Keep the previous version available for rollback.

**Trade-offs.** Digests are exact but hard to read, so show the human version beside them. Immutable tags mean every change is a new tag, which needs a good pipeline.

> **Say it in an interview.** A mutable tag is a moving target. I deploy immutable versions or digests, promote the same artifact through environments and make the running version visible.

<a id="gitops-hotfix-reverted"></a>
### A hotfix with kubectl is silently reverted by GitOps

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An emergency edit done directly on the cluster. | The team had GitOps tooling but not the habits and the fast path to match it. | If the source of truth is Git, the fix must go through Git. |

**In plain words.** GitOps means the desired state of the cluster is stored in Git and a tool keeps the cluster the same as Git. If someone changes the cluster by hand, the tool sees a difference and undoes the change. It is like fixing a sign on the wall while a cleaner puts the old sign back every evening, because the master plan still shows the old sign.

**Step by step.**

1. An incident starts and an engineer edits a Deployment with kubectl.
2. The change fixes the problem and the engineer moves on.
3. The GitOps controller compares the cluster with Git on its next sync.
4. It finds a difference and treats it as drift.
5. It sets the object back to what Git says, which removes the fix.
6. The problem returns with no obvious cause.
7. The team finds the sync in the tool's history.
8. They make the same fix in Git and the controller applies it.

**Key terms.** GitOps: Managing the cluster by changing files in Git and letting a tool apply them. Drift: A difference between the live system and its declared state. Self-heal: The controller automatically reverts manual changes. Source of truth: The one place that defines what should be running.

**What you see.** During an incident someone edits a Deployment by hand and the problem goes away. Twenty minutes later the problem returns. The edit has vanished and nobody knows why.

**Why it happens.** With GitOps, a controller such as Argo CD or Flux compares the cluster with Git and brings the cluster back to the Git state, often automatically. A manual kubectl edit is drift, so the controller removes it. The fix was never in the source of truth. The opposite problem also exists: a controller left on auto-sync can roll out a bad commit everywhere.

**How to confirm it.** The GitOps tool shows the application as OutOfSync, and its history shows a sync right before the problem returned. The audit log shows the manual change. A diff between live and Git.

**Going deeper (advanced).** Argo CD and Flux reconcile on an interval and on Git changes, and can self-heal automatically. Pausing auto-sync stops reversion, but the change then lives only on the cluster, so write it down and commit it as soon as possible. A fast path to merge an urgent fix, such as a short review rule for incidents, reduces the pressure to bypass Git. Audit logs show who changed what. Alert when an application stays OutOfSync for longer than a few minutes. Sync windows, manual sync for sensitive environments and progressive delivery limit the damage of a bad commit rolling out everywhere.

**Fix now.** Make the same fix as a commit in Git and let the controller apply it. If you must change the cluster first, pause auto-sync for that application, and write down that you did.

**Fix for good.** Treat Git as the only way to change a managed cluster. Give people a fast path to merge an urgent fix. Alert when something is OutOfSync for long. Limit direct write access and keep an audited break-glass role. Use sync windows and progressive sync for risky changes.

**Trade-offs.** A strict GitOps rule slows the first minutes of an incident, but it keeps the cluster explainable. A break-glass path with a rule to commit afterwards gives speed and a record.

> **Say it in an interview.** In GitOps the cluster follows Git. A manual change is temporary by design. I make the fix in Git, keep a break-glass path and alert on drift.

<a id="multi-cluster-rollout-drift"></a>
### Ten clusters, ten slightly different configurations

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A rollout that behaves differently in one cluster. | Clusters were managed as individual pets with manual changes. | What you test is only what you will run if every cluster is the same. |

**In plain words.** Many companies run several Kubernetes clusters, for different regions or teams. Each one starts the same, but small manual changes pile up over time. After a year, no two are alike. A fix that works in one may fail in another and nobody knows why. It is like a chain of restaurants where every kitchen slowly changes the recipe.

**Step by step.**

1. A company creates clusters at different times from slightly different templates.
2. Engineers make small manual changes to fix local problems.
3. Add-on versions and policies drift apart.
4. A change is tested in one cluster and works.
5. The same change in another cluster meets a different setup and fails.
6. An incident hits only some regions, and the cause is hard to find.
7. Upgrades take weeks because every cluster needs special care.
8. The team defines clusters from one base and rolls changes through rings.

**Key terms.** Fleet: A group of clusters managed together. Ring: A stage in a rollout, such as test, canary or production. Version skew: The gap between versions of components or clusters. Overlay: A small set of changes laid on top of a shared base.

**What you see.** A fix works in one cluster and fails in another. An incident affects only some regions. Nobody can list every difference between clusters. Upgrades take weeks because each cluster needs special handling.

**Why it happens.** Clusters are created at different times and changed by different hands. Small manual changes, local overrides and skipped upgrades pile up. Add-on versions, admission policies and node settings diverge. A change tested in one cluster meets a different environment in the next, so the rollout carries hidden risk.

**How to confirm it.** Diff add-on versions, Kubernetes versions, policies and key settings across clusters on a schedule. Look for clusters that fall behind on upgrades. Compare incident patterns by cluster. Track how many manual changes are made outside the pipeline.

**Going deeper (advanced).** Fleet management tools and GitOps with a shared base and small overlays keep clusters aligned. Define rings such as test, canary and production groups, and require health checks before the change moves to the next ring. Track Kubernetes version skew and add-on versions in one inventory, and alert when a cluster falls behind. Compare clusters with automated diffs on policies, CRDs and node settings. Cluster API or similar tools create clusters from code. Keep the number of clusters as low as your isolation needs allow, since every extra cluster is more drift to manage.

**Fix now.** For an active incident, compare the working and failing clusters first. Fix the specific difference, then record it in code.

**Fix for good.** Define clusters from the same code and the same base with small, explicit overlays. Use a fleet tool or GitOps with a single source of truth. Roll changes through rings: a test cluster, a canary cluster, then the rest, with automatic checks. Run drift detection and set a maximum version skew. Keep the fleet small where you can.

**Trade-offs.** Strict uniformity limits local flexibility. A few explicit overlays keep real needs visible without letting drift grow.

> **Say it in an interview.** A fleet should be cattle. I build clusters from one definition, roll changes through rings, detect drift and limit version skew.

<a id="pull-secret-expiry"></a>
### An expired registry token blocks every new pod

*Runnable.* Failure: The image pull credential expires and new pods cannot pull images. Fix: Rotate it and move to short-lived, automatically refreshed credentials.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A credential reaches its expiry date. | A shared, static credential tied to a person or a date, with no owner or alert. | Anything that expires needs an owner and an alert. Running pods hide the problem until the next change. |

**In plain words.** To start a pod, a node downloads the container image from a registry. Private registries need a password or token, and Kubernetes stores it in a pull secret. If that token has an expiry date, it stops working on that date. Pods that are already running do not need it again, so nothing seems wrong. The failure shows up the next time any pod starts.

**Step by step.**

1. A team creates a pull secret from a token that has an expiry date.
2. Pods run happily for weeks and months.
3. The token expires and nobody is told.
4. Running pods are unaffected because they already hold their image.
5. A deploy, a node replacement or an autoscale event starts a new pod.
6. The node cannot pull the image and the pod enters ImagePullBackOff.
7. Every new pod fails the same way, so capacity and releases are blocked.
8. The team rotates the credential and moves to short-lived automatic credentials.

**Key terms.** Registry: A server that stores container images. imagePullSecret: A Kubernetes secret that holds registry credentials. ImagePullBackOff: A pod state meaning the image cannot be downloaded and Kubernetes is waiting before it retries. Workload identity: A way for pods to prove who they are without stored passwords.

**What you see.** Everything looks fine until pods restart or nodes are replaced. Then new pods stay in ImagePullBackOff with an unauthorized error. Pods that were already running are healthy, so the damage grows slowly as pods churn.

**Why it happens.** Many clusters pull private images using a Secret that holds a registry username and token. If that token belongs to a person or has an expiry date, it silently stops working. Running pods already have their image, so nothing breaks at first. Every new pod, node replacement, autoscale or rollout then fails to pull, and the outage appears during the next scale-up or deploy.

**How to confirm it.** ImagePullBackOff or ErrImagePull events with 401 or unauthorized. The same failure for every namespace that uses the secret. The registry audit log showing denied pulls. A calendar of token expiry dates that nobody owns.

**Going deeper (advanced).** Image pulls are done by the kubelet on each node, using the imagePullSecrets of the pod or its service account. Node-level credential providers and cloud workload identity can fetch short-lived tokens without a stored secret. Static tokens tied to a person break when that person leaves. Failures are slow to appear because they follow pod churn, so test by replacing a node on purpose or pulling an image on a fresh node. Mirror critical images in a second registry and keep base images cached on nodes. Track credential expiry in one inventory and alert well ahead.

**Fix now.** Create a new credential and update the pull secret in every namespace. Restart or delete the stuck pods so they retry. Check that new nodes can pull too.

**Fix for good.** Do not use personal access tokens for pull secrets. Use cloud workload identity or node roles, or a credential provider that issues short-lived tokens and refreshes them. Track expiry dates and alert 30 days ahead. Mirror critical images so one registry problem is not a full outage. Test a node replacement regularly.

**Trade-offs.** Short-lived credentials need an automated refresher, which is another component to run. They remove a silent date-based failure and reduce the damage of a leaked token.

> **Say it in an interview.** A static token with an expiry date is a time bomb that only goes off on the next scale-up. I use workload identity or auto-refreshed credentials and alert on expiry.

<a id="sidecar-startup-race"></a>
### The app starts before its sidecar proxy and the first calls fail

*Runnable.* Failure: The app container starts before the proxy sidecar is ready. Fix: Hold the app until the sidecar is ready and use native sidecar support.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Every pod start, scale-up and rollout. | The app assumed the network was ready the moment it started. | Start-up and shut-down order are part of the design, not an accident. |

**In plain words.** A sidecar is a helper container that runs next to your app in the same pod. A common helper is a proxy that handles the network. Containers in a pod can start at the same time. If your app tries to call another service before its helper is ready, the call fails. It is like a driver starting to drive before the seat belt is fastened and the road is open.

**Step by step.**

1. A pod starts with an app container and a proxy sidecar.
2. Both containers start at nearly the same time.
3. The app is ready first and makes its first outbound calls.
4. The proxy has not loaded its configuration, so the calls fail.
5. The app logs connection refused or timeouts for a few seconds.
6. The proxy becomes ready and traffic starts to work.
7. This repeats on every pod start, scale-up and rollout.
8. The team makes the app wait for the sidecar and adds retries.

**Key terms.** Sidecar: A helper container that runs in the same pod as the app. Init container: A container that runs to completion before the app containers start. Lifecycle hook: A command Kubernetes runs when a container starts or stops. Service mesh: A layer of proxies that manage traffic between services.

**What you see.** Each time pods start, the first seconds produce connection refused or timeout errors on outbound calls. The pod then settles and works. Jobs that start and call another service immediately fail on their first attempt. The pattern repeats on every deploy.

**Why it happens.** A service mesh or logging agent often runs as a sidecar container in the same pod. Containers in a pod can start at the same time with no guaranteed order. If the app makes network calls before the proxy has its configuration, traffic is blocked or dropped. The same problem happens at shutdown if the proxy exits before the app finishes its last requests.

**How to confirm it.** Errors that cluster in the first seconds after pod start. Logs showing the app ready before the proxy. A rise in failures during every rollout. Jobs that fail only on the first try.

**Going deeper (advanced).** Kubernetes does not guarantee start order between normal containers, though init containers run first and in order. Native sidecar containers, available in newer versions, are init containers with restartPolicy Always, which start before the app and stop after it. Before that, teams used a postStart hook or a wait script. At shutdown the same race can reverse, with the proxy exiting while the app still has requests in flight, so use a preStop delay and drain. Add retries with backoff for early calls and test cold starts under load. Watch error rates in the first seconds after pod start.

**Fix now.** Add a startup delay or a wait for the proxy to be ready before the app starts its work. Add retries for early calls.

**Fix for good.** Use native sidecar support in newer Kubernetes versions, which starts the sidecar first and keeps it until the app stops. Otherwise use a lifecycle hook or a startup check that waits for the proxy. Make early calls retry with backoff. Test cold starts and shutdowns under load.

**Trade-offs.** Waiting for the sidecar makes pods slower to start. It is a small, predictable delay compared with a burst of failed requests on every deploy.

> **Say it in an interview.** Containers in a pod do not start in a fixed order. I make the app wait for its sidecar, use native sidecar support where it exists, and add retries for early calls.

---

## Operations

<a id="alert-fatigue"></a>
### Alert fatigue: the page that matters is ignored

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A real incident arrives in a sea of noise. | Alerts are on causes, not symptoms, and are never pruned, so people learn to ignore them. | Page on user-visible symptoms using SLO burn rates and review the pager regularly. |

**In plain words.** An alert is a message that wakes someone up when something looks wrong. If most of those messages are false alarms, people stop trusting them. It is like a car alarm that goes off every night, so nobody looks outside when a real thief shows up. Here the on-call engineer gets dozens of pages and a real incident is lost in the noise.

**Step by step.**

1. Over months, each incident adds a new alert and nobody removes old ones.
2. Alerts on causes such as CPU or a single pod fire dozens of times a night with no user impact.
3. The on-call engineer starts acknowledging pages without reading them just to make them stop.
4. Sleep suffers and trust in the pager drops. People mute channels and tune out.
5. A real outage page arrives and looks the same as the noise. It is acknowledged and ignored, or seen hours later.
6. Customers notice first and support tickets flood in before engineers react.
7. The postmortem says the alert fired but was missed. The team prunes alerts and moves to symptom-based paging.

**Key terms.** SLO: Service level objective, a target such as 99.9 percent of requests succeeding. Burn rate: How fast the error budget is being used compared with the planned pace. Toil: Repetitive manual work that does not improve the system.

**What you see.** On-call gets 50 pages a night, most of them noise. A real incident starts and the page is acknowledged and ignored, or found late in the morning.

**Why it happens.** Alerts on causes (CPU, disk, a single pod) fire constantly and do not map to user pain. People learn to ignore pages. Static thresholds are too tight at peak and too loose at night. Every incident adds a new alert and nobody removes old ones.

**How to confirm it.** Pages per shift, share that needed action, time to acknowledge, repeat offenders. Postmortem notes that say 'the alert fired but we missed it'.

**Going deeper (advanced).** The core problem is precision. Pages should be urgent, actionable and real, so measure the share of pages that led to a human action, pages per shift, and time to acknowledge. Cause-based alerts such as CPU or disk rarely map to user pain, and static thresholds are wrong at both peak and night. Replace them with SLO burn-rate alerts over multiple windows. A fast window such as one hour with a high burn rate pages, and a slow window such as a few days with a low burn rate opens a ticket. A partial fix silences alerts without a monthly review, so the noise grows back.

**Fix now.** Silence or downgrade the noisiest alerts. Route low urgency to a channel or a ticket.

**Fix for good.** Page on symptoms tied to SLOs: multi-window burn-rate alerts (fast burn pages, slow burn tickets). Every page must be urgent, actionable and real. Add a runbook link to every alert. Review the pager monthly and delete or fix the noisy ones. Track toil. Use alert grouping and deduplication.

**Trade-offs.** Fewer alerts risks missing a failure mode. Cover causes with dashboards and low-urgency tickets, not pages.

> **Say it in an interview.** I page on user-visible symptoms using burn-rate alerts on SLOs. Everything else is a ticket or a dashboard. Every page needs a runbook, and I review the pager like a product.

<a id="untested-restore"></a>
### Backups exist but the restore has never been tested

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Data loss, corruption or an accidental delete. | Backups were assumed to work. Restores were never tested or timed, and copies lived in the same blast radius. | A backup you have not restored is a hope. Test restores and keep isolated copies. |

**In plain words.** A backup is a copy of your data kept in case the original is lost. A restore is the act of bringing that copy back. Many teams make backups but never try restoring them. It is like owning a spare key without ever checking it fits the lock. Here the team finds out during an emergency that the backup is empty, old, locked or far too slow.

**Step by step.**

1. An engineer runs a bad delete, or a bug corrupts data in the main database.
2. The team reaches for the latest backup and finds the job has been failing quietly for weeks.
3. Another copy exists but it is encrypted with a key nobody can access.
4. A third copy is in the same account and region as the data and was also affected or deleted.
5. The team starts a restore and learns it takes about 14 hours, far above what the business expected.
6. The service stays degraded or read-only while data is rebuilt, and recent writes since the backup are lost.
7. Afterwards the team adds restore tests, off-account copies and a timed runbook.

**Key terms.** RPO: Recovery point objective, the most data loss you accept, measured in time. RTO: Recovery time objective, the longest outage you accept. Immutability: A setting that stops anyone from changing or deleting data for a set time. Blast radius: How much a single mistake or attack can reach.

**What you see.** After a data corruption or an accidental delete the team discovers the backup is empty, too old, encrypted with a key nobody can use, or takes 14 hours to restore.

**Why it happens.** A backup is only a hypothesis until it is restored. Jobs fail silently, snapshots are in the same account and region as the data, retention is shorter than the time to notice a problem, and the restore path was never timed. Ransomware and bad deletes can reach backups in the same blast radius.

**How to confirm it.** Last successful backup age. Restore test results and duration. Whether backups are copied to a separate account and region with delete protection.

**Going deeper (advanced).** The numbers that matter are RPO (how much data you can lose) and RTO (how long you can be down), and only a timed restore proves them. Check backup age, restore success and restore duration as metrics, not just job exit codes. Keep copies in a separate account and region with immutability such as object lock, so a compromised credential or a bad delete cannot reach them. Retention must exceed the time it takes to notice corruption, which is often days. A partial fix adds more backups without ever restoring one. Include keys, secrets and schema migration steps in the runbook, because a restored database that nobody can decrypt or connect to is still an outage.

**Fix now.** Take a fresh backup now and copy it out of the blast radius. Start the restore early to learn how long it takes.

**Fix for good.** Automated restore tests (restore to a scratch environment and run checks), measured against RPO and RTO. Cross-account, cross-region copies with immutability (object lock). Point-in-time recovery. Alert on backup age. A written, rehearsed runbook. Include secrets and keys in the plan.

**Trade-offs.** Restore tests cost money and time. They are cheaper than finding out during an incident.

> **Say it in an interview.** A backup you have not restored is not a backup. I automate restore tests, copy backups to a separate account with immutability, and know my real RTO.

<a id="secret-rotation"></a>
### A secret rotation breaks production

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A scheduled credential rotation. | Apps read secrets once at start and the rotation process has no overlap window or reload path. | Rotation is a deploy. Use two valid credentials, automatic reload and one source of truth. |

**In plain words.** A secret is a password or key a program uses to prove who it is. Rotation means replacing it on a schedule so a stolen one stops working. The trouble is that programs usually read the secret once when they start. It is like changing the lock on a door while some people still hold the old key. Here the new secret was correct but running pods kept using the old one.

**Step by step.**

1. A scheduled job creates a new credential and invalidates the old one in the secrets store.
2. Running pods keep the old value in memory because they only read it at startup.
3. The first requests that need the credential fail with authentication errors.
4. Failures spread as connection pools recycle and try to reconnect with the old value.
5. Some services work, because they were restarted after the rotation, which makes the problem look random.
6. On-call notices errors begin at the rotation time and that pod start times are older than the secret version.
7. The affected deployments are rolled so they load the new value, and errors stop within a few minutes.

**Key terms.** Secret: A password, token or key that proves an identity to another system. Rotation: Replacing a secret with a new one on a schedule. Dual credentials: Two valid secrets at the same time so a switch can happen safely.

**What you see.** After a scheduled credential rotation some services fail to authenticate. The new secret is correct but pods are still using the old one.

**Why it happens.** Applications read secrets at start and keep them. A rotation that replaces the value without a rollout leaves old values in memory. Systems with a single credential have a moment where old and new are not both valid. Secrets copied into many places are rotated in only some of them.

**How to confirm it.** Authentication failures start at the rotation time. Pod start time older than the secret version. Inventory shows copies of the secret.

**Going deeper (advanced).** Rotation is really a deploy, so treat it with the same safety. The safest pattern is dual credentials, where the old and new values are both valid during an overlap window, and the app moves to the new one before the old is revoked. Apps should reload secrets on change or a controller should trigger a rollout when the secret version changes. Copies of the same secret in many places are the usual cause of partial rotation, so keep one source and use references. Check authentication failure rate by service and compare pod start times against secret version. A partial fix is rotating more often without fixing reload, which just creates more outages.

**Fix now.** Roll the affected deployments so they reload. Re-issue the old credential if the provider allows.

**Fix for good.** Dual credentials during rotation (two valid at once). Apps reload secrets without a restart or a rollout is triggered on change (reloader). Keep one source of truth (a secrets manager) with references instead of copies. Rotate often enough to make it routine. Alert on secrets near expiry. Test rotation in staging first.

**Trade-offs.** Dual-valid windows are a small security cost. The alternative is an outage.

> **Say it in an interview.** Rotation is a deploy. Two valid credentials at once, automatic reload, one source of truth, and a regular rehearsal.

<a id="slo-policy"></a>
### The error budget is gone and nobody acts on it

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The error budget runs out. | The SLO has no agreed consequence, so product and reliability goals never trade off explicitly. | An SLO is a contract. Write the policy in advance and review the budget every week. |

**In plain words.** An SLO is a target for how reliable a service should be, for example 99.9 percent of requests succeed. The error budget is the small amount of failure that target allows. If the budget runs out, a good team slows feature work and fixes reliability. Here the budget was gone for two months and nothing changed, so the target was only a number on a screen.

**Step by step.**

1. The team sets an SLO and builds a dashboard but never agrees what happens when it is missed.
2. A few incidents and slow releases use up the monthly error budget.
3. The dashboard turns red and the meeting notes it, but the release schedule stays the same.
4. More risky changes ship and the budget stays negative for a second month.
5. Customers see repeated failures while reliability work is pushed to next quarter again.
6. Leadership asks why the SLO is red and finds there was never a policy to act on it.
7. The team writes a budget policy with clear triggers and freezes risky changes until the budget recovers.

**Key terms.** SLI: Service level indicator, the measured number such as the share of successful requests. Error budget: The amount of failure the SLO allows over a period. Burn rate: How quickly the error budget is being used.

**What you see.** The SLO has been missed for two months. Releases continue as usual. Reliability work is always next quarter.

**Why it happens.** An SLO without a policy is only a dashboard. Teams that are not accountable for the budget will trade it away for features. Leadership sees the number but nothing changes when it is red.

**How to confirm it.** Budget remaining per service per window. History of budget exhaustion versus actions taken.

**Going deeper (advanced).** An SLO without an agreed policy has no force, because nothing trades reliability against features. The policy should be agreed in advance with product and engineering and define actions at thresholds, for example a review at about half the budget burned, slowing risky changes at a higher level and a freeze except for reliability fixes at exhaustion. Use burn-rate alerts for urgency and a windowed budget report for planning. Make sure the SLI measures what users feel, such as success at the edge, or the budget will look healthy while users suffer. Tie postmortem actions to the biggest budget consumers. A partial fix is a freeze that leadership does not back, which teams route around.

**Fix now.** Declare the budget policy trigger: freeze risky changes and spend the capacity on the top reliability causes.

**Fix for good.** Write an error budget policy agreed with product and engineering: what happens at 50, 75 and 100 percent burned (review, slow down, freeze except for reliability fixes). Use burn-rate alerts for urgency. Review budget in the weekly ops meeting. Tie postmortem actions to the biggest budget consumers. Compute the remaining budget from the SLI data on a shared dashboard so everyone sees the same number.

**Trade-offs.** A freeze slows features. That is the intended trade, and it only works when leadership backs it.

> **Say it in an interview.** An SLO is a contract between product and engineering. The policy says what we do when the budget runs out. I make it explicit, agreed in advance, and visible every week.

<a id="disk-full"></a>
### A disk fills up and writes start failing

*Runnable.* Failure: The database volume reaches 100 percent. Fix: Free and grow the volume, then fix the cause (retention and rotation).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Log, table or WAL growth fills the volume. | No growth-rate alerting, retention policy or ownership of storage headroom. | Alert on time to full, not percent used, and own retention. |

**In plain words.** A disk is where a server stores files, databases and logs. When it fills, the server cannot save anything new. It is like a notebook with no pages left. Here reads still worked but writes failed with no space left on device. Databases often stop on purpose to protect the data they already have.

**Step by step.**

1. Logs without rotation, a growing table or stuck replication slowly use up the volume.
2. Usage passes 80 percent and nobody notices because the alert only fires at a high percent.
3. A burst of writes, a large query or a stuck replica pushes the volume to 100 percent.
4. The database or log writer fails with no space left on device and refuses new writes.
5. Customers see errors on anything that saves data while reads may still work.
6. The node may go NotReady or the database crashes and refuses to start until space is freed.
7. On-call frees space, drops the stuck replication slot or expands the volume, and writes resume.

**Key terms.** WAL: Write-ahead log, a file where a database records changes before applying them. Replication slot: A marker that makes a database keep log files until a replica has read them. Log rotation: Starting a new log file and deleting old ones on a schedule.

**What you see.** Reads work, writes fail with 'no space left on device'. A database or log volume is at 100 percent. Sometimes the node goes NotReady or the database crashes and refuses to start.

**Why it happens.** Disks fill slowly and then all at once. The usual causes are logs without rotation, a table that grew faster than planned, WAL or binlog files kept because a replica or consumer is stuck, core dumps, and temp files from big queries. Databases stop accepting writes to protect data.

**How to confirm it.** Volume usage and the growth rate (predict time to full). Largest directories (du) and tables. Replication slots holding WAL. Log volume per service.

**Going deeper (advanced).** Disks fill in an S-curve, so alert on predicted time to full (for example under 24 hours) as well as percent used. Common holders of space are unrotated logs, WAL or binlog retained for a stalled replica or replication slot, core dumps and temp files from large sorts. Check the largest directories with du, table and index sizes, and replication slot lag. Note that deleting a file still held open by a process does not free space until the process closes it. Dropping a replication slot frees WAL but breaks that consumer, so confirm it is dead first. A partial fix expands the volume without finding the growth source, which only delays the next outage.

**Fix now.** Free space: rotate or delete old logs, drop the stuck replication slot only after checking what depends on it (that consumer will need a full resync), expand the volume online if the platform allows.

**Fix for good.** Alert on predicted time to full (for example under 24 hours) not only on percent. Log rotation and retention. Storage autoscaling where available. Table partitioning and archiving. Quotas for ephemeral storage on pods. Keep headroom of 20 percent or more.

**Trade-offs.** Autoscaling storage can hide runaway growth and cost, so alert on growth rate as well.

> **Say it in an interview.** Alert on time to full, not percent used. Rotate logs, retain with intent, and watch for things that hold space like stuck replication slots.

<a id="observability-cost"></a>
### A log flood or cardinality explosion breaks observability

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new high-cardinality label or a log loop. | No limits on label values or log volume, and critical alerting shares the big pipeline. | Observability is production with a budget. Limit cardinality and protect the alert path. |

**In plain words.** Observability means the logs, metrics and traces that let you see what your systems are doing. These tools store data, and the amount of data costs money and resources. A metric label with a different value for every user makes millions of separate series. It is like a filing cabinet that gets a new drawer for every visitor. Here the bill doubled and the monitoring system struggled just when it was needed.

**Step by step.**

1. A developer adds a label such as user ID or full URL to a metric, or leaves debug logging on.
2. Each new value creates a new time series, and series count climbs from thousands to millions.
3. An error loop or debug mode also adds gigabytes of logs per hour.
4. Ingestion and storage costs jump and the bill doubles overnight.
5. Dashboards time out and the metrics backend runs low on memory.
6. An incident starts and the team's own dashboards and alerts are slow or missing.
7. The team drops or samples the offending data, lowers log levels, and adds limits and a separate critical alert path.

**Key terms.** Cardinality: The number of distinct values a label can take. Time series: A single metric with one set of label values tracked over time. Sampling: Keeping only a share of the data to save cost.

**What you see.** The monitoring bill doubles overnight. Dashboards time out. Sometimes the metrics backend runs out of memory exactly during an incident.

**Why it happens.** Each unique combination of label values creates a time series. A label with user IDs, request IDs or full URLs creates millions of series. Debug logging left on, or an error loop, can emit gigabytes per hour. The system you need during an incident is the first to degrade.

**How to confirm it.** Active series count by metric and by label. Log volume by service. Ingestion and cost dashboards. The top ten metrics by cardinality.

**Going deeper (advanced).** Time series cost scales with the number of unique label combinations, so unbounded labels such as IDs, URLs and raw error text are the main danger. Look at active series per metric and per label, log volume per service and the top metrics by cardinality. Enforce limits at the pipeline, with per-team cardinality quotas and alerts. Sample the happy path for traces and debug logs but keep errors and slow requests at full fidelity. Keep a small, separate, always-on path for critical alerts that does not depend on the main pipeline, so it still works when that pipeline is overloaded. A partial fix deletes one bad metric and has no guardrail for the next.

**Fix now.** Drop or sample the offending metric or log source. Lower the log level. Add an exclusion filter.

**Fix for good.** Rules for labels: bounded values only. Cardinality limits and alerts per team. Sampling for traces and debug logs. Tiered retention (hot, warm, archive). Cost visibility by service. Keep a small, separate, always-on path for critical alerts that does not depend on the big pipeline.

**Trade-offs.** Sampling loses rare events. Keep errors and slow traces at 100 percent and sample the happy path.

> **Say it in an interview.** Observability is a production system with a budget. I limit cardinality, sample the happy path, keep errors at full fidelity and protect the critical alert path.

<a id="secrets-in-git"></a>
### A secret is committed to a repository

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A secret committed to a repository. | Long-lived, broad credentials copied into many places with no scanning. | Rotate first. Prevent with scanning, short-lived credentials and least privilege. |

**In plain words.** A secret is a password or key that gives access to a system. Developers sometimes commit one into a code repository by mistake. Automated bots watch public repositories and grab keys within seconds. Deleting the file later does not help, because the history is kept. It is like posting your house key on a notice board and then removing the note.

**Step by step.**

1. A developer commits a cloud key or token to a repository by mistake.
2. The commit is pushed, and a public or widely shared copy now exists.
3. Bots that scan new commits find the key within seconds or minutes.
4. Unusual API calls or cloud spend start to appear using that key.
5. A scanner or an outsider reports the leak to the team.
6. On-call revokes and rotates the key first, then reviews what it did in the audit logs.
7. The team adds secret scanning, short-lived credentials and least privilege roles.

**Key terms.** Secret scanning: A tool that checks code and history for passwords and keys. OIDC federation: A way for a workload to get short-lived credentials by proving its identity instead of using a stored key. Least privilege: Giving an identity only the access it needs and nothing more.

**What you see.** A scanner or a stranger tells you a cloud key or API token is in a public or widely shared repo. Unusual API calls or cloud spend appear within minutes.

**Why it happens.** Keys in code, env files, CI logs and container images get copied everywhere. Bots scan public commits within seconds. Removing the commit does not remove it from history, forks and caches. A long-lived key with broad permissions turns a small mistake into a breach.

**How to confirm it.** Secret scanning in CI and on the platform. Cloud audit logs for the key's use from unknown IPs. Billing anomalies.

**Going deeper (advanced).** Treat any exposed secret as public forever, because history, forks, caches and clones persist. Rotate first, then investigate using cloud audit logs for activity from unknown IPs and billing anomalies. Prevent with pre-commit and CI secret scanning, plus platform push protection that blocks high-confidence patterns. Replace static keys with short-lived credentials, for example OIDC federation and workload identity, and keep roles least-privilege so a leaked key has a small blast radius. Secrets also leak through CI logs, env files and container image layers, so scan those too. A partial fix removes the commit and never rotates the key.

**Fix now.** Revoke and rotate the key first. Then look at what it did. Remove it from history afterwards if useful, but treat it as public forever.

**Fix for good.** Pre-commit and CI secret scanning (gitleaks). Short-lived credentials with OIDC and workload identity instead of static keys. Least privilege roles. A secrets manager with references, not copies. Alerts on anomalous key use. Practise the rotation runbook.

**Trade-offs.** Short-lived credentials need identity plumbing. Scanning has false positives, so tune it and keep it blocking for high-confidence patterns.

> **Say it in an interview.** Rotate first, investigate second. Prevent with scanning, short-lived credentials and least privilege so a leak has a small blast radius.

<a id="clock-skew-cron"></a>
### Clock skew and everyone's cron at :00

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A drifting clock or a job at minute zero. | Time sync is not monitored and schedules are round numbers shared across the fleet. | Time is a dependency. Monitor offset and add jitter to schedules. |

**In plain words.** Computers keep their own clocks, and they can drift apart. Many security checks, such as signed tokens and TLS certificates, need clocks to agree within a few seconds. Separately, if every scheduled job runs exactly on the hour, they all hit the same database at the same moment. It is like everyone leaving work at five and jamming the same road.

**Step by step.**

1. A host's clock drifts because time sync is broken or not watched.
2. A signed token issued by one host looks not yet valid on a host whose clock is behind.
3. On another host the same token looks expired, so a few requests are rejected.
4. Meanwhile many cron jobs and cache TTLs are set to round numbers like minute zero.
5. At the top of each hour all jobs start together and load on the shared database jumps.
6. Latency spikes on the hour and then falls back, producing a sharp sawtooth pattern.
7. The team fixes time sync, moves heavy jobs by a few minutes and adds jitter.

**Key terms.** NTP: Network Time Protocol, a way for computers to keep their clocks in sync. Clock skew: The difference between two computers' clocks. Jitter: A small random offset added to timing so many things do not happen at once. Monotonic clock: A clock that only moves forward and is safe for measuring durations.

**What you see.** Tokens are rejected as 'not yet valid' or 'expired' on a few hosts. Separately, every hour on the hour latency spikes and the database load jumps.

**Why it happens.** Signed tokens, TLS and distributed locks rely on clocks that agree within seconds. A node with a drifting clock breaks them. Scheduled jobs that all run at minute zero hit shared dependencies at the same moment, and so do caches whose TTL is a round number.

**How to confirm it.** NTP offset per host. Rejections that map to specific nodes. Load graphs with sharp peaks on the hour.

**Going deeper (advanced).** Clock problems show up as rejections that map to specific nodes, so graph NTP or chrony offset per host and alert on it. Use the provider time service on every node and allow a small skew window when validating token timestamps. Avoid logic that needs exact clock agreement, for example locks that rely on wall-clock lease expiry without fencing. Use monotonic time for measuring durations, since wall clocks can jump. For the on-the-hour spikes, add random jitter to cron schedules and cache TTLs so expiry spreads out, and stagger heavy jobs. A partial fix moves one job and leaves the same shape for the next team.

**Fix now.** Fix time sync on the affected nodes (chrony or the cloud time service). Move the heaviest cron jobs by a few minutes.

**Fix for good.** Use the provider time sync on every node and alert on offset. Add random jitter to cron schedules and to TTLs. Allow a small clock skew in token validation. Avoid correctness that depends on exact clocks. Use monotonic time for durations.

**Trade-offs.** Jitter makes schedules less predictable for humans. It is worth it for shared dependencies.

> **Say it in an interview.** Time is a dependency. I monitor offset, tolerate small skew, and add jitter to anything scheduled so the whole fleet does not wake up at the same second.

<a id="postmortem-no-actions"></a>
### The same incident happens again because actions never finish

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The same failure returns. | Follow-up actions have no owner, date or priority and compete with feature work. | Learning is measured by the changes you ship, not by the documents you write. |

**In plain words.** A postmortem is a write-up after an incident that explains what happened and what to change. It only helps if the changes are actually made. Here the write-up was good, but the follow-up tasks stayed open and the same failure came back months later. It is like writing a careful note about a leaky roof and never calling the roofer.

**Step by step.**

1. An incident ends and the team writes a clear postmortem with a list of actions.
2. The actions have no owner, no due date and no priority.
3. They sit in a document while feature work fills the next sprints.
4. The review meeting praises the write-up and moves on without checking progress.
5. Weeks pass and the oldest actions are still open as the team's attention shifts.
6. About three months later the same failure returns and customers are hurt again.
7. The team picks the top actions, gives them owners and dates and tracks them with feature work.

**Key terms.** Postmortem: A written review of an incident that covers causes and follow-up actions. Blameless: A culture that looks for system causes instead of punishing individuals. Error budget policy: An agreed set of actions to take when reliability falls below target.

**What you see.** The postmortem is well written and the same failure returns three months later. The action items are still open.

**Why it happens.** Actions without owners, dates and priority compete with feature work and lose. Blameless does not mean consequence-free. Review meetings celebrate the write-up and not the follow-through. Lessons stay in a document instead of changing a system.

**How to confirm it.** Share of postmortem actions completed within 30 days. Repeat incidents by cause. Age of the oldest open action.

**Going deeper (advanced).** Blameless means no punishment for people, not no accountability for follow-through. Measure the share of actions completed in 30 days, the age of the oldest open action and the repeat rate by cause. Put every action in the same tracker as feature work with an owner, a date and a priority, and review open ones in a regular ops meeting. Keep the list short and focused on actions that would have prevented or shortened the incident, and mark which ones are mitigation and which are prevention. Link reliability work to the error budget policy so it can win against features when the budget is low. A partial fix is a longer action list, which makes completion less likely.

**Fix now.** Pick the top two actions that would have prevented this one, give them owners and dates, and put them on the team roadmap.

**Fix for good.** Every action has an owner, a date and a priority, and lives in the same tracker as feature work. Review open actions in the weekly ops review. Use the error budget policy to make reliability work win when the budget is low. Track repeat incidents as a leadership metric. Share learnings broadly.

**Trade-offs.** Fewer, better actions beat long lists. Cap the list and honestly drop what will never be done.

> **Say it in an interview.** A postmortem is finished when the system is safer, not when the document is published. I track action completion and repeat incidents as the real measure.

<a id="oncall-burnout"></a>
### On-call burnout and a single point of knowledge

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A hard incident while the usual expert is away or tired. | Knowledge is concentrated, alerts are noisy and runbooks are thin. | Reliability is a people system. Cut noise, spread knowledge and watch load per person. |

**In plain words.** On-call means being ready to respond to problems outside normal hours. If the same few people always handle hard incidents, they get tired and others never learn. It is like a shop where only one person knows how to open the safe. Here one engineer solved every hard problem, people dreaded the pager and nobody else could restore service when that person was away.

**Step by step.**

1. Noisy alerts and thin runbooks make most pages hard to handle without deep knowledge.
2. The most experienced engineer solves the hard incidents because they are the fastest.
3. That person gets paged more often, including at night and on weekends.
4. Others stay unfamiliar with the systems and rely on the expert more.
5. The expert gets tired, and people start to dread on-call and some resign.
6. An incident hits while the expert is away and the team takes much longer to restore service.
7. The team cuts alert noise, writes runbooks, adds shadowing and rebalances the rotation.

**Key terms.** Bus factor: The number of people who would need to be lost before a system becomes unmanageable. Shadowing: Learning on-call by following an experienced engineer during incidents. Game day: A planned practice where the team simulates an incident. Toil: Repetitive manual work that does not improve the system.

**What you see.** One engineer solves every hard incident. People dread on-call. Resignations start. Nobody else can restore the system when that person is away.

**Why it happens.** Noisy pages, missing runbooks and a hero culture concentrate knowledge. The people who fix things fastest get paged most, which burns them out. A team that cannot hand off cannot scale, and a bus factor of one is an outage waiting for a vacation.

**How to confirm it.** Pages per person and out-of-hours pages. Who resolves incidents (concentration). Time to resolve when the usual expert is away. Survey and attrition signals.

**Going deeper (advanced).** This is a people and systems problem. Measure pages per person, out-of-hours pages, who resolves incidents (concentration) and time to resolve when the usual expert is absent. Fix noisy alerts first, since that is the biggest source of load. Write runbooks for every page and have someone who did not write them test them. Use shadow and reverse-shadow on-call, where the new person leads with the expert as backup, and run game days that rotate roles. A partial fix adds people to the rotation without reducing noise or sharing knowledge, so burnout just spreads.

**Fix now.** Rebalance the rotation, protect the overloaded person, and pair a second engineer on the next incident.

**Fix for good.** Fix noisy alerts first. Runbooks for every page, tested by someone who did not write them. Shadow and reverse-shadow on-call. Incident commander training. Fair rotation with compensation and recovery time. Game days that rotate roles. Measure toil and keep it below a cap such as 50 percent, a common guideline.

**Trade-offs.** Spreading knowledge slows individual incidents in the short term. It is the only way to scale a team and keep people.

> **Say it in an interview.** Reliability is a people system. I cut alert noise, write runbooks others can use, train through shadowing and game days, and watch load per person.

<a id="logging-takes-down-service"></a>
### The logging pipeline takes the application down with it

*Runnable.* Failure: The log pipeline blocks the app. Fix: Asynchronous, bounded, drop-on-overflow logging.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A sudden burst of log volume, for example a retry storm writing error lines. | The logging path was assumed to be free and had no limit and no failure mode defined. | Every dependency needs a failure mode. That includes the ones that help you debug. |

**In plain words.** Applications write log lines so people can debug them later. A log agent collects those lines and sends them to a central place. If that central place is slow, the lines pile up. Like a sink with a blocked drain, the water backs up into the room. If the app waits for each log write, it slows down too, and a tool meant to help becomes the problem.

**Step by step.**

1. A retry storm makes services write error lines at ten times the normal rate.
2. The log collector cannot keep up and its queue grows.
3. Agents on each host buffer the lines in memory or on disk and the buffers grow.
4. Application threads that write logs synchronously start to block on a full buffer.
5. Request latency climbs, queues build up and health checks start to fail.
6. Hosts run low on memory or disk and some processes are killed.
7. Engineers turn off log shipping and the service recovers within a minute or two.

**Key terms.** Log agent: A small program on a host that reads logs and ships them elsewhere. Backpressure: A slow consumer forcing the producer to slow down or wait. Bounded buffer: A queue with a fixed maximum size. Drop policy: A rule for what to discard when the buffer is full.

**What you see.** The log aggregator is slow or full. Applications start blocking, memory climbs, and request latency rises. Turning off log shipping makes everything recover.

**Why it happens.** Logging is on the request path more often than people think. If the log call is synchronous or the buffer is unbounded, a slow collector backs up into the application. Disk based buffers fill up. The tool built to help in an incident becomes the cause of one.

**How to confirm it.** Application threads blocked in a logging call. Growing in-memory or disk buffers on log agents. Recovery after disabling the log sink. Error rates correlated with log volume spikes.

**Going deeper (advanced).** Check where the log call sits. A synchronous write to a pipe, a socket or a full disk will block the request thread. Bounded in-memory queues with a drop policy keep the app responsive, and you should count drops as a metric. Watch agent memory, disk buffer size, and the lag between write time and ingest time. Disk buffers need a hard cap or they fill the node volume and hurt every pod on it. A partial fix is a bigger buffer, which only delays the failure. The better fix is to rate limit noisy loggers at the source and to give the agent its own resource limits so it cannot starve the app.

**Fix now.** Disable or sample the noisy log source. Switch the agent to drop on overflow. Restart blocked processes.

**Fix for good.** Make logging asynchronous with bounded buffers that drop instead of block. Rate limit noisy loggers. Separate the agent resources from the app. Treat the telemetry pipeline as a service with its own capacity and alerts.

**Trade-offs.** Dropping logs under pressure loses some evidence. That is the right trade because the service stays up, and metrics still show what happened.

> **Say it in an interview.** Observability must never block production. I use bounded, non-blocking logging, set drop policies and monitor the telemetry pipeline like any other dependency.

<a id="healthcheck-checks-db"></a>
### The health check depends on the database and kills every pod

*Runnable.* Failure: A shared dependency hiccup fails every health check. Fix: Local checks only, degrade instead of failing.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A short outage of a shared dependency. | A well meant deep health check coupled the whole fleet to one dependency. | Do not let a check make a small failure bigger than it was. |

**In plain words.** A health check is a small question the platform asks each server, such as are you OK to receive traffic. If the answer is no, the server is removed or restarted. Some teams make the check ask the database too. When the database stumbles for a few seconds, every server answers no at the same moment. The platform pulls them all out, and a small hiccup becomes a full outage.

**Step by step.**

1. The database has a failover or a slow patch that lasts about 20 seconds.
2. Each pod's health endpoint runs a database query and the query times out.
3. All pods fail the check within the same few seconds.
4. The load balancer marks every pod unhealthy and the service returns errors for all users.
5. The platform restarts pods that fail the liveness check, and they all reconnect at once.
6. The database comes back but is hit by a flood of new connections.
7. The outage lasts several minutes, much longer than the database problem.

**Key terms.** Liveness probe: A check that decides if a process should be restarted. Readiness probe: A check that decides if a process should receive traffic. Reconnect storm: Many clients reconnecting at once and overloading a server. Graceful degradation: Serving less instead of failing completely.

**What you see.** The database has a short hiccup. Every pod fails its health check at the same moment, the load balancer removes them all, and the whole service goes down for much longer than the database did.

**Why it happens.** A health check that tests a shared dependency turns a partial problem into a total one. All instances share the same dependency, so all of them fail together. The platform then restarts or removes the pods, which adds cold starts and reconnect storms on top.

**How to confirm it.** Health endpoint code calling the database or other remote services. Simultaneous failure of all pods. Recovery much slower than the dependency outage.

**Going deeper (advanced).** Separate the probes. Liveness should test only that the process is not stuck, for example the event loop answers. Readiness should reflect whether this pod can serve and should not fail for a dependency that every pod shares, because removing all pods cannot help. A deep endpoint can report dependency state for dashboards. If the load balancer has a fail-open or panic threshold, know its value, because it may keep sending traffic when all targets are unhealthy. Watch pod restarts, ready pod count and connection counts on the database. Also add jitter and backoff to reconnects, or the recovery itself causes a storm.

**Fix now.** Change the check to a cheap local one. If needed, temporarily skip the dependency test with a flag.

**Fix for good.** Liveness should only answer whether this process is stuck. Readiness should answer whether this pod can serve, and it should not fail for a dependency that every pod shares. Report dependency health on a separate deep endpoint for dashboards. Degrade gracefully instead of failing the check.

**Trade-offs.** A shallow check can leave a pod in rotation when its own connection pool is broken. Cover that with pool-level metrics and per-request failure handling.

> **Say it in an interview.** Health checks should detect pod-local problems. Shared dependency failures should degrade the service, not remove every instance.

<a id="dst-timezone-bug"></a>
### A daylight saving change breaks billing and schedules

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The clock change dates in a region the system serves. | Time was modelled as a simple number line in code, and local time was used inside the system. | Time is a data type with sharp edges. Use a library and test the edges. |

**In plain words.** Clocks in many countries move forward one hour in spring and back one hour in autumn. That means one local hour is missing once a year and another happens twice. Code that treats a day as always 24 hours, or stores local times, gets confused on those nights. A billing job might run twice or never.

**Step by step.**

1. A nightly job is scheduled for 02:30 local time.
2. On the spring change night the clock jumps from 02:00 to 03:00, so 02:30 never happens.
3. The scheduler skips the job or runs it at an odd moment, and one day of usage is not billed.
4. In autumn the hour from 01:00 to 02:00 happens twice.
5. A job scheduled in that hour runs twice and sends duplicate invoices.
6. A report that groups by local day shows one day with 23 hours and one with 25 hours.
7. Support sees customers billed for the wrong period and the team fixes the data by hand.

**Key terms.** UTC: A single world time standard with no daylight saving changes. Daylight saving time: Moving clocks forward and back by an hour during the year. Idempotent job: A job that gives the same result if it runs twice. Time zone database: A shared list of the rules and history of each region's clocks.

**What you see.** On the night the clocks change, a job runs twice or not at all. Reports have a missing hour. Customers get an invoice for the wrong period.

**Why it happens.** Local time is not continuous. One hour does not exist in spring and another happens twice in autumn. Code that stores local times, schedules by local clock or adds 24 hours to a timestamp makes wrong assumptions on those days.

**How to confirm it.** Jobs running twice or skipped on the change dates. Timestamps with no timezone. Date math with fixed 86400 second days.

**Going deeper (advanced).** Store instants as UTC timestamps and keep the user's zone name as separate data, such as a region identifier and not a fixed offset. Convert for display only. Recurring local-time events need a library that knows the zone rules, and you must decide in advance what to do with a time that does not exist or exists twice. Billing periods should be defined as half-open intervals and jobs should be idempotent per period, so a double run does no harm. Test both change dates, a zone with a half-hour offset, and the leap day. Adding 86400 seconds is a partial fix that works for instants but breaks calendar math such as the same time tomorrow.

**Fix now.** Re-run or correct the affected jobs by hand. Communicate to affected customers.

**Fix for good.** Store and compute in UTC. Convert only for display. Schedule jobs in UTC or with a library that handles zones. Test the two DST dates and the leap day. Use idempotent jobs keyed by period.

**Trade-offs.** UTC scheduling can surprise people who expect a local time. Document the rule and show both in the UI.

> **Say it in an interview.** I keep time in UTC and treat local time as a display concern. I test DST boundaries and make periodic jobs idempotent per period.

<a id="token-audience-confusion"></a>
### A token meant for one service is accepted by another

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Presenting a valid token to an unintended service. | Validation checked that the token was real, not that it was meant for this service. | A valid token is not a permitted token. Always ask who it is for. |

**In plain words.** A login token is like a wristband at an event. It proves you are allowed in somewhere. But a good wristband also says which area it is for. If a service only checks that the wristband is real and not which area it is for, a token meant for one app opens a different app. That can expose data the user should never see.

**Step by step.**

1. A user signs in to app A and receives a signed token.
2. The token is valid and carries the issuer, an expiry and an audience for app A.
3. An attacker or tester sends the same token to app B.
4. App B checks the signature and the expiry and sees that both are fine.
5. App B does not check the audience, the tenant or the scope.
6. The request succeeds and the user reaches data or actions in the wrong app or tenant.
7. A pentest or customer report finds it and the team adds strict checks to every service.

**Key terms.** Bearer token: A credential that works for anyone who holds it. Audience claim: A field in the token that names the service it is meant for. Issuer: The system that created and signed the token. Scope: The set of actions the token is allowed to perform.

**What you see.** A pentest or a customer report shows that a token issued for one application works on a different one. In the worst case a user can reach data in a tenant or app they should not.

**Why it happens.** A bearer token says who the user is. It should also say who the token is for and what it allows. If a service checks the signature and expiry but not the audience, issuer, tenant or scope, any valid token from the same issuer will do. Shared signing keys across tenants or apps make this worse.

**How to confirm it.** Tests that present a token from app A to app B. Code that validates only the signature. Logs where the audience claim does not match the service handling the call.

**Going deeper (advanced).** Validate signature, algorithm, issuer, audience, expiry, not-before, and scope or tenant claims on every call. The audience check must compare against this service's own identifier. Shared signing keys across apps or tenants make the problem easier to exploit, so use separate keys or separate audiences where the model allows it. Put validation in one shared library and add negative tests to CI that present a token from app A to app B. Log the audience and issuer on rejection. Adding the check to only the service that was reported is a partial fix, because the same gap usually exists elsewhere. Strict checks can break clients that rely on loose behavior, so roll them out with logging first.

**Fix now.** Add strict audience, issuer and tenant checks to the affected services. Rotate keys if tokens may have been abused. Review logs for cross-use.

**Fix for good.** Centralize token validation in one well tested library. Require audience and scope on every token. Use per-tenant or per-app keys where the model allows. Add negative tests to CI. Run regular external testing.

**Trade-offs.** Strict validation can break clients that relied on loose behavior. Per-tenant keys add key management work.

> **Say it in an interview.** Authentication is more than a valid signature. I validate issuer, audience, expiry, scope and tenant, in one shared library, and I test the negative cases.

<a id="per-tenant-cost-blindness"></a>
### A few tenants cost far more than all the others

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Growth in a few tenants that use the product very differently from the average. | Cost was tracked per service and per account, never per customer. | You cannot manage margin you cannot see. |

**In plain words.** On a shared platform, many customers use the same servers and databases. The bill arrives as one big number. If you only look at the average cost per customer, you can miss that a few customers use far more than the rest. It is like splitting a restaurant bill equally when some people ordered much more. The platform may be losing money on its biggest users.

**Step by step.**

1. The company grows and the cloud bill rises faster than revenue.
2. Finance divides the bill by the number of customers and sees an average that looks fine.
3. A few customers run heavy exports, big integrations or very chatty clients.
4. Those customers drive most of the database load, bandwidth and log volume.
5. Some of them are on the cheapest plan, so cost and price do not match.
6. Engineers build per-tenant usage numbers from request logs and database metrics.
7. The long tail chart shows a few tenants costing many times the average, and the company adds quotas and reviews pricing.

**Key terms.** Tenant: One customer on a shared platform. Cost attribution: Assigning shared costs to the users who cause them. Unit economics: Cost and revenue for one unit, such as one customer. Quota: A cap on how much of a resource one user may use.

**What you see.** The cloud bill grows faster than revenue. Average cost per customer looks fine. A handful of tenants drive most of the database, bandwidth and log volume, and some of them pay the lowest price.

**Why it happens.** Shared infrastructure hides who uses what. Without tags, metrics and attribution per tenant, you can only see averages. Heavy tenants, abusive integrations and large exports consume disproportionate resources. Pricing then no longer matches cost.

**How to confirm it.** Cost and usage broken down per tenant using request logs, database metrics and storage by tenant. A long tail chart showing the top tenants. Cost per tenant compared with revenue per tenant.

**Going deeper (advanced).** Attribution needs a per-tenant dimension in logs, metrics and storage. Tags cover resources that are dedicated, and shared parts such as databases and caches need an allocation model based on usage, such as requests, rows, bytes or CPU time. Estimates are never exact and that is fine. Compare cost per tenant with revenue per tenant and review the top percentiles each month. Add fair use limits and quotas so one tenant cannot consume the shared pool, and check for abuse or a runaway integration first. A one-off cost report is a partial fix. The method must be repeatable and tied to pricing.

**Fix now.** Find the top consumers. Check for abuse or a runaway integration. Apply rate limits or quotas where appropriate.

**Fix for good.** Attribute cost to tenants using tags and usage metrics. Add per-tenant quotas and fair use limits. Align pricing tiers with the dominant cost drivers. Report unit economics every month.

**Trade-offs.** Attribution takes engineering effort and is never exact for shared components. A good estimate is still much better than an average.

> **Say it in an interview.** Averages hide the expensive customers. I attribute cost per tenant, add quotas and bring the numbers to pricing discussions.

<a id="stale-ownership-routing"></a>
### Alerts page the wrong team because ownership data is stale

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A reorg or a service move without an update to routing data. | Ownership lived in a separate system that nobody had a reason to keep current. | An alert is only useful if it reaches someone who can act on it. |

**In plain words.** When an alert fires, a system looks up which team owns the service and pages that team. This depends on an ownership list. Teams change and services move, and the list is often not updated. The alert is correct, but it goes to the wrong people. It is like a letter sent to someone's old address. It takes a long time to reach the person who can act.

**Step by step.**

1. A reorganization moves a service to a new team, but the ownership record is not changed.
2. Months later the service has a serious problem and a critical alert fires.
3. The page goes to the old team, who no longer know the service.
4. The old team acknowledges the page and reassigns it to another team.
5. The second team also does not own it and passes it on.
6. After about forty minutes someone finds the real owner and pages them.
7. The right engineers join late and the incident lasts longer than it needed to.

**Key terms.** On-call: Being the person responsible to respond to alerts. Escalation policy: The order in which people are paged if nobody responds. Service catalog: A list of services with their owners and details. Routing: Deciding which team receives which alert.

**What you see.** A critical alert pages a team that no longer owns the service. It bounces between teams for forty minutes. The right people join late and the incident is longer than it needed to be.

**Why it happens.** Routing depends on data about who owns what. Teams reorganize, services move and the inventory is not updated. The alert is correct, the pager worked and the routing table was wrong. Time is lost in handoffs.

**How to confirm it.** Alerts acknowledged then reassigned many times. Time from alert to the first correct responder. Services whose owner field is empty or points at a closed team.

**Going deeper (advanced).** Routing data is a data quality problem. Store ownership as code next to the service, check it in CI, and make the service catalog the single source for the routing rules. A periodic job should flag owners that are empty, point to closed teams or have no active on-call. Define a default escalation for anything without an owner. Measure time to the first correct responder and the number of reassignments per incident, since they show the problem before a bad outage does. Fixing one routing entry is a partial fix, so also fix the process that lets the data go stale.

**Fix now.** Page the right team directly and fix the routing for that service. Bring in a known escalation path for unknown owners.

**Fix for good.** Ownership as code, stored next to the service and checked in CI. A catalog that is the source for routing. A periodic review that flags stale owners. A default escalation for anything without an owner. Measure time to the right responder.

**Trade-offs.** Keeping ownership data accurate takes a little work from every team. It saves far more during incidents.

> **Say it in an interview.** Alert routing is a data quality problem. I keep ownership in code, review it regularly and measure time to the correct responder.

<a id="synthetic-green-users-failing"></a>
### Synthetic checks are green while customers cannot check out

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A failure in a part of the product that the checks do not cover. | Monitoring was designed around components, not around what customers are trying to do. | Green dashboards are only as honest as the questions they ask. |

**In plain words.** A synthetic check is a robot that visits your site on a schedule to see if it works. If the robot only loads the home page, it only proves the home page loads. The home page might come from a cache and look fine while checkout is broken. It is like checking that a shop's sign is lit and thinking the tills work.

**Step by step.**

1. A change breaks the payment step of checkout.
2. The home page still loads quickly from a CDN cache, so the uptime check stays green.
3. Customers add items to the cart and fail at the last step.
4. Orders per minute drop sharply, but nobody has an alert on it.
5. Support and social media start to receive complaints.
6. The team looks at the dashboards, sees all green and loses time doubting the reports.
7. Someone tries checkout by hand, finds the failing step and the team declares the incident.

**Key terms.** Synthetic check: A scripted test that acts like a user on a schedule. CDN: A network of servers that serves cached copies of content. Real user monitoring: Measuring the experience of actual visitors. SLI: A number that measures how well a service is doing for users.

**What you see.** Every uptime check is green. Social media and support say the site is broken. The checks only load the home page, which is served from a CDN cache.

**Why it happens.** A check measures what it tests, not what customers do. A simple GET of a cached page proves the CDN works. It does not prove that search, login, cart or payment works. Checks from one location miss regional problems.

**How to confirm it.** Real user monitoring and business metrics (orders per minute) drop while synthetics stay green. Checks that do not authenticate or write data. Checks from a single region.

**Going deeper (advanced).** A check proves only what it exercises. Build synthetic journeys for key flows such as login, search, cart and checkout, using test accounts and test payments, and run them from several regions. Add real user monitoring and business metrics like orders per minute, and alert when they fall below the usual range for the time of day. Define service level indicators from the user journey, such as the success rate of checkout. End to end checks are brittle, so keep a small set, fix flakes quickly and alert on repeated failures and not a single one. A check that logs in but never writes data is a partial fix.

**Fix now.** Declare the incident from the customer evidence and not from the dashboard. Find the failing step with a manual test.

**Fix for good.** Synthetic journeys that walk key flows end to end, including login and checkout with test accounts. Run from several regions. Add real user monitoring and business KPIs such as orders per minute and alert on them. Define SLIs from the user journey.

**Trade-offs.** End to end checks are more brittle and need test accounts and test payments. Keep them few and valuable and fix flakes quickly.

> **Say it in an interview.** I alert on user journeys and business outcomes, not only on uptime of a page. Orders per minute is one of my best alerts.

<a id="monitoring-system-down"></a>
### The monitoring system is down and nobody knows

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A credential expiry or a collector failure in the monitoring pipeline. | Silence was treated as health and the monitoring stack had no monitoring of its own. | Alert on the absence of signals, not only on bad signals. |

**In plain words.** Monitoring tells you when something is wrong. But monitoring is also software and it can break. If it stops quietly, there are no alerts, and silence looks like everything is fine. It is like a smoke alarm with a dead battery. The room feels calm until the fire is already big.

**Step by step.**

1. A credential expires or a collector crashes in the monitoring pipeline.
2. Data stops reaching the alert system but nothing reports an error.
3. Dashboards show flat lines or stale data that people do not examine closely.
4. A real problem starts in a service and no alert fires.
5. About an hour passes in calm silence.
6. Customers report the problem before the team notices anything.
7. The team finds the broken pipeline, restores it and reviews the gap for missed incidents.

**Key terms.** Dead man's switch: An alert that fires when a regular signal stops arriving. Ingestion lag: The delay between data being produced and being stored. Collector: A component that gathers metrics or logs. SLO: A target for how reliable a service should be.

**What you see.** Everything looks calm for an hour. Then customers report a problem, and the team finds that the alerting pipeline stopped long before. No alert fired because the thing that sends alerts was broken.

**Why it happens.** Alerting is a system with its own failure modes: agents, collectors, rules, notification channels and credentials. When it fails silently, silence looks like health. The more teams depend on it, the worse the surprise.

**How to confirm it.** A heartbeat or dead man's switch alert that must fire constantly and pages when it stops. Metrics freshness checks. Agent counts and ingestion lag.

**Going deeper (advanced).** Alert on the absence of data, not only on bad data. A dead man's switch is an alert that should always be firing and that pages through an independent path when it stops. Track ingestion lag, the number of reporting agents and the age of the newest datapoint for critical signals. Use a small second monitoring path for the signals that decide whether you are blind, and run it on separate infrastructure and credentials. Treat the monitoring stack as a top tier service with its own SLO and on-call. Be careful with no data settings in alert rules, because the default in some tools is to stay silent when data is missing.

**Fix now.** Restore the pipeline and review the gap for missed incidents. Use a secondary channel to ask teams to check their services.

**Fix for good.** A dead man's switch through an independent path. Alerts on ingestion lag and on missing data. A small second monitoring path for the most critical signals. Treat the monitoring stack as a tier-0 service with its own SLO and on-call.

**Trade-offs.** A second path costs money and adds some noise. For the few signals that decide if you are blind, it is worth it.

> **Say it in an interview.** Who watches the watchers? I add a heartbeat through an independent path and treat the monitoring stack like production, with an SLO.

<a id="alert-ticket-storm"></a>
### One outage creates four hundred tickets

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Failure of a shared component. | Monitoring grew tool by tool with no model of how the systems depend on each other. | During an outage, fewer and better alerts beat more alerts. |

**In plain words.** When one shared part fails, everything that depends on it complains at once. Each monitoring tool raises its own alert without knowing about the others. One broken network device can look like hundreds of separate problems. The service desk gets buried in tickets and the real cause is hard to find.

**Step by step.**

1. A network device in front of many services fails.
2. Each service's monitor loses contact and raises its own alert within a minute.
3. A ticket system turns every alert into a separate ticket.
4. Four hundred tickets are opened in a few minutes.
5. The service desk assigns them to different teams, who each start to investigate their own system.
6. Several teams try risky fixes on healthy systems while the real fault sits unnoticed.
7. Someone sees the common dependency, opens one major incident and links the other tickets to it.

**Key terms.** Alert correlation: Grouping related alerts into one issue. Deduplication: Merging repeated alerts about the same condition. Fingerprint: A key that identifies the same alert across repeats. Major incident: A serious event handled by a coordinated team.

**What you see.** A network device fails and every service behind it alerts. Four hundred tickets open in minutes, each for a different system. The service desk is buried and the real fault is hard to find.

**Why it happens.** Each tool raises its own event without knowing about the others. Without correlation by topology or by time, a single root cause turns into hundreds of symptoms. Humans then triage each one, and sometimes fix the wrong one.

**How to confirm it.** Many alerts from different services within a short window. A shared dependency such as the same device, zone or database behind all of them.

**Going deeper (advanced).** Correlate by topology and time. A dependency map lets the system suppress child alerts when the parent is down. Deduplicate by fingerprint, so the same condition does not create a new ticket each time. Decide which signals create tickets and which stay on dashboards. Suppression can hide a second independent problem, so keep suppressed alerts visible in a separate view and review the rules often. In the moment, group alerts by start time and by shared dependency such as zone, device or database. Correlation that depends on a stale service map is a partial fix because it will group the wrong things.

**Fix now.** Group by the likely root cause, open one major incident and link the rest to it. Suppress duplicate symptom tickets.

**Fix for good.** Event correlation using topology and dependency data. Parent child alert relationships so that downstream alerts are suppressed when the parent is down. Deduplicate by fingerprint. Keep a service map up to date. Tune what creates a ticket versus what stays a dashboard signal.

**Trade-offs.** Suppression can hide a second, independent problem. Keep suppressed alerts visible in a secondary view and review the rules often.

> **Say it in an interview.** I reduce noise by correlating symptoms to one cause, using dependency data, and I keep suppressed alerts visible so nothing real is hidden.

<a id="operator-reconcile-hotloop"></a>
### An operator reconciles in a hot loop and hammers the API server

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new custom resource version or an object that cannot converge. | The controller wrote on every pass and had no backoff or limit. | Every controller needs a brake. Convergence must be able to finish. |

**In plain words.** An operator is a program that watches custom objects and keeps the real system matching what they describe. It works in a loop. It looks, compares, and fixes. If its own fix keeps triggering another look, the loop never rests. It is like a thermostat that clicks on and off hundreds of times a second and wears out the wiring, which here is the cluster API.

**Step by step.**

1. An operator watches a custom resource.
2. On each reconcile it writes a status field to the object.
3. That write creates a new change event for the same object.
4. The event triggers another reconcile straight away.
5. The loop repeats many times a second.
6. The API server and etcd handle heavy load from one client.
7. Other tools see slow or failing API calls.
8. The team stops the operator, fixes the logic and redeploys.

**Key terms.** Operator: A controller that manages an application using custom resources. Reconcile: Compare the desired and actual state and fix any difference. Backoff: Waiting longer after each failure before trying again. Custom resource: An object type added to Kubernetes by an extension.

**What you see.** The cluster API gets slow. kubectl commands time out. One controller shows enormous request counts and logs the same reconcile message again and again, many times a second.

**Why it happens.** An operator watches custom resources and reconciles them toward the desired state. If it updates the status or an annotation on every pass, that update triggers a new watch event, which triggers another reconcile, forever. A bad requeue rule, a conflict error without backoff, or a resource that can never reach the desired state has the same effect. Every loop costs the API server and etcd.

**How to confirm it.** API server request rate and latency by user agent or client. Reconcile counts and error rate in the operator metrics. Logs repeating the same object. etcd request latency and object resource version churn on one resource.

**Going deeper (advanced).** Controllers use work queues with rate limiters. Without exponential backoff, a failing reconcile requeues immediately. Writing status or annotations on every pass produces watch events even when nothing changed, so write only when the computed value differs. Conflict errors need a retry with backoff, not a tight loop. API Priority and Fairness can give each client a share so one controller cannot starve the rest. Watch controller metrics such as reconcile rate, error rate and queue depth, plus API server request rate by user agent. Test operators with thousands of objects and with resources that cannot converge.

**Fix now.** Scale the operator to zero or fix and redeploy it. Remove or repair the resource it cannot reconcile. Check that the API server and etcd recover.

**Fix for good.** Write reconcile logic that only updates when something really changed. Use rate-limited work queues with exponential backoff. Use API Priority and Fairness to protect the control plane from one client. Load test operators with many objects. Alert on reconcile rate and queue depth.

**Trade-offs.** Strict rate limits protect the control plane but can delay legitimate reconciliation. Test limits with realistic object counts.

> **Say it in an interview.** An operator is a controller loop, and a loop with no backoff is a denial of service on your own API server. I want idempotent updates, rate limits and metrics on every controller.

<a id="k8s-secrets-not-encrypted"></a>
### Kubernetes Secrets are only base64, and many people can read them

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A security review or a leaked kubeconfig. | The default behaviour was treated as secure without checking who could read the data. | Know where each secret lives, who can read it and how fast you can rotate it. |

**In plain words.** A Kubernetes Secret looks protected, but by default its values are only encoded in base64. That is a way of writing text, not a lock. Anyone who is allowed to read the Secret, or who can read the database behind the cluster, sees the real value. A Secret is closer to a note in a drawer than a safe, and the access rules decide who can open the drawer.

**Step by step.**

1. A team stores a database password in a Kubernetes Secret.
2. The value is only base64 encoded and stored in etcd without encryption.
3. Roles in the cluster allow many people to get and list secrets.
4. A backup of etcd is written to storage with the secret inside.
5. A security review finds the password readable by many people.
6. The team rotates the password and tightens who can read secrets.
7. They turn on encryption at rest with a managed key.
8. Longer term they move to an external secret store with short-lived credentials.

**Key terms.** Base64: A way of writing data as text. It is not encryption. etcd: The database that stores all cluster state. RBAC: Role-based access control, the permission system in Kubernetes. KMS: A key management service used to encrypt data.

**What you see.** A security review finds database passwords readable by many people. Anyone with get on secrets can print them. A backup of etcd contains every secret in plain form. A leaked kubeconfig exposes all credentials.

**Why it happens.** A Secret object stores its values as base64, which is an encoding, not encryption. By default it sits unencrypted in etcd and in etcd backups. RBAC decides who can read it, and broad roles often include secrets. Secrets are also exposed through environment variables in logs and crash dumps, and through anyone who can exec into the pod.

**How to confirm it.** Audit RBAC for get, list and watch on secrets. Check whether encryption at rest is configured for etcd. Look for secrets in Git, in Helm values and in logs. Review who can create pods in a namespace, since they can mount its secrets.

**Going deeper (advanced).** Encryption at rest for etcd uses an EncryptionConfiguration, and managed services offer KMS-backed envelope encryption. RBAC verbs get, list and watch on secrets all reveal values, and the ability to create pods in a namespace lets someone mount its secrets. Environment variables leak into logs, crash dumps and process listings, so mount files where possible. External secret managers, the Secrets Store CSI driver or an operator that syncs from a vault give central rotation and audit. Workload identity avoids static credentials entirely. Audit who reads secrets and alert on unusual reads.

**Fix now.** Rotate any exposed secret. Tighten roles that can read secrets. Turn on encryption at rest, or use a managed control plane option with a KMS key.

**Fix for good.** Use an external secret store such as a cloud secret manager or Vault with a sync operator or CSI driver. Enable etcd encryption with KMS. Prefer short-lived credentials and workload identity over static passwords. Mount secrets as files, not env vars. Keep RBAC least-privilege and audit reads.

**Trade-offs.** External secret stores add a dependency at pod start and more moving parts. They bring rotation, audit and central control, which is usually worth it.

> **Say it in an interview.** Base64 is not encryption. I limit who can read secrets with RBAC, encrypt etcd with KMS, keep real secrets in an external store and prefer short-lived credentials.

<a id="etcd-space-exceeded"></a>
### etcd runs out of space and the whole cluster goes read-only

*Runnable.* Failure: etcd hits its size limit and rejects every write. Fix: Compact, defragment, clear the alarm and add automatic compaction.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A controller or workload that writes a very large number of objects. | No compaction, no alert on database size and nothing limiting write volume. | The control plane has capacity limits too. Measure them before they stop every change. |

**In plain words.** etcd is the small database where Kubernetes keeps everything it knows about the cluster. Like any database it has a size limit. When something fills it up, etcd stops accepting new writes to protect itself. The pods that are already running keep working, but no change is possible. You cannot deploy, scale or replace a crashed pod until space is freed.

**Step by step.**

1. A controller or workload starts creating a very large number of objects, such as Events.
2. etcd keeps old revisions and grows towards its size quota.
3. The quota is reached and etcd raises a NOSPACE alarm.
4. etcd rejects all writes and the cluster becomes read-only.
5. Deploys and scaling fail with a database space exceeded error.
6. Crashed pods are not replaced, so capacity slowly shrinks.
7. Engineers stop the source of the writes, then compact and defragment etcd.
8. They clear the alarm, writes resume and automatic compaction is enabled.

**Key terms.** etcd: The key-value database that stores all Kubernetes state. Compaction: Removing old revisions of keys to make space. Defragmentation: Returning freed space in the database file to the system. Quota: The size limit etcd enforces on its database.

**What you see.** Existing pods keep serving, but nothing can change. Deployments hang, scaling does nothing and kubectl apply fails with an error that says database space exceeded. Dead pods are not replaced.

**Why it happens.** etcd stores all cluster state and keeps old revisions until they are compacted. It has a size quota, commonly 2 GiB by default. A flood of objects, such as Events from a looping controller, or very large objects can fill it. At the limit etcd raises an alarm and refuses writes, so the API server can still read but cannot create or update anything. The data plane works until something needs to change.

**How to confirm it.** etcd metrics for database size against the quota and the NOSPACE alarm. API server errors that mention mvcc database space exceeded. Object counts by type, especially Events and custom resources. A recent increase in write rate.

**Going deeper (advanced).** etcd stores every revision of every key until a compaction removes old ones, and the space freed by compaction is only returned to the file system after defragmentation. The backend quota is set with a flag and a commonly used default is 2 GiB, with larger values supported at the cost of slower recovery. The alarm must be cleared by hand after space is freed. Track database size, size in use, and the write rate. Events are a common source of growth because every pod change creates them, so give them a short time to live. A managed control plane handles compaction and quota for you, which is a strong reason to use one.

**Fix now.** Find and stop what is flooding etcd. Compact the history, defragment each member and clear the alarm so writes resume. Raise the quota only as a short-term measure.

**Fix for good.** Turn on automatic compaction. Alert at 70 to 80 percent of the quota. Limit and expire Events. Rate-limit noisy controllers and set sensible object size limits. Keep etcd on fast disks with spare room. Use a managed control plane that handles this for you where you can.

**Trade-offs.** A bigger quota delays the problem and makes recovery and defragmentation slower. Aggressive compaction frees space but keeps less history for watchers.

> **Say it in an interview.** etcd is the brain's memory and it has a quota. I watch its size, compact automatically, and stop whatever floods it. When it fills the cluster goes read-only, so I free space before raising the limit.

<a id="control-plane-cert-expiry"></a>
### The cluster's own certificates expire and the API goes dark

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A certificate reaches its expiry date. | Internal certificates were not monitored and renewal relied on someone remembering. | Every certificate needs an expiry alert, including the ones inside your own platform. |

**In plain words.** Parts of a Kubernetes cluster talk to each other over encrypted connections, and each part proves who it is with a certificate. Certificates have an end date. On a cluster you run yourself, the main ones last about a year. If nobody renews them, the parts stop trusting each other on one particular day and the cluster stops working, even though nothing was changed.

**Step by step.**

1. A cluster is created and its control plane certificates are issued for one year.
2. The cluster runs for months without anyone looking at them.
3. The expiry date arrives.
4. The API server and the kubelets reject each other's certificates.
5. kubectl commands fail with a certificate expired error.
6. Nodes turn NotReady because the kubelet cannot reach the API server.
7. Engineers renew the certificates and restart the control plane components.
8. They also fix kubelet certificates and add monitoring for every expiry date.

**Key terms.** Certificate: A signed document that proves identity and has an expiry date. PKI: The system of authorities and certificates used to build trust. kubeadm: A tool that sets up and manages Kubernetes clusters. Static pod: A control plane pod run directly by the kubelet from a file.

**What you see.** One morning kubectl fails with a certificate has expired error. Nodes turn NotReady because the kubelet cannot talk to the API server. Nobody changed anything. The cluster is about a year old.

**Why it happens.** A self-managed Kubernetes cluster uses many internal certificates for the API server, etcd, the kubelets and the controllers. With kubeadm the main control plane certificates are valid for one year by default, and renewing them is a manual step unless you upgrade regularly. When they expire, components stop trusting each other. The cluster can fail all at once, even though no workload changed.

**How to confirm it.** kubeadm certs check-expiration, or openssl on the certificate files, shows the dates. Kubelet and API server logs mentioning x509 certificate has expired. Monitoring of certificate expiry for the internal PKI, which most teams forget.

**Going deeper (advanced).** kubeadm issues leaf certificates valid for one year and a CA valid for ten years, and renews the leaf certificates during an upgrade. The check-expiration command lists every date. Kubelet client and serving certificates can rotate automatically if rotation is enabled, and bootstrap tokens expire too. Kubeconfig files for admin, controller manager and scheduler embed certificates and need updating after renewal. Run the control plane renewal on one node at a time in a highly available setup. Managed services rotate these for you. Export certificate expiry as a metric and alert at 60 and 30 days.

**Fix now.** Renew the control plane certificates and restart the static pods. Fix the kubelet client certificates and restart kubelets. Update your kubeconfig files since they embed certificates too.

**Fix for good.** Track expiry for every internal certificate and alert 60 days ahead. Turn on automatic kubelet certificate rotation. Upgrade clusters on a schedule, since upgrades renew certificates. Prefer a managed control plane that rotates them for you. Document and rehearse the renewal.

**Trade-offs.** Managed control planes remove this work but give you less control. Long-lived certificates are convenient and are what turns a missed calendar date into an outage.

> **Say it in an interview.** The cluster has its own PKI and it expires too. I alert on those dates, rotate kubelet certificates automatically and keep upgrades regular so renewals happen as a side effect.

<a id="job-stuck-sidecar-running"></a>
### The Job never finishes because its sidecar never stops

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A batch Job running with a long-lived sidecar. | A long-running helper was added to a workload that is supposed to end. | Every pattern that adds a helper process needs a rule for when the helper stops. |

**In plain words.** A Kubernetes Job runs a task until it finishes. It counts as finished only when every container in its pod has exited. A sidecar, like a network proxy, is built to keep running. So when the main task is done, the sidecar stays up and the pod never ends. The Job looks stuck forever and everything waiting on it waits too.

**Step by step.**

1. A batch Job is created with a main container and a sidecar.
2. The main container finishes its work and exits with success.
3. The sidecar has no reason to stop and keeps running.
4. The pod stays in the Running state.
5. The Job controller waits and never marks the Job as complete.
6. A pipeline step that depends on the Job times out or hangs.
7. The pod keeps using resources and cost.
8. The team adds a clean shutdown for the sidecar and a deadline on the Job.

**Key terms.** Job: A Kubernetes workload that runs a task to completion. Sidecar: A helper container that runs beside the main one. activeDeadlineSeconds: A time limit after which a Job is stopped. ttlSecondsAfterFinished: How long a finished Job is kept before cleanup.

**What you see.** A batch Job's main container exits successfully, yet the pod stays Running. The Job never shows as complete. Downstream steps wait forever, a nightly pipeline stalls, and the cluster keeps paying for the pod.

**Why it happens.** A Job is complete only when all containers in the pod have exited. A sidecar such as a mesh proxy or a log shipper is built to run until it is told to stop, so it keeps the pod alive after the main container is done. The Job controller sees a running pod and waits.

**How to confirm it.** Pods in a Job where the main container shows Completed and another container is still running. Jobs that never reach the Complete condition. Steps that depend on the Job time out.

**Going deeper (advanced).** The Job controller counts pod completion, which requires all containers to terminate. Native sidecar containers terminate once the regular containers have finished, which solves this in newer clusters. Otherwise the main container can call the sidecar's quit endpoint or write a shared file that a wrapper watches. activeDeadlineSeconds caps total runtime and ttlSecondsAfterFinished removes finished Jobs. Alert when a Job runs much longer than its history. For mesh proxies, check the proxy's documented exit behaviour for Jobs before disabling it, since that also removes its security features.

**Fix now.** Signal the sidecar to exit, for example with its shutdown endpoint, or delete the pod once the work is done. Release the downstream steps.

**Fix for good.** Use native sidecar containers where available, since they stop when the main work ends. Otherwise make the main container tell the sidecar to quit at the end. Set activeDeadlineSeconds so no Job runs forever, and ttlSecondsAfterFinished to clean up. Alert on Jobs that run past their normal duration.

**Trade-offs.** Disabling the mesh proxy for a Job is simple but loses its security and telemetry. A clean shutdown signal keeps both.

> **Say it in an interview.** A Job ends when every container exits, and a sidecar does not exit on its own. I use native sidecars or an explicit shutdown call, plus deadlines on every Job.

---

## Famous public incidents

<a id="famous-facebook-bgp"></a>
### Facebook 2021: the tools to fix the outage depended on the network that was down

*Runnable.* Failure: A backbone change takes the network down and the fix tools are inside it. Fix: Out-of-band access that does not depend on the production network.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A maintenance command meant to assess backbone capacity took down the backbone connections (per Facebook's post-mortem). | Dangerous commands lacked a safe audit step, DNS health logic withdrew routes, and recovery tools depended on the network that failed. | Recovery paths must not share fate with production, so test the path you will need on your worst day. |

**In plain words.** The internet finds a company's servers through addresses and routes that the company announces to other networks. This announcement uses a system called BGP, and DNS is the system that turns names into addresses. In this public incident a maintenance command took down the connections between data centers. The company's DNS servers then stopped announcing themselves, so the services could not be found. The tools to fix it also depended on that same network.

**Step by step.**

1. During routine maintenance, a command meant to assess backbone capacity unintentionally took down the backbone connections.
2. An audit tool that should have stopped the command did not, because of a bug.
3. With the data centers disconnected, the DNS servers could not reach them and withdrew their BGP routes.
4. The company's names could no longer be resolved from the internet, and its services became unreachable.
5. Internal tools also depended on the same network, so engineers had trouble accessing and fixing systems remotely.
6. Engineers went to the data centers to fix the problem, which slowed the work.
7. Services were brought back in careful stages, and the company later described changes to its tooling and drills.

**Key terms.** BGP: The protocol networks use to announce which addresses they can reach. DNS: The system that turns names into network addresses. Out-of-band access: A way to manage systems that does not use the production network. Backbone: The high-capacity links that connect data centers.

**What you see.** Every service disappears at once. Engineers cannot log in to fix it because remote access, internal tools and depend on the network that is down.

**Why it happens.** Per Facebook's public write-up, a routine maintenance command meant to assess backbone capacity unintentionally took down the backbone connections. Their DNS servers then withdrew their BGP routes because they could not reach the data centers, so the whole company became unreachable from the internet. Recovery was slow because the normal tools and some physical access depended on the same network. Details of the physical access problems come from press reports and were not all confirmed by the company.

**How to confirm it.** In this lab: availability is zero and nothing you do through normal channels works. In real life: BGP route withdrawals seen by outside monitors, DNS answers failing, and internal tooling unreachable.

**Going deeper (advanced).** The published account shows several failures lining up. A command that could disconnect the backbone passed a safety check that had a bug. DNS servers withdrew their routes when they could not reach the data centers, which is a reasonable health rule that became harmful when the whole backbone was lost. The recovery tools shared fate with production, so the usual access path was gone. General lessons are to keep an out-of-band path that shares no network, identity or tooling with production, to guard high-risk commands with checks that are tested, to review health logic that can withdraw routes so one signal cannot remove everything and to rehearse a total loss. Watch external route and DNS monitors, since internal ones may fail with the network.

**Fix now.** Use out-of-band access: a separate management network, console servers, a different carrier, or people on site with a pre-approved procedure.

**Fix for good.** Keep an out-of-band path that shares nothing with production (separate network, identity and tooling). Add safety checks to maintenance commands, such as an audit step that refuses to disconnect everything. Make DNS and BGP health checks smarter so one signal cannot withdraw everything. Rehearse a total loss of the network with the real access path.

**Trade-offs.** Out-of-band networks cost money and add a security surface that must be locked down. A guard that blocks dangerous commands can slow legitimate emergency changes.

> **Say it in an interview.** The tools to fix an outage must not depend on the thing that is broken. I keep out-of-band access, add guardrails to dangerous commands and rehearse total loss.

Sources: <https://engineering.fb.com/2021/10/05/networking-traffic/outage/>

<a id="famous-knight-capital"></a>
### Knight Capital 2012: one of eight servers kept the old code

*Runnable.* Failure: A manual deploy missed 1 of 8 servers, which now behave differently. Fix: Automated deploy with verification of every host and a kill switch.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A manual deployment missed one of eight servers and a new feature reused an old flag (public reports, SEC findings). | No automated deployment with verification, dead code left in place, and no business-level limit to stop runaway orders. | Automate and verify deployments, remove dead code and keep business-level circuit breakers. |

**In plain words.** A trading firm sends customer orders to the market through servers running its own order software. Think of eight cashiers who all need the same new instruction sheet, and one of them never got it. That one cashier read the new signal in the old way and sent orders nobody wanted. Nothing stopped it quickly, so the damage grew for about 45 minutes.

**Step by step.**

1. A new feature is released by hand to the servers and one of the eight servers does not get the new code.
2. The new feature reuses a flag that once meant something else in older code.
3. Trading opens and the flag is turned on, so the seven updated servers behave as expected.
4. The one server with old code reads the same flag in the old way and starts sending unintended orders.
5. Orders keep flowing for roughly 45 minutes while staff look for the cause.
6. There is no tested way to stop the flow quickly, and the controls on how much the firm could lose were inadequate.
7. The firm loses hundreds of millions of dollars, per the public findings.
8. The unwanted behaviour ends only after the old code is dealt with and the system is stopped.

**Key terms.** Feature flag: A setting that turns a code path on or off without a new release. Version drift: Hosts in one group that run different versions of the software. Kill switch: A tested control that stops a behaviour quickly. Dead code: Old code that is no longer meant to run but is still deployed.

**What you see.** After a release, one server in a group behaves very differently from the rest. A fraction of requests do something wrong, and the damage grows with every minute it runs.

**Why it happens.** According to the SEC's account, the firm lacked adequate controls for deploying and testing its order router. Public reports say a new feature reused an old flag, one server was missed in a manual deployment and kept old code, and that old code reacted to the flag in an unintended way. Without a check that every host ran the same version, and without a tested way to stop it quickly, the bad behaviour continued for about 45 minutes and cost the firm hundreds of millions of dollars.

**How to confirm it.** Version and config drift across hosts. A subset of hosts with different error or behaviour patterns. Business metrics (orders, money) moving abnormally while technical health looks fine.

**Going deeper (advanced).** The core failure is version drift across a fleet combined with a repurposed feature flag. A flag whose meaning changed between versions is a wire-format break, so mixed-version fleets must be treated as unsafe by default. Good controls are a deploy pipeline that records the version per host and blocks release until all hosts match, plus a post-deploy check that compares a version or build hash exposed by each host. Pre-trade risk limits on notional, order rate and position are the last line of defence because they work no matter which code is running. A partial fix is a better runbook for manual copying. A real fix removes the manual step, deletes dead code paths, and gives operators a tested kill switch that is not tied to the failing hosts.

**Fix now.** Use the kill switch or take the odd host out of service. Stop the flow first and investigate second.

**Fix for good.** Automated, repeatable deployments to every host, with a check that all hosts report the same version. Never reuse an old flag for new behaviour, remove dead code. Feature flags with a tested off switch. Business-level limits that stop runaway behaviour (loss and volume caps). Code review and a rollout plan for risky releases.

**Trade-offs.** Kill switches and business limits can stop legitimate activity. Set limits with the business and test them.

> **Say it in an interview.** Manual steps across many hosts will eventually miss one. I automate deployments, verify version parity, retire dead flags and keep business-level circuit breakers.

Sources: <https://www.sec.gov/news/press-release/2013-222>

<a id="famous-crowdstrike"></a>
### CrowdStrike 2024: a content update crashed millions of machines

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A content update with 21 expected input fields against 20 supplied (CrowdStrike's RCA). | A missing bounds check in a kernel-level component, a validator that missed the mismatch, and a fleet-wide release without staged rings. | Anything that runs with high privilege or fleet-wide needs rings, canaries and automatic halts. |

**In plain words.** Security software on a computer gets small data updates, like new lists of things to look out for. This software runs at the deepest level of the operating system, so a mistake there can stop the whole computer. Think of a lock that is fitted into the engine of a car. A bad update made millions of Windows machines crash while starting and keep rebooting. Many had to be fixed by hand.

**Step by step.**

1. A new type of content update is prepared that defines 21 input fields.
2. The code that feeds it only supplies 20 values.
3. The checks before release do not catch the mismatch.
4. The update is sent to a very large number of machines at the same time.
5. The security component reads past the end of its data and the kernel-level code crashes.
6. Machines crash at boot and reboot in a loop, so remote tools cannot reach them.
7. People fix machines one by one using recovery steps, such as removing the faulty file in safe mode.
8. The vendor withdraws the update and publishes a root cause analysis.

**Key terms.** Kernel: The core of the operating system. A crash here stops the whole machine. Bounds check: A test that stops code from reading or writing past the end of its data. Canary: A small first group that gets a change early to catch problems. Rings: Stages of rollout, from a small group to everyone.

**What you see.** A routine security content update arrives on millions of Windows machines. They crash at boot and keep rebooting. Fixes need hands-on recovery, machine by machine.

**Why it happens.** In CrowdStrike's published root cause analysis, a new template type defined 21 input fields while the integration code supplied 20. The sensor read past the end of the array, and a missing bounds check let that crash the kernel-level component. The content validator missed the mismatch and the update went to the whole fleet at once instead of through staged rings.

**How to confirm it.** A sudden wave of crash loops across a fleet right after a vendor update. Machines stuck in a boot loop, so remote management agents are also down.

**Going deeper (advanced).** The published analysis describes an out-of-bounds read caused by a field count mismatch between a template and the interpreter code, in a component that runs in kernel mode. In kernel mode a fault cannot be caught by the application, so the whole system crashes. The lessons are twofold. First, validators must check content against the same code that interprets it in production, and input count checks and bounds checks belong in the interpreter itself. Second, content that executes with high privilege is a deployment and needs rings, a canary group, health signals and an automatic halt. A partial fix improves one validator. A full fix also stages delivery so that one bad file harms a small slice and gives customers control over timing.

**Fix now.** Follow the vendor's recovery steps (boot into safe mode and remove the faulty file). Prioritise machines that run critical services. Use remote recovery tools where possible.

**Fix for good.** Roll out any change that runs with high privilege in rings: a canary group first, then larger groups with monitoring and automatic stop. Treat content and configuration updates as deployments. Validate input counts and add bounds checks. Customers should control update timing for critical systems. Test the boot recovery path at scale.

**Trade-offs.** Staged rollouts delay protection from fast-moving threats. The balance is a fast canary with strong automatic checks.

> **Say it in an interview.** Content and config are code. Anything that runs at kernel level or fleet-wide needs rings, canaries, automatic halts and validators tested against the real interpreter.

Sources: <https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/>

<a id="famous-cloudflare-regex"></a>
### Cloudflare 2019: one regular expression used all the CPU worldwide

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new WAF rule with a regular expression that backtracked heavily (Cloudflare's post-mortem). | No staged rollout for rule changes and no guard against runaway regex cost. | Rules are deployments. Stage them, limit their resource use and keep a global kill switch. |

**In plain words.** A web protection service checks every request against rules. One rule used a pattern matching tool called a regular expression. That tool can sometimes get stuck trying a huge number of ways to match the same text. Imagine a person trying every route through a maze for each visitor. The rule went live everywhere at once and used all the CPU, so sites showed errors for about 27 minutes.

**Step by step.**

1. A new firewall rule containing a regular expression is prepared and tested.
2. The rule is deployed to all edge machines worldwide in one step.
3. Certain request content makes the pattern backtrack a huge number of times.
4. CPU rises to 100 percent on the machines handling web traffic.
5. Customers worldwide see 502 errors and traffic drops sharply.
6. Engineers identify the rule and use a global switch to disable it.
7. CPU returns to normal and traffic recovers after about 27 minutes.

**Key terms.** Regular expression: A short pattern language used to match text. Backtracking: When a matcher tries many alternative paths, which can take a very long time. WAF: A web application firewall that filters requests using rules. Kill switch: A control that quickly turns a feature or rule off.

**What you see.** Traffic suddenly drops and customers see 502 errors across the world. CPU is at 100 percent on every edge machine. A rule that passed tests is the cause.

**Why it happens.** Cloudflare's post-mortem says a WAF rule contained a regular expression that backtracked excessively, using all the CPU on the machines handling web traffic. The rule was deployed globally in one step, so no earlier stage could catch it. The outage lasted about 27 minutes. The post-mortem also says a protection against excessive CPU use by regular expressions was not in place.

**How to confirm it.** CPU at 100 percent across the whole fleet at the same time right after a rule or config push. A deploy marker lines up with the start. Latency and 5xx rise together.

**Going deeper (advanced).** Backtracking engines can take time that grows very fast with input length for some patterns, which is why one request can burn a core. A linear-time engine or a hard CPU or step budget per match removes the failure class. The post-mortem also points to a protection against excessive regex CPU use that was not in place, and to deployment of a rule globally without staging. Watch per-process CPU, request latency and 5xx at the same time, and line them up with the change log. A partial fix is to repair this pattern. A full fix limits cost per rule, rolls rules out in stages with automatic rollback, and keeps an emergency path that does not depend on the overloaded machines.

**Fix now.** Roll back or disable the rule using a global kill switch. If the control plane is also overloaded, use an emergency path.

**Fix for good.** Staged rollout for rule and config changes with canary traffic and automatic rollback. Use regex engines with guaranteed linear time or CPU limits per rule. Test rules against realistic traffic in a shadow mode. Have a tested global kill switch that does not depend on the broken fleet.

**Trade-offs.** Linear-time regex engines support fewer features. Shadow testing delays urgent protections, so keep a fast path with extra safeguards.

> **Say it in an interview.** Security rules are deployments. They need canaries, resource limits and a kill switch, and I choose engines whose worst case I can bound.

Sources: <https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019>

<a id="famous-gitlab-delete"></a>
### GitLab 2017: a deleted database and five backup methods that did not work

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An engineer removed the data directory on the wrong server during a replication fix (GitLab's postmortem). | Backups and snapshots were not working, unnoticed, and nothing made the production target obvious or the command safe. | Test restores, keep independent backups and put guardrails on destructive commands. |

**In plain words.** A database holds a company's live data and backups are copies kept in case it is lost. A backup that has never been restored is like a spare key that was never tried in the lock. An engineer was fixing a copy of the database that had fallen behind. They deleted the data folder on the main server by mistake. The team then found that their backups were not usable, so hours of customer data were lost.

**Step by step.**

1. The replica database falls behind because of heavy load.
2. An engineer works late at night trying to re-sync it.
3. The engineer runs a command to remove the data directory but is connected to the primary instead of the replica.
4. The primary's data starts to disappear and the command is stopped, but most data is already gone.
5. The team looks for backups and finds regular backups were failing, snapshots were not taken for these machines, and object storage backups were empty.
6. The best copy left is a snapshot from about six hours earlier.
7. The team restores from it and loses about six hours of data.
8. The company publishes a public account of what went wrong.

**Key terms.** Replica: A copy of a database kept up to date from the main one. Primary: The main database that accepts writes. Snapshot: A point-in-time copy of a disk or volume. Restore test: Loading a backup into a clean system to prove it works.

**What you see.** An engineer, working late at night and in the middle of fixing replication, deletes the data directory on the wrong server. The team then finds the backups are missing, empty or old.

**Why it happens.** From GitLab's public postmortem: while fighting a replication problem, an engineer removed the data directory on the primary instead of the replica. The routine backups were not working, snapshots were not being taken on the machines in question, and the backups to object storage were empty. The best option left was a snapshot taken about six hours earlier, so the team lost several hours of data.

**How to confirm it.** Backup job success is not the same as a usable backup. Check backup size, age and a real restore. Check that prompts and hostnames make the target server obvious.

**Going deeper (advanced).** A green backup job proves only that a job ran. It does not prove the output exists, is complete, or can be restored within the time you need. Alert on backup age and size, and run scheduled automatic restore tests that load the data and run a check query. Keep more than one independent method and location so that one silent failure is not fatal. On the human side, destructive commands need clear target identity in the prompt, a confirmation that shows the hostname, and a second person for work on production. A partial fix adds an alert on the backup job. A full fix proves recovery, which is the only thing a backup is for.

**Fix now.** Stop making changes. Find the most recent usable copy. Be open with customers about the state of things. Rebuild carefully.

**Fix for good.** Regular automated restore tests with alerts on failure. Several independent backup methods and locations. Make destructive commands safe: clear prompts, distinct colours and hostnames for production, a second person for dangerous actions. Avoid working on production while exhausted, and hand off. Keep a written runbook for replication repair.

**Trade-offs.** Extra safety steps slow down fixes during incidents. Put friction on the dangerous commands only, and keep everything else fast.

> **Say it in an interview.** A backup nobody has restored is a hope, not a backup. I test restores, keep independent copies and put guardrails on the commands that can destroy data.

Sources: <https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/>

<a id="famous-s3-typo"></a>
### AWS S3 2017: a debugging command removed far more capacity than intended

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A command to remove a few servers removed a larger set (Amazon's summary). | The tool allowed too much capacity to be removed too quickly, and the subsystems had not been restarted at that scale in years. | Safe tools refuse dangerous inputs. Partition the blast radius and drill full restarts. |

**In plain words.** A big storage service keeps files for many websites and apps. It has hidden internal parts that track where each file is and where new ones should go. An engineer followed a normal playbook to remove a few servers, but the command removed many more. Those internal parts stopped working and many other services, which depend on the storage, failed too. Restarting them took longer than anyone expected.

**Step by step.**

1. An engineer debugging a billing subsystem that is running slower than expected uses a playbook command to remove a few servers.
2. One input to the command is entered wrongly, so a much larger set of servers is removed.
3. The removal takes out capacity for the index and placement subsystems in the region.
4. Requests to store and fetch files start to fail.
5. Other services that depend on the storage also fail, and the status dashboard cannot update.
6. Engineers restart the subsystems, which takes longer than expected because they have not been restarted at that scale for years.
7. Service comes back in stages, and the company publishes a summary and changes the tool.

**Key terms.** Blast radius: How much can be harmed by one failure or one mistake. Index subsystem: The part that tracks where each object is stored. Cell: An independent slice of a system that fails separately from others. Runbook: Written steps for operating or recovering a system.

**What you see.** A routine operational command takes out a large share of a core storage service. Many other services and even the status dashboard stop working because they depend on it.

**Why it happens.** In Amazon's public summary, an authorised engineer following an established playbook entered a command intended to remove a small number of servers from one subsystem, and a larger set was removed. That took out the index and placement subsystems, which then needed a full restart that took longer than expected because they had not been restarted at that scale for years. The status dashboard also depended on S3.

**How to confirm it.** A sudden collapse of a foundational service in one region. Dependent services failing with the same errors. The status page unable to update.

**Going deeper (advanced).** The tool removed capacity too quickly and without a floor on how much must remain. Safer tooling limits the number of nodes removed per operation, limits the rate, and refuses to go below a minimum safe level. The recovery was slow because large metadata subsystems had grown beyond what had been tested through a cold restart, so full-scale restart drills are part of capacity planning. Cell or partition design limits the blast radius so one action touches only one slice. A partial fix is a more careful operator. A full fix makes the dangerous input impossible, and keeps status and runbooks independent of the service they describe.

**Fix now.** Restore the removed capacity and restart subsystems in the right order. Communicate through a channel that does not depend on the affected service.

**Fix for good.** Tools that limit how much capacity can be removed at once and how fast, with minimum safe levels. Cell or partition architecture so one command cannot touch everything. Regular restart drills at full scale. Keep the status page and runbooks independent of the services they report on.

**Trade-offs.** Limits and confirmations slow routine work. Apply them to the operations that can cause the most damage.

> **Say it in an interview.** A safe tool refuses dangerous inputs. I add rate and size limits to destructive commands, partition the blast radius and keep status communication independent.

Sources: <https://aws.amazon.com/message/41926/>

<a id="famous-roblox-consul"></a>
### Roblox 2021: a service-discovery cluster under load caused a 73-hour outage

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A newer Consul streaming feature under very high load, plus a BoltDB disk-space bug (Roblox's report). | All backend services depended on one Consul cluster, and monitoring depended on the same system, which slowed diagnosis. | A shared control plane is shared fate. Keep monitoring independent and test critical infrastructure features at scale. |

**In plain words.** In a large system, services need a shared address book to find each other and to read common settings. This address book is run as a small cluster of servers. When it became slow, services could not find each other and even the monitoring tools stopped working. It is like a town where the phone directory and the emergency line both depend on the same office, and the office is overloaded. The outage lasted about 73 hours.

**Step by step.**

1. Load on the service-discovery cluster rises to an unusually high level of reads and writes.
2. A newer streaming feature in the cluster software causes heavy contention under that load.
3. Services start to see slow or failed lookups and health checks.
4. The team suspects hardware and replaces a node, which does not help.
5. Monitoring that relies on the same cluster loses data, so diagnosis is harder.
6. A bug in the storage layer that does not reclaim disk space also shows up.
7. The team removes the problematic feature setting and restores a healthy state.
8. Services are brought back in controlled waves.

**Key terms.** Service discovery: A system that lets services look up where others are running. Control plane: The part of a system that manages other parts rather than serving users. Contention: Many things fighting for the same resource so all slow down. Shared fate: When separate things fail together because they share a dependency.

**What you see.** A core coordination service (service discovery and key-value) slows to a crawl. Services cannot find each other, and even the monitoring tools that depend on it go dark.

**Why it happens.** Roblox's public report names two issues: a newer streaming feature in Consul that caused heavy contention under unusually high read and write load, and a bug in BoltDB that failed to reclaim disk space. The team first suspected hardware and replaced a node, which did not help. Monitoring depended on the same system, which limited visibility. All backend services ran on one Consul cluster, so a problem there affected everything.

**How to confirm it.** Service-discovery latency and leader contention. Disk growth on the coordination nodes. Services failing health checks because they cannot resolve peers. Monitoring gaps because tools share the dependency.

**Going deeper (advanced).** The report names two causes. A streaming feature under high concurrent load caused contention, and a bug in the embedded storage engine failed to free disk space after log compaction. The structural problem was shared fate, since all backend services used one cluster and monitoring depended on it too. Watch leader contention, commit latency, snapshot size and disk growth on the coordination nodes. A partial fix turns off the feature. A full fix splits coordination clusters by function or cell, keeps monitoring independent, load tests new features of critical infrastructure at production scale, and rehearses a cold start of the whole fleet.

**Fix now.** Roll back the risky feature setting, restore from a known healthy state, and bring services back in controlled waves.

**Fix for good.** Avoid a single shared coordination cluster for everything, split by function or cell. Keep monitoring and incident tools independent of the systems they watch. Load test new features of critical infrastructure at production scale before enabling. Prepare a cold-start plan for the whole fleet. Track upstream bug fixes for key dependencies.

**Trade-offs.** Several clusters cost more to run and to keep consistent. A single shared one is simple until it fails for everyone.

> **Say it in an interview.** A shared control plane is a shared fate. I split critical coordination systems, keep monitoring independent and test new infrastructure features at real scale.

Sources: <https://about.roblox.com/newsroom/2022/01/roblox-return-to-service-10-28-10-31-2021>

<a id="famous-atlassian-delete"></a>
### Atlassian 2022: a maintenance script permanently deleted live customer sites

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A script ran with the wrong kind of IDs in permanent-delete mode (Atlassian's post-incident review). | The API accepted the wrong ID type, permanent delete sat next to the routine mode, and restoring at scale was not practised. | Soft delete first, typed inputs, dry runs, a second approver and practised large-scale restores. |

**In plain words.** A cleanup script is meant to remove old apps that nobody uses. This script was given the wrong kind of ID numbers, so it pointed at whole customer sites instead of apps. It also ran in a mode that deletes for good, with no recycle bin. Hundreds of customers lost their sites and recovery took days. It is like emptying the wrong house when you meant to clear the shed.

**Step by step.**

1. Teams prepare a script to delete unused apps.
2. The list given to the script contains site IDs instead of app IDs.
3. The interface accepts them without complaint.
4. The script runs in permanent delete mode, so deleted items cannot be undone with a normal restore.
5. Live customer sites disappear. Atlassian's figures vary between updates, from roughly 400 to 775 customers affected.
6. Some customer contact data is removed too, so reaching customers is harder.
7. The team stops the script and starts a long manual restore from backups.
8. Sites are restored in stages, and some customers wait up to two weeks.

**Key terms.** Soft delete: Marking data as deleted but keeping it for a time so it can be restored. Dry run: Running a tool in a mode that only shows what it would do. Typed identifier: An ID that carries its kind so the wrong kind is rejected. Blast radius: How much harm one action can cause.

**What you see.** A clean-up job meant for unused apps runs against live customer sites. Sites disappear, support contacts are gone too, and recovery takes days because there is no quick undo.

**Why it happens.** From Atlassian's post-incident review: the script was given the wrong kind of identifiers (site IDs instead of app IDs) and the API accepted them. The script also offered a permanent delete mode alongside the normal recoverable one, and it was used in the permanent mode. Restoring needed a long manual process for a subset of customers, and some customer contact data was removed too, which complicated communication. Atlassian's figures differ between its updates, from roughly 400 to 775 customers affected. Some customers waited up to two weeks.

**How to confirm it.** Deletion calls with unexpected volume or types. A sudden drop in active sites. Customers reporting missing sites. No soft-delete record to restore from.

**Going deeper (advanced).** Two weak designs combined. The API did not distinguish an app ID from a site ID, so a wrong list looked valid, and permanent delete sat beside the routine path. Typed or prefixed identifiers, a dry run that reports counts and types, and a second approver for destructive batches break that chain. A soft delete with a retention window turns a catastrophe into an undo. Restore at scale is its own capability and should be measured, because the restore time often decides the outage length. A partial fix adds a warning. A full fix removes the ability to cause this harm quickly and makes recovery routine.

**Fix now.** Stop the script. Restore from backups. Set up direct communication with affected customers through another channel.

**Fix for good.** Soft delete with a retention period before any permanent delete. Typed identifiers so an API rejects the wrong kind of ID. Dry runs that show what will be deleted and need a second approval. Separate permanent-delete tools from routine tools. Keep contact data outside the blast radius. Test large-scale restore regularly.

**Trade-offs.** Soft delete costs storage and delays true removal (a compliance consideration). It is still the cheapest safety net.

> **Say it in an interview.** Destructive actions need typed inputs, dry runs, a second approver and a soft-delete period. I also test restoring at scale, since that is what decides the outage length.

Sources: <https://www.atlassian.com/engineering/post-incident-review-april-2022-outage>

<a id="famous-reddit-pi-day"></a>
### Reddit 2023: a Kubernetes upgrade removed a node label the network depended on

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A minor Kubernetes version upgrade on a core cluster. | A hidden dependency on a label that the new version removed, and no rehearsal that covered it. | Upgrades are changes with removals. Test the upgrade, not just the app. |

**In plain words.** Kubernetes releases new versions that sometimes remove old names and settings. In March 2023 Reddit upgraded one of its main clusters. The new version removed an old label name from nodes. Reddit's network setup used that label to find certain nodes, so after the upgrade it found none. Pods lost the routes between them and the site went down for hours.

**Step by step.**

1. Reddit plans an upgrade of a major cluster from Kubernetes 1.23 to 1.24.
2. The new version removes the old master label from nodes, in favour of control-plane.
3. The network plugin used route reflectors chosen by that old label.
4. After the upgrade the selection matched nothing.
5. Routes between pods disappeared and the pod network broke.
6. Large parts of the site stopped working.
7. Engineers worked through the cause and restored the network setup.
8. Service returned after about 314 minutes and Reddit published a write-up.

**Key terms.** Node label: A key and value tag on a node, used to select it. CNI: Container Network Interface, the plugin that sets up pod networking. Route reflector: A component that spreads network routes to many peers. Deprecation: A warning that a feature will be removed in a later version.

**What you see.** After a routine Kubernetes version upgrade on a large production cluster, pod networking breaks. The site goes down for hours. The upgrade finished without errors.

**Why it happens.** Per Reddit's own engineering write-up, they upgraded one of their most important clusters from Kubernetes 1.23 to 1.24. That release removed the old master node label, in favour of control-plane. Their network plugin used route reflectors that were selected by the old label, so after the upgrade nothing matched. The pod network lost its routes. The outage lasted 314 minutes. Details beyond this are best read in the original post.

**How to confirm it.** A sudden loss of pod-to-pod and pod-to-service traffic right after a control plane upgrade. Network plugin route or peer status showing no peers. Release notes for the new Kubernetes version listing removed labels, flags or APIs.

**Going deeper (advanced).** The published account shows how a hidden dependency can sit outside the thing you are upgrading. Components such as network plugins, schedulers and policy tools often select nodes by labels, taints or annotations. When a Kubernetes release deprecates and then removes a name, anything that still uses it breaks without a warning in your own manifests. Read the changelog for removals, search your clusters and manifests for the old names, and rehearse the exact upgrade on a clone or on a lower-risk cluster. Keep a rollback or rebuild plan and a bake period before upgrading the next cluster. Watch deprecation warnings in the API server audit and metrics.

**Fix now.** Restore the label or selector that the network plugin needs, then confirm routes return and traffic flows. Pause further upgrades until it is stable.

**Fix for good.** Read the release notes for removals and deprecations and test the exact upgrade on a clone of production. Check anything that selects nodes by label. Upgrade a lower-risk cluster first and bake. Keep a tested rollback or rebuild path. Watch for deprecation warnings before they become removals.

**Trade-offs.** A full production-like rehearsal costs time and money. It is cheaper than a multi-hour outage on the biggest cluster.

> **Say it in an interview.** Upgrades remove things. I read the removals, rehearse the exact upgrade on a production-like cluster, and upgrade a smaller cluster first with a rollback plan.

Sources: <https://www.reddit.com/r/RedditEng/comments/11xx5o0/>

<a id="famous-openai-telemetry"></a>
### OpenAI 2024: a new monitoring service overloaded the Kubernetes control plane

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A rollout of a new telemetry service to every cluster. | A component with heavy API usage reached production scale for the first time everywhere at once, and the data plane depended on the control plane. | Anything that talks to the API server at scale is a load test on it. Stage it and protect the control plane. |

**In plain words.** A new monitoring tool was rolled out to many clusters. It asked the Kubernetes control plane for a lot of information from every node at once. The control plane is the brain that manages the cluster, and it became overloaded. Names for services could no longer be looked up reliably, so many services failed. Fixing it was slow because the tools to fix it also needed the overloaded brain.

**Step by step.**

1. A new telemetry service is deployed and passes checks in a test cluster.
2. It is rolled out to production clusters.
3. On a very large number of nodes it makes expensive calls to the Kubernetes API.
4. The API servers become overloaded and stop responding well.
5. Service discovery depends on the control plane, so lookups start to fail.
6. DNS caching hides the problem for a short time, then caches expire.
7. Services fail across many clusters and engineers cannot easily reach the control plane to remove the new service.
8. After several hours the service is removed and recovery completes.

**Key terms.** Control plane: The part of Kubernetes that manages the cluster. Data plane: The part that actually carries user traffic. Telemetry: Metrics, logs and traces collected from systems. API Priority and Fairness: A feature that stops one client from using all the API server capacity.

**What you see.** Services across many clusters degrade or fail at once. At first only some lookups fail. Fixing it is hard because the tools used to change the cluster depend on the same control plane.

**Why it happens.** According to OpenAI's public write-up, a newly deployed telemetry service made expensive requests to the Kubernetes API on a very large number of nodes at once. That overloaded the API servers. Service discovery depended on the control plane, and DNS caching hid the problem for a short while, so by the time caches expired the damage had spread. Engineers also struggled to remove the service because they needed the control plane to do it. The write-up lists decoupling and break-glass access as follow-ups.

**How to confirm it.** API server latency and error rate rising right after a new component rolls out. A new client with very high request volume in the audit log. DNS failures that start some minutes after the change because caches expire.

**Going deeper (advanced).** The published account describes a control plane overload that spread to the data plane through DNS. Two lessons stand out. First, a component that talks to the API server from every node has a cost that grows with fleet size and may only appear at full scale, so stage the rollout and watch API server latency and request rate. Second, the data plane should keep working when the control plane is sick, so avoid making service discovery depend on live API calls. Use API Priority and Fairness to limit a noisy client, prepare a break-glass path to operate and fix the cluster without the normal route, and prefer slow rollouts with automatic halts for infrastructure agents.

**Fix now.** Stop the rollout and remove the offending service. Scale out or restrict the control plane. Use a break-glass path to reach the cluster if the normal one is blocked.

**Fix for good.** Roll new components out in stages and watch control-plane load. Test at production scale, because the problem may only appear with many nodes. Use API Priority and Fairness to limit clients. Keep data-plane traffic and DNS independent of the API server where possible. Prepare a break-glass way to operate without the control plane.

**Trade-offs.** Staged rollouts slow the arrival of useful tooling. Decoupling the data plane from the control plane adds design work, and it is what keeps a control plane problem from becoming a total outage.

> **Say it in an interview.** A monitoring change can take down what it monitors. I roll out in stages, test at scale, protect the control plane with limits and keep the data plane working without it.

Sources: <https://status.openai.com/incidents/ctrsv3lwd797>

<a id="famous-datadog-systemd"></a>
### Datadog 2023: an automatic OS update deleted the network routes on many nodes

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An automatic security update across the whole fleet within one hour. | Two components both managed network routes, and updates reached every node at once with no staging. | Unattended updates are deployments. Stage them like any other change. |

**In plain words.** Computers install security updates automatically. In March 2023 an automatic update ran across a huge fleet at almost the same time. It restarted a system service that manages the network, and that service deleted network routes added by the container networking plugin. Machines that had been running for a while lost connectivity. Freshly started machines were fine, so tests missed it.

**Step by step.**

1. A security update for systemd is released and the fleet installs it automatically.
2. The update lands on many machines within about an hour.
3. Systemd-networkd restarts as part of the update.
4. On start it removes routes and rules it does not recognise.
5. That includes routes added by the container networking plugin.
6. Running nodes lose pod and node connectivity in several regions.
7. Newly booted nodes work because the order of startup is different.
8. Engineers stop the update channel, restore networking and publish a post-mortem.

**Key terms.** systemd-networkd: A Linux service that configures network settings. Unattended upgrade: An update that installs itself without a person. Immutable node: A node that is replaced with a new image instead of patched. Ring deployment: Rolling a change out in stages from small to large groups.

**What you see.** Within an hour, a large number of nodes in several regions lose network connectivity. Fresh and rebooted nodes look fine. The platform degrades in many places at once.

**Why it happens.** Datadog's public post-mortem says an automatic security update of systemd ran at about the same time across many machines. Restarting systemd-networkd removed network routes that the container networking plugin had added, because it cleans up rules it does not own. A fresh boot did not show the problem, since networkd starts before the plugin adds its routes. That is why the issue stayed hidden in testing and then hit many nodes at once.

**How to confirm it.** A wave of nodes losing connectivity in a short window, correlated with an unattended upgrade or package change. Missing routes or rules on affected nodes. Nodes that were rebooted recently are healthy while long-running ones are not.

**Going deeper (advanced).** The published account shows an ordering bug that only appears on machines that have been running for a while. At boot, the network manager starts before the plugin adds routes. On a live restart, the manager comes up after the plugin has already installed them and removes them. Testing on fresh machines therefore passes. The lessons are to treat unattended OS updates as fleet-wide deployments with rings and health checks, to prefer replacing nodes with a new tested image over patching in place, to configure the network manager to leave routes owned by other components alone, and to test updates on aged machines. Track the first failures quickly and stop the rollout.

**Fix now.** Restore the routes by restarting the network plugin or the nodes. Stop the update from running on the rest of the fleet.

**Fix for good.** Do not let unattended upgrades change running production nodes all at once. Roll OS updates through rings with health checks. Prefer replacing nodes with a new image over patching in place. Configure the network manager so it does not touch routes owned by another component. Test updates on long-running nodes, not only fresh ones.

**Trade-offs.** Immutable node replacement is slower and costs more than in-place patches. It makes every node the same and makes updates testable.

> **Say it in an interview.** An automatic update is a fleet-wide change with no canary. I replace nodes with tested images in rings and test on aged nodes, not only fresh ones.

Sources: <https://www.datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue/>

<a id="famous-aws-dynamodb-dns-2025"></a>
### AWS 2025: a race in DNS automation left DynamoDB with an empty address

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A rare timing issue in DNS management automation. | A latent race in the automation that it could not repair on its own. | Automation that manages a critical record needs its own safety net. |

**In plain words.** Computers find services by looking up a name to get an address, using DNS. In October 2025 a large cloud region had a problem with the DNS record for one of its most used database services. The record ended up empty, so nothing could find the service by name. Many other services depend on that database, so the failure spread. Recovery took many hours.

**Step by step.**

1. The system that manages DNS records for a core database endpoint runs its automation.
2. A rare timing issue, called a race condition, leaves the record empty.
3. The automation cannot repair its own result.
4. Services that use the database can no longer find it by name.
5. Other services that depend on those services also start to fail.
6. Some global features that rely on the regional endpoint are affected too.
7. Engineers repair the record and then bring dependent systems back in stages.
8. AWS publishes a summary of what happened and what it will change.

**Key terms.** DNS: The system that turns names into addresses. Race condition: A bug that appears only when two actions happen in an unlucky order. Dependency chain: Services that rely on other services in a line. Staged recovery: Bringing systems back gradually to avoid a second overload.

**What you see.** One of the most used data services in a major region becomes unreachable by name. Many other services, including ones that look unrelated, start to fail. Recovery takes many hours and comes in stages.

**Why it happens.** According to AWS's own summary, a latent race condition in the system that manages the DNS records for the DynamoDB regional endpoint left that endpoint with an empty record, and the automation could not repair it. Without a working address, services that depend on DynamoDB failed, and other services in turn depended on those. Global features that rely on that regional endpoint were affected too. Public analysts put the disruption at more than fifteen hours.

**How to confirm it.** DNS resolution failures for a core service endpoint. A wide spread of errors across services that all share one dependency. Internal tools that need the same service slowing down the response.

**Going deeper (advanced).** The published account shows a latent race in automation that updates DNS plans and records. Two independent processes can apply plans in an unlucky order and leave an empty record. When the record is wrong, the automation that would normally fix it is itself broken, so a manual path is needed. The lessons are to test automation for concurrency problems, to keep a manual repair route that does not depend on the automation, to limit how many things depend on one regional endpoint, and to stage recovery so that retries and backlog do not overload services as they return.

**Fix now.** Restore the DNS record by hand or through a manual path, then bring dependent systems back in a controlled order so recovery does not overload them.

**Fix for good.** Test automation for races and for the case where it must repair its own output. Keep a manual way to fix DNS that does not depend on the automation. Limit how much depends on one regional endpoint. Stage recovery so queues and retries do not crush services as they return.

**Trade-offs.** Extra safety checks and manual paths slow down changes to critical DNS. They are worth it for records that a whole region depends on.

> **Say it in an interview.** A foundation service fails everyone above it. I test automation for races, keep a manual repair path that does not depend on the automation, and stage recovery.

Sources: <https://aws.amazon.com/message/101925/>

<a id="famous-cloudflare-bot-file-2025"></a>
### Cloudflare 2025: a database permissions change doubled a file and crashed the proxy

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A database permissions change that changed the output of a query. | A generated file with a hard size limit was trusted with no check, and the consumer crashed instead of falling back. | Validate your own generated files before the fleet loads them. |

**In plain words.** A security service decides which web traffic looks like bots by using a file of rules and features. A system generates that file every few minutes and sends it to servers around the world. A change to database permissions caused the file to contain duplicate entries and to double in size. The software that reads the file had a size limit and crashed when it was exceeded.

**Step by step.**

1. A permissions change on a database cluster alters the result of a query.
2. The query now returns duplicate rows.
3. The system that builds the bot management file includes the duplicates.
4. The file roughly doubles in size and is sent to servers worldwide.
5. The proxy software has a fixed limit on the file and crashes when it is exceeded.
6. Websites return errors, and the pattern comes and goes as good and bad files alternate.
7. The team first suspects an attack, then finds the file.
8. They stop the bad file and roll out a known good one, and services recover over several hours.

**Key terms.** Proxy: Software that sits in front of websites and handles their traffic. Bot management: Rules that separate automated traffic from real users. Feature file: A generated file of settings and signals used by the proxy. Fall back: Keep using the last known good version when a new one is bad.

**What you see.** A large share of websites behind a major network start returning errors worldwide. The errors come and go at first, which makes the team suspect an attack. There is no attack.

**Why it happens.** From the public accounts of Cloudflare's post-mortem: a permissions change on a database cluster altered a query so that it returned duplicate rows. The query built a configuration file used by the bot management feature, and the file roughly doubled in size. The traffic-handling software had a fixed limit on that file and crashed when the limit was exceeded. The file was refreshed every few minutes, so good and bad versions alternated, which looked like an attack at first. A known good file was restored and the main impact ended after about three hours, with full recovery later.

**How to confirm it.** A sudden rise in 5xx errors across the edge right after a configuration file refresh. The proxy crashing when it loads a new file. A generated file whose size or entry count is far above normal. Errors that rise and fall in step with the file update schedule.

**Going deeper (advanced).** The published account shows how a change in one system, a database, changed the output used by another system with a hard limit. Files that are generated automatically need the same checks as user input, with limits on size and entry counts and a sanity comparison with the last version. Consumers should fall back to the previous good file and keep serving. Roll out generated configuration gradually, with a kill switch. Because the file was rebuilt every few minutes, good and bad versions alternated, which made the failure look like an attack. Test permission changes against the queries that depend on them.

**Fix now.** Stop generating and distributing the file. Roll out the last known good file. Restart the affected proxy processes.

**Fix for good.** Treat internally generated configuration like user input and validate it for size and sanity before it goes live. Roll such files out gradually. Make the proxy fall back to the last good file and keep running instead of crashing. Test permission changes against the queries that depend on them. Add kill switches for features that run in the request path.

**Trade-offs.** More validation and gradual rollout slow the speed of updates for bot rules. That speed matters, so keep a fast path with automatic checks.

> **Say it in an interview.** Generated config is an input with the power to crash the data plane. I validate it, roll it out gradually and make the consumer keep the last good copy.

Sources: <https://blog.cloudflare.com/18-november-2025-outage/>

<a id="famous-gcp-service-control-2025"></a>
### Google Cloud 2025: a policy record with blank fields crashed a service worldwide

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A policy update with unexpected blank fields, replicated everywhere. | An unexercised code path with no null handling or flag met real data for the first time everywhere at once. | Code that has never run in production runs first when the data finally arrives. |

**In plain words.** Before a cloud API call is served, a core service checks policies such as quotas. In June 2025 a policy record with blank fields was added. A piece of code in that service used a missing value without checking it, and the program crashed. The policy data is copied everywhere within seconds, so the crash happened worldwide. When the programs restarted, they all retried together and slowed recovery.

**Step by step.**

1. A policy change is written to regional databases that a core service reads.
2. The record contains blank fields that the code did not expect.
3. The policy data is replicated to every region within seconds.
4. A code path in the service uses a missing value with no check and crashes.
5. Instances restart and crash again, which creates crash loops.
6. Many APIs fail across regions and customers see errors.
7. Engineers stop the faulty path and restart tasks carefully because retries arrive all at once.
8. Google publishes a report and commits to failing open and gradual rollout.

**Key terms.** Null pointer: A reference to a value that does not exist. Feature flag: A switch that turns a code path on or off without a new release. Crash loop: A process that keeps crashing and restarting. Jitter: A random delay added to retries so they do not arrive together.

**What you see.** Many APIs from one cloud provider return errors in many regions at once. Even the provider's own status page is slow to report it. Recovery takes hours, with some regions taking longer than others.

**Why it happens.** Per Google's incident report, a policy change was written to regional databases that a core API-checking service reads. It contained blank fields the code did not expect. The service had a code path that used a missing value without handling it, so it crashed. Because that policy data is replicated worldwide within seconds, the crash happened everywhere. The new code path was not behind a feature flag. When tasks restarted they all retried at once without randomised backoff, which slowed recovery. Google also noted the status monitoring was affected.

**How to confirm it.** A global rise in API errors and a fleet of crash-looping tasks. A change in a replicated policy or configuration record just before the first crash. Retries arriving in sync after a restart.

**Going deeper (advanced).** The published report points to a new code path that was not behind a feature flag, had no handling for a missing value, and had not been exercised with real data. Global replication of policy data meant one bad record reached everyone almost at once. Restarting tasks hit a shared dependency together because retries had no randomised exponential backoff. Lessons include flags that are off by default, defensive handling of unexpected input, gradual replication of control data, jittered retries and failing open for checks that are not critical. Keep status updates independent of the system that is down.

**Fix now.** Stop the use of the faulty code path with a kill switch or roll back. Fix or remove the bad record. Restart gradually and limit the retry rate.

**Fix for good.** Put new code paths behind feature flags that are off by default. Handle missing and unexpected values and fail open for non-critical checks. Roll out replicated data gradually instead of worldwide at once. Use randomised exponential backoff. Keep status communication independent of the system it reports on.

**Trade-offs.** Staged replication of policy data slows how fast a legitimate change takes effect. Fail-open checks keep traffic flowing and need careful choice of which checks may be skipped.

> **Say it in an interview.** A global change with no flag and no error handling is a global outage waiting for the right input. I use flags, defensive code, gradual replication and jittered retries.

Sources: <https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW>

<a id="famous-azure-front-door-2025"></a>
### Azure Front Door 2025: a bad configuration change bypassed the safety checks

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A tenant configuration change pushed through the deployment system. | A bug in the deployment pipeline allowed a bad change to skip safeguards and reach many nodes. | Safety checks that can be bypassed by a bug are not safety checks. |

**In plain words.** Azure Front Door is a global service that sits in front of many websites and routes their traffic. In October 2025 a configuration change reached the service in a state it could not handle. A problem in the tool that rolls out changes let the change skip the normal safety checks. Many edge servers could not load the configuration, and sites that depend on the service became unreachable.

**Step by step.**

1. A customer-level configuration change is submitted to the service.
2. It is invalid in a way the runtime cannot process.
3. A defect in the deployment system lets it skip the usual safety checks.
4. The change spreads to many edge nodes.
5. Nodes fail to load the configuration and some become unhealthy.
6. Websites and sign-in flows that use the service become unreachable.
7. Microsoft blocks further changes and rolls back to a known good state.
8. Nodes are brought back in stages and a review is published.

**Key terms.** Edge node: A server near users that handles their traffic. Control plane: The part of a system that manages configuration. Validation: Checks that reject a bad change before it is applied. Ring deployment: Rolling a change out in stages from small to large groups.

**What you see.** A global content delivery and routing service starts failing. Many websites and sign-in flows that sit behind it become unreachable. Portals used to fix things are partly affected too.

**Why it happens.** Microsoft's review describes an inadvertent tenant configuration change that the service could not process, which left parts of the fleet in an inconsistent state. A defect in the deployment system allowed the change to skip the normal safety checks and validation. The result was that individual edge nodes could not load the configuration. The impact lasted for hours in total, and recovery involved blocking further changes while nodes were brought back gradually.

**How to confirm it.** Edge nodes failing to load a new configuration. A spike in errors and timeouts across many customers at once. A configuration deployment that completed in a way the usual validation would normally have rejected.

**Going deeper (advanced).** Microsoft's published review describes an inadvertent configuration change plus a defect that let it bypass validation. The lesson is that safety checks must be built so that no bug in a deployment tool can skip them. Roll configuration out in rings with automatic halts, and keep the ability to roll back globally and quickly. Block further changes during recovery, and bring nodes back gradually so they do not all reload at once. Keep management tools separate from the data plane so you can still operate when it is unhealthy.

**Fix now.** Block new configuration changes. Roll back to the last known good configuration. Bring edge nodes back in stages, so they do not all reload at once.

**Fix for good.** Make configuration validation impossible to bypass, and test the deployment system itself. Roll out configuration in rings with automatic halt. Keep the management plane working when the data plane is unhealthy. Practice a fast global rollback. Keep the fix tooling off the system that is failing.

**Trade-offs.** Slower, ring-based configuration rollout reduces how fast customers see changes. It limits the damage of one bad change to a small slice.

> **Say it in an interview.** Configuration is code with a bigger blast radius. I make validation non-bypassable, deploy in rings with an automatic halt and keep a tested rollback.

Sources: <https://www.infoq.com/news/2025/11/azure-afd-control-plane-failure>

---

## Incident response method

<a id="ic-first-15"></a>
### The first 15 minutes of a major incident

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A major alert with no roles defined. | No standard incident process, so people act in parallel without coordination. | Roles, severity and cadence in the first minutes shorten incidents more than any single technical skill. |

**In plain words.** When something big breaks, many people jump in at once. Without a plan it becomes a crowd of people all trying different things. Imagine a fire where everyone grabs a hose but nobody is in charge. A good response gives people clear jobs in the first few minutes. That keeps the fix fast and keeps everyone else informed.

**Step by step.**

1. An alert fires and several engineers join the channel.
2. Each starts looking at their own idea and some change production at the same time.
3. No one writes down what is known or what was changed.
4. Leaders ask for updates and pull engineers away from the work.
5. Someone finally names an incident commander and a communications lead.
6. The commander sets a severity and a regular update time, such as every 15 minutes.
7. Investigators work on separate parts and the scribe keeps the timeline.
8. The team picks a safe mitigation first and leaves root cause for later.

**Key terms.** Incident commander: The person who coordinates the response and makes decisions. Severity: A level that says how bad the impact is and what response is needed. Scribe: The person who records the timeline during an incident. Mitigation: An action that reduces the impact even if the cause is not yet known.

**What you see.** An alert fires, the channel fills with opinions, five people start debugging the same thing, nobody updates stakeholders, and 40 minutes pass before anyone says what is actually known.

**Why it happens.** Without roles, incidents become a crowd. People chase their own hypotheses, change things at the same time and destroy evidence. Leaders ask for updates and pull engineers away from the work. The first minutes decide whether the incident is short or long.

**How to confirm it.** Signs of a weak response: no named commander, several people changing production, no written timeline, unclear severity, and updates only when someone is asked.

**Going deeper (advanced).** Early minutes set the shape of the whole incident. The commander owns decisions and coordination and does not debug, because a person deep in a terminal cannot hold the whole picture. Keep one channel, one timeline and one place for status. Make changes one at a time and write them down, otherwise you destroy the evidence needed to learn which action helped. Define severity with clear triggers so that the first step is not an argument. A partial fix is a role list on a wiki. A full fix is practice through game days so the roles feel natural under stress.

**Fix now.** Name an incident commander, a communications lead and one or two investigators. State severity. Open one channel and one document. Write the first line of the timeline now.

**Fix for good.** A standard incident process: severity levels with clear triggers, roles (commander, ops, comms, scribe), a single channel, a running timeline, regular update times (for example every 15 minutes), and a rule that mitigation comes before root cause. Practise with game days. The commander coordinates and does not debug.

**Trade-offs.** Process feels heavy for small incidents. Scale it by severity so minor issues stay light.

> **Say it in an interview.** In the first 15 minutes I assign roles, set severity, stabilise, communicate on a schedule, and prefer reversible mitigation over diagnosis. I keep the person in charge out of the debugging, so someone always has the full picture.

<a id="latency-triage"></a>
### Triage method: the service is slow, now what?

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Users report slowness. | No shared method, so investigation follows favourite suspects. | A short checklist (what changed, golden signals, dependency chain) beats intuition under stress. |

**In plain words.** Latency means how long something takes. When users say an app is slow, there are many possible causes and plenty of charts. A checklist helps you avoid guessing. Think of a doctor who always checks the same few vital signs first. You ask what changed, how much traffic there is, where the time is spent, and what is running out.

**Step by step.**

1. Users report that the app feels slow.
2. Engineers open many dashboards and see no clear red number.
3. The team splits into groups, each blaming its favourite suspect.
4. Someone asks what changed and finds a deploy or flag change near the start of the slowness.
5. A trace shows that most of the time is spent in one dependency.
6. A resource graph for that dependency shows saturation, such as full CPU or a full connection pool.
7. The team rolls back the change or adds capacity.
8. Latency returns to the baseline and a marker is added to the dashboards.

**Key terms.** Golden signals: Latency, traffic, errors and saturation. RED: Rate, errors and duration, used for services. USE: Utilisation, saturation and errors, used for resources. Trace: A record of one request as it moves through services.

**What you see.** Users say the app is slow. Dashboards show many numbers and none of them obviously wrong. The team argues about whether it is the database, the network or the code.

**Why it happens.** Without a method, people pick favourite suspects. Slowness comes from a few places: too much load, a saturated resource, a slow dependency, a recent change, or errors and retries. A short, repeatable checklist narrows it quickly.

**How to confirm it.** Use the four golden signals (latency, traffic, errors, saturation). Use RED for services (rate, errors, duration) and USE for resources (utilisation, saturation, errors). Compare to the baseline and to the last change.

**Going deeper (advanced).** Start from user-facing impact with the four golden signals of latency, traffic, errors and saturation. Use RED per service and USE per resource to avoid staring at all metrics. Compare percentiles such as p95 and p99 against a baseline, since averages hide tails. Correlate with deploy, flag and traffic markers, then use traces to find where the time goes. Saturation shows up as queueing, so look at queue depth and wait time too. A partial fix is a dashboard with many charts. A full fix is a shared method plus tooling that makes each question quick to answer.

**Fix now.** Ask: what changed (deploys, flags, traffic, dependencies)? Where is the time spent (traces)? Which resource is saturated? Roll back the last change if it lines up.

**Fix for good.** Dashboards organised around golden signals and dependencies. Distributed tracing with a service map. Deploy and flag markers on graphs. Runbooks that start with the same questions. SLO burn alerts that tell you the user impact first.

**Trade-offs.** More dashboards and traces cost money and attention. Keep a small set of top-level views and drill down on demand.

> **Say it in an interview.** I start with user impact and what changed, then look at golden signals, then walk the dependency chain with traces and find the saturated resource. I mitigate first and understand later.

<a id="capacity-launch"></a>
### Planning for a big launch or peak season

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A planned launch or peak season. | Real limits (cache, database, vendors, scaling time) were never tested. | Test to 2 to 3 times the forecast, with a cold cache, and check every dependency's quota. |

**In plain words.** A big launch or holiday sale brings much more traffic than usual. Some parts of a system cannot grow quickly, such as databases and outside vendors. It is like a restaurant that plans to just hire more cooks when a crowd arrives, but the kitchen only has four stoves. Testing ahead of time shows where the first limit is, so you can fix it before real customers hit it.

**Step by step.**

1. A launch date is set and the team plans to watch and scale if needed.
2. Nobody has tested the system at the expected peak.
3. On launch day traffic grows several times above normal within minutes.
4. Caches are cold, so the database receives much more load than usual.
5. The autoscaler adds pods, but new nodes take minutes to arrive.
6. A vendor limit is reached and requests start to fail.
7. Staff on holiday are slow to respond and no one knows who decides.
8. The team sheds load and fixes the first bottleneck, and then finds the next one.

**Key terms.** Load test: Sending artificial traffic to see how the system behaves under pressure. Headroom: Spare capacity above current need. Load shedding: Deliberately refusing some work to protect the rest. Cold cache: A cache that is empty, so every request goes to the source.

**What you see.** A marketing launch or holiday peak is coming. Last year the service fell over at the worst moment. The plan is 'we will watch it and scale if needed'.

**Why it happens.** Capacity problems are predictable but not obvious: caches go cold, databases and third parties have fixed limits, autoscaling lags, and people are on holiday. Nobody knows the real limits unless they tested them.

**How to confirm it.** Missing numbers: expected peak traffic, per-pod limits, database and vendor limits, and the time to scale. No load test results at 2 to 3 times the forecast.

**Going deeper (advanced).** Forecast with the business, then load test to a multiple of the forecast, with a cold cache and realistic traffic mix. Find the first bottleneck, fix it and repeat, since each fix reveals the next limit. Check quotas and rate limits of every dependency, including cloud account limits and third-party APIs, and ask for increases early. Autoscaling has lag from metrics, pod start and node start, so pre-scale instead of relying on it. Define what to shed first and rehearse it in a game day. A partial fix is more servers. A full fix proves headroom, quotas and the degradation plan.

**Fix now.** Pre-scale. Freeze risky changes. Put extra people on call and agree on who decides. Raise vendor limits and warm the caches.

**Fix for good.** Forecast with the business, then load test to 2 to 3 times that with realistic traffic and a cold cache. Find the first bottleneck and fix it, then repeat. Check every dependency's quota. Define load shedding priorities and a degradation plan. Run a readiness review with a checklist, and a change freeze window. Run a game day.

**Trade-offs.** Headroom costs money for a few days of the year. Cloud elasticity helps, but databases and vendors do not scale that fast.

> **Say it in an interview.** I forecast, load test to 2 to 3 times, find the first bottleneck, check every dependency quota, define what to shed, freeze changes and run a game day before the event.

<a id="status-comms"></a>
### Customer communication during an incident

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An outage that customers notice first. | Communication is nobody's job and updates have no cadence. | Communication is part of the fix. Name a comms lead and update on a schedule. |

**In plain words.** When a service breaks, customers want to know what is happening. Engineers are busy fixing it, so telling customers is often forgotten. Silence makes people fear the worst. Think of a delayed train with no announcement. A short, honest update with a time for the next one calms people and reduces support calls.

**Step by step.**

1. A service fails and customers notice within minutes.
2. Engineers focus on the fix and nobody posts publicly.
3. Customers search social media and support tickets start to pile up.
4. After two hours the status page still says only that the team is investigating.
5. Sales and support get different information and tell customers different things.
6. Someone is named as communications lead and posts an update with scope and the next update time.
7. Updates continue on schedule even when there is no news.
8. After recovery a plain-language summary says what happened and what will change.

**Key terms.** Status page: A public page that shows service health and incident updates. Comms lead: The person who writes and sends updates during an incident. Cadence: The regular schedule for updates. Post-incident summary: A plain description of what happened and what will change.

**What you see.** Customers learn about the outage from social media. The status page says 'investigating' for two hours. Support is flooded and sales hear nothing.

**Why it happens.** Engineers focus on fixing, so communication is the first thing to slip. Silence makes people assume the worst. Vague or over-optimistic updates damage trust more than the outage does.

**How to confirm it.** Time to first public update. Gaps between updates. Number of duplicate support tickets. Inconsistent messages between teams.

**Going deeper (advanced).** Treat communication as a role with a template, not a favour done in spare time. The first update within about 10 to 15 minutes should say what is affected, what is not known yet, and when the next update will be. Keep a fixed cadence because the gap between updates matters as much as the content. Host the status page away from your own infrastructure, or an outage of your platform takes it down too. Pre-approve wording and escalation paths for executives and legal so that you do not wait for approvals. A partial fix is a status page. A full fix is roles, templates and rehearsal.

**Fix now.** Post a first update within 10 to 15 minutes with what is affected and when the next update will come. Keep the cadence even if there is no news.

**Fix for good.** A comms lead role separate from the commander. Templates for the first update, progress updates and the final summary. A status page hosted away from your own infrastructure. Pre-approved wording and escalation paths for executives and legal. Say what customers can do. Publish a plain-language post-incident summary with what you will change.

**Trade-offs.** Early updates can be wrong. Say what you know, what you do not know yet, and when you will update again.

> **Say it in an interview.** Communication is part of the fix. I separate the comms lead from the commander, update on a fixed schedule, say what we know and do not know, and publish an honest summary afterwards.

<a id="ai-incident-agent-wrong"></a>
### The AI triage agent gives a confident wrong answer

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| An incident whose cause lies outside the agent's data sources. | The tool optimized for a quick, fluent answer and did not expose what it did not know. | Speed without evidence is just a faster way to be wrong. |

**In plain words.** An AI assistant can read logs and graphs and write a summary of an incident very quickly. These models write fluent text even when they lack the facts. If the assistant cannot see the system that is actually broken, it will still explain the problem using what it can see. It is like a doctor who only reads one test and announces a diagnosis. People trust the confident answer and lose time.

**Step by step.**

1. An alert fires and the AI agent starts reading the data sources it can reach.
2. The real cause sits in a system the agent has no access to.
3. The agent finds a weak signal in the data it can see and writes a clear root cause within a minute.
4. The summary does not say which sources were missing.
5. Engineers read the confident answer and start working on that theory.
6. About thirty minutes pass before someone compares it with the raw graphs and sees the mismatch.
7. The team restarts the investigation and the incident ends later than it should have.

**Key terms.** Root cause: The underlying reason a failure happened. Hypothesis: A guess that still needs to be checked against evidence. Anchoring: Sticking to the first answer you hear. Read-only access: Permission to look but not to change anything.

**What you see.** An automated assistant summarizes an incident and names a root cause within a minute. The engineers follow it and lose half an hour. The real cause was in a system the agent could not see.

**Why it happens.** Language models produce fluent answers even when the evidence is missing. An agent that reads only some data sources will explain the incident using those sources. It will not say that a source was unavailable unless it was built to. The summary reads like a conclusion, and people anchor on it.

**How to confirm it.** Agent answers that cite no evidence or only one source. Disagreement between the summary and the raw graphs. A review of past incidents where the agent was wrong and why.

**Going deeper (advanced).** The core failure is that the output does not show its evidence or its blind spots. Require a list of sources checked, sources unreachable, and a link to the data behind each claim. Ask for competing hypotheses and a confidence level, and make the agent say what it would check next. Keep it read-only so a wrong idea cannot become a wrong action. Evaluate it on past incidents, including ones whose cause was outside its reach, and track the miss rate. A human should own the declaration of root cause. A disclaimer saying the output may be wrong is a partial fix, because people still anchor on the first clear answer.

**Fix now.** Treat the output as a hypothesis. Check the claim against the raw data. Tell the team which sources the agent did not read.

**Fix for good.** Make the agent list the sources it checked and the ones it could not reach. Require links to evidence for each claim. Show confidence honestly. Keep humans in charge of declaring a root cause. Evaluate the agent on past incidents and track its misses. Give it read-only access.

**Trade-offs.** Evidence requirements make answers longer and slower. They also make the tool trustworthy, and a tool nobody trusts is worth nothing.

> **Say it in an interview.** I use AI to speed up triage, not to decide. It must show its evidence and its blind spots, it is read-only, and a person owns the conclusion.

<a id="peak-freeze-and-readiness"></a>
### Peak season is coming. What do you do in the eight weeks before?

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A predictable yearly traffic peak. | Preparation was left until the last weeks and did not cover third parties and people. | Predictable peaks are an opportunity. The only surprise should be how boring it was. |

**In plain words.** Many businesses have one busy season that brings a large share of their income. Any weak spot in the system shows up at once under heavy load. The risky part is both the load and the last-minute changes. Like preparing a bridge for a holiday rush, you inspect it and close off construction early. The aim is to have a boring peak.

**Step by step.**

1. The team knows a seasonal peak is eight weeks away and past peaks had incidents.
2. They build a traffic forecast and run a load test above the forecast.
3. The test finds bottlenecks such as slow queries, small connection pools and third-party limits.
4. Engineers fix the top problems and ask partners to raise their quotas.
5. A change freeze starts a couple of weeks before the peak, with a light process for urgent fixes.
6. The team runs a game day to practice failures, checks staffing and prepares dashboards for business metrics.
7. The peak arrives, the team follows the plan and a review afterward feeds the next year's plan.

**Key terms.** Load test: A test that sends heavy simulated traffic to find limits. Change freeze: A period when risky changes are not allowed. Error budget: The amount of failure a service can have and still meet its target. Game day: A planned practice of failures with the team.

**What you see.** The business has a yearly traffic peak that brings a large share of revenue. Past peaks had incidents. Leadership asks whether this one will be different.

**Why it happens.** Peaks expose every weak spot at once: capacity limits, third-party quotas, slow queries and fragile releases. Risk comes from the change you ship right before the peak and the load pattern you have never seen. Hope is not a plan.

**How to confirm it.** Load test results versus forecast. A list of dependencies and their quotas. Error budget remaining. The number of risky changes in flight.

**Going deeper (advanced).** Base the plan on data. Compare load test results with the forecast and include headroom, check autoscaling limits, connection pool sizes, database capacity and third-party rate limits. List every dependency with its quota and contact. Spend error budget on risky migrations in quiet months, and use the freeze only for the last weeks. Each release in the peak window needs a rollback plan and someone who is awake to use it. Prepare a business view of orders per minute and payment success, plus a war room plan with named roles. A freeze with no exception process is a partial fix because it blocks urgent security and reliability work.

**Fix now.** Start with a forecast and a load test at 1.5 times that forecast. Fix the top three bottlenecks. Agree on a change freeze with a clear exception process.

**Fix for good.** A readiness checklist: capacity, third-party limits, runbooks, on-call staffing, a war room plan, dashboards for the business view and a rollback plan for each release. Bank error budget by doing risky migrations in quiet months. Run game days. Review after the peak and feed lessons into next year.

**Trade-offs.** A change freeze slows delivery and can delay important fixes. Allow exceptions for reliability and security work and keep the process light.

> **Say it in an interview.** I treat peak as a project: forecast, load test, fix bottlenecks, freeze risky change, rehearse and staff. Afterwards I review and improve.
