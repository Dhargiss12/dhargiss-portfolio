
import { motion, useReducedMotion } from "motion/react";

function CinematicReveal({
  children,
  delay = 0,
  className = "",
  hero = false,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`cinematic-reveal ${className}`}
      initial={
        reduceMotion || hero
          ? false
          : { opacity: 0, y: 35, filter: "blur(6px)" }
      }
      whileInView={
        hero || reduceMotion
          ? undefined
          : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default CinematicReveal;
