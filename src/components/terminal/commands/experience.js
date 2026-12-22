import { heading, text, blank, accent, muted } from "../lines";
import { experiences } from "../terminalData";

const experience = {
  name: "experience",
  category: "Navigation",
  usage: "experience [latest]",
  description: "View professional experience",
  run: (args) => {
    if (args[0]?.toLowerCase() === "latest") {
      const exp = experiences[0];
      return [
        heading(exp.title),
        muted(`${exp.company_name} · ${exp.date}`),
        blank(),
        ...exp.points.map((p) => text(`  • ${p}`)),
      ];
    }

    const out = [heading("WORK EXPERIENCE"), blank()];
    experiences.forEach((exp, i) => {
      out.push(accent(`[${i + 1}] ${exp.title}`));
      out.push(muted(`    ${exp.company_name} · ${exp.date}`));
    });
    out.push(blank());
    out.push(muted('Tip: "experience latest" shows full detail on the most recent role.'));
    return out;
  },
};

export default [experience];
