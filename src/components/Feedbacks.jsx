import { useState } from "react";
import { testimonials } from "@constants";
import { SectionWrapper } from "@hooks";
import Icon from "./Icon";

function Feedbacks() {
  const [index, setIndex] = useState(0);
  const { name, designation, company, image, testimonial } = testimonials[index];
  const move = delta => setIndex(i => (i + delta + testimonials.length) % testimonials.length);
  return (
    <>
      <div className="quote-bar">
        <h2 className="eyebrow">Recommendations</h2>
        <div>
          <button aria-label="Previous recommendation" onClick={() => move(-1)}><Icon name="arrow"/></button>
          <span>{index + 1} / {testimonials.length}</span>
          <button aria-label="Next recommendation" onClick={() => move(1)}><Icon name="arrow"/></button>
        </div>
      </div>
      <figure aria-live="polite">
        <blockquote>“{testimonial}”</blockquote>
        <figcaption>
          <img loading="lazy" src={image} alt="" width="50" height="50"/>
          <div><strong>{name}</strong>{designation}{!designation.includes(company) && ` · ${company}`}</div>
        </figcaption>
      </figure>
    </>
  );
}
export default SectionWrapper(Feedbacks, "testimonials");
