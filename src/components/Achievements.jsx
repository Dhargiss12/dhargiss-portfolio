
import { motion } from "motion/react";
import { Trophy, Flag, ArrowUpRight, BookOpen } from "lucide-react";

const ctfs = [
  {
    number: "01",
    name: "Obsidian CTF",
    credential:
      "https://unstop.com/certificate-preview/112ee4c0-d5ea-4fdb-97f2-b01c2ad3641f?utm_campaign=",
    writeup:
      "https://github.com/Dhargiss12/CTF_writeups-/blob/main/OBSISIDIAN%20CTF/Readme.md",
  },
  {
    number: "02",
    name: "Rift CTF",
    credential:
      "https://unstop.com/certificate-preview/e6a30a10-3c23-4520-8fcb-0d95441a5b8b?utm_campaign=site-emails",
    writeup: null,
  },
  {
    number: "03",
    name: "NIET CTF",
    credential:
      "https://drive.google.com/file/d/15js0NLjgvxDKb4ObfznXe1Bqk9Qfsc9u/view",
    writeup:
      "https://github.com/Dhargiss12/CTF_writeups-/tree/main/NIET-CTF-2026",
  },
];

function Achievements() {
  return (
    <section className="section achievements-section" id="achievements">
      <div className="section-header">
        <div>
          <span className="section-number">04 / RECOGNITION</span>
          <h2>Achievements</h2>
        </div>
      </div>

      <div className="achievements-grid">
        <motion.article
          className="achievement-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="achievement-top">
            <span>01</span>
            <Trophy size={25} />
          </div>

          <span className="achievement-category">HACKATHON</span>
          <h3>Freshlink-AI</h3>
          <h4>3rd Prize — Team Achievement</h4>

          <p>
            Collaborated on an AI-assisted platform connecting
            farmers with customers. Contributed through technical
            prompting, AI-assisted UI development, implementation
            support, and deployment.
          </p>

          <a
            href="https://drive.google.com/file/d/18G1dsYnYKQ3jeQVUFwSDV0O6ES9pO6B1/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="achievement-link"
          >
            View Achievement <ArrowUpRight size={16} />
          </a>
        </motion.article>
      </div>

      <div className="section-header ctf-heading">
        <div>
          <span className="section-number">05 / COMPETITIONS</span>
          <h2>Capture The Flags</h2>
          <p>Hands-on cybersecurity challenges and competitions.</p>
        </div>
      </div>

      <div className="achievements-grid">
        {ctfs.map((ctf, index) => (
          <motion.article
            className="achievement-card"
            key={ctf.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
          >
            <div className="achievement-top">
              <span>{ctf.number}</span>
              <Flag size={25} />
            </div>

            <span className="achievement-category">CTF COMPETITION</span>
            <h3>{ctf.name}</h3>
            <p>Cybersecurity challenge participation.</p>

            <div className="achievement-actions">
              <a
                href={ctf.credential}
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-link"
              >
                View Credential <ArrowUpRight size={16} />
              </a>

              {ctf.writeup && (
                <a
                  href={ctf.writeup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="achievement-link"
                >
                  View Writeup <BookOpen size={16} />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
