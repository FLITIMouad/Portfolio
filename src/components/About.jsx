import { bio, developerToolsBio, languages } from "@constants";
import { SectionWrapper } from "@hooks";

function About() {
  return (
    <>
      <p className="eyebrow">About</p>
      <h2>My background</h2>
      <p className="bio">{bio}</p>
      <p className="bio mt-4">{developerToolsBio}</p>
      <p className="languages"><strong>Languages</strong> {languages.map(l => l.name).join(" · ")}</p>
    </>
  );
}
export default SectionWrapper(About, "about");
