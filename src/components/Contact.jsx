
import { motion } from "motion/react";
import {
  GitBranch,
  ArrowUpRight,
  Mail,
} from "lucide-react";

const contacts = [
  {
    name: "Email",
    detail: "dhargiss06@gmail.com",
    href: "mailto:dhargiss06@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    name: "GitHub",
    detail: "Explore my projects",
    href: "https://github.com/Dhargiss12",
    icon: GitBranch,
    external: true,
  },
  {
    name: "LinkedIn",
    detail: "Connect professionally",
    href: "https://www.linkedin.com/in/dhargiss/",
    icon: null,
    external: true,
  },
];

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-container">
        <div className="contact-layout">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="section-heading">
              Contact
              <br />
              <span className="accent-text">
                Build something meaningful.
              </span>
            </h2>

            <p className="contact-description">
              I'm interested in connecting with people working
              in cybersecurity, security engineering and
              technology. Feel free to explore my work or
              connect with me.
            </p>
          </motion.div>

          <div className="contact-links">
            {contacts.map((contact, index) => {
              const Icon = contact.icon;

              return (
                <motion.a
                  className="contact-link"
                  key={contact.name}
                  href={contact.href}
                  target={contact.external ? "_blank" : undefined}
                  rel={contact.external ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="contact-link-main">
                    {contact.name === "LinkedIn" ? (
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: "22px",
                        }}
                      >
                        in
                      </span>
                    ) : (
                      <Icon size={24} />
                    )}

                    <div>
                      <strong>{contact.name}</strong>
                      <span>{contact.detail}</span>
                    </div>
                  </div>

                  <ArrowUpRight size={20} />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
