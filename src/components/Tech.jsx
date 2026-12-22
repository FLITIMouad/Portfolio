import { skillGroups } from "@constants";
import { SectionWrapper } from "@hooks";
import Icon from "./Icon";

function Tech() {
  return (
    <>
      <p className="eyebrow">Skills</p>
      <h2>Technical expertise</h2>
      <div className="cards">
        {skillGroups.map(group => (
          <article className="skill" key={group.name}>
            <h3><Icon name={group.icon} size={23}/>{group.name}</h3>
            <p>{group.items.join(" · ")}</p>
          </article>
        ))}
      </div>
    </>
  );
}
export default SectionWrapper(Tech, "skills");
