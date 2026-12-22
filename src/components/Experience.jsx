import { experiences } from "@constants";
import { SectionWrapper } from "@hooks";
import Icon from "./Icon";

function Experience() {
  return (
    <>
      <p className="eyebrow">Career</p>
      <h2>Experience</h2>
      {experiences.map(({ title, company_name, date, points }, index) => (
        <details key={title} open={index === 0}>
          <summary>
            <span className="dates">{date}</span>
            <span className="role">{title}<small>{company_name}</small></span>
            <Icon name="plus"/>
          </summary>
          <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
        </details>
      ))}
    </>
  );
}
export default SectionWrapper(Experience, "work");
