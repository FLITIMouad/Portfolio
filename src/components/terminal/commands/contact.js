import { heading, text, blank, muted, link } from "../lines";
import { contactInfo } from "../terminalData";

const contact = {
  name: "contact",
  category: "Profile",
  description: "Contact information",
  run: () => [
    heading("CONTACT"),
    blank(),
    link(contactInfo.email, `mailto:${contactInfo.email}`, { external: false }),
    text(contactInfo.phone),
    muted(contactInfo.location),
    blank(),
    muted('Type "socials" for professional profiles.'),
  ],
};

const socials = {
  name: "socials",
  category: "Profile",
  description: "Professional / social profiles",
  run: () => [
    heading("SOCIALS"),
    blank(),
    link(`GitHub — ${contactInfo.github.replace("https://", "")}`, contactInfo.github),
    link(`LinkedIn — ${contactInfo.linkedin.replace("https://", "")}`, contactInfo.linkedin),
  ],
};

export default [contact, socials];
