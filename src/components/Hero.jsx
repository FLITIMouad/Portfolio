import { lazy, useState } from "react";
import { CV } from "@assets";
import { contactInfo } from "@constants";
import Icon from "./Icon";
import Scene from "./Scene";

const Workstation = lazy(() => import("./canvas/Computers"));

export function SocialLinks() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href={contactInfo.github} target="_blank" rel="noreferrer"><Icon name="github" size={22}/></a>
      <a aria-label="LinkedIn" href={contactInfo.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={21}/></a>
      <a aria-label="Email Mouad" href={`mailto:${contactInfo.email}`}><Icon name="mail" size={23}/></a>
    </div>
  );
}

function Waves() {
  return (
    <svg className="waves" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wave" x1="0" x2="1">
          <stop stopColor="#7043df" stopOpacity="0"/>
          <stop offset=".54" stopColor="#8960ff" stopOpacity=".4"/>
          <stop offset="1" stopColor="#a07aff" stopOpacity=".8"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#wave)" strokeWidth=".85">
        {Array.from({ length: 44 }, (_, i) =>
          <path key={i} d={`M210 ${760+i*6} C710 ${790-i*10} ${835+i*5} ${320+i*14} 1160 ${270+i*6} S1480 ${-150+i*13} 1560 28`}/>
        )}
      </g>
    </svg>
  );
}

export default function Hero() {
  const [enabled, setEnabled] = useState(!navigator.connection?.saveData);
  const fallback = <div className="hero-code" aria-hidden="true"><span>&lt;</span>MF<span> /&gt;</span></div>;
  return (
    <section className="hero" id="home">
      <Waves />
      <div className="wrap hero-grid">
        <div className="intro">
          <p className="eyebrow">Hello, I’m</p>
          <h1>Mouad <span>Fliti</span></h1>
          <h2>{contactInfo.title}<br/><span>{contactInfo.focus}</span></h2>
          <p className="pitch">I build banking applications and developer tools, including a Visual Studio extension that uses AI to draft C# unit tests.</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View projects <Icon name="arrow" size={18}/></a>
            <a className="btn" href={CV} download="Mouad-Fliti-CV.pdf"><Icon name="download" size={18}/>Download CV</a>
          </div>
          <div className="byline">
            <SocialLinks/>
            <span className="location"><Icon name="pin" size={16}/>{contactInfo.location}</span>
          </div>
        </div>
        <div className="workstation">
          {enabled ? (
            <Scene fallback={fallback}><Workstation /></Scene>
          ) : <button className="btn" onClick={() => setEnabled(true)}>Load 3D workstation</button>}
        </div>
      </div>
      <a className="scroll-link" href="#projects" aria-label="Scroll to projects"><Icon name="down" size={18}/></a>
    </section>
  );
}
