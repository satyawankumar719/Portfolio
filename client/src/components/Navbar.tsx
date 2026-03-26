"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Cpu } from "lucide-react";
import { cn } from "@/lib/utils"; // Standard shadcn utility

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for glassmorphism intensity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 z-[100] w-full transition-all duration-300 border-b",
        isScrolled 
          ? "border-violet-500/20 bg-slate-950/80 backdrop-blur-xl py-3" 
          : "border-transparent bg-transparent py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="relative">
            <Cpu className="w-8 h-8 text-cyan-400 group-hover:rotate-90 transition-transform duration-500" />
            <div className="absolute inset-0 bg-cyan-400/20 blur-lg rounded-full animate-pulse" />
          </div>
          <span className="font-orbitron text-xl font-black tracking-tighter">
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              SK.DEV
            </span>
          </span>
        </motion.div>

        {/* DESKTOP LINKS */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <a
                href={link.href}
                className="relative font-mono text-[11px] uppercase tracking-[2px] text-slate-400 hover:text-cyan-400 transition-colors group"
              >
                {link.name}
                {/* Cyberpunk Underline */}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-300 group-hover:w-full shadow-[0_0_8px_#22d3ee]" />
              </a>
            </motion.li>
          ))}
          
          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-5 py-2 border border-violet-500/50 rounded-sm font-mono text-[10px] text-violet-300 hover:bg-violet-500/10 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all"
          >
            RESUME.EXE
          </motion.button>
        </ul>

        {/* MOBILE TOGGLE */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-300 hover:text-cyan-400 transition-colors"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900/95 border-b border-violet-500/20 backdrop-blur-2xl overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-orbitron text-lg uppercase tracking-widest text-slate-300 hover:text-cyan-400"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-4 bg-violet-600/20 border border-violet-500 text-violet-400 font-mono text-sm tracking-widest">
                DOWNLOAD RESUME
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}