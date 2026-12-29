import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  DraftingCompass,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

const milestones = [
  {
    chapter: "01 / EDUCATION",
    title: "B.Tech",
    icon: GraduationCap,
    degree: {
      program: "Computer Science & Engineering",
      specialization: "Cyber Security",
      college: "Periyar Maniammai Institute of Science & Technology (PMIST).",
    },
  },
  {
    chapter: "02 / IPT",
    year: "2025",
    title: "Hardware Reverse Engineering",
    icon: DraftingCompass,
    descriptions: [
      "Worked on reverse engineering hardware components using CATIA software.",
      "Designed an E-Connector project, gaining practical exposure to hardware modelling and engineering design.",
    ],
    technologies: ["CATIA", "Hardware Design", "Reverse Engineering"],
    visual: "cad",
  },
  {
    chapter: "03 / INDUSTRY EXPERIENCE",
    title: "Cybersecurity Intern",
    icon: ShieldCheck,
    organization: "Networkwalks Pvt. Ltd.",
    descriptions: [
      "Hands-on cybersecurity training and authorized security lab exercises.",
    ],
    details: ["Four-week internship", "Project-based training", "Remote"],
    activities: [
      "Practised cybersecurity exercises in an authorised lab environment.",
      "Performed network reconnaissance and footprinting using Nmap and Zenmap.",
      "Worked with Wireshark for network traffic analysis and SOC investigation exercises.",
      "Explored web security assessment workflows using Burp Suite.",
      "Used Kali Linux security tools and documented practical activities.",
    ],
    link: "https://github.com/Dhargiss12/NETWORKWALKS-INTERNSHIP",
    linkLabel: "View internship work on GitHub",
  },
  {
    chapter: "04 / CURRENT RESEARCH",
    title: "Currently Researching",
    icon: BookOpen,
    focus: "Security Engineering & Application Security.",
    descriptions: [
      "Exploring security concepts, investigating vulnerabilities and building practical security projects.",
    ],
    ongoing: true,
  },
];

function CadHardwareVisual({ parallaxY, reduceMotion }) {
  return (
    <motion.div
      className="journey-cad-visual"
      role="img"
      aria-label="Abstract CAD-inspired line drawing for the E-Connector project"
      style={{ y: reduceMotion ? 0 : parallaxY }}
    >
      <div className="journey-cad-grid" aria-hidden="true" />
      <div className="journey-cad-meta" aria-hidden="true">
        <span>CATIA / IPT</span>
        <span>2025</span>
      </div>
      <svg
        className="journey-cad-drawing"
        viewBox="0 0 240 180"
        fill="none"
        aria-hidden="true"
      >
        <path d="M58 62 120 31l62 31-62 32-62-32Z" />
        <path d="M58 62v56l62 32v-56L58 62Z" />
        <path d="M182 62v56l-62 32v-56l62-32Z" />
        <path d="m76 72 44-22 44 22-44 22-44-22Z" />
        <path d="M76 72v34l44 23v-35L76 72Z" />
        <path d="M164 72v34l-44 23v-35l44-22Z" />
        <path d="M94 111v22m14-15v22m24-22v22m14-29v22" />
        <path d="M43 54 120 15l77 39m-77 120 77-39" strokeDasharray="3 5" />
        <circle cx="120" cy="31" r="3" />
        <circle cx="58" cy="62" r="3" />
        <circle cx="182" cy="62" r="3" />
      </svg>
      <p className="journey-cad-caption">E-Connector · CAD study</p>
    </motion.div>
  );
}

