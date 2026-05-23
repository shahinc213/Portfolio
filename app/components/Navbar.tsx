"use client";

import Link from 'next/link';
import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={styles.container}>
        <Link 
          href="/" 
          className={styles.logo}
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setIsOpen(false);
          }}
        >
          Shahin<span className={styles.accent}>.</span>
        </Link>
        
        <div className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
          <Link href="#about" className={styles.link} onClick={() => setIsOpen(false)}>About</Link>
          <Link href="#experience" className={styles.link} onClick={() => setIsOpen(false)}>Experience</Link>
          <Link href="#skills" className={styles.link} onClick={() => setIsOpen(false)}>Skills</Link>
          <Link href="#projects" className={styles.link} onClick={() => setIsOpen(false)}>Projects</Link>
          <Link href="#education" className={styles.link} onClick={() => setIsOpen(false)}>Education</Link>
          <Link href="#contact" className={styles.link} onClick={() => setIsOpen(false)}>Contact</Link>
          
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.downloadBtn}>
            <Download size={18} />
            Resume
          </a>
        </div>

        <button className={styles.mobileMenu} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
