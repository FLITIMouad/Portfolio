import { heading, text, blank, muted, error } from "../lines";
import { skillCategories, getSkillsByCategory } from "../terminalData";

const skills = {
  name: "skills",
  aliases: ["stack"],
  category: "Navigation",
  usage: "skills [category]",
  description: "View technical skills",
  run: (args) => {
    const category = args[0];
    const list = getSkillsByCategory(category);

    if (category && !list.length) {
      return [
        error(`Unknown skill category "${category}".`),
        blank(),
        text("Available categories:"),
        text(`  ${skillCategories.join(", ")}`),
      ];
    }

    const out = [
      heading(category ? `SKILLS — ${category.toUpperCase()}` : "TECHNICAL SKILLS"),
      blank(),
    ];
    for (const group of new Set(list.map(t => t.category))) {
      out.push(text(`${group}: ${list.filter(t => t.category === group).map(t => t.name).join(", ")}`));
    }
    out.push(blank());
    out.push(muted(`Filter by category: ${skillCategories.join(", ")}`));
    return out;
  },
};

export default [skills];
