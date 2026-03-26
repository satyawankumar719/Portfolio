"use client";

import { motion } from "framer-motion";
import { ChevronDown, Terminal } from "lucide-react";
import TypingText from "./ui/Typetext";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const  itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 text-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 flex flex-col items-center"
      >
        {/* Status Badge */}
        <motion.div
          variants={itemVariants}
          className="mb-6 flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[3px] text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
          </span>
          System is working: Ready to create
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="font-orbitron text-5xl font-black tracking-tighter text-white md:text-8xl lg:text-9xl"
        >
          SATYAWAN <br />
          <span className="bg-gradient-to-r from-violet-500 via-cyan-400 to-violet-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
            KUMAR
          </span>
        </motion.h1>

        {/* Subtitle / Typewriter Style */}
        <motion.div variants={itemVariants} className="mt-6 flex items-center gap-2 font-mono text-sm text-slate-400 md:text-lg">
          <Terminal size={18} className="text-violet-500" />
        <TypingText/>    </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="group relative overflow-hidden rounded-sm bg-violet-600 px-8 py-3 font-mono text-xs tracking-widest text-white transition-all hover:bg-violet-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]">
            <span className="relative z-10">START PROJECTS</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
          </button>
          
          <button className="rounded-sm border border-cyan-500/50 px-8 py-3 font-mono text-xs tracking-widest text-cyan-400 transition-all hover:bg-cyan-500/10">
            VIEW CODE
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="font-mono text-[9px] tracking-[4px] uppercase">Scroll down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={20} className="text-cyan-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}