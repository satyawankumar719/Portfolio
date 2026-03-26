"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Code2, Cpu, Globe } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative w-full py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-orbitron text-3xl font-bold tracking-[10px] text-white uppercase md:text-4xl"
          >
            About Me
          </motion.h2>
          <div className="mt-4 h-1 w-24 bg-gradient-to-r from-violet-600 to-cyan-400 shadow-[0_0_15px_#8b5cf6]" />
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Bio Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-2 relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-8 backdrop-blur-md"
          >
            <div className="absolute -right-8 -top-8 text-violet-500/10">
              <User size={200} />
            </div>
            <h3 className="font-orbitron text-xl font-bold text-cyan-400 uppercase tracking-wider">Who I Am</h3>
            
            <p className="mt-6 font-rajdhani text-lg leading-relaxed text-slate-300">
              I am <span className="text-white font-bold">Satyawan Kumar</span>, a computer expert from Panipat, Haryana. I am studying <span className="text-violet-400 underline decoration-violet-500/30 underline-offset-4">BCA in AI</span> at CodeQuotient. I connect difficult computer programs with easy-to-use designs.
            </p>
            <p className="mt-4 font-rajdhani text-lg text-slate-400">
              My idea is simple: write code that is clear like the thinking behind it. I make websites with MERN or AI programs. I want them to work fast and grow big.
            </p>
            
          </motion.div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 gap-6">
            <AboutStat icon={<Cpu className="text-cyan-400" />} title="Focus" value="Building Websites" />
            <AboutStat icon={<Code2 className="text-violet-400" />} title="Technologies" value="React/Express/MongoDB" />
               <AboutStat icon={<Globe className="text-emerald-400" />} title="Additional" value="TypeScript/motion/Shadcn" />
     
            <AboutStat icon={<Globe className="text-emerald-400" />} title="Location" value="Panipat, HR, India" />
           
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutStat({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="flex items-center gap-4 rounded-xl border border-white/5 bg-slate-900/60 p-5 backdrop-blur-sm"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/5 border border-white/10 shadow-inner">
        {icon}
      </div>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{title}</p>
        <p className="font-rajdhani text-md font-bold text-slate-200">{value}</p>
      </div>
    </motion.div>
  );
}