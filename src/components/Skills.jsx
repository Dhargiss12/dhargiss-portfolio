import { motion } from "motion/react";

const categories = [
  {
    title: "Cybersecurity",
    skills: [
      "Security Fundamentals",
      "Vulnerability Assessment",
      "OWASP Top 10",
      "Web Security Testing",
      "Security Monitoring",
    ],
  },
  {
    title: "Networking",
    skills: [
      "TCP/IP",
      "DNS",
      "HTTP / HTTPS",
      "Network Scanning",
      "Wireshark",
      "Nmap",
    ],
  },
  {
    title: "Programming",
    skills: [
      "Python",
      "SQL",
      "C",
      "Bash",
      "Python Automation",
    ],
  },
  {
    title: "Systems & Tools",
    skills: [
      "Linux",
      "Kali Linux",
      "Windows",
      "Sysmon",
      "Burp Suite",
      "VirtualBox",
    ],
  },
  {
    title: "Cloud & Platforms",
    skills: [
      "AWS Fundamentals",
      "Cloud Security Concepts",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Data & Development",
    skills: [
      "FastAPI",
      "Pandas",
      "MongoDB Fundamentals",
      "Data Analysis",
    ],
  },
];

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-container">
        <div className="section-header">
          

          <h2 className="section-heading">
            Skills & <span className="accent-text">Technologies.</span>
          </h2>

          <p className="section-description">
            Technologies, tools and concepts I have explored
            through coursework, practical labs and projects.
          </p>
        </div>

        <div className="skills-categories">
          {categories.map((category, index) => (
            <motion.div
              className="skills-category"
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
              }}
            >
              <h3>{category.title}</h3>

              <div className="skills-list">
                {category.skills.map((skill) => (
                  <span className="skills-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;