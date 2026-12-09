# Contributing to Resilience Lab

Thanks for helping. This lab is for learning how real systems fail and how to fix them. Anyone can contribute by forking the repo and opening a pull request. The maintainer reviews and merges every PR.

## Ground rules

- **Public and generic only.** Do not include anything from your employer or a customer. No internal hostnames, account IDs, code, configs, incident details or codenames. Write from public knowledge or from patterns that are generic.
- **Public incidents must stick to the published post-mortem** and link to it. If a detail comes only from press reports, say so in the text.
- **No secrets.** CI runs a secret scan.
- **Plain writing.** Short sentences. No semicolons in the prose (a test checks this).
- By contributing you agree your work is released under the MIT license of this repo.

## Add a scenario

Each entry needs: `id`, `category`, `title`, `symptom`, `why`, `detect`, `fixNow`, `fixLong`, `tradeoff`, `talk`, `trigger`, `rootCause` and `lesson`. Look at `docs/batch2.js` for the format. Put new entries in a new `docs/batchN.js` file or at the end of `docs/batch2.js`, and import them in `docs/scenarios.js`.

Good entries explain the trigger and the root cause separately. A trigger is rarely the root cause.

## Make it runnable (optional)

1. Add a fault and a fix control in `docs/sim.js` (a small term in `step`, plus the control in `CONTROLS`).
2. Add labels for the control in `CTL` and for the fault in `FAULTS` in `docs/app.js`.
3. Add a `sim` block to the entry with the fault, the fix, a score and the thresholds for "broken is bad" and "fixed is good".
4. The test suite runs it broken and fixed. Tune until both pass.

## Before you open the PR

```bash
npm test
npm run docs   # regenerates SCENARIOS.md
```

Open the page locally (`npx serve docs` or any static server) and check the scenario in Learn. For a runnable one, watch the charts recover when the fix is on.

## Ideas

Open a "Scenario idea" issue if you have a failure you want covered but no time to write it.
