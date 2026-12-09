// Teaching notes for every scenario: a beginner explanation, a step-by-step timeline,
// an advanced deep dive and a short glossary. Merged into the catalog in scenarios.js.

export const LEVELS = {
 "hpa-too-slow": {
  "basics": "A service runs as several identical copies called pods. An autoscaler watches load and adds more pods when it rises. Think of a restaurant that only calls extra cooks after the queue is out the door. The cooks arrive in minutes, but the rush hit in seconds. In between, the few cooks you have are swamped and customers see errors.",
  "steps": [
   "Traffic triples within a few seconds at the top of the hour.",
   "The 4 running pods hit 100 percent CPU and requests start to queue.",
   "The autoscaler scrapes metrics about every 15 seconds, so it only notices after a delay.",
   "It asks for more pods, but each step is capped, for example doubling at most per period.",
   "New pods wait for a node, pull the image, start and pass the readiness check, which takes 1 to 3 minutes.",
   "Meanwhile slow requests time out and clients retry, which adds even more load.",
   "Pods finally become Ready one batch at a time and latency falls back to normal.",
   "The replica graph looks like a staircase that was always one step behind."
  ],
  "advanced": "The HPA control loop syncs every 15 seconds by default and computes desired = ceil(current * metric / target). Metrics-server data is itself delayed, and a new pod's CPU is often ignored while it is not yet Ready, which damps the response further. The scale-up path adds node provisioning on top, so look at the gap between the burst start, kube_horizontalpodautoscaler_status_desired_replicas and the first Ready time of the new pods. behavior.scaleUp policies (percent or pods per period) cap the step, so a 3x burst can need several periods. A partial fix is a higher minReplicas only. A fuller fix combines a leading signal such as request rate or queue depth, scheduled pre-scaling for known events, spare node headroom and load shedding for the gap.",
  "terms": [
   [
    "HPA",
    "Horizontal Pod Autoscaler. A Kubernetes control loop that changes the number of pods based on a metric."
   ],
   [
    "Readiness probe",
    "A check that tells Kubernetes a pod is ready to receive traffic."
   ],
   [
    "Leading signal",
    "A metric that moves before the damage, like requests per second, unlike CPU which moves after."
   ],
   [
    "Headroom",
    "Spare capacity kept ready so a burst does not have to wait for new machines."
   ]
  ]
 },
 "no-autoscale": {
  "basics": "Every service can only handle so much work at once, like a shop with a fixed number of checkout lanes. When customers arrive faster than the lanes can serve them, the line grows without limit. Here a marketing email sent three times the normal traffic to a fixed set of pods. The service did not slow down a little. It stopped answering in time at all, until someone added pods by hand.",
  "steps": [
   "A marketing email goes out and traffic rises to about 3 times normal.",
   "Each pod was sized for the normal load, so utilisation passes 70 to 80 percent.",
   "Queueing delay climbs steeply and p99 latency grows from milliseconds to seconds.",
   "Above 100 percent utilisation the queue never drains and each request waits longer than its timeout.",
   "Almost every request now times out and the load balancer shows 504 errors.",
   "Someone notices the alerts, often 10 or more minutes later, and runs kubectl scale.",
   "New pods start and the queue drains, and latency returns to normal."
  ],
  "advanced": "Queueing theory says wait time grows roughly like 1 / (1 - utilisation), so the knee sits well below 100 percent. Find the real per-pod limit with a load test, then alert near 70 percent of it on in-flight requests, not only CPU. HPA percentages are computed against resource requests, so dishonest requests make the autoscaler scale too late or too early. Always set maxReplicas and alert when it is reached, otherwise a hot loop can scale itself into a large bill. A partial fix is adding an HPA with the default CPU target. A good fix also covers burst speed, downstream limits and what happens when max is hit.",
  "terms": [
   [
    "Utilisation",
    "The share of a resource that is busy. 100 percent means no spare room at all."
   ],
   [
    "p99 latency",
    "The time within which 99 out of 100 requests finish. It shows the slow tail."
   ],
   [
    "Resource request",
    "The amount of CPU or memory a pod tells Kubernetes it needs, used for scheduling and autoscaling math."
   ]
  ]
 },
 "overload-collapse": {
  "basics": "When a service gets more work than it can handle, a healthy one serves what it can and says no to the rest. A collapsing one tries to serve everybody and ends up serving nobody. Picture a waiter who takes every order and delivers all of them cold, after the guests have left. The kitchen is busy all the time but no one eats. Turning some customers away early keeps the rest fed.",
  "steps": [
   "Traffic rises to 3 times what the service can handle.",
   "The service accepts every request and puts it in a long queue.",
   "Requests wait longer than the client timeout, so clients give up.",
   "The server still processes those abandoned requests, so the work is wasted.",
   "Clients retry, which adds more load on top of the original spike.",
   "Pods show 100 percent CPU but almost no successful responses, so useful throughput drops near zero.",
   "Even after the spike ends the retries keep the system saturated, so it stays down until load is shed."
  ],
  "advanced": "This is a metastable failure. A trigger such as a spike pushes the system into a state where a sustaining feedback loop, here wasted work plus retries, keeps it there after the trigger is gone. The signature is goodput falling as offered load rises. Look at server-side latency versus client timeout, in-flight requests, queue time and the ratio of outbound to inbound request rate. Use a concurrency limit per pod, a short bounded queue (prefer LIFO or drop-oldest so you serve requests that still matter), priority classes and deadline checks before starting work. Autoscaling alone is a partial fix because the collapse can happen faster than scale-up and the new pods inherit the retry flood.",
  "terms": [
   [
    "Goodput",
    "The rate of useful, successful work, as opposed to the total requests handled."
   ],
   [
    "Load shedding",
    "Deliberately rejecting some requests so the rest can be served well."
   ],
   [
    "Metastable failure",
    "A failure that keeps going by itself after the original trigger has ended."
   ],
   [
    "Admission control",
    "Rules in the service that decide which requests to accept or refuse at the door."
   ]
  ]
 },
 "oom-killed": {
  "basics": "Each pod is given a memory limit, like a bag that can only hold so much. If the program tries to put more in, the operating system kills it without warning. Kubernetes then restarts the pod, and it fills up and dies again. If all pods fill up at the same speed they die close together, and the service loses capacity just when traffic is high.",
  "steps": [
   "A release or a traffic peak makes each pod use more memory over time.",
   "Memory use climbs toward the container limit in a sawtooth pattern after each restart.",
   "One pod crosses the limit and the kernel kills it with exit code 137.",
   "Kubernetes restarts the pod, and its in-flight requests fail.",
   "The other pods leak at the same rate, so they die minutes later, often close together.",
   "Fewer pods carry the same load, so the rest use more memory and die faster.",
   "Restart counts climb and the restarts back off, so capacity is low for long stretches.",
   "Someone raises the limit or rolls back and the loop stops."
  ],
  "advanced": "The limit is enforced by the cgroup memory controller, and the kill shows as Reason OOMKilled with exit code 137 in the last container state. Watch container_memory_working_set_bytes against the limit, since that is the value the kernel acts on, not just RSS. For managed runtimes the heap is only part of the footprint, so leave room for native memory, thread stacks and buffers, and size the heap to roughly 70 to 75 percent of the limit. Requests below limits let nodes overcommit, which can cause node-level eviction instead of a clean per-container kill. A bigger limit is only a partial fix. A good fix finds the growth with a heap profile, bounds caches and payload sizes, and uses a canary so a leak appears on a few pods first.",
  "terms": [
   [
    "OOMKilled",
    "A pod state meaning the kernel killed the process for using more memory than its limit."
   ],
   [
    "Working set",
    "The memory a process actively uses and that cannot be easily reclaimed."
   ],
   [
    "Cgroup",
    "A Linux feature that limits and measures resources for a group of processes, such as a container."
   ],
   [
    "Canary",
    "A small first slice of a rollout used to catch problems before everyone gets the change."
   ]
  ]
 },
 "cpu-throttling": {
  "basics": "A CPU limit gives a container a small time allowance in every tenth of a second. If the program uses its allowance early, it is frozen until the next tenth begins. Imagine being allowed to talk for a few seconds every minute and then having to stay silent. Average CPU can look low because the freezes are short, yet users feel every one as a delay.",
  "steps": [
   "A container has a CPU limit of 1 core, which means 100 ms of CPU time per 100 ms period.",
   "A burst of work arrives and several threads run at once.",
   "The threads use up the whole quota in the first 20 to 30 ms of the period.",
   "The kernel freezes every thread in the container for the rest of that period.",
   "Requests in flight wait up to 70 to 80 ms extra, so p99 latency jumps in steps.",
   "The CPU graph averaged over a minute still shows around 40 percent, so nothing looks wrong.",
   "Moving to a bigger node changes nothing, because the limit is still the limit.",
   "Raising or removing the limit makes the spikes disappear."
  ],
  "advanced": "The CFS bandwidth controller gives each cgroup a quota per period, with 100 ms as the common default. Parallel threads drain the quota faster than wall time, so a multi-threaded runtime with garbage collection bursts is hit hardest. Check the ratio container_cpu_cfs_throttled_periods_total over container_cpu_cfs_periods_total, and also container_cpu_cfs_throttled_seconds_total. Requests, not limits, drive scheduling and the CPU share under contention, so dropping the limit keeps fairness while removing the hard cap. Also size thread pools and runtime settings to the real CPU count, because runtimes may see the node's cores and start too many threads. Using the static CPU manager policy with whole-core Guaranteed pods is the strongest option for latency-critical pods.",
  "terms": [
   [
    "CPU limit",
    "A hard cap on CPU time a container may use in each period."
   ],
   [
    "CFS quota",
    "The Linux scheduler setting that enforces a CPU limit in short time windows."
   ],
   [
    "Throttling",
    "Being forced to pause because a limit has been reached."
   ],
   [
    "CPU request",
    "The share of CPU a pod is promised and the number the scheduler uses to place it."
   ]
  ]
 },
 "pods-pending": {
  "basics": "Autoscaling adds pods, but pods need somewhere to run. If the cluster has no free machines, no free network addresses or hits a quota, the new pods wait in a Pending state. It is like a hotel that wants to host more guests but has no free rooms and cannot build new ones. The autoscaler keeps asking for more pods and nothing happens, while users still suffer.",
  "steps": [
   "Load rises and the autoscaler asks for 20 pods but only 8 are running.",
   "The scheduler cannot place the new pods, so they stay Pending.",
   "The node autoscaler tries to add machines but the cloud returns a capacity or quota error for that instance type.",
   "Or the subnet has no free IP addresses, so a pod cannot get a network address.",
   "Meanwhile the 8 running pods stay overloaded and latency stays bad.",
   "Someone reads the pod events and finds the real blocker, such as Insufficient cpu or a quota error.",
   "They free room by removing low-priority workloads or widen the node pool, and the pods start.",
   "After that the service catches up with the load."
  ],
  "advanced": "kubectl describe pod and its events name the blocker, for example Insufficient cpu, node affinity, topology spread or a failed IP assignment. Also read the node autoscaler logs and the cloud capacity or quota errors, since a single instance type or zone is a common choke point. With a VPC CNI each pod can take a real subnet IP, so subnet free-IP count and prefix delegation limits matter. Priority classes with preemption let critical pods evict batch pods, but preemption does not help when the cause is a quota. A good fix diversifies instance types and zones, plans IP space, alerts at about 80 percent of quotas and runs a scale-to-max test before the real event.",
  "terms": [
   [
    "Pending",
    "A pod state meaning it was accepted but not yet placed on a node."
   ],
   [
    "Quota",
    "A cap on how many of a resource you may use, set by the cloud provider or the cluster admin."
   ],
   [
    "Preemption",
    "Evicting lower-priority pods to make room for higher-priority ones."
   ],
   [
    "Node pool",
    "A group of machines of similar type that the cluster can scale up or down."
   ]
  ]
 },
 "dns-amplification": {
  "basics": "DNS is the phone book that turns a name like a website address into a number the computer can call. In Kubernetes every pod asks a small DNS service for this. By default a pod tries several wrong versions of a name before the right one, so each lookup becomes five or six. When many pods do this at once, the DNS service gets overloaded and everything that needs a name starts to pause or fail.",
  "steps": [
   "Traffic rises or a release stops reusing connections, so apps look up names far more often.",
   "Each lookup of an external name is tried with several internal suffixes first because of the ndots setting.",
   "Each attempt is also done twice, for IPv4 and for IPv6, so one lookup becomes 10 or more queries.",
   "The DNS pods get busy and begin to drop or delay answers.",
   "A dropped UDP packet is retried after 5 seconds, so users see delays of exactly 5 seconds.",
   "Some queries fail completely with could not resolve host.",
   "Many unrelated services show errors at the same moment, while their CPU looks fine.",
   "Scaling DNS up or adding a local cache brings the lookups back under control."
  ],
  "advanced": "With ndots:5 any name with fewer than five dots walks the search list first, so each external lookup produces several NXDOMAIN answers and the CoreDNS request rate multiplies. The classic 5 second stall comes from a conntrack race that drops one of the parallel A and AAAA queries, so look at node conntrack insert_failed and drop counters. In CoreDNS watch coredns_dns_requests_total, response codes, request duration, cache hits and forward latency. NodeLocal DNSCache cuts load and avoids conntrack for DNS, and fully qualified names or a lower ndots reduce the multiplication at the source. Scaling CoreDNS alone is only a partial fix, because the multiplier and the missing client cache remain.",
  "terms": [
   [
    "CoreDNS",
    "The DNS server that runs inside a Kubernetes cluster and answers name lookups for pods."
   ],
   [
    "ndots",
    "A resolver setting that decides how many dots a name needs before it is tried as is, not with search suffixes."
   ],
   [
    "NXDOMAIN",
    "A DNS answer meaning the name does not exist."
   ],
   [
    "conntrack",
    "A Linux table that tracks network connections and can drop packets when it is full or racing."
   ]
  ]
 },
 "nat-exhaustion": {
  "basics": "When a server calls an outside service, each call uses a numbered slot called a port, and there are only about 55,000 of them per destination. A closed call keeps its slot for about a minute before it can be reused. If the app opens a new connection for every request, it runs out of slots quickly. New calls then fail, even though the outside service is perfectly healthy.",
  "steps": [
   "Traffic to one external API rises and the app opens a new connection for every request.",
   "Each connection takes one source port on the shared outbound address.",
   "Closed connections stay in TIME_WAIT for about 60 seconds, so ports are not freed quickly.",
   "At a few hundred to a thousand new connections per second to the same destination, all ports are in use.",
   "The NAT gateway starts dropping new connections and counts allocation errors.",
   "Calls to that one destination fail with connect timeouts while other destinations still work.",
   "The outside provider sees nothing wrong, because the packets never reached them.",
   "Adding addresses or reusing connections frees ports and the errors stop."
  ],
  "advanced": "A connection is identified by source IP, source port, destination IP and destination port, so the port budget applies per destination tuple. A NAT gateway has a fixed number of simultaneous connections per unique destination for each public address, and failures show as ErrorPortAllocation along with dropped packets in its metrics. On the host side, check ss -s for TIME_WAIT counts and the ephemeral port range. The best fix is fewer new connections through keep-alive and pooling, and HTTP/2 multiplexing where it is supported. More egress addresses raise the budget but do not remove the cause. Remember pool limits per destination, so one client cannot starve others, and bypass NAT for cloud services through private endpoints.",
  "terms": [
   [
    "Ephemeral port",
    "A short-lived port number the system picks for the client side of an outgoing connection."
   ],
   [
    "NAT gateway",
    "A device that lets private machines reach the internet through shared public addresses."
   ],
   [
    "TIME_WAIT",
    "A state where a closed connection is held for a while so late packets do not mix with new ones."
   ],
   [
    "Connection pool",
    "A set of open connections that are reused instead of opening a new one each time."
   ]
  ]
 },
 "az-loss": {
  "basics": "A cloud region is split into several availability zones, which are separate buildings with their own power and network. Spreading a service across them means one building failing should not stop it. But if the remaining zones are already nearly full, they cannot take over the lost zone's work. It is like three bridges sharing traffic. If one closes and the other two were already packed, everyone is stuck.",
  "steps": [
   "One zone loses power or network, so its machines and pods disappear at once.",
   "Load balancers mark the targets in that zone as unhealthy and send everything to the others.",
   "The surviving pods now carry 100 percent of the load with only 2/3 of the capacity, if there were three zones.",
   "Utilisation goes past 100 percent and latency and errors rise.",
   "If the database primary or a NAT gateway was in the lost zone, those paths fail too.",
   "Autoscaling tries to add pods but may be limited by quotas, and cross-zone traffic spikes.",
   "Operators move traffic away from the bad zone, scale up and fail the database over.",
   "When the zone returns, capacity is rebalanced and costs from the extra traffic show up later."
  ],
  "advanced": "The rule is utilisation at most (N-1)/N when you must survive the loss of one of N zones, so about 66 percent for three zones, and lower is safer for burst room. Spread pods with topologySpreadConstraints and zone-aware autoscaling, and keep one NAT gateway per zone so egress does not depend on a single zone. Watch healthy host count per zone, per-zone latency and errors, and database role changes. Managed zonal shift or removing a zone's targets is the fast mitigation, but it only works if the other zones have the room. Rehearse the evacuation, because untested failover paths often hide a hardcoded zone, a pinned volume or a single-zone dependency.",
  "terms": [
   [
    "Availability zone",
    "An isolated data centre group inside a region with separate power and networking."
   ],
   [
    "N+1",
    "Having one extra unit of capacity beyond what normal load needs."
   ],
   [
    "topologySpreadConstraints",
    "A Kubernetes setting that spreads pods evenly across zones or nodes."
   ],
   [
    "Zonal shift",
    "Moving traffic away from one zone."
   ]
  ]
 },
 "lb-draining": {
  "basics": "When a new version is rolled out, old pods are shut down and replaced. The load balancer is the traffic cop that sends users to pods, and it learns about a shutdown a few seconds late. If the pod exits at once, the cop keeps sending users to a pod that is gone, and they see errors. Graceful draining means the pod keeps working a little while after it is told to stop.",
  "steps": [
   "A rollout starts and Kubernetes picks an old pod to stop.",
   "It removes the pod from the endpoints list and sends SIGTERM at about the same time.",
   "The app exits immediately on SIGTERM and drops its open connections.",
   "The load balancer and proxies still route new requests to that pod for a few more seconds.",
   "Those requests fail with 502 or 503 and users see errors.",
   "In the other direction, a new pod may get traffic before it is truly ready, because its readiness check only tests the port.",
   "Idle timeout mismatches add random connection resets on reused connections.",
   "The rollout reports success, but each deploy leaves a short burst of errors."
  ],
  "advanced": "Endpoint removal and SIGTERM are not ordered, and the data plane (load balancer targets, ingress, kube-proxy rules) converges after a delay. A preStop sleep gives the data plane time to stop sending traffic, then the app should keep serving, fail its readiness, finish in-flight requests and exit within terminationGracePeriodSeconds, which has to be longer than the longest request plus the preStop. Set the load balancer deregistration delay to match. Align idle timeouts so the upstream-facing side closes last, meaning the app timeout is longer than the load balancer timeout. The partial fix is a preStop sleep alone. A good fix adds honest readiness, a graceful shutdown handler and a rollout test that sends steady traffic and fails on any error.",
  "terms": [
   [
    "SIGTERM",
    "A signal asking a process to shut down cleanly."
   ],
   [
    "preStop hook",
    "A command Kubernetes runs before it sends SIGTERM, often used to wait a few seconds."
   ],
   [
    "Connection draining",
    "Letting existing requests finish before a server is removed."
   ],
   [
    "Idle timeout",
    "How long a connection can sit unused before it is closed."
   ]
  ]
 },
 "tls-expiry": {
  "basics": "A TLS certificate is a digital ID card that lets browsers and services trust a server, and it has an end date. When the date passes, clients refuse to connect and show certificate errors. It is like a passport that expires without anyone noticing. Nothing was deployed and nothing was broken the day before, but every client fails at the same moment.",
  "steps": [
   "A certificate reaches its end date at midnight UTC.",
   "Clients that check the date start rejecting the connection.",
   "Every client fails at once, with errors such as certificate has expired.",
   "Dashboards show a sudden drop to near zero for that service, though servers are healthy.",
   "On-call finds that no deploy happened and the cause is the certificate.",
   "They issue a new certificate and install it.",
   "Pods that cached the old one still serve it, so they need a restart or reload.",
   "After that clients connect again and the team adds expiry alerts."
  ],
  "advanced": "Renewal automation can fail silently. A DNS challenge may not complete, an issuer rate limit may apply, an ingress change may break the HTTP challenge, or a renewed secret may never be reloaded by the process. Probe the certificate actually served by each endpoint, not only the one in the secret store, and alert on days to expiry at several steps such as 30, 14 and 7. Include internal mTLS certificates, intermediate CAs and client certificates in the inventory, since these are easy to forget. A partial fix is a longer calendar reminder. A good fix is automated issuance, monitored expiry, tested reload and a break-glass manual path.",
  "terms": [
   [
    "TLS certificate",
    "A signed file that proves a server's identity and enables encrypted connections."
   ],
   [
    "ACME",
    "A protocol that lets software request and renew certificates automatically."
   ],
   [
    "mTLS",
    "Mutual TLS, where both sides present a certificate."
   ],
   [
    "Intermediate CA",
    "A certificate between the server certificate and the trusted root, which must also be valid."
   ]
  ]
 },
 "db-failover": {
  "basics": "Many systems write all changes to one main database called the primary, with copies called replicas. If the primary dies, nothing can be written until a replica takes over. Think of a single cashier. If they leave, no sales can be made until someone else sits down. The time it takes to notice and switch is the outage window.",
  "steps": [
   "The primary database node or its zone fails.",
   "Writes start failing and any read that misses the cache fails too.",
   "The health check needs several intervals to decide the primary is really gone.",
   "A replica is promoted to be the new primary.",
   "The endpoint or DNS record is pointed at the new primary, but clients may cache the old address.",
   "App connection pools still hold dead connections and keep failing until they reconnect.",
   "In-flight transactions are lost and some clients retry writes in unsafe ways.",
   "After 1 to 3 minutes with automation, or much longer by hand, error rates return to normal."
  ],
  "advanced": "State your RPO (how much data you can lose) and RTO (how long you can be down) and measure them in drills. Managed failover typically takes tens of seconds to a couple of minutes, covering detection, promotion and DNS propagation, and clients need low DNS caching and connection retries with backoff to benefit. Asynchronous replication can lose the last committed transactions, while synchronous replication reduces that at a latency cost. Fencing the old primary is essential to avoid split brain. Retried writes must be idempotent, and during the window it is better to degrade, for example serve cached reads, than to fall over. A partial fix is automatic failover with clients that never reconnect.",
  "terms": [
   [
    "Primary",
    "The database node that accepts writes."
   ],
   [
    "Replica",
    "A copy of the database that follows the primary and can be promoted."
   ],
   [
    "RPO and RTO",
    "Recovery point objective is how much data loss is acceptable. Recovery time objective is how long the outage may last."
   ],
   [
    "Split brain",
    "A bad state where two nodes both think they are the primary."
   ]
  ]
 },
 "db-connections": {
  "basics": "A database can only keep a limited number of connections open at once, like a phone line with a fixed number of calls. Each app pod keeps a handful of those connections ready. When autoscaling adds pods, the number of connections grows with them. At some point the database refuses new ones, so adding pods to help actually makes things worse.",
  "steps": [
   "Traffic rises and the autoscaler adds pods.",
   "Each new pod opens its own pool of, for example, 10 connections.",
   "Going from 10 to 30 pods raises connections from 100 to 300.",
   "The database reaches its max_connections limit, though its CPU is still low.",
   "New connections are refused with too many connections or reserved slot errors.",
   "The new pods cannot serve requests, and old pods may fail when they try to open more.",
   "More errors cause retries and a restart loop of pods that keep asking for connections.",
   "Lowering the pool size, capping max pods or adding a pooler brings the connection count down."
  ],
  "advanced": "Total connections equals replicas times pool size times processes per pod, and this must stay under max_connections minus reserved slots. Postgres uses a process and real memory per connection, so raising the limit is not free. A pooler in transaction mode such as PgBouncer lets thousands of client connections share a few dozen server connections, but it breaks session features like session-level prepared statements, advisory locks and SET. Set a max connection lifetime and timeouts. A partial fix is a bigger max_connections. A good fix budgets connections from the database side and decouples app scale from database load.",
  "terms": [
   [
    "Connection pool",
    "A set of reusable open database connections inside the app."
   ],
   [
    "max_connections",
    "The database setting that caps how many clients can connect at once."
   ],
   [
    "PgBouncer",
    "A lightweight pooler that sits between apps and Postgres and shares connections."
   ],
   [
    "Transaction pooling",
    "A pooling mode that assigns a server connection only for the length of one transaction."
   ]
  ]
 },
 "slow-query": {
  "basics": "A database answers questions called queries. A query without a helpful index has to read the whole table, like finding a name by reading every page of a phone book. One such query can use up the database's time and memory. Other queries then wait behind it, and soon the whole app slows down, even parts that never use the slow query.",
  "steps": [
   "A new release adds a query on a large table that has no useful index.",
   "The query reads the whole table and uses most of the CPU and disk reads.",
   "Other queries wait longer, so each connection is busy for longer.",
   "The connection pool fills up and app requests start to wait for a free connection.",
   "Every endpoint slows down, including ones that do not use the new feature.",
   "Rolling back the app does not help at first, because the slow queries already running keep going.",
   "Someone finds the query in the top SQL view and terminates the sessions.",
   "An index is added concurrently, or the feature is turned off, and load returns to normal."
  ],
  "advanced": "Use pg_stat_statements ordered by total time to find the offender, and EXPLAIN (ANALYZE, BUFFERS) to confirm a sequential scan or a bad join plan on production-sized data. Plans can flip when statistics change, so a query that was fine on staging can fall over later. Also look at wait events for lock and IO and at the age of active queries. CREATE INDEX CONCURRENTLY avoids blocking writes but takes longer and can leave an invalid index if it fails. Set statement_timeout and idle_in_transaction_session_timeout for the app role and use different values for batch roles. A partial fix is a rollback only, since the running sessions must also be stopped.",
  "terms": [
   [
    "Index",
    "A data structure that lets the database find rows without reading the whole table."
   ],
   [
    "Seq Scan",
    "A plan step that reads every row of a table."
   ],
   [
    "EXPLAIN",
    "A command that shows how the database plans to run a query."
   ],
   [
    "statement_timeout",
    "A setting that cancels any query running longer than a set time."
   ]
  ]
 },
 "replica-lag": {
  "basics": "To handle more reads, many systems keep copies of the database called replicas that follow the main one. The copy is always a little behind, like a notice board updated after the real record. Usually the delay is tiny, but under heavy writes it can grow to minutes. A user saves something, the next page reads from a copy that is behind, and it looks like the data is gone.",
  "steps": [
   "A merchant saves a new shipment and the write goes to the primary.",
   "A batch job is also writing heavily, so the replica falls behind.",
   "The replica applies changes seconds or minutes after the primary.",
   "The next page load reads from the replica and the shipment is not there yet.",
   "The user sees not found, refreshes and it appears a few seconds later.",
   "Reports built from the replica show old numbers and support tickets pile up.",
   "If the primary failed now, the promoted replica would be missing recent writes.",
   "Pausing the batch job or routing reads to the primary brings things back in line."
  ],
  "advanced": "Monitor replication lag in seconds and bytes, for example the replica lag metric and pg_stat_replication write, flush and replay lag. Causes include long transactions on the replica that conflict with replay, large batch updates, undersized replicas and network limits. Read-your-writes can be restored by sending a user's reads to the primary for a short time after a write, by passing a version or position token, or by session stickiness. Bulk writes should be throttled in small batches. Decide per read what may be stale and document it for product teams. A partial fix is reading everything from the primary, which loses the benefit of replicas.",
  "terms": [
   [
    "Replication lag",
    "How far a replica is behind the primary."
   ],
   [
    "Eventual consistency",
    "A promise that all copies will match after a delay, not at once."
   ],
   [
    "Read-your-writes",
    "A guarantee that a user sees their own recent changes."
   ]
  ]
 },
 "migration-lock": {
  "basics": "A schema migration changes the shape of a database table, such as adding a column. Some changes need to lock the whole table for a moment, so nobody else can read or write it. If another long query is still running, the change waits, and all new queries line up behind it. A change that should take one second can freeze the app, like a single car stopping at a one-lane bridge.",
  "steps": [
   "A deploy starts a migration that needs an exclusive lock on a busy table.",
   "A long transaction is still open on that table, so the migration has to wait for it.",
   "While waiting, the migration holds its place in the lock queue.",
   "New queries on that table queue behind the waiting migration.",
   "Requests pile up, connections fill and the app starts to time out.",
   "Dashboards show many sessions waiting on a lock and a growing queue.",
   "Someone cancels the migration or kills the blocking transaction.",
   "The queue drains and the team redesigns the change to be lock-safe."
  ],
  "advanced": "Look at pg_stat_activity with wait_event_type Lock and pg_blocking_pids to find the blocker, and pg_locks for the lock modes. The key gotcha is that a waiting ACCESS EXCLUSIVE request blocks all later requests, even simple reads, so setting lock_timeout and retrying is safer than waiting. Use CREATE INDEX CONCURRENTLY, add foreign keys as NOT VALID and validate later, and add a nullable column then backfill in small batches. Separate migrations from the app rollout and keep them backward compatible with the previous code version. A partial fix is a quiet window only, which fails again whenever a long transaction appears.",
  "terms": [
   [
    "Schema migration",
    "A change to the structure of database tables."
   ],
   [
    "Exclusive lock",
    "A lock that blocks all other access to a table while it is held."
   ],
   [
    "lock_timeout",
    "A setting that makes a statement give up if it cannot get a lock quickly."
   ],
   [
    "Expand and contract",
    "A pattern that adds the new structure first, moves code over, then removes the old structure later."
   ]
  ]
 },
 "cache-stampede": {
  "basics": "A cache keeps answers close by so the database does not have to work them out each time. If the cache is emptied or many entries expire together, every request goes to the database at once. Many of them ask the same question. It is like a library that loses its shelf of popular books and all readers walk to the archive at the same time.",
  "steps": [
   "A cache node restarts or a batch of keys with the same lifetime expires together.",
   "Every request is now a cache miss and goes to the database.",
   "Many requests ask for the same popular key and each one computes the value separately.",
   "Database load jumps several times above normal and its latency rises.",
   "Slower refills mean more requests pile up for the same keys.",
   "Latency rises everywhere and some requests time out.",
   "If the database survives, the cache slowly warms and hit rate recovers.",
   "If it does not survive, the whole app goes down until load is cut."
  ],
  "advanced": "Watch cache hit ratio, database queries per second and the number of identical concurrent queries. Request coalescing (single flight) makes one request fetch while the others wait, stale-while-revalidate serves the old value during refresh, and random jitter on TTLs prevents synchronized expiry. Warm the hottest keys before shifting traffic to a fresh cache. Across many nodes, single flight needs a shared lock or a lease, otherwise each node still sends one request. A partial fix is jitter only. A good fix also protects the database with a concurrency limit, and tests with a cold cache on purpose.",
  "terms": [
   [
    "Cache hit ratio",
    "The share of requests answered from the cache."
   ],
   [
    "TTL",
    "Time to live. How long a cached value is kept before it expires."
   ],
   [
    "Single flight",
    "Letting only one request fetch a missing value while others wait for it."
   ],
   [
    "Thundering herd",
    "Many clients acting at the same moment and overloading something."
   ]
  ]
 },
 "cache-hard-dependency": {
  "basics": "A cache is meant to be an extra speed-up. If the code treats a cache error as a fatal error, a slow or dead cache stops the whole service, even though the real data is safe in the database. Another problem is a hot key, one very popular item that always lands on the same cache server. Adding more servers does not help, because that one item still lives on a single server.",
  "steps": [
   "A cache node becomes slow or goes down.",
   "The app waits on the cache with a timeout longer than the database call it was meant to save.",
   "Threads pile up waiting for the cache and requests start to time out.",
   "Cache errors are returned to users as request errors, so the API fails.",
   "Meanwhile one very popular key keeps one shard at 100 percent CPU while others sit idle.",
   "Large values and slow commands block that single-threaded server further.",
   "Operators bypass the cache or add a local copy and the API recovers."
  ],
  "advanced": "Fail open. Give cache calls a timeout of tens of milliseconds, wrap them in a circuit breaker and let the request continue to the source on error. Redis executes commands on one thread per shard, so one slow command such as KEYS or a huge hash blocks everything on that shard, which shows in the slowlog and latency monitoring. Find hot keys with per-key command stats or sampling, then replicate them with key suffixes or hold a short in-process copy. Note that failing open moves load to the database, so combine it with stampede protection. A partial fix is more shards, which does not spread a single hot key.",
  "terms": [
   [
    "Hard dependency",
    "Something the service cannot work without."
   ],
   [
    "Fail open",
    "Continue without the failed helper instead of returning an error."
   ],
   [
    "Hot key",
    "A single key that gets far more traffic than others."
   ],
   [
    "Circuit breaker",
    "A switch that stops calling a failing service for a while."
   ]
  ]
 },
 "thread-exhaustion": {
  "basics": "A server handles requests with a fixed set of workers called threads. If one outside service becomes slow, the workers that call it are stuck waiting. Soon all workers are waiting, and requests that never use that service have no worker to run on. It is like a shop where every cashier is stuck on the phone with one slow supplier, so no customer can be served.",
  "steps": [
   "One carrier API becomes slow, not down.",
   "A call that took 150 ms now takes 10 seconds.",
   "Each such call holds a thread about 65 times longer.",
   "The shared thread pool fills with threads waiting on that carrier.",
   "Requests for other carriers, and requests that call no carrier, wait for a free thread.",
   "CPU stays low because threads are blocked on network reads, so pods look idle.",
   "Latency rises across the whole API and timeouts appear.",
   "Opening a circuit breaker or lowering timeouts frees threads and the other carriers recover."
  ],
  "advanced": "Little's law says concurrency equals arrival rate times time in system, so a 65-fold latency increase needs about 65 times the threads for the same rate, and a bounded pool saturates quickly. Evidence is a pool at max active count with a growing queue, low CPU, high latency, and thread dumps with most threads in a socket read to the same host. Bulkheads give each dependency its own bounded pool or semaphore. Timeouts must be shorter than the caller's deadline, and a breaker per dependency should fail fast with a clear error. Async I/O helps but does not remove the need for limits. A partial fix is a lower global timeout without bulkheads.",
  "terms": [
   [
    "Thread pool",
    "A fixed group of workers that handle requests."
   ],
   [
    "Bulkhead",
    "A separate limited pool of resources per dependency, so one failure cannot use everything."
   ],
   [
    "Circuit breaker",
    "A switch that stops calls to a failing dependency and fails fast instead."
   ],
   [
    "Little's law",
    "A rule that the number of items in a system equals arrival rate times the time each stays."
   ]
  ]
 },
 "retry-storm": {
  "basics": "When a call fails, programs often try again. A few retries can hide a short glitch. But if the service is already struggling, every retry adds work to it, which makes more calls fail, which causes more retries. It is like many people redialling a busy phone line, which keeps the line busy. A 30 second slowdown can turn into a long outage.",
  "steps": [
   "A downstream service becomes slow for about 30 seconds.",
   "Calls to it time out and each layer retries up to 3 times.",
   "With three layers, one user request can turn into up to 27 calls.",
   "Load on the struggling service rises to several times normal.",
   "More calls fail, which causes even more retries.",
   "All clients retry at the same moments, which creates waves of load.",
   "The slowdown ends, but the retry traffic keeps the service saturated.",
   "Operators disable retries and shed load, and only then does the system recover."
  ],
  "advanced": "Retries multiply across layers, so total attempts equal the product of the attempts at each layer. Track the ratio of outbound to inbound requests and the retry counters, and a downstream that sees more load during the incident than before is a strong sign. Fixes are a retry at one layer only, a retry budget that caps retries to a share of the request rate, exponential backoff with full jitter, retries for idempotent and retriable errors only, and a deadline so retries stop when the caller has given up. Pair this with circuit breakers. A partial fix is jitter only, since the amplification from stacked layers remains.",
  "terms": [
   [
    "Retry budget",
    "A cap on how much extra traffic retries may add."
   ],
   [
    "Backoff",
    "Waiting longer between each retry."
   ],
   [
    "Jitter",
    "Random variation in wait time so clients do not retry together."
   ],
   [
    "Idempotent",
    "Safe to repeat. Doing it twice has the same result as doing it once."
   ]
  ]
 },
 "timeout-budget": {
  "basics": "A timeout is how long a program waits before giving up. In a chain of services, each step has its own timeout. If the outer step gives up after 30 seconds but the inner step keeps working for 45, the work is done for nobody. It is like cooking a meal after the guest has left. That wasted work still uses up capacity and may cause duplicates when the client tries again.",
  "steps": [
   "A request enters a chain of client, gateway, service and database, each with its own timeout.",
   "The database is slow and the query has no timeout at all.",
   "The client gives up after 30 seconds and shows an error.",
   "The service keeps working and finishes at 45 seconds, for nobody.",
   "That wasted work holds threads, connections and database time.",
   "The client retries and now the old and new requests both run.",
   "A write may happen twice, which creates duplicates.",
   "Capacity looks full while goodput is low, until timeouts are lined up."
  ],
  "advanced": "Each downstream timeout must be smaller than its caller's remaining time, so build a budget from the outside in. Propagate a deadline in a header, check it before starting work and cancel when the client disconnects. Compare timeouts layer by layer and look at server-side durations that exceed the client timeout. Choose timeouts from latency percentiles, for example just above p99. A partial fix is lowering one timeout without checking the rest of the chain.",
  "terms": [
   [
    "Timeout",
    "The longest time a caller will wait before giving up."
   ],
   [
    "Deadline propagation",
    "Passing the time limit down to every service in a call chain."
   ],
   [
    "Goodput",
    "The rate of useful work that still reaches a waiting caller."
   ],
   [
    "Idempotency key",
    "A unique ID that lets a server recognise and ignore a repeated request."
   ]
  ]
 },
 "queue-lag": {
  "basics": "A queue holds jobs until workers pick them up. If jobs arrive faster than workers finish them, the line grows and jobs are delayed by minutes and then hours. Autoscaling on CPU does not notice, because workers spend most of their time waiting on other services, not computing. It is like a checkout where the cashiers look relaxed while the queue goes out the door.",
  "steps": [
   "The rate of incoming messages becomes higher than the workers can process.",
   "Workers spend their time waiting on databases and APIs, so CPU stays low.",
   "The CPU-based autoscaler sees nothing to do and keeps the same number of workers.",
   "Queue depth and the age of the oldest message begin to climb.",
   "Labels, webhooks and tracking updates arrive minutes late, then hours late.",
   "Customers and support notice before any alert fires.",
   "Someone scales the workers by hand after checking the downstream can take it.",
   "The backlog drains, and the team sets scaling on queue length or age."
  ],
  "advanced": "Scale on backlog or message age, not CPU. KEDA can scale a deployment from queue length, Kafka consumer lag, or a Prometheus metric, with min and max replicas and a cooldown. For partitioned logs the number of partitions caps the useful number of consumers. Alert on age, because depth alone hides slow messages. More consumers mean more load on the database or API behind them, so add concurrency limits. A partial fix is a higher fixed replica count, which is just guessing at the right number.",
  "terms": [
   [
    "Queue depth",
    "The number of messages waiting to be processed."
   ],
   [
    "Consumer lag",
    "How far behind the consumers are, in messages or time."
   ],
   [
    "KEDA",
    "A Kubernetes add-on that scales workloads based on events such as queue length."
   ],
   [
    "Freshness SLO",
    "A target for how recent processed data must be."
   ]
  ]
 },
 "poison-message": {
  "basics": "A poison message is a job that can never be processed, for example because its data is broken. The worker tries, fails, and the queue hands it out again. This repeats forever. In some queues, the bad message also blocks every message behind it. Imagine a parcel that jams the sorting machine every time, so the belt keeps stopping.",
  "steps": [
   "A malformed message enters the queue.",
   "A consumer picks it up and fails, by crashing or by raising an error.",
   "The message returns to the queue after the visibility timeout.",
   "Another attempt starts, and the same failure happens again.",
   "Each retry wastes a consumer, so fleet capacity drops.",
   "In an ordered or partitioned queue, messages behind it wait too.",
   "The queue grows slowly and the same message ID repeats in the logs.",
   "Someone parks the message and, after a fix, replays it, and the queue moves again."
  ],
  "advanced": "Look at the receive count for the same message ID and at lag on a single partition while others are healthy. The standard fix is a dead-letter queue with a limit on delivery attempts, backoff between retries, an alarm on DLQ depth and a redrive tool to replay messages after a fix. Validate input at the edge so bad messages are rejected early. Consumers should be idempotent, because redrive may repeat work. Head-of-line blocking in ordered streams means you may need to skip the offset after saving the payload. A partial fix is a DLQ with no alarm, which hides data loss instead of solving it.",
  "terms": [
   [
    "Dead-letter queue",
    "A side queue where messages go after failing too many times."
   ],
   [
    "Visibility timeout",
    "The time a message is hidden from others while one consumer works on it."
   ],
   [
    "Head-of-line blocking",
    "A stuck item at the front that stops everything behind it."
   ],
   [
    "Redrive",
    "Sending messages from the dead-letter queue back for processing."
   ]
  ]
 },
 "duplicate-delivery": {
  "basics": "Most queues promise that a message will be delivered at least once. That means sometimes it will be delivered twice. If a worker finishes the job but crashes before saying so, the queue sends the message again. Without care, a customer gets charged twice. The fix is to make each job safe to repeat, like a lift button that does nothing extra when pressed again.",
  "steps": [
   "A consumer receives a message to charge a customer.",
   "It does the work and charges the card.",
   "The pod is killed by a deploy before it acknowledges the message.",
   "The queue sees no acknowledgement and makes the message visible again.",
   "Another consumer picks it up and charges the card a second time.",
   "The same thing can happen when processing takes longer than the visibility timeout.",
   "Finance finds duplicate ledger entries and a customer complains.",
   "A correction is made, and the handler is later changed to be idempotent."
  ],
  "advanced": "At-least-once delivery plus a crash between the side effect and the acknowledgement is enough to produce duplicates, and the same happens on rebalances and visibility timeouts that are shorter than processing time. Store an idempotency key per operation with a unique constraint so a repeat becomes a no-op, and return the same result for the same key. The outbox pattern writes the event in the same database transaction as the state change, which makes publishing atomic. Extend visibility with a heartbeat for long jobs. Test by killing consumers mid-message. A partial fix is only raising the visibility timeout, which narrows the window but does not close it.",
  "terms": [
   [
    "At-least-once",
    "A delivery promise where a message arrives one or more times, never zero."
   ],
   [
    "Idempotency key",
    "A unique ID that makes a repeated operation have no extra effect."
   ],
   [
    "Outbox pattern",
    "Saving an event in the database with the data change, then publishing it afterwards."
   ],
   [
    "Acknowledgement",
    "A message from the consumer saying it finished the job."
   ]
  ]
 },
 "no-backpressure": {
  "basics": "A queue is a buffer between a fast sender and a slower worker. If the buffer has no limit and the sender is always faster, it keeps growing until the disk or memory is full. Before that, the jobs at the front may be hours old and no longer useful. Backpressure means telling the sender to slow down. A bath with no overflow will flood the house.",
  "steps": [
   "A producer sends messages faster than consumers can process them.",
   "The queue accepts everything, so the sender never sees an error.",
   "Queue depth grows steadily for hours.",
   "The oldest messages become hours old, for example stale tracking updates or expired rate quotes.",
   "Processing those old messages is wasted work.",
   "The broker runs low on disk or memory and raises alarms.",
   "If the broker fails, all queued work and new work is at risk.",
   "Operators pause the producers, drop stale messages and add consumers."
  ],
  "advanced": "An unbounded queue hides overload as latency until a resource limit turns it into a crash. Monitor the age of the oldest message, queue depth trend, broker disk and memory, and the ratio of produce rate to consume rate. Bound the queue and choose a policy, which can be to block the producer, reject with a clear error such as 429, or drop the lowest priority. Set a TTL so stale messages expire and use separate queues by priority. Rate limit producers too. A partial fix is a bigger disk, which delays the failure and keeps the delay problem.",
  "terms": [
   [
    "Backpressure",
    "A signal that tells a sender to slow down because the receiver is full."
   ],
   [
    "TTL",
    "Time to live. After this time an unprocessed message is discarded."
   ],
   [
    "Producer and consumer",
    "The producer sends messages. The consumer receives and processes them."
   ],
   [
    "Broker",
    "The server that stores and delivers queue messages."
   ]
  ]
 },
 "noisy-tenant": {
  "basics": "In a shared service, many customers use the same servers, which are called tenants. If one customer sends a huge burst of work, it can take most of the capacity, and the others wait. It is like a shared kitchen where one person fills every burner and everyone else cannot cook. Fairness has to be designed in, because first come first served favours the loudest user.",
  "steps": [
   "One merchant starts a bulk import with a very high request rate.",
   "Their requests share the same pods, threads and database connections as everyone else.",
   "The pool is first come first served, so the big tenant takes most of it.",
   "Other merchants find their requests waiting in the same queue.",
   "Timeouts spread to accounts that did nothing unusual.",
   "Support gets tickets from unrelated customers at the same moment.",
   "Operators look at traffic by tenant and find one account dominating.",
   "They throttle that tenant or move it to a separate pool, and the rest recover."
  ],
  "advanced": "Noisy neighbour effects exist at every layer. They show up in pods on a node, tenants in a service, and queries in a database. Observability by tenant is the first need, for example top-N by request count and by latency, because averages hide a single dominating tenant. Fix with per-tenant rate and concurrency limits at the gateway using token buckets, fair queueing so each tenant gets a share, clear 429 responses with Retry-After and quotas that can be raised for legitimate big customers. The largest tenants can get their own pools or cells. A partial fix is a global rate limit, which punishes everyone equally.",
  "terms": [
   [
    "Tenant",
    "One customer or account that shares the system with others."
   ],
   [
    "Noisy neighbour",
    "A user of shared resources whose heavy use hurts others."
   ],
   [
    "Token bucket",
    "A rate limit method that allows bursts up to a size and refills at a steady rate."
   ],
   [
    "Fair queueing",
    "Sharing capacity so every tenant gets a turn."
   ]
  ]
 },
 "blast-radius": {
  "basics": "Blast radius is how much of a product is hurt when one thing goes wrong. If everything shares one configuration store, one deploy pipeline or one account, a single mistake can reach every customer at once. It is like a building with a single circuit breaker. A short in one room darkens every floor. Splitting the system into independent parts keeps a failure small.",
  "steps": [
   "A team makes a change to something global, such as a shared config, a library or a certificate.",
   "The change applies to every region and customer at the same time.",
   "Nothing is staged, so there is no small first group to show the problem.",
   "The defect is hit everywhere and errors rise in every region.",
   "Failover does not help, because the standby copy shares the same change.",
   "On-call tries to find the change while all customers are affected.",
   "The change is rolled back everywhere.",
   "Afterwards the team splits the system into cells and staggers future changes."
  ],
  "advanced": "Map what is global, such as the config store, pipeline, DNS zone, shared database cluster, control plane and cloud account, and compare it with your incident history. In a cell-based design each cell is a full independent copy serving a slice of customers, and changes roll out cell by cell with bake time and automatic rollback. Keep the control plane out of the request path so the data plane keeps working if it fails, which is called static stability. Use separate accounts for different blast radii. A partial fix is multi-region with a single global config, because the shared change still lands everywhere.",
  "terms": [
   [
    "Blast radius",
    "How much of a system is affected by one failure or change."
   ],
   [
    "Cell-based architecture",
    "Splitting a service into independent copies, each serving part of the customers."
   ],
   [
    "Control plane",
    "The part that manages and configures the system, as opposed to the part that serves requests."
   ],
   [
    "Static stability",
    "Continuing to work correctly even when the control plane is down."
   ]
  ]
 },
 "bad-deploy": {
  "basics": "Tests cannot copy real traffic and data perfectly, so some bugs only appear in production. If a release goes to every user at once, everyone is hit before anyone looks at the graphs. If rolling back is manual, it takes more minutes. The safer way is to send the new version to a few users first and watch. Like a restaurant that serves a new dish to one table before the whole room.",
  "steps": [
   "A new release passes tests and is deployed to all pods.",
   "It contains a defect that tests did not cover, for example one triggered by real production data.",
   "All users now hit the defect and the error rate rises within minutes.",
   "Alerts fire, and it takes time for someone to notice and decide to roll back.",
   "The rollback is manual and takes several more minutes.",
   "If the release also changed the schema or config, the rollback is harder.",
   "Error rates fall back to normal after the old version returns.",
   "The team adds a canary and automatic rollback."
  ],
  "advanced": "Compare error rate and latency by version label, and put deploy markers on dashboards so a rise can be tied to a rollout. A canary sends a small share, such as 1 to 5 percent, to the new version and compares it with the baseline automatically, then promotes or rolls back, for example with Argo Rollouts or Flagger. Canaries need enough traffic and good metrics to give a signal. Feature flags let code ship dark and be turned off in seconds, but flags must be cleaned up. Keep changes backward compatible so rollback is always possible. A partial fix is a canary without automatic analysis, which still depends on a person watching.",
  "terms": [
   [
    "Canary release",
    "Sending a new version to a small share of traffic first."
   ],
   [
    "Rollback",
    "Returning to the previous working version."
   ],
   [
    "Feature flag",
    "A switch in the code that turns a feature on or off without a deploy."
   ],
   [
    "Burn-rate alert",
    "An alert that fires when the error budget is being used up too fast."
   ]
  ]
 },
 "config-push": {
  "basics": "Config is the set of settings a program reads, such as flags, limits and environment variables. Think of it like the dials on a machine. Changing a dial is quick, so people forget it can break things as badly as new code. Here a setting was changed and it reached every server within seconds. Nobody tested it first and there was no way to roll it out slowly.",
  "steps": [
   "An engineer edits a flag or limit in the config system and saves it, with no review or staged rollout.",
   "The config service pushes the new value to every host, often in under 10 seconds.",
   "Hosts reload the value. A typo or a limit set too low changes behaviour on all of them at once.",
   "Error rates and latency jump across the whole fleet. No deploy shows in the release log, so the first guesses are wrong.",
   "On-call compares the audit log of config changes with the incident start time and finds the change.",
   "The change is reverted or pinned back to the last known good value and hosts reload it.",
   "Metrics recover within minutes. The team adds validation, staged rollout and a dashboard annotation for config changes."
  ],
  "advanced": "Dynamic config has the same blast radius as a code deploy but usually no canary, no schema check and no rollback tooling. Look at the audit log for the key, then diff the effective config (not just the source) between healthy and unhealthy hosts, since overrides and precedence rules often differ. A good fix pushes config through the same pipeline as code with validation, per-key sanity limits, percentage rollout and automatic rollback on SLO burn. A partial fix only adds a review step. Also plan for the config service being down. Hosts should cache last known good config on disk and fail static, otherwise the control path becomes a hard dependency.",
  "terms": [
   [
    "Feature flag",
    "A switch in config that turns a behaviour on or off without a new deploy."
   ],
   [
    "Blast radius",
    "How much of the system a single mistake can hurt."
   ],
   [
    "Last known good",
    "The most recent config that was proven to work, kept as a fallback."
   ],
   [
    "Canary",
    "A small first rollout to a few hosts to catch problems before everyone gets the change."
   ]
  ]
 },
 "alert-fatigue": {
  "basics": "An alert is a message that wakes someone up when something looks wrong. If most of those messages are false alarms, people stop trusting them. It is like a car alarm that goes off every night, so nobody looks outside when a real thief shows up. Here the on-call engineer gets dozens of pages and a real incident is lost in the noise.",
  "steps": [
   "Over months, each incident adds a new alert and nobody removes old ones.",
   "Alerts on causes such as CPU or a single pod fire dozens of times a night with no user impact.",
   "The on-call engineer starts acknowledging pages without reading them just to make them stop.",
   "Sleep suffers and trust in the pager drops. People mute channels and tune out.",
   "A real outage page arrives and looks the same as the noise. It is acknowledged and ignored, or seen hours later.",
   "Customers notice first and support tickets flood in before engineers react.",
   "The postmortem says the alert fired but was missed. The team prunes alerts and moves to symptom-based paging."
  ],
  "advanced": "The core problem is precision. Pages should be urgent, actionable and real, so measure the share of pages that led to a human action, pages per shift, and time to acknowledge. Cause-based alerts such as CPU or disk rarely map to user pain, and static thresholds are wrong at both peak and night. Replace them with SLO burn-rate alerts over multiple windows. A fast window such as one hour with a high burn rate pages, and a slow window such as a few days with a low burn rate opens a ticket. A partial fix silences alerts without a monthly review, so the noise grows back.",
  "terms": [
   [
    "SLO",
    "Service level objective, a target such as 99.9 percent of requests succeeding."
   ],
   [
    "Burn rate",
    "How fast the error budget is being used compared with the planned pace."
   ],
   [
    "Toil",
    "Repetitive manual work that does not improve the system."
   ]
  ]
 },
 "untested-restore": {
  "basics": "A backup is a copy of your data kept in case the original is lost. A restore is the act of bringing that copy back. Many teams make backups but never try restoring them. It is like owning a spare key without ever checking it fits the lock. Here the team finds out during an emergency that the backup is empty, old, locked or far too slow.",
  "steps": [
   "An engineer runs a bad delete, or a bug corrupts data in the main database.",
   "The team reaches for the latest backup and finds the job has been failing quietly for weeks.",
   "Another copy exists but it is encrypted with a key nobody can access.",
   "A third copy is in the same account and region as the data and was also affected or deleted.",
   "The team starts a restore and learns it takes about 14 hours, far above what the business expected.",
   "The service stays degraded or read-only while data is rebuilt, and recent writes since the backup are lost.",
   "Afterwards the team adds restore tests, off-account copies and a timed runbook."
  ],
  "advanced": "The numbers that matter are RPO (how much data you can lose) and RTO (how long you can be down), and only a timed restore proves them. Check backup age, restore success and restore duration as metrics, not just job exit codes. Keep copies in a separate account and region with immutability such as object lock, so a compromised credential or a bad delete cannot reach them. Retention must exceed the time it takes to notice corruption, which is often days. A partial fix adds more backups without ever restoring one. Include keys, secrets and schema migration steps in the runbook, because a restored database that nobody can decrypt or connect to is still an outage.",
  "terms": [
   [
    "RPO",
    "Recovery point objective, the most data loss you accept, measured in time."
   ],
   [
    "RTO",
    "Recovery time objective, the longest outage you accept."
   ],
   [
    "Immutability",
    "A setting that stops anyone from changing or deleting data for a set time."
   ],
   [
    "Blast radius",
    "How much a single mistake or attack can reach."
   ]
  ]
 },
 "secret-rotation": {
  "basics": "A secret is a password or key a program uses to prove who it is. Rotation means replacing it on a schedule so a stolen one stops working. The trouble is that programs usually read the secret once when they start. It is like changing the lock on a door while some people still hold the old key. Here the new secret was correct but running pods kept using the old one.",
  "steps": [
   "A scheduled job creates a new credential and invalidates the old one in the secrets store.",
   "Running pods keep the old value in memory because they only read it at startup.",
   "The first requests that need the credential fail with authentication errors.",
   "Failures spread as connection pools recycle and try to reconnect with the old value.",
   "Some services work, because they were restarted after the rotation, which makes the problem look random.",
   "On-call notices errors begin at the rotation time and that pod start times are older than the secret version.",
   "The affected deployments are rolled so they load the new value, and errors stop within a few minutes."
  ],
  "advanced": "Rotation is really a deploy, so treat it with the same safety. The safest pattern is dual credentials, where the old and new values are both valid during an overlap window, and the app moves to the new one before the old is revoked. Apps should reload secrets on change or a controller should trigger a rollout when the secret version changes. Copies of the same secret in many places are the usual cause of partial rotation, so keep one source and use references. Check authentication failure rate by service and compare pod start times against secret version. A partial fix is rotating more often without fixing reload, which just creates more outages.",
  "terms": [
   [
    "Secret",
    "A password, token or key that proves an identity to another system."
   ],
   [
    "Rotation",
    "Replacing a secret with a new one on a schedule."
   ],
   [
    "Dual credentials",
    "Two valid secrets at the same time so a switch can happen safely."
   ]
  ]
 },
 "slo-policy": {
  "basics": "An SLO is a target for how reliable a service should be, for example 99.9 percent of requests succeed. The error budget is the small amount of failure that target allows. If the budget runs out, a good team slows feature work and fixes reliability. Here the budget was gone for two months and nothing changed, so the target was only a number on a screen.",
  "steps": [
   "The team sets an SLO and builds a dashboard but never agrees what happens when it is missed.",
   "A few incidents and slow releases use up the monthly error budget.",
   "The dashboard turns red and the meeting notes it, but the release schedule stays the same.",
   "More risky changes ship and the budget stays negative for a second month.",
   "Customers see repeated failures while reliability work is pushed to next quarter again.",
   "Leadership asks why the SLO is red and finds there was never a policy to act on it.",
   "The team writes a budget policy with clear triggers and freezes risky changes until the budget recovers."
  ],
  "advanced": "An SLO without an agreed policy has no force, because nothing trades reliability against features. The policy should be agreed in advance with product and engineering and define actions at thresholds, for example a review at about half the budget burned, slowing risky changes at a higher level and a freeze except for reliability fixes at exhaustion. Use burn-rate alerts for urgency and a windowed budget report for planning. Make sure the SLI measures what users feel, such as success at the edge, or the budget will look healthy while users suffer. Tie postmortem actions to the biggest budget consumers. A partial fix is a freeze that leadership does not back, which teams route around.",
  "terms": [
   [
    "SLI",
    "Service level indicator, the measured number such as the share of successful requests."
   ],
   [
    "Error budget",
    "The amount of failure the SLO allows over a period."
   ],
   [
    "Burn rate",
    "How quickly the error budget is being used."
   ]
  ]
 },
 "liveness-spiral": {
  "basics": "Kubernetes runs small checks called probes to see if a container is healthy. A liveness probe means kill and restart this container if it is stuck. If that check is too strict, a busy but healthy container gets killed. It is like a manager who fires staff the moment they take a slow phone call. Here that made the remaining workers busier and caused more kills.",
  "steps": [
   "Traffic rises a little and each pod gets slightly slower.",
   "The liveness endpoint calls the database and has a 1 second timeout, so it starts to time out on busy pods.",
   "After a few failed checks Kubernetes restarts the slowest pod, and capacity drops.",
   "The other pods take its share of requests, get slower and fail their own liveness checks.",
   "Restarts chain across the deployment and within about a minute most pods are restarting or warming up.",
   "Customers see timeouts and errors because few pods are ready to serve.",
   "On-call loosens the probe and scales out by hand, and the pods stop flapping."
  ],
  "advanced": "Liveness answers one question, is the process deadlocked, and the answer should come from a cheap local check with generous thresholds. Readiness decides if a pod receives traffic and can safely depend on slower things. Never include shared dependencies in liveness, because a dependency blip then restarts every pod at once. Use a startup probe for slow boots so liveness does not need a long initial delay. Look at events for Liveness probe failed with a timeout message rather than connection refused, and check that restart counts rise together across many pods while CPU is below its limit. A partial fix raises only the timeout, which hides the symptom but keeps a dependency in the kill path.",
  "terms": [
   [
    "Liveness probe",
    "A check that tells Kubernetes to restart a container that looks stuck."
   ],
   [
    "Readiness probe",
    "A check that tells Kubernetes whether a pod should receive traffic."
   ],
   [
    "Startup probe",
    "A check that gives slow-starting apps time before other probes begin."
   ]
  ]
 },
 "third-party-429": {
  "basics": "Many outside services limit how many calls you can make per second or per day. When you go over, they answer with a 429 error, which means too many requests. It is like a shop that only lets a few people in at a time. Here calls to a shipping carrier failed at busy hours even though the carrier itself was healthy.",
  "steps": [
   "Customer traffic grows, or a batch job starts, and calls to the carrier rise above the agreed quota.",
   "The carrier begins answering some calls with 429 Too Many Requests, often with a Retry-After header.",
   "Clients retry right away, so the number of calls grows and more of them are rejected.",
   "Checkout shows missing shipping rates and label creation fails for a share of orders.",
   "Errors follow the traffic curve, rising at peak and easing when it is quiet.",
   "On-call pauses batch jobs, lowers concurrency and honours Retry-After, and the 429 rate falls.",
   "The team adds a client-side limiter, a queue, caching and a quota alert."
  ],
  "advanced": "A vendor quota is a capacity limit you do not control, so enforce it on your side. Use a token bucket set a little under the contract limit, shared across all instances (a per-pod limiter multiplies the real rate by the pod count). Honour Retry-After, back off with jitter and cap retries so a rejection does not turn into a retry storm. Queue work that is not interactive and drain it at a steady rate. Cache safe results and collapse identical in-flight requests. A partial fix is a bigger quota with no limiter, which just moves the cliff.",
  "terms": [
   [
    "429",
    "The HTTP status code for too many requests."
   ],
   [
    "Token bucket",
    "A rate limiter that allows calls only while it has tokens, refilled at a steady rate."
   ],
   [
    "Jitter",
    "A small random delay added to retries so clients do not retry in sync."
   ],
   [
    "Quota",
    "The number of calls a vendor allows in a time period."
   ]
  ]
 },
 "disk-full": {
  "basics": "A disk is where a server stores files, databases and logs. When it fills, the server cannot save anything new. It is like a notebook with no pages left. Here reads still worked but writes failed with no space left on device. Databases often stop on purpose to protect the data they already have.",
  "steps": [
   "Logs without rotation, a growing table or stuck replication slowly use up the volume.",
   "Usage passes 80 percent and nobody notices because the alert only fires at a high percent.",
   "A burst of writes, a large query or a stuck replica pushes the volume to 100 percent.",
   "The database or log writer fails with no space left on device and refuses new writes.",
   "Customers see errors on anything that saves data while reads may still work.",
   "The node may go NotReady or the database crashes and refuses to start until space is freed.",
   "On-call frees space, drops the stuck replication slot or expands the volume, and writes resume."
  ],
  "advanced": "Disks fill in an S-curve, so alert on predicted time to full (for example under 24 hours) as well as percent used. Common holders of space are unrotated logs, WAL or binlog retained for a stalled replica or replication slot, core dumps and temp files from large sorts. Check the largest directories with du, table and index sizes, and replication slot lag. Note that deleting a file still held open by a process does not free space until the process closes it. Dropping a replication slot frees WAL but breaks that consumer, so confirm it is dead first. A partial fix expands the volume without finding the growth source, which only delays the next outage.",
  "terms": [
   [
    "WAL",
    "Write-ahead log, a file where a database records changes before applying them."
   ],
   [
    "Replication slot",
    "A marker that makes a database keep log files until a replica has read them."
   ],
   [
    "Log rotation",
    "Starting a new log file and deleting old ones on a schedule."
   ]
  ]
 },
 "lb-imbalance": {
  "basics": "A load balancer spreads incoming work across several copies of a service. Some balancers spread connections, not individual requests. If one client opens a single long-lived connection and sends everything over it, one copy gets all that work. It is like a supermarket where everyone queues at the same till while others sit empty. Here the average looked fine but some pods were overloaded.",
  "steps": [
   "Clients using gRPC or HTTP/2 open a few long-lived connections and send many requests over each.",
   "A layer 4 balancer or kube-proxy picks a pod once per connection, not per request.",
   "By chance a few pods get more connections or busier clients than the others.",
   "Those pods reach 100 percent CPU and requests to them time out, while the average CPU is still about 40 percent.",
   "The autoscaler adds pods, but existing connections stay where they are, so the new pods get almost no traffic.",
   "Customers see random slow or failed requests that retries sometimes fix.",
   "Restarting clients or hot pods, or lowering connection max age, spreads connections and relieves the hot pods."
  ],
  "advanced": "Connection-level balancing breaks down for multiplexed protocols, because one connection carries many requests. Look at per-pod request rate, CPU and connection counts and use the spread (max against median) rather than the average. Fix it with request-level balancing in a layer 7 proxy, a mesh sidecar or client-side balancing, ideally with a least-request or power-of-two-choices policy. Set a maximum connection age with a grace period so clients reconnect and see new pods. Headless services with client-side balancing need DNS refresh to notice new pods. A partial fix is adding more pods, which does not move existing connections.",
  "terms": [
   [
    "Layer 4 balancing",
    "Spreading network connections without looking at the individual requests inside them."
   ],
   [
    "gRPC",
    "A request protocol that sends many calls over one long-lived HTTP/2 connection."
   ],
   [
    "Connection max age",
    "A limit on how long a connection lives before it is closed so a new one is made."
   ]
  ]
 },
 "bot-flood": {
  "basics": "A bot is a program that sends requests automatically. A flood of bot traffic can look like a sudden burst of real customers, but it brings no value. It is like a crowd of people entering a shop only to block the aisles. Here traffic quadrupled, mostly on login or search, and real customers could not get through.",
  "steps": [
   "Traffic to one or two endpoints, often login or search, rises to about four times normal with no business reason.",
   "Requests come from a few networks or user agents and form a flat pattern around the clock.",
   "The autoscaler adds pods and the load shifts to the database and cache.",
   "Latency rises and real customers see timeouts.",
   "Dashboards show high load but sales and logins fall, which points to bad traffic rather than demand.",
   "On-call turns on rate-based WAF rules, blocks or challenges the offending sources and enables the CDN attack mode.",
   "Load falls back to normal and the team adds edge rate limits and a rehearsed runbook."
  ],
  "advanced": "Scaling to absorb abusive traffic is expensive and usually moves the bottleneck to the database, so stop it as far from the origin as possible. Look at requests per IP, ASN, user agent, path and the share of failed logins, and watch for a suspiciously even pattern across the day. Use rate-based rules per IP and per account on sensitive paths, bot scoring or challenges, and cache cheap pages at the edge. Credential stuffing often rotates IPs, so rate limit on the account and on signals like failed-login ratio, not just the source address. Start new rules in count mode to measure false positives, and then enforce. A partial fix blocks a few IPs and misses the next wave.",
  "terms": [
   [
    "WAF",
    "Web application firewall, a filter that blocks suspicious web requests."
   ],
   [
    "Credential stuffing",
    "Trying stolen username and password pairs on many sites."
   ],
   [
    "ASN",
    "A number that identifies a network operator on the internet."
   ],
   [
    "Count mode",
    "A rule setting that records matches without blocking."
   ]
  ]
 },
 "crashloop-imagepull": {
  "basics": "A rollout replaces old copies of an app with new ones. Sometimes the new copy cannot start. CrashLoopBackOff means the container starts and crashes again and again. ImagePullBackOff means Kubernetes cannot download the container image. It is like a replacement worker who keeps quitting on day one, or whose paperwork never arrives.",
  "steps": [
   "A new version is deployed with a bad config, missing secret, wrong image tag or broken registry access.",
   "The first new pod either crashes on start or cannot pull its image.",
   "Kubernetes restarts the crashed container with longer waits, up to 5 minutes between tries.",
   "The new pods never pass readiness, so the rollout stalls below the desired count.",
   "If maxUnavailable allows it, some old pods were already removed, so capacity is lower than normal.",
   "On-call reads kubectl describe and the previous logs, then runs rollout undo to restore the old version.",
   "The team fixes the secret, tag or credentials and adds safeguards before trying again."
  ],
  "advanced": "A stalled rollout is the safety net working, provided old pods stay up. Set maxUnavailable to 0 and use a surge so a bad version never removes good capacity, and add readiness and startup probes so unready pods get no traffic. For crashes, check the exit code and kubectl logs with the previous flag. For pulls, the event message tells you whether it is denied, not found or rate limited. Many nodes pulling at once can hit registry rate limits, so use a pull-through cache or mirror. A partial fix reverts without learning why, so the same failure returns.",
  "terms": [
   [
    "CrashLoopBackOff",
    "A state where a container keeps crashing and Kubernetes waits longer between restarts."
   ],
   [
    "ImagePullBackOff",
    "A state where Kubernetes cannot download the container image and retries slowly."
   ],
   [
    "Rollout",
    "Replacing old pods with new ones in steps."
   ],
   [
    "Registry",
    "A server that stores container images."
   ]
  ]
 },
 "control-plane-overload": {
  "basics": "Kubernetes has a control plane, which is the part that records what should run and makes it happen. Your running apps are the data plane. If the control plane is overloaded, apps already running keep working, but you cannot change or scale anything. It is like a busy airport tower. Planes in the air keep flying, but no one can take off or land.",
  "steps": [
   "A controller in a hot loop, a monitoring agent or a flood of Jobs starts sending a very high rate of API requests.",
   "The API server and etcd get busy and requests queue up.",
   "kubectl commands slow down or time out.",
   "Autoscalers and deployments react late because their own API calls are slow or throttled.",
   "Existing pods keep serving traffic, but new pods cannot be scheduled and fixes cannot be applied quickly.",
   "On-call finds the noisy client by its user agent and stops it, then deletes leaked objects.",
   "API latency recovers and the team sets limits, cleanup rules and monitors."
  ],
  "advanced": "Look at API server request latency and rate grouped by user agent, and at the throttled request rate. API Priority and Fairness should protect system traffic, but a noisy client can still crowd others in the same priority level. Check etcd database size and latency, and object counts per resource type. Common leaks are completed Jobs without ttlSecondsAfterFinished and unlimited ReplicaSet history. Use informers and watches, not polling lists, and set client-side rate limits in controllers. A partial fix kills one noisy client without limits, so the next one repeats it.",
  "terms": [
   [
    "Control plane",
    "The Kubernetes components that store desired state and make changes happen."
   ],
   [
    "etcd",
    "The database where Kubernetes stores its state."
   ],
   [
    "Informer",
    "A client pattern that watches for changes instead of repeatedly listing everything."
   ]
  ]
 },
 "ingress-504": {
  "basics": "A request often passes through several steps, such as a CDN, a load balancer, an ingress and the app. Each step has its own timer for how long it waits. If these timers do not fit together, a request can be cut off in the middle. It is like a relay race where one runner hangs up the phone before the next one answers. Here a few requests failed at random, and slow reports failed every time.",
  "steps": [
   "Each layer is set up on its own, with its own idle timeout and body size limit.",
   "The load balancer keeps idle connections open for 60 seconds, but the app closes idle connections after 5 seconds.",
   "The load balancer sends a request on a connection the app just closed, and the request fails with a 502 or 504.",
   "Only a small share of requests hit that timing, so failures look random even at low load.",
   "Separately, a report that takes 90 seconds is cut off at exactly 60 seconds by a limit in one hop.",
   "Large uploads over the body size limit are rejected at one hop with an error.",
   "The team makes the app idle timeout longer than the balancer's and moves long jobs to async."
  ],
  "advanced": "The classic race is a keep-alive mismatch. The upstream server must keep idle connections open longer than the proxy in front of it, otherwise the proxy can reuse a connection just as it closes. Idle timeouts should grow as you go away from the user, while request deadlines should shrink so inner hops give up before outer ones. Find which hop answered by reading access logs at each layer, and look for failures at an exact duration like 60 seconds. Check body size limits too, since the smallest limit wins. A partial fix raises one timeout and leaves the table undocumented.",
  "terms": [
   [
    "Idle timeout",
    "How long a connection can sit unused before it is closed."
   ],
   [
    "Keep-alive",
    "Keeping a connection open so it can be reused for more requests."
   ],
   [
    "504",
    "The HTTP status code for a gateway that timed out waiting for another server."
   ],
   [
    "Idempotent",
    "Safe to repeat because doing it twice has the same effect as once."
   ]
  ]
 },
 "region-failover-dns": {
  "basics": "Big services run in more than one region, which is a separate data center area. If one region fails, traffic must move to another. One common way is to change DNS, which is the system that turns names into addresses. But many computers remember old DNS answers for a while. It is like moving shop but people keep walking to the old address because their map is out of date.",
  "steps": [
   "A region fails, and the runbook says to switch DNS to the healthy region.",
   "A person has to decide, and health checks need several failed checks before they agree the region is down.",
   "The DNS record is updated, but resolvers and clients keep the old answer until the TTL ends.",
   "Ten minutes later some clients still go to the dead region, and some resolvers hold the old answer for an hour.",
   "Some apps and runtimes cache DNS answers indefinitely and ignore the low TTL.",
   "The healthy region takes load slowly, and replication lag decides how much recent data it has.",
   "The team shifts traffic with a faster tool such as a global load balancer and later rehearses the whole process."
  ],
  "advanced": "DNS failover is bounded by the TTL plus resolver behaviour, and some clients and runtimes cache longer than the TTL or forever. Health-checked DNS adds detection time, since several failed checks must happen before a record flips. Prefer mechanisms that move traffic without waiting for caches, such as anycast or a global accelerator with fast health checks. Decide in advance who or what triggers failover, and state RPO and RTO per service. Replication lag sets data loss, so check it at failure time. A passive region must be warm, with capacity, config and secrets, or it will fall over under the shifted load.",
  "terms": [
   [
    "TTL",
    "Time to live, how long a DNS answer may be cached."
   ],
   [
    "RTO",
    "Recovery time objective, how long an outage you accept."
   ],
   [
    "RPO",
    "Recovery point objective, how much data loss you accept."
   ],
   [
    "Active-passive",
    "A setup where one region serves traffic and the other waits as a backup."
   ]
  ]
 },
 "observability-cost": {
  "basics": "Observability means the logs, metrics and traces that let you see what your systems are doing. These tools store data, and the amount of data costs money and resources. A metric label with a different value for every user makes millions of separate series. It is like a filing cabinet that gets a new drawer for every visitor. Here the bill doubled and the monitoring system struggled just when it was needed.",
  "steps": [
   "A developer adds a label such as user ID or full URL to a metric, or leaves debug logging on.",
   "Each new value creates a new time series, and series count climbs from thousands to millions.",
   "An error loop or debug mode also adds gigabytes of logs per hour.",
   "Ingestion and storage costs jump and the bill doubles overnight.",
   "Dashboards time out and the metrics backend runs low on memory.",
   "An incident starts and the team's own dashboards and alerts are slow or missing.",
   "The team drops or samples the offending data, lowers log levels, and adds limits and a separate critical alert path."
  ],
  "advanced": "Time series cost scales with the number of unique label combinations, so unbounded labels such as IDs, URLs and raw error text are the main danger. Look at active series per metric and per label, log volume per service and the top metrics by cardinality. Enforce limits at the pipeline, with per-team cardinality quotas and alerts. Sample the happy path for traces and debug logs but keep errors and slow requests at full fidelity. Keep a small, separate, always-on path for critical alerts that does not depend on the main pipeline, so it still works when that pipeline is overloaded. A partial fix deletes one bad metric and has no guardrail for the next.",
  "terms": [
   [
    "Cardinality",
    "The number of distinct values a label can take."
   ],
   [
    "Time series",
    "A single metric with one set of label values tracked over time."
   ],
   [
    "Sampling",
    "Keeping only a share of the data to save cost."
   ]
  ]
 },
 "gc-pauses": {
  "basics": "Many programs manage memory with a garbage collector, which cleans up objects that are no longer needed. Sometimes it has to freeze the whole program for a moment while it works. This is called a pause. It is like a street sweeper that closes the road each time. Here those short freezes made health checks fail and looked like network trouble, though the network was fine.",
  "steps": [
   "Traffic or object creation rises and the heap fills faster.",
   "The collector runs a stop-the-world pause and all request threads freeze for a second or two.",
   "Requests in flight wait, and p99 latency jumps every few minutes.",
   "The process cannot answer health checks during the pause, so the load balancer may take it out of the pool.",
   "Load balancer logs show timeouts and the network team finds the network is clean.",
   "The pod returns to the pool after the pause, and the pattern repeats.",
   "The team reads GC logs, sees pauses line up with the spikes, and tunes the collector, heap and CPU."
  ],
  "advanced": "Periodic latency spikes with a clean network point at the runtime. Read GC logs for pause time and frequency, check heap occupancy after collection and allocation rate, and line these up with latency and health check failures. A larger heap can make some pauses longer, so size heap with the container memory limit and leave room for non-heap memory. Low CPU limits slow GC threads and throttling makes it worse, so check CPU throttling metrics. Collectors such as G1 or ZGC target short pauses at the cost of more CPU and memory. A partial fix adds heap with no pause metric and so cannot show whether it worked.",
  "terms": [
   [
    "Garbage collection",
    "Automatic cleanup of memory that a program no longer uses."
   ],
   [
    "Stop-the-world pause",
    "A moment when all program threads freeze while the collector runs."
   ],
   [
    "p99 latency",
    "The time within which 99 percent of requests finish."
   ]
  ]
 },
 "consumer-rebalance": {
  "basics": "In a message system such as Kafka, a group of consumers shares the work of reading messages. Each consumer is given some partitions, which are slices of the stream. When someone joins or leaves, the slices are shared out again and everyone pauses. It is like a group of friends re-dividing chores whenever one steps out. Here the group kept doing that, so almost nothing got done.",
  "steps": [
   "A rolling deploy or a scale-up changes the members of the consumer group.",
   "The group starts a rebalance and processing pauses while partitions are reassigned.",
   "A consumer with a large batch takes too long between polls and exceeds its poll interval.",
   "The broker treats it as dead and removes it, which triggers another rebalance.",
   "Others resume slowly after each pause, so more of them miss their deadlines and get removed.",
   "Throughput drops near zero and lag grows on all partitions even though all consumers are running.",
   "On-call stops scaling and deploys, raises the poll interval or lowers the batch size, and the group settles."
  ],
  "advanced": "Rebalances pause consumption, and the eager protocol revokes every partition each time. Cooperative incremental rebalancing moves only the partitions that must move, and static group membership lets a restarting member return without a rebalance within the session timeout. Check the rebalance rate and duration and logs about leaving the group or exceeding max.poll.interval.ms. The poll interval must exceed the time to process one batch, so cut max.poll.records or move work to a worker pool and keep poll calls frequent. Consumers beyond the partition count sit idle, so more pods will not help. A partial fix raises the interval but leaves slow batches.",
  "terms": [
   [
    "Consumer group",
    "A set of consumers that share the partitions of a topic."
   ],
   [
    "Partition",
    "One ordered slice of a topic that only one group member reads at a time."
   ],
   [
    "Rebalance",
    "Reassigning partitions among group members, which pauses reading."
   ],
   [
    "Lag",
    "How far behind the consumer is from the newest message."
   ]
  ]
 },
 "terraform-state": {
  "basics": "Terraform is a tool that creates and changes infrastructure from code. It keeps a state file that records what it thinks exists. If the code changes in the wrong way, Terraform can decide to delete something and make it again. A lock stops two people from changing things at once, but it can get stuck. It is like a builder with a plan who demolishes a wall because the plan was redrawn.",
  "steps": [
   "An engineer renames a resource or changes a setting that cannot be changed in place.",
   "Terraform plans to destroy the database and create a new one, but the plan is not read closely.",
   "The engineer runs the apply from a laptop, outside the normal review pipeline.",
   "The apply fails halfway, or a crash leaves the state locked.",
   "Other people cannot apply, and the real infrastructure no longer matches the state.",
   "The team stops, finds who holds the lock and confirms the run is dead before unlocking.",
   "They restore data from backups or state versions, then move applies into CI with reviewed plans and deletion protection."
  ],
  "advanced": "Look for must be replaced and will be destroyed in plans, since a rename without a moved block or a change to an immutable attribute forces replacement. Use prevent_destroy and provider-level deletion protection on stateful resources. Do not force-unlock until you are sure the holder is gone, as two writers can corrupt state. Use remote state with locking and versioning so you can roll back a bad state. Run applies only from CI with a saved, reviewed plan, and add policy checks on plans. A partial fix unlocks the state without addressing why applies run on laptops.",
  "terms": [
   [
    "State file",
    "Terraform's record of the resources it manages."
   ],
   [
    "State lock",
    "A marker that stops two runs from changing the state at the same time."
   ],
   [
    "Drift",
    "A difference between the real infrastructure and what the code and state say."
   ]
  ]
 },
 "secrets-in-git": {
  "basics": "A secret is a password or key that gives access to a system. Developers sometimes commit one into a code repository by mistake. Automated bots watch public repositories and grab keys within seconds. Deleting the file later does not help, because the history is kept. It is like posting your house key on a notice board and then removing the note.",
  "steps": [
   "A developer commits a cloud key or token to a repository by mistake.",
   "The commit is pushed, and a public or widely shared copy now exists.",
   "Bots that scan new commits find the key within seconds or minutes.",
   "Unusual API calls or cloud spend start to appear using that key.",
   "A scanner or an outsider reports the leak to the team.",
   "On-call revokes and rotates the key first, then reviews what it did in the audit logs.",
   "The team adds secret scanning, short-lived credentials and least privilege roles."
  ],
  "advanced": "Treat any exposed secret as public forever, because history, forks, caches and clones persist. Rotate first, then investigate using cloud audit logs for activity from unknown IPs and billing anomalies. Prevent with pre-commit and CI secret scanning, plus platform push protection that blocks high-confidence patterns. Replace static keys with short-lived credentials, for example OIDC federation and workload identity, and keep roles least-privilege so a leaked key has a small blast radius. Secrets also leak through CI logs, env files and container image layers, so scan those too. A partial fix removes the commit and never rotates the key.",
  "terms": [
   [
    "Secret scanning",
    "A tool that checks code and history for passwords and keys."
   ],
   [
    "OIDC federation",
    "A way for a workload to get short-lived credentials by proving its identity instead of using a stored key."
   ],
   [
    "Least privilege",
    "Giving an identity only the access it needs and nothing more."
   ]
  ]
 },
 "iam-overpermission": {
  "basics": "IAM is the system that decides who or what may do which action in a cloud account. Giving a role broad access is easy, so people do it for convenience. Then a small bug or a stolen token can do a lot of damage. It is like giving every employee the master key. Here a cleanup script deleted real data, or a hacked pod read secrets across the whole account.",
  "steps": [
   "A team gives a script or workload a role with wildcard permissions so it works without errors.",
   "Several pods share a node role, so each pod inherits the same broad access.",
   "A bug in the cleanup script matches production buckets as well as test ones.",
   "The script deletes real data because nothing blocks it.",
   "In another case an attacker takes over a pod and uses the node role to read secrets from the whole account.",
   "On-call attaches a deny policy, rotates credentials and restores from versioned backups.",
   "The team moves to per-workload roles, separate accounts and guardrails."
  ],
  "advanced": "Broad roles turn small mistakes into large incidents. Use access analyzers and unused-permission reports to find roles with wildcard actions or resources, and review CloudTrail for unusual calls by automation roles. Give each workload its own role through IRSA or workload identity instead of relying on the node role, and block pods from reaching the node metadata credentials where possible. Separate production and non-production into different accounts, and add permission boundaries and organization-level service control policies as outer guardrails. Turn on versioning and deletion protection for data, and require human approval for destructive actions in prod. A partial fix tightens one role but leaves shared node roles and a single account.",
  "terms": [
   [
    "IAM role",
    "A set of permissions that a person or workload can assume."
   ],
   [
    "IRSA",
    "A way to give a Kubernetes pod its own cloud role instead of the node's role."
   ],
   [
    "Service control policy",
    "An organization-wide rule that sets the maximum permissions accounts can have."
   ]
  ]
 },
 "waf-false-positive": {
  "basics": "A WAF is a filter in front of a website that blocks requests that look like attacks. Sometimes real customers send requests that look suspicious to the filter. It is like a security guard who stops honest visitors because their coat looks odd. Here a new rule blocked a group of merchants with 403 errors, and the dashboards still showed healthy services because the block happened before the app.",
  "steps": [
   "The security team adds a new WAF rule and turns it on in blocking mode straight away.",
   "Some real requests match the pattern, such as JSON containing SQL words or a high rate from a shared egress IP.",
   "The WAF returns 403 for those requests at the edge.",
   "The app never sees them, so application error metrics and dashboards stay green.",
   "Support tickets arrive from the affected merchants with the same pattern.",
   "The team connects the tickets to the rule change and switches the rule to count mode.",
   "They add an exception and later start new rules in count mode with edge 403 alerts."
  ],
  "advanced": "Security changes need the same staged rollout as code. Deploy rules in count mode, review matches by rule and by customer for a few days, and then enforce, perhaps for a small share of traffic first. Edge blocks are invisible to app metrics, so include edge 403 rate by rule in your SLIs and alert on a jump after any rule change. Check for common false positive sources, such as request bodies with code-like text, unusual user agents from integrations and shared NAT addresses hitting rate rules. Keep a fast rollback and a documented exception process. A partial fix adds an exception for one customer and leaves the process unchanged.",
  "terms": [
   [
    "False positive",
    "A harmless request that a filter wrongly treats as an attack."
   ],
   [
    "Count mode",
    "A rule setting that records matches but does not block."
   ],
   [
    "Edge",
    "The outer layer of your system, such as a CDN or firewall, closest to users."
   ]
  ]
 },
 "clock-skew-cron": {
  "basics": "Computers keep their own clocks, and they can drift apart. Many security checks, such as signed tokens and TLS certificates, need clocks to agree within a few seconds. Separately, if every scheduled job runs exactly on the hour, they all hit the same database at the same moment. It is like everyone leaving work at five and jamming the same road.",
  "steps": [
   "A host's clock drifts because time sync is broken or not watched.",
   "A signed token issued by one host looks not yet valid on a host whose clock is behind.",
   "On another host the same token looks expired, so a few requests are rejected.",
   "Meanwhile many cron jobs and cache TTLs are set to round numbers like minute zero.",
   "At the top of each hour all jobs start together and load on the shared database jumps.",
   "Latency spikes on the hour and then falls back, producing a sharp sawtooth pattern.",
   "The team fixes time sync, moves heavy jobs by a few minutes and adds jitter."
  ],
  "advanced": "Clock problems show up as rejections that map to specific nodes, so graph NTP or chrony offset per host and alert on it. Use the provider time service on every node and allow a small skew window when validating token timestamps. Avoid logic that needs exact clock agreement, for example locks that rely on wall-clock lease expiry without fencing. Use monotonic time for measuring durations, since wall clocks can jump. For the on-the-hour spikes, add random jitter to cron schedules and cache TTLs so expiry spreads out, and stagger heavy jobs. A partial fix moves one job and leaves the same shape for the next team.",
  "terms": [
   [
    "NTP",
    "Network Time Protocol, a way for computers to keep their clocks in sync."
   ],
   [
    "Clock skew",
    "The difference between two computers' clocks."
   ],
   [
    "Jitter",
    "A small random offset added to timing so many things do not happen at once."
   ],
   [
    "Monotonic clock",
    "A clock that only moves forward and is safe for measuring durations."
   ]
  ]
 },
 "postmortem-no-actions": {
  "basics": "A postmortem is a write-up after an incident that explains what happened and what to change. It only helps if the changes are actually made. Here the write-up was good, but the follow-up tasks stayed open and the same failure came back months later. It is like writing a careful note about a leaky roof and never calling the roofer.",
  "steps": [
   "An incident ends and the team writes a clear postmortem with a list of actions.",
   "The actions have no owner, no due date and no priority.",
   "They sit in a document while feature work fills the next sprints.",
   "The review meeting praises the write-up and moves on without checking progress.",
   "Weeks pass and the oldest actions are still open as the team's attention shifts.",
   "About three months later the same failure returns and customers are hurt again.",
   "The team picks the top actions, gives them owners and dates and tracks them with feature work."
  ],
  "advanced": "Blameless means no punishment for people, not no accountability for follow-through. Measure the share of actions completed in 30 days, the age of the oldest open action and the repeat rate by cause. Put every action in the same tracker as feature work with an owner, a date and a priority, and review open ones in a regular ops meeting. Keep the list short and focused on actions that would have prevented or shortened the incident, and mark which ones are mitigation and which are prevention. Link reliability work to the error budget policy so it can win against features when the budget is low. A partial fix is a longer action list, which makes completion less likely.",
  "terms": [
   [
    "Postmortem",
    "A written review of an incident that covers causes and follow-up actions."
   ],
   [
    "Blameless",
    "A culture that looks for system causes instead of punishing individuals."
   ],
   [
    "Error budget policy",
    "An agreed set of actions to take when reliability falls below target."
   ]
  ]
 },
 "oncall-burnout": {
  "basics": "On-call means being ready to respond to problems outside normal hours. If the same few people always handle hard incidents, they get tired and others never learn. It is like a shop where only one person knows how to open the safe. Here one engineer solved every hard problem, people dreaded the pager and nobody else could restore service when that person was away.",
  "steps": [
   "Noisy alerts and thin runbooks make most pages hard to handle without deep knowledge.",
   "The most experienced engineer solves the hard incidents because they are the fastest.",
   "That person gets paged more often, including at night and on weekends.",
   "Others stay unfamiliar with the systems and rely on the expert more.",
   "The expert gets tired, and people start to dread on-call and some resign.",
   "An incident hits while the expert is away and the team takes much longer to restore service.",
   "The team cuts alert noise, writes runbooks, adds shadowing and rebalances the rotation."
  ],
  "advanced": "This is a people and systems problem. Measure pages per person, out-of-hours pages, who resolves incidents (concentration) and time to resolve when the usual expert is absent. Fix noisy alerts first, since that is the biggest source of load. Write runbooks for every page and have someone who did not write them test them. Use shadow and reverse-shadow on-call, where the new person leads with the expert as backup, and run game days that rotate roles. A partial fix adds people to the rotation without reducing noise or sharing knowledge, so burnout just spreads.",
  "terms": [
   [
    "Bus factor",
    "The number of people who would need to be lost before a system becomes unmanageable."
   ],
   [
    "Shadowing",
    "Learning on-call by following an experienced engineer during incidents."
   ],
   [
    "Game day",
    "A planned practice where the team simulates an incident."
   ],
   [
    "Toil",
    "Repetitive manual work that does not improve the system."
   ]
  ]
 },
 "db-split-brain": {
  "basics": "Many databases have one primary node that accepts writes and copies that follow it. If the primary seems to fail, a copy is promoted. Split brain happens when the old primary is not really dead and two nodes both accept writes. It is like two managers both signing different orders for the same shop. Here after a network blip customers saw records flip between two versions and some writes were lost.",
  "steps": [
   "A network problem makes the primary look unreachable to the failover system.",
   "The failover system promotes a replica to primary, but the old primary is still running.",
   "Some clients still reach the old primary and some reach the new one.",
   "Both nodes accept writes, and their data begins to differ.",
   "Customers see records flip between versions, and unique key conflicts appear.",
   "On-call stops writes, picks one node as the source of truth and shuts the other down.",
   "The team works out how to recover the lost writes and adds fencing and quorum."
  ],
  "advanced": "A failure detector cannot tell a dead node from a slow or partitioned one, so promotion without fencing is unsafe. Fence the old primary before promoting, by cutting its storage or network access or powering it off, and use a quorum with a lease so only one node can hold the writer role at a time. Check for two nodes reporting the primary role, timeline divergence errors in replication, and unique key violations. After divergence, reconciling is hard because writes to both sides may be valid, so decide ahead which side wins and how lost writes are handled. A partial fix lowers detection time, which makes false failovers more likely. Test with network partitions, not just clean shutdowns.",
  "terms": [
   [
    "Split brain",
    "A state where two nodes both believe they are the primary."
   ],
   [
    "Fencing",
    "Making sure an old primary can no longer write before a new one takes over."
   ],
   [
    "Quorum",
    "A majority of nodes that must agree before a decision counts."
   ],
   [
    "Lease",
    "A time-limited right to act as the writer."
   ]
  ]
 },
 "hot-partition": {
  "basics": "To handle large data, a database splits it into pieces called shards or partitions, each on a different server. This only helps if the work is spread evenly. If one customer or one popular item gets most requests, one shard does most of the work. It is like a mall where everyone shops at one store. Here overall capacity looked fine, but one shard hit 100 percent and its requests timed out.",
  "steps": [
   "A single key, such as a very large merchant or a viral item, starts receiving a large share of requests.",
   "All of its data lives on one shard, so that shard takes the traffic.",
   "The shard's CPU or throughput hits its limit while others are mostly idle.",
   "Requests for keys on that shard time out, and clients retry, adding load.",
   "Average database metrics still look healthy, so the problem is easy to miss.",
   "Adding nodes does not help because the hot key still maps to one node.",
   "On-call caches the hot keys and throttles the noisy caller, and the team later changes the key design."
  ],
  "advanced": "Sharding spreads data but not necessarily load. Watch the max per-shard CPU, request rate and latency, not the average, and list the top keys by request count. In managed stores one partition can be throttled while the table total is under its limit. Short-term fixes are caching the hot keys in front of the store, shedding or throttling the noisy caller and splitting the shard if supported. Long-term fixes are keys with high cardinality and even access, salting a hot key with a random or hashed suffix so writes spread and reads aggregate, and write buffers or queues for counters. A partial fix rebalances data and leaves the single hot key.",
  "terms": [
   [
    "Shard",
    "One slice of a database held on its own server."
   ],
   [
    "Hot key",
    "A key that receives far more requests than others."
   ],
   [
    "Salting",
    "Adding a random or hashed suffix to a key to spread it over several shards."
   ]
  ]
 },
 "producer-flood": {
  "basics": "A queue holds messages until a consumer is ready to process them. It smooths out short bursts. But if a producer sends far more than consumers can handle, the queue just grows. It is like a post office that keeps accepting parcels when the sorters can only handle so many an hour. Here one flood delayed all the normal and urgent work stuck behind it.",
  "steps": [
   "A batch job or buggy client starts publishing millions of messages.",
   "Consumers process at a fixed rate that is much lower than the incoming rate.",
   "Queue depth grows rapidly and the oldest message becomes hours old.",
   "Normal and urgent messages sit behind the flood in the same queue.",
   "Customers see delayed emails, jobs or updates, though nothing appears broken.",
   "The broker may run low on memory or disk as the backlog grows.",
   "On-call throttles the producer, moves the flood to a low-priority queue and purges messages that no longer matter."
  ],
  "advanced": "An unbounded queue hides overload until it becomes a delay problem or a broker resource problem. Compare produced rate with consumed rate and track queue depth and the age of the oldest message, since age maps directly to customer delay. Apply backpressure, by blocking the producer, returning 429 or dropping the lowest priority work. Add per-producer and per-tenant quotas, separate queues by priority so urgent work has its own lane, and set TTLs on messages that go stale. Be careful when purging, since some messages must not be lost and need an explicit rule. A partial fix adds consumers, which just moves the point of failure to the database or another dependency downstream.",
  "terms": [
   [
    "Backpressure",
    "A signal that tells producers to slow down because consumers cannot keep up."
   ],
   [
    "Queue depth",
    "The number of messages waiting in a queue."
   ],
   [
    "TTL",
    "Time to live, how long a message stays valid before it is dropped."
   ]
  ]
 },
 "famous-facebook-bgp": {
  "basics": "The internet finds a company's servers through addresses and routes that the company announces to other networks. This announcement uses a system called BGP, and DNS is the system that turns names into addresses. In this public incident a maintenance command took down the connections between data centers. The company's DNS servers then stopped announcing themselves, so the services could not be found. The tools to fix it also depended on that same network.",
  "steps": [
   "During routine maintenance, a command meant to assess backbone capacity unintentionally took down the backbone connections.",
   "An audit tool that should have stopped the command did not, because of a bug.",
   "With the data centers disconnected, the DNS servers could not reach them and withdrew their BGP routes.",
   "The company's names could no longer be resolved from the internet, and its services became unreachable.",
   "Internal tools also depended on the same network, so engineers had trouble accessing and fixing systems remotely.",
   "Engineers went to the data centers to fix the problem, which slowed the work.",
   "Services were brought back in careful stages, and the company later described changes to its tooling and drills."
  ],
  "advanced": "The published account shows several failures lining up. A command that could disconnect the backbone passed a safety check that had a bug. DNS servers withdrew their routes when they could not reach the data centers, which is a reasonable health rule that became harmful when the whole backbone was lost. The recovery tools shared fate with production, so the usual access path was gone. General lessons are to keep an out-of-band path that shares no network, identity or tooling with production, to guard high-risk commands with checks that are tested, to review health logic that can withdraw routes so one signal cannot remove everything and to rehearse a total loss. Watch external route and DNS monitors, since internal ones may fail with the network.",
  "terms": [
   [
    "BGP",
    "The protocol networks use to announce which addresses they can reach."
   ],
   [
    "DNS",
    "The system that turns names into network addresses."
   ],
   [
    "Out-of-band access",
    "A way to manage systems that does not use the production network."
   ],
   [
    "Backbone",
    "The high-capacity links that connect data centers."
   ]
  ]
 },
 "famous-knight-capital": {
  "basics": "A trading firm sends customer orders to the market through servers running its own order software. Think of eight cashiers who all need the same new instruction sheet, and one of them never got it. That one cashier read the new signal in the old way and sent orders nobody wanted. Nothing stopped it quickly, so the damage grew for about 45 minutes.",
  "steps": [
   "A new feature is released by hand to the servers and one of the eight servers does not get the new code.",
   "The new feature reuses a flag that once meant something else in older code.",
   "Trading opens and the flag is turned on, so the seven updated servers behave as expected.",
   "The one server with old code reads the same flag in the old way and starts sending unintended orders.",
   "Orders keep flowing for roughly 45 minutes while staff look for the cause.",
   "There is no tested way to stop the flow quickly, and the controls on how much the firm could lose were inadequate.",
   "The firm loses hundreds of millions of dollars, per the public findings.",
   "The unwanted behaviour ends only after the old code is dealt with and the system is stopped."
  ],
  "advanced": "The core failure is version drift across a fleet combined with a repurposed feature flag. A flag whose meaning changed between versions is a wire-format break, so mixed-version fleets must be treated as unsafe by default. Good controls are a deploy pipeline that records the version per host and blocks release until all hosts match, plus a post-deploy check that compares a version or build hash exposed by each host. Pre-trade risk limits on notional, order rate and position are the last line of defence because they work no matter which code is running. A partial fix is a better runbook for manual copying. A real fix removes the manual step, deletes dead code paths, and gives operators a tested kill switch that is not tied to the failing hosts.",
  "terms": [
   [
    "Feature flag",
    "A setting that turns a code path on or off without a new release."
   ],
   [
    "Version drift",
    "Hosts in one group that run different versions of the software."
   ],
   [
    "Kill switch",
    "A tested control that stops a behaviour quickly."
   ],
   [
    "Dead code",
    "Old code that is no longer meant to run but is still deployed."
   ]
  ]
 },
 "famous-crowdstrike": {
  "basics": "Security software on a computer gets small data updates, like new lists of things to look out for. This software runs at the deepest level of the operating system, so a mistake there can stop the whole computer. Think of a lock that is fitted into the engine of a car. A bad update made millions of Windows machines crash while starting and keep rebooting. Many had to be fixed by hand.",
  "steps": [
   "A new type of content update is prepared that defines 21 input fields.",
   "The code that feeds it only supplies 20 values.",
   "The checks before release do not catch the mismatch.",
   "The update is sent to a very large number of machines at the same time.",
   "The security component reads past the end of its data and the kernel-level code crashes.",
   "Machines crash at boot and reboot in a loop, so remote tools cannot reach them.",
   "People fix machines one by one using recovery steps, such as removing the faulty file in safe mode.",
   "The vendor withdraws the update and publishes a root cause analysis."
  ],
  "advanced": "The published analysis describes an out-of-bounds read caused by a field count mismatch between a template and the interpreter code, in a component that runs in kernel mode. In kernel mode a fault cannot be caught by the application, so the whole system crashes. The lessons are twofold. First, validators must check content against the same code that interprets it in production, and input count checks and bounds checks belong in the interpreter itself. Second, content that executes with high privilege is a deployment and needs rings, a canary group, health signals and an automatic halt. A partial fix improves one validator. A full fix also stages delivery so that one bad file harms a small slice and gives customers control over timing.",
  "terms": [
   [
    "Kernel",
    "The core of the operating system. A crash here stops the whole machine."
   ],
   [
    "Bounds check",
    "A test that stops code from reading or writing past the end of its data."
   ],
   [
    "Canary",
    "A small first group that gets a change early to catch problems."
   ],
   [
    "Rings",
    "Stages of rollout, from a small group to everyone."
   ]
  ]
 },
 "famous-cloudflare-regex": {
  "basics": "A web protection service checks every request against rules. One rule used a pattern matching tool called a regular expression. That tool can sometimes get stuck trying a huge number of ways to match the same text. Imagine a person trying every route through a maze for each visitor. The rule went live everywhere at once and used all the CPU, so sites showed errors for about 27 minutes.",
  "steps": [
   "A new firewall rule containing a regular expression is prepared and tested.",
   "The rule is deployed to all edge machines worldwide in one step.",
   "Certain request content makes the pattern backtrack a huge number of times.",
   "CPU rises to 100 percent on the machines handling web traffic.",
   "Customers worldwide see 502 errors and traffic drops sharply.",
   "Engineers identify the rule and use a global switch to disable it.",
   "CPU returns to normal and traffic recovers after about 27 minutes."
  ],
  "advanced": "Backtracking engines can take time that grows very fast with input length for some patterns, which is why one request can burn a core. A linear-time engine or a hard CPU or step budget per match removes the failure class. The post-mortem also points to a protection against excessive regex CPU use that was not in place, and to deployment of a rule globally without staging. Watch per-process CPU, request latency and 5xx at the same time, and line them up with the change log. A partial fix is to repair this pattern. A full fix limits cost per rule, rolls rules out in stages with automatic rollback, and keeps an emergency path that does not depend on the overloaded machines.",
  "terms": [
   [
    "Regular expression",
    "A short pattern language used to match text."
   ],
   [
    "Backtracking",
    "When a matcher tries many alternative paths, which can take a very long time."
   ],
   [
    "WAF",
    "A web application firewall that filters requests using rules."
   ],
   [
    "Kill switch",
    "A control that quickly turns a feature or rule off."
   ]
  ]
 },
 "famous-gitlab-delete": {
  "basics": "A database holds a company's live data and backups are copies kept in case it is lost. A backup that has never been restored is like a spare key that was never tried in the lock. An engineer was fixing a copy of the database that had fallen behind. They deleted the data folder on the main server by mistake. The team then found that their backups were not usable, so hours of customer data were lost.",
  "steps": [
   "The replica database falls behind because of heavy load.",
   "An engineer works late at night trying to re-sync it.",
   "The engineer runs a command to remove the data directory but is connected to the primary instead of the replica.",
   "The primary's data starts to disappear and the command is stopped, but most data is already gone.",
   "The team looks for backups and finds regular backups were failing, snapshots were not taken for these machines, and object storage backups were empty.",
   "The best copy left is a snapshot from about six hours earlier.",
   "The team restores from it and loses about six hours of data.",
   "The company publishes a public account of what went wrong."
  ],
  "advanced": "A green backup job proves only that a job ran. It does not prove the output exists, is complete, or can be restored within the time you need. Alert on backup age and size, and run scheduled automatic restore tests that load the data and run a check query. Keep more than one independent method and location so that one silent failure is not fatal. On the human side, destructive commands need clear target identity in the prompt, a confirmation that shows the hostname, and a second person for work on production. A partial fix adds an alert on the backup job. A full fix proves recovery, which is the only thing a backup is for.",
  "terms": [
   [
    "Replica",
    "A copy of a database kept up to date from the main one."
   ],
   [
    "Primary",
    "The main database that accepts writes."
   ],
   [
    "Snapshot",
    "A point-in-time copy of a disk or volume."
   ],
   [
    "Restore test",
    "Loading a backup into a clean system to prove it works."
   ]
  ]
 },
 "famous-s3-typo": {
  "basics": "A big storage service keeps files for many websites and apps. It has hidden internal parts that track where each file is and where new ones should go. An engineer followed a normal playbook to remove a few servers, but the command removed many more. Those internal parts stopped working and many other services, which depend on the storage, failed too. Restarting them took longer than anyone expected.",
  "steps": [
   "An engineer debugging a billing subsystem that is running slower than expected uses a playbook command to remove a few servers.",
   "One input to the command is entered wrongly, so a much larger set of servers is removed.",
   "The removal takes out capacity for the index and placement subsystems in the region.",
   "Requests to store and fetch files start to fail.",
   "Other services that depend on the storage also fail, and the status dashboard cannot update.",
   "Engineers restart the subsystems, which takes longer than expected because they have not been restarted at that scale for years.",
   "Service comes back in stages, and the company publishes a summary and changes the tool."
  ],
  "advanced": "The tool removed capacity too quickly and without a floor on how much must remain. Safer tooling limits the number of nodes removed per operation, limits the rate, and refuses to go below a minimum safe level. The recovery was slow because large metadata subsystems had grown beyond what had been tested through a cold restart, so full-scale restart drills are part of capacity planning. Cell or partition design limits the blast radius so one action touches only one slice. A partial fix is a more careful operator. A full fix makes the dangerous input impossible, and keeps status and runbooks independent of the service they describe.",
  "terms": [
   [
    "Blast radius",
    "How much can be harmed by one failure or one mistake."
   ],
   [
    "Index subsystem",
    "The part that tracks where each object is stored."
   ],
   [
    "Cell",
    "An independent slice of a system that fails separately from others."
   ],
   [
    "Runbook",
    "Written steps for operating or recovering a system."
   ]
  ]
 },
 "famous-roblox-consul": {
  "basics": "In a large system, services need a shared address book to find each other and to read common settings. This address book is run as a small cluster of servers. When it became slow, services could not find each other and even the monitoring tools stopped working. It is like a town where the phone directory and the emergency line both depend on the same office, and the office is overloaded. The outage lasted about 73 hours.",
  "steps": [
   "Load on the service-discovery cluster rises to an unusually high level of reads and writes.",
   "A newer streaming feature in the cluster software causes heavy contention under that load.",
   "Services start to see slow or failed lookups and health checks.",
   "The team suspects hardware and replaces a node, which does not help.",
   "Monitoring that relies on the same cluster loses data, so diagnosis is harder.",
   "A bug in the storage layer that does not reclaim disk space also shows up.",
   "The team removes the problematic feature setting and restores a healthy state.",
   "Services are brought back in controlled waves."
  ],
  "advanced": "The report names two causes. A streaming feature under high concurrent load caused contention, and a bug in the embedded storage engine failed to free disk space after log compaction. The structural problem was shared fate, since all backend services used one cluster and monitoring depended on it too. Watch leader contention, commit latency, snapshot size and disk growth on the coordination nodes. A partial fix turns off the feature. A full fix splits coordination clusters by function or cell, keeps monitoring independent, load tests new features of critical infrastructure at production scale, and rehearses a cold start of the whole fleet.",
  "terms": [
   [
    "Service discovery",
    "A system that lets services look up where others are running."
   ],
   [
    "Control plane",
    "The part of a system that manages other parts rather than serving users."
   ],
   [
    "Contention",
    "Many things fighting for the same resource so all slow down."
   ],
   [
    "Shared fate",
    "When separate things fail together because they share a dependency."
   ]
  ]
 },
 "famous-atlassian-delete": {
  "basics": "A cleanup script is meant to remove old apps that nobody uses. This script was given the wrong kind of ID numbers, so it pointed at whole customer sites instead of apps. It also ran in a mode that deletes for good, with no recycle bin. Hundreds of customers lost their sites and recovery took days. It is like emptying the wrong house when you meant to clear the shed.",
  "steps": [
   "Teams prepare a script to delete unused apps.",
   "The list given to the script contains site IDs instead of app IDs.",
   "The interface accepts them without complaint.",
   "The script runs in permanent delete mode, so deleted items cannot be undone with a normal restore.",
   "Live customer sites disappear. Atlassian's figures vary between updates, from roughly 400 to 775 customers affected.",
   "Some customer contact data is removed too, so reaching customers is harder.",
   "The team stops the script and starts a long manual restore from backups.",
   "Sites are restored in stages, and some customers wait up to two weeks."
  ],
  "advanced": "Two weak designs combined. The API did not distinguish an app ID from a site ID, so a wrong list looked valid, and permanent delete sat beside the routine path. Typed or prefixed identifiers, a dry run that reports counts and types, and a second approver for destructive batches break that chain. A soft delete with a retention window turns a catastrophe into an undo. Restore at scale is its own capability and should be measured, because the restore time often decides the outage length. A partial fix adds a warning. A full fix removes the ability to cause this harm quickly and makes recovery routine.",
  "terms": [
   [
    "Soft delete",
    "Marking data as deleted but keeping it for a time so it can be restored."
   ],
   [
    "Dry run",
    "Running a tool in a mode that only shows what it would do."
   ],
   [
    "Typed identifier",
    "An ID that carries its kind so the wrong kind is rejected."
   ],
   [
    "Blast radius",
    "How much harm one action can cause."
   ]
  ]
 },
 "ic-first-15": {
  "basics": "When something big breaks, many people jump in at once. Without a plan it becomes a crowd of people all trying different things. Imagine a fire where everyone grabs a hose but nobody is in charge. A good response gives people clear jobs in the first few minutes. That keeps the fix fast and keeps everyone else informed.",
  "steps": [
   "An alert fires and several engineers join the channel.",
   "Each starts looking at their own idea and some change production at the same time.",
   "No one writes down what is known or what was changed.",
   "Leaders ask for updates and pull engineers away from the work.",
   "Someone finally names an incident commander and a communications lead.",
   "The commander sets a severity and a regular update time, such as every 15 minutes.",
   "Investigators work on separate parts and the scribe keeps the timeline.",
   "The team picks a safe mitigation first and leaves root cause for later."
  ],
  "advanced": "Early minutes set the shape of the whole incident. The commander owns decisions and coordination and does not debug, because a person deep in a terminal cannot hold the whole picture. Keep one channel, one timeline and one place for status. Make changes one at a time and write them down, otherwise you destroy the evidence needed to learn which action helped. Define severity with clear triggers so that the first step is not an argument. A partial fix is a role list on a wiki. A full fix is practice through game days so the roles feel natural under stress.",
  "terms": [
   [
    "Incident commander",
    "The person who coordinates the response and makes decisions."
   ],
   [
    "Severity",
    "A level that says how bad the impact is and what response is needed."
   ],
   [
    "Scribe",
    "The person who records the timeline during an incident."
   ],
   [
    "Mitigation",
    "An action that reduces the impact even if the cause is not yet known."
   ]
  ]
 },
 "latency-triage": {
  "basics": "Latency means how long something takes. When users say an app is slow, there are many possible causes and plenty of charts. A checklist helps you avoid guessing. Think of a doctor who always checks the same few vital signs first. You ask what changed, how much traffic there is, where the time is spent, and what is running out.",
  "steps": [
   "Users report that the app feels slow.",
   "Engineers open many dashboards and see no clear red number.",
   "The team splits into groups, each blaming its favourite suspect.",
   "Someone asks what changed and finds a deploy or flag change near the start of the slowness.",
   "A trace shows that most of the time is spent in one dependency.",
   "A resource graph for that dependency shows saturation, such as full CPU or a full connection pool.",
   "The team rolls back the change or adds capacity.",
   "Latency returns to the baseline and a marker is added to the dashboards."
  ],
  "advanced": "Start from user-facing impact with the four golden signals of latency, traffic, errors and saturation. Use RED per service and USE per resource to avoid staring at all metrics. Compare percentiles such as p95 and p99 against a baseline, since averages hide tails. Correlate with deploy, flag and traffic markers, then use traces to find where the time goes. Saturation shows up as queueing, so look at queue depth and wait time too. A partial fix is a dashboard with many charts. A full fix is a shared method plus tooling that makes each question quick to answer.",
  "terms": [
   [
    "Golden signals",
    "Latency, traffic, errors and saturation."
   ],
   [
    "RED",
    "Rate, errors and duration, used for services."
   ],
   [
    "USE",
    "Utilisation, saturation and errors, used for resources."
   ],
   [
    "Trace",
    "A record of one request as it moves through services."
   ]
  ]
 },
 "capacity-launch": {
  "basics": "A big launch or holiday sale brings much more traffic than usual. Some parts of a system cannot grow quickly, such as databases and outside vendors. It is like a restaurant that plans to just hire more cooks when a crowd arrives, but the kitchen only has four stoves. Testing ahead of time shows where the first limit is, so you can fix it before real customers hit it.",
  "steps": [
   "A launch date is set and the team plans to watch and scale if needed.",
   "Nobody has tested the system at the expected peak.",
   "On launch day traffic grows several times above normal within minutes.",
   "Caches are cold, so the database receives much more load than usual.",
   "The autoscaler adds pods, but new nodes take minutes to arrive.",
   "A vendor limit is reached and requests start to fail.",
   "Staff on holiday are slow to respond and no one knows who decides.",
   "The team sheds load and fixes the first bottleneck, and then finds the next one."
  ],
  "advanced": "Forecast with the business, then load test to a multiple of the forecast, with a cold cache and realistic traffic mix. Find the first bottleneck, fix it and repeat, since each fix reveals the next limit. Check quotas and rate limits of every dependency, including cloud account limits and third-party APIs, and ask for increases early. Autoscaling has lag from metrics, pod start and node start, so pre-scale instead of relying on it. Define what to shed first and rehearse it in a game day. A partial fix is more servers. A full fix proves headroom, quotas and the degradation plan.",
  "terms": [
   [
    "Load test",
    "Sending artificial traffic to see how the system behaves under pressure."
   ],
   [
    "Headroom",
    "Spare capacity above current need."
   ],
   [
    "Load shedding",
    "Deliberately refusing some work to protect the rest."
   ],
   [
    "Cold cache",
    "A cache that is empty, so every request goes to the source."
   ]
  ]
 },
 "status-comms": {
  "basics": "When a service breaks, customers want to know what is happening. Engineers are busy fixing it, so telling customers is often forgotten. Silence makes people fear the worst. Think of a delayed train with no announcement. A short, honest update with a time for the next one calms people and reduces support calls.",
  "steps": [
   "A service fails and customers notice within minutes.",
   "Engineers focus on the fix and nobody posts publicly.",
   "Customers search social media and support tickets start to pile up.",
   "After two hours the status page still says only that the team is investigating.",
   "Sales and support get different information and tell customers different things.",
   "Someone is named as communications lead and posts an update with scope and the next update time.",
   "Updates continue on schedule even when there is no news.",
   "After recovery a plain-language summary says what happened and what will change."
  ],
  "advanced": "Treat communication as a role with a template, not a favour done in spare time. The first update within about 10 to 15 minutes should say what is affected, what is not known yet, and when the next update will be. Keep a fixed cadence because the gap between updates matters as much as the content. Host the status page away from your own infrastructure, or an outage of your platform takes it down too. Pre-approve wording and escalation paths for executives and legal so that you do not wait for approvals. A partial fix is a status page. A full fix is roles, templates and rehearsal.",
  "terms": [
   [
    "Status page",
    "A public page that shows service health and incident updates."
   ],
   [
    "Comms lead",
    "The person who writes and sends updates during an incident."
   ],
   [
    "Cadence",
    "The regular schedule for updates."
   ],
   [
    "Post-incident summary",
    "A plain description of what happened and what will change."
   ]
  ]
 },
 "registry-outage-scaleout": {
  "basics": "A container image is a packaged copy of an app. A container registry is the place that stores these images, like a warehouse. To start a new copy of an app, the cluster must fetch the image first. If the warehouse is closed, new copies cannot start. Traffic doubles, the autoscaler asks for more copies, and none can arrive.",
  "steps": [
   "Traffic doubles and CPU on existing pods climbs past the target.",
   "The autoscaler raises the desired replica count from 4 to 12.",
   "New pods are scheduled on nodes that do not have the image yet.",
   "The registry is slow or returns rate limit errors, so pulls fail.",
   "Pods show ErrImagePull and then ImagePullBackOff, and retries become slower each time.",
   "Ready replicas stay at 4 while desired stays at 12.",
   "The 4 running pods are overloaded and latency and errors rise.",
   "The team sheds load, points to a mirror, or waits for the registry to recover."
  ],
  "advanced": "Scale-out has a dependency chain beyond the autoscaler. Pods need the image, a node, an IP address, quota and config. Look at kubectl describe pod events, kubelet logs for 429 or timeout responses, and the gap between desired and ready replicas on the autoscaler. Nodes that already cached the image still start pods, so a node-local cache and pre-pull help. A pull-through cache or a mirror in the same region removes the external dependency. The image pull policy matters because Always forces a registry check on every start. A partial fix raises the replica floor. A full fix removes the registry from the critical start path and tests the outage.",
  "terms": [
   [
    "Container registry",
    "A service that stores and serves container images."
   ],
   [
    "ImagePullBackOff",
    "A pod state meaning the image could not be fetched and Kubernetes is waiting before it tries again."
   ],
   [
    "HPA",
    "Horizontal Pod Autoscaler, which changes the number of pods based on a metric."
   ],
   [
    "Pull-through cache",
    "A local copy of a registry that fetches an image once and serves it after that."
   ]
  ]
 },
 "mesh-cert-rotation": {
  "basics": "A service mesh adds a small helper next to every app. The helpers encrypt traffic and check each other's identity using certificates, which are like short-lived ID badges. The badges renew by themselves. When renewal broke, some helpers kept an expired badge and others refused to talk to them. Some calls worked and some did not, which made it hard to understand.",
  "steps": [
   "The mesh issues each sidecar a certificate that lasts a short time.",
   "A fault in the certificate issuer, trust bundle or renewal path stops new certificates from being issued.",
   "Sidecars try to renew and fail quietly.",
   "Certificates expire one by one at different times.",
   "Peers reject the expired certificates with handshake errors.",
   "About 30 percent of calls between some services fail with connection resets.",
   "Restarting a pod gets it a fresh certificate only if the issuer works again.",
   "The team repairs the issuer and restarts affected pods."
  ],
  "advanced": "Because certificates expire at different moments, the failure is partial and follows pods, not endpoints. Check proxy logs for certificate or handshake errors, the certificate expiry metric per workload, and issuance error counts on the mesh control plane. Fix the root cause before restarting, or the restarted pods fail again. Permissive mode can bridge the gap but it drops mutual authentication and encryption, so time-box it. Lifetime is a tradeoff. Shorter lifetimes reduce exposure if one leaks and increase the dependency on the issuer. A partial fix is a restart. A full fix alerts on time to expiry and on issuance failure, and rehearses root CA rotation.",
  "terms": [
   [
    "Sidecar",
    "A helper proxy that runs next to an app and handles its network traffic."
   ],
   [
    "Certificate",
    "A signed digital badge that proves identity and enables encryption."
   ],
   [
    "Trust bundle",
    "The set of root certificates that peers accept."
   ],
   [
    "Permissive mode",
    "A mesh setting that allows both encrypted and plain traffic."
   ]
  ]
 },
 "reconnect-storm": {
  "basics": "Some apps keep a long-lived connection open to a server, like a phone call that stays on. When the server restarts, every call drops at once. All the clients then try to call back at the same moment. The server cannot handle that many new calls together and fails again. This repeating crowd is called a thundering herd.",
  "steps": [
   "A gateway pod is restarted for a normal deploy.",
   "Tens of thousands of clients lose their connection at the same moment.",
   "Each client waits the same fixed delay, such as one second, and retries.",
   "All retries arrive together as one big wave.",
   "The new pods spend their CPU on TLS handshakes and login for every client.",
   "The pods slow down or fail health checks and are restarted.",
   "The next wave of retries arrives and the cycle repeats every second or so.",
   "Errors continue for minutes until the retries spread out or the load is limited."
  ],
  "advanced": "Identical retry logic synchronises clients, so it behaves like one huge client. Exponential backoff alone is not enough, because clients that started together still stay aligned. Full jitter, which picks a random delay between zero and the cap, spreads them out. Server-side controls matter too, such as a per-pod accept rate, a draining period that sends clients a random reconnect delay, and cheap session resumption so a reconnect skips the expensive login. Watch new connections per second, handshake CPU and the accept queue. A partial fix is more pods. A full fix de-synchronises the clients and limits the intake rate.",
  "terms": [
   [
    "Thundering herd",
    "Many clients acting at the same time and overloading a server."
   ],
   [
    "Backoff",
    "Waiting longer after each failed attempt before retrying."
   ],
   [
    "Jitter",
    "Random variation added to a delay so clients do not move together."
   ],
   [
    "Draining",
    "Gracefully moving connections away from a server before it stops."
   ]
  ]
 },
 "hot-key-cache": {
  "basics": "A cache is a fast memory that holds popular data so the database is not asked every time. A big cache is split over many machines and each key lives on one of them. If one item suddenly becomes very popular, the one machine that holds it takes all the requests. It is like one checkout lane in a store getting the whole queue while other lanes stand empty.",
  "steps": [
   "A promotion or a viral link makes one item very popular.",
   "Requests for that key rise sharply.",
   "All of them go to the one cache node that owns the key.",
   "That node reaches 100 percent CPU and its network link fills.",
   "Requests for that node, including other keys on it, begin to time out.",
   "Averages across the cluster still look healthy, so dashboards say little.",
   "Adding more nodes does not help because the key still lives on one node.",
   "The team adds a local cache or copies of the key and load spreads out."
  ],
  "advanced": "Consistent hashing balances key count and says nothing about access frequency. Look at per-node CPU, bytes out and command rate, then sample key access, for example with the cache's built-in hot key tooling or a proxy that counts by key. In-process caching with a short TTL and request coalescing cut load on the shared cache a lot. Key salting spreads reads over several copies, but writes and invalidation must touch every copy, so the copy count should stay small. For public content a CDN is the better layer. A partial fix adds nodes. A full fix handles skew in design, detection and load tests.",
  "terms": [
   [
    "Hot key",
    "A single cache key that receives a very large share of traffic."
   ],
   [
    "Shard",
    "One part of a data set that lives on its own node."
   ],
   [
    "TTL",
    "Time to live, how long a cached value is kept before it expires."
   ],
   [
    "Request coalescing",
    "Combining many identical requests into one call to the source."
   ]
  ]
 },
 "tls-handshake-cpu": {
  "basics": "When your browser connects securely to a site, both sides first agree on secret keys. This opening conversation is called a TLS handshake and it takes real computing work. If every request opens a new connection, the server repeats that work again and again. After a restart or a spike, the CPU can be mostly busy with this opening conversation instead of serving pages.",
  "steps": [
   "A server restarts or a traffic spike brings many new clients.",
   "Clients open new connections, and each needs a full handshake.",
   "The key exchange and signature work uses CPU on each handshake.",
   "CPU climbs while the application code itself stays mostly idle.",
   "Latency rises for everyone, including clients that were already connected.",
   "Profiles show cryptography functions on top.",
   "The team terminates TLS at an edge layer or adds capacity.",
   "Keep-alive and session resumption bring handshakes per second down and CPU recovers."
  ],
  "advanced": "Look at new connections per second against requests per second. A ratio near one means almost no reuse. Check the resumption rate and the certificate key type, since RSA signing costs more than ECDSA at the same security level. TLS 1.3 gives one-round handshakes and resumption through tickets, and HTTP/2 or HTTP/3 multiplex many requests on one connection. Session ticket keys need rotation and sharing across servers, or resumption fails behind a load balancer. Terminating at the edge moves the cost, so size that layer for handshakes. A partial fix is more CPU. A full fix cuts the number of handshakes.",
  "terms": [
   [
    "TLS handshake",
    "The opening exchange that sets up an encrypted connection."
   ],
   [
    "Session resumption",
    "Reusing earlier handshake results to skip most of the work."
   ],
   [
    "Keep-alive",
    "Holding a connection open to send many requests over it."
   ],
   [
    "ECDSA",
    "A signature type that is cheaper than RSA for the server."
   ]
  ]
 },
 "batch-job-starves-oltp": {
  "basics": "A database serves customers, and a nightly job also reads huge amounts of it to build reports. Both share the same machine. It is like a shop doing a full stock count while customers are still trying to buy. The job grabs disk, CPU and memory, so customer queries slow down and some time out. When the job ends, things go back to normal.",
  "steps": [
   "A scheduled report starts at a busy hour.",
   "It runs a huge scan on the same database that serves customers.",
   "Disk reads rise and the memory cache fills with data from the scan.",
   "Customer queries that were fast now wait for CPU and disk.",
   "Connections pile up as each request takes longer.",
   "Timeouts and errors increase and the app looks broken.",
   "The job eventually finishes, or someone stops it.",
   "Latency returns to normal until the next scheduled run."
  ],
  "advanced": "The signature is a failure pattern that follows a schedule. Check active sessions for a long-running statement from one role, disk throughput, cache hit rate and lock waits. Heavy reads on a primary can also delay vacuum and increase replication lag. Move analytics to a replica or warehouse, and give the job its own role with a statement timeout and resource limits. Chunk work with keyset pagination rather than OFFSET so each batch is cheap and can be paused. Add sleeps between batches and alert on overruns. A partial fix is moving the schedule. A full fix isolates the workload so it cannot hurt customers at any hour.",
  "terms": [
   [
    "OLTP",
    "Online transaction processing, the many small queries from live users."
   ],
   [
    "Buffer cache",
    "Memory where the database keeps recently used data."
   ],
   [
    "Read replica",
    "A copy of the database used for reads."
   ],
   [
    "Keyset pagination",
    "Paging by the last seen key instead of by offset, which stays fast."
   ]
  ]
 },
 "pdb-blocks-drain": {
  "basics": "A PodDisruptionBudget is a rule in Kubernetes that says how many copies of an app may be down at the same time. It protects users during maintenance. But if the rule says no copy may ever be down, then nothing can be moved. A node that needs to be emptied for an upgrade stays stuck. The safety rule has become a roadblock.",
  "steps": [
   "A team sets a budget so that all replicas must stay available.",
   "Months later a node upgrade starts and the node is drained.",
   "The drain tries to evict a pod from the app.",
   "The budget allows zero disruptions, so the eviction is refused.",
   "The drain retries again and again and prints that it would violate the budget.",
   "The upgrade hangs for hours and the node stays cordoned.",
   "An engineer scales the app up by one or edits the budget.",
   "The pod moves, the drain finishes and the upgrade continues."
  ],
  "advanced": "Check kubectl get pdb for ALLOWED DISRUPTIONS and the app's ready replica count. The allowed number is computed from healthy pods, so an unready pod can reduce it to zero even when the budget looks fine. A budget with minAvailable equal to replicas, or one replica with minAvailable 1, can never allow a voluntary eviction. maxUnavailable is easier to reason about. Autoscaler scale-down and node rotation both respect the budget, so a stuck one can block cost savings too. Spread pods over zones so one node loss is safe. A partial fix is editing the budget during an upgrade. A full fix is a policy check and regular drain tests.",
  "terms": [
   [
    "PodDisruptionBudget",
    "A Kubernetes rule limiting how many pods of an app can be down during voluntary disruptions."
   ],
   [
    "Drain",
    "Safely evicting pods from a node before maintenance."
   ],
   [
    "Eviction",
    "Asking Kubernetes to stop a pod so it can move elsewhere."
   ],
   [
    "Cordon",
    "Marking a node so no new pods are placed on it."
   ]
  ]
 },
 "hpa-flapping": {
  "basics": "An autoscaler adds or removes copies of an app depending on a measurement such as CPU use. If it reacts too fast, it can fight itself. More copies lower the CPU, so it removes some, then the CPU rises, so it adds some. It is like a heater that turns on and off every few seconds. The app keeps changing size and users feel the bumps.",
  "steps": [
   "Traffic sits close to the scaling threshold.",
   "Average CPU goes above the target and the autoscaler adds pods.",
   "The average falls below the target because the load is now shared.",
   "After a short window the autoscaler removes pods.",
   "The average rises again and the cycle repeats every few minutes.",
   "Replica count swings between 4 and 12.",
   "Each scale-down moves connections and each new pod needs warm-up, so latency spikes.",
   "Costs and cold starts rise and nothing is stable."
  ],
  "advanced": "This is a feedback loop with delay and without enough damping. The default scale-down stabilization is several minutes, but a custom short window removes it, and a bursty metric still causes swings. Look at the replica count graph next to the metric and the HPA events. Use behavior policies to limit how many pods are removed per period. Pick a smoother or leading metric, such as requests per second per pod, instead of instantaneous CPU. Fast startup and readiness gates stop cold pods from hurting latency. A partial fix is a higher minimum. A full fix makes the loop grow fast, shrink slowly and respond to a stable signal.",
  "terms": [
   [
    "HPA",
    "Horizontal Pod Autoscaler, which changes pod count from a metric."
   ],
   [
    "Stabilization window",
    "A period over which the autoscaler looks back before it shrinks."
   ],
   [
    "Flapping",
    "Rapid repeated switching between two states."
   ],
   [
    "Readiness gate",
    "A check that keeps a pod out of traffic until it is ready."
   ]
  ]
 },
 "node-scaleup-lag": {
  "basics": "In a cluster, apps run in pods and pods run on nodes, which are machines. Adding a pod is quick, but adding a machine is slow. It must be requested from the cloud, started, joined to the cluster and prepared. It is like adding a table to a restaurant that has no more room, so you must build a new room first. During a burst, pods wait while the burst passes.",
  "steps": [
   "A traffic burst arrives and the autoscaler asks for more pods.",
   "The existing nodes have no room, so new pods stay Pending.",
   "The node autoscaler asks the cloud for new machines.",
   "The machines boot, join the cluster and pull images, which takes several minutes.",
   "Meanwhile the existing pods are overloaded and latency rises.",
   "Four to seven minutes later the new nodes become ready and the pods start.",
   "By then the burst is often already over.",
   "The cost was paid in customer errors."
  ],
  "advanced": "Pod scaling takes seconds, node scaling takes minutes, and the slowest layer defines your reaction time. Look for FailedScheduling events, the time from Pending to Running, and provisioning logs of the node autoscaler. Capacity errors for one instance type can stall you completely, so allow several types and zones. Low priority placeholder pods keep warm headroom that real pods preempt instantly. Pre-baked node images and image pre-pull cut node start time. Inflated resource requests waste space, so right-size them. A partial fix raises the node minimum. A full fix measures Pending to Ready as an SLI and reserves headroom on purpose.",
  "terms": [
   [
    "Pending",
    "A pod state meaning it is waiting for a node."
   ],
   [
    "Node autoscaler",
    "A tool that adds or removes machines for the cluster."
   ],
   [
    "Placeholder pod",
    "A low priority pod that holds space and yields it to real pods."
   ],
   [
    "Resource request",
    "The amount of CPU and memory a pod asks the scheduler to reserve."
   ]
  ]
 },
 "conntrack-table-full": {
  "basics": "The Linux kernel keeps a list of every network connection that passes through it so it can apply firewall and address translation rules. The list has a fixed size. On a busy machine with many short connections, it can fill up. When it is full, new connections are silently dropped. It is like a coat check that runs out of tickets, so new guests cannot leave their coats.",
  "steps": [
   "Traffic grows or a client stops reusing connections.",
   "Each new connection adds an entry to the tracking table.",
   "Closed connections stay in the table for a timeout period.",
   "The table reaches its maximum size on a busy node.",
   "The kernel logs that the table is full and drops new packets.",
   "Connections time out at connect on that node, while CPU and memory look fine.",
   "The problem follows nodes that host chatty pods.",
   "The team raises the limit or reduces connection churn and the drops stop."
  ],
  "advanced": "Compare the current conntrack count to nf_conntrack_max and watch the insert failed and drop counters in conntrack statistics. The timeout for connections in TIME_WAIT and for idle established connections both affect how long entries live. Raising the limit also needs a matching hash size and uses kernel memory. The real fix is fewer connections through keep-alive and pooling, and lower timeouts where safe. Some dataplanes based on eBPF skip conntrack for service traffic. Alert at a usage level well below full. A partial fix is a bigger table. A full fix reduces churn and monitors the fill level.",
  "terms": [
   [
    "conntrack",
    "The kernel feature that tracks the state of network connections."
   ],
   [
    "NAT",
    "Network address translation, which rewrites addresses on packets."
   ],
   [
    "kube-proxy",
    "The Kubernetes component that sets up service routing rules."
   ],
   [
    "Connection churn",
    "The rate at which connections are opened and closed."
   ]
  ]
 },
 "mtu-blackhole": {
  "basics": "Every network link can carry packets only up to a certain size, called the MTU. A tunnel adds extra wrapping, so the usable size gets smaller. Normally a device tells the sender to use smaller packets. If a firewall blocks that message, the sender never learns. Small packets get through and large ones vanish, like a parcel that is too big for a door nobody told you about.",
  "steps": [
   "A new tunnel or VPN is put into the path.",
   "The tunnel adds headers, so the usable packet size shrinks.",
   "Small requests and health checks still fit and pass.",
   "A large packet is sent with the do-not-fragment bit set.",
   "The router that cannot forward it sends an ICMP message saying the packet is too big.",
   "A firewall drops that ICMP message, so the sender never sees it.",
   "The sender keeps retrying the same large packet and the transfer hangs until timeout.",
   "Lowering the MTU or clamping MSS makes the packets fit and transfers work."
  ],
  "advanced": "This is a path MTU discovery failure. It depends on ICMP fragmentation needed messages, or the packet too big message in IPv6, reaching the sender. Test with ping using the do-not-fragment option and increasing sizes to find the real limit, and confirm with a packet capture that shows retransmitted full-size segments. Clamping TCP MSS at the tunnel edge fixes TCP without relying on ICMP, but it does not help UDP. Set a consistent MTU across overlays and underlays and account for every encapsulation layer. A partial fix is a lower MTU on one host. A full fix handles the whole path and keeps the needed ICMP types allowed.",
  "terms": [
   [
    "MTU",
    "Maximum transmission unit, the largest packet a link can carry."
   ],
   [
    "MSS",
    "Maximum segment size, the largest chunk of data TCP puts in one packet."
   ],
   [
    "ICMP",
    "A control message protocol used for network error reports."
   ],
   [
    "Path MTU discovery",
    "How a sender learns the smallest packet size that works along a path."
   ]
  ]
 },
 "idle-timeout-mismatch": {
  "basics": "Between a client and a server there are often devices such as load balancers that close connections which stay quiet for too long. The client may not know that. It keeps the connection in a pool and tries to use it later. It is like phoning a friend who already hung up. The first request on that dead connection fails, but a retry works.",
  "steps": [
   "A client opens a connection and keeps it in a pool for reuse.",
   "No traffic flows on it for about a minute.",
   "The load balancer reaches its idle timeout and drops the connection state.",
   "The client still believes the connection is open.",
   "The client sends a new request on the old connection.",
   "The load balancer or server answers with a reset, or the request fails with a 502.",
   "The client retries on a fresh connection and succeeds.",
   "This repeats as a small trickle of random errors after quiet periods."
  ],
  "advanced": "The idle timeout of every hop matters, including NAT gateways and firewalls. Compare the connection pool max idle time with the shortest timeout on the path. The client pool should drop idle sockets before the layer that silently kills them. A server behind a proxy should keep connections open longer than that proxy, or the server closes first and the proxy forwards a request into a closed socket. Keepalive probes help keep state alive in middle devices. Retries are safe only for idempotent requests. A partial fix is a retry. A full fix orders the timeouts and writes them in one place.",
  "terms": [
   [
    "Idle timeout",
    "How long a connection may stay quiet before a device closes it."
   ],
   [
    "Connection pool",
    "A set of open connections kept for reuse."
   ],
   [
    "Keepalive",
    "Small periodic traffic that shows a connection is still in use."
   ],
   [
    "Idempotent",
    "A request that is safe to repeat with the same result."
   ]
  ]
 },
 "long-transaction-bloat": {
  "basics": "Many databases keep old versions of rows for a while so that readers see a steady view. A cleanup process removes old versions when nobody needs them anymore. If one transaction stays open for days, the cleanup cannot remove anything newer than it. It is like a librarian who can never throw out old magazines because one reader might still want them. Tables grow and get slower.",
  "steps": [
   "An application opens a transaction and never finishes it, so the session sits idle in transaction.",
   "Normal updates and deletes keep creating old row versions.",
   "Cleanup runs but cannot remove versions that the old transaction might still see.",
   "Dead rows pile up and tables and indexes grow.",
   "Queries have to scan more pages and become slower week by week.",
   "Disk usage keeps rising even though live data is not growing.",
   "An engineer finds the oldest transaction by its start time.",
   "The transaction is ended, cleanup runs, and growth stops, but the space may need a rebuild."
  ],
  "advanced": "In PostgreSQL, the oldest transaction snapshot sets the horizon for vacuum, and replication slots or prepared transactions can hold it back too. Look at pg_stat_activity ordered by transaction start, dead tuple counts in table statistics and vacuum activity. Idle in transaction timeouts and statement timeouts stop the leak at its source, and a separate role with other limits serves legitimate long jobs. Vacuum marks space as reusable but does not usually return it to the operating system, so severe bloat needs an online rebuild with the right tool. Alert on the age of the oldest transaction. A partial fix is a single vacuum. A full fix removes what holds the horizon back.",
  "terms": [
   [
    "MVCC",
    "Multi-version concurrency control, which keeps old row versions so readers do not block writers."
   ],
   [
    "Vacuum",
    "The process that clears dead row versions and frees space for reuse."
   ],
   [
    "Bloat",
    "Wasted space in tables and indexes from dead rows."
   ],
   [
    "Idle in transaction",
    "A session that began a transaction and is waiting without doing work."
   ]
  ]
 },
 "int-id-overflow": {
  "basics": "Many tables give each new row the next number, like a ticket machine. A common number type can only count up to about 2.1 billion. Years ago that looked like plenty. When the counter hits the limit, no new rows can be added and inserts fail. Changing the type on a huge table is slow, so the repair feels urgent.",
  "steps": [
   "A table is created years ago with a 32-bit integer ID column.",
   "The table grows steadily and nobody tracks how close the ID is to the limit.",
   "The sequence passes about 2.1 billion.",
   "The next insert fails with a value out of range error.",
   "Everything that writes to that table starts to fail while the rest of the system works.",
   "Changing the column type needs a rewrite that can lock the table for hours.",
   "Engineers use a short bridge if one exists and start an online migration.",
   "The new column is filled in batches, then reads and writes are switched over."
  ],
  "advanced": "Check every sequence and every integer primary key and foreign key, since a referencing column may be smaller than the one it points to. Compute the growth rate to predict the date and alert at set percentages of the range. A direct ALTER of the type rewrites the table and takes a strong lock in many engines, so use expand and contract. Add a new bigint column, backfill in batches, keep it in sync with a trigger or application writes, switch reads, then drop the old one. A bridge such as using the negative range works only if clients accept negative IDs. A partial fix delays the date. A full fix removes the ceiling.",
  "terms": [
   [
    "Sequence",
    "A database object that hands out the next number."
   ],
   [
    "Primary key",
    "A column that uniquely identifies each row."
   ],
   [
    "Expand and contract",
    "A migration style that adds the new thing, moves traffic, then removes the old thing."
   ],
   [
    "Backfill",
    "Copying old data into a new column or table in the background."
   ]
  ]
 },
 "n-plus-one": {
  "basics": "To show a list, code often asks the database for the list once and then asks again for details of each item. For 10 items that is 11 questions, which is fine. For 5000 items that is 5001 questions. Each question has travel time, so the page becomes very slow. It is like going to the shop once for each item on your shopping list.",
  "steps": [
   "A page loads a list of items with one query.",
   "The code loops over the items and runs one more query for each, often hidden behind an object property.",
   "With the small data set in development this is 11 queries and it feels fast.",
   "A customer with thousands of rows opens the page in production.",
   "Thousands of small queries run for one request.",
   "Network round trips and connection use add up and latency grows with data size.",
   "The database shows huge call counts for one cheap statement.",
   "Eager loading or a join turns it into two or three queries and the page is fast again."
  ],
  "advanced": "The cost is round trips and per-query overhead, so each query being fast does not help. Look in traces for repeated identical spans and in pg_stat_statements or the equivalent for a statement with very high calls and low mean time. Fix with joins, batched loading by a list of keys, or eager loading in the ORM, and always paginate lists. Watch out for the opposite problem, since a large join can return duplicated rows and fetch columns that are not needed. Tests that count queries per request catch regressions, as do development tools that show the count. A partial fix is a cache. A full fix changes the access pattern and measures work per request.",
  "terms": [
   [
    "N plus one",
    "One query for a list plus one extra query per item."
   ],
   [
    "ORM",
    "A library that maps database rows to objects in code."
   ],
   [
    "Eager loading",
    "Fetching related data in advance in a few queries."
   ],
   [
    "Round trip",
    "One request to the database and its response."
   ]
  ]
 },
 "negative-cache-outage": {
  "basics": "A cache stores answers to save work. Some caches also remember failures and empty answers, so a broken source is not asked again and again. That is fine for a real not found. But if the cache stores a temporary error and keeps it for an hour, the problem lasts long after the source is fixed. It is like writing the shop is closed on a sign during lunch and forgetting to remove it.",
  "steps": [
   "A data source has a brief outage of a few minutes.",
   "Requests fail or return empty results during that time.",
   "The cache stores the failed or empty responses with a normal long TTL.",
   "The source recovers and works again.",
   "The cache keeps serving the stored failures to users.",
   "Users see not found or empty results for up to an hour.",
   "Engineers check the source and it looks healthy.",
   "A purge of the affected keys fixes it at once."
  ],
  "advanced": "Look at what is actually stored for the bad keys, such as status codes and body size, and compare their TTL to normal ones. Never cache transient errors such as timeouts and 5xx. Cache a true not found for a short time and mark it, because a cached miss protects the source from repeated lookups. HTTP caches follow the caching headers, and some caches apply default lifetimes to error status codes, so set the headers on errors explicitly. DNS has the same idea with negative caching. Serving stale good data during an outage, with a limit, is better than caching a failure. A partial fix is a purge. A full fix changes what may be stored.",
  "terms": [
   [
    "Negative caching",
    "Storing a not found or error result in a cache."
   ],
   [
    "TTL",
    "How long a cached item is kept."
   ],
   [
    "Purge",
    "Removing items from a cache on purpose."
   ],
   [
    "Serve stale",
    "Returning an old cached value when the source is failing."
   ]
  ]
 },
 "cdn-vary-poisoning": {
  "basics": "A CDN is a network of servers that keep copies of pages near users. It decides whether two requests are the same by looking at the address and a few headers. If a page changes by user, for example by language or login, and the CDN does not know, it saves the first version and shows it to everyone. A person can then see another person's page, like a shared newspaper with someone's private letter printed in it.",
  "steps": [
   "A page or API response depends on a cookie or a header such as language.",
   "The response does not say that it is private or that it varies.",
   "The first user requests the page and the CDN stores the response.",
   "Another user asks for the same URL.",
   "The CDN sees a cache hit and returns the stored copy.",
   "The second user sees the first user's language or personal data.",
   "Support gets reports and engineers see the same URL with different bodies.",
   "A purge and a private or no-store header stop the leak."
  ],
  "advanced": "The cache key must contain everything the response depends on. The Vary header tells caches which request headers change the response, but high cardinality headers make the hit rate poor. For personal data, Cache-Control private or no-store is the safer instruction, and shared caches must not store responses that carry credentials unless the response allows it. Check CDN logs for hits on authenticated paths and compare bodies for the same URL from two identities. Treat caching as opt-in per path, and keep personalised APIs on a separate path or host. A partial fix is a purge. A full fix sets correct headers and adds a two-user test.",
  "terms": [
   [
    "CDN",
    "A content delivery network that serves cached copies from servers near users."
   ],
   [
    "Cache key",
    "The values used to decide if two requests share a cached response."
   ],
   [
    "Vary",
    "An HTTP header that lists request headers that change the response."
   ],
   [
    "Cache-Control",
    "An HTTP header that tells caches how to store a response."
   ]
  ]
 },
 "out-of-order-events": {
  "basics": "A message queue passes events from one part of a system to another, like a conveyor belt. Events for the same order or user should be handled in the order they happened. But retries and several workers can shuffle the line. If a worker blindly applies whatever arrives, an old event can overwrite newer data. Then the screen shows the wrong status and nobody can say why.",
  "steps": [
   "A producer sends event 1 (order shipped) and then event 2 (order cancelled) for the same order, a few milliseconds apart.",
   "Event 1 fails on its first delivery attempt because a consumer is slow, so the broker schedules a retry.",
   "Event 2 goes to a different consumer and is applied right away, so the read model says cancelled.",
   "The retry of event 1 arrives about 30 seconds later and the consumer applies it without checking its age.",
   "The read model now says shipped, while the source of truth says cancelled.",
   "A customer sees the wrong status and support cannot reproduce it because the timing was lucky.",
   "Engineers rebuild the read model from the source and add a version check so stale events are dropped."
  ],
  "advanced": "Most brokers order messages only within a partition, so the partition key must be the entity ID. Retries, consumer rebalances and republishing from a dead letter queue all break even that guarantee. A version or sequence number written by the single owner of the entity lets the consumer do a conditional update such as apply only if the new version is higher. Timestamps are a weak substitute because of clock skew between producers. Compare the source and the copy on a schedule and watch the age of the oldest unprocessed message. A partial fix is a single consumer, which gives ordering but caps throughput and still breaks on redelivery after a crash.",
  "terms": [
   [
    "Partition",
    "A slice of a queue. Order is kept only inside one slice."
   ],
   [
    "Read model",
    "A copy of data shaped for fast reads, built from events."
   ],
   [
    "Idempotent",
    "Safe to run more than once with the same result."
   ],
   [
    "Sequence number",
    "A counter on each event that shows which one is newer."
   ]
  ]
 },
 "visibility-timeout-duplicates": {
  "basics": "When a worker picks a job from a queue, the queue hides it for a set time so nobody else takes it. This hiding time is called a visibility timeout. Think of a library book on loan with a due date. If the worker is slower than the due date, the queue assumes it died and lends the job to a second worker. Both finish the job, so the customer gets two emails or two charges.",
  "steps": [
   "A worker receives a job and the queue hides it for 30 seconds.",
   "The job normally takes 5 seconds, so nobody ever noticed the short timeout.",
   "One day a large job takes 45 seconds because a downstream call is slow.",
   "At 30 seconds the job becomes visible again and a second worker receives it.",
   "Both workers finish and both perform the side effect, such as sending an email or charging a card.",
   "The first worker tries to delete the message with an expired receipt and the delete fails or is ignored.",
   "Customers see duplicates only on the slowest jobs, which makes the bug look random until someone compares timings."
  ],
  "advanced": "The receipt handle from the first receive becomes stale after the timeout, so a late delete can fail and the second copy stays valid. Fixes are layered. Set the timeout above the p99.9 job time, extend it with a heartbeat while the job runs, and make the effect idempotent with a key stored atomically with the result. Check the metric for age of oldest message and the receive count on each message. A high receive count with a successful earlier run is the signature of this bug. Only raising the timeout is a partial fix, because it delays retries of truly dead workers and still fails on the next unusually slow job.",
  "terms": [
   [
    "Visibility timeout",
    "How long a queue hides a message while one worker handles it."
   ],
   [
    "At-least-once delivery",
    "The queue promises a message arrives one or more times, never zero."
   ],
   [
    "Idempotency key",
    "A unique ID that lets a system spot and ignore a repeated request."
   ],
   [
    "Heartbeat",
    "A regular signal that says this worker is still alive and working."
   ]
  ]
 },
 "exactly-once-myth": {
  "basics": "Sending a message over a network can always go wrong in a way where the sender does not know if it arrived. Imagine mailing a letter and never getting the receipt. You might send it again, and now the other side has two copies. People often hear that a broker offers exactly-once delivery and stop protecting against duplicates. Then a retry applies a payment twice.",
  "steps": [
   "A handler receives a payment event and writes it to a database.",
   "The handler sends the acknowledgement back to the broker, but the network drops it.",
   "The broker waits, sees no acknowledgement and delivers the same event again.",
   "The handler has no dedupe, so it applies the payment a second time.",
   "A customer is charged twice, or a balance is wrong.",
   "Nobody expects this because the design review said the broker is exactly-once.",
   "The team adds a table of processed event IDs and checks it in the same transaction as the state change."
  ],
  "advanced": "Exactly-once claims are normally scoped to a pipeline where reading, processing and writing happen inside one transactional system. The guarantee stops at any external call such as an email, a payment API or a second database. The reliable pattern is at-least-once delivery plus idempotent effects. Store the event ID with the result in the same transaction as the state change, and pass an idempotency key to external APIs that support one. Publishing needs the same care. A transactional outbox avoids the gap between committing data and publishing the event. Watch redelivery counts and the duplicate rate per handler. A dedupe window that expires before the longest possible retry is a partial fix.",
  "terms": [
   [
    "Acknowledgement",
    "A reply that tells the broker a message was handled."
   ],
   [
    "Idempotent",
    "Safe to repeat without changing the result."
   ],
   [
    "Transactional outbox",
    "Saving the event in the same database transaction as the data, then publishing it later."
   ],
   [
    "Delivery guarantee",
    "A rule about how often a message may arrive."
   ]
  ]
 },
 "logging-takes-down-service": {
  "basics": "Applications write log lines so people can debug them later. A log agent collects those lines and sends them to a central place. If that central place is slow, the lines pile up. Like a sink with a blocked drain, the water backs up into the room. If the app waits for each log write, it slows down too, and a tool meant to help becomes the problem.",
  "steps": [
   "A retry storm makes services write error lines at ten times the normal rate.",
   "The log collector cannot keep up and its queue grows.",
   "Agents on each host buffer the lines in memory or on disk and the buffers grow.",
   "Application threads that write logs synchronously start to block on a full buffer.",
   "Request latency climbs, queues build up and health checks start to fail.",
   "Hosts run low on memory or disk and some processes are killed.",
   "Engineers turn off log shipping and the service recovers within a minute or two."
  ],
  "advanced": "Check where the log call sits. A synchronous write to a pipe, a socket or a full disk will block the request thread. Bounded in-memory queues with a drop policy keep the app responsive, and you should count drops as a metric. Watch agent memory, disk buffer size, and the lag between write time and ingest time. Disk buffers need a hard cap or they fill the node volume and hurt every pod on it. A partial fix is a bigger buffer, which only delays the failure. The better fix is to rate limit noisy loggers at the source and to give the agent its own resource limits so it cannot starve the app.",
  "terms": [
   [
    "Log agent",
    "A small program on a host that reads logs and ships them elsewhere."
   ],
   [
    "Backpressure",
    "A slow consumer forcing the producer to slow down or wait."
   ],
   [
    "Bounded buffer",
    "A queue with a fixed maximum size."
   ],
   [
    "Drop policy",
    "A rule for what to discard when the buffer is full."
   ]
  ]
 },
 "healthcheck-checks-db": {
  "basics": "A health check is a small question the platform asks each server, such as are you OK to receive traffic. If the answer is no, the server is removed or restarted. Some teams make the check ask the database too. When the database stumbles for a few seconds, every server answers no at the same moment. The platform pulls them all out, and a small hiccup becomes a full outage.",
  "steps": [
   "The database has a failover or a slow patch that lasts about 20 seconds.",
   "Each pod's health endpoint runs a database query and the query times out.",
   "All pods fail the check within the same few seconds.",
   "The load balancer marks every pod unhealthy and the service returns errors for all users.",
   "The platform restarts pods that fail the liveness check, and they all reconnect at once.",
   "The database comes back but is hit by a flood of new connections.",
   "The outage lasts several minutes, much longer than the database problem."
  ],
  "advanced": "Separate the probes. Liveness should test only that the process is not stuck, for example the event loop answers. Readiness should reflect whether this pod can serve and should not fail for a dependency that every pod shares, because removing all pods cannot help. A deep endpoint can report dependency state for dashboards. If the load balancer has a fail-open or panic threshold, know its value, because it may keep sending traffic when all targets are unhealthy. Watch pod restarts, ready pod count and connection counts on the database. Also add jitter and backoff to reconnects, or the recovery itself causes a storm.",
  "terms": [
   [
    "Liveness probe",
    "A check that decides if a process should be restarted."
   ],
   [
    "Readiness probe",
    "A check that decides if a process should receive traffic."
   ],
   [
    "Reconnect storm",
    "Many clients reconnecting at once and overloading a server."
   ],
   [
    "Graceful degradation",
    "Serving less instead of failing completely."
   ]
  ]
 },
 "dst-timezone-bug": {
  "basics": "Clocks in many countries move forward one hour in spring and back one hour in autumn. That means one local hour is missing once a year and another happens twice. Code that treats a day as always 24 hours, or stores local times, gets confused on those nights. A billing job might run twice or never.",
  "steps": [
   "A nightly job is scheduled for 02:30 local time.",
   "On the spring change night the clock jumps from 02:00 to 03:00, so 02:30 never happens.",
   "The scheduler skips the job or runs it at an odd moment, and one day of usage is not billed.",
   "In autumn the hour from 01:00 to 02:00 happens twice.",
   "A job scheduled in that hour runs twice and sends duplicate invoices.",
   "A report that groups by local day shows one day with 23 hours and one with 25 hours.",
   "Support sees customers billed for the wrong period and the team fixes the data by hand."
  ],
  "advanced": "Store instants as UTC timestamps and keep the user's zone name as separate data, such as a region identifier and not a fixed offset. Convert for display only. Recurring local-time events need a library that knows the zone rules, and you must decide in advance what to do with a time that does not exist or exists twice. Billing periods should be defined as half-open intervals and jobs should be idempotent per period, so a double run does no harm. Test both change dates, a zone with a half-hour offset, and the leap day. Adding 86400 seconds is a partial fix that works for instants but breaks calendar math such as the same time tomorrow.",
  "terms": [
   [
    "UTC",
    "A single world time standard with no daylight saving changes."
   ],
   [
    "Daylight saving time",
    "Moving clocks forward and back by an hour during the year."
   ],
   [
    "Idempotent job",
    "A job that gives the same result if it runs twice."
   ],
   [
    "Time zone database",
    "A shared list of the rules and history of each region's clocks."
   ]
  ]
 },
 "feature-flag-debt": {
  "basics": "A feature flag is an on and off switch in the code that lets a team turn a feature on without a new release. Flags are easy to add and rarely removed. Over time nobody remembers what each switch does. It is like a fuse box where nothing is labeled. During an incident someone flips one and something unrelated breaks.",
  "steps": [
   "A team adds a flag to roll out a feature slowly and promises to remove it later.",
   "The feature reaches 100 percent and everyone moves on to the next project.",
   "The flag stays in the code and the old branch stays untested.",
   "Over a year the system collects dozens of flags and the number of combinations grows far beyond what tests cover.",
   "The original authors leave or change teams, so no flag has a clear owner.",
   "During an incident someone turns off an old flag hoping to help.",
   "It enables a legacy path nobody has run in months and the incident gets worse."
  ],
  "advanced": "Each boolean flag doubles the possible states, and tests usually cover only the default path and the new path. Release flags should have an owner, an expiry and a removal ticket created at the same time as the flag. Keep operational kill switches in a separate class, document what they do and test them on purpose. Use the flag platform's stale flag and last evaluated data to find flags that are fully on or never read. When removing a flag, first remove the dead branch in code and deploy, then archive the flag, so no running version still reads it. A cleanup that archives flags before the code is removed can cause the fallback value to be used.",
  "terms": [
   [
    "Feature flag",
    "A switch that turns code paths on or off without a deploy."
   ],
   [
    "Kill switch",
    "A flag kept to turn off a feature quickly in an emergency."
   ],
   [
    "Flag debt",
    "The growing cost of flags nobody removed."
   ],
   [
    "Fallback value",
    "The value the code uses when the flag service cannot answer."
   ]
  ]
 },
 "unpinned-dependency-breaks": {
  "basics": "Software is built from many outside parts, such as libraries and base images. If a build says use the newest version, the result can change on its own. It is like a recipe that says use whatever flour is in the shop today. Your code did not change, but the build breaks because something upstream did.",
  "steps": [
   "A Dockerfile uses a base image tagged latest and a requirements file with no version limits.",
   "Yesterday's build resolves to the old versions and works.",
   "Overnight an upstream project publishes a new release with a changed default.",
   "Today's build on the same commit pulls the new release.",
   "The build fails or the app behaves differently in production.",
   "Engineers roll back the code and nothing improves because the code was not the cause.",
   "They compare resolved versions between the good and bad build, pin the old ones and rebuild."
  ],
  "advanced": "A tag is a moving pointer, while a digest identifies exact content. Pin base images by digest and commit lock files with hashes where the tool supports it. Keep transitive dependencies in the lock file, because pinning only direct ones is a partial fix. Use an update bot so bumps arrive as reviewed pull requests with a passing build. A private mirror protects against upstream outages and against packages that are yanked or replaced. Record the resolved versions in the build output, so a diff between two builds is quick. Also rebuild images on a schedule to pick up security patches deliberately.",
  "terms": [
   [
    "Lock file",
    "A file that records the exact versions a build used."
   ],
   [
    "Image digest",
    "A fingerprint that names one exact container image."
   ],
   [
    "Reproducible build",
    "A build that gives the same result every time from the same input."
   ],
   [
    "Transitive dependency",
    "A library that your library depends on."
   ]
  ]
 },
 "dormant-integration-activation": {
  "basics": "Sometimes a service has code for a feature, such as talking to an outside flag or config service, but it has never really been switched on. A small config change, like adding an API key, turns it on. It looks harmless. But the code behind it has never run for real, so any bug in it appears for the first time in production.",
  "steps": [
   "An engineer opens a small pull request that adds an API key to a service's config.",
   "The reviewer checks the name, the format and the render, and approves it as purely additive.",
   "The change is deployed to every region at once.",
   "The service starts its client library, which now runs an initialization path for the first time in production.",
   "That path has a bug and waits on a lock with a very long default timeout, so a process-wide mutex stays held.",
   "Requests block, health probes fail, pods restart and a large share of requests return 5xx.",
   "The team reverts the config and the service recovers within a few minutes."
  ],
  "advanced": "The key question in review is what code does this change newly activate and when did it last run in production. Read the library's init, polling and locking code, check the runtime version for semantic changes, and search history for earlier reverts of the same change. A prior revert is strong evidence the cause is not yet fixed. Roll out to non-production with a bake time, then one cluster, then the rest, and never all regions at once for a never-exercised path. Client init needs a short timeout and a safe fallback, and an alert when the fallback is used. Watch thread dumps, probe failures and restart counts. Reverting without checking for state cached by the bad run is a partial fix.",
  "terms": [
   [
    "Dormant code",
    "Code that exists but has never run in production."
   ],
   [
    "Mutex",
    "A lock that lets only one thread run a section of code at a time."
   ],
   [
    "Bake time",
    "A waiting period after a rollout to see if problems appear."
   ],
   [
    "Blast radius",
    "How much of the system a failure can affect."
   ]
  ]
 },
 "standby-drift-failover": {
  "basics": "A standby is a spare copy of a system that waits to take over if the main one fails. Think of a spare tire in the trunk. If you never check it, it may be flat when you need it. Changes are usually made to the live system first, so the standby slowly falls behind. When you fail over, you find it cannot handle real traffic.",
  "steps": [
   "Releases and config changes are applied to the active cluster first, and the standby is meant to get them later.",
   "Some changes are missed, such as a new secret or an environment variable.",
   "Over several weeks the standby runs older images and old config, and no alert notices because it serves no traffic.",
   "The active side has a serious problem and the runbook says to move traffic to the standby.",
   "Traffic shifts and the standby starts to return errors for new features and missing settings.",
   "The team now has two broken environments and must choose between failing back and a rushed update.",
   "They roll the standby forward to the active version while moving traffic slowly, and recovery takes far longer than planned."
  ],
  "advanced": "Compare image tags, config maps, secret presence and infrastructure versions between the two sides on a schedule and alert on any difference older than a set time. Promote releases to the standby through the same pipeline so there is no second manual path. Send a small share of real traffic, or run synthetic journeys, so the standby is proven under load, including warm caches and connection pool sizes. Check data replication lag and whether the standby has enough capacity, since autoscaling from a cold start can be slow. A drill that only checks that pods are running is a partial fix. The drill must complete a real user journey and include failing back.",
  "terms": [
   [
    "Failover",
    "Moving traffic from a failed system to a spare one."
   ],
   [
    "Configuration drift",
    "Two environments slowly becoming different."
   ],
   [
    "Runbook",
    "Written steps for handling a known situation."
   ],
   [
    "Drill",
    "A planned practice of a failure response."
   ]
  ]
 },
 "credential-stuffing-multitenant": {
  "basics": "Credential stuffing means trying usernames and passwords stolen from other websites, hoping people reused them. A shared login service has many customers, called tenants. Attackers spread a few attempts across many tenants so that each one sees almost nothing. It is like many thieves trying one door each on a long street. No single house notices, but the whole street is being tested.",
  "steps": [
   "A list of leaked email and password pairs is published or sold.",
   "The attacker sends logins through thousands of home-like IP addresses to avoid IP blocks.",
   "Each tenant sees only a handful of failures, below its own alert threshold.",
   "Some users reused their passwords, so a few attempts succeed.",
   "The attacker triggers MFA push prompts for those accounts and some users approve them to stop the noise.",
   "A few accounts are taken over and users call support about prompts they never started.",
   "The platform team notices a platform-wide rise in failures, adds edge limits and notifies the affected tenants."
  ],
  "advanced": "The signal lives at the platform level. Look at failed logins per unique username and per source across all tenants, the ratio of failures to successes, and the spread of tenants hit by the same sources. Per-IP blocks are weak against rotating proxies and risky behind shared corporate NAT. Layer controls such as edge rate limits, challenges, breached password checks, device and behavior signals, and MFA that resists fatigue, such as number matching. Lockouts need care because an attacker can use them to lock real users out on purpose. Per-tenant limits alone are a partial fix because the campaign is designed to stay under them.",
  "terms": [
   [
    "Credential stuffing",
    "Trying stolen passwords from one site on other sites."
   ],
   [
    "Tenant",
    "One customer organization on a shared platform."
   ],
   [
    "MFA fatigue",
    "Sending many approval prompts until a user taps yes."
   ],
   [
    "Low and slow",
    "An attack kept quiet by using few requests at a time."
   ]
  ]
 },
 "vpn-replacement-allowlists": {
  "basics": "Many systems only let in connections from a known list of IP addresses. For years engineers came through one VPN, so the VPN's addresses were copied into many lists. When the company swaps to a new access product, the engineers appear from new addresses. Doors that used to open are now shut, and nobody has a full list of those doors.",
  "steps": [
   "The team switches engineers to a new access product that sends traffic from different IP addresses.",
   "Some services work because they use identity based rules.",
   "Cluster API endpoints, databases and admin tools time out because their allowlists name the old addresses.",
   "Command line tools fail with certificate errors because the new product inspects TLS and the tools do not trust its certificate.",
   "Engineers hunt through cloud firewalls, WAF rules, vendor consoles and wikis for the old addresses.",
   "Private endpoints turn out to need new access routes, not just new addresses.",
   "The old path is kept alive longer while the team builds an inventory and fixes the entries one by one."
  ],
  "advanced": "Search infrastructure code, cloud consoles and SaaS admin settings for the old egress ranges before the cutover and keep that inventory. Private endpoints need a defined route through the new product, with the right DNS and ports, so adding the new public addresses will not fix them. TLS inspection breaks clients that use their own trust store, so a command line tool or language runtime may need an extra CA bundle even when the browser works. Test the real tools, not only a browser. Run old and new in parallel for a long overlap and move to identity based access where possible. Adding addresses everywhere is a partial fix because it keeps IP address as identity.",
  "terms": [
   [
    "Allowlist",
    "A list of addresses or users that are permitted access."
   ],
   [
    "Egress IP",
    "The public address your traffic appears to come from."
   ],
   [
    "TLS inspection",
    "A proxy that decrypts and re-encrypts traffic to look at it."
   ],
   [
    "Zero trust",
    "Access based on identity and device checks, not on network location."
   ]
  ]
 },
 "token-audience-confusion": {
  "basics": "A login token is like a wristband at an event. It proves you are allowed in somewhere. But a good wristband also says which area it is for. If a service only checks that the wristband is real and not which area it is for, a token meant for one app opens a different app. That can expose data the user should never see.",
  "steps": [
   "A user signs in to app A and receives a signed token.",
   "The token is valid and carries the issuer, an expiry and an audience for app A.",
   "An attacker or tester sends the same token to app B.",
   "App B checks the signature and the expiry and sees that both are fine.",
   "App B does not check the audience, the tenant or the scope.",
   "The request succeeds and the user reaches data or actions in the wrong app or tenant.",
   "A pentest or customer report finds it and the team adds strict checks to every service."
  ],
  "advanced": "Validate signature, algorithm, issuer, audience, expiry, not-before, and scope or tenant claims on every call. The audience check must compare against this service's own identifier. Shared signing keys across apps or tenants make the problem easier to exploit, so use separate keys or separate audiences where the model allows it. Put validation in one shared library and add negative tests to CI that present a token from app A to app B. Log the audience and issuer on rejection. Adding the check to only the service that was reported is a partial fix, because the same gap usually exists elsewhere. Strict checks can break clients that rely on loose behavior, so roll them out with logging first.",
  "terms": [
   [
    "Bearer token",
    "A credential that works for anyone who holds it."
   ],
   [
    "Audience claim",
    "A field in the token that names the service it is meant for."
   ],
   [
    "Issuer",
    "The system that created and signed the token."
   ],
   [
    "Scope",
    "The set of actions the token is allowed to perform."
   ]
  ]
 },
 "ai-incident-agent-wrong": {
  "basics": "An AI assistant can read logs and graphs and write a summary of an incident very quickly. These models write fluent text even when they lack the facts. If the assistant cannot see the system that is actually broken, it will still explain the problem using what it can see. It is like a doctor who only reads one test and announces a diagnosis. People trust the confident answer and lose time.",
  "steps": [
   "An alert fires and the AI agent starts reading the data sources it can reach.",
   "The real cause sits in a system the agent has no access to.",
   "The agent finds a weak signal in the data it can see and writes a clear root cause within a minute.",
   "The summary does not say which sources were missing.",
   "Engineers read the confident answer and start working on that theory.",
   "About thirty minutes pass before someone compares it with the raw graphs and sees the mismatch.",
   "The team restarts the investigation and the incident ends later than it should have."
  ],
  "advanced": "The core failure is that the output does not show its evidence or its blind spots. Require a list of sources checked, sources unreachable, and a link to the data behind each claim. Ask for competing hypotheses and a confidence level, and make the agent say what it would check next. Keep it read-only so a wrong idea cannot become a wrong action. Evaluate it on past incidents, including ones whose cause was outside its reach, and track the miss rate. A human should own the declaration of root cause. A disclaimer saying the output may be wrong is a partial fix, because people still anchor on the first clear answer.",
  "terms": [
   [
    "Root cause",
    "The underlying reason a failure happened."
   ],
   [
    "Hypothesis",
    "A guess that still needs to be checked against evidence."
   ],
   [
    "Anchoring",
    "Sticking to the first answer you hear."
   ],
   [
    "Read-only access",
    "Permission to look but not to change anything."
   ]
  ]
 },
 "tenant-cleanup-zombies": {
  "basics": "When a customer leaves a shared platform, their data should be removed from every place it lives. That includes databases, files, caches, search indexes, queues and backups. Deleting by hand or with a best-effort script always misses something. The leftovers keep costing money and may be personal data you are no longer allowed to keep.",
  "steps": [
   "A customer cancels and the account is marked as deleted in the main database.",
   "A cleanup script removes the main records but nobody updates it when new datastores are added.",
   "Files, search entries, cache keys and queue messages for that customer remain.",
   "Scheduled jobs keep looping over the old customer ID and use compute for nothing.",
   "After a year storage grows while revenue does not.",
   "A compliance review finds personal data for customers who left long ago.",
   "The team inventories the leftovers, gets approval and deletes them in batches, then builds a tracked deletion process."
  ],
  "advanced": "Treat deletion as a lifecycle with states such as active, suspended, scheduled for deletion and deleted, each with an owner and a date. Keep a registry of every datastore that holds tenant data and drive deletion from it, so a new store must register itself. Add a verification job that compares active tenant IDs to the IDs found in each store and alerts on strays. Include backups, logs and vendor systems in the retention rules, and handle legal holds. A grace period with a recoverable backup protects against mistaken deletes. Cleaning up once is a partial fix because the same leak returns without the registry and the check.",
  "terms": [
   [
    "Tenant",
    "One customer account on a shared platform."
   ],
   [
    "Soft delete",
    "Marking data as deleted without removing it."
   ],
   [
    "Retention policy",
    "A rule for how long data may be kept."
   ],
   [
    "Legal hold",
    "A requirement to keep data because of a legal case."
   ]
  ]
 },
 "language-upgrade-latent-bug": {
  "basics": "Programming languages change over time. A new major version can treat some old code differently. Most of the code is exercised by tests and daily use, so the problems show up quickly. But a corner that rarely runs, like error handling or a lock, may break only when it is finally used. It is like a spare room with a broken window that nobody found until guests arrived.",
  "steps": [
   "A team upgrades a service to a new major runtime version and the tests pass.",
   "The service is deployed and runs fine for hours or days.",
   "A rare branch runs for the first time under the new runtime, for example a retry or a lock.",
   "The call that used to work now raises an error, because the language changed how it treats arguments.",
   "The error repeats on every request that reaches the branch and error rates rise.",
   "Engineers see a new exception type in the logs, always from the same file.",
   "They fix the call or roll back the runtime, then add tests for the branch."
  ],
  "advanced": "Read the release notes for breaking changes, and turn deprecation warnings into errors in CI before the upgrade. A classic case is the split between keyword arguments and a trailing options hash, which turns a silent conversion into a runtime error. Coverage reports show branches the tests never reach. Canary the upgrade on low-risk services first and upgrade shared libraries ahead of the services that use them. In production, look for the first occurrence time of the new exception against the deploy time. Rolling back the runtime is a valid short-term step, but it is a partial fix unless the call is repaired and tested.",
  "terms": [
   [
    "Runtime",
    "The program that runs your code, such as a language interpreter."
   ],
   [
    "Latent bug",
    "A bug that exists but has not been triggered yet."
   ],
   [
    "Canary",
    "A small first rollout used to catch problems early."
   ],
   [
    "Code coverage",
    "A measure of how much code the tests actually run."
   ]
  ]
 },
 "per-tenant-cost-blindness": {
  "basics": "On a shared platform, many customers use the same servers and databases. The bill arrives as one big number. If you only look at the average cost per customer, you can miss that a few customers use far more than the rest. It is like splitting a restaurant bill equally when some people ordered much more. The platform may be losing money on its biggest users.",
  "steps": [
   "The company grows and the cloud bill rises faster than revenue.",
   "Finance divides the bill by the number of customers and sees an average that looks fine.",
   "A few customers run heavy exports, big integrations or very chatty clients.",
   "Those customers drive most of the database load, bandwidth and log volume.",
   "Some of them are on the cheapest plan, so cost and price do not match.",
   "Engineers build per-tenant usage numbers from request logs and database metrics.",
   "The long tail chart shows a few tenants costing many times the average, and the company adds quotas and reviews pricing."
  ],
  "advanced": "Attribution needs a per-tenant dimension in logs, metrics and storage. Tags cover resources that are dedicated, and shared parts such as databases and caches need an allocation model based on usage, such as requests, rows, bytes or CPU time. Estimates are never exact and that is fine. Compare cost per tenant with revenue per tenant and review the top percentiles each month. Add fair use limits and quotas so one tenant cannot consume the shared pool, and check for abuse or a runaway integration first. A one-off cost report is a partial fix. The method must be repeatable and tied to pricing.",
  "terms": [
   [
    "Tenant",
    "One customer on a shared platform."
   ],
   [
    "Cost attribution",
    "Assigning shared costs to the users who cause them."
   ],
   [
    "Unit economics",
    "Cost and revenue for one unit, such as one customer."
   ],
   [
    "Quota",
    "A cap on how much of a resource one user may use."
   ]
  ]
 },
 "inventory-cache-staleness": {
  "basics": "A website often keeps a copy of stock numbers in a fast cache so pages load quickly. The real stock changes all the time in stores and warehouses. If the copy is a few minutes old, the site may show an item as available when the last one was sold. During a promotion many people try to buy the same few items. Orders get cancelled and customers get upset.",
  "steps": [
   "A promotion starts and a popular item has 20 units left in the real system.",
   "The website shows stock from a cache that updates every few minutes.",
   "Hundreds of customers add the item to the cart and place orders.",
   "The real stock reaches zero in under a minute, but the cache still says available.",
   "The site accepts orders for items that no longer exist.",
   "The warehouse cannot fill them and the shop cancels the orders.",
   "Customers are angry, support tickets spike and the team adds reservations and safety buffers."
  ],
  "advanced": "Freshness is a business decision per use. Browsing can tolerate stale data, but the commit step needs authoritative stock. Reserve stock at add-to-cart or checkout with an expiry, and make the final decrement atomic in the source of truth. Update the cache from change events and measure the lag between source change and cache update. Show a low stock label or a range for hot items and keep a safety buffer. Track cancellations by reason as a reliability signal. A shorter cache TTL is a partial fix, because it raises load on the source and still leaves a race between read and purchase.",
  "terms": [
   [
    "Cache",
    "A fast copy of data kept close to where it is read."
   ],
   [
    "TTL",
    "Time to live, how long a cached item may be used."
   ],
   [
    "Reservation",
    "Holding stock for a buyer for a short time."
   ],
   [
    "Eventual consistency",
    "Copies of data agree after a delay, not instantly."
   ]
  ]
 },
 "promo-price-inconsistency": {
  "basics": "The price of a product can be stored and calculated in many places. The catalog, search, cart and checkout may each keep their own copy. When the price changes, each copy updates at a different time. A customer may see one price on the page, another in the cart and a third at checkout. That makes people lose trust and creates finance problems.",
  "steps": [
   "A new price and a promotion are loaded into the pricing system.",
   "The product page cache updates within a minute and shows the new price.",
   "The cart service holds an older price for ten minutes because of its cache time.",
   "The checkout service applies the promotion rules itself and gets a third number.",
   "A customer sees three different prices for the same item in one session.",
   "Support and finance get calls about overcharges and refunds.",
   "Engineers flush caches, make checkout the source of truth and plan a single pricing service."
  ],
  "advanced": "Each copy of a business rule is a chance for disagreement, so own pricing in one service and have other services reference a versioned price snapshot. The cart should store the snapshot ID, and checkout should validate it and say clearly when a price has changed. Invalidate caches by event and not only by time. Run a sampling check that asks each layer for the price of a set of items and alerts when they differ. Schedule promotion changes with an overlap window so that in-flight carts stay valid. Shortening TTLs is a partial fix because it narrows the window without removing duplicated rules.",
  "terms": [
   [
    "Source of truth",
    "The one system whose data is treated as correct."
   ],
   [
    "Cache invalidation",
    "Removing or updating cached data when the original changes."
   ],
   [
    "Snapshot",
    "A saved, versioned copy of data at a point in time."
   ],
   [
    "Consistency check",
    "A job that compares copies of data and reports differences."
   ]
  ]
 },
 "store-offline-mode": {
  "basics": "A shop with cash registers connected to a central system depends on the network for every sale. If the link goes down, the registers cannot check prices or approve payments, even though the central system is fine. Lines grow and sales are lost. Stores need a plan to keep selling when the network fails, and to catch up when it returns.",
  "steps": [
   "A network link between a group of stores and the data center fails.",
   "Registers try to look up a price or authorize a card and the requests time out.",
   "Cashiers cannot complete sales and lines build up.",
   "The cloud systems look healthy, so central dashboards show nothing wrong.",
   "Store managers call the help desk, which finds many calls from the same area.",
   "The team switches to a backup link or cellular and the stores use offline procedures.",
   "When the link returns, queued sales sync and the team handles conflicts and declined payments."
  ],
  "advanced": "Design the edge to run alone. Keep a local copy of prices and products, a local durable queue of transactions, and clear limits for offline payments, such as a maximum amount and a maximum count. Sync should be idempotent with conflict rules, and each transaction needs a unique ID created at the edge. Monitor each site from the outside, since a site that is offline cannot report itself. Look at per-site transaction success and link status. Redundant links on separate providers help, but they are a partial fix without local operation. Run offline drills so staff know the procedure.",
  "terms": [
   [
    "Edge",
    "The places far from the data center, such as stores."
   ],
   [
    "WAN",
    "A wide area network that links distant sites."
   ],
   [
    "Offline first",
    "Designing a system to work without a connection."
   ],
   [
    "Sync",
    "Sending local changes to the central system after reconnecting."
   ]
  ]
 },
 "monitoring-template-blast-radius": {
  "basics": "Teams often define alerts as shared templates, so one change can update hundreds of alerts at once. That is useful for consistency. But a mistake in the shared template spreads everywhere in minutes. It is like changing a shared recipe card that every kitchen follows. If the card has a typo, every kitchen makes the wrong dish.",
  "steps": [
   "An engineer changes a shared alert template, for example a threshold or a metric name.",
   "The change is merged and applied automatically to every service that uses the template.",
   "Within minutes hundreds of alerts fire across unrelated applications.",
   "Many teams are paged at the same time and the on-call channels fill up.",
   "Nobody can tell which alerts are real, so real problems are hard to spot.",
   "People find the common start time and the common alert name and link it to the recent merge.",
   "The template is reverted, alerts are muted and teams are told what happened."
  ],
  "advanced": "Treat shared monitoring code like production code. Render and validate the output in CI, for example with a diff of the generated alerts, and limit how many alerts one deploy can change. Roll out to a few services first and then widen. Version templates so teams can opt in to upgrades. Keep a one-click revert and a fast path for emergencies with extra review. To spot this in an incident, group alerts by name and by start time and check recent merges to the monitoring repository. Reverting the template may not clear alerts that are already open, so plan for a bulk cleanup.",
  "terms": [
   [
    "Monitoring as code",
    "Defining alerts and dashboards in version-controlled files."
   ],
   [
    "Template",
    "A reusable definition that many alerts are built from."
   ],
   [
    "Blast radius",
    "How much a single change can affect."
   ],
   [
    "Staged rollout",
    "Releasing a change to small groups before everyone."
   ]
  ]
 },
 "stale-ownership-routing": {
  "basics": "When an alert fires, a system looks up which team owns the service and pages that team. This depends on an ownership list. Teams change and services move, and the list is often not updated. The alert is correct, but it goes to the wrong people. It is like a letter sent to someone's old address. It takes a long time to reach the person who can act.",
  "steps": [
   "A reorganization moves a service to a new team, but the ownership record is not changed.",
   "Months later the service has a serious problem and a critical alert fires.",
   "The page goes to the old team, who no longer know the service.",
   "The old team acknowledges the page and reassigns it to another team.",
   "The second team also does not own it and passes it on.",
   "After about forty minutes someone finds the real owner and pages them.",
   "The right engineers join late and the incident lasts longer than it needed to."
  ],
  "advanced": "Routing data is a data quality problem. Store ownership as code next to the service, check it in CI, and make the service catalog the single source for the routing rules. A periodic job should flag owners that are empty, point to closed teams or have no active on-call. Define a default escalation for anything without an owner. Measure time to the first correct responder and the number of reassignments per incident, since they show the problem before a bad outage does. Fixing one routing entry is a partial fix, so also fix the process that lets the data go stale.",
  "terms": [
   [
    "On-call",
    "Being the person responsible to respond to alerts."
   ],
   [
    "Escalation policy",
    "The order in which people are paged if nobody responds."
   ],
   [
    "Service catalog",
    "A list of services with their owners and details."
   ],
   [
    "Routing",
    "Deciding which team receives which alert."
   ]
  ]
 },
 "synthetic-green-users-failing": {
  "basics": "A synthetic check is a robot that visits your site on a schedule to see if it works. If the robot only loads the home page, it only proves the home page loads. The home page might come from a cache and look fine while checkout is broken. It is like checking that a shop's sign is lit and thinking the tills work.",
  "steps": [
   "A change breaks the payment step of checkout.",
   "The home page still loads quickly from a CDN cache, so the uptime check stays green.",
   "Customers add items to the cart and fail at the last step.",
   "Orders per minute drop sharply, but nobody has an alert on it.",
   "Support and social media start to receive complaints.",
   "The team looks at the dashboards, sees all green and loses time doubting the reports.",
   "Someone tries checkout by hand, finds the failing step and the team declares the incident."
  ],
  "advanced": "A check proves only what it exercises. Build synthetic journeys for key flows such as login, search, cart and checkout, using test accounts and test payments, and run them from several regions. Add real user monitoring and business metrics like orders per minute, and alert when they fall below the usual range for the time of day. Define service level indicators from the user journey, such as the success rate of checkout. End to end checks are brittle, so keep a small set, fix flakes quickly and alert on repeated failures and not a single one. A check that logs in but never writes data is a partial fix.",
  "terms": [
   [
    "Synthetic check",
    "A scripted test that acts like a user on a schedule."
   ],
   [
    "CDN",
    "A network of servers that serves cached copies of content."
   ],
   [
    "Real user monitoring",
    "Measuring the experience of actual visitors."
   ],
   [
    "SLI",
    "A number that measures how well a service is doing for users."
   ]
  ]
 },
 "monitoring-system-down": {
  "basics": "Monitoring tells you when something is wrong. But monitoring is also software and it can break. If it stops quietly, there are no alerts, and silence looks like everything is fine. It is like a smoke alarm with a dead battery. The room feels calm until the fire is already big.",
  "steps": [
   "A credential expires or a collector crashes in the monitoring pipeline.",
   "Data stops reaching the alert system but nothing reports an error.",
   "Dashboards show flat lines or stale data that people do not examine closely.",
   "A real problem starts in a service and no alert fires.",
   "About an hour passes in calm silence.",
   "Customers report the problem before the team notices anything.",
   "The team finds the broken pipeline, restores it and reviews the gap for missed incidents."
  ],
  "advanced": "Alert on the absence of data, not only on bad data. A dead man's switch is an alert that should always be firing and that pages through an independent path when it stops. Track ingestion lag, the number of reporting agents and the age of the newest datapoint for critical signals. Use a small second monitoring path for the signals that decide whether you are blind, and run it on separate infrastructure and credentials. Treat the monitoring stack as a top tier service with its own SLO and on-call. Be careful with no data settings in alert rules, because the default in some tools is to stay silent when data is missing.",
  "terms": [
   [
    "Dead man's switch",
    "An alert that fires when a regular signal stops arriving."
   ],
   [
    "Ingestion lag",
    "The delay between data being produced and being stored."
   ],
   [
    "Collector",
    "A component that gathers metrics or logs."
   ],
   [
    "SLO",
    "A target for how reliable a service should be."
   ]
  ]
 },
 "alert-ticket-storm": {
  "basics": "When one shared part fails, everything that depends on it complains at once. Each monitoring tool raises its own alert without knowing about the others. One broken network device can look like hundreds of separate problems. The service desk gets buried in tickets and the real cause is hard to find.",
  "steps": [
   "A network device in front of many services fails.",
   "Each service's monitor loses contact and raises its own alert within a minute.",
   "A ticket system turns every alert into a separate ticket.",
   "Four hundred tickets are opened in a few minutes.",
   "The service desk assigns them to different teams, who each start to investigate their own system.",
   "Several teams try risky fixes on healthy systems while the real fault sits unnoticed.",
   "Someone sees the common dependency, opens one major incident and links the other tickets to it."
  ],
  "advanced": "Correlate by topology and time. A dependency map lets the system suppress child alerts when the parent is down. Deduplicate by fingerprint, so the same condition does not create a new ticket each time. Decide which signals create tickets and which stay on dashboards. Suppression can hide a second independent problem, so keep suppressed alerts visible in a separate view and review the rules often. In the moment, group alerts by start time and by shared dependency such as zone, device or database. Correlation that depends on a stale service map is a partial fix because it will group the wrong things.",
  "terms": [
   [
    "Alert correlation",
    "Grouping related alerts into one issue."
   ],
   [
    "Deduplication",
    "Merging repeated alerts about the same condition."
   ],
   [
    "Fingerprint",
    "A key that identifies the same alert across repeats."
   ],
   [
    "Major incident",
    "A serious event handled by a coordinated team."
   ]
  ]
 },
 "chatty-hybrid-latency": {
  "basics": "Every call between two places on a network takes a little time, called latency. Inside one data center that time is tiny, so an app can make dozens of small calls per page without trouble. If you move part of the system far away, each call takes much longer. Forty small calls then add up to a slow page. It is like walking to the shop forty times instead of making one trip.",
  "steps": [
   "The team moves the web tier to the cloud and leaves the database in the old data center.",
   "Each query between them now takes about 20 milliseconds instead of under one.",
   "A page makes forty queries one after another.",
   "Forty calls at 20 milliseconds add about 800 milliseconds, plus the rest of the page work.",
   "Pages that took 200 milliseconds now take seconds.",
   "CPU, memory and bandwidth all look normal, so nothing seems broken.",
   "A trace shows many short sequential calls and the team adds batching, caching or moves the database closer."
  ],
  "advanced": "Latency multiplies with the number of sequential round trips, so the metric to watch is calls per request, not only bandwidth. Look at traces for repeated short spans to the same remote system, which is a sign of the N plus 1 query pattern. Measure round trip time between the sites before you migrate and test with added delay. Fixes are batching, joins, fewer calls per request, read replicas or caches near the web tier, and moving tiers that talk a lot together. Caches and replicas add staleness. Parallelizing the calls helps but is a partial fix if the number of calls stays high.",
  "terms": [
   [
    "Latency",
    "The time a request takes to travel and be answered."
   ],
   [
    "Round trip",
    "A message going to a server and the reply coming back."
   ],
   [
    "Chatty design",
    "A design that makes many small calls."
   ],
   [
    "N plus 1 query",
    "Running one query for a list and then one more for every item."
   ]
  ]
 },
 "monitoring-agent-overhead": {
  "basics": "Monitoring tools often install a small program, called an agent, on every server. One agent collects logs, another collects metrics, another does security and another does tracing. Each one uses some CPU and memory. Added together, they can use a big slice of each server. It is like adding passengers to a car until there is no room for the cargo.",
  "steps": [
   "The team installs a log agent, a metrics agent, a security agent and a tracing agent over several years.",
   "Each new integration adds more checks and more data.",
   "CPU on each node never drops below a high baseline.",
   "Capacity planning sees the high usage and recommends adding more nodes.",
   "Costs grow because of the extra nodes and the extra data sent to vendors.",
   "A profile of one node shows the agents among the top users of CPU and memory.",
   "The team removes unused integrations, samples traces and drops low value logs, and the baseline falls."
  ],
  "advanced": "Rank processes by CPU and memory on a representative node and measure agent usage against data volume and number of custom checks. Set one overhead budget for all agents together and include it when you size nodes. Reduce scrape frequency, drop low value logs and metrics at the source, sample traces, and consider one shared collector for several signals. In containers, set resource requests and limits for agents, and remember that daemonset agents consume capacity on every node. Disabling a feature without telling the teams who rely on it is a partial fix because the data will return when they re-enable it.",
  "terms": [
   [
    "Agent",
    "A small program on a host that collects and sends data."
   ],
   [
    "Overhead",
    "Extra resources used by a tool, not by your own application."
   ],
   [
    "Sampling",
    "Keeping only some of the data to save cost."
   ],
   [
    "Daemonset",
    "A Kubernetes setup that runs one copy of a program on each node."
   ]
  ]
 },
 "peak-freeze-and-readiness": {
  "basics": "Many businesses have one busy season that brings a large share of their income. Any weak spot in the system shows up at once under heavy load. The risky part is both the load and the last-minute changes. Like preparing a bridge for a holiday rush, you inspect it and close off construction early. The aim is to have a boring peak.",
  "steps": [
   "The team knows a seasonal peak is eight weeks away and past peaks had incidents.",
   "They build a traffic forecast and run a load test above the forecast.",
   "The test finds bottlenecks such as slow queries, small connection pools and third-party limits.",
   "Engineers fix the top problems and ask partners to raise their quotas.",
   "A change freeze starts a couple of weeks before the peak, with a light process for urgent fixes.",
   "The team runs a game day to practice failures, checks staffing and prepares dashboards for business metrics.",
   "The peak arrives, the team follows the plan and a review afterward feeds the next year's plan."
  ],
  "advanced": "Base the plan on data. Compare load test results with the forecast and include headroom, check autoscaling limits, connection pool sizes, database capacity and third-party rate limits. List every dependency with its quota and contact. Spend error budget on risky migrations in quiet months, and use the freeze only for the last weeks. Each release in the peak window needs a rollback plan and someone who is awake to use it. Prepare a business view of orders per minute and payment success, plus a war room plan with named roles. A freeze with no exception process is a partial fix because it blocks urgent security and reliability work.",
  "terms": [
   [
    "Load test",
    "A test that sends heavy simulated traffic to find limits."
   ],
   [
    "Change freeze",
    "A period when risky changes are not allowed."
   ],
   [
    "Error budget",
    "The amount of failure a service can have and still meet its target."
   ],
   [
    "Game day",
    "A planned practice of failures with the team."
   ]
  ]
 }
};
