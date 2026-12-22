import { text, error } from "../lines";
import { bio, technologies } from "../terminalData";

// Purely cosmetic — a shallow, two-level simulated filesystem flavor.
// This is a UI feature, not a real shell: no real paths are read or written.
const SECTIONS = ["about", "experience", "credentials", "skills", "projects", "contact"];

const ls = {
  name: "ls",
  category: "Terminal",
  description: "List portfolio sections",
  run: (args, ctx) => {
    if (ctx.cwd === "~") {
      return [text(SECTIONS.join("  "))];
    }
    return [text("(empty)", "muted")];
  },
};

const pwd = {
  name: "pwd",
  category: "Terminal",
  description: "Show simulated path",
  run: (args, ctx) => [text(`~/portfolio${ctx.cwd === "~" ? "" : "/" + ctx.cwd}`)],
};

const cd = {
  name: "cd",
  category: "Terminal",
  usage: "cd <section>",
  description: "Change simulated directory",
  run: (args, ctx) => {
    const target = args[0];
    if (!target || target === "~" || target === "..") {
      ctx.setCwd("~");
      return [text("~")];
    }
    if (!SECTIONS.includes(target.toLowerCase())) {
      return [error(`cd: no such section: ${target}`)];
    }
    ctx.setCwd(target.toLowerCase());
    return [text(`~/${target.toLowerCase()}`)];
  },
};

const cat = {
  name: "cat",
  category: "Terminal",
  usage: "cat <about.txt|skills.json>",
  description: "Print a simulated file",
  run: (args) => {
    const file = args[0]?.toLowerCase();
    if (file === "about.txt") return [text(bio)];
    if (file === "skills.json") {
      const json = JSON.stringify(
        technologies,
        null,
        2
      );
      return json.split("\n").map((line) => text(line));
    }
    return [error(`cat: ${args[0] || ""}: No such file. Try "about.txt" or "skills.json".`)];
  },
};

export default [ls, pwd, cd, cat];
