import helpCommands from "./commands/help";
import aboutCommands from "./commands/about";
import experienceCommands from "./commands/experience";
import skillsCommands from "./commands/skills";
import projectCommands from "./commands/projects";
import contactCommands from "./commands/contact";
import resumeCommands from "./commands/resume";
import credentialCommands from "./commands/credentials";
import historyCommands from "./commands/history";
import clearCommands from "./commands/clear";
import miscCommands from "./commands/misc";
import navigationCommands from "./commands/navigation";
import filesystemCommands from "./commands/filesystem";
import easterEggCommands from "./commands/easterEggs";

export const commandRegistry = [
  ...helpCommands,
  ...aboutCommands,
  ...experienceCommands,
  ...skillsCommands,
  ...projectCommands,
  ...contactCommands,
  ...resumeCommands,
  ...credentialCommands,
  ...historyCommands,
  ...clearCommands,
  ...miscCommands,
  ...navigationCommands,
  ...filesystemCommands,
  ...easterEggCommands,
];

const byName = new Map();
commandRegistry.forEach((cmd) => {
  byName.set(cmd.name, cmd);
  cmd.aliases?.forEach((alias) => byName.set(alias, cmd));
});

export function resolveCommand(name) {
  return byName.get(name);
}

// Every registered name, including aliases — used for Tab autocomplete.
export const commandNames = Array.from(byName.keys());

// Only non-hidden command names — used for "did you mean" suggestions and
// the `help` listing, so easter eggs stay a surprise.
export const visibleCommandNames = commandRegistry
  .filter((c) => !c.hidden)
  .map((c) => c.name);
