// Beginner, step-by-step and advanced notes for the batch 5 scenarios.
// Plain sentences, no semicolons.

export const LEVELS5 = {
  "etcd-space-exceeded": {
    basics: "etcd is the small database where Kubernetes keeps everything it knows about the cluster. Like any database it has a size limit. When something fills it up, etcd stops accepting new writes to protect itself. The pods that are already running keep working, but no change is possible. You cannot deploy, scale or replace a crashed pod until space is freed.",
    steps: [
      "A controller or workload starts creating a very large number of objects, such as Events.",
      "etcd keeps old revisions and grows towards its size quota.",
      "The quota is reached and etcd raises a NOSPACE alarm.",
      "etcd rejects all writes and the cluster becomes read-only.",
      "Deploys and scaling fail with a database space exceeded error.",
      "Crashed pods are not replaced, so capacity slowly shrinks.",
      "Engineers stop the source of the writes, then compact and defragment etcd.",
      "They clear the alarm, writes resume and automatic compaction is enabled."
    ],
    advanced: "etcd stores every revision of every key until a compaction removes old ones, and the space freed by compaction is only returned to the file system after defragmentation. The backend quota is set with a flag and a commonly used default is 2 GiB, with larger values supported at the cost of slower recovery. The alarm must be cleared by hand after space is freed. Track database size, size in use, and the write rate. Events are a common source of growth because every pod change creates them, so give them a short time to live. A managed control plane handles compaction and quota for you, which is a strong reason to use one.",
    terms: [
      ["etcd", "The key-value database that stores all Kubernetes state."],
      ["Compaction", "Removing old revisions of keys to make space."],
      ["Defragmentation", "Returning freed space in the database file to the system."],
      ["Quota", "The size limit etcd enforces on its database."]
    ]
  },
  "pull-secret-expiry": {
    basics: "To start a pod, a node downloads the container image from a registry. Private registries need a password or token, and Kubernetes stores it in a pull secret. If that token has an expiry date, it stops working on that date. Pods that are already running do not need it again, so nothing seems wrong. The failure shows up the next time any pod starts.",
    steps: [
      "A team creates a pull secret from a token that has an expiry date.",
      "Pods run happily for weeks and months.",
      "The token expires and nobody is told.",
      "Running pods are unaffected because they already hold their image.",
      "A deploy, a node replacement or an autoscale event starts a new pod.",
      "The node cannot pull the image and the pod enters ImagePullBackOff.",
      "Every new pod fails the same way, so capacity and releases are blocked.",
      "The team rotates the credential and moves to short-lived automatic credentials."
    ],
    advanced: "Image pulls are done by the kubelet on each node, using the imagePullSecrets of the pod or its service account. Node-level credential providers and cloud workload identity can fetch short-lived tokens without a stored secret. Static tokens tied to a person break when that person leaves. Failures are slow to appear because they follow pod churn, so test by replacing a node on purpose or pulling an image on a fresh node. Mirror critical images in a second registry and keep base images cached on nodes. Track credential expiry in one inventory and alert well ahead.",
    terms: [
      ["Registry", "A server that stores container images."],
      ["imagePullSecret", "A Kubernetes secret that holds registry credentials."],
      ["ImagePullBackOff", "A pod state meaning the image cannot be downloaded and Kubernetes is waiting before it retries."],
      ["Workload identity", "A way for pods to prove who they are without stored passwords."]
    ]
  },
  "sidecar-startup-race": {
    basics: "A sidecar is a helper container that runs next to your app in the same pod. A common helper is a proxy that handles the network. Containers in a pod can start at the same time. If your app tries to call another service before its helper is ready, the call fails. It is like a driver starting to drive before the seat belt is fastened and the road is open.",
    steps: [
      "A pod starts with an app container and a proxy sidecar.",
      "Both containers start at nearly the same time.",
      "The app is ready first and makes its first outbound calls.",
      "The proxy has not loaded its configuration, so the calls fail.",
      "The app logs connection refused or timeouts for a few seconds.",
      "The proxy becomes ready and traffic starts to work.",
      "This repeats on every pod start, scale-up and rollout.",
      "The team makes the app wait for the sidecar and adds retries."
    ],
    advanced: "Kubernetes does not guarantee start order between normal containers, though init containers run first and in order. Native sidecar containers, available in newer versions, are init containers with restartPolicy Always, which start before the app and stop after it. Before that, teams used a postStart hook or a wait script. At shutdown the same race can reverse, with the proxy exiting while the app still has requests in flight, so use a preStop delay and drain. Add retries with backoff for early calls and test cold starts under load. Watch error rates in the first seconds after pod start.",
    terms: [
      ["Sidecar", "A helper container that runs in the same pod as the app."],
      ["Init container", "A container that runs to completion before the app containers start."],
      ["Lifecycle hook", "A command Kubernetes runs when a container starts or stops."],
      ["Service mesh", "A layer of proxies that manage traffic between services."]
    ]
  },
  "control-plane-cert-expiry": {
    basics: "Parts of a Kubernetes cluster talk to each other over encrypted connections, and each part proves who it is with a certificate. Certificates have an end date. On a cluster you run yourself, the main ones last about a year. If nobody renews them, the parts stop trusting each other on one particular day and the cluster stops working, even though nothing was changed.",
    steps: [
      "A cluster is created and its control plane certificates are issued for one year.",
      "The cluster runs for months without anyone looking at them.",
      "The expiry date arrives.",
      "The API server and the kubelets reject each other's certificates.",
      "kubectl commands fail with a certificate expired error.",
      "Nodes turn NotReady because the kubelet cannot reach the API server.",
      "Engineers renew the certificates and restart the control plane components.",
      "They also fix kubelet certificates and add monitoring for every expiry date."
    ],
    advanced: "kubeadm issues leaf certificates valid for one year and a CA valid for ten years, and renews the leaf certificates during an upgrade. The check-expiration command lists every date. Kubelet client and serving certificates can rotate automatically if rotation is enabled, and bootstrap tokens expire too. Kubeconfig files for admin, controller manager and scheduler embed certificates and need updating after renewal. Run the control plane renewal on one node at a time in a highly available setup. Managed services rotate these for you. Export certificate expiry as a metric and alert at 60 and 30 days.",
    terms: [
      ["Certificate", "A signed document that proves identity and has an expiry date."],
      ["PKI", "The system of authorities and certificates used to build trust."],
      ["kubeadm", "A tool that sets up and manages Kubernetes clusters."],
      ["Static pod", "A control plane pod run directly by the kubelet from a file."]
    ]
  },
  "priority-class-eviction": {
    basics: "When a cluster runs short of room, something has to give. If every pod has the same importance, Kubernetes has no way to know that the payment service matters more than a nightly report. A PriorityClass is a label that says how important a pod is. With priorities, the cluster removes the least important work first and protects the most important.",
    steps: [
      "A cluster runs a mix of critical services and batch jobs, all with the default priority.",
      "A node fails or traffic grows and resources run short.",
      "New critical pods cannot be placed because the room is taken.",
      "Nothing allows them to push out the low-value jobs.",
      "Some critical pods are evicted under node pressure along with batch pods.",
      "Customers feel the effect while low-value work keeps running.",
      "The team defines priority classes and assigns them.",
      "In the next shortage the batch jobs give way first."
    ],
    advanced: "Pod priority is an integer from a PriorityClass. The scheduler preempts lower-priority pods to place a higher-priority pending pod. The kubelet's node pressure eviction uses quality of service and usage relative to requests, not priority alone, so set requests properly as well. Built-in classes system-cluster-critical and system-node-critical are for platform components. Keep the number of classes small and do not give most workloads a high value, because that makes the ranking meaningless. Make preempted work safe to restart, and keep a little headroom so preemption is the exception.",
    terms: [
      ["PriorityClass", "An object that gives pods a rank of importance."],
      ["Preemption", "Removing a lower-priority pod to make room for a higher-priority one."],
      ["Node pressure eviction", "The kubelet removing pods when the node is short of a resource."],
      ["Headroom", "Spare capacity kept free for surges and failures."]
    ]
  },
  "spot-interruption-wave": {
    basics: "Cloud providers sell spare machines cheaply as spot or preemptible instances. The catch is that they can take them back with very little warning. If your whole cluster runs on spot machines of one type, a single reclaim event can remove most of it at once, and the replacements may not be available. The cheap price becomes an outage.",
    steps: [
      "A cluster runs most of its nodes on spot machines of one instance type.",
      "The provider needs capacity back and sends interruption notices.",
      "A large share of nodes terminate within a few minutes.",
      "Pods on those nodes are evicted and need new homes.",
      "The autoscaler asks for new machines of the same type.",
      "The provider has no spare capacity of that type, so launches fail.",
      "Pods stay Pending and the service runs on a fraction of its capacity.",
      "The team adds on-demand nodes, more instance types and more zones."
    ],
    advanced: "Most providers give a short warning, for example two minutes on AWS, which is enough for a drain but not for slow shutdowns. Capacity pools are per instance type and zone, so diversity across many types and zones reduces the chance of losing everything together. Allocation strategies that favour capacity over lowest price lower interruption risk. Keep a baseline of on-demand nodes for critical and stateful pods, set PodDisruptionBudgets, and handle the termination notice with a drain. Use node taints so only tolerant workloads land on spot.",
    terms: [
      ["Spot instance", "A discounted machine the provider can reclaim at short notice."],
      ["Interruption notice", "A warning that a machine is about to be taken back."],
      ["Instance type", "A specific machine size and family."],
      ["On-demand", "A machine that you keep until you release it, at the regular price."]
    ]
  },
  "job-stuck-sidecar-running": {
    basics: "A Kubernetes Job runs a task until it finishes. It counts as finished only when every container in its pod has exited. A sidecar, like a network proxy, is built to keep running. So when the main task is done, the sidecar stays up and the pod never ends. The Job looks stuck forever and everything waiting on it waits too.",
    steps: [
      "A batch Job is created with a main container and a sidecar.",
      "The main container finishes its work and exits with success.",
      "The sidecar has no reason to stop and keeps running.",
      "The pod stays in the Running state.",
      "The Job controller waits and never marks the Job as complete.",
      "A pipeline step that depends on the Job times out or hangs.",
      "The pod keeps using resources and cost.",
      "The team adds a clean shutdown for the sidecar and a deadline on the Job."
    ],
    advanced: "The Job controller counts pod completion, which requires all containers to terminate. Native sidecar containers terminate once the regular containers have finished, which solves this in newer clusters. Otherwise the main container can call the sidecar's quit endpoint or write a shared file that a wrapper watches. activeDeadlineSeconds caps total runtime and ttlSecondsAfterFinished removes finished Jobs. Alert when a Job runs much longer than its history. For mesh proxies, check the proxy's documented exit behaviour for Jobs before disabling it, since that also removes its security features.",
    terms: [
      ["Job", "A Kubernetes workload that runs a task to completion."],
      ["Sidecar", "A helper container that runs beside the main one."],
      ["activeDeadlineSeconds", "A time limit after which a Job is stopped."],
      ["ttlSecondsAfterFinished", "How long a finished Job is kept before cleanup."]
    ]
  },
  "famous-aws-dynamodb-dns-2025": {
    basics: "Computers find services by looking up a name to get an address, using DNS. In October 2025 a large cloud region had a problem with the DNS record for one of its most used database services. The record ended up empty, so nothing could find the service by name. Many other services depend on that database, so the failure spread. Recovery took many hours.",
    steps: [
      "The system that manages DNS records for a core database endpoint runs its automation.",
      "A rare timing issue, called a race condition, leaves the record empty.",
      "The automation cannot repair its own result.",
      "Services that use the database can no longer find it by name.",
      "Other services that depend on those services also start to fail.",
      "Some global features that rely on the regional endpoint are affected too.",
      "Engineers repair the record and then bring dependent systems back in stages.",
      "AWS publishes a summary of what happened and what it will change."
    ],
    advanced: "The published account shows a latent race in automation that updates DNS plans and records. Two independent processes can apply plans in an unlucky order and leave an empty record. When the record is wrong, the automation that would normally fix it is itself broken, so a manual path is needed. The lessons are to test automation for concurrency problems, to keep a manual repair route that does not depend on the automation, to limit how many things depend on one regional endpoint, and to stage recovery so that retries and backlog do not overload services as they return.",
    terms: [
      ["DNS", "The system that turns names into addresses."],
      ["Race condition", "A bug that appears only when two actions happen in an unlucky order."],
      ["Dependency chain", "Services that rely on other services in a line."],
      ["Staged recovery", "Bringing systems back gradually to avoid a second overload."]
    ]
  },
  "famous-cloudflare-bot-file-2025": {
    basics: "A security service decides which web traffic looks like bots by using a file of rules and features. A system generates that file every few minutes and sends it to servers around the world. A change to database permissions caused the file to contain duplicate entries and to double in size. The software that reads the file had a size limit and crashed when it was exceeded.",
    steps: [
      "A permissions change on a database cluster alters the result of a query.",
      "The query now returns duplicate rows.",
      "The system that builds the bot management file includes the duplicates.",
      "The file roughly doubles in size and is sent to servers worldwide.",
      "The proxy software has a fixed limit on the file and crashes when it is exceeded.",
      "Websites return errors, and the pattern comes and goes as good and bad files alternate.",
      "The team first suspects an attack, then finds the file.",
      "They stop the bad file and roll out a known good one, and services recover over several hours."
    ],
    advanced: "The published account shows how a change in one system, a database, changed the output used by another system with a hard limit. Files that are generated automatically need the same checks as user input, with limits on size and entry counts and a sanity comparison with the last version. Consumers should fall back to the previous good file and keep serving. Roll out generated configuration gradually, with a kill switch. Because the file was rebuilt every few minutes, good and bad versions alternated, which made the failure look like an attack. Test permission changes against the queries that depend on them.",
    terms: [
      ["Proxy", "Software that sits in front of websites and handles their traffic."],
      ["Bot management", "Rules that separate automated traffic from real users."],
      ["Feature file", "A generated file of settings and signals used by the proxy."],
      ["Fall back", "Keep using the last known good version when a new one is bad."]
    ]
  },
  "famous-gcp-service-control-2025": {
    basics: "Before a cloud API call is served, a core service checks policies such as quotas. In June 2025 a policy record with blank fields was added. A piece of code in that service used a missing value without checking it, and the program crashed. The policy data is copied everywhere within seconds, so the crash happened worldwide. When the programs restarted, they all retried together and slowed recovery.",
    steps: [
      "A policy change is written to regional databases that a core service reads.",
      "The record contains blank fields that the code did not expect.",
      "The policy data is replicated to every region within seconds.",
      "A code path in the service uses a missing value with no check and crashes.",
      "Instances restart and crash again, which creates crash loops.",
      "Many APIs fail across regions and customers see errors.",
      "Engineers stop the faulty path and restart tasks carefully because retries arrive all at once.",
      "Google publishes a report and commits to failing open and gradual rollout."
    ],
    advanced: "The published report points to a new code path that was not behind a feature flag, had no handling for a missing value, and had not been exercised with real data. Global replication of policy data meant one bad record reached everyone almost at once. Restarting tasks hit a shared dependency together because retries had no randomised exponential backoff. Lessons include flags that are off by default, defensive handling of unexpected input, gradual replication of control data, jittered retries and failing open for checks that are not critical. Keep status updates independent of the system that is down.",
    terms: [
      ["Null pointer", "A reference to a value that does not exist."],
      ["Feature flag", "A switch that turns a code path on or off without a new release."],
      ["Crash loop", "A process that keeps crashing and restarting."],
      ["Jitter", "A random delay added to retries so they do not arrive together."]
    ]
  },
  "famous-azure-front-door-2025": {
    basics: "Azure Front Door is a global service that sits in front of many websites and routes their traffic. In October 2025 a configuration change reached the service in a state it could not handle. A problem in the tool that rolls out changes let the change skip the normal safety checks. Many edge servers could not load the configuration, and sites that depend on the service became unreachable.",
    steps: [
      "A customer-level configuration change is submitted to the service.",
      "It is invalid in a way the runtime cannot process.",
      "A defect in the deployment system lets it skip the usual safety checks.",
      "The change spreads to many edge nodes.",
      "Nodes fail to load the configuration and some become unhealthy.",
      "Websites and sign-in flows that use the service become unreachable.",
      "Microsoft blocks further changes and rolls back to a known good state.",
      "Nodes are brought back in stages and a review is published."
    ],
    advanced: "Microsoft's published review describes an inadvertent configuration change plus a defect that let it bypass validation. The lesson is that safety checks must be built so that no bug in a deployment tool can skip them. Roll configuration out in rings with automatic halts, and keep the ability to roll back globally and quickly. Block further changes during recovery, and bring nodes back gradually so they do not all reload at once. Keep management tools separate from the data plane so you can still operate when it is unhealthy.",
    terms: [
      ["Edge node", "A server near users that handles their traffic."],
      ["Control plane", "The part of a system that manages configuration."],
      ["Validation", "Checks that reject a bad change before it is applied."],
      ["Ring deployment", "Rolling a change out in stages from small to large groups."]
    ]
  }
};
