"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Expertise.module.css';

// Importing icons
import {
  FaPython, FaJava, FaJs, FaPhp, FaHtml5, FaCss3Alt, FaLinux, FaGithub, FaFigma
} from 'react-icons/fa';
import {
  SiC, SiCplusplus, SiMysql, SiHuggingface, SiCanva, SiLatex
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  Code2, Globe, Database, Brain, Laptop, Briefcase, Wrench, Lightbulb,
  Users, MessageSquare, Layers, PenTool, MessageCircle, Eye, Mic, CheckCircle, ShieldCheck,
  Box, Layout, Puzzle, Bug, Search, FastForward, FileText, Languages, GitMerge, CheckSquare,
  Heart, Palette, Smartphone, TrendingUp, Link
} from 'lucide-react';

const skillCategories = [
  {
    title: "AI & Data Domains",
    color: "#9b51e0",
    skills: [
      { name: "AI Training & Eval", icon: <Brain />, color: "#9b51e0" },
      { name: "Human Data Ops", icon: <Users />, color: "#2d9cdb" },
      { name: "Prompt Engineering", icon: <MessageSquare />, color: "#f2994a" },
      { name: "Multimodal Eval", icon: <Layers />, color: "#eb5757" },
      { name: "Semantic Annotation", icon: <PenTool />, color: "#27ae60" },
      { name: "Conversational AI", icon: <MessageCircle />, color: "#f2c94c" },
      { name: "Computer Vision", icon: <Eye />, color: "#56ccf2" },
      { name: "Speech & Audio", icon: <Mic />, color: "#bb6bd9" },
      { name: "Data QA", icon: <CheckCircle />, color: "#219653" },
      { name: "AI Safety", icon: <ShieldCheck />, color: "#eb5757" }
    ]
  },
  {
    title: "Software & Development",
    color: "#4facfe",
    skills: [
      { name: "OOP", icon: <Box />, color: "#3498db" },
      { name: "Web Dev", icon: <Layout />, color: "#9b59b6" },
      { name: "DB Management", icon: <Database />, color: "#f1c40f" },
      { name: "Algorithms", icon: <Puzzle />, color: "#e67e22" },
      { name: "Software Design", icon: <PenTool />, color: "#e74c3c" },
      { name: "Debugging", icon: <Bug />, color: "#1abc9c" }
    ]
  },
  {
    title: "Technical & Analytical",
    color: "#fa709a",
    skills: [
      { name: "Research & Analysis", icon: <Search />, color: "#8e44ad" },
      { name: "Workflow Opt.", icon: <FastForward />, color: "#2980b9" },
      { name: "SOP Dev", icon: <FileText />, color: "#27ae60" },
      { name: "Linguistic Analysis", icon: <Languages />, color: "#d35400" },
      { name: "Problem Solving", icon: <GitMerge />, color: "#c0392b" },
      { name: "Quality Review", icon: <CheckSquare />, color: "#16a085" },
      { name: "Event Coordination", icon: <Users />, color: "#f39c12" },
      { name: "Mentorship", icon: <MessageCircle />, color: "#34495e" }
    ]
  },
  {
    title: "Programming Languages",
    color: "#00f2fe",
    skills: [
      { name: "C", icon: <SiC />, color: "#A8B9CC" },
      { name: "C++", icon: <SiCplusplus />, color: "#00599C" },
      { name: "Java", icon: <FaJava />, color: "#E37400" },
      { name: "Python", icon: <FaPython />, color: "#3776AB" },
      { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
      { name: "PHP", icon: <FaPhp />, color: "#777BB4" }
    ]
  },
  {
    title: "Web Technologies",
    color: "#f2994a",
    skills: [
      { name: "HTML", icon: <FaHtml5 />, color: "#E34F26" },
      { name: "CSS", icon: <FaCss3Alt />, color: "#1572B6" },
      { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
      { name: "PHP", icon: <FaPhp />, color: "#777BB4" }
    ]
  },
  {
    title: "Database",
    color: "#f1c40f",
    skills: [
      { name: "MySQL", icon: <SiMysql />, color: "#4479A1" }
    ]
  },
  {
    title: "Tools & Platforms",
    color: "#2ecc71",
    skills: [
      { name: "Git & GitHub", icon: <FaGithub />, color: "#FFFFFF" },
      { name: "VS Code", icon: <VscVscode />, color: "#007ACC" },
      { name: "Linux", icon: <FaLinux />, color: "#FCC624" },
      { name: "Hugging Face", icon: <SiHuggingface />, color: "#FFD21E" },
      { name: "Figma", icon: <FaFigma />, color: "#F24E1E" },
      { name: "Canva", icon: <SiCanva />, color: "#00C4CC" },
      { name: "LaTeX", icon: <SiLatex />, color: "#008080" }
    ]
  },
  {
    title: "Interdisciplinary",
    color: "#eb5757",
    skills: [
      { name: "Human-Centered Tech", icon: <Heart />, color: "#e74c3c" },
      { name: "UI/UX Appreciation", icon: <Palette />, color: "#9b59b6" },
      { name: "Digital Comm", icon: <Smartphone />, color: "#3498db" },
      { name: "Tech Writing", icon: <PenTool />, color: "#f1c40f" },
      { name: "Business Strategy", icon: <TrendingUp />, color: "#2ecc71" },
      { name: "Tech Integration", icon: <Link />, color: "#e67e22" }
    ]
  }
];

export default function Expertise() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="skills" className={styles.section}>

      {/* Dynamic Background Mesh */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className={styles.dynamicGlow}
            style={{
              background: `radial-gradient(circle, ${skillCategories[activeIndex].color}15 0%, transparent 60%)`
            }}
          />
        )}
      </AnimatePresence>

      <div className={styles.container}>

        {/* Section Header */}
        <div className={styles.header}>
          <p className={styles.subLabel}>
            02 &mdash; Areas of Practice
          </p>
          <h2 className={styles.mainTitle}>
            EXPERTISE
          </h2>
        </div>

        {/* Editorial Accordion with Skills Always Showing */}
        <div className={styles.accordionList}>
          {skillCategories.map((category, index) => {
            const isActive = activeIndex === index;
            const numStr = (index + 1).toString().padStart(2, '0');

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                className={`${styles.row} ${isActive ? styles.rowActive : ''}`}
                style={{
                  '--category-color': category.color,
                  '--category-glow': `${category.color}40`
                } as React.CSSProperties}
              >
                {/* Row Header */}
                <div className={styles.rowHeader}>
                  {/* Index Number */}
                  <div className={`${styles.rowIndex} ${isActive ? styles.rowIndexActive : ''}`}>
                    {numStr}
                  </div>

                  {/* Category Title */}
                  <h3 className={styles.categoryTitle}>
                    {category.title}
                  </h3>
                </div>

                {/* Always-Showing Skills Pills */}
                <div className={styles.skillsWrapper}>
                  <div className={styles.skillsGrid}>
                    {category.skills.map((skill, sIdx) => (
                      <motion.div
                        key={sIdx}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className={styles.skillPill}
                        style={{
                          '--skill-color': skill.color,
                          '--skill-glow': `${skill.color}50`
                        } as React.CSSProperties}
                      >
                        <div className={styles.iconContainer} style={{ filter: `drop-shadow(0 0 8px ${skill.color}90)` }}>
                          {React.cloneElement(skill.icon as React.ReactElement<any>, { size: 18, color: skill.color === '#FFFFFF' ? '#e2e8f0' : skill.color })}
                        </div>
                        <span className={styles.skillName}>
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
