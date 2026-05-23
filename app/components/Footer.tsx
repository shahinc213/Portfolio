"use client";
import Link from 'next/link';
import { FiLinkedin, FiGithub } from 'react-icons/fi';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      {/* Top gradient line */}
      <div className={styles.topLine} />

      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          Shahin<span className={styles.dot}>.</span>
        </Link>

        {/* Copyright */}
        <p className={styles.copy}>
          &copy; {year} Shahin Chowdhury. All rights reserved.
        </p>

        {/* Socials */}
        <div className={styles.socials}>
          <a
            href="https://www.linkedin.com/in/shahin-chowdhury-2a0109246/"
            target="_blank" rel="noopener noreferrer"
            className={styles.socialBtn} aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="https://github.com/shahinc213"
            target="_blank" rel="noopener noreferrer"
            className={styles.socialBtn} aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
