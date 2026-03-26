"use client";

import { motion } from "framer-motion";
import { Laptop, Database, Globe, Layers } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Globe className="text-cyan-400" />,
    skills: ["React.js", "TypeScript", "Tailwind CSS", "JavaScript","motion","Shadcn"],
  },
  {
    title: "Backend",
    icon: <Layers className="text-violet-500" />,
    skills: ["Node.js", "Express"],
  },
  {
    title: "Database",
    icon: <Database className="text-emerald-400" />,
    skills: ["MongoDB", "PostgreSQL",],
  },
  {
    title: "AI & Tools",
    icon: <Laptop className="text-orange-400" />,
    skills: ["Github Copilot", "Gemini", "ChatGPT", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-orbitron text-center text-3xl font-black tracking-[10px] text-white uppercase mb-16">
          My Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-all hover:border-cyan-500/50 overflow-hidden"
            >
              {/* Aceternity-style Hover Glow */}
              <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                  {cat.icon}
                </div>
                <h3 className="font-orbitron text-sm font-bold text-white tracking-widest uppercase mb-4">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded-md bg-slate-950 border border-white/5 font-mono text-[10px] text-slate-400 group-hover:text-cyan-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}