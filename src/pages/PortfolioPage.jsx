import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Works from "../components/Works";
import Experience from "../components/Experience";
import Tech from "../components/Tech";
import About from "../components/About";
import Credentials from "../components/Credentials";
import Feedbacks from "../components/Feedbacks";
import LinkedInHighlights from "../components/LinkedInHighlights";
import Contact from "../components/Contact";

const Terminal = lazy(() => import("../components/Terminal"));

export default function PortfolioPage() {
  const [terminal, setTerminal] = useState(false);
  const close = () => setTerminal(false);
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Navbar openModal={() => setTerminal(true)} />
      <main>
        <Hero />
        <Works />
        <Experience />
        <Tech />
        <About />
        <Credentials />
        <Feedbacks />
        <LinkedInHighlights />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Mouad Fliti</span>
        <a href="#home">Back to top ↑</a>
      </footer>
      {terminal && (
        <Suspense fallback={<p role="status" className="fixed bottom-4 right-4">Opening terminal…</p>}>
          <Terminal onClose={close} />
        </Suspense>
      )}
    </>
  );
}
