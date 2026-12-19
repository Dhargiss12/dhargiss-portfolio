import { motion } from "motion/react";

import {
  GraduationCap,
  ShieldCheck,
  Cloud,
  Code2,
} from "lucide-react";

function About() {
  const details = [
    {
      icon: GraduationCap,
      label: "EDUCATION",
      value: "B.Tech CSE – Cyber Security",
    },
    {
      icon: ShieldCheck,
      label: "CAREER GOAL",
      value: "Security Engineer",
    },
    {
      icon: Cloud,
      label: "INTEREST",
      value: "Cloud Security",
    },
    {
      icon: Code2,
      label: "APPROACH",
      value: "Learn · Build · Improve",
    },
  ];

  return (
    <section className="section" id="about">
      <div className="section-container">
        <div className="about-layout">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
           <h2 className="section-heading">ABOUT ME</h2>

         
              <br />
              <span className="accent-text">
                Security defines my direction.
              </span>
            

            <p>
              I'm a Computer Science and Engineering student
              specialising in Cyber Security, with a growing
              interest in understanding how systems work,
              where they become vulnerable, and how they can
              be made more secure.
            </p>

            <p>
              My learning journey combines hands-on security
              labs, networking fundamentals, Python programming
              and practical projects. I believe in building a
              strong foundation through experimentation,
              problem-solving and continuous improvement.
            </p>

            <p>
              I'm particularly interested in Security
              Engineering, Application Security and Cloud
              Security, and I'm working towards becoming an
              industry-ready security professional.
            </p>

            <div className="about-details">
              {details.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div className="about-detail" key={detail.label}>
                    <Icon size={21} />

                    <div>
                      <span>{detail.label}</span>
                      <strong>{detail.value}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="about-card">
              <ShieldCheck size={45} strokeWidth={1.3} />

              <h3>Learn with purpose.</h3>

              <p>
                Explore technology, understand security
                challenges, build practical skills and keep
                improving.
              </p>

              <div className="project-tags">
                <span>SECURITY</span>
                <span>ENGINEERING</span>
                <span>CONTINUOUS LEARNING</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;