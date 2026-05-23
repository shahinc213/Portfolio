"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Activities.module.css';

const activities = [
  {
    num: "01",
    title: "UIU Finance Forum",
    role: "Co-Head of PR",
    type: "Extracurricular",
    desc: "Worked on promotional activities, communication strategies, outreach initiatives, and event-related coordination for club activities and programs.",
    accent: "#fa709a",
    accentAlt: "#fee140",
  },
  {
    num: "02",
    title: "UIU Computer Club",
    role: "General Member",
    type: "Extracurricular",
    desc: "Participated in technology-focused activities, collaborative learning initiatives, and technical engagement programs.",
    accent: "#38bdf8",
    accentAlt: "#818cf8",
  },
  {
    num: "03",
    title: "UIU App Forum",
    role: "General Member",
    type: "Extracurricular",
    desc: "Engaged in app-related activities, workshops, and community-based learning opportunities.",
    accent: "#a78bfa",
    accentAlt: "#38bdf8",
  },
  {
    num: "04",
    title: "Business Competition Group",
    role: "Member",
    type: "Extracurricular",
    desc: "Participated in business case competitions, entrepreneurship-related discussions, and collaborative strategic problem-solving activities.",
    accent: "#fbbf24",
    accentAlt: "#f97316",
  },
  {
    num: "05",
    title: "Social Work & Volunteer Events",
    role: "Coordinator",
    type: "Volunteering",
    desc: "Actively involved in volunteer and community-focused initiatives through collaborations with different NGOs, student groups, and social organizations. Participated in various social welfare activities supporting street animals, orphanages, old age homes, and underprivileged communities. Also contributed to organizing and volunteering in education-focused and community engagement events.",
    accent: "#34d399",
    accentAlt: "#06b6d4",
  },
];

export default function Activities() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section id="activities" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.subLabel}>06 &mdash; Activities &amp; Volunteering</p>
          <h2 className={styles.mainTitle}>BEYOND CODE</h2>
        </motion.div>

        <div className={styles.cardsList}>
          {activities.map((activity, idx) => {
            const isActive = activeIdx === idx;
            return (
              <motion.div
                key={idx}
                className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ '--accent': activity.accent, '--accent-alt': activity.accentAlt } as React.CSSProperties}
                onClick={() => setActiveIdx(prev => prev === idx ? null : idx)}
              >
                {/* Gradient border */}
                <div className={`${styles.glowBorder} ${isActive ? styles.glowBorderActive : ''}`} />
                {/* Ambient glow */}
                <div className={`${styles.cardGlow} ${isActive ? styles.cardGlowActive : ''}`} />

                <div className={styles.cardContent}>
                  <div className={styles.cardTop}>
                    {/* Ghost number — first grid column, can never overlap */}
                    <span className={styles.ghostNum} aria-hidden="true">{activity.num}</span>

                    <div className={styles.cardLeft}>
                      <span className={styles.typeBadge}>{activity.type}</span>
                      <h3 className={styles.orgName}>{activity.title}</h3>
                    </div>
                    <div className={styles.cardRight}>
                      <span className={styles.rolePill}>{activity.role}</span>
                      <motion.div
                        className={styles.expandBtn}
                        animate={{ rotate: isActive ? 45 : 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                      >+</motion.div>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className={styles.descPanel}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                      >
                        <div className={styles.descInner}>
                          <div className={styles.descLine} />
                          <p className={styles.descText}>{activity.desc}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
