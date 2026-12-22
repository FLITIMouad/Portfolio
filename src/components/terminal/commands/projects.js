import { heading, text, blank, muted, error, accent, link } from "../lines";
import { projects, findProject, projectSlugs } from "../terminalData";

const projectsCmd = {
  name: "projects",
  category: "Navigation",
  description: "Explore projects",
  run: () => {
    const out = [heading("PROJECTS"), blank()];
    projects.forEach((p, i) => {
      out.push(accent(`[${String(i + 1).padStart(2, "0")}] ${p.name}`));
      out.push(muted(`     ${p.tags.join(" • ")}`));
    });
    out.push(blank());
    out.push(muted(`Type "project <name>" for details, e.g. project ${projects[0].slug}`));
    return out;
  },
};

const projectCmd = {
  name: "project",
  category: "Navigation",
  usage: "project <name>",
  description: "Show details for a specific project",
  run: (args) => {
    if (!args.length) {
      return [
        error("Usage: project <project-name>"),
        blank(),
        text("Try:"),
        text("  projects"),
      ];
    }

    const query = args.join(" ");
    const project = findProject(query);
    if (!project) {
      return [
        error(`Project "${query}" was not found.`),
        blank(),
        text("Available projects:"),
        ...projectSlugs.map((s) => text(`  ${s}`)),
      ];
    }

    return [
      heading(project.name),
      muted("─".repeat(Math.min(40, project.name.length + 10))),
      blank(),
      accent("Type:"),
      text(project.type),
      text(project.description),
      blank(),
      accent("Stack:"),
      text(project.tags.join(", ")),
      blank(),
      accent("Highlights:"),
      ...project.highlights.map((h) => text(`  • ${h}`)),
      blank(),
      project.source_code_link
        ? link("View source on GitHub", project.source_code_link)
        : muted("Internal project · Source code is private."),
      blank(),
      muted(`Tip: "open ${project.slug}" jumps to this project in the Projects section.`),
    ];
  },
};

const githubCmd = {
  name: "github",
  category: "Navigation",
  usage: "github <project-name>",
  description: "Open a project's GitHub repository",
  run: (args) => {
    if (!args.length) {
      return [error("Usage: github <project-name>")];
    }
    const query = args.join(" ");
    const project = findProject(query);
    if (!project) {
      return [
        error(`Project "${query}" was not found.`),
        blank(),
        text("Available projects:"),
        ...projectSlugs.map((s) => text(`  ${s}`)),
      ];
    }
    if (!project.source_code_link) {
      return [muted(`This project is private. Type "open ${project.slug}" for a walkthrough.`)];
    }
    return [link(project.source_code_link, project.source_code_link)];
  },
};

export default [projectsCmd, projectCmd, githubCmd];
