"use client";

import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Expertise from "./components/Expertise";
import SoftSkills from "./components/SoftSkills";
import Projects from "./components/Projects";
import Awards from "./components/Awards";
import Activities from "./components/Activities";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <SoftSkills />
      <Projects />
      <Awards />
      <Activities />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}
