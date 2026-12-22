import { education, certifications } from "@constants";
import { SectionWrapper } from "@hooks";

function Credentials() {
  return (
    <>
      <div>
        <h3>Education</h3>
        {education.map(({ school, degree }) => (
          <p key={school}><strong>{school}</strong>{degree}</p>
        ))}
      </div>
      <div>
        <h3>Microsoft certifications</h3>
        {certifications.map(({ code, name }) => (
          <p key={code}><strong>{code}</strong>{name.replace("Microsoft ", "")}</p>
        ))}
      </div>
    </>
  );
}
export default SectionWrapper(Credentials, "credentials");
