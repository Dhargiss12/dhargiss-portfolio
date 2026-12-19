
import { motion } from "motion/react";

import {
  Award,
  Network,
  Database,
  Code2,
  ArrowUpRight,
} from "lucide-react";

const certifications = [
  {
    title: "Networking Basics",
    issuer: "Cisco",
    category: "Networking",
    icon: Network,
    link: "https://www.netacad.com/certificates/?issuanceId=a5982811-8385-4850-8e13-0b0945913bfc",
  },
  {
    title: "MongoDB Credential",
    issuer: "MongoDB",
    category: "Database",
    icon: Database,
    link: "https://www.credly.com/users/dhargiss",
  },
  {
    title: "Data Warehousing Badge 1",
    issuer: "Snowflake",
    category: "Data",
    icon: Award,
    link: "https://drive.google.com/file/d/1dnlVFIxlC99rIXoWm1Nou5FqzkTF8Haf/view?usp=sharing",
  },
  {
    title: "Data Engineering Badge 5",
    issuer: "Snowflake",
    category: "Data Engineering",
    icon: Code2,
    link: "https://drive.google.com/file/d/1IqvRZK0IJZX1zMNiqrMWoLXTpvH5aZ5l/view?usp=sharing",
  },
];

function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-heading">
            Certifications &{" "}
            <span className="accent-text">Credentials.</span>
          </h2>

          <p className="section-description">
            Professional credentials, technical badges and
            continuous learning achievements.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((certification, index) => {
            const Icon = certification.icon;

            return (
              <motion.article
                className="certification-card"
                key={certification.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <Icon size={27} />

                <h3>{certification.title}</h3>

                <p>{certification.issuer}</p>

                <span className="certification-category">
                  {certification.category}
                </span>

                <a
                  className="credential-link"
                  href={certification.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Credential
                  <ArrowUpRight size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
