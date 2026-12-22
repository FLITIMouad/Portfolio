import { heading, text, blank, accent, muted } from "../lines";
import { bio, developerToolsBio, profile, experiences } from "../terminalData";

const about = {
  name: "about",
  category: "Navigation",
  description: "Learn about me",
  run: () => [
    heading(profile.name),
    accent(profile.title),
    blank(),
    text(bio),
    blank(),
    text(developerToolsBio),
  ],
};

const whoami = {
  name: "whoami",
  category: "Navigation",
  description: "Short developer identity summary",
  run: () => {
    const current = experiences[0];
    return [
      accent(`${profile.name} — ${profile.title}`),
      text(`${profile.yearsExperience} years of experience · based in ${profile.location}`),
      muted(`Latest role: ${current.title} @ ${current.company_name}`),
    ];
  },
};

export default [about, whoami];
