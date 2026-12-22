import { text, success, muted } from "../lines";

const sudo = {
  name: "sudo",
  category: "Fun",
  hidden: true,
  usage: "sudo hire mouad",
  description: "???",
  run: (args) => {
    if (args.join(" ").toLowerCase() === "hire mouad") {
      return [success("Permission granted."), text("Excellent choice. 😄")];
    }
    return [muted("sudo: nice try — this terminal doesn't have real privileges.")];
  },
};

const coffee = {
  name: "coffee",
  category: "Fun",
  hidden: true,
  description: "???",
  run: () => [
    text("Brewing..."),
    text("████████████████ 100%"),
    success("Developer productivity restored. ☕"),
  ],
};

const exit = {
  name: "exit",
  category: "Fun",
  hidden: true,
  description: "???",
  run: () => [muted("You can't escape the portfolio that easily.")],
};

export default [sudo, coffee, exit];
