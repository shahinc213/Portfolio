"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import styles from './Education.module.css';

const education = [
  {
    index: "01",
    degree: "BSc. Computer Science & Engineering",
    institution: "United International University (UIU)",
    period: "2022 — Present",
    status: "Ongoing",
    desc: "Focused on software engineering, system design, programming, databases, analytical reasoning, and modern computing technologies.",
    tags: ["Software Engineering", "AI / ML", "System Design", "Databases"],
    color: "#22d3ee",
  },
  {
    index: "02",
    degree: "O'Levels & A'Levels",
    institution: "Methodist English Medium School",
    period: "2017 — 2019",
    status: "Completed",
    desc: "Built strong foundations in mathematics, analytical thinking, communication, and problem solving alongside involvement in academic and co-curricular activities.",
    tags: ["Mathematics", "Sciences", "Communication", "Co-Curricular"],
    color: "#a78bfa",
  },
];

export default function Education() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="education" className={styles.section}>
      <div className={styles.container}>

        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.subLabel}>07 &mdash; Academic Background</p>
          <h2 className={styles.mainTitle}>EDUCATION</h2>
        </motion.div>

        {/* Column labels */}
        <div className={styles.colLabels}>
          <span>No.</span>
          <span>Degree</span>
          <span>Institution</span>
          <span>Period</span>
          <span></span>
        </div>

        <div className={styles.rows}>
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              className={`${styles.row} ${active === idx ? styles.rowActive : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              style={{ '--color': edu.color } as React.CSSProperties}
              onMouseEnter={() => setActive(idx)}
              onMouseLeave={() => setActive(null)}
            >
              {/* Hover accent left bar */}
              <div className={styles.accentBar} />

              {/* Row content */}
              <div className={styles.rowGrid}>
                {/* Index */}
                <span className={styles.rowIndex}>{edu.index}</span>

                {/* Degree + expandable desc */}
                <div className={styles.degreeCol}>
                  <span className={styles.degreeText}>{edu.degree}</span>
                  <motion.div
                    className={styles.expandedDesc}
                    initial={false}
                    animate={{
                      height: active === idx ? 'auto' : 0,
                      opacity: active === idx ? 1 : 0,
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className={styles.descText}>{edu.desc}</p>
                    <div className={styles.tags}>
                      {edu.tags.map((t, i) => (
                        <span key={i} className={styles.tag}>{t}</span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Institution */}
                <span className={styles.institutionText}>{edu.institution}</span>

                {/* Period + status */}
                <div className={styles.periodCol}>
                  <span className={styles.periodText}>{edu.period}</span>
                  <span className={styles.statusPill}>{edu.status}</span>
                </div>

                {/* Arrow */}
                <span className={styles.arrow}>
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
