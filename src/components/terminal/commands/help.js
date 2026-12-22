import { heading, text, muted, blank, accent } from "../lines";

const CATEGORY_ORDER = ["Navigation", "Profile", "Terminal"];

const help = {
  name: "help",
  category: "Terminal",
  usage: "help [command]",
  description: "Show available commands",
  run: (args, ctx) => {
    const [target] = args;

    if (target) {
      const cmd = ctx.registry.find(
        (c) =>
          c.name === target.toLowerCase() ||
          c.aliases?.includes(target.toLowerCase())
      );
      if (!cmd) {
        return [text(`No help entry for "${target}".`, "error")];
      }
      return [
        heading(cmd.name),
        text(cmd.description),
        blank(),
        muted(`Usage: ${cmd.usage || cmd.name}`),
      ];
    }

    const visible = ctx.registry.filter((c) => !c.hidden);
    const out = [heading("PORTFOLIO TERMINAL"), blank()];

    CATEGORY_ORDER.forEach((category) => {
      const cmds = visible.filter((c) => c.category === category);
      if (!cmds.length) return;
      out.push(accent(category));
      cmds.forEach((c) => {
        out.push(text(`  ${c.name.padEnd(16)}${c.description}`));
      });
      out.push(blank());
    });

    out.push(muted("Tip: use ↑/↓ for command history and TAB for autocomplete."));
    return out;
  },
};

export default [help];
