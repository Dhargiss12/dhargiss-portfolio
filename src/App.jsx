
import { useEffect, useState } from "react";
import "./App.css";

import CinematicReveal from "./animations/CinematicReveal";
import SmoothScroll from "./animations/SmoothScroll";
import CursorSpotlight from "./animations/CursorSpotlight";

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  return (
    <>
      {/* <SmoothScroll /> */}
      <CursorSpotlight />

      <main className="cinematic-main">
        <Hero theme={theme} toggleTheme={toggleTheme} />

        <CinematicReveal delay={0.05}>
          <About />
        </CinematicReveal>

        <CinematicReveal delay={0.05}>
          <Skills />
        </CinematicReveal>

        <CinematicReveal delay={0.05}>
          <Projects />
        </CinematicReveal>

        <CinematicReveal delay={0.05}>
          <Achievements />
        </CinematicReveal>

        <CinematicReveal delay={0.05}>
          <Experience />
        </CinematicReveal>

        <CinematicReveal delay={0.05}>
          <Certifications />
        </CinematicReveal>

        <CinematicReveal delay={0.05}>
          <Contact />
        </CinematicReveal>
      </main>
    </>
  );
}

export default App;
