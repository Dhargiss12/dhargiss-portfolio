import { motion, useReducedMotion } from "motion/react";

const aboutLines = [
  "I'm a cybersecurity student passionate about understanding and securing digital systems.",
  "I enjoy building security projects and exploring real-world vulnerabilities.",
  "My interests span application security, detection engineering and cloud security.",
  "Currently learning, building and researching ways to make technology more secure.",
];

const aboutHeading = Array.from("ABOUT ME");

function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section about-story" id="about" aria-label="About">
      <div className="section-container">
        <div className="about-story-grid">
          <motion.h2
            className="about-story-heading"
            aria-label="ABOUT ME"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 110, damping: 24 }
            }
          >
            {aboutHeading.map((character, index) => (
              <motion.span
                key={`${character}-${index}`}
                className="about-heading-character"
                aria-hidden="true"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 140,
                        damping: 25,
                        delay: index * 0.035,
                      }
                }
              >
                {character === " " ? "\u00a0" : character}
              </motion.span>
            ))}
          </motion.h2>

          <div className="about-story-copy">
            {aboutLines.map((line, index) => (
              <motion.p
                key={line}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 100,
                        damping: 24,
                        delay: index * 0.07,
                      }
                }
              >
                {line}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