function JourneyMilestone({
  milestone,
  index,
  reduceMotion,
  parallaxY,
}) {
  const milestoneRef = useRef(null);
  const isInView = useInView(milestoneRef, {
    once: true,
    margin: "0px 0px -14% 0px",
  });
  const isVisible = reduceMotion || isInView;
  const Icon = milestone.icon;
  const words = milestone.title.split(" ");
  const tiltX = useSpring(useMotionValue(0), {
    stiffness: 95,
    damping: 22,
  });
  const tiltY = useSpring(useMotionValue(0), {
    stiffness: 95,
    damping: 22,
  });

  const textTransition = (delay) =>
    reduceMotion
      ? { duration: 0 }
      : {
          type: "spring",
          stiffness: 110,
          damping: 26,
          delay: index * 0.04 + delay,
        };

  const moveCard = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    tiltX.set((0.5 - y) * 2.2);
    tiltY.set((x - 0.5) * 2.2);
  };

  const resetCard = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.li
      ref={milestoneRef}
      className={`journey-item journey-item--${index % 2 === 0 ? "left" : "right"}${isVisible ? " is-active" : ""}${milestone.visual ? " journey-item--hardware" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 92,
              damping: 24,
              mass: 0.8,
              delay: index * 0.04,
            }
      }
    >
      <div className="journey-marker" aria-hidden="true">
        <span>
          <Icon size={19} strokeWidth={1.6} />
        </span>
      </div>

      {milestone.visual === "cad" && (
        <CadHardwareVisual
          parallaxY={parallaxY}
          reduceMotion={reduceMotion}
        />
      )}

      <motion.article
        className="journey-copy"
        style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000 }}
        onPointerMove={moveCard}
        onPointerLeave={resetCard}
      >
        <div className="journey-chapter-row">
          <motion.p
            className="journey-chapter"
            initial={reduceMotion ? false : { opacity: 0, x: -8 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={textTransition(0)}
          >
            {milestone.chapter}
          </motion.p>
          {milestone.year && (
            <motion.span
              className="journey-year"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={textTransition(0.06)}
            >
              {milestone.year}
            </motion.span>
          )}
        </div>

        <div className="journey-title-row">
          <h3 className="journey-title" aria-label={milestone.title}>
            {words.map((word, wordIndex) => (
              <motion.span
                className="journey-title-word"
                key={`${word}-${wordIndex}`}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={
                  isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                }
                transition={textTransition(0.04 + wordIndex * 0.035)}
              >
                {word}
                {wordIndex < words.length - 1 ? "\u00a0" : ""}
              </motion.span>
            ))}
          </h3>
          {milestone.ongoing && (
            <span className="journey-status">
              <span className="status-dot" />
              Ongoing
            </span>
          )}
        </div>

        {milestone.degree && (
          <div className="journey-degree">
            <motion.p
              className="journey-degree-program"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={
                isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={textTransition(0.13)}
            >
              {milestone.degree.program}
            </motion.p>
            <motion.p
              className="journey-degree-specialization"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={
                isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={textTransition(0.2)}
            >
              {milestone.degree.specialization}
            </motion.p>
            <motion.p
              className="journey-college"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={
                isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={textTransition(0.27)}
            >
              {milestone.degree.college}
            </motion.p>
          </div>
        )}

        {milestone.organization && (
          <motion.p
            className="journey-organization"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={textTransition(0.13)}
          >
            {milestone.organization}
          </motion.p>
        )}

        {milestone.focus && (
          <motion.p
            className="journey-focus"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={textTransition(0.13)}
          >
            {milestone.focus}
          </motion.p>
        )}

        {(milestone.descriptions ?? []).map((description, descriptionIndex) => (
          <motion.p
            className="journey-description"
            key={description}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={textTransition(0.22 + descriptionIndex * 0.08)}
          >
            {description}
          </motion.p>
        ))}

        {milestone.details && (
          <div className="journey-details">
            {milestone.details.map((detail) => (
              <span key={detail}>{detail}</span>
            ))}
          </div>
        )}

        {milestone.technologies && (
          <div className="journey-technology-group">
            <span className="journey-technology-label">Technologies</span>
            <div className="journey-details journey-technologies">
              {milestone.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        )}

        {milestone.activities && (
          <ul className="journey-activities">
            {milestone.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        )}

        {milestone.link && (
          <a
            className="journey-link"
            href={milestone.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {milestone.linkLabel}
            <ArrowUpRight size={16} />
          </a>
        )}
      </motion.article>
    </motion.li>
  );
}

function Experience() {
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 75%"],
  });
  const springProgress = useSpring(scrollYProgress, {
    stiffness: reduceMotion ? 10000 : 90,
    damping: reduceMotion ? 200 : 28,
    restDelta: 0.001,
  });
  const lineOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.7, 1],
    [0.25, 0.7, 0.95, 1]
  );
  const travellingLightY = useTransform(
    springProgress,
    (progress) => `${progress * 100}%`
  );
  const hardwareParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [12, -12]
  );

  return (
    <section className="section journey-section" id="experience">
      <div className="section-container">
        <header className="section-header journey-header">
          <p className="section-kicker">THE JOURNEY / IN PROGRESS</p>
          <h2 className="section-heading">An engineer in the making.</h2>
          <p className="section-description">
            A growing practice shaped by study, hands-on security work and
            independent engineering.
          </p>
        </header>

        <div className="journey-timeline" ref={timelineRef}>
          <div className="journey-rail" aria-hidden="true">
            <motion.div
              className="journey-rail-progress"
              style={{
                scaleY: reduceMotion ? 1 : springProgress,
                opacity: reduceMotion ? 0.7 : lineOpacity,
              }}
            />
            <motion.span
              className="journey-rail-light"
              style={{
                top: reduceMotion ? "0%" : travellingLightY,
                opacity: reduceMotion ? 0 : lineOpacity,
              }}
            />
          </div>

          <ol className="journey-list" aria-label="Engineering journey milestones">
            {milestones.map((milestone, index) => (
              <JourneyMilestone
                key={milestone.chapter}
                milestone={milestone}
                index={index}
                reduceMotion={reduceMotion}
                parallaxY={hardwareParallaxY}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Experience;
