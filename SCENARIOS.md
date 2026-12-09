# Scenario catalog

Generated from `docs/scenarios.js` and `docs/insights.js`. Run `npm run docs` to refresh.

67 scenarios in 11 topics. **30 are runnable** in the [live lab](https://velumal09.github.io/resilience-lab/) (simulated, with live charts, an incident clock and a fix you can apply). **37 are explained** as deep-dive write-ups.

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
| Networking | [DNS amplification overloads CoreDNS](#dns-amplification) | Runnable |
| Networking | [NAT and ephemeral port exhaustion on outbound calls](#nat-exhaustion) | Runnable |
| Networking | [An availability zone goes away](#az-loss) | Runnable |
| Networking | [502s during every deploy: bad health checks and no connection draining](#lb-draining) | Explained |
| Networking | [A TLS certificate expires](#tls-expiry) | Runnable |
| Networking | [Load is not balanced: one pod is on fire and the rest are idle](#lb-imbalance) | Runnable |
| Networking | [Random 504s from mismatched idle timeouts and body limits](#ingress-504) | Explained |
| Networking | [Regional failover is slow because of DNS caching](#region-failover-dns) | Explained |
| Database | [The database primary dies](#db-failover) | Runnable |
| Database | [Autoscaling the app exhausts database connections](#db-connections) | Runnable |
| Database | [One slow query takes the database down](#slow-query) | Runnable |
| Database | [Replica lag: users do not see what they just saved](#replica-lag) | Runnable |
| Database | [A schema migration locks a hot table](#migration-lock) | Explained |
| Database | [Failover without fencing: two primaries accept writes](#db-split-brain) | Runnable |
| Database | [A hot shard or partition takes 25 percent of traffic](#hot-partition) | Runnable |
| Cache | [Cache stampede after a flush or restart](#cache-stampede) | Runnable |
| Cache | [The cache is a hard dependency, and it has a hot key](#cache-hard-dependency) | Runnable |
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
| Isolation and blast radius | [A noisy tenant slows everyone down](#noisy-tenant) | Runnable |
| Isolation and blast radius | [Everything shares one control plane, so one mistake hits all of it](#blast-radius) | Explained |
| Isolation and blast radius | [A bot or DDoS flood drowns real customers](#bot-flood) | Runnable |
| Isolation and blast radius | [An over-broad IAM role turns a small bug into a big incident](#iam-overpermission) | Explained |
| Releases and change | [A bad release goes to everyone at once](#bad-deploy) | Runnable |
| Releases and change | [A config or feature-flag change is a deploy without the safeguards](#config-push) | Explained |
| Releases and change | [A Terraform apply deletes something important, or the state lock is stuck](#terraform-state) | Explained |
| Releases and change | [A new WAF rule blocks legitimate customers](#waf-false-positive) | Explained |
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
