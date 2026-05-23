"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';
import styles from './About.module.css';

const SpinningCompass = () => (
  <div className={styles.compassContainer}>
    <svg width="100%" height="100%" viewBox="0 0 100 100" className={styles.compassSvg}>
      <circle cx="50" cy="50" r="46" stroke="rgba(0, 242, 254, 0.2)" strokeWidth="1.5" fill="none" />
      <circle cx="50" cy="50" r="38" stroke="rgba(79, 172, 254, 0.15)" strokeWidth="1" strokeDasharray="4 3" fill="none" />
      <circle cx="50" cy="50" r="49" stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none" />
      
      {/* Axis Lines */}
      <line x1="50" y1="4" x2="50" y2="96" stroke="rgba(255,255,255,0.04)" strokeWidth="0.75" />
      <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(255,255,255,0.04)" strokeWidth="0.75" />
      
      {/* Outer Ticks */}
      <path d="M50 4 L50 10 M50 96 L50 90 M4 50 L10 50 M96 50 L90 50" stroke="rgba(0, 242, 254, 0.5)" strokeWidth="1" />
      <path d="M17.5 17.5 L22 22 M82.5 82.5 L78 78 M17.5 82.5 L22 78 M82.5 17.5 L78 22" stroke="rgba(79, 172, 254, 0.3)" strokeWidth="0.75" />
      
      {/* Rotating Core indicator */}
      <g className={styles.spinnerGroup}>
        <polygon points="50,16 55,44 50,50" fill="rgba(0, 242, 254, 0.85)" />
        <polygon points="50,16 45,44 50,50" fill="rgba(0, 242, 254, 0.5)" />
        <polygon points="50,84 55,56 50,50" fill="rgba(250, 112, 154, 0.85)" />
        <polygon points="50,84 45,56 50,50" fill="rgba(250, 112, 154, 0.5)" />
        <circle cx="50" cy="50" r="4.5" fill="#ffffff" stroke="rgba(0, 242, 254, 0.4)" strokeWidth="1" />
      </g>
    </svg>
  </div>
);

export default function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section className={styles.about} id="about">
      {/* Decorative Blueprint Background Mesh */}
      <div className={styles.blueprintMesh} />

      <motion.div 
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* LEFT COLUMN: Sticky System Specs */}
        <div className={styles.stickyColumn}>
          <motion.div className={styles.sectionHeader} variants={itemVariants}>
            <h2 className={styles.title}>
              About <span>Shahin.</span>
            </h2>
          </motion.div>

          <motion.div className={styles.locationClean} variants={itemVariants}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-cyan)', filter: 'drop-shadow(0 0 8px rgba(0, 242, 254, 0.4))' }}>
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Dhaka, Bangladesh</span>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Statement & Pillars */}
        <div className={styles.contentColumn}>
          <motion.div className={styles.textBlock} variants={itemVariants}>
            <p className={styles.description}>
              My curiosity, creativity and structured thinking drive the way I approach both technology and problem-solving.
            </p>
            <p className={styles.description}>
              Drawn to meaningful ideas, intuitive experiences and work that blends logic with human insight.
            </p>
            <p className={styles.description}>
              Always exploring, learning and building with a balance of precision, adaptability and creativity.
            </p>
          </motion.div>

          {/* 3 Pillars System Core Grid */}
          <motion.div className={styles.pillarsGrid} variants={containerVariants}>
            {/* Pillar 1: Curiosity */}
            <motion.div 
              className={`${styles.pillarCard} ${styles.curiosityPillar}`}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className={styles.pillarGlow} />
              <div className={styles.pillarIconContainer}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M16.2 7.8L10.8 10.8L7.8 16.2L13.2 13.2L16.2 7.8Z" />
                  <circle cx="12" cy="12" r="1" fill="currentColor" />
                </svg>
              </div>
              <h4 className={styles.pillarTitle}>CURIOSITY</h4>
              <p className={styles.pillarText}>
                Driven by continuous exploration, domain-agnostic adaptability, and pioneering experimental solutions.
              </p>
            </motion.div>

            {/* Pillar 2: Creativity */}
            <motion.div 
              className={`${styles.pillarCard} ${styles.creativityPillar}`}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className={styles.pillarGlow} />
              <div className={styles.pillarIconContainer}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                  <path d="M2 17L12 22L22 17" />
                  <path d="M2 12L12 17L22 12" />
                </svg>
              </div>
              <h4 className={styles.pillarTitle}>CREATIVITY</h4>
              <p className={styles.pillarText}>
                Crafting human-centered products, polished interactive aesthetics, and seamless digital transitions.
              </p>
            </motion.div>

            {/* Pillar 3: Structure */}
            <motion.div 
              className={`${styles.pillarCard} ${styles.structurePillar}`}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className={styles.pillarGlow} />
              <div className={styles.pillarIconContainer}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <h4 className={styles.pillarTitle}>STRUCTURE</h4>
              <p className={styles.pillarText}>
                Enforcing architectural design systems, clean logical structures, and rigorous code optimization.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
