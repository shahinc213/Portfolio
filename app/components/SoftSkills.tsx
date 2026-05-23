"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Zap, Users, CheckCircle2, Target, HeartHandshake, Lightbulb, Sliders
} from 'lucide-react';
import styles from './SoftSkills.module.css';

interface SoftSkillItem {
  title: string;
  icon: React.ReactNode;
  desc: string;
  color: string;
  focus: string;
}

const softSkills: SoftSkillItem[] = [
  {
    title: "Analytical Thinking",
    icon: <Brain size={20} />,
    desc: "Processing complex datasets to extract actionable insights and drive strategic decision-making.",
    color: "#9b51e0",
    focus: "DATA SYNTHESIS"
  },
  {
    title: "Adaptability & Fast Learning",
    icon: <Zap size={20} />,
    desc: "Rapidly mastering new technologies, frameworks, and domain-specific methodologies.",
    color: "#00f2fe",
    focus: "VELOCITY LEARNING"
  },
  {
    title: "Communication & Collaboration",
    icon: <Users size={20} />,
    desc: "Bridging the gap between technical and non-technical stakeholders for seamless project execution.",
    color: "#2ecc71",
    focus: "TEAM INTEGRATION"
  },
  {
    title: "Attention to Detail",
    icon: <CheckCircle2 size={20} />,
    desc: "Ensuring extreme precision in data validation, code reviews, and quality assurance processes.",
    color: "#fa709a",
    focus: "GRANULAR REVIEW"
  },
  {
    title: "Leadership & Coordination",
    icon: <Target size={20} />,
    desc: "Steering cross-functional teams toward shared goals with clarity and structured coordination.",
    color: "#fbbf24",
    focus: "STRATEGIC ALIGNMENT"
  },
  {
    title: "Mentorship & Team Support",
    icon: <HeartHandshake size={20} />,
    desc: "Empowering peers by sharing knowledge, guiding technical growth, and fostering a supportive culture.",
    color: "#f2994a",
    focus: "TALENT NURTURING"
  },
  {
    title: "Creative Problem Solving",
    icon: <Lightbulb size={20} />,
    desc: "Approaching roadblocks from unconventional angles to engineer elegant, scalable solutions.",
    color: "#eb5757",
    focus: "OUT-OF-BOX ETHOS"
  },
  {
    title: "Organizational Skills",
    icon: <Sliders size={20} />,
    desc: "Managing timelines, deliverables, and complex workflows with structured efficiency.",
    color: "#4facfe",
    focus: "WORKFLOW OPTIMIZED"
  }
];

// Canvas size and orbit radius constants
const CANVAS = 800;    // orbitWrapper width & height (px)
const RADIUS = 300;    // orbit radius from center (px)
const NODE_SIZE = 130; // orbitNode width & height (px)

