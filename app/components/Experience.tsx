"use client";
import { motion, Variants } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import styles from './Experience.module.css';

export default function Experience() {
  const experiences = [
    {
      title: "Human Data Manager (HDM)",
      company: "micro1",
      date: "Feb 2026 – Present",
      description: "Working on semantic annotation pipelines focused on short-form video content and AI-generated caption refinement. Auditing model-generated descriptions, correcting hallucinations, improving annotation consistency, and maintaining high-quality labeling standards. Contributing to workflow coordination and documentation."
    },
    {
      title: "AI Training & Quality Specialist",
      company: "Invisible Technologies",
      date: "Jun 2022 – Present",
      description: "Evaluating AI-generated outputs for factual accuracy, coherence, safety, and instruction alignment in multilingual environments. Roles involve prompt refinement, annotation review, contributor mentoring, and quality assurance operations while collaborating to improve workflows."
    },
    {
      title: "Private Home Tutor",
      company: "Freelance",
      date: "Mar 2019 – Dec 2023",
      description: "Provided personalized tutoring support for students from kindergarten to high school level in subjects including English, ICT, and general studies, adapting approaches according to student learning styles."
    },
    {
      title: "Event Coordinator (Volunteer)",
      company: "Various Organizations",
      date: "Mar 2019 – Present",
      description: "Organized university and community events involving logistics management, scheduling, volunteer supervision, and communication coordination. Ensured smooth execution ranging from academic to community programs."
    },
    {
      title: "AI Apprentice",
      company: "Intelligent Machines Ltd",
      date: "Apr 2020 – Feb 2021",
      description: "Worked on computer vision datasets involving image labeling and bounding-box annotation. Later worked with speech datasets for ASR systems by segmenting, validating, and reviewing audio samples for accuracy."
    }
  ];

  const scrollVariant: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className={styles.experience} id="experience">
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <p className={styles.subLabel}>01 &mdash; Professional Journey</p>
          <h2 className={styles.mainTitle}>WORK EXPERIENCE</h2>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              className={styles.timelineItem}
              variants={scrollVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className={styles.iconBox}>
                <Briefcase size={20} />
              </div>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.jobTitle}>{exp.title}</h3>
                    <h4 className={styles.company}>{exp.company}</h4>
                  </div>
                  <span className={styles.date}>{exp.date}</span>
                </div>
                <p className={styles.description}>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
