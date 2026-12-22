import { projects, contactInfo } from "@constants";
import { SectionWrapper } from "@hooks";
import Icon from "./Icon";
import ProjectArt from "./ProjectArt";
import TestGeneratorShowcase from "./TestGeneratorShowcase";

function Works() {
  return (
    <>
      <p className="eyebrow">Portfolio</p>
      <div className="projects-heading">
        <h2>Selected projects</h2>
        <a href={contactInfo.github} target="_blank" rel="noreferrer">More on GitHub <Icon name="external" size={16}/></a>
      </div>
      <TestGeneratorShowcase/>
      <div className="cards">
        {projects.filter(project => project.source_code_link).map(({ name, slug, description, tags, source_code_link }) => (
          <article id={slug} className="project" key={slug}>
            <ProjectArt slug={slug}/>
            <div className="project-info">
              <h3>{name}</h3>
              <p>{description}</p>
              <ul className="project-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              <a href={source_code_link} target="_blank" rel="noreferrer" aria-label={`View ${name} source on GitHub`}>
                <Icon name="github" size={17}/>View source<Icon name="external" size={14}/>
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
export default SectionWrapper(Works, "projects");
