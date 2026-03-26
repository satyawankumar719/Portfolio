"use client";

import { motion } from "framer-motion";
import {  ExternalLink, Code } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "CHATBOT AI",
    desc: "A website using MERN and Gemini to make SEO content automatically.",
    tags: ["React", "Express", "Gemini","Tailwind"],
    git: "#",
    live: "https://jatin-ai.netlify.app",
    color: "from-violet-600/20",
  },
  {
    id: "02",
    title: "Crypto Dashboard",
    desc: "Live crypto money tracker with charts.",
    tags: ["Next.js", "Tailwind", "API"],
    git: "#",
    live: "#",
    color: "from-cyan-600/20",
  },
  {
    id: "03",
    title: "Neuro-Chat UI",
    desc: "Fast chat app for AI with markdown.",
    tags: ["TypeScript", "Framer Motion"],
    git: "#",
    live: "#",
    color: "from-emerald-600/20",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-950/30">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <p className="font-mono text-cyan-400 text-xs tracking-[4px] mb-2 uppercase">// My Best Work</p>
            <h2 className="font-orbitron text-4xl font-black text-white uppercase">My Projects</h2>
          </div>
          <a href="#" className="font-mono text-[10px] text-slate-500 hover:text-white transition-colors border-b border-slate-800 pb-1">
            SEE ALL PROJECTS
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br ${project.color} to-slate-900/80 p-8 hover:border-white/20 transition-all`}
            >
              <div className="absolute -right-4 -top-4 font-orbitron text-7xl font-black text-white/5 transition-colors group-hover:text-cyan-500/5">
                {project.id}
              </div>

              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 border border-white/10 mb-6 text-cyan-400">
                  <Code size={20} />
                </div>
                <h3 className="font-orbitron text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="font-rajdhani text-slate-400 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[9px] text-violet-300 border border-violet-500/20 px-2 py-0.5 rounded-full bg-violet-500/5">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <a href={project.git} className="text-slate-500 hover:text-white transition-colors">
                    {/* <Github size={18} /> */}
                  </a>
                  <a href={project.live} className="text-slate-500 hover:text-white transition-colors">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}