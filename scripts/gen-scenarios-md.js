// Generates SCENARIOS.md from docs/scenarios.js so the repo page and the web app never drift.
import { writeFileSync } from "node:fs";
import { SCENARIOS, CATEGORIES } from "../docs/scenarios.js";

const run = SCENARIOS.filter((s) => s.sim).length;
let md = "# Scenario catalog\n\nGenerated from `docs/scenarios.js` and `docs/insights.js`. Run `npm run docs` to refresh.\n\n";
md += `${SCENARIOS.length} scenarios in ${CATEGORIES.length} topics. **${run} are runnable** in the [live lab](https://velumal09.github.io/resilience-lab/) (simulated, with live charts, an incident clock and a fix you can apply). **${SCENARIOS.length - run} are explained** as deep-dive write-ups.\n\n`;
md += "Every scenario answers the same questions: what you see, the trigger, the underlying root cause, why it happens, how to confirm it, the fix now, the fix for good, the trade-offs, the lesson learned and a short interview answer. Running example: an e-commerce shipping API that calls carrier APIs.\n\n";
md += "Scenarios marked *public incident* are based on the published post-mortems linked in each entry. They are summarised in my own words and I stick to what the sources state.\n\n## Index\n\n| Topic | Scenario | Type |\n|---|---|---|\n";
for (const c of CATEGORIES) for (const s of SCENARIOS.filter((x) => x.category === c)) md += `| ${c} | [${s.title}](#${s.id}) | ${s.sim ? "Runnable" : "Explained"} |\n`;
for (const c of CATEGORIES) {
  md += `\n---\n\n## ${c}\n`;
  for (const s of SCENARIOS.filter((x) => x.category === c)) {
    md += `\n<a id="${s.id}"></a>\n### ${s.title}\n\n`;
    md += `*${s.sim ? "Runnable" : "Explained"}.*${s.sim ? ` Failure: ${s.sim.breakLabel}. Fix: ${s.sim.fixLabel}.` : ""}\n\n`;
    md += `| Trigger | Underlying root cause | Lesson learned |\n|---|---|---|\n| ${s.trigger} | ${s.rootCause} | ${s.lesson} |\n\n`;
    md += `**In plain words.** ${s.basics}\n\n**Step by step.**\n\n${s.steps.map((x, i) => `${i + 1}. ${x}`).join("\n")}\n\n**Key terms.** ${s.terms.map(([t, d]) => `${t}: ${d}`).join(" ")}\n\n`;
    md += `**What you see.** ${s.symptom}\n\n**Why it happens.** ${s.why}\n\n**How to confirm it.** ${s.detect}\n\n**Going deeper (advanced).** ${s.advanced}\n\n`;
    md += `**Fix now.** ${s.fixNow}\n\n**Fix for good.** ${s.fixLong}\n\n**Trade-offs.** ${s.tradeoff}\n\n> **Say it in an interview.** ${s.talk}\n`;
    if (s.sources) md += `\nSources: ${s.sources.map((u) => `<${u}>`).join(", ")}\n`;
  }
}
writeFileSync(new URL("../SCENARIOS.md", import.meta.url), md);
console.log(`wrote SCENARIOS.md with ${SCENARIOS.length} scenarios`);
