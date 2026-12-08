// Generates SCENARIOS.md from docs/scenarios.js so the repo page and the web app never drift.
import { writeFileSync } from "node:fs";
import { SCENARIOS, CATEGORIES } from "../docs/scenarios.js";

let md = "# Scenario catalog\n\nGenerated from `docs/scenarios.js`. Run `npm run docs` to refresh.\n";
md += "Scenarios marked **runnable** can be broken and fixed in the [live lab](https://velumal09.github.io/resilience-lab/).\n";
md += "Running example: an e-commerce shipping API that calls carrier APIs.\n\n## Index\n\n";
for (const c of CATEGORIES) {
  md += `**${c}**\n\n`;
  for (const s of SCENARIOS.filter((x) => x.category === c)) md += `- [${s.title}](#${s.id})${s.sim ? " (runnable)" : ""}\n`;
  md += "\n";
}
for (const c of CATEGORIES) {
  md += `\n---\n\n## ${c}\n`;
  for (const s of SCENARIOS.filter((x) => x.category === c)) {
    md += `\n<a id="${s.id}"></a>\n### ${s.title}\n\n`;
    if (s.sim) md += `*Runnable.* Break: ${s.sim.breakLabel}. Fix: ${s.sim.fixLabel}.\n\n`;
    md += `**What you see.** ${s.symptom}\n\n**Why it happens.** ${s.why}\n\n**How to confirm it.** ${s.detect}\n\n`;
    md += `**Fix now.** ${s.fixNow}\n\n**Fix for good.** ${s.fixLong}\n\n**Trade-offs.** ${s.tradeoff}\n\n> **Say it in an interview.** ${s.talk}\n`;
  }
}
writeFileSync(new URL("../SCENARIOS.md", import.meta.url), md);
console.log(`wrote SCENARIOS.md with ${SCENARIOS.length} scenarios`);
