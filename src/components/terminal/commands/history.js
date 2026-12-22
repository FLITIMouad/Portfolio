import { heading, text, blank, muted } from "../lines";

const history = {
  name: "history",
  category: "Terminal",
  description: "Show commands run this session",
  run: (args, ctx) => {
    if (!ctx.commandHistory.length) {
      return [muted("No commands run yet.")];
    }
    return [
      heading("SESSION HISTORY"),
      blank(),
      ...ctx.commandHistory.map((cmd, i) => text(`${String(i + 1).padStart(2, " ")}  ${cmd}`)),
    ];
  },
};

export default [history];
