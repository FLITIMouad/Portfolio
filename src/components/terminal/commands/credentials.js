import { heading, text, blank, accent, muted } from "../lines";
import { education, certifications, languages } from "../terminalData";

const educationCmd = {
  name: "education",
  category: "Profile",
  description: "Education",
  run: () => {
    const out = [heading("EDUCATION"), blank()];
    education.forEach((e) => {
      out.push(accent(e.school));
      out.push(muted(`  ${e.degree}${e.date ? " · " + e.date : ""}`));
    });
    return out;
  },
};

const certificationsCmd = {
  name: "certifications",
  category: "Profile",
  description: "Certifications",
  run: () => {
    const out = [heading("CERTIFICATIONS"), blank()];
    certifications.forEach((c) => {
      out.push(text(`${c.code.padEnd(8)} ${c.name}`));
    });
    return out;
  },
};

const languagesCmd = {
  name: "languages",
  category: "Profile",
  description: "Spoken languages",
  run: () => {
    const out = [heading("LANGUAGES"), blank()];
    languages.forEach(l => out.push(text(l.name)));
    return out;
  },
};

export default [educationCmd, certificationsCmd, languagesCmd];
