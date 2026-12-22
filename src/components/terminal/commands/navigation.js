import { error, muted, success } from "../lines";
import { sectionAnchors, projectSlugs, findProject } from "../terminalData";

const open = {
  name: "open",
  category: "Navigation",
  usage: "open <section|project>",
  description: "Jump to a portfolio section or project",
  run: (args, ctx) => {
    if (!args.length) {
      return [
        error("Usage: open <section>"),
        muted("Try: open about | open projects | open contact"),
      ];
    }

    const target = args.join(" ").toLowerCase();
    const anchor = sectionAnchors[target];
    if (anchor) {
      ctx.openSection(anchor);
      return [success(`Opening "${target}"…`)];
    }

    const project = findProject(target);
    if (project) {
      ctx.openSection(project.slug);
      return [success(`Opening the Projects section — see "${project.name}".`)];
    }

    return [
      error(`Navigation target "${target}" was not found.`),
      muted(`Sections: ${Object.keys(sectionAnchors).join(", ")}`),
      muted(`Projects: ${projectSlugs.join(", ")}`),
    ];
  },
};

export default [open];
