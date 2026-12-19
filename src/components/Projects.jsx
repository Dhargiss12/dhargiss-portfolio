
import { motion } from "motion/react";

import {
  Activity,
  Monitor,
  Sprout,
  ArrowUpRight,
} from "lucide-react";
const projects = [
  {
    name: "TraceMind",
    category: "Security Monitoring",
    status: "In Progress",
    description:
      "A Python-based security monitoring project designed to identify suspicious activity through failed login attempts and rapid file-access patterns.",
    contribution:
      "Developing detection logic and evaluating its behaviour using test event data.",
    technologies: ["Python", "FastAPI", "Pandas", "Detection Logic"],
    icon: Activity,
    github: null,
  },
  {
    name: "Home SOC Lab",
    category: "Blue Team / SOC",
    status: "Completed",
    description:
      "A home security lab built to practise endpoint monitoring, event investigation and network analysis using Windows and Kali Linux virtual machines.",
    contribution:
      "Configured a Windows endpoint with Sysmon and used Kali Linux as the analyst environment.",
    technologies: ["Sysmon", "Windows", "Kali Linux", "VirtualBox"],
    icon: Monitor,
    github: "https://github.com/Dhargiss12/HOME-SOC-LAB",
  },
  {
    name: "Freshlink-AI",
    category: "Hackathon Project",
    status: "Completed",
    description:
      "An AI-assisted platform concept designed to help farmers connect with customers and support direct selling.",
    contribution:
      "Contributed to technical prompting, UI development support and deployment.",
    technologies: ["AI-Assisted Development", "Web UI", "Deployment"],
    icon: Sprout,
    github: "https://github.com/Dhargiss12/Freshlink-AI",
  },
];

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-container">
        <div className="section-header">
          <p className="section-kicker">01 / SELECTED WORK</p>

          <div className="section-header-row">
            <h2 className="section-heading">
              Projects & <span className="accent-text">Experiments.</span>
            </h2>

            <span className="section-number">01 — 03</span>
          </div>

          <p className="section-description">
            Practical work, experiments and projects that
            reflect my learning journey in technology and
            cybersecurity.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="project-card-top">
                  <div className="project-icon">
                    <Icon size={24} />
                  </div>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-contribution">
                  <strong>My contribution: </strong>
                  {project.contribution}
                </div>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {project.github && (
                  <a
                    className="project-github-link"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="github-mark">GH</span>
                    View on GitHub
                    <ArrowUpRight size={16} />
                  </a>
                )}

                {!project.github && (
                  <span className="project-repo-pending">
                    Repository coming soon
                  </span>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
