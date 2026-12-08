# Scenario catalog

Generated from `docs/scenarios.js`. Run `npm run docs` to refresh.
Scenarios marked **runnable** can be broken and fixed in the [live lab](https://velumal09.github.io/resilience-lab/).
Running example: an e-commerce shipping API that calls carrier APIs.

## Index

**Compute and scaling**

- [A traffic burst arrives faster than HPA can react](#hpa-too-slow) (runnable)
- [A fixed fleet meets 3x traffic](#no-autoscale) (runnable)
- [Overload collapse: everyone fails because no one is turned away](#overload-collapse) (runnable)
- [Pods are OOMKilled and restart in a loop](#oom-killed)
- [CPU throttling: latency spikes while CPU graphs look fine](#cpu-throttling)
- [Scale-out is blocked: pods stay Pending](#pods-pending)

**Networking**

- [DNS amplification overloads CoreDNS](#dns-amplification) (runnable)
- [NAT and ephemeral port exhaustion on outbound calls](#nat-exhaustion) (runnable)
- [An availability zone goes away](#az-loss) (runnable)
- [502s during every deploy: bad health checks and no connection draining](#lb-draining)
- [A TLS certificate expires](#tls-expiry)

**Database**

- [The database primary dies](#db-failover) (runnable)
- [Autoscaling the app exhausts database connections](#db-connections) (runnable)
- [One slow query takes the database down](#slow-query) (runnable)
- [Replica lag: users do not see what they just saved](#replica-lag)
- [A schema migration locks a hot table](#migration-lock)

**Cache**

- [Cache stampede after a flush or restart](#cache-stampede) (runnable)
- [The cache is a hard dependency, and it has a hot key](#cache-hard-dependency)

**Threads and dependencies**

- [One slow carrier takes down every carrier](#thread-exhaustion) (runnable)
- [A retry storm turns a blip into an outage](#retry-storm) (runnable)
- [Timeouts do not line up, so work is done for nobody](#timeout-budget)

**Queues and async**

- [Queue lag grows and CPU-based HPA does nothing](#queue-lag) (runnable)
- [A poison message blocks a consumer forever](#poison-message) (runnable)
- [At-least-once delivery creates duplicates](#duplicate-delivery)
- [No backpressure: the queue fills the disk or the memory](#no-backpressure)

**Isolation and blast radius**

- [A noisy tenant slows everyone down](#noisy-tenant) (runnable)
- [Everything shares one control plane, so one mistake hits all of it](#blast-radius)

**Releases and change**

- [A bad release goes to everyone at once](#bad-deploy) (runnable)
- [A config or feature-flag change is a deploy without the safeguards](#config-push)

**Operations**

- [Alert fatigue: the page that matters is ignored](#alert-fatigue)
- [Backups exist but the restore has never been tested](#untested-restore)
- [A secret rotation breaks production](#secret-rotation)
- [The error budget is gone and nobody acts on it](#slo-policy)


---

## Compute and scaling

<a id="hpa-too-slow"></a>
### A traffic burst arrives faster than HPA can react

*Runnable.* Break: Traffic x3 with autoscaling on. Fix: Pre-scale before the burst (higher minReplicas).

**What you see.** Traffic triples at the top of the hour. Errors and timeouts for a few minutes, then everything recovers by itself. The graph of replicas looks like a staircase that was always one step behind.

**Why it happens.** HPA is a control loop, not a reflex. It scrapes metrics (about 15s), averages them, computes a desired count, then waits for new pods to schedule, pull the image, start and pass readiness. On a cold node add Karpenter or Cluster Autoscaler time to launch a node. Total lag is often 2 to 5 minutes. Scale-up also has a stabilisation policy and a maximum step size. During the lag the existing pods take all the load, queueing delay rises, timeouts begin and retries add more load.

**How to confirm it.** Replica count rising for minutes while p95 is already high. HPA events show 'New size' steps. Pods Pending then ContainerCreating. CPU above target at the moment of the burst. Compare the burst start time to the first Ready pod.

**Fix now.** Manually raise minReplicas or scale the deployment. Turn on load shedding so the pods you have keep serving.

**Fix for good.** Raise minReplicas to cover the known peak floor. Add scheduled scaling (KEDA cron or a CronJob that patches the HPA) before known events like sales, top of hour jobs and email sends. Scale on a leading signal (requests per second, queue depth) instead of lagging CPU. Use placeholder pause pods or a Karpenter headroom buffer so nodes already exist. Make images small and cached. Tune behavior.scaleUp (allow doubling, short stabilisation window).

**Trade-offs.** Pre-scaling costs money all day. Aggressive scale-up causes flapping and can overload downstream systems like the database. Use scheduled scaling for known peaks and fast metrics for the unknown ones.

> **Say it in an interview.** HPA is a lagging control loop. For predictable bursts I scale ahead of time. For unpredictable ones I scale on a leading signal like RPS or queue depth and keep node headroom. I also shed load so the fleet I already have does not melt while new pods start.

<a id="no-autoscale"></a>
### A fixed fleet meets 3x traffic

*Runnable.* Break: Traffic x3, no autoscaling. Fix: Turn on autoscaling (HPA).

**What you see.** A marketing email goes out. Latency climbs, then almost every request times out. Adding pods by hand fixes it, but only after someone notices.

**Why it happens.** A service has a capacity limit. Past about 70 to 80 percent utilisation, queueing delay grows sharply (the latency curve is roughly base divided by one minus utilisation). Past 100 percent the queue never drains, so every request waits longer than its timeout. The service does not degrade gently. It falls off a cliff.

**How to confirm it.** CPU or concurrency saturated on every pod. Latency percentiles diverge (p50 fine, p99 huge). Load balancer shows rising 5xx and 504. Request queue depth or in-flight requests at the limit.

**Fix now.** Scale out by hand with kubectl scale. Shed or rate limit non-critical traffic while the new pods start.

**Fix for good.** Enable HPA with sensible min and max. Set resource requests honestly so HPA percentages mean something. Add a PodDisruptionBudget so scale-down and node churn do not remove too much. Load test to find the real per-pod limit and set alerts at 70 percent of it.

**Trade-offs.** Autoscaling hides inefficiency and can scale a bug (a hot loop) into a big bill. Set a max and alert on it.

> **Say it in an interview.** Every service needs a known per-pod capacity, an autoscaler, a max, and an alert before the cliff. I measure the cliff with a load test rather than guess.

<a id="overload-collapse"></a>
### Overload collapse: everyone fails because no one is turned away

*Runnable.* Break: Traffic x3 on a fixed fleet. Fix: Load shedding (reject the excess fast).

**What you see.** Traffic is 3x capacity. Instead of serving a third of requests, the service serves almost none. Goodput drops to near zero while the pods are 100 percent busy.

**Why it happens.** When requests queue past the client timeout, the work the server does is wasted. The client has already given up. Retries then add more load. The server spends all its time on requests that nobody is waiting for. This is called congestion collapse or metastable failure. It can persist after the spike ends because the retry traffic keeps the system saturated.

**How to confirm it.** High CPU with low successful throughput. In-flight requests at max. Server-side latency far above client timeouts. Rising retries. Success rate falls as load rises, which is the signature.

**Fix now.** Shed load at the edge. Return 429 or 503 with Retry-After for the excess, ideally prioritising critical endpoints. Turn off retries upstream.

**Fix for good.** Build admission control into the service: a concurrency limit per pod (adaptive, like gradient or AIMD), a bounded queue with a short wait, and priority classes (label purchase beats tracking refresh). Propagate deadlines so the server drops requests that already expired. Add per-client rate limits. Test with a load generator that goes past capacity on purpose.

**Trade-offs.** Shedding means some users get errors on purpose. That is better than everyone getting errors. You need clear priorities and a client that handles 429 with backoff.

> **Say it in an interview.** A healthy service under overload keeps serving what it can. I use concurrency limits, short bounded queues, deadline propagation and priority-based shedding. The goal is stable goodput, not zero errors.

<a id="oom-killed"></a>
### Pods are OOMKilled and restart in a loop

**What you see.** Pods restart every few minutes with exit code 137. Capacity drops, latency rises, and the restarts cluster at busy times. Sometimes the node itself starts evicting pods.

**Why it happens.** The memory limit is a hard cap enforced by the kernel cgroup. A leak, a big request payload, an unbounded in-memory cache, or a JVM or Node heap bigger than the container limit pushes the process over. The kernel kills it. When all pods leak at the same rate they die at about the same time, which removes capacity exactly when load is high. Requests set lower than limits can also let nodes overcommit and evict pods under node memory pressure.

**How to confirm it.** kubectl describe pod shows Last State Terminated Reason OOMKilled. Container memory working set rising in a sawtooth. Restart count climbing. Node conditions MemoryPressure. For JVM check heap versus limit and native memory.

**Fix now.** Raise the limit to buy time. Roll pods in a staggered way so they do not all die together. Roll back if a release started it.

**Fix for good.** Find the leak with heap profiles. Size the heap to about 70 to 75 percent of the limit. Bound caches and request body sizes. Set requests equal to limits for memory (Guaranteed or at least no big gap). Add a memory alert on working set over 80 percent of limit and on restart rate. Use a canary so a leak shows up on 5 percent of pods first.

**Trade-offs.** Bigger limits cost more and hide leaks. Restarts as a cure (periodic rolling restart) are a bandage, not a fix.

> **Say it in an interview.** OOMKilled is a signal about sizing or a leak. I confirm with working-set graphs, mitigate with a limit bump and staggered restarts, and fix with profiling, bounded caches and a canary that catches the leak early.

<a id="cpu-throttling"></a>
### CPU throttling: latency spikes while CPU graphs look fine

**What you see.** p99 latency spikes in 100 ms steps. Average CPU shows 40 percent, so nothing looks wrong. Moving the pod to a bigger node does not help.

**Why it happens.** A CPU limit is enforced by the CFS quota in 100 ms periods. A multi-threaded app can burn its whole quota in the first 20 ms of a period and then be frozen for the remaining 80 ms. Average CPU hides this. The effect is worst for apps with many threads, GC bursts and cold starts.

**How to confirm it.** container_cpu_cfs_throttled_periods_total divided by container_cpu_cfs_periods_total. Anything above a few percent on a latency-sensitive service is a problem. Latency steps that match multiples of the CFS period.

**Fix now.** Raise or remove the CPU limit on the affected service (keep the request).

**Fix for good.** Set CPU requests for scheduling and HPA, and be careful with CPU limits on latency-sensitive services. Many teams drop CPU limits and keep memory limits. Size thread pools to the CPU you actually have. Use the static CPU manager policy for the most latency-critical pods.

**Trade-offs.** Without limits, a noisy pod can take CPU from neighbours. Requests still guarantee a share. Use quotas and monitoring to watch it.

> **Say it in an interview.** Average CPU lies. I watch throttled periods. For latency-critical services I keep a request, drop the CPU limit, and keep memory limits.

<a id="pods-pending"></a>
### Scale-out is blocked: pods stay Pending

**What you see.** HPA wants 20 pods and gets 8. New pods sit in Pending. Autoscaling shows desired greater than current for a long time while latency is bad.

**Why it happens.** Scaling needs real room. Common blockers are no node capacity and a slow node launch, cloud instance quota or capacity errors in one AZ, the VPC running out of IP addresses (CNI gives each pod a VPC IP), pod anti-affinity or topology spread that cannot be satisfied, a ResourceQuota or LimitRange, a PodDisruptionBudget blocking node drain, or an image pull rate limit.

**How to confirm it.** kubectl describe pod, look at the events: Insufficient cpu, no available IPs, node affinity, quota exceeded. Karpenter or Cluster Autoscaler logs. Subnet free IP count. Cloud service quota dashboards.

**Fix now.** Free capacity: scale down low-priority workloads (priority classes and preemption), add another instance family or AZ to the node pool, request a quota increase.

**Fix for good.** Use several instance types and all AZs in the node pool. Plan IP space (secondary CIDR or prefix delegation). Alert at 80 percent of quotas and free IPs. Use priority classes so critical services preempt batch work. Keep a headroom buffer. Run a regular game day that scales to the maximum.

**Trade-offs.** Headroom costs money. Spot capacity is cheap but can be reclaimed. Mix on-demand for the baseline and spot for burst.

> **Say it in an interview.** Autoscaling is only as good as the room under it. I check quotas, IPs, instance diversity and priorities, and I test scale-to-max before I need it.

---

## Networking

<a id="dns-amplification"></a>
### DNS amplification overloads CoreDNS

*Runnable.* Break: Each request now causes about 6 DNS lookups. Fix: NodeLocal DNSCache and fewer lookups.

**What you see.** Random 5 second delays and 'could not resolve host' errors from many services at once. Pod CPU is fine. CoreDNS pods are busy or restarting.

**Why it happens.** Kubernetes sets ndots:5 by default. A name like api.carrier.com has fewer than 5 dots, so the resolver first tries every search domain (api.carrier.com.svc.cluster.local, .cluster.local, and so on) before the real name. One lookup becomes five or six, and each is also done for IPv4 and IPv6. Add apps that do not cache DNS or reuse connections and CoreDNS gets flooded. UDP packet drops in conntrack cause a 5 second timeout and retry, which is the classic 5 second delay.

**How to confirm it.** CoreDNS metrics: request rate, latency, SERVFAIL and timeout counts, cache hit ratio. Packet capture shows many NXDOMAIN for search-domain names. conntrack insert_failed and drop counters on nodes. Delays of exactly 5 seconds.

**Fix now.** Scale CoreDNS up. Use fully qualified names with a trailing dot for hot external hosts.

**Fix for good.** Run NodeLocal DNSCache so each node answers from cache over TCP to upstream. Set dnsConfig ndots to 2 for pods that mostly call external hosts. Make clients cache DNS and reuse connections (HTTP keep-alive, connection pools). Scale CoreDNS with cluster-proportional-autoscaler. Monitor CoreDNS as a tier-0 service.

**Trade-offs.** NodeLocal DNSCache is one more daemonset to run. Lower ndots can break short service names, so test cross-namespace lookups.

> **Say it in an interview.** When many things time out in a strange way, check DNS first. ndots:5 multiplies lookups. I fix it with NodeLocal cache, lower ndots, connection reuse and by treating CoreDNS as a critical service with its own SLO.

<a id="nat-exhaustion"></a>
### NAT and ephemeral port exhaustion on outbound calls

*Runnable.* Break: Every call opens a new outbound connection through a small NAT. Fix: Reuse connections (keep-alive and pooling).

**What you see.** Calls to a third-party API fail with connect timeouts or 'cannot assign requested address' only at higher traffic. The carrier says they see nothing wrong.

**Why it happens.** Each outbound TCP connection needs a unique source IP and port tuple to a destination. A NAT gateway or node has roughly 55,000 ephemeral ports per destination IP and port. Closed connections linger in TIME_WAIT for about 60 seconds. If every request opens a new connection to the same carrier IP, a few hundred new connections per second use up all ports. The NAT gateway starts dropping or resetting new connections (ErrorPortAllocation).

**How to confirm it.** NAT gateway metrics ErrorPortAllocation and PacketsDropCount. ss -s showing a huge TIME_WAIT count. Errors only to one destination. Connect latency spikes while established connections work.

**Fix now.** Add more NAT gateways or public IPs, spread across AZs. Reduce request rate to that destination.

**Fix for good.** Reuse connections with keep-alive and HTTP connection pools (one of the biggest wins). Use HTTP/2 multiplexing where the carrier supports it. Add several egress IPs. Use VPC endpoints or PrivateLink for AWS services to skip NAT. Keep per-destination pool limits so one client cannot take all ports.

**Trade-offs.** Long-lived connections need health checks and recycling (DNS changes, load balancer idle timeouts). Pools must be sized, otherwise they become the bottleneck themselves.

> **Say it in an interview.** Short-lived outbound connections burn ports. I fix with connection pools and keep-alive first, then add egress IPs and endpoints. I alert on ErrorPortAllocation before customers see it.

<a id="az-loss"></a>
### An availability zone goes away

*Runnable.* Break: Lose half of the capacity (one of two zones). Fix: Spread over 3 zones with N+1 headroom.

**What you see.** One AZ has a power or network event. Half of the pods and nodes vanish. The remaining pods are overloaded, and cross-zone traffic spikes.

**Why it happens.** If pods are packed in one or two zones, a zone loss removes 50 percent or more of the capacity at once. The survivors run above 100 percent. Even with pods spread out, if you run at 70 percent utilisation in three zones, losing one zone leaves 2/3 of capacity for 100 percent of the load, which is more than 100 percent. A zone event also takes out the load balancer targets, the database primary or replicas that were there, and sometimes the NAT gateway for that zone.

**How to confirm it.** Target health per zone at the load balancer. Node count per zone. Zone-level latency and errors. Database role change events. Sudden rise in cross-zone data transfer.

**Fix now.** Shift traffic away from the bad zone (zonal shift or remove its targets). Scale up in healthy zones. Fail over the database if the primary was there.

**Fix for good.** Use topologySpreadConstraints across zones. Size for N+1 zones: with 3 zones run at no more than about 60 percent so two zones can carry everything. One NAT gateway per zone. Multi-AZ database with automatic failover. Practise zone evacuation as a game day. Make the autoscaler zone-aware.

**Trade-offs.** N+1 means paying for about 50 percent more capacity. Cross-zone traffic costs money and adds latency. Multi-region is a bigger step again and needs data replication decisions.

> **Say it in an interview.** I design for zone loss. Spread pods, run with headroom so two zones can carry the load, one NAT per zone, a multi-AZ database and a rehearsed evacuation. The capacity maths is: tolerate one of three zones means at most 66 percent utilisation.

<a id="lb-draining"></a>
### 502s during every deploy: bad health checks and no connection draining

**What you see.** A short burst of 502 and 503 on each rollout. Users see errors for a few seconds even though the rollout 'succeeded'.

**Why it happens.** When a pod is terminated, Kubernetes removes it from endpoints and sends SIGTERM at about the same time. The load balancer, ingress and kube-proxy learn about the removal a few seconds later. If the app exits immediately, requests still being routed to it fail. The opposite problem is a pod that receives traffic before it is ready because the readiness probe checks only that the port is open, not that dependencies and caches are warm. Idle timeout mismatches (load balancer 60 seconds, app 5 seconds) cause random resets on reused connections.

**How to confirm it.** 502 spikes line up with rollout times. ELB target deregistration timing. App logs show connection resets. Compare idle timeouts: client, load balancer, app server.

**Fix now.** Add a preStop sleep of 5 to 15 seconds. Slow down the rollout (maxUnavailable 0, maxSurge 25 percent).

**Fix for good.** On SIGTERM keep serving, fail readiness, finish in-flight requests, then exit. Set terminationGracePeriodSeconds above the longest request. Use a readiness probe that tests real readiness. Set the app idle timeout above the load balancer idle timeout. Use target group deregistration delay. Add a rollout test that sends steady traffic during deploy and fails on any error.

**Trade-offs.** Longer graceful shutdown slows deploys. Readiness that checks dependencies can cause a whole fleet to go unready when a dependency blips, so check only what this pod needs to serve.

> **Say it in an interview.** Zero-downtime deploys need preStop, graceful drain, honest readiness and aligned idle timeouts. I prove it with traffic running during a deploy in CI.

<a id="tls-expiry"></a>
### A TLS certificate expires

**What you see.** At exactly midnight UTC, calls to one service start failing with certificate errors. It affects every client at once. Nothing was deployed.

**Why it happens.** Certificates have a fixed end date. Manual renewal depends on a person or a calendar reminder. Automated renewal can quietly break (a DNS challenge token expired, the ACME rate limit, a changed ingress, a secret not reloaded by the pod). Internal mTLS certificates, intermediate CAs and client certificates expire too and are easier to forget. A renewed certificate does not help if the process never reloads it.

**How to confirm it.** Probe the expiry date from outside and inside (blackbox exporter or a cert-expiry checker). Alert at 30, 14 and 7 days. cert-manager Certificate not Ready. Compare the certificate served by each replica.

**Fix now.** Issue and install a new certificate. Restart or reload pods that cache the old one. Check intermediates and the full chain.

**Fix for good.** Automate with cert-manager or the cloud provider. Alert on days to expiry for every certificate including internal CAs. Reload certificates without restart (watch the file). Short-lived certificates force the automation to be tested every day. Keep an inventory. Run a quarterly drill.

**Trade-offs.** Short lifetimes increase dependency on the issuer being up. Keep a manual break-glass path and monitor issuance.

> **Say it in an interview.** Expiry is a boring outage that happens to good teams. I inventory every certificate, automate renewal, alert on days left and test reload behaviour.

---

## Database

<a id="db-failover"></a>
### The database primary dies

*Runnable.* Break: Kill the DB primary. Fix: Automatic failover to a standby.

**What you see.** Writes fail. Reads that miss the cache fail too. Error rate jumps to a third of traffic or more and stays until someone acts.

**Why it happens.** A single primary is a single point of failure for writes. Without automation a person has to notice, decide, promote a replica, and repoint the app, which takes many minutes. Even with automatic failover there is a window: detection (health check intervals), promotion, DNS change, and clients holding connections to the dead node. In-flight transactions are lost and clients need to reconnect.

**How to confirm it.** Primary unreachable, replication stopped, failover events in the managed service. App logs with connection refused or read-only transaction errors. Connection count drops to zero.

**Fix now.** Promote the most up-to-date replica. Repoint the endpoint. Restart or reset app connection pools if they hold dead connections.

**Fix for good.** Use a managed multi-AZ database with automatic failover (typically 30 to 120 seconds). Keep DNS TTL low and have clients reconnect on failure with backoff. Apps must retry idempotent writes. Test failover regularly in production-like conditions. Measure RPO (data loss) and RTO (time). Add a read replica for read traffic and degrade gracefully (serve cached reads) during the window.

**Trade-offs.** Synchronous replication protects data but adds write latency. Asynchronous is faster but can lose the last few transactions. Failover can also cause split brain if fencing is weak.

> **Say it in an interview.** I state RPO and RTO up front. Multi-AZ with automatic failover, clients that reconnect, idempotent writes and a regular failover drill. During the window the service should degrade, for example serve cached reads, not fall over.

<a id="db-connections"></a>
### Autoscaling the app exhausts database connections

*Runnable.* Break: Traffic x3 with autoscaling, small database connection limit. Fix: Connection pooler (PgBouncer or RDS Proxy).

**What you see.** Traffic goes up and HPA adds pods, and errors go up instead of down. Logs say 'too many connections' or 'remaining connection slots are reserved'. The database CPU is low.

**Why it happens.** Each pod keeps a connection pool, for example 10 connections. Ten pods means 100 connections, twenty means 200. Postgres allocates memory per connection and has a hard max_connections. Scaling the stateless tier multiplies connections until the database refuses new ones. The bottleneck moved from the app to the database, and more pods make it worse. Idle connections waste a slot just by existing.

**How to confirm it.** pg_stat_activity count versus max_connections. Errors only on new connections. Connection count rises in step with replica count. Many idle connections.

**Fix now.** Reduce pool size per pod. Cap HPA max. Kill idle connections. Raise max_connections only if memory allows.

**Fix for good.** Put a pooler in transaction mode (PgBouncer, RDS Proxy) in front of the database so thousands of client connections share a few dozen server connections. Size pools from total budget divided by max replicas. Set connection timeouts and a max lifetime. Use read replicas for reads. Alert at 70 percent of max_connections.

**Trade-offs.** Transaction pooling breaks session features (prepared statements, advisory locks, SET). A pooler is one more component that must be highly available.

> **Say it in an interview.** Scaling stateless pods can break a stateful dependency. I compute connections as replicas times pool size, and I use a pooler so app scale and database load are decoupled.

<a id="slow-query"></a>
### One slow query takes the database down

*Runnable.* Break: A new query does a full table scan. Fix: Add the index and set a statement timeout.

**What you see.** After a release, database CPU hits 100 percent and every endpoint slows down, including ones that do not use the new feature. Rolling back the app does not help right away.

**Why it happens.** A query without a usable index scans the whole table. As the table grows the cost grows. It holds CPU, buffer cache and I/O. Other queries queue behind it, so connections stay busy longer, the pool fills, and the whole app waits. Long transactions also block vacuum and hold locks. Plans can flip suddenly when statistics change.

**How to confirm it.** pg_stat_statements top queries by total time. EXPLAIN (ANALYZE, BUFFERS) shows Seq Scan. Wait events for lock and I/O. Active query age. Database load by SQL in Performance Insights.

**Fix now.** Terminate the offending sessions (pg_terminate_backend). Add the missing index concurrently. Roll back or flag off the feature. Set statement_timeout for the app role.

**Fix for good.** Review query plans in code review for new queries on big tables. Run EXPLAIN against production-sized data in CI or staging. Set statement_timeout and idle_in_transaction_session_timeout. Use read replicas for heavy reads and reporting. Track slow query logs and top SQL as a dashboard. Paginate with keyset, not offset.

**Trade-offs.** Indexes speed reads and slow writes and use disk. Statement timeouts kill legitimate long jobs, so give batch roles a different timeout.

> **Say it in an interview.** One bad query can take the whole database. I find it with top-SQL, stop it, add the index concurrently, and prevent it with plan review, timeouts and production-sized test data.

<a id="replica-lag"></a>
### Replica lag: users do not see what they just saved

**What you see.** A merchant creates a shipment and the next page says it does not exist. Refreshing a few seconds later shows it. Reports show old data.

**Why it happens.** Asynchronous replicas apply the primary's changes after a delay. Under heavy writes, long transactions, big batch updates or an undersized replica the lag grows from milliseconds to minutes. Reading from a replica right after a write breaks read-your-writes consistency. Lag also makes failover lossy because the replica to promote is behind.

**How to confirm it.** ReplicaLag metric and pg_stat_replication lag. Errors that disappear on retry. Support tickets about missing data. Lag spikes line up with batch jobs.

**Fix now.** Route the affected reads to the primary. Pause the batch job. Scale the replica.

**Fix for good.** Read-your-writes routing: read from the primary for a short time after a write by that user (session stickiness or a version token). Throttle bulk writes in small batches. Alert on lag above a threshold. Choose which reads can be stale on purpose and tell the product team.

**Trade-offs.** Reading more from the primary reduces the benefit of replicas. Synchronous replication removes lag and adds latency.

> **Say it in an interview.** Replicas are eventually consistent by design. I decide per read whether stale is fine, route read-after-write to the primary, and alert on lag.

<a id="migration-lock"></a>
### A schema migration locks a hot table

**What you see.** During a deploy, requests pile up and time out. The migration has been running for minutes. The database shows many sessions waiting on a lock.

**Why it happens.** Some DDL needs an exclusive lock, for example adding a column with a default on old versions, adding a foreign key or an index without CONCURRENTLY, or changing a type. The ALTER waits for existing transactions, and new queries queue behind the waiting ALTER. A single long transaction can turn a one-second change into a full outage.

**How to confirm it.** pg_locks and pg_stat_activity with wait_event_type Lock. The blocking query. Deploy and migration timestamps line up with the pile-up.

**Fix now.** Cancel the migration. Kill the blocking long transaction. Retry in a quiet window with a lock timeout.

**Fix for good.** Use expand and contract: add nullable column, backfill in small batches, deploy code that writes both, switch reads, then drop the old column in a later release. Create indexes concurrently. Set lock_timeout and retry. Run migrations separately from the app rollout and make them backward compatible so the old code still works.

**Trade-offs.** Expand and contract takes several releases. It is slower, and it is the price of zero downtime.

> **Say it in an interview.** Every migration must be backward compatible and lock-safe. I use expand and contract, concurrent index builds and lock timeouts, and I never couple a risky migration to an app deploy.

---

## Cache

<a id="cache-stampede"></a>
### Cache stampede after a flush or restart

*Runnable.* Break: The cache is flushed (deploy, restart or failover). Fix: Request coalescing and stale-while-revalidate.

**What you see.** Right after a cache restart or a mass expiry, database load jumps several times above normal. Latency rises everywhere. The cache then slowly warms and things recover, unless the database falls over first.

**Why it happens.** With a cold cache every request is a miss. If many requests ask for the same key at the same moment they all go to the database, and all compute the same value (the thundering herd). The database slows down, so each refill takes longer, so more concurrent requests pile up for the same key. Same-TTL keys also expire together and cause a repeat every TTL.

**How to confirm it.** Cache hit ratio drops to near zero. Database queries per second and CPU spike. Many identical queries at the same time. Latency of cache-miss paths rises.

**Fix now.** Rate limit or shed to protect the database. Warm the hottest keys. Serve stale data.

**Fix for good.** Request coalescing (single flight): one fetch per key and everyone else waits for it. Stale-while-revalidate: serve the old value while one request refreshes. Add random jitter to TTLs so keys do not expire together. Use a warm-up job before shifting traffic to a new cache. Make the cache highly available (replicas) so a single node loss is not a flush. Size the database for the cold-cache load or protect it with a limit.

**Trade-offs.** Serving stale data needs the product to accept staleness. Single flight adds a small wait for followers and a lock to manage across nodes.

> **Say it in an interview.** A cache hides the real load on the database. If it vanishes, the database sees the full load, multiplied by duplicate misses. I use single flight, stale-while-revalidate, TTL jitter and warm-up, and I load test with a cold cache.

<a id="cache-hard-dependency"></a>
### The cache is a hard dependency, and it has a hot key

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

*Runnable.* Break: One third-party API starts taking 10 seconds. Fix: Bulkheads (separate pools) plus tight timeouts.

**What you see.** One carrier API becomes slow, not down. Soon the whole API is slow, including requests for other carriers and requests that call no carrier. Pods look idle on CPU but nothing is served.

**Why it happens.** Threads are a shared resource. Little's law says threads in use equals request rate times time held. A call that normally holds a thread for 150 ms and now holds it for 10 seconds needs 60 times more threads. The shared pool fills with threads waiting on the slow carrier. Every other request, even ones that never touch that carrier, waits for a free thread. CPU stays low because threads are blocked on I/O. A fast failure would have been better than a slow one.

**How to confirm it.** Thread pool active count at max, queue length growing. CPU low while latency is high. Outbound call latency to one destination spikes. Thread dumps show most threads in a socket read to the same host.

**Fix now.** Open the circuit for that carrier (fail fast with a clean 'carrier unavailable'). Lower timeouts. Restart does not help unless the carrier recovered.

**Fix for good.** Bulkheads: a separate, bounded pool (or semaphore) per dependency, so one carrier can use at most its share. Timeouts on every call, shorter than the caller's own deadline. Circuit breakers per carrier. Async or non-blocking I/O. Fallbacks like cached rates or 'try again later'. Deadline propagation. Per-dependency dashboards and alerts on saturation.

**Trade-offs.** Bulkheads waste some capacity (a quiet pool cannot lend threads). Tight timeouts cut off legitimately slow calls. Size from real latency percentiles.

> **Say it in an interview.** A carrier outage is the carrier's fault. A carrier outage that takes down other carriers is ours. I prevent it with a bulkhead per dependency, timeouts on every call, a breaker per carrier and a clean fast failure.

<a id="retry-storm"></a>
### A retry storm turns a blip into an outage

*Runnable.* Break: A dependency gets slower and every client retries. Fix: Retry budget (cap extra load at 10 percent) with backoff.

**What you see.** A downstream gets slow for 30 seconds. After it recovers, the system stays down. Request rate in the logs is 3 times the real user traffic.

**Why it happens.** Each failed call is retried, often by several layers. Three layers with three tries each means up to 27 calls for one user request. The retries add load to a system that is already struggling, which makes more calls fail, which causes more retries. This is positive feedback. Without jitter all clients retry at the same moments and create waves.

**How to confirm it.** Outbound request rate divided by inbound request rate climbing above 1. Spikes at regular intervals. Retry counters. The downstream sees more load during the incident than before it.

**Fix now.** Disable retries or lower them on the hot path. Shed load. Open breakers. Wait for the queue to drain.

**Fix for good.** Retry in one layer only (usually the one closest to the user). Use a retry budget, for example retries may add at most 10 percent to the request rate. Exponential backoff with full jitter. Retry only idempotent and retriable errors (not 4xx). Use idempotency keys for writes. Pair with circuit breakers and deadlines so retries stop when the deadline is gone.

**Trade-offs.** Budgets mean some transient errors reach users. That is the price of stability. Retries are still right for rare, short blips when there is spare capacity.

> **Say it in an interview.** Retries are a loan against capacity. I cap them with a budget, add jitter, retry in one layer, and make writes idempotent. Otherwise they amplify the incident they were meant to hide.

<a id="timeout-budget"></a>
### Timeouts do not line up, so work is done for nobody

**What you see.** Users get errors at 30 seconds, but the backend logs show the work finishing at 45 seconds. Capacity looks full while goodput is low. Duplicate orders appear after retries.

**Why it happens.** Each layer has its own timeout. If the client waits 10 seconds, the gateway 30, the service 60 and the database query has none, the client has long gone while the server is still working. That work is wasted and still uses threads, connections and database time. When the client retries, the old work and the new work both run, which can double-write.

**How to confirm it.** Compare timeouts layer by layer (client, CDN, load balancer, gateway, service, DB). Server-side durations above the client timeout. Requests that complete after the connection closed (499 in nginx).

**Fix now.** Set a database statement timeout and a service timeout lower than the client's.

**Fix for good.** A timeout budget: each downstream timeout is smaller than its caller's remaining time. Propagate a deadline in a header and check it before doing work. Cancel work when the client disconnects. Make writes idempotent with keys so retries are safe.

**Trade-offs.** Tight timeouts will cut off some slow successes. Choose them from latency percentiles, for example just above p99.

> **Say it in an interview.** Timeouts form a chain, and each link must be shorter than the one before it. I propagate deadlines and make work cancellable so the system never does work no one is waiting for.

---

## Queues and async

<a id="queue-lag"></a>
### Queue lag grows and CPU-based HPA does nothing

*Runnable.* Break: Message rate triples. Fix: KEDA: scale consumers on queue lag.

**What you see.** Labels, webhooks or tracking updates arrive late by minutes and then by hours. The queue depth graph climbs. The consumer deployment is not scaling and its CPU is low.

**Why it happens.** Consumers spend most of their time waiting on I/O (database, carrier APIs), so CPU stays low. A CPU-based HPA sees nothing to do. The real signal is the backlog, or lag, which is the number of messages waiting divided by the rate they are consumed. Without scaling on it the consumers never catch up. Past the producer rate the lag grows without limit.

**How to confirm it.** Queue depth and age of the oldest message (SQS ApproximateAgeOfOldestMessage, Kafka consumer group lag). Consumer CPU low. Processing time per message. Produced rate versus consumed rate.

**Fix now.** Scale consumers by hand. Check that the downstream can take the extra load before you do.

**Fix for good.** Use KEDA to scale on queue length or lag (ScaledObject with an SQS, Kafka, RabbitMQ or Prometheus trigger), with min and max replicas and a cooldown. Set the target from the SLO: lag under N seconds. For Kafka remember the partition count caps useful consumers. Add an alert on message age. Protect the downstream with concurrency limits.

**Trade-offs.** Scaling consumers pushes more load to the database and APIs behind them. Cap max replicas and use rate limits. Scale-to-zero saves money and adds a cold-start delay.

> **Say it in an interview.** Scale async workers on lag, not CPU. KEDA turns queue depth into replicas. I choose the target from a freshness SLO, cap the max to protect downstreams, and alert on the age of the oldest message.

<a id="poison-message"></a>
### A poison message blocks a consumer forever

*Runnable.* Break: One malformed message that always fails. Fix: Dead-letter queue after 3 attempts.

**What you see.** The queue grows slowly but steadily, one consumer keeps crashing or looping, and the same message ID appears in the logs again and again.

**Why it happens.** A message that always fails (bad schema, missing record, bug) is retried over and over. With visibility timeouts it goes back to the queue and comes back, using a consumer each time. In ordered or partitioned queues it blocks every message behind it (head-of-line blocking). The capacity of the fleet is reduced by the stuck consumer, so the backlog grows.

**How to confirm it.** Receive count of the same message climbing. Repeated error with the same ID. One partition lagging while others are fine. DLQ is missing or empty while the main queue ages.

**Fix now.** Move the bad message out by hand to a parking queue. Skip the offset for a stuck partition after saving the payload.

**Fix for good.** Dead-letter queue after N attempts (maxReceiveCount) with an alarm on DLQ depth. Retry with backoff before the DLQ. Validate messages at the edge. Keep a redrive tool to replay after a fix. Consumers must be idempotent. Include trace IDs so a message can be followed end to end.

**Trade-offs.** A DLQ can hide data loss if no one looks at it. Make the alarm page a human, and own the redrive.

> **Say it in an interview.** Every queue needs a DLQ, an alarm on it and a redrive path. Poison messages should cost three attempts, not a consumer.

<a id="duplicate-delivery"></a>
### At-least-once delivery creates duplicates

**What you see.** A customer is charged twice, a label is bought twice, or a webhook arrives three times. It happens during deploys and during broker hiccups.

**Why it happens.** Most queues guarantee at-least-once delivery. If a consumer processes a message and crashes before it acknowledges, the message comes back. Network retries and visibility timeouts that are shorter than the processing time do the same. Exactly-once processing across systems is not something you get for free.

**How to confirm it.** Same business key processed twice. Message receive count above one on successful messages. Duplicate rows or ledger entries. Spikes during rollouts and rebalances.

**Fix now.** Reverse duplicates through a finance or ledger correction. Increase the visibility timeout above the processing time.

**Fix for good.** Idempotent consumers: an idempotency key per operation stored with a unique constraint, so a repeat is a no-op. Use the outbox pattern to publish events atomically with the database write. Return the same result for the same key on the API. Heartbeat or extend visibility for long work. Test by killing consumers mid-message.

**Trade-offs.** Idempotency storage needs a retention window and costs a lookup. For payments it is not optional.

> **Say it in an interview.** Assume every message can arrive twice. I design idempotent handlers with keys and unique constraints and use an outbox for atomic publishing.

<a id="no-backpressure"></a>
### No backpressure: the queue fills the disk or the memory

**What you see.** A producer is faster than consumers for hours. The broker runs out of disk or memory, or the oldest messages are hours old and no longer useful.

**Why it happens.** An unbounded queue turns an overload into a delay and then into a crash. Delay has a cost: stale tracking updates or expired rate quotes are worthless. Without a limit the system never says no, so producers never slow down.

**How to confirm it.** Queue depth and age trending up for a long time. Broker disk and memory alarms. Producers never see an error.

**Fix now.** Pause or throttle the producers. Drop or expire messages that are no longer useful. Add consumers if the downstream allows.

**Fix for good.** Bound the queue and push back: block, reject with 429, or drop the lowest priority. Set a TTL on messages that go stale. Separate queues by priority. Rate limit producers. Alert on age, not only depth. Monitor the producer-to-consumer rate ratio.

**Trade-offs.** Rejecting work needs clients that handle it. Dropping messages needs a conscious decision about what may be lost.

> **Say it in an interview.** A queue is a buffer, not a bottomless pit. I bound it, set message TTLs, separate priorities and make sure producers feel backpressure.

---

## Isolation and blast radius

<a id="noisy-tenant"></a>
### A noisy tenant slows everyone down

*Runnable.* Break: One customer sends a huge burst. Fix: Per-tenant rate limits and quotas.

**What you see.** One merchant runs a bulk import. Every other merchant sees timeouts. Support tickets arrive from unrelated accounts at the same time.

**Why it happens.** In a shared pool, whoever sends the most gets the most. Capacity, threads, database connections and queue slots are all first come first served. One tenant can use the whole fleet. This is the noisy neighbour problem and it exists at every layer: pods on a node, tenants in a service, and queries in a database.

**How to confirm it.** Requests per tenant (top-N by count and by latency). One API key or account dominating traffic. Latency rises for everyone as that tenant ramps up.

**Fix now.** Throttle or temporarily block the tenant. Move them to a separate pool.

**Fix for good.** Per-tenant rate limits and concurrency limits (token bucket) at the gateway. Fair queueing so each tenant gets a share. Quotas with clear 429 responses and Retry-After. Separate pools or cells for the largest tenants. Per-tenant cost and usage metrics. Resource quotas and limit ranges per namespace at the cluster level.

**Trade-offs.** Limits need sensible defaults and a way to raise them for legitimate big customers. Dedicated capacity costs more and is simpler to reason about.

> **Say it in an interview.** Shared infrastructure needs fairness. Per-tenant limits, fair queueing and the ability to isolate the big ones. Observability by tenant is what tells you which one is the problem.

<a id="blast-radius"></a>
### Everything shares one control plane, so one mistake hits all of it

**What you see.** A global configuration change, a shared library bump or a bad certificate takes down every region and every customer at once.

**Why it happens.** Shared things have shared fate: one config store, one deploy pipeline, one DNS zone, one database cluster, one account. Teams split the data plane into regions but keep a single global control plane. A change that applies everywhere at once has the whole product as its blast radius.

**How to confirm it.** Map dependencies and ask: what is global? Review incident history for changes that hit everything at once.

**Fix now.** Roll back the global change. Fail over to a region or cell that did not receive it yet.

**Fix for good.** Cell-based architecture: independent copies (cells) each serving a slice of customers, so a failure hits one cell. Stagger every change by cell and region with bake time and automatic rollback. Keep the control plane out of the request path. Separate accounts per environment and per blast radius. Keep a way to operate without the control plane (static stability).

**Trade-offs.** Cells cost more and make cross-customer features and migrations harder. Pick the cell size from the blast radius you can accept.

> **Say it in an interview.** I ask what is shared. I reduce blast radius with cells, staggered rollouts, a data plane that works without the control plane, and separate accounts.

---

## Releases and change

<a id="bad-deploy"></a>
### A bad release goes to everyone at once

*Runnable.* Break: A release fails 40 percent of requests. Fix: Canary release with automatic rollback.

**What you see.** Minutes after a deploy the error rate rises. The change passed tests. Rolling back takes a long time because it is manual.

**Why it happens.** Tests cannot cover production data, traffic shape and dependencies. A full rollout exposes 100 percent of users to the defect before anyone sees the graph. Manual rollback adds minutes of detection and decision. Changes that bundle code, schema and config are hard to roll back.

**How to confirm it.** Error rate and latency by version label. Deploy markers on dashboards. Burn-rate alert fires right after a rollout.

**Fix now.** Roll back first, debug after. Flag the feature off.

**Fix for good.** Canary: send 1 to 5 percent to the new version, compare error rate and latency to the baseline, and promote or roll back automatically (Argo Rollouts, Flagger). Use feature flags so code can ship dark and be turned off in seconds. Make every change backward compatible. Link deploy events to alerts. Keep deploys small and frequent.

**Trade-offs.** Canaries need enough traffic for a signal and good metrics, and they slow the pipeline. A flag adds code paths that must be cleaned up later.

> **Say it in an interview.** The unit of safety is a small, reversible change. Canary with automatic analysis, flags to turn things off in seconds, backward compatible changes, and rollback as the first reaction.

<a id="config-push"></a>
### A config or feature-flag change is a deploy without the safeguards

**What you see.** An outage starts with no code deploy. Someone changed a flag, a rate limit or an environment variable and it applied everywhere instantly.

**Why it happens.** Config often skips the review, the test and the staged rollout that code gets. It propagates in seconds. A typo, an unexpected combination of flags or a limit set too low can be as damaging as a bug. Config systems can also fail closed, taking everything down when they are unreachable.

**How to confirm it.** Audit log of config changes next to incident start time. Diff of the effective configuration between healthy and unhealthy hosts.

**Fix now.** Revert the change from the audit log. Pin to the last known good config.

**Fix for good.** Treat config as code: review, validation (schema and sanity limits), staged rollout and automatic rollback. Show the blast radius before applying. Cache last known good config locally so the service can start when the config service is down. Annotate dashboards with config changes. Clean up old flags.

**Trade-offs.** Slower config changes hurt incident response. Keep a fast path with an audit trail and a second approver for high-risk keys.

> **Say it in an interview.** Config is production code. It needs validation, staged rollout, last-known-good fallback and an audit trail.

---

## Operations

<a id="alert-fatigue"></a>
### Alert fatigue: the page that matters is ignored

**What you see.** On-call gets 50 pages a night, most of them noise. A real incident starts and the page is acknowledged and ignored, or found late in the morning.

**Why it happens.** Alerts on causes (CPU, disk, a single pod) fire constantly and do not map to user pain. People learn to ignore pages. Static thresholds are too tight at peak and too loose at night. Every incident adds a new alert and nobody removes old ones.

**How to confirm it.** Pages per shift, share that needed action, time to acknowledge, repeat offenders. Postmortem notes that say 'the alert fired but we missed it'.

**Fix now.** Silence or downgrade the noisiest alerts. Route low urgency to a channel or a ticket.

**Fix for good.** Page on symptoms tied to SLOs: multi-window burn-rate alerts (fast burn pages, slow burn tickets). Every page must be urgent, actionable and real. Add a runbook link to every alert. Review the pager monthly and delete or fix the noisy ones. Track toil. Use alert grouping and deduplication.

**Trade-offs.** Fewer alerts risks missing a failure mode. Cover causes with dashboards and low-urgency tickets, not pages.

> **Say it in an interview.** I page on user-visible symptoms using burn-rate alerts on SLOs. Everything else is a ticket or a dashboard. Every page needs a runbook, and I review the pager like a product.

<a id="untested-restore"></a>
### Backups exist but the restore has never been tested

**What you see.** After a data corruption or an accidental delete the team discovers the backup is empty, too old, encrypted with a key nobody can use, or takes 14 hours to restore.

**Why it happens.** A backup is only a hypothesis until it is restored. Jobs fail silently, snapshots are in the same account and region as the data, retention is shorter than the time to notice a problem, and the restore path was never timed. Ransomware and bad deletes can reach backups in the same blast radius.

**How to confirm it.** Last successful backup age. Restore test results and duration. Whether backups are copied to a separate account and region with delete protection.

**Fix now.** Take a fresh backup now and copy it out of the blast radius. Start the restore early to learn how long it takes.

**Fix for good.** Automated restore tests (restore to a scratch environment and run checks), measured against RPO and RTO. Cross-account, cross-region copies with immutability (object lock). Point-in-time recovery. Alert on backup age. A written, rehearsed runbook. Include secrets and keys in the plan.

**Trade-offs.** Restore tests cost money and time. Cheaper than finding out during an incident.

> **Say it in an interview.** A backup you have not restored is not a backup. I automate restore tests, copy backups to a separate account with immutability, and know my real RTO.

<a id="secret-rotation"></a>
### A secret rotation breaks production

**What you see.** After a scheduled credential rotation some services fail to authenticate. The new secret is correct but pods are still using the old one.

**Why it happens.** Applications read secrets at start and keep them. A rotation that replaces the value without a rollout leaves old values in memory. Systems with a single credential have a moment where old and new are not both valid. Secrets copied into many places are rotated in only some of them.

**How to confirm it.** Authentication failures start at the rotation time. Pod start time older than the secret version. Inventory shows copies of the secret.

**Fix now.** Roll the affected deployments so they reload. Re-issue the old credential if the provider allows.

**Fix for good.** Dual credentials during rotation (two valid at once). Apps reload secrets without a restart or a rollout is triggered on change (reloader). Keep one source of truth (a secrets manager) with references instead of copies. Rotate often enough to make it routine. Alert on secrets near expiry. Test rotation in staging first.

**Trade-offs.** Dual-valid windows are a small security cost. The alternative is an outage.

> **Say it in an interview.** Rotation is a deploy. Two valid credentials at once, automatic reload, one source of truth, and a regular rehearsal.

<a id="slo-policy"></a>
### The error budget is gone and nobody acts on it

**What you see.** The SLO has been missed for two months. Releases continue as usual. Reliability work is always next quarter.

**Why it happens.** An SLO without a policy is only a dashboard. Teams that are not accountable for the budget will trade it away for features. Leadership sees the number but nothing changes when it is red.

**How to confirm it.** Budget remaining per service per window. History of budget exhaustion versus actions taken.

**Fix now.** Declare the budget policy trigger: freeze risky changes and spend the capacity on the top reliability causes.

**Fix for good.** Write an error budget policy agreed with product and engineering: what happens at 50, 75 and 100 percent burned (review, slow down, freeze except for reliability fixes). Use burn-rate alerts for urgency. Review budget in the weekly ops meeting. Tie postmortem actions to the biggest budget consumers. Use the slo-budget tool to do the maths.

**Trade-offs.** A freeze slows features. That is the intended trade, and it only works when leadership backs it.

> **Say it in an interview.** An SLO is a contract between product and engineering. The policy says what we do when the budget runs out. I make it explicit, agreed in advance, and visible every week.
