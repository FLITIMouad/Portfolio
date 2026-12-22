import { heading, blank, link } from "../lines";
import { CV } from "../terminalData";

const resume = {
  name: "resume",
  category: "Profile",
  description: "Open my CV / resume",
  run: () => [
    heading("RESUME"),
    blank(),
    link("Download CV (PDF)", CV, { download: true, external: false }),
  ],
};

export default [resume];
