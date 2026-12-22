import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "@constants";
import Icon from "./Icon";

export default function Navbar({ openModal }) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("");
  const menu = useRef(null);
  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id));
    const update = () => {
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= 130).pop();
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "contact" : current?.id || "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="topbar" onKeyDown={e => {
      if (e.key === "Escape" && expanded) {
        setExpanded(false);
        menu.current.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
    }}>
      <div className="wrap nav-row">
        <a className="brand" href="#home" onClick={() => setExpanded(false)}>
          <img width="40" height="34" src="/monogram.svg" alt="" />Mouad Fliti
        </a>
        <button ref={menu} className="menu-switch" aria-label="Toggle navigation" aria-expanded={expanded} aria-controls="sections" onClick={() => setExpanded(!expanded)}>
          <Icon name={expanded ? "close" : "menu"} size={24}/>
        </button>
        <nav id="sections" aria-label="Main" className={expanded ? "expanded" : ""}>
          {navLinks.map(({ id, title }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setExpanded(false)}>{title}</a>
          ))}
        </nav>
        <button className="terminal-link desktop-terminal" onClick={openModal}><Icon name="terminal"/>Terminal</button>
        <Link className="terminal-link mobile-terminal" to="/terminal"><Icon name="terminal"/>Terminal</Link>
      </div>
    </header>
  );
}
