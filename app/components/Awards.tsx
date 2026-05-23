"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';
import styles from './Awards.module.css';

interface AwardItem {
  num: string;
  title: string;
  org: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}

const awardsData: AwardItem[] = [
  {
    num: "01",
    title: "O’Levels Academic Achievement Award",
    org: "The Daily Star",
    desc: "Recipient of the Daily Star Award for outstanding academic achievement in O’Levels, celebrating academic excellence and dedication on a prestigious national level.",
    icon: <Star size={32} fill="currentColor" />,
    color: "#fbbf24" // Amber Gold
  },
  {
    num: "02",
    title: "BUFT National Entrepreneurship Expo",
    org: "Bangladesh University of Fashion & Technology",
    desc: "Became First Runners-Up in the BUFT National Entrepreneurship Expo, a national-level business competition organized by Bangladesh University of Fashion & Technology (BUFT). Recognized for outstanding business plan development, market research, and entrepreneurial presentation.",
    icon: <Trophy size={32} />,
    color: "#fa709a" // Crimson Pink/Rose
  }
];

export default function Awards() {
  return (
    <section id="awards" className={styles.section}>
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <p className={styles.subLabel}>05 &mdash; Accolades &amp; Recognition</p>
          <h2 className={styles.mainTitle}>HONORS</h2>
        </div>

        {/* Awards List */}
        <div className={styles.awardsGrid}>
          {awardsData.map((award, index) => {
            const accentAlpha = `${award.color}25`;       // Border glow alpha
            const accentAlpha30 = `${award.color}35`;     // Ring border alpha
            const accentAlpha15 = `${award.color}15`;     // Inner background hover
            const accentGlow = `${award.color}15`;        // Ambient radial glow behind card

            return (
              <motion.div
                key={index}
                className={styles.awardCard}
                initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  '--award-accent': award.color,
                  '--award-accent-alpha': accentAlpha,
                  '--award-accent-alpha-30': accentAlpha30,
                  '--award-accent-alpha-15': accentAlpha15,
                  '--award-accent-glow': accentGlow,
                } as React.CSSProperties}
              >
                {/* Background Ambient Radial Glow */}
                <div className={styles.cardGlow} />

                {/* Left Side: Badge Container */}
                <div className={styles.badgeContainer}>
                  <div className={styles.badgeRing} />
                  <div className={styles.badgeCenter}>
                    {award.icon}
                  </div>
                </div>

                {/* Middle: Content Area */}
                <div className={styles.contentArea}>
                  <span className={styles.awardOrg}>{award.org}</span>
                  <h3 className={styles.awardTitle}>{award.title}</h3>
                  <p className={styles.awardDesc}>{award.desc}</p>
                </div>

                {/* Right Side: Ghost Number */}
                <span className={styles.ghostNum}>{award.num}</span>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
