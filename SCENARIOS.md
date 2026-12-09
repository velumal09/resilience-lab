# Scenario catalog

Generated from `docs/scenarios.js` and `docs/insights.js`. Run `npm run docs` to refresh.

112 scenarios in 11 topics. **56 are runnable** in the [live lab](https://velumal09.github.io/resilience-lab/) (simulated, with live charts, an incident clock and a fix you can apply). **56 are explained** as deep-dive write-ups.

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
| Database | [The database primary dies](#db-failover) | Runnable |
| Database | [Autoscaling the app exhausts database connections](#db-connections) | Runnable |
| Database | [One slow query takes the database down](#slow-query) | Runnable |
| Database | [Replica lag: users do not see what they just saved](#replica-lag) | Runnable |
| Database | [A schema migration locks a hot table](#migration-lock) | Explained |
| Database | [Failover without fencing: two primaries accept writes](#db-split-brain) | Runnable |
| Database | [A hot shard or partition takes 25 percent of traffic](#hot-partition) | Runnable |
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
| Releases and change | [One monitoring template change pages two hundred teams](#monitoring-template-blast-radius) | Explained |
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
| Operations | [One tenant costs forty times more than the others](#per-tenant-cost-blindness) | Explained |
| Operations | [Alerts page the wrong team because ownership data is stale](#stale-ownership-routing) | Explained |
| Operations | [Synthetic checks are green while customers cannot check out](#synthetic-green-users-failing) | Explained |
| Operations | [The monitoring system is down and nobody knows](#monitoring-system-down) | Explained |
| Operations | [One outage creates four hundred tickets](#alert-ticket-storm) | Explained |
| Famous public incidents | [Facebook 2021: the tools to fix the outage depended on the network that was down](#famous-facebook-bgp) | Runnable |
| Famous public incidents | [Knight Capital 2012: one of eight servers kept the old code](#famous-knight-capital) | Runnable |
| Famous public incidents | [CrowdStrike 2024: a content update crashed millions of machines](#famous-crowdstrike) | Explained |
| Famous public incidents | [Cloudflare 2019: one regular expression used all the CPU worldwide](#famous-cloudflare-regex) | Explained |
| Famous public incidents | [GitLab 2017: a deleted database and five backup methods that did not work](#famous-gitlab-delete) | Explained |
| Famous public incidents | [AWS S3 2017: a debugging command removed far more capacity than intended](#famous-s3-typo) | Explained |
| Famous public incidents | [Roblox 2021: a service-discovery cluster under load caused a 73-hour outage](#famous-roblox-consul) | Explained |
| Famous public incidents | [Atlassian 2022: a maintenance script permanently deleted live customer sites](#famous-atlassian-delete) | Explained |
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

**What you see.** Traffic triples at the top of the hour. Errors and timeouts for a few minutes, then everything recovers by itself. The graph of replicas looks like a staircase that was always one step behind.

**Why it happens.** HPA is a control loop, not a reflex. It scrapes metrics (about 15s), averages them, computes a desired count, then waits for new pods to schedule, pull the image, start and pass readiness. On a cold node add Karpenter or Cluster Autoscaler time to launch a node. Total lag is often 2 to 5 minutes. Scale-up also has a stabilisation policy and a maximum step size. During the lag the existing pods take all the load, queueing delay rises, timeouts begin and retries add more load.

**How to confirm it.** Replica count rising for minutes while p95 is already high. HPA events show 'New size' steps. Pods Pending then ContainerCreating. CPU above target at the moment of the burst. Compare the burst start time to the first Ready pod.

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

**What you see.** A marketing email goes out. Latency climbs, then almost every request times out. Adding pods by hand fixes it, but only after someone notices.

**Why it happens.** A service has a capacity limit. Past about 70 to 80 percent utilisation, queueing delay grows sharply (the latency curve is roughly base divided by one minus utilisation). Past 100 percent the queue never drains, so every request waits longer than its timeout. The service does not degrade gently. It falls off a cliff.

**How to confirm it.** CPU or concurrency saturated on every pod. Latency percentiles diverge (p50 fine, p99 huge). Load balancer shows rising 5xx and 504. Request queue depth or in-flight requests at the limit.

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

**What you see.** Traffic is 3x capacity. Instead of serving a third of requests, the service serves almost none. Goodput drops to near zero while the pods are 100 percent busy.

**Why it happens.** When requests queue past the client timeout, the work the server does is wasted. The client has already given up. Retries then add more load. The server spends all its time on requests that nobody is waiting for. This is called congestion collapse or metastable failure. It can persist after the spike ends because the retry traffic keeps the system saturated.

**How to confirm it.** High CPU with low successful throughput. In-flight requests at max. Server-side latency far above client timeouts. Rising retries. Success rate falls as load rises, which is the signature.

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

**What you see.** Pods restart every few minutes with exit code 137. Capacity drops, latency rises, and the restarts cluster at busy times. Sometimes the node itself starts evicting pods.

**Why it happens.** The memory limit is a hard cap enforced by the kernel cgroup. A leak, a big request payload, an unbounded in-memory cache, or a JVM or Node heap bigger than the container limit pushes the process over. The kernel kills it. When all pods leak at the same rate they die at about the same time, which removes capacity exactly when load is high. Requests set lower than limits can also let nodes overcommit and evict pods under node memory pressure.

**How to confirm it.** kubectl describe pod shows Last State Terminated Reason OOMKilled. Container memory working set rising in a sawtooth. Restart count climbing. Node conditions MemoryPressure. For JVM check heap versus limit and native memory.

**Fix now.** Raise the limit to buy time. Roll pods in a staggered way so they do not all die together. Roll back if a release started it.

**Fix for good.** Find the leak with heap profiles. Size the heap to about 70 to 75 percent of the limit. Bound caches and request body sizes. Set requests equal to limits for memory (Guaranteed or at least no big gap). Add a memory alert on working set over 80 percent of limit and on restart rate. Use a canary so a leak shows up on 5 percent of pods first.

**Trade-offs.** Bigger limits cost more and hide leaks. Restarts as a cure (periodic rolling restart) are a bandage, not a fix.

> **Say it in an interview.** OOMKilled is a signal about sizing or a leak. I confirm with working-set graphs, mitigate with a limit bump and staggered restarts, and fix with profiling, bounded caches and a canary that catches the leak early.

<a id="cpu-throttling"></a>
### CPU throttling: latency spikes while CPU graphs look fine

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A burst of work inside one scheduling period. | A CPU limit set from guesswork. The throttling metric is not on the dashboard, so averages looked healthy. | Average CPU lies. Watch throttled periods and be careful with CPU limits on latency-sensitive services. |

**What you see.** p99 latency spikes in 100 ms steps. Average CPU shows 40 percent, so nothing looks wrong. Moving the pod to a bigger node does not help.

**Why it happens.** A CPU limit is enforced by the CFS quota in 100 ms periods. A multi-threaded app can burn its whole quota in the first 20 ms of a period and then be frozen for the remaining 80 ms. Average CPU hides this. The effect is worst for apps with many threads, GC bursts and cold starts.

**How to confirm it.** container_cpu_cfs_throttled_periods_total divided by container_cpu_cfs_periods_total. Anything above a few percent on a latency-sensitive service is a problem. Latency steps that match multiples of the CFS period.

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

**What you see.** HPA wants 20 pods and gets 8. New pods sit in Pending. Autoscaling shows desired greater than current for a long time while latency is bad.

**Why it happens.** Scaling needs real room. Common blockers are no node capacity and a slow node launch, cloud instance quota or capacity errors in one AZ, the VPC running out of IP addresses (CNI gives each pod a VPC IP), pod anti-affinity or topology spread that cannot be satisfied, a ResourceQuota or LimitRange, a PodDisruptionBudget blocking node drain, or an image pull rate limit.

**How to confirm it.** kubectl describe pod, look at the events: Insufficient cpu, no available IPs, node affinity, quota exceeded. Karpenter or Cluster Autoscaler logs. Subnet free IP count. Cloud service quota dashboards.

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

**What you see.** Traffic goes up slightly. A pod answers slowly, gets restarted, and the remaining pods take more load and also get restarted. Within a minute the whole deployment is flapping.

**Why it happens.** A liveness probe means 'kill me if I am stuck'. Teams often point it at an endpoint that calls the database or has a 1 second timeout. Under load that endpoint is slow, so Kubernetes restarts healthy but busy pods. Restarting removes capacity, which raises the load on the others, which makes them slower. It is a death spiral caused by the safety net.

**How to confirm it.** Restart counts rising on many pods at once. Events show 'Liveness probe failed' with timeouts, not connection refused. The restarts line up with load peaks. Pods restart while CPU is not at the limit.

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

**What you see.** New pods never become Ready. kubectl shows CrashLoopBackOff or ImagePullBackOff. The rollout stalls, which is good, but capacity stays at the old level and someone has to unblock it.

**Why it happens.** CrashLoopBackOff means the container starts and exits repeatedly, often because of a bad config, a missing secret, a failed migration or a bug. Kubernetes waits longer between each restart (up to 5 minutes). ImagePullBackOff means the image cannot be fetched: a wrong tag, missing registry credentials, a registry outage, or a pull rate limit when many nodes pull at the same time.

**How to confirm it.** kubectl describe pod for events and exit codes. kubectl logs --previous for the last crash. Registry error messages (denied, not found, 429). Rollout status stuck below the desired count.

**Fix now.** Roll back the deployment (kubectl rollout undo). Fix the secret, tag or credentials. Check that the rollout strategy kept the old pods running.

**Fix for good.** Use maxUnavailable 0 so a bad version never removes good pods. Add startup and readiness probes. Use a pull-through cache or a registry mirror to avoid rate limits and outages. Pin images by digest. Validate config in CI. Alert on a rollout that does not finish in N minutes.

**Trade-offs.** A pull-through cache is one more thing to run. Digests make manual debugging harder to read.

> **Say it in an interview.** A stalled rollout is the safety net working. I make sure old pods stay up, roll back fast, and remove the registry as a single point of failure.

<a id="control-plane-overload"></a>
### The Kubernetes control plane is overloaded

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A noisy controller, monitoring agent or flood of objects. | Unbounded objects and clients with no limits against a shared API server and etcd. | The control plane is a shared resource. Clean up objects and watch API latency. |

**What you see.** kubectl is slow or times out. Deployments and autoscaling react late. Existing pods keep serving, but nothing new can be scheduled or changed.

**Why it happens.** The API server and etcd have limits. A controller in a hot loop, thousands of Jobs or ConfigMaps, a monitoring agent listing everything every few seconds, or a bad operator can saturate them. Large objects and too many watches make it worse. Managed control planes scale, but they still have quotas.

**How to confirm it.** API server request latency and rate by client (user agent). etcd database size and request latency. Object counts per resource type. Throttled requests (429) from the API server.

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

**What you see.** Traffic climbs, the HPA asks for more pods, and the new pods sit in ImagePullBackOff. Existing pods are overloaded. The dashboard says desired 12, ready 4.

**Why it happens.** Autoscaling only works if a new pod can start. A start needs the image. If the registry is slow, rate limited or down, every new pod fails to pull. The fleet you already have carries all the load, and the autoscaler keeps asking for pods that cannot arrive.

**How to confirm it.** Pod events show ImagePullBackOff or ErrImagePull. Desired replicas far above ready replicas. Registry status page or 429 errors in kubelet logs. Nodes that already have the image start fine, new nodes do not.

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

**What you see.** A node upgrade hangs for hours. kubectl drain keeps saying it cannot evict a pod. Nothing is broken, nothing moves.

**Why it happens.** A PodDisruptionBudget says how many pods of a service may be down at once. If minAvailable equals the replica count, or only one replica exists, no eviction is ever allowed. The budget protects availability, and also freezes maintenance. Pods that are not ready count against the budget too.

**How to confirm it.** Drain output with Cannot evict pod as it would violate the pod's disruption budget. kubectl get pdb shows ALLOWED DISRUPTIONS 0. A deployment with one replica or a stuck unready pod.

**Fix now.** Scale the deployment up by one so a pod can move. Fix the unready pod. As a last resort, edit the budget for the maintenance window and put it back.

**Fix for good.** Use maxUnavailable instead of an exact minAvailable. Run at least two or three replicas for anything with a budget. Add a check in CI that rejects budgets with zero allowed disruptions. Spread pods over zones.

**Trade-offs.** Looser budgets allow faster maintenance and slightly less headroom during it. Strict budgets feel safe but make upgrades a manual job, and manual jobs get skipped.

> **Say it in an interview.** A PDB is a contract between availability and operability. I size it so at least one disruption is always allowed, and I test node drains regularly so upgrades are boring.

<a id="hpa-flapping"></a>
### The autoscaler flaps up and down every few minutes

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A traffic level near a scaling threshold. | Default HPA behavior with a noisy metric and no scale-down damping. | Control loops need damping. Without it they oscillate. |

**What you see.** Replica count saws between 4 and 12. Pods start and stop constantly. Latency spikes each time it scales down, and costs and cold starts go up.

**Why it happens.** The HPA reacts to a metric that changes because of its own actions. More pods lower the average CPU, which scales down, which raises the average CPU, which scales up. Short stabilization windows, a bursty metric and slow startup make it worse.

**How to confirm it.** A sawtooth in replica count and the metric that drives it. HPA events alternating between scale up and scale down. Latency spikes right after scale-down events.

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

**What you see.** The HPA scales pods fast, but they sit Pending for four to seven minutes. The burst is over before the capacity shows up.

**Why it happens.** Pods need a node. Adding a node means asking the cloud for an instance, booting an OS, joining the cluster, pulling images and passing checks. That chain takes minutes. The pod autoscaler looks fast and the node layer is the slow part.

**How to confirm it.** Pods in Pending with a FailedScheduling event, then a node appearing minutes later. Cluster autoscaler or Karpenter logs showing provisioning time. Instance capacity errors for the chosen instance type.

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

**What you see.** Hosts are busy and CPU never goes below a baseline. Capacity planning says add more nodes. A profile shows the agents for logs, metrics, security and tracing are among the top consumers.

**Why it happens.** Each tool installs its own agent. They scrape, parse, compress and ship. At high volume and with many custom checks, the total overhead is large. It grows with every new integration and nobody owns the sum.

**How to confirm it.** Per-process CPU and memory on a node, with agents ranked. Time series of agent resource use versus data volume. Hosts with the heaviest custom checks.

**Fix now.** Disable unused integrations and heavy checks. Reduce scrape frequency and log volume on noisy services.

**Fix for good.** Set an overhead budget for all agents together. Use a single collector for several signals. Sample traces and drop low value logs at the source. Review integrations regularly. Include agent overhead when sizing nodes.

**Trade-offs.** Less data means less visibility. Decide which signals are worth their cost and be honest about what you give up.

> **Say it in an interview.** Observability has a cost on the hosts and on the bill. I budget agent overhead, consolidate collectors and drop low value data at the source.

---

## Networking

<a id="dns-amplification"></a>
### DNS amplification overloads CoreDNS

*Runnable.* Failure: Each request now causes about 6 DNS lookups. Fix: NodeLocal DNSCache and fewer lookups.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Higher traffic or a release that stops caching DNS. | Default resolver settings multiply lookups and the cluster DNS is treated as plumbing, with no capacity plan or SLO. | DNS is a tier-0 dependency. Cache locally, reduce lookups and monitor it. |

**What you see.** Random 5 second delays and 'could not resolve host' errors from many services at once. Pod CPU is fine. CoreDNS pods are busy or restarting.

**Why it happens.** Kubernetes sets ndots:5 by default. A name like api.carrier.com has fewer than 5 dots, so the resolver first tries every search domain (api.carrier.com.svc.cluster.local, .cluster.local, and so on) before the real name. One lookup becomes five or six, and each is also done for IPv4 and IPv6. Add apps that do not cache DNS or reuse connections and CoreDNS gets flooded. UDP packet drops in conntrack cause a 5 second timeout and retry, which is the classic 5 second delay.

**How to confirm it.** CoreDNS metrics: request rate, latency, SERVFAIL and timeout counts, cache hit ratio. Packet capture shows many NXDOMAIN for search-domain names. conntrack insert_failed and drop counters on nodes. Delays of exactly 5 seconds.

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

**What you see.** Calls to a third-party API fail with connect timeouts or 'cannot assign requested address' only at higher traffic. The carrier says they see nothing wrong.

**Why it happens.** Each outbound TCP connection needs a unique source IP and port tuple to a destination. A NAT gateway or node has roughly 55,000 ephemeral ports per destination IP and port. Closed connections linger in TIME_WAIT for about 60 seconds. If every request opens a new connection to the same carrier IP, a few hundred new connections per second use up all ports. The NAT gateway starts dropping or resetting new connections (ErrorPortAllocation).

**How to confirm it.** NAT gateway metrics ErrorPortAllocation and PacketsDropCount. ss -s showing a huge TIME_WAIT count. Errors only to one destination. Connect latency spikes while established connections work.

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

**What you see.** One AZ has a power or network event. Half of the pods and nodes vanish. The remaining pods are overloaded, and cross-zone traffic spikes.

**Why it happens.** If pods are packed in one or two zones, a zone loss removes 50 percent or more of the capacity at once. The survivors run above 100 percent. Even with pods spread out, if you run at 70 percent utilisation in three zones, losing one zone leaves 2/3 of capacity for 100 percent of the load, which is more than 100 percent. A zone event also takes out the load balancer targets, the database primary or replicas that were there, and sometimes the NAT gateway for that zone.

**How to confirm it.** Target health per zone at the load balancer. Node count per zone. Zone-level latency and errors. Database role change events. Sudden rise in cross-zone data transfer.

**Fix now.** Shift traffic away from the bad zone (zonal shift or remove its targets). Scale up in healthy zones. Fail over the database if the primary was there.

**Fix for good.** Use topologySpreadConstraints across zones. Size for N+1 zones: with 3 zones run at no more than about 60 percent so two zones can carry everything. One NAT gateway per zone. Multi-AZ database with automatic failover. Practise zone evacuation as a game day. Make the autoscaler zone-aware.

**Trade-offs.** N+1 means paying for about 50 percent more capacity. Cross-zone traffic costs money and adds latency. Multi-region is a bigger step again and needs data replication decisions.

> **Say it in an interview.** I design for zone loss. Spread pods, run with headroom so two zones can carry the load, one NAT per zone, a multi-AZ database and a rehearsed evacuation. The capacity maths is: tolerate one of three zones means at most 66 percent utilisation.

<a id="lb-draining"></a>
### 502s during every deploy: bad health checks and no connection draining

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Every rollout or scale-down. | Pod shutdown and load balancer deregistration are not coordinated, and idle timeouts differ between layers. | Zero-downtime deploys are a design with preStop, draining, honest readiness and aligned timeouts. Test it with traffic in CI. |

**What you see.** A short burst of 502 and 503 on each rollout. Users see errors for a few seconds even though the rollout 'succeeded'.

**Why it happens.** When a pod is terminated, Kubernetes removes it from endpoints and sends SIGTERM at about the same time. The load balancer, ingress and kube-proxy learn about the removal a few seconds later. If the app exits immediately, requests still being routed to it fail. The opposite problem is a pod that receives traffic before it is ready because the readiness probe checks only that the port is open, not that dependencies and caches are warm. Idle timeout mismatches (load balancer 60 seconds, app 5 seconds) cause random resets on reused connections.

**How to confirm it.** 502 spikes line up with rollout times. ELB target deregistration timing. App logs show connection resets. Compare idle timeouts: client, load balancer, app server.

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

**What you see.** At exactly midnight UTC, calls to one service start failing with certificate errors. It affects every client at once. Nothing was deployed.

**Why it happens.** Certificates have a fixed end date. Manual renewal depends on a person or a calendar reminder. Automated renewal can quietly break (a DNS challenge token expired, the ACME rate limit, a changed ingress, a secret not reloaded by the pod). Internal mTLS certificates, intermediate CAs and client certificates expire too and are easier to forget. A renewed certificate does not help if the process never reloads it.

**How to confirm it.** Probe the expiry date from outside and inside (blackbox exporter or a cert-expiry checker). Alert at 30, 14 and 7 days. cert-manager Certificate not Ready. Compare the certificate served by each replica.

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

**What you see.** Average CPU is 40 percent, yet some pods are at 100 percent and time out. After a scale-out the new pods get almost no traffic.

**Why it happens.** Layer 4 load balancers and kube-proxy balance connections, not requests. gRPC and HTTP/2 keep one connection open and send everything over it, so a client sticks to a single pod. New pods get traffic only when new connections open. Uneven client counts and long-lived connections skew the load, and averages hide it.

**How to confirm it.** Per-pod request rate and CPU (look at the spread, not the average). Connection counts per pod. New pods stay idle after scale-out.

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

**What you see.** A small percentage of requests fail with 502 or 504, even at low load. Retrying works. Large uploads or slow reports fail every time.

**Why it happens.** Every hop in the path has an idle timeout and a request size limit: CDN, load balancer, ingress, service mesh, app server. If the load balancer keeps idle connections for 60 seconds but the app closes them after 5, the balancer sometimes sends a request on a connection that was just closed. A long report that takes 90 seconds hits a 60 second limit and is cut off.

**How to confirm it.** Compare timeouts at each layer. Look at the error source in access logs (which hop returned the 504). Failures with a fixed duration (exactly 60 seconds).

**Fix now.** Raise the shorter timeout. Reduce the app keep-alive mismatch by making the app timeout larger than the load balancer idle timeout.

**Fix for good.** A written timeout table per hop: each hop closer to the user is larger on idle, and each deadline farther from the user is smaller. Move long work to async jobs with polling or webhooks. Raise body size limits intentionally. Use retries only for idempotent requests.

**Trade-offs.** Long timeouts hold resources. Async APIs need clients that can poll.

> **Say it in an interview.** Random 504s are almost always a timeout mismatch. I write down every hop's timeout, make the app idle timeout longer than the balancer's, and move long work to async.

<a id="region-failover-dns"></a>
### Regional failover is slow because of DNS caching

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A region fails and the runbook says to switch DNS. | Failover depends on DNS caching behaviour and a human decision, and was never rehearsed with real traffic. | State RTO and RPO, use faster failover than DNS and rehearse evacuation. |

**What you see.** A region fails. The runbook says to switch DNS. Ten minutes later some clients still go to the dead region and some resolvers are stuck for an hour.

**Why it happens.** DNS answers are cached by resolvers and clients for the TTL, and some ignore low TTLs. Applications and JVMs may cache indefinitely. Health-checked DNS needs several failed checks and then propagation. Failover that depends on a human decision also adds minutes. Data replication lag decides how much data the other region has.

**How to confirm it.** Traffic split by region during the failover. Requests still arriving at the failed region. Replication lag at the time of failure.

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

**What you see.** Calls between a few services fail with connection resets and TLS handshake errors. Only some pods are affected. Restarting a pod fixes it for that pod. Nothing was deployed.

**Why it happens.** Sidecar proxies hold short-lived workload certificates and renew them on a schedule. If the issuing CA, the trust bundle or the renewal path breaks, some sidecars keep an expired certificate. Their peers reject them. The failure is partial because each sidecar expires at a different moment.

**How to confirm it.** Handshake and certificate errors in the proxy logs. A certificate age or expiry metric per workload. Failures that follow specific pods instead of specific endpoints. The control plane shows issuance errors.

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

**What you see.** A WebSocket or push gateway restarts for a normal deploy. The new pods come up and are immediately flattened. Errors last for minutes after a restart that should take seconds.

**Why it happens.** When a server restarts, every connected client notices at the same time and retries at once. The first fixed retry delay lines them all up in one wave. The new server must do the expensive part (TLS, auth, state load) for every client together, so it falls over, and the next wave comes.

**How to confirm it.** A spike in new connections per second right after a restart. High CPU in TLS and auth. Client logs showing the same retry interval. Errors that repeat in waves with a fixed period.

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

**What you see.** CPU is high but the application code looks idle. Latency is bad right after restarts and traffic spikes. Profiles show most time in cryptography.

**Why it happens.** A full TLS handshake is expensive, especially with RSA keys or many short connections. If clients do not reuse connections and sessions do not resume, each request pays that cost. Capacity that looked fine with warm connections disappears.

**How to confirm it.** CPU split in a profile shows crypto functions on top. New connections per second is close to requests per second. Low session resumption rate. Latency improves for clients that keep connections open.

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

**What you see.** Random connections time out or are dropped on busy nodes. Some requests hang at connect. dmesg shows nf_conntrack table full, dropping packet. CPU and memory look fine.

**Why it happens.** Linux tracks every connection through NAT and firewall rules in a fixed-size table. Busy nodes, short connections and long timeouts fill it. When it is full, the kernel silently drops new connections. Containers and kube-proxy rely on it heavily.

**How to confirm it.** The conntrack count versus its max on the node. Kernel log messages about the table. Connect timeouts, not read timeouts. Problems tied to specific nodes with many pods.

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

**What you see.** Health checks pass. Small API calls work. Uploads, large responses or some TLS handshakes hang until they time out. It only affects traffic through a new tunnel or VPN.

**Why it happens.** Each network link has a maximum packet size. Tunnels and overlays add headers, so the usable size shrinks. Large packets need fragmenting or the sender must learn the smaller size from ICMP messages. If a firewall drops those ICMP messages, the sender never learns, and large packets disappear silently.

**How to confirm it.** Ping with the do-not-fragment flag and increasing size to find the real limit. A packet capture showing retransmissions of full-size packets. Failures that depend on payload size, not on the endpoint.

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

**What you see.** A trickle of requests fail with connection reset, but only on connections that were idle for a minute or so. Retrying works. It shows up as random 502 errors.

**Why it happens.** A load balancer, NAT or firewall drops idle connections after its idle timeout. If the client or server keeps the connection in its pool for longer, it will reuse a socket that is already dead. The first request on it fails.

**How to confirm it.** 502 or reset errors with a pattern near the idle timeout of a layer. Connection ages in the pool longer than the shortest timeout in the path. A packet capture showing a reset after an idle gap.

**Fix now.** Retry idempotent requests once on a fresh connection. Lower the pool idle time below the shortest timeout.

**Fix for good.** Order timeouts so the application idle timeout is shorter than the load balancer and the proxy in front. Turn on TCP keepalive or HTTP keep-alive pings. Document every idle timeout in the path.

**Trade-offs.** Shorter pool idle times open more connections and cost handshakes. Keepalive adds small traffic. Both are cheap.

> **Say it in an interview.** Timeouts must be ordered along the whole path. The side that is closest to the user should be the last to give up, and the connection pool should never hold a socket longer than the path allows.

<a id="vpn-replacement-allowlists"></a>
### Replacing the VPN breaks every IP allowlist

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Cutover of the engineering access network to a new product. | IP addresses were used as identity in many places and no list of those places existed. | If an address is used as identity, you have a hidden dependency on it. Find them all before you move. |

**What you see.** After a move to a new zero trust access product, engineers cannot reach clusters, databases or admin tools. Some services work and others time out. Security group, firewall and WAF rules all reference the old egress addresses.

**Why it happens.** Years of allowlists were built around the egress IPs of the old VPN. Those IPs are copied into cloud firewalls, API server access lists, WAF rules, SaaS admin consoles and vendor allowlists. The new product egresses from different addresses, and private endpoints need new access paths, not just new IPs. Nobody has a full inventory.

**How to confirm it.** Connection timeouts to specific endpoints after the cutover. A grep for the old IP ranges in infrastructure code and consoles. TLS errors because the new product inspects traffic and tools do not trust its certificate.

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

**What you see.** After moving the web tier to the cloud while the database stays in a data center, pages become slow. Nothing is broken. CPU and bandwidth are fine. Each page now takes seconds.

**Why it happens.** Every call across the link now pays a round trip of tens of milliseconds. A page that makes forty small queries was fast when they were sub-millisecond. Now forty round trips add up to a second or more. Chatty designs hide in low latency networks.

**How to confirm it.** Traces showing many sequential short calls to the same remote system. Latency growth that scales with the number of calls. A round trip time measurement between the two sites.

**Fix now.** Put a cache or a read replica near the web tier. Batch queries for the slowest pages.

**Fix for good.** Reduce round trips with batching, joins and fewer calls per request. Move related tiers together. Test with realistic network latency before migrating. Plan migrations by data affinity, not by tier.

**Trade-offs.** Caches and replicas add staleness and complexity. Moving everything at once is risky, so use a staged plan with latency tests.

> **Say it in an interview.** Latency is a hidden dependency in migrations. I measure calls per request, test with added network delay and migrate tiers that talk a lot together.

---

## Database

<a id="db-failover"></a>
### The database primary dies

*Runnable.* Failure: Kill the DB primary. Fix: Automatic failover to a standby.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Loss of the primary database node or zone. | A single writer with no tested, automated failover and clients that cannot reconnect cleanly. | State RPO and RTO, automate failover, make clients reconnect, and drill it. |

**What you see.** Writes fail. Reads that miss the cache fail too. Error rate jumps to a third of traffic or more and stays until someone acts.

**Why it happens.** A single primary is a single point of failure for writes. Without automation a person has to notice, decide, promote a replica, and repoint the app, which takes many minutes. Even with automatic failover there is a window: detection (health check intervals), promotion, DNS change, and clients holding connections to the dead node. In-flight transactions are lost and clients need to reconnect.

**How to confirm it.** Primary unreachable, replication stopped, failover events in the managed service. App logs with connection refused or read-only transaction errors. Connection count drops to zero.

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

**What you see.** Traffic goes up and HPA adds pods, and errors go up instead of down. Logs say 'too many connections' or 'remaining connection slots are reserved'. The database CPU is low.

**Why it happens.** Each pod keeps a connection pool, for example 10 connections. Ten pods means 100 connections, twenty means 200. Postgres allocates memory per connection and has a hard max_connections. Scaling the stateless tier multiplies connections until the database refuses new ones. The bottleneck moved from the app to the database, and more pods make it worse. Idle connections waste a slot just by existing.

**How to confirm it.** pg_stat_activity count versus max_connections. Errors only on new connections. Connection count rises in step with replica count. Many idle connections.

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

**What you see.** After a release, database CPU hits 100 percent and every endpoint slows down, including ones that do not use the new feature. Rolling back the app does not help right away.

**Why it happens.** A query without a usable index scans the whole table. As the table grows the cost grows. It holds CPU, buffer cache and I/O. Other queries queue behind it, so connections stay busy longer, the pool fills, and the whole app waits. Long transactions also block vacuum and hold locks. Plans can flip suddenly when statistics change.

**How to confirm it.** pg_stat_statements top queries by total time. EXPLAIN (ANALYZE, BUFFERS) shows Seq Scan. Wait events for lock and I/O. Active query age. Database load by SQL in Performance Insights.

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

**What you see.** A merchant creates a shipment and the next page says it does not exist. Refreshing a few seconds later shows it. Reports show old data.

**Why it happens.** Asynchronous replicas apply the primary's changes after a delay. Under heavy writes, long transactions, big batch updates or an undersized replica the lag grows from milliseconds to minutes. Reading from a replica right after a write breaks read-your-writes consistency. Lag also makes failover lossy because the replica to promote is behind.

**How to confirm it.** ReplicaLag metric and pg_stat_replication lag. Errors that disappear on retry. Support tickets about missing data. Lag spikes line up with batch jobs.

**Fix now.** Route the affected reads to the primary. Pause the batch job. Scale the replica.

**Fix for good.** Read-your-writes routing: read from the primary for a short time after a write by that user (session stickiness or a version token). Throttle bulk writes in small batches. Alert on lag above a threshold. Choose which reads can be stale on purpose and tell the product team.

**Trade-offs.** Reading more from the primary reduces the benefit of replicas. Synchronous replication removes lag and adds latency.

> **Say it in an interview.** Replicas are eventually consistent by design. I decide per read whether stale is fine, route read-after-write to the primary, and alert on lag.

<a id="migration-lock"></a>
### A schema migration locks a hot table

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A schema change run during normal traffic. | Migrations were not designed to be lock-safe or backward compatible, and were coupled to the deploy. | Use expand and contract, concurrent index builds and lock timeouts. Never couple a risky migration to an app rollout. |

**What you see.** During a deploy, requests pile up and time out. The migration has been running for minutes. The database shows many sessions waiting on a lock.

**Why it happens.** Some DDL needs an exclusive lock, for example adding a column with a default on old versions, adding a foreign key or an index without CONCURRENTLY, or changing a type. The ALTER waits for existing transactions, and new queries queue behind the waiting ALTER. A single long transaction can turn a one-second change into a full outage.

**How to confirm it.** pg_locks and pg_stat_activity with wait_event_type Lock. The blocking query. Deploy and migration timestamps line up with the pile-up.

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

**What you see.** After a network blip and a failover, some writes succeed and then disappear, or fail with conflicts. Two nodes both think they are the primary. Customers see records that flip between two versions.

**Why it happens.** A failure detector cannot tell a dead node from a slow or partitioned one. If the system promotes a new primary while the old one is still running and reachable by some clients, both accept writes. Their data diverges. Merging it later is painful or impossible, so one side's writes are lost.

**How to confirm it.** Two nodes reporting the primary role. Replication errors about diverged timelines. Write conflicts and unique key violations. Clients connected to different primaries.

**Fix now.** Stop writes. Decide which node is the source of truth, shut the other one down (fence it), and plan how to reconcile the lost writes.

**Fix for good.** Fence the old primary before promoting: cut its storage or network access, or power it off. Use a quorum and a lease so only one node can hold the writer role at a time. Use managed databases or proven consensus tooling instead of home-made scripts. Test failover with network partitions, not just with clean shutdowns.

**Trade-offs.** Strict fencing can make a failover wait or fail rather than risk two writers. Availability is traded for consistency. For most data stores that is the right trade.

> **Say it in an interview.** A failover is safe only if the old primary is fenced. I use a quorum and a writer lease, and I test with partitions, not just with a clean shutdown.

<a id="hot-partition"></a>
### A hot shard or partition takes 25 percent of traffic

*Runnable.* Failure: One popular key or tenant lands on a single shard. Fix: Better shard key, key salting and splitting the hot shard.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A popular key, tenant or sequential ID. | A shard key with skewed access, and monitoring that looks at averages. | Sharding spreads data, not load. Watch the max per shard and design keys for even access. |

**What you see.** Overall database and cache capacity looks fine, but one shard is at 100 percent and requests for the keys on it time out. Adding nodes does not help.

**Why it happens.** Sharding spreads data, not load. A skewed key (a huge merchant, a viral item, a sequential ID or timestamp prefix) sends a big share of requests to a single shard. Throughput is capped by that one node. Rebalancing moves data around but cannot split one key that is itself too hot.

**How to confirm it.** Per-shard CPU, requests and latency (look at max, not average). Top keys by request count. One partition throttled in managed stores like DynamoDB.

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

**What you see.** Every night, or every hour on the hour, latency climbs and a share of requests fail. It clears itself after a while. People blame the network.

**Why it happens.** A scheduled job scans big tables on the same database that serves customer traffic. It competes for CPU, I/O and buffer cache. Interactive queries slow down, connections pile up and timeouts start. The job is slow too, so the overlap is long.

**How to confirm it.** Failures line up with a cron schedule. Active sessions show the same long-running query. Disk I/O and buffer cache hit rate shift when the job starts. Query logs identify the job user.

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

**What you see.** Disk usage keeps growing, queries get slower week by week, and vacuum seems to run without freeing space. One session has been idle in transaction for days.

**Why it happens.** In databases with MVCC, old row versions can only be removed once no transaction might still need them. A long-running or idle transaction holds that cleanup back. Dead rows pile up, tables and indexes bloat and scans get slower.

**How to confirm it.** A query on active sessions ordered by transaction start time. Dead tuple counts rising. Autovacuum running often with little effect. Table size far larger than live data.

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

**What you see.** Inserts suddenly start failing on one table with a value out of range error. Everything else works. The table has been growing for years and nobody planned for this day.

**Why it happens.** A 32-bit signed integer ends at about 2.1 billion. A busy table with a serial or auto-increment column can reach that number. The next insert fails, and changing the type on a huge table needs a rewrite that can lock it for hours.

**How to confirm it.** Compare the current maximum ID to the type limit for every table and sequence. Growth rate per day to predict the date. Insert errors on a single table.

**Fix now.** If there are gaps, reset the sequence into a safe range as a short bridge. Otherwise start the online migration to a bigger type right away.

**Fix for good.** Use 64-bit IDs for new tables. Alert at 50 and 80 percent of the range. Migrate with expand and contract: add a new column, backfill in batches, switch reads and writes, then drop the old one.

**Trade-offs.** Bigger IDs use more space in tables, indexes and foreign keys. The cost is small compared with a forced emergency migration.

> **Say it in an interview.** Capacity includes the limits of data types. I scan for sequences approaching their limit and migrate early using expand and contract.

<a id="n-plus-one"></a>
### A page makes one query to list and one per row

*Runnable.* Failure: A page runs one query per row. Fix: Batch with a join or eager loading.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A customer with a lot more data than anything in the test set. | Tests and staging used tiny data, and nothing measured work per request. | Performance bugs need production-shaped data to show up. |

**What you see.** A page is fast in development and slow in production. Latency grows with the size of the customer's data. The database shows thousands of tiny identical queries per request.

**Why it happens.** Code loads a list, then loops and runs a query per item, often hidden behind an ORM property. With 10 rows that is 11 queries. With 5000 rows it is 5001. Network round trips dominate the time and the database does a lot of small work.

**How to confirm it.** A trace showing many repeated spans for the same query. Query count per request in APM. A statement with huge call counts and low time each.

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

**What you see.** Right after a cache restart or a mass expiry, database load jumps several times above normal. Latency rises everywhere. The cache then slowly warms and things recover, unless the database falls over first.

**Why it happens.** With a cold cache every request is a miss. If many requests ask for the same key at the same moment they all go to the database, and all compute the same value (the thundering herd). The database slows down, so each refill takes longer, so more concurrent requests pile up for the same key. Same-TTL keys also expire together and cause a repeat every TTL.

**How to confirm it.** Cache hit ratio drops to near zero. Database queries per second and CPU spike. Many identical queries at the same time. Latency of cache-miss paths rises.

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

**What you see.** A Redis node is slow or down and the whole API fails, even though the data is still safe in the database. Or one key (a popular rate table) pins one shard at 100 percent CPU while others are idle.

**Why it happens.** Code that treats a cache error as a request error turns an optional speed-up into a critical dependency. Timeouts to the cache are often far longer than the database call they were meant to save. A hot key lives on one shard, so adding shards does not spread the load. Large values and slow commands (KEYS, big hashes) block a single-threaded Redis.

**How to confirm it.** Errors correlate with cache latency. Per-shard CPU imbalance. Redis slowlog. Commands per key (hot key detection). Client timeouts.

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

**What you see.** Average cache and database metrics look fine. One cache node is at 100 percent CPU and its network is saturated. A slice of requests time out. It started with a promotion or a viral link.

**Why it happens.** A cache cluster spreads keys across nodes by hash. That spreads keys, not traffic. If one key receives a large share of reads, the node that owns it takes all of that load, and adding nodes does not help because the key still lives on one node.

**How to confirm it.** Per-node CPU and bytes out are very uneven. A top-keys report or sampled key access shows one key far ahead. Errors correlate with one shard, not with all of them.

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

**What you see.** A dependency has a brief outage. It recovers in minutes, but users keep seeing not found or empty results for an hour. Purging the cache fixes it immediately.

**Why it happens.** Some caches also store failures or empty answers to protect the source. If the cache stores a timeout or a 404 caused by an outage, with a long TTL, the failure outlives the outage. DNS resolvers and CDNs do this too.

**How to confirm it.** Cached responses that are errors or empty bodies. A fix on the source that does not change user results until a purge. Cache keys with surprising TTLs on error responses.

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

**What you see.** Users see content in the wrong language or, worse, someone else's data. It only happens on cached pages and disappears after a purge.

**Why it happens.** A CDN caches by URL and a few headers. If a response depends on a cookie, an Authorization header or Accept-Language and the cache key does not include it, the first response is stored and shown to everyone. Missing Cache-Control or a wrong Vary header causes it.

**How to confirm it.** The same URL returns different bodies for different users. Responses with Set-Cookie or personal data that are cache hits. CDN logs showing a hit on authenticated paths.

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

**What you see.** Customers order an item shown as available. The warehouse or store has none. Cancellations, apologies and support tickets spike, mostly on popular items during promotions.

**Why it happens.** Inventory changes every second in many places: stores, warehouses, returns and reservations. The website reads a cached copy that is minutes old. Under a rush, the cache lags further behind and many customers claim the same last items. Showing exact numbers is expensive, so every shortcut becomes a business error.

**How to confirm it.** Cancellation rate by reason. Cache age and update lag for inventory data. Orders for items whose real stock hit zero earlier. Spikes tied to promotions.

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

**What you see.** A price change goes live. The product page shows the new price, the cart shows the old one and checkout charges a third. Support and finance both get angry calls.

**Why it happens.** Price is computed and cached in several places: catalog, search results, cart, checkout and promotion engines. Each has its own TTL and its own copy of the rules. A change does not reach all of them at the same moment, and some caches are keyed so that they miss the update.

**How to confirm it.** Compare the price returned by each service for a sample of items. Cache ages and invalidation lag per layer. Complaints that cluster right after price or promo loads.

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

**What you see.** One carrier API becomes slow, not down. Soon the whole API is slow, including requests for other carriers and requests that call no carrier. Pods look idle on CPU but nothing is served.

**Why it happens.** Threads are a shared resource. Little's law says threads in use equals request rate times time held. A call that normally holds a thread for 150 ms and now holds it for 10 seconds needs 60 times more threads. The shared pool fills with threads waiting on the slow carrier. Every other request, even ones that never touch that carrier, waits for a free thread. CPU stays low because threads are blocked on I/O. A fast failure would have been better than a slow one.

**How to confirm it.** Thread pool active count at max, queue length growing. CPU low while latency is high. Outbound call latency to one destination spikes. Thread dumps show most threads in a socket read to the same host.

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

**What you see.** A downstream gets slow for 30 seconds. After it recovers, the system stays down. Request rate in the logs is 3 times the real user traffic.

**Why it happens.** Each failed call is retried, often by several layers. Three layers with three tries each means up to 27 calls for one user request. The retries add load to a system that is already struggling, which makes more calls fail, which causes more retries. This is positive feedback. Without jitter all clients retry at the same moments and create waves.

**How to confirm it.** Outbound request rate divided by inbound request rate climbing above 1. Spikes at regular intervals. Retry counters. The downstream sees more load during the incident than before it.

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

**What you see.** Users get errors at 30 seconds, but the backend logs show the work finishing at 45 seconds. Capacity looks full while goodput is low. Duplicate orders appear after retries.

**Why it happens.** Each layer has its own timeout. If the client waits 10 seconds, the gateway 30, the service 60 and the database query has none, the client has long gone while the server is still working. That work is wasted and still uses threads, connections and database time. When the client retries, the old work and the new work both run, which can double-write.

**How to confirm it.** Compare timeouts layer by layer (client, CDN, load balancer, gateway, service, DB). Server-side durations above the client timeout. Requests that complete after the connection closed (499 in nginx).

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

**What you see.** Some label and rate calls fail with 429 Too Many Requests at busy times. The carrier is up. Errors rise with traffic and fall when it is quiet.

**Why it happens.** Third parties set quotas per account, per second and per day. Your traffic grew, or a retry storm or a batch job pushed you over the limit. The server answers 429 and often asks you to slow down. If clients retry immediately, the 429s multiply.

**How to confirm it.** 429 count by destination and by endpoint. The Retry-After header. Calls per second to that vendor compared to the contract. Errors that match your busiest hours.

**Fix now.** Reduce call rate: pause batch jobs, lower concurrency, honour Retry-After. Ask the vendor for a temporary higher limit.

**Fix for good.** Client-side rate limiter (token bucket) set a little under the vendor limit. Queue non-urgent calls and process them at a steady rate. Cache results that are safe to cache (rates for the same parcel). Collapse duplicate calls. Backoff with jitter on 429. Track quota usage as a metric and alert at 80 percent. Negotiate quotas and have a second route or provider for critical paths.

**Trade-offs.** Queues add delay and limiters reject work, so decide which calls are interactive and which can wait.

> **Say it in an interview.** Quotas are a dependency's capacity limit. I limit and smooth on my side, cache what I can, honour Retry-After, and watch quota usage before the vendor shows me.

<a id="gc-pauses"></a>
### Garbage collection pauses look like network problems

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A traffic or allocation increase. | A heap and collector tuned for a different workload, and no GC pause metric. | Pause time is a metric. Size heap and CPU together and pick a low-pause collector. |

**What you see.** Every few minutes p99 latency jumps for a second or two. Health checks flap. Load balancer logs show timeouts, and the network team says the network is fine.

**Why it happens.** A stop-the-world GC pause freezes all request threads. With a large heap and a lot of allocation, pauses grow. During a pause the process does not answer health checks, so it can be removed from the pool and then come back. Memory pressure and small CPU limits make collection slower.

**How to confirm it.** GC logs and pause times. Latency spikes that line up with GC events. Heap usage sawtooth. Allocation rate.

**Fix now.** Increase heap and CPU. Restart the worst pods in a staggered way.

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

**What you see.** Labels, webhooks or tracking updates arrive late by minutes and then by hours. The queue depth graph climbs. The consumer deployment is not scaling and its CPU is low.

**Why it happens.** Consumers spend most of their time waiting on I/O (database, carrier APIs), so CPU stays low. A CPU-based HPA sees nothing to do. The real signal is the backlog, or lag, which is the number of messages waiting divided by the rate they are consumed. Without scaling on it the consumers never catch up. Past the producer rate the lag grows without limit.

**How to confirm it.** Queue depth and age of the oldest message (SQS ApproximateAgeOfOldestMessage, Kafka consumer group lag). Consumer CPU low. Processing time per message. Produced rate versus consumed rate.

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

**What you see.** The queue grows slowly but steadily, one consumer keeps crashing or looping, and the same message ID appears in the logs again and again.

**Why it happens.** A message that always fails (bad schema, missing record, bug) is retried over and over. With visibility timeouts it goes back to the queue and comes back, using a consumer each time. In ordered or partitioned queues it blocks every message behind it (head-of-line blocking). The capacity of the fleet is reduced by the stuck consumer, so the backlog grows.

**How to confirm it.** Receive count of the same message climbing. Repeated error with the same ID. One partition lagging while others are fine. DLQ is missing or empty while the main queue ages.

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

**What you see.** A customer is charged twice, a label is bought twice, or a webhook arrives three times. It happens during deploys and during broker hiccups.

**Why it happens.** Most queues guarantee at-least-once delivery. If a consumer processes a message and crashes before it acknowledges, the message comes back. Network retries and visibility timeouts that are shorter than the processing time do the same. Exactly-once processing across systems is not something you get for free.

**How to confirm it.** Same business key processed twice. Message receive count above one on successful messages. Duplicate rows or ledger entries. Spikes during rollouts and rebalances.

**Fix now.** Reverse duplicates through a finance or ledger correction. Increase the visibility timeout above the processing time.

**Fix for good.** Idempotent consumers: an idempotency key per operation stored with a unique constraint, so a repeat is a no-op. Use the outbox pattern to publish events atomically with the database write. Return the same result for the same key on the API. Heartbeat or extend visibility for long work. Test by killing consumers mid-message.

**Trade-offs.** Idempotency storage needs a retention window and costs a lookup. For payments it is not optional.

> **Say it in an interview.** Assume every message can arrive twice. I design idempotent handlers with keys and unique constraints and use an outbox for atomic publishing.

<a id="no-backpressure"></a>
### No backpressure: the queue fills the disk or the memory

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A producer faster than consumers for a long time. | Unbounded queues turn overload into delay and then into a crash, and producers never feel pushback. | A queue is a buffer, not a bottomless pit. Bound it, expire stale work and push back. |

**What you see.** A producer is faster than consumers for hours. The broker runs out of disk or memory, or the oldest messages are hours old and no longer useful.

**Why it happens.** An unbounded queue turns an overload into a delay and then into a crash. Delay has a cost: stale tracking updates or expired rate quotes are worthless. Without a limit the system never says no, so producers never slow down.

**How to confirm it.** Queue depth and age trending up for a long time. Broker disk and memory alarms. Producers never see an error.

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

**What you see.** A Kafka consumer group keeps rebalancing. Throughput drops to near zero. Lag grows even though all consumers are running.

**Why it happens.** When members join or leave a group, partitions are reassigned and processing pauses. A consumer that takes too long between polls is kicked out, which causes a rebalance, which makes others slow to resume, which causes more kicks. Rolling deploys and autoscaling can trigger repeated rebalances. Too many consumers for the partition count do nothing.

**How to confirm it.** Rebalance count and duration. Consumer logs showing 'member left' and 'max.poll.interval exceeded'. Lag climbing across all partitions at once.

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

**What you see.** A batch job or a buggy client sends millions of messages. Queue depth explodes, the oldest message is hours old, and normal work waits behind the flood.

**Why it happens.** Without a bound on the queue the producer never feels the consumer's limits. Consumers have a fixed rate, so the backlog only grows. Everything behind the flood waits, including urgent messages. Memory or disk on the broker may run out.

**How to confirm it.** Produced rate versus consumed rate. Queue depth and age of the oldest message growing steadily. A single producer or tenant responsible for most messages.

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

**What you see.** An order shows shipped, then pending. A user is deleted, then recreated by a late event. Data in the read model disagrees with the source and it is hard to reproduce.

**Why it happens.** Queues usually guarantee order only within a partition or a single consumer. Retries, parallel consumers and multiple partitions reorder events. A consumer that simply applies each event in the order received can overwrite newer state with older state.

**How to confirm it.** Events with decreasing version or timestamp for the same entity. Rare mismatches between the source of truth and the downstream copy. A trace that shows a retry delivering an old event late.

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

**What you see.** Customers get two emails or are charged twice. It only happens on the slowest jobs. The queue shows messages being redelivered while the first worker is still running.

**Why it happens.** Queues like SQS hide a message for a visibility timeout while a worker processes it. If the job takes longer, the message becomes visible again and a second worker takes it. Both finish. Without idempotency, the side effect happens twice.

**How to confirm it.** The same message ID received more than once. Processing time near or above the visibility timeout. Duplicate side effects for the same business key.

**Fix now.** Increase the visibility timeout above the longest job. Add a dedupe check on the business key before the side effect.

**Fix for good.** Extend the lease with a heartbeat while the job runs. Make every handler idempotent using an idempotency key stored with the result. Split slow jobs into steps. Alert when processing time approaches the timeout.

**Trade-offs.** A long timeout delays retries of really failed jobs. Idempotency keys need storage and a decision about how long to keep them.

> **Say it in an interview.** At-least-once means duplicates are normal. I make handlers idempotent, extend leases with heartbeats and watch processing time against the lease.

<a id="exactly-once-myth"></a>
### The team believes the system delivers exactly once

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A lost acknowledgement or a retry after a timeout. | A marketing claim was treated as a guarantee for the whole system. | Read the boundary of every guarantee. It usually ends sooner than you think. |

**What you see.** A design review says the broker gives exactly-once delivery, so handlers have no dedupe. After a network blip a payment event is applied twice and nobody can explain how.

**Why it happens.** Exactly-once across a network boundary is not something a broker can promise on its own. A message can be delivered, the acknowledgement lost, and the message sent again. Some systems offer exactly-once inside their own boundary, and the moment a handler writes to an outside system, that guarantee stops.

**How to confirm it.** Duplicate effects for one logical event. Redelivery counts in broker metrics. A handler that calls an external API without an idempotency key.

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

**What you see.** One merchant runs a bulk import. Every other merchant sees timeouts. Support tickets arrive from unrelated accounts at the same time.

**Why it happens.** In a shared pool, whoever sends the most gets the most. Capacity, threads, database connections and queue slots are all first come first served. One tenant can use the whole fleet. This is the noisy neighbour problem and it exists at every layer: pods on a node, tenants in a service, and queries in a database.

**How to confirm it.** Requests per tenant (top-N by count and by latency). One API key or account dominating traffic. Latency rises for everyone as that tenant ramps up.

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

**What you see.** A global configuration change, a shared library bump or a bad certificate takes down every region and every customer at once.

**Why it happens.** Shared things have shared fate: one config store, one deploy pipeline, one DNS zone, one database cluster, one account. Teams split the data plane into regions but keep a single global control plane. A change that applies everywhere at once has the whole product as its blast radius.

**How to confirm it.** Map dependencies and ask: what is global? Review incident history for changes that hit everything at once.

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

**What you see.** Traffic quadruples with no business reason. Most requests hit one or two endpoints, often login or search, from a few ASNs or user agents. Real customers time out.

**Why it happens.** Credential stuffing, scraping and volumetric attacks look like a traffic spike but are not worth serving. Scaling out to meet them is expensive and can push the load onto the database. The right place to stop them is as far from the origin as possible.

**How to confirm it.** Requests per IP, ASN, user agent and path. A high share of failed logins. Traffic from one country or cloud provider. A flat pattern around the clock.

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

**What you see.** A script meant to clean up test buckets deletes production data. Or a compromised pod uses its node role to read every secret in the account.

**Why it happens.** Convenience grants (admin, wildcard actions and resources) are easy and permanent. Pods that share a node role inherit its permissions. Automation with write access to everything has an unlimited blast radius when it has a bug or a stolen token.

**How to confirm it.** IAM Access Analyzer and unused-permission reports. Roles with Action star or Resource star. CloudTrail for unusual API calls by automation roles.

**Fix now.** Attach a deny policy or remove the permission. Rotate credentials. Restore from versioned backups.

**Fix for good.** Least privilege per workload with IRSA or workload identity. Separate accounts for prod and non-prod. Permission boundaries and service control policies. Deletion protection and versioning on data. Review automation roles quarterly. Require a human approval for destructive actions in prod.

**Trade-offs.** Tight permissions slow development and cause access errors. Use generated policies from real usage to keep the friction low.

> **Say it in an interview.** I limit the blast radius with per-workload roles, separate accounts, guardrails like SCPs and protected data, so mistakes and compromises stay small.

<a id="credential-stuffing-multitenant"></a>
### Credential stuffing hits many tenants at once

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new set of leaked credentials being tried across many customers. | Detection and limits were built per tenant, so a distributed low-and-slow campaign was invisible. | Attackers choose the seam between your boundaries. Watch the whole platform, not only each tenant. |

**What you see.** Failed logins jump across dozens of customer tenants. Each tenant sees only a small number, so per-tenant alerts stay quiet. A few accounts get taken over. Support gets calls about MFA prompts nobody asked for.

**Why it happens.** Attackers test leaked username and password pairs from other breaches. They spread low volume attempts across many tenants and many source IPs, so each tenant looks normal. Per-tenant limits do not see the whole campaign. IP blocks hit shared corporate NAT addresses and block real users.

**How to confirm it.** Platform-wide failed login rate and unique usernames per source. Many tenants with similar failure patterns at the same time. Residential proxy source IPs. A rise in MFA push requests and lockouts.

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

**What you see.** Storage and database size keep growing even though customers churn. Jobs run for tenants that no longer exist. A compliance review finds personal data for customers that left a year ago.

**Why it happens.** Deleting a tenant touches many systems: databases, object stores, caches, search indexes, queues, backups, logs and vendors. If deletion is a manual or best-effort script, some of those are always missed. Soft deletes without a purge date keep data forever. Scheduled jobs keep iterating over dead tenants.

**How to confirm it.** Compare the list of active tenants with tenant IDs found in each datastore. Jobs processing IDs with no active record. Storage growth with no matching revenue growth.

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

**What you see.** A link between stores and the data center fails. Registers cannot authorize or look up prices. Lines build up. The cloud is healthy and the stores are stuck.

**Why it happens.** Edge locations that depend on a central service for every transaction share its failure modes and the network's. Retail needs to keep taking orders when the link is down, so the edge needs local data, local decision making and a way to sync later. Without that, a network problem becomes lost sales.

**How to confirm it.** Store level connectivity and transaction success monitored per site. Registers with errors that cluster by site. WAN link health and failover status.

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

**What you see.** Minutes after a deploy the error rate rises. The change passed tests. Rolling back takes a long time because it is manual.

**Why it happens.** Tests cannot cover production data, traffic shape and dependencies. A full rollout exposes 100 percent of users to the defect before anyone sees the graph. Manual rollback adds minutes of detection and decision. Changes that bundle code, schema and config are hard to roll back.

**How to confirm it.** Error rate and latency by version label. Deploy markers on dashboards. Burn-rate alert fires right after a rollout.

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

**What you see.** An outage starts with no code deploy. Someone changed a flag, a rate limit or an environment variable and it applied everywhere instantly.

**Why it happens.** Config often skips the review, the test and the staged rollout that code gets. It propagates in seconds. A typo, an unexpected combination of flags or a limit set too low can be as damaging as a bug. Config systems can also fail closed, taking everything down when they are unreachable.

**How to confirm it.** Audit log of config changes next to incident start time. Diff of the effective configuration between healthy and unhealthy hosts.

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

**What you see.** A plan shows a database being replaced, or an apply fails halfway and the state is locked. Someone ran terraform from a laptop.

**Why it happens.** Infrastructure as code makes a change in one place apply to everything that depends on it. A renamed resource looks like destroy and create. A changed immutable attribute forces replacement. Two people applying at once, or a crashed run, leave a lock. Drift from manual changes makes plans surprising. Remote state without locking invites corruption.

**How to confirm it.** Read the plan for 'must be replaced' and 'will be destroyed'. Compare state to reality (drift detection). Check who holds the lock.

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

**What you see.** After a security rule change, a set of merchants gets 403 errors. Support tickets arrive while dashboards show healthy services.

**Why it happens.** WAF rules match patterns, and real traffic can look like an attack (a JSON body with SQL words, an unusual user agent from an integration, a shared egress IP with a high rate). Security changes often skip the staged rollout that code gets, and the 403s are produced at the edge so application metrics do not see them.

**How to confirm it.** Edge metrics: blocked requests by rule and by customer. A jump in 403 after a rule change. Support tickets with the same pattern.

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

**What you see.** Nobody knows what half the flags do. Turning one off during an incident breaks something unrelated. A flag that was set years ago blocks a new release.

**Why it happens.** Flags are cheap to add and expensive to remove. Over time, combinations multiply, tests only cover a few of them and the code has many paths nobody uses. A flag with no owner is a switch nobody dares to touch.

**How to confirm it.** Flags with no owner or expiry. Flags that have had the same value for months. Code paths guarded by flags that are 100 percent on everywhere.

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

**What you see.** Nothing in the repo changed, but the deploy fails or behaves differently today. The same commit built fine yesterday. Rolling back the code does not help.

**Why it happens.** A build that resolves the latest version of a package, a base image or a tool at build time is not reproducible. An upstream release, a yanked package or a changed default alters the output without any change in your repo.

**How to confirm it.** A diff of resolved dependency versions between a good and a bad build. Floating tags such as latest in Dockerfiles. Missing lock files.

**Fix now.** Pin to the last known good versions and rebuild. Use the previous image by digest.

**Fix for good.** Commit lock files and pin base images by digest. Use a dependency update bot to propose bumps through normal review. Keep a private mirror or cache so upstream outages and removals do not block builds. Scan new versions before adoption.

**Trade-offs.** Pinning means you must update on purpose and watch for security fixes. A bot and a regular cadence make that routine.

> **Say it in an interview.** A build should be reproducible. I pin versions and digests, update through reviewed pull requests, and keep a mirror so upstream surprises do not become our incidents.

<a id="dormant-integration-activation"></a>
### Switching on a dormant integration activates code that never ran in production

*Runnable.* Failure: A config change turns on an integration that has never run in prod. Fix: Start it with a short timeout, safe defaults and a flag, in one environment first.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A config change that enables a dormant integration in every environment at once. | The review stopped at config correctness. The newly activated code was never read, the history of the same change was never searched, and the rollout had no stages. | Purely additive config is not purely additive. Review what it switches on, not what it says. |

**What you see.** A small config change adds an API key or enables an integration. It looked purely additive and the config review passed. Minutes later health checks fail, pods restart and a large share of requests return 5xx. Reverting the config fixes it.

**Why it happens.** The config was correct. What it activated was not. The service had a client library for years, but the code path that connects, polls or takes a lock had never been exercised in production because the key was missing. That path had a bug, such as a blocking initialization with a very long default timeout. A process-wide lock held during startup then freezes every request.

**How to confirm it.** Failures begin right after the config change. Threads blocked in the client init call. Probe failures and restarts across all environments that got the change. Search history for the same change: a previous revert is a strong warning.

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

**What you see.** Primary has a problem and you move traffic to the standby cluster, the way the runbook says. Errors go up instead of down. The standby is running an older version, missing a config change or missing a secret.

**Why it happens.** A standby is only as good as its last test. Deploys, config and secrets are applied to the active side first, and the standby gets them later or never. Over weeks the two environments drift. Nobody notices because the standby serves no traffic and no alert compares the two.

**How to confirm it.** A diff of image tags, config and secrets between active and standby. Health of the standby under synthetic traffic. Failover drills that fail or never happen.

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

**What you see.** After a runtime version bump, one code path starts throwing errors that never happened before. Tests on the happy path passed. The error only shows when a rarely used branch is hit in production.

**Why it happens.** Major language versions change semantics. A well known example is the way some languages separate keyword arguments from positional hashes, so a call that worked now raises an error. Code that rarely runs, such as lock handling or a retry branch, has no tests that reach it.

**How to confirm it.** A new exception type in logs right after the upgrade, always in the same file. Coverage reports that show the failing branch was never tested. Release notes listing breaking changes.

**Fix now.** Fix the call or pin the older runtime until you can. Roll back the upgrade if the blast radius is large.

**Fix for good.** Upgrade in steps with deprecation warnings turned into errors in CI. Measure coverage of rarely used paths and add tests for them. Canary the upgrade on low-risk services first. Keep shared libraries upgraded ahead of the services that use them.

**Trade-offs.** Stepwise upgrades take longer than one jump. Skipping them just moves the cost into an incident.

> **Say it in an interview.** Runtime upgrades expose code that was never exercised. I turn warnings into errors, test the dark corners and canary on low-risk services before the critical ones.

<a id="monitoring-template-blast-radius"></a>
### One monitoring template change pages two hundred teams

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A change to a shared template. | Central automation was deployed everywhere at once with no staged rollout. | The more leverage a change has, the more careful its rollout must be. |

**What you see.** A shared alert template is updated. Within minutes hundreds of alerts fire across unrelated applications. Everybody is paged and nobody knows what is real.

**Why it happens.** Monitoring as code is powerful because one change applies everywhere. That also means one mistake applies everywhere. A threshold typo, a changed metric name or a new default hits every service that uses the template at once, with no canary and no review by the owners.

**How to confirm it.** A burst of new alerts across unrelated services with the same alert name and the same start time. A recent merge to the shared monitoring repository.

**Fix now.** Revert the template change. Mute the affected alerts and acknowledge in bulk. Tell the on-call channels what happened.

**Fix for good.** Treat shared templates like production code: review, tests that render and validate output, canary on a few services, staged rollout and a one-click revert. Version templates so teams opt in to upgrades. Limit the number of alerts that can change in one deploy.

**Trade-offs.** Staged rollout means a template fix takes days to reach everyone. A safe pace is worth it. Emergency fixes can use a fast path with extra review.

> **Say it in an interview.** Shared automation has a shared blast radius. I put canaries, tests and revert paths in front of every platform-wide change, including monitoring.

---

## Operations

<a id="alert-fatigue"></a>
### Alert fatigue: the page that matters is ignored

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A real incident arrives in a sea of noise. | Alerts are on causes, not symptoms, and are never pruned, so people learn to ignore them. | Page on user-visible symptoms using SLO burn rates and review the pager regularly. |

**What you see.** On-call gets 50 pages a night, most of them noise. A real incident starts and the page is acknowledged and ignored, or found late in the morning.

**Why it happens.** Alerts on causes (CPU, disk, a single pod) fire constantly and do not map to user pain. People learn to ignore pages. Static thresholds are too tight at peak and too loose at night. Every incident adds a new alert and nobody removes old ones.

**How to confirm it.** Pages per shift, share that needed action, time to acknowledge, repeat offenders. Postmortem notes that say 'the alert fired but we missed it'.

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

**What you see.** After a data corruption or an accidental delete the team discovers the backup is empty, too old, encrypted with a key nobody can use, or takes 14 hours to restore.

**Why it happens.** A backup is only a hypothesis until it is restored. Jobs fail silently, snapshots are in the same account and region as the data, retention is shorter than the time to notice a problem, and the restore path was never timed. Ransomware and bad deletes can reach backups in the same blast radius.

**How to confirm it.** Last successful backup age. Restore test results and duration. Whether backups are copied to a separate account and region with delete protection.

**Fix now.** Take a fresh backup now and copy it out of the blast radius. Start the restore early to learn how long it takes.

**Fix for good.** Automated restore tests (restore to a scratch environment and run checks), measured against RPO and RTO. Cross-account, cross-region copies with immutability (object lock). Point-in-time recovery. Alert on backup age. A written, rehearsed runbook. Include secrets and keys in the plan.

**Trade-offs.** Restore tests cost money and time. Cheaper than finding out during an incident.

> **Say it in an interview.** A backup you have not restored is not a backup. I automate restore tests, copy backups to a separate account with immutability, and know my real RTO.

<a id="secret-rotation"></a>
### A secret rotation breaks production

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A scheduled credential rotation. | Apps read secrets once at start and the rotation process has no overlap window or reload path. | Rotation is a deploy. Use two valid credentials, automatic reload and one source of truth. |

**What you see.** After a scheduled credential rotation some services fail to authenticate. The new secret is correct but pods are still using the old one.

**Why it happens.** Applications read secrets at start and keep them. A rotation that replaces the value without a rollout leaves old values in memory. Systems with a single credential have a moment where old and new are not both valid. Secrets copied into many places are rotated in only some of them.

**How to confirm it.** Authentication failures start at the rotation time. Pod start time older than the secret version. Inventory shows copies of the secret.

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

**What you see.** The SLO has been missed for two months. Releases continue as usual. Reliability work is always next quarter.

**Why it happens.** An SLO without a policy is only a dashboard. Teams that are not accountable for the budget will trade it away for features. Leadership sees the number but nothing changes when it is red.

**How to confirm it.** Budget remaining per service per window. History of budget exhaustion versus actions taken.

**Fix now.** Declare the budget policy trigger: freeze risky changes and spend the capacity on the top reliability causes.

**Fix for good.** Write an error budget policy agreed with product and engineering: what happens at 50, 75 and 100 percent burned (review, slow down, freeze except for reliability fixes). Use burn-rate alerts for urgency. Review budget in the weekly ops meeting. Tie postmortem actions to the biggest budget consumers. Use the slo-budget tool to do the maths.

**Trade-offs.** A freeze slows features. That is the intended trade, and it only works when leadership backs it.

> **Say it in an interview.** An SLO is a contract between product and engineering. The policy says what we do when the budget runs out. I make it explicit, agreed in advance, and visible every week.

<a id="disk-full"></a>
### A disk fills up and writes start failing

*Runnable.* Failure: The database volume reaches 100 percent. Fix: Free and grow the volume, then fix the cause (retention and rotation).

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Log, table or WAL growth fills the volume. | No growth-rate alerting, retention policy or ownership of storage headroom. | Alert on time to full, not percent used, and own retention. |

**What you see.** Reads work, writes fail with 'no space left on device'. A database or log volume is at 100 percent. Sometimes the node goes NotReady or the database crashes and refuses to start.

**Why it happens.** Disks fill slowly and then all at once. The usual causes are logs without rotation, a table that grew faster than planned, WAL or binlog files kept because a replica or consumer is stuck, core dumps, and temp files from big queries. Databases stop accepting writes to protect data.

**How to confirm it.** Volume usage and the growth rate (predict time to full). Largest directories (du) and tables. Replication slots holding WAL. Log volume per service.

**Fix now.** Free space: rotate or delete old logs, drop the stuck replication slot, expand the volume online if the platform allows.

**Fix for good.** Alert on predicted time to full (for example under 24 hours) not only on percent. Log rotation and retention. Storage autoscaling where available. Table partitioning and archiving. Quotas for ephemeral storage on pods. Keep headroom of 20 percent or more.

**Trade-offs.** Autoscaling storage can hide runaway growth and cost, so alert on growth rate as well.

> **Say it in an interview.** Alert on time to full, not percent used. Rotate logs, retain with intent, and watch for things that hold space like stuck replication slots.

<a id="observability-cost"></a>
### A log flood or cardinality explosion breaks observability

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A new high-cardinality label or a log loop. | No limits on label values or log volume, and critical alerting shares the big pipeline. | Observability is production with a budget. Limit cardinality and protect the alert path. |

**What you see.** The monitoring bill doubles overnight. Dashboards time out. Sometimes the metrics backend runs out of memory exactly during an incident.

**Why it happens.** Each unique combination of label values creates a time series. A label with user IDs, request IDs or full URLs creates millions of series. Debug logging left on, or an error loop, can emit gigabytes per hour. The system you need during an incident is the first to degrade.

**How to confirm it.** Active series count by metric and by label. Log volume by service. Ingestion and cost dashboards. The top ten metrics by cardinality.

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

**What you see.** A scanner or a stranger tells you a cloud key or API token is in a public or widely shared repo. Unusual API calls or cloud spend appear within minutes.

**Why it happens.** Keys in code, env files, CI logs and container images get copied everywhere. Bots scan public commits within seconds. Removing the commit does not remove it from history, forks and caches. A long-lived key with broad permissions turns a small mistake into a breach.

**How to confirm it.** Secret scanning in CI and on the platform. Cloud audit logs for the key's use from unknown IPs. Billing anomalies.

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

**What you see.** Tokens are rejected as 'not yet valid' or 'expired' on a few hosts. Separately, every hour on the hour latency spikes and the database load jumps.

**Why it happens.** Signed tokens, TLS and distributed locks rely on clocks that agree within seconds. A node with a drifting clock breaks them. Scheduled jobs that all run at minute zero hit shared dependencies at the same moment, and so do caches whose TTL is a round number.

**How to confirm it.** NTP offset per host. Rejections that map to specific nodes. Load graphs with sharp peaks on the hour.

**Fix now.** Fix time sync on the affected nodes (chrony or the cloud time service). Move the heaviest cron jobs by a few minutes.

**Fix for good.** Use the provider time sync on every node and alert on offset. Add random jitter to cron schedules and to TTLs. Allow a small clock skew in token validation. Avoid correctness that depends on exact clocks, use monotonic time for durations.

**Trade-offs.** Jitter makes schedules less predictable for humans. It is worth it for shared dependencies.

> **Say it in an interview.** Time is a dependency. I monitor offset, tolerate small skew, and add jitter to anything scheduled so the whole fleet does not wake up at the same second.

<a id="postmortem-no-actions"></a>
### The same incident happens again because actions never finish

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The same failure returns. | Follow-up actions have no owner, date or priority and compete with feature work. | A postmortem is finished when the system is safer, not when the document is published. |

**What you see.** The postmortem is well written and the same failure returns three months later. The action items are still open.

**Why it happens.** Actions without owners, dates and priority compete with feature work and lose. Blameless does not mean consequence-free. Review meetings celebrate the write-up and not the follow-through. Lessons stay in a document instead of changing a system.

**How to confirm it.** Share of postmortem actions completed within 30 days. Repeat incidents by cause. Age of the oldest open action.

**Fix now.** Pick the top two actions that would have prevented this one, give them owners and dates, and put them on the team roadmap.

**Fix for good.** Every action has an owner, a date and a priority, and lives in the same tracker as feature work. Review open actions in the weekly ops review. Use the error budget policy to make reliability work win when the budget is low. Track repeat incidents as a leadership metric. Share learnings broadly.

**Trade-offs.** Fewer, better actions beat long lists. Cap the list and drop what will never be done honestly.

> **Say it in an interview.** A postmortem is finished when the system is safer, not when the document is published. I track action completion and repeat incidents as the real measure.

<a id="oncall-burnout"></a>
### On-call burnout and a single point of knowledge

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A hard incident while the usual expert is away or tired. | Knowledge is concentrated, alerts are noisy and runbooks are thin. | Reliability is a people system. Cut noise, spread knowledge and watch load per person. |

**What you see.** One engineer solves every hard incident. People dread on-call. Resignations start. Nobody else can restore the system when that person is away.

**Why it happens.** Noisy pages, missing runbooks and a hero culture concentrate knowledge. The people who fix things fastest get paged most, which burns them out. A team that cannot hand off cannot scale, and a bus factor of one is an outage waiting for a vacation.

**How to confirm it.** Pages per person and out-of-hours pages. Who resolves incidents (concentration). Time to resolve when the usual expert is away. Survey and attrition signals.

**Fix now.** Rebalance the rotation, protect the overloaded person, and pair a second engineer on the next incident.

**Fix for good.** Fix noisy alerts first. Runbooks for every page, tested by someone who did not write them. Shadow and reverse-shadow on-call. Incident commander training. Fair rotation with compensation and recovery time. Game days that rotate roles. Measure toil and cap it at 50 percent.

**Trade-offs.** Spreading knowledge slows individual incidents in the short term. It is the only way to scale a team and keep people.

> **Say it in an interview.** Reliability is a people system. I cut alert noise, write runbooks others can use, train through shadowing and game days, and watch load per person.

<a id="logging-takes-down-service"></a>
### The logging pipeline takes the application down with it

*Runnable.* Failure: The log pipeline blocks the app. Fix: Asynchronous, bounded, drop-on-overflow logging.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A sudden burst of log volume, for example a retry storm writing error lines. | The logging path was assumed to be free and had no limit and no failure mode defined. | Every dependency needs a failure mode. That includes the ones that help you debug. |

**What you see.** The log aggregator is slow or full. Applications start blocking, memory climbs, and request latency rises. Turning off log shipping makes everything recover.

**Why it happens.** Logging is on the request path more often than people think. If the log call is synchronous or the buffer is unbounded, a slow collector backs up into the application. Disk based buffers fill up. The tool built to help in an incident becomes the cause of one.

**How to confirm it.** Application threads blocked in a logging call. Growing in-memory or disk buffers on log agents. Recovery after disabling the log sink. Error rates correlated with log volume spikes.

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

**What you see.** The database has a short hiccup. Every pod fails its health check at the same moment, the load balancer removes them all, and the whole service goes down for much longer than the database did.

**Why it happens.** A health check that tests a shared dependency turns a partial problem into a total one. All instances share the same dependency, so all of them fail together. The platform then restarts or removes the pods, which adds cold starts and reconnect storms on top.

**How to confirm it.** Health endpoint code calling the database or other remote services. Simultaneous failure of all pods. Recovery much slower than the dependency outage.

**Fix now.** Change the check to a cheap local one. If needed, temporarily skip the dependency test with a flag.

**Fix for good.** Liveness only answers is this process stuck. Readiness answers can this pod serve, and should not hard-fail for a shared dependency that all pods share. Report dependency health on a separate deep endpoint for dashboards. Degrade gracefully instead of failing the check.

**Trade-offs.** A shallow check can leave a pod in rotation when its own connection pool is broken. Cover that with pool-level metrics and per-request failure handling.

> **Say it in an interview.** Health checks should detect pod-local problems. Shared dependency failures should degrade the service, not remove every instance.

<a id="dst-timezone-bug"></a>
### A daylight saving change breaks billing and schedules

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| The clock change dates in a region the system serves. | Time was modelled as a simple number line in code, and local time was used inside the system. | Time is a data type with sharp edges. Use a library and test the edges. |

**What you see.** On the night the clocks change, a job runs twice or not at all. Reports have a missing hour. Customers get an invoice for the wrong period.

**Why it happens.** Local time is not continuous. One hour does not exist in spring and another happens twice in autumn. Code that stores local times, schedules by local clock or adds 24 hours to a timestamp makes wrong assumptions on those days.

**How to confirm it.** Jobs running twice or skipped on the change dates. Timestamps with no timezone. Date math with fixed 86400 second days.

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

**What you see.** A pentest or a customer report shows that a token issued for one application works on a different one. In the worst case a user can reach data in a tenant or app they should not.

**Why it happens.** A bearer token says who the user is. It should also say who the token is for and what it allows. If a service checks the signature and expiry but not the audience, issuer, tenant or scope, any valid token from the same issuer will do. Shared signing keys across tenants or apps make this worse.

**How to confirm it.** Tests that present a token from app A to app B. Code that validates only the signature. Logs where the audience claim does not match the service handling the call.

**Fix now.** Add strict audience, issuer and tenant checks to the affected services. Rotate keys if tokens may have been abused. Review logs for cross-use.

**Fix for good.** Centralize token validation in one well tested library. Require audience and scope on every token. Use per-tenant or per-app keys where the model allows. Add negative tests to CI. Run regular external testing.

**Trade-offs.** Strict validation can break clients that relied on loose behavior. Per-tenant keys add key management work.

> **Say it in an interview.** Authentication is more than a valid signature. I validate issuer, audience, expiry, scope and tenant, in one shared library, and I test the negative cases.

<a id="per-tenant-cost-blindness"></a>
### One tenant costs forty times more than the others

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Growth in a few tenants that use the product very differently from the average. | Cost was tracked per service and per account, never per customer. | You cannot manage margin you cannot see. |

**What you see.** The cloud bill grows faster than revenue. Average cost per customer looks fine. A handful of tenants drive most of the database, bandwidth and log volume, and some of them pay the lowest price.

**Why it happens.** Shared infrastructure hides who uses what. Without tags, metrics and attribution per tenant, you can only see averages. Heavy tenants, abusive integrations and large exports consume disproportionate resources. Pricing then no longer matches cost.

**How to confirm it.** Cost and usage broken down per tenant using request logs, database metrics and storage by tenant. A long tail chart showing the top tenants. Cost per tenant compared with revenue per tenant.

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

**What you see.** A critical alert pages a team that no longer owns the service. It bounces between teams for forty minutes. The right people join late and the incident is longer than it needed to be.

**Why it happens.** Routing depends on data about who owns what. Teams reorganize, services move and the inventory is not updated. The alert is correct, the pager worked and the routing table was wrong. Time is lost in handoffs.

**How to confirm it.** Alerts acknowledged then reassigned many times. Time from alert to the first correct responder. Services whose owner field is empty or points at a closed team.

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

**What you see.** Every uptime check is green. Social media and support say the site is broken. The checks only load the home page, which is served from a CDN cache.

**Why it happens.** A check measures what it tests, not what customers do. A simple GET of a cached page proves the CDN works. It does not prove that search, login, cart or payment works. Checks from one location miss regional problems.

**How to confirm it.** Real user monitoring and business metrics (orders per minute) drop while synthetics stay green. Checks that do not authenticate or write data. Checks from a single region.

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

**What you see.** Everything looks calm for an hour. Then customers report a problem, and the team finds that the alerting pipeline stopped long before. No alert fired because the thing that sends alerts was broken.

**Why it happens.** Alerting is a system with its own failure modes: agents, collectors, rules, notification channels and credentials. When it fails silently, silence looks like health. The more teams depend on it, the worse the surprise.

**How to confirm it.** A heartbeat or dead man's switch alert that must fire constantly and pages when it stops. Metrics freshness checks. Agent counts and ingestion lag.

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

**What you see.** A network device fails and every service behind it alerts. Four hundred tickets open in minutes, each for a different system. The service desk is buried and the real fault is hard to find.

**Why it happens.** Each tool raises its own event without knowing about the others. Without correlation by topology or by time, a single root cause turns into hundreds of symptoms. Humans then triage each one, and sometimes fix the wrong one.

**How to confirm it.** Many alerts from different services within a short window. A shared dependency such as the same device, zone or database behind all of them.

**Fix now.** Group by the likely root cause, open one major incident and link the rest to it. Suppress duplicate symptom tickets.

**Fix for good.** Event correlation using topology and dependency data. Parent child alert relationships so that downstream alerts are suppressed when the parent is down. Deduplicate by fingerprint. Keep a service map up to date. Tune what creates a ticket versus what stays a dashboard signal.

**Trade-offs.** Suppression can hide a second, independent problem. Keep suppressed alerts visible in a secondary view and review the rules often.

> **Say it in an interview.** I reduce noise by correlating symptoms to one cause, using dependency data, and I keep suppressed alerts visible so nothing real is hidden.

---

## Famous public incidents

<a id="famous-facebook-bgp"></a>
### Facebook 2021: the tools to fix the outage depended on the network that was down

*Runnable.* Failure: A backbone change takes the network down and the fix tools are inside it. Fix: Out-of-band access that does not depend on the production network.

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A maintenance command meant to assess backbone capacity took down the backbone connections (per Facebook's post-mortem). | Dangerous commands lacked a safe audit step, DNS health logic withdrew routes, and recovery tools depended on the network that failed. | The tools to fix an outage must not depend on the thing that is broken. Guard dangerous commands and keep out-of-band access. |

**What you see.** Every service disappears at once. Engineers cannot log in to fix it because remote access, internal tools and even some badge systems depend on the network that is down.

**Why it happens.** Per Facebook's public write-up, a routine maintenance command meant to assess backbone capacity unintentionally took down the backbone connections. Their DNS servers then withdrew their BGP routes because they could not reach the data centers, so the whole company became unreachable from the internet. Recovery was slow because the normal tools and some physical access depended on the same network. Details of the physical access problems come from press reports and were not all confirmed by the company.

**How to confirm it.** In this lab: availability is zero and nothing you do through normal channels works. In real life: BGP route withdrawals seen by outside monitors, DNS answers failing, and internal tooling unreachable.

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

**What you see.** After a release, one server in a group behaves very differently from the rest. A fraction of requests do something wrong, and the damage grows with every minute it runs.

**Why it happens.** According to the SEC's account, the firm lacked adequate controls for deploying and testing its order router. Public reports say a new feature reused an old flag, one server was missed in a manual deployment and kept old code, and that old code reacted to the flag in an unintended way. Without a check that every host ran the same version, and without a quick stop button, the bad behaviour continued for about 45 minutes and cost the firm hundreds of millions of dollars.

**How to confirm it.** Version and config drift across hosts. A subset of hosts with different error or behaviour patterns. Business metrics (orders, money) moving abnormally while technical health looks fine.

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

**What you see.** A routine security content update arrives on millions of Windows machines. They crash at boot and keep rebooting. Fixes need hands-on recovery, machine by machine.

**Why it happens.** In CrowdStrike's published root cause analysis, a new template type defined 21 input fields while the integration code supplied 20. The sensor read past the end of the array, and a missing bounds check let that crash the kernel-level component. The content validator missed the mismatch and the update went to the whole fleet at once instead of through staged rings.

**How to confirm it.** A sudden wave of crash loops across a fleet right after a vendor update. Machines stuck in a boot loop, so remote management agents are also down.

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

**What you see.** Traffic suddenly drops and customers see 502 errors across the world. CPU is at 100 percent on every edge machine. A rule that passed tests is the cause.

**Why it happens.** Cloudflare's post-mortem says a WAF rule contained a regular expression that backtracked excessively, using all the CPU on the machines handling web traffic. The rule was deployed globally in one step, which meant no stage could catch it. The outage lasted about 27 minutes. Analyses also pointed at the missing protection against runaway regex cost.

**How to confirm it.** CPU at 100 percent across the whole fleet at the same time right after a rule or config push. A deploy marker lines up with the start. Latency and 5xx rise together.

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

**What you see.** An engineer, tired and in the middle of fixing replication, deletes the data directory on the wrong server. The team then finds the backups are missing, empty or old.

**Why it happens.** From GitLab's public postmortem: while fighting a replication problem, an engineer removed the data directory on the primary instead of the replica. The routine backups were not working, snapshots were not being taken on the machines in question, and the backups to object storage were empty. The best option left was a snapshot taken about six hours earlier, so the team lost several hours of data.

**How to confirm it.** Backup job success is not the same as a usable backup. Check backup size, age and a real restore. Check that prompts and hostnames make the target server obvious.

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

**What you see.** A routine operational command takes out a large share of a core storage service. Many other services and even the status dashboard stop working because they depend on it.

**Why it happens.** In Amazon's public summary, an authorised engineer following an established playbook entered a command intended to remove a small number of servers from one subsystem, and a larger set was removed. That took out the index and placement subsystems, which then needed a full restart that took longer than expected because they had not been restarted at that scale for years. The status dashboard also depended on S3.

**How to confirm it.** A sudden collapse of a foundational service in one region. Dependent services failing with the same errors. The status page unable to update.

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

**What you see.** A core coordination service (service discovery and key-value) slows to a crawl. Services cannot find each other, and even the monitoring tools that depend on it go dark.

**Why it happens.** Roblox's public report names two issues: a newer streaming feature in Consul that caused heavy contention under unusually high read and write load, and a bug in BoltDB that failed to reclaim disk space. The team first suspected hardware and replaced a node, which did not help. Monitoring depended on the same system, which limited visibility. All backend services ran on one Consul cluster, so a problem there affected everything.

**How to confirm it.** Service-discovery latency and leader contention. Disk growth on the coordination nodes. Services failing health checks because they cannot resolve peers. Monitoring gaps because tools share the dependency.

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

**What you see.** A clean-up job meant for unused apps runs against live customer sites. Sites disappear, support contacts are gone too, and recovery takes days because there is no quick undo.

**Why it happens.** From Atlassian's post-incident review: the script was given the wrong kind of identifiers (site IDs instead of app IDs) and the API accepted them. The script also offered a permanent delete mode alongside the normal recoverable one, and it was used in the permanent mode. Restoring needed a long manual process for a subset of customers, and some customer contact data was removed too, which complicated communication. Atlassian reported about 400 customers with a full outage.

**How to confirm it.** Deletion calls with unexpected volume or types. A sudden drop in active sites. Customers reporting missing sites. No soft-delete record to restore from.

**Fix now.** Stop the script. Restore from backups. Set up direct communication with affected customers through another channel.

**Fix for good.** Soft delete with a retention period before any permanent delete. Typed identifiers so an API rejects the wrong kind of ID. Dry runs that show what will be deleted and need a second approval. Separate permanent-delete tools from routine tools. Keep contact data outside the blast radius. Test large-scale restore regularly.

**Trade-offs.** Soft delete costs storage and delays true removal (a compliance consideration). It is still the cheapest safety net.

> **Say it in an interview.** Destructive actions need typed inputs, dry runs, a second approver and a soft-delete period. I also test restoring at scale, since that is what decides the outage length.

Sources: <https://www.atlassian.com/engineering/post-incident-review-april-2022-outage>

---

## Incident response method

<a id="ic-first-15"></a>
### The first 15 minutes of a major incident

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| A major alert with no roles defined. | No standard incident process, so people act in parallel without coordination. | Roles, severity and cadence in the first minutes shorten incidents more than any single technical skill. |

**What you see.** An alert fires, the channel fills with opinions, five people start debugging the same thing, nobody updates stakeholders, and 40 minutes pass before anyone says what is actually known.

**Why it happens.** Without roles, incidents become a crowd. People chase their own hypotheses, change things at the same time and destroy evidence. Leaders ask for updates and pull engineers away from the work. The first minutes decide whether the incident is short or long.

**How to confirm it.** Signs of a weak response: no named commander, several people changing production, no written timeline, unclear severity, and updates only when someone is asked.

**Fix now.** Name an incident commander, a communications lead and one or two investigators. State severity. Open one channel and one document. Write the first line of the timeline now.

**Fix for good.** A standard incident process: severity levels with clear triggers, roles (commander, ops, comms, scribe), a single channel, a running timeline, regular update times (for example every 15 minutes), and a rule that mitigation comes before root cause. Practise with game days. The commander coordinates and does not debug.

**Trade-offs.** Process feels heavy for small incidents. Scale it by severity so minor issues stay light.

> **Say it in an interview.** In the first 15 minutes I assign roles, set severity, stabilise, communicate on a schedule, and prefer reversible mitigation over diagnosis. The commander coordinates and does not debug.

<a id="latency-triage"></a>
### Triage method: the service is slow, now what?

*Explained.*

| Trigger | Underlying root cause | Lesson learned |
|---|---|---|
| Users report slowness. | No shared method, so investigation follows favourite suspects. | A short checklist (what changed, golden signals, dependency chain) beats intuition under stress. |

**What you see.** Users say the app is slow. Dashboards show many numbers and none of them obviously wrong. The team argues about whether it is the database, the network or the code.

**Why it happens.** Without a method, people pick favourite suspects. Slowness comes from a few places: too much load, a saturated resource, a slow dependency, a recent change, or errors and retries. A short, repeatable checklist narrows it quickly.

**How to confirm it.** Use the four golden signals (latency, traffic, errors, saturation). Use RED for services (rate, errors, duration) and USE for resources (utilisation, saturation, errors). Compare to the baseline and to the last change.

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

**What you see.** A marketing launch or holiday peak is coming. Last year the service fell over at the worst moment. The plan is 'we will watch it and scale if needed'.

**Why it happens.** Capacity problems are predictable but not obvious: caches go cold, databases and third parties have fixed limits, autoscaling lags, and people are on holiday. Nobody knows the real limits unless they tested them.

**How to confirm it.** Missing numbers: expected peak traffic, per-pod limits, database and vendor limits, and the time to scale. No load test results at 2 to 3 times the forecast.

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

**What you see.** Customers learn about the outage from social media. The status page says 'investigating' for two hours. Support is flooded and sales hear nothing.

**Why it happens.** Engineers focus on fixing, so communication is the first thing to slip. Silence makes people assume the worst. Vague or over-optimistic updates damage trust more than the outage does.

**How to confirm it.** Time to first public update. Gaps between updates. Number of duplicate support tickets. Inconsistent messages between teams.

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

**What you see.** An automated assistant summarizes an incident and names a root cause within a minute. The engineers follow it and lose half an hour. The real cause was in a system the agent could not see.

**Why it happens.** Language models produce fluent answers even when the evidence is missing. An agent that reads only some data sources will explain the incident using those sources. It will not say that a source was unavailable unless it was built to. The summary reads like a conclusion, and people anchor on it.

**How to confirm it.** Agent answers that cite no evidence or only one source. Disagreement between the summary and the raw graphs. A review of past incidents where the agent was wrong and why.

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

**What you see.** The business has a yearly traffic peak that brings a large share of revenue. Past peaks had incidents. Leadership asks whether this one will be different.

**Why it happens.** Peaks expose every weak spot at once: capacity limits, third-party quotas, slow queries and fragile releases. Risk comes from the change you ship right before the peak and the load pattern you have never seen. Hope is not a plan.

**How to confirm it.** Load test results versus forecast. A list of dependencies and their quotas. Error budget remaining. The number of risky changes in flight.

**Fix now.** Start with a forecast and a load test at 1.5 times of it. Fix the top three bottlenecks. Agree on a change freeze with a clear exception process.

**Fix for good.** A readiness checklist: capacity, third-party limits, runbooks, on-call staffing, a war room plan, dashboards for the business view and a rollback plan for each release. Bank error budget by doing risky migrations in quiet months. Run game days. Review after the peak and feed lessons into next year.

**Trade-offs.** A change freeze slows delivery and can delay important fixes. Allow exceptions for reliability and security work and keep the process light.

> **Say it in an interview.** I treat peak as a project: forecast, load test, fix bottlenecks, freeze risky change, rehearse and staff. Afterwards I review and improve.
