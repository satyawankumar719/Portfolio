"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Component Imports
import Navbar from "./components/Navbar";
import CustomCursor from "./components/Cursor";
import Background from "./components/BackGround";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  // Optional: A smooth progress bar at the top of the page
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen w-full selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Global Functional UI */}
      <CustomCursor />
      <Background />
      
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[110] h-1 origin-left bg-gradient-to-r from-violet-600 to-cyan-400"
        style={{ scaleX }}
      />

      {/* 2. Navigation */}
      <Navbar />

      {/* 3. Main Content Sections */}
      <main className="relative z-10 flex flex-col items-center">
        
        {/* Hero Section */}
        <Hero />

        {/* About Section with Scroll Reveal */}
        <SectionWrapper id="about">
          <About />
        </SectionWrapper>

        {/* Skills Section */}
        <SectionWrapper id="skills">
          <Skills />
        </SectionWrapper>

        {/* Projects Section */}
        <SectionWrapper id="projects">
          <Projects />
        </SectionWrapper>

        {/* Contact Section */}
        <SectionWrapper id="contact">
           <Contact /> 
       </SectionWrapper> 

      </main>

      {/* 4. Footer */}
      <footer className="relative z-10 border-t border-white/10 py-10 text-center">
        <p className="font-mono text-[10px] tracking-[3px] text-slate-500 uppercase">
          Designed & Built by <span className="text-violet-400">Satyawan Kumar</span> — Panipat, HR © 2025
        </p>
      </footer>
    </div>
  );
}

/**
 * A helper component to wrap sections with a consistent 
 * "Fade-in and Slide-up" animation when they enter the viewport.
 */
function SectionWrapper({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full"
    >
      {children}
    </motion.section>
  );
}