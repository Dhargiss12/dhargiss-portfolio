
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SkillsStrip from "./SkillsStrip";

function Hero() {
  const reduceMotion = useReducedMotion();
  const imageX = useSpring(useMotionValue(0), {
    stiffness: 65,
    damping: 20,
  });
  const imageY = useSpring(useMotionValue(0), {
    stiffness: 65,
    damping: 20,
  });

  const moveImage = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    imageX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 12);
    imageY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 10);
  };

  const resetImage = () => {
    imageX.set(0);
    imageY.set(0);
  };

  return (
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="hero-grid" />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9 }}
        >
          <div className="hero-status">
            <span className="status-dot" />
            DHARGISS V. <span className="hero-status-divider">/</span> CYBERSECURITY STUDENT
          </div>

          <h1 className="hero-name">
            Security,
            <em>by design.</em>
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
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: 0.3 }}
          onPointerMove={moveImage}
          onPointerLeave={resetImage}
        >
          <div className="hologram-glow" />

          <motion.div
            className="hologram-frame"
            style={{ x: imageX, y: imageY }}
          >
            <img
              src="/images/cybersecurity-hologram.png"
              alt="Holographic cybersecurity shield and digital security interface"
              className="hologram-image"
            />
          </motion.div>

          <div className="hologram-caption">
            <span className="status-dot" />
            SECURITY • TECHNOLOGY • INNOVATION
          </div>
        </motion.div>
      </div>

      <a className="hero-scroll-link" href="#about">
        <span>Explore the portfolio</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Hero;
