import { useEffect, useId, useRef, useState } from "react";
import { contactInfo } from "@constants";
import { linkedInPosts } from "../constants/linkedin";
import { SectionWrapper } from "@hooks";
import Icon from "./Icon";

function ThreadArt() {
  return (
    <svg className="thread-art" aria-hidden="true" viewBox="0 0 450 210" fill="none">
      {["#b494ff", "#61e1c5", "#ffba76"].map((color, i) => (
        <g key={color} stroke={color} strokeWidth="2" transform={`translate(0 ${(i - 1) * 58})`}>
          <text x="15" y="110" stroke="none" fill={color} fontSize="14">T{i + 1}</text>
          <circle cx="53" cy="105" r="5" fill="#14132a" />
          <path d={`M58 105 H100 l36 ${(1 - i) * 34} H180`} />
        </g>
      ))}
      <path d="M225 33v144M203 33v144M247 33v144M280 105h153" stroke="#9583db" strokeWidth="2"/>
      <rect x="167" y="47" width="116" height="116" rx="18" stroke="#bca7ff" fill="#32255d"/>
      <rect x="177" y="57" width="96" height="96" rx="12" stroke="#7b61c9" fill="#17132d"/>
      <text x="225" y="112" textAnchor="middle" fill="#e1d8ff" fontSize="23">CPU</text>
      {["#b494ff", "#61e1c5", "#ffba76", "#b494ff"].map((color, i) => (
        <rect key={i} x={300 + i * 35} y="93" width="27" height="24" rx="4" fill={color}/>
      ))}
    </svg>
  );
}

function Walkthrough({ example }) {
  const [step, setStep] = useState(0);
  const current = example.steps[step];
  return (
    <figure className="code-example post-example">
      <div role="group" aria-label={example.title}>
        {example.steps.map(({ label }, index) => (
          <button key={label} aria-pressed={step === index} onClick={() => setStep(index)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p><Icon name="code" size={16}/>{current.title}</p>
        <div>{current.text}</div>
      </div>
    </figure>
  );
}

function Highlight({ post }) {
  const { url, title, summary, tags, date, article, artwork, preview } = typeof post === "string" ? { url: post } : post;
  const previewId = useId();
  const previewPanel = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const label = title || "LinkedIn post by Mouad Fliti";

  useEffect(() => {
    if (expanded) previewPanel.current.scrollIntoView({ block: "nearest" });
  }, [expanded]);

  return (
    <article className={artwork === "threads" ? "showcase highlight" : "showcase highlight compact"}>
      <div>
        {date && <time className="project-type" dateTime={date}>
          {new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
        </time>}
        <h3>{label}</h3>
        {summary && <p>{summary}</p>}
        {tags && <ul className="project-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
        <div className="post-actions">
          {preview && <button className="btn primary" aria-expanded={expanded} aria-controls={previewId}
            onClick={() => setExpanded(!expanded)}>
            {expanded ? "Close preview" : "Read preview"} <Icon name="down" size={16}/>
          </button>}
          <a href={article || url} target="_blank" rel="noreferrer">
            {article ? "Full article on LinkedIn" : "View on LinkedIn"} <Icon name="external" size={15}/>
          </a>
        </div>
      </div>
      {artwork === "threads" && <ThreadArt/>}
      {preview && <div ref={previewPanel} id={previewId} className="post-preview" hidden={!expanded}>
        <div>
          <h4>{preview.title}</h4>
          {preview.paragraphs.map(text => <p key={text}>{text}</p>)}
        </div>
        {preview.example && <Walkthrough example={preview.example}/>}
      </div>}
    </article>
  );
}

function LinkedInHighlights() {
  return (
    <>
      <p className="eyebrow">Writing</p>
      <div className="projects-heading">
        <h2>Engineering notes</h2>
        <a href={contactInfo.linkedin} target="_blank" rel="noreferrer">
          <Icon name="linkedin" size={18}/> Follow me on LinkedIn <Icon name="external" size={16}/>
        </a>
      </div>
      {linkedInPosts.map(post => <Highlight key={post.url || post} post={post}/>)}
    </>
  );
}

export default SectionWrapper(LinkedInHighlights, "linkedin");
