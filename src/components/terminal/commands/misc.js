import { text, error } from "../lines";

const date = {
  name: "date",
  category: "Terminal",
  description: "Show current local date",
  run: () => [text(new Date().toLocaleString())],
};

const theme = {
  name: "theme",
  category: "Terminal",
  usage: "theme [light|dark|system]",
  description: "Show/change portfolio theme",
  run: (args) => {
    const arg = args[0]?.toLowerCase();
    if (!arg) {
      return [text("Current theme: dark (default).")];
    }
    if (arg === "dark") {
      return [text("Already on the dark theme.")];
    }
    if (arg === "light" || arg === "system") {
      return [
        text(
          "Light/system theme isn't available yet — dark is the only supported theme right now.",
          "muted"
        ),
      ];
    }
    return [error(`Unknown theme "${arg}". Try: light, dark, system.`)];
  },
};

export default [date, theme];
