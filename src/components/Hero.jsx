
import { motion } from "motion/react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import SkillsStrip from "./SkillsStrip";

function Hero({ theme, toggleTheme }) {
  const isDark = theme === "dark";

  return (
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="hero-grid" />

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? "day" : "night"} mode`}
        title={`Switch to ${isDark ? "day" : "night"} mode`}
      >
        {isDark ? <Moon size={19} /> : <Sun size={19} />}
        <span>{isDark ? "Night mode" : "Day mode"}</span>
        <span className="theme-switch-track">
          <span className="theme-switch-thumb" />
        </span>
      </button>

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="hero-status">
            <span className="status-dot" />
            CYBERSECURITY STUDENT
          </div>

          <h1 className="hero-name">
            DHARGISS V
          </h1>

          <h2 className="hero-role">
            Aspiring Security Engineer
          </h2>

          <p className="hero-description">
            I explore cybersecurity through hands-on projects,
            security labs and continuous learning. My interests
            include security engineering, application security
            and cloud security.
          </p>

          <SkillsStrip />

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="btn-secondary">
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Dhargiss12"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/dhargiss/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="hologram-glow" />

          <div className="hologram-frame">
            <img
              src="/images/cybersecurity-hologram.png"
              alt="Holographic cybersecurity shield and digital security interface"
              className="hologram-image"
            />
          </div>

          <div className="hologram-caption">
            <span className="status-dot" />
            SECURITY • TECHNOLOGY • INNOVATION
          </div>
        </motion.div>
      </div>

     
    </section>
  );
}

export default Hero;
