// Beginner, step-by-step and advanced notes for the batch 4 Kubernetes scenarios.
// Plain sentences, no semicolons.

export const LEVELS4 = {
  "service-no-endpoints": {
    basics: "In Kubernetes a Service is a stable address that sends traffic to a group of pods. It finds those pods by matching labels, like finding people by the name tag on their shirt. If the tag on the pods changes but the Service still looks for the old tag, it finds nobody. The pods are healthy and running, yet the address leads nowhere.",
    steps: [
      "A team renames a label in the Deployment during a release.",
      "The Service selector still uses the old label, so it matches no pods.",
      "Kubernetes accepts both objects because each one is valid on its own.",
      "The endpoints list for the Service becomes empty or much shorter.",
      "Callers using the Service name get timeouts or connection refused.",
      "Calling a pod IP directly still works, which confuses the first look.",
      "An engineer compares the selector with the pod labels and finds the mismatch.",
      "The label or selector is fixed and endpoints fill up again."
    ],
    advanced: "Endpoints and EndpointSlices are built by a controller that watches pods matching the selector and keeps only the Ready ones. A targetPort that does not match the container port gives endpoints that exist but refuse connections, which looks different from zero endpoints. Named ports let the Service follow a port change without edits. Add a rollout check that waits for at least a set number of ready endpoints and makes a real request through the Service. Alert on Services with zero endpoints, and exclude those that scale to zero on purpose. Headless Services and ExternalName Services behave differently, so check which type you have before debugging.",
    terms: [
      ["Selector", "The label rule a Service uses to choose its pods."],
      ["Endpoints", "The list of pod addresses a Service currently sends traffic to."],
      ["targetPort", "The container port a Service forwards to."],
      ["Label", "A key and value tag attached to an object."]
    ]
  },
  "network-policy-blocks-dns": {
    basics: "A network policy is a firewall rule for pods. Default-deny means nothing is allowed unless a rule says so. Apps almost always need to look up names like database.internal before they can connect, and that lookup is itself network traffic. If the lookup is blocked, every connection that uses a name fails, even though the network between the pods is fine.",
    steps: [
      "A security team applies a default-deny egress policy to many namespaces.",
      "The policy contains no rule for DNS queries on port 53.",
      "Pods can no longer ask the cluster DNS for addresses.",
      "Every call that uses a name fails with a resolution error.",
      "Health checks that call dependencies fail, and alerts fire for many services.",
      "Engineers see healthy pods and no deploy, which makes the cause hard to spot.",
      "Someone tests nslookup from inside a pod and sees it fail.",
      "A DNS allow rule is added and the apps recover."
    ],
    advanced: "NetworkPolicy is enforced by the network plugin, not by Kubernetes itself, so a cluster without a supporting plugin ignores it silently. Egress rules should name the DNS pods in kube-system by namespace and pod label, and allow both UDP and TCP on port 53 because large answers use TCP. NodeLocal DNS Cache needs its own rule since pods then talk to a node-local address. Some plugins offer logging or an audit mode to see what a policy would block before enforcing it. Stage rollouts per namespace and test with a debug pod. Remember that policies are additive allow-lists, so one broad rule can undo a strict one.",
    terms: [
      ["NetworkPolicy", "A rule that limits which pods can send or receive traffic."],
      ["Default deny", "A policy that blocks everything not explicitly allowed."],
      ["Egress", "Traffic leaving a pod."],
      ["CoreDNS", "The cluster component that answers name lookups."]
    ]
  },
  "admission-webhook-outage": {
    basics: "Before Kubernetes saves a new object, it can ask other programs to approve or change it. These programs are called admission webhooks. They are like a security guard at the door. If the guard is told to refuse entry whenever they cannot be reached, and the guard falls asleep, nobody can get in. Here nobody can create or replace pods.",
    steps: [
      "A policy engine runs as a webhook that checks every pod creation.",
      "The webhook is set to fail closed, so no answer means reject.",
      "The pods that run the webhook go down or become very slow.",
      "The API server calls the webhook and times out.",
      "Every pod creation in the matching namespaces is rejected.",
      "Crashed pods are not replaced and deployments stall.",
      "The webhook's own pods may be blocked too, which makes a deadlock.",
      "Engineers remove or relax the webhook configuration and the cluster moves again."
    ],
    advanced: "ValidatingWebhookConfiguration and MutatingWebhookConfiguration objects define rules, a failurePolicy and a timeout. failurePolicy Fail with a long timeout means every matching create waits and then fails. Use a namespaceSelector or objectSelector to exclude kube-system and the webhook's own namespace, and keep timeouts to a few seconds. Run several replicas with a PodDisruptionBudget and spread them over zones. Use Ignore for advisory checks and Fail only for rules that must hold, with a documented break-glass step that deletes the configuration. Newer clusters offer ValidatingAdmissionPolicy, which runs inside the API server with no network call.",
    terms: [
      ["Admission webhook", "An external program the API server asks to validate or change an object."],
      ["failurePolicy", "What the API server does when the webhook cannot be reached."],
      ["Break-glass", "A rare emergency way to bypass a control."],
      ["Mutating", "A webhook that changes an object before it is saved."]
    ]
  },
  "configmap-stale-pods": {
    basics: "A ConfigMap holds settings that pods can use. When a pod starts, it reads those settings. If you change the ConfigMap later, pods that are already running do not automatically notice for most ways of using it. It is like printing a rule book and then editing the master copy. Anyone holding the printed copy still follows the old rules until they get a new one.",
    steps: [
      "An engineer edits a ConfigMap to change a setting.",
      "Kubernetes stores the new value and shows it in kubectl.",
      "Pods that read the value as an environment variable keep the old one.",
      "Pods that mount it as a file may get the file update after a delay, but the app does not re-read it.",
      "New pods that start later read the new value.",
      "The fleet now runs a mix of old and new behaviour.",
      "Users see inconsistent results depending on which pod answers.",
      "A rolling restart makes every pod read the new value."
    ],
    advanced: "Environment variables are fixed at container start. Files from a ConfigMap volume are updated by the kubelet on a sync period, usually up to a minute or so, using an atomic symlink swap. A subPath mount never receives updates. Most apps need a reload signal or a file watcher to use the new file. A hash of the config in the pod template annotations turns each config change into a normal rolling update, with the same health gates and rollback as a code change. Helm checksum annotations and Kustomize configMapGenerator suffixes do this. Mark ConfigMaps immutable when you can, so changes always create a new object.",
    terms: [
      ["ConfigMap", "A Kubernetes object that stores non-secret settings."],
      ["Rolling restart", "Replacing pods a few at a time so the service stays up."],
      ["subPath", "A mount option that places one file in a folder and does not receive updates."],
      ["Checksum annotation", "A hash in the pod template that changes when config changes."]
    ]
  },
  "node-notready-slow-eviction": {
    basics: "Kubernetes runs your pods on machines called nodes. When a node stops responding, Kubernetes does not move the pods right away. It waits a few minutes first, in case the node comes back. During that wait, some users may still be sent to pods that cannot answer. It is like a manager who waits five minutes before assuming a late employee is not coming.",
    steps: [
      "A node loses power or network and stops sending heartbeats.",
      "After a short time the node is marked NotReady.",
      "The pods on it get a default wait of about five minutes before eviction.",
      "During the wait, some traffic still reaches pods that cannot respond.",
      "Users see errors for a share of requests.",
      "The wait ends and the pods are evicted and scheduled elsewhere.",
      "New pods start, pass readiness checks and take traffic.",
      "The error rate drops back to normal."
    ],
    advanced: "The node lifecycle controller adds not-ready and unreachable taints. Pods tolerate them for tolerationSeconds, which defaults to 300 when the DefaultTolerationSeconds admission plugin adds it. Endpoint removal depends on the pod Ready condition, which can lag behind the real failure. Stateful workloads rely on the delay so that two copies never write to the same data. Shorten tolerations for stateless pods only. Spread replicas with topology spread constraints and keep enough free capacity for the pods to land. Client-side retries to a different endpoint hide most of the gap. Node auto-repair tools can replace the machine faster than the default timers.",
    terms: [
      ["Node", "A machine that runs pods."],
      ["NotReady", "A node status meaning the control plane has lost contact with it."],
      ["Taint and toleration", "A mark on a node and a pod rule about how long to stay on a marked node."],
      ["Eviction", "Removing a pod from a node so it can run elsewhere."]
    ]
  },
  "no-requests-limits-overcommit": {
    basics: "A request tells Kubernetes how much CPU and memory a pod needs, so it can choose a node with room. A limit caps how much the pod may use. If you set neither, Kubernetes thinks the pod needs nothing and packs far too many pods onto one machine. When they all get busy, the machine runs out and the pods without requests are the first to be thrown out.",
    steps: [
      "Teams deploy workloads without CPU or memory requests.",
      "The scheduler sees almost no requested resources and packs many pods on each node.",
      "Traffic grows and the pods use more CPU and memory than the node has.",
      "The node comes under pressure.",
      "Pods with no requests are in the BestEffort class and are evicted first.",
      "Neighbouring apps slow down because nothing limits the busy pod.",
      "Autoscaling shows odd numbers because it has no request to compare against.",
      "Teams add requests from real usage and the cluster becomes predictable."
    ],
    advanced: "Quality of service classes come from requests and limits. Guaranteed means requests equal limits for every container, Burstable means some are set, BestEffort means none. Under memory pressure the kubelet evicts BestEffort first, then Burstable pods using more than their request. CPU requests set the share under contention, and CPU limits can throttle a pod even when the node has spare CPU, so many teams set memory limits and CPU requests but skip CPU limits. HPA percentages use the request as the base. Enforce sanity with LimitRange defaults, ResourceQuota per namespace and admission policy. Use VPA recommendations or real percentile usage to size.",
    terms: [
      ["Request", "The amount of CPU or memory the scheduler reserves for a pod."],
      ["Limit", "The most a pod is allowed to use."],
      ["QoS class", "A rank from requests and limits that decides who is evicted first."],
      ["Overcommit", "Promising more resources than a machine really has."]
    ]
  },
  "latest-tag-drift": {
    basics: "A container image has a name and a tag, like app:latest. A tag is just a label and the owner can move it to point to a new build at any time. If the deployment says latest, two pods started on different days may run different code, and nobody can say which is which. It is like a recipe that says use the newest flour with no date on the bag.",
    steps: [
      "The Deployment names an image with the latest tag.",
      "A new build is pushed and the latest tag moves to it.",
      "Existing pods keep running the old build.",
      "A node is replaced or a pod restarts and pulls the new build.",
      "The Deployment still looks identical, so Kubernetes starts no rollout.",
      "Pods in the same group now run different versions.",
      "Users see different behaviour depending on which pod answers.",
      "The team pins an exact version and rolls it out to every pod."
    ],
    advanced: "The image pull policy defaults to Always for the latest tag and IfNotPresent for others, which is why behaviour differs by tag. Different nodes can also hold different cached layers of a mutable tag when the policy is IfNotPresent. A digest, written as image@sha256, names exact content and cannot move. Produce the artifact once in CI, record its digest, and promote the same digest through every environment. Turn on tag immutability in the registry and have admission policy reject latest. Show version or digest in a pod annotation and on dashboards so incidents can state what is running. Keep old versions available for rollback.",
    terms: [
      ["Tag", "A movable label on a container image."],
      ["Digest", "A fixed hash that names exact image content."],
      ["imagePullPolicy", "A setting for when a node downloads an image."],
      ["Immutable tag", "A tag the registry will not allow to be moved."]
    ]
  },
  "statefulset-volume-zone-stuck": {
    basics: "Some apps, like databases, need their own disk that keeps data when the pod restarts. A StatefulSet gives each pod its own disk and a stable name. On most clouds a disk lives in one data centre zone. If the pod must restart in a different zone, it cannot reach its disk and stays stuck. It is like a worker whose tools are locked in a building across town.",
    steps: [
      "A StatefulSet runs three pods, each with its own disk in a certain zone.",
      "A node or zone has a problem and one pod stops.",
      "The pod must restart on a node in the same zone as its disk.",
      "That zone has no free capacity, or the old node still holds the disk.",
      "The pod stays Pending or ContainerCreating with a volume error.",
      "The app runs with fewer copies and has less redundancy.",
      "An engineer adds capacity in that zone or frees the old attachment.",
      "The pod starts, reattaches its disk and rejoins the group."
    ],
    advanced: "A PersistentVolume carries node affinity for the zone it was created in, and the scheduler must respect it. volumeBindingMode WaitForFirstConsumer delays disk creation until a pod is scheduled, so the disk lands where compute exists. Multi-Attach errors come from a block volume still attached to a node that died, and the cloud may need a force detach after a timeout. Use a PodDisruptionBudget and topology spread to avoid losing two replicas together. For databases, application-level replication across zones is better than depending on one disk. Back up volumes with snapshots and test the restore path.",
    terms: [
      ["StatefulSet", "A workload type where each pod has a stable name and its own storage."],
      ["PersistentVolume", "A piece of storage that outlives a pod."],
      ["Node affinity", "A rule that ties something to certain nodes or zones."],
      ["WaitForFirstConsumer", "A storage mode that creates the disk after the pod is placed."]
    ]
  },
  "operator-reconcile-hotloop": {
    basics: "An operator is a program that watches custom objects and keeps the real system matching what they describe. It works in a loop. It looks, compares, and fixes. If its own fix keeps triggering another look, the loop never rests. It is like a thermostat that clicks on and off hundreds of times a second and wears out the wiring, which here is the cluster API.",
    steps: [
      "An operator watches a custom resource.",
      "On each reconcile it writes a status field to the object.",
      "That write creates a new change event for the same object.",
      "The event triggers another reconcile straight away.",
      "The loop repeats many times a second.",
      "The API server and etcd handle heavy load from one client.",
      "Other tools see slow or failing API calls.",
      "The team stops the operator, fixes the logic and redeploys."
    ],
    advanced: "Controllers use work queues with rate limiters. Without exponential backoff, a failing reconcile requeues immediately. Writing status or annotations on every pass produces watch events even when nothing changed, so write only when the computed value differs. Conflict errors need a retry with backoff, not a tight loop. API Priority and Fairness can give each client a share so one controller cannot starve the rest. Watch controller metrics such as reconcile rate, error rate and queue depth, plus API server request rate by user agent. Test operators with thousands of objects and with resources that cannot converge.",
    terms: [
      ["Operator", "A controller that manages an application using custom resources."],
      ["Reconcile", "Compare the desired and actual state and fix any difference."],
      ["Backoff", "Waiting longer after each failure before trying again."],
      ["Custom resource", "An object type added to Kubernetes by an extension."]
    ]
  },
  "gitops-hotfix-reverted": {
    basics: "GitOps means the desired state of the cluster is stored in Git and a tool keeps the cluster the same as Git. If someone changes the cluster by hand, the tool sees a difference and undoes the change. It is like fixing a sign on the wall while a cleaner puts the old sign back every evening, because the master plan still shows the old sign.",
    steps: [
      "An incident starts and an engineer edits a Deployment with kubectl.",
      "The change fixes the problem and the engineer moves on.",
      "The GitOps controller compares the cluster with Git on its next sync.",
      "It finds a difference and treats it as drift.",
      "It sets the object back to what Git says, which removes the fix.",
      "The problem returns with no obvious cause.",
      "The team finds the sync in the tool's history.",
      "They make the same fix in Git and the controller applies it."
    ],
    advanced: "Argo CD and Flux reconcile on an interval and on Git changes, and can self-heal automatically. Pausing auto-sync stops reversion, but the change then lives only on the cluster, so write it down and commit it as soon as possible. A fast path to merge an urgent fix, such as a short review rule for incidents, reduces the pressure to bypass Git. Audit logs show who changed what. Alert when an application stays OutOfSync for longer than a few minutes. Sync windows, manual sync for sensitive environments and progressive delivery limit the damage of a bad commit rolling out everywhere.",
    terms: [
      ["GitOps", "Managing the cluster by changing files in Git and letting a tool apply them."],
      ["Drift", "A difference between the live system and its declared state."],
      ["Self-heal", "The controller automatically reverts manual changes."],
      ["Source of truth", "The one place that defines what should be running."]
    ]
  },
  "k8s-secrets-not-encrypted": {
    basics: "A Kubernetes Secret looks protected, but by default its values are only encoded in base64. That is a way of writing text, not a lock. Anyone who is allowed to read the Secret, or who can read the database behind the cluster, sees the real value. A Secret is closer to a note in a drawer than a safe, and the access rules decide who can open the drawer.",
    steps: [
      "A team stores a database password in a Kubernetes Secret.",
      "The value is only base64 encoded and stored in etcd without encryption.",
      "Roles in the cluster allow many people to get and list secrets.",
      "A backup of etcd is written to storage with the secret inside.",
      "A security review finds the password readable by many people.",
      "The team rotates the password and tightens who can read secrets.",
      "They turn on encryption at rest with a managed key.",
      "Longer term they move to an external secret store with short-lived credentials."
    ],
    advanced: "Encryption at rest for etcd uses an EncryptionConfiguration, and managed services offer KMS-backed envelope encryption. RBAC verbs get, list and watch on secrets all reveal values, and the ability to create pods in a namespace lets someone mount its secrets. Environment variables leak into logs, crash dumps and process listings, so mount files where possible. External secret managers, the Secrets Store CSI driver or an operator that syncs from a vault give central rotation and audit. Workload identity avoids static credentials entirely. Audit who reads secrets and alert on unusual reads.",
    terms: [
      ["Base64", "A way of writing data as text. It is not encryption."],
      ["etcd", "The database that stores all cluster state."],
      ["RBAC", "Role-based access control, the permission system in Kubernetes."],
      ["KMS", "A key management service used to encrypt data."]
    ]
  },
  "multi-cluster-rollout-drift": {
    basics: "Many companies run several Kubernetes clusters, for different regions or teams. Each one starts the same, but small manual changes pile up over time. After a year, no two are alike. A fix that works in one may fail in another and nobody knows why. It is like a chain of restaurants where every kitchen slowly changes the recipe.",
    steps: [
      "A company creates clusters at different times from slightly different templates.",
      "Engineers make small manual changes to fix local problems.",
      "Add-on versions and policies drift apart.",
      "A change is tested in one cluster and works.",
      "The same change in another cluster meets a different setup and fails.",
      "An incident hits only some regions, and the cause is hard to find.",
      "Upgrades take weeks because every cluster needs special care.",
      "The team defines clusters from one base and rolls changes through rings."
    ],
    advanced: "Fleet management tools and GitOps with a shared base and small overlays keep clusters aligned. Define rings such as test, canary and production groups, and require health checks before the change moves to the next ring. Track Kubernetes version skew and add-on versions in one inventory, and alert when a cluster falls behind. Compare clusters with automated diffs on policies, CRDs and node settings. Cluster API or similar tools create clusters from code. Keep the number of clusters as low as your isolation needs allow, since every extra cluster is more drift to manage.",
    terms: [
      ["Fleet", "A group of clusters managed together."],
      ["Ring", "A stage in a rollout, such as test, canary or production."],
      ["Version skew", "The gap between versions of components or clusters."],
      ["Overlay", "A small set of changes laid on top of a shared base."]
    ]
  },
  "famous-reddit-pi-day": {
    basics: "Kubernetes releases new versions that sometimes remove old names and settings. In March 2023 Reddit upgraded one of its main clusters. The new version removed an old label name from nodes. Reddit's network setup used that label to find certain nodes, so after the upgrade it found none. Pods lost the routes between them and the site went down for hours.",
    steps: [
      "Reddit plans an upgrade of a major cluster from Kubernetes 1.23 to 1.24.",
      "The new version removes the old master label from nodes, in favour of control-plane.",
      "The network plugin used route reflectors chosen by that old label.",
      "After the upgrade the selection matched nothing.",
      "Routes between pods disappeared and the pod network broke.",
      "Large parts of the site stopped working.",
      "Engineers worked through the cause and restored the network setup.",
      "Service returned after about 314 minutes and Reddit published a write-up."
    ],
    advanced: "The published account shows how a hidden dependency can sit outside the thing you are upgrading. Components such as network plugins, schedulers and policy tools often select nodes by labels, taints or annotations. When a Kubernetes release deprecates and then removes a name, anything that still uses it breaks without a warning in your own manifests. Read the changelog for removals, search your clusters and manifests for the old names, and rehearse the exact upgrade on a clone or on a lower-risk cluster. Keep a rollback or rebuild plan and a bake period before upgrading the next cluster. Watch deprecation warnings in the API server audit and metrics.",
    terms: [
      ["Node label", "A key and value tag on a node, used to select it."],
      ["CNI", "Container Network Interface, the plugin that sets up pod networking."],
      ["Route reflector", "A component that spreads network routes to many peers."],
      ["Deprecation", "A warning that a feature will be removed in a later version."]
    ]
  },
  "famous-openai-telemetry": {
    basics: "A new monitoring tool was rolled out to many clusters. It asked the Kubernetes control plane for a lot of information from every node at once. The control plane is the brain that manages the cluster, and it became overloaded. Names for services could no longer be looked up reliably, so many services failed. Fixing it was slow because the tools to fix it also needed the overloaded brain.",
    steps: [
      "A new telemetry service is deployed and passes checks in a test cluster.",
      "It is rolled out to production clusters.",
      "On a very large number of nodes it makes expensive calls to the Kubernetes API.",
      "The API servers become overloaded and stop responding well.",
      "Service discovery depends on the control plane, so lookups start to fail.",
      "DNS caching hides the problem for a short time, then caches expire.",
      "Services fail across many clusters and engineers cannot easily reach the control plane to remove the new service.",
      "After several hours the service is removed and recovery completes."
    ],
    advanced: "The published account describes a control plane overload that spread to the data plane through DNS. Two lessons stand out. First, a component that talks to the API server from every node has a cost that grows with fleet size and may only appear at full scale, so stage the rollout and watch API server latency and request rate. Second, the data plane should keep working when the control plane is sick, so avoid making service discovery depend on live API calls. Use API Priority and Fairness to limit a noisy client, prepare a break-glass path to operate and fix the cluster without the normal route, and prefer slow rollouts with automatic halts for infrastructure agents.",
    terms: [
      ["Control plane", "The part of Kubernetes that manages the cluster."],
      ["Data plane", "The part that actually carries user traffic."],
      ["Telemetry", "Metrics, logs and traces collected from systems."],
      ["API Priority and Fairness", "A feature that stops one client from using all the API server capacity."]
    ]
  },
  "famous-datadog-systemd": {
    basics: "Computers install security updates automatically. In March 2023 an automatic update ran across a huge fleet at almost the same time. It restarted a system service that manages the network, and that service deleted network routes added by the container networking plugin. Machines that had been running for a while lost connectivity. Freshly started machines were fine, so tests missed it.",
    steps: [
      "A security update for systemd is released and the fleet installs it automatically.",
      "The update lands on many machines within about an hour.",
      "Systemd-networkd restarts as part of the update.",
      "On start it removes routes and rules it does not recognise.",
      "That includes routes added by the container networking plugin.",
      "Running nodes lose pod and node connectivity in several regions.",
      "Newly booted nodes work because the order of startup is different.",
      "Engineers stop the update channel, restore networking and publish a post-mortem."
    ],
    advanced: "The published account shows an ordering bug that only appears on machines that have been running for a while. At boot, the network manager starts before the plugin adds routes. On a live restart, the manager comes up after the plugin has already installed them and removes them. Testing on fresh machines therefore passes. The lessons are to treat unattended OS updates as fleet-wide deployments with rings and health checks, to prefer replacing nodes with a new tested image over patching in place, to configure the network manager to leave routes owned by other components alone, and to test updates on aged machines. Track the first failures quickly and stop the rollout.",
    terms: [
      ["systemd-networkd", "A Linux service that configures network settings."],
      ["Unattended upgrade", "An update that installs itself without a person."],
      ["Immutable node", "A node that is replaced with a new image instead of patched."],
      ["Ring deployment", "Rolling a change out in stages from small to large groups."]
    ]
  }
};
