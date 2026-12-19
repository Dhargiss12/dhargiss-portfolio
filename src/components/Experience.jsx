
import { motion } from "motion/react";

import {
  BriefcaseBusiness,
  ShieldCheck,
  CalendarDays,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const activities = [
  "Practised cybersecurity exercises in an authorised lab environment.",
  "Performed network reconnaissance and footprinting using Nmap and Zenmap.",
  "Worked with Wireshark for network traffic analysis and SOC investigation exercises.",
  "Explored web security assessment workflows using Burp Suite.",
  "Used Kali Linux security tools and documented practical activities.",
];

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-heading">
            <span className="accent-text">Experience</span>
          </h2>

          <p className="section-description">
            Practical exposure through structured cybersecurity
            training and internship activities.
          </p>
        </div>

        <motion.article
          className="experience-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="experience-header">
            <div className="experience-company-icon">
              <BriefcaseBusiness size={24} />
            </div>

            <div>
              <h3>Cybersecurity Intern</h3>
              <p>Networkwalks Pvt. Ltd. · Remote</p>
            </div>
          </div>

          <div className="experience-meta">
            <span>
              <CalendarDays size={15} />
              Four-week internship
            </span>

            <span>
              <ShieldCheck size={15} />
              Project-based training
            </span>
          </div>

          <h4 className="experience-subheading">
            Practical exposure
          </h4>

          <ul className="experience-activities">
            {activities.map((activity) => (
              <li key={activity}>
                <CheckCircle2 size={17} />
                <span>{activity}</span>
              </li>
            ))}
          </ul>

          <a
            className="project-github-link"
            href="https://github.com/Dhargiss12/NETWORKWALKS-INTERNSHIP"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="github-mark">GH</span>
            View Internship Work on GitHub
            <ArrowUpRight size={16} />
          </a>
        </motion.article>
      </div>
    </section>
  );
}

export default Experience;