export default function SoftSkills() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeSkill = softSkills[selectedIdx];

  const panelAccentGlow          = `${activeSkill.color}15`;
  const panelAccentGlowStrong    = `${activeSkill.color}40`;
  const panelAccentAlpha20       = `${activeSkill.color}35`;
  const panelAccentAlpha30       = `${activeSkill.color}50`;
  const panelAccentAlpha40       = `${activeSkill.color}65`;
  const panelAccentAlpha50       = `${activeSkill.color}80`;

  return (
    <section id="soft-skills" className={styles.section}>
      {/* Dynamic Background Mesh Glow */}
      <AnimatePresence>
        <motion.div
          key={selectedIdx}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className={styles.dynamicGlow}
          style={{
            background: `radial-gradient(circle, ${activeSkill.color}15 0%, transparent 65%)`
          }}
        />
      </AnimatePresence>

      <div className={styles.container}>

        {/* Section Header */}
        <div className={styles.header}>
          <p className={styles.subLabel}>03 &mdash; Cognitive Strengths</p>
          <h2 className={styles.mainTitle}>SOFT SKILLS</h2>
        </div>

        {/* ─── CIRCULAR ORBIT LAYOUT (desktop / tablet) ─── */}
        <div 
          className={styles.orbitWrapper}
          style={{
            '--panel-accent':            activeSkill.color,
            '--panel-accent-glow':       panelAccentGlow,
            '--panel-accent-glow-strong':panelAccentGlowStrong,
            '--panel-accent-alpha-20':   panelAccentAlpha20,
            '--panel-accent-alpha-30':   panelAccentAlpha30,
            '--panel-accent-alpha-40':   panelAccentAlpha40,
            '--panel-accent-alpha-50':   panelAccentAlpha50,
          } as React.CSSProperties}
        >

          {/* Faint dashed orbit track ring */}
          <div className={styles.orbitTrack} />

          {/* Central Holographic Neural Core — perfect circle */}
          <div className={styles.corePanel}>
            <div className={styles.panelGridBackground} />
            <div className={styles.panelAmbientGlow} />

            {/* Spinning hologram rings + icon */}
            <div className={styles.holoCore}>
              <div className={styles.ring1} />
              <div className={styles.ring2} />
              <div className={styles.ring3} />

              {/* Sci-fi mono readouts */}
              <div className={`${styles.readout} ${styles.readoutLeft}`}>
                FOCUS DIRECTIVE<br />
                <span className={styles.valueHighlight}>{activeSkill.focus}</span>
              </div>

              <div className={`${styles.readout} ${styles.readoutRight}`}>
                SYNAPSE LINK<br />
                <span className={styles.valueHighlight}>CONNECTED</span>
              </div>

              <div className={`${styles.readout} ${styles.readoutTop}`}>
                COGNITIVE STATE: <span className={styles.valueHighlight}>OPTIMAL</span>
              </div>

              <div className={`${styles.readout} ${styles.readoutBottom}`}>
                INTELLIGENCE CORE &mdash; 0{selectedIdx + 1}
              </div>

              {/* Active icon, animated on change */}
              <motion.div
                key={selectedIdx}
                className={styles.holoCenter}
                initial={{ scale: 0.6, opacity: 0, rotate: -45 }}
                animate={{ scale: 1,   opacity: 1, rotate: 0   }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeSkill.icon}
              </motion.div>
            </div>

            {/* Animated skill details */}
            <div className={styles.panelDetails}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, y: 15  }}
                  animate={{ opacity: 1, y: 0   }}
                  exit={  { opacity: 0, y: -15  }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  <h3 className={styles.panelTitle} style={{ color: activeSkill.color }}>
                    {activeSkill.title}
                  </h3>
                  <p className={styles.panelDesc}>
                    {activeSkill.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 8 Orbital Skill Nodes — geometrically placed around the core */}
          {softSkills.map((skill, index) => {
            // Distribute 8 nodes evenly, starting from top (270° = -90°)
            const angleDeg = index * 45 - 90;
            const angleRad = angleDeg * (Math.PI / 180);
            const centerOffset = CANVAS / 2;
            const halfNode    = NODE_SIZE / 2;

            const left = centerOffset + Math.cos(angleRad) * RADIUS - halfNode;
            const top  = centerOffset + Math.sin(angleRad) * RADIUS - halfNode;

            const isActive = selectedIdx === index;

            return (
              <div
                key={index}
                className={`${styles.orbitNode} ${isActive ? styles.orbitNodeActive : ''}`}
                onMouseEnter={() => setSelectedIdx(index)}
                onClick={()       => setSelectedIdx(index)}
                style={{
                  left: `${left}px`,
                  top:  `${top}px`,
                  '--node-accent':        skill.color,
                  '--node-accent-glow':   `${skill.color}55`,
                  '--node-accent-alpha-10': `${skill.color}18`,
                  '--node-accent-alpha-30': `${skill.color}45`,
                } as React.CSSProperties}
              >
                <div
                  className={styles.nodeInner}
                  style={{
                    animationDelay: `${index * 0.4}s`
                  }}
                >
                  <span className={styles.nodeIndex}>P{String(index + 1).padStart(2, '0')}</span>

                  <div className={styles.nodeIconWrapper}>
                    {skill.icon}
                  </div>

                  <span className={styles.nodeTitle}>{skill.title}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── MOBILE FALLBACK LIST ─── */}
        <div className={styles.mobileList}>
          {softSkills.map((skill, index) => (
            <div
              key={index}
              className={styles.mobileCard}
              style={{
                '--mob-accent':      skill.color,
                '--mob-accent-glow': `${skill.color}40`,
              } as React.CSSProperties}
            >
              <div className={styles.mobileHeader}>
                <div className={styles.mobileIconWrapper}>
                  {skill.icon}
                </div>
                <h3 className={styles.mobileTitle}>{skill.title}</h3>
              </div>
              <p className={styles.mobileDesc}>{skill.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
