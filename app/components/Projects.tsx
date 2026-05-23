"use client";

import styles from './Projects.module.css';
import { CardStack, CardStackItem } from './ui/card-stack';

const items: CardStackItem[] = [
  {
    id: 1,
    title: "MediAI",
    description: "AI-Powered Healthcare Management System",
    fullDescription: "Led the development of an intelligent healthcare platform combining AI-powered diagnostics with hospital management functionalities. Implemented CNN-based disease detection models for breast cancer and brain tumor identification using medical imaging datasets. Developed machine learning models for cardiovascular risk prediction using patient health metrics. Designed a complete hospital management system including appointment scheduling, cabin management, pharmacy inventory, and billing modules. Built secure communication channels between patients and doctors featuring real-time messaging and medical report sharing. Implemented encryption-based data protection and role-based access control to ensure patient information security.",
    tech: ["PHP", "MySQL", "Python", "TensorFlow", "Scikit-learn", "NLP"],
    imageSrc: "/mediai.png",
    github: "https://github.com/shahinc213/MediAI",
    href: "#",
  },
  {
    id: 2,
    title: "UniSphere",
    description: "University Campus Management System",
    fullDescription: "Designed and developed a comprehensive campus management platform integrating academic resources, social interaction, and student services into a unified system. Implemented secure authentication, session management, and profile customization using Java and MySQL backend services. Developed a real-time peer-to-peer messaging system with persistent chat history stored in relational databases. Built academic service modules including peer tutoring, department-wise course resources, and exam question repositories. Integrated campus service modules such as accommodation listings, clothing rentals, bicycle rentals, and transportation services. Developed interactive user interfaces using JavaFX and FXML to ensure smooth navigation and a responsive user experience.",
    tech: ["Java", "JavaFX", "Maven", "MySQL"],
    imageSrc: "/unisphere.png",
    github: "https://github.com/shahinc213/UniSphere",
    href: "#",
  },
  {
    id: 3,
    title: "URides",
    description: "University Transportation Management System",
    fullDescription: "Developed a full-stack web platform designed to optimize student transportation between Notunbazar and the university campus. Implemented ride-sharing services enabling students to connect for cost-efficient rickshaw and bike rides. Built real-time shuttle tracking modules and dynamic ride request management systems while also designing a cycle rental system with identity verification and inventory management. Integrated emergency assistance services with nearby garage locator and support systems. Implemented role-based authentication, user profiles, secure messaging systems, and review-based ride feedback features. Developed a responsive user interface using Bootstrap to ensure seamless accessibility across both mobile and desktop devices.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML5", "CSS3"],
    imageSrc: "/urides.png",
    github: "https://github.com/shahinc213/URides",
    href: "#",
  },
  {
    id: 4,
    title: "Autonomous Trash Collector Robot",
    description: "Hardware & Embedded Systems Project",
    fullDescription: "Led a team of five students in designing and developing an automated waste collection robot focused on environmental sustainability. Implemented an Arduino-based robotic arm control system for automated trash detection and collection. Designed mechanical components using Autodesk Fusion 360 to improve robotic mobility and operational efficiency while integrating hardware and embedded software components to demonstrate autonomous environmental cleaning solutions.",
    tech: ["Arduino", "Embedded Systems", "Fusion 360"],
    imageSrc: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop",
    github: "#",
    href: "#",
  },
  {
    id: 5,
    title: "Semantic Video Annotation & AI Evaluation",
    description: "AI Dataset Curation & Model Optimization",
    fullDescription: "Worked on AI-assisted video annotation systems focused on refining model-generated captions for short-form video content. Corrected hallucinations, improved semantic consistency, and maintained high-quality outputs for multimodal datasets. Also contributed to large-scale AI training projects involving multilingual evaluation of text, image, audio, and conversational outputs. Worked on prompt refinement, response correction, and instruction-alignment evaluation across diverse AI systems.",
    tech: ["Prompt Engineering", "Linguistic Analysis", "Computer Vision", "QA Review"],
    imageSrc: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2165&auto=format&fit=crop",
    github: "#",
    href: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '8rem 0', backgroundColor: '#010101', position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1, padding: '0 2rem' }}>

        {/* Section Header matching Expertise.tsx */}
        <div style={{ marginBottom: '5rem', marginLeft: '2rem' }}>
          <p style={{ color: '#8892b0', fontSize: '0.85rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.5rem', fontWeight: 600 }}>
            04 &mdash; Featured Projects
          </p>
          <h2 style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 900, margin: 0, letterSpacing: '-0.04em', lineHeight: 1, color: '#f8fafc' }}>
            PROJECTS
          </h2>
        </div>

        {/* CardStack Container Centered */}
        <div className="w-full flex justify-center items-center relative z-10" style={{ minHeight: '500px' }}>
          <CardStack
            items={items}
            initialIndex={0}
            autoAdvance
            intervalMs={4000}
            pauseOnHover
            showDots
          />
        </div>

      </div>
    </section>
  );
}
