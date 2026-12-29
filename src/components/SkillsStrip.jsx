import { motion, useReducedMotion } from "motion/react";

import {
  SiPython,
  SiLinux,
  SiWireshark,
  SiGit,
} from "react-icons/si";

import {
  Radar,
  ShieldCheck,
  Monitor,
  Database,
} from "lucide-react";

const skills = [
  { name: "Python", icon: SiPython },
  { name: "Linux", icon: SiLinux },
  { name: "Nmap", icon: Radar },
  { name: "Wireshark", icon: SiWireshark },
  { name: "Burp Suite", icon: ShieldCheck },
  { name: "Sysmon", icon: Monitor },
  { name: "SQL", icon: Database },
  { name: "Git", icon: SiGit },
];

function SkillsStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="skills-strip">
      <p className="skills-label">TECHNOLOGIES & TOOLS</p>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.div
              className="skill-item"
              key={skill.name}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              whileHover={reduceMotion ? undefined : { y: -5, scale: 1.06 }}
              title={skill.name}
            >
              <Icon size={20} />
              <span>{skill.name}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default SkillsStrip;