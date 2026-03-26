"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import * as Lucide from "lucide-react"; // Import all as an object to prevent "member not found"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="space-y-8">
            <h2 className="font-orbitron text-4xl font-black text-white uppercase">Contact Me</h2>
            
            <div className="space-y-6">
              {/* Using Lucide.IconName to ensure it finds the member */}
              <ContactLink icon={<Lucide.Mail size={20} />} label="Email" value="satyawankumar719@gmail.com" />
              <ContactLink icon={<Lucide.Phone size={20} />} label="Phone" value="816974451" />
              <ContactLink icon={<Lucide.MapPin size={20} />} label="Location" value="Panipat, India" />
              {/* <ContactLink icon={<Lucide.Linkedin size={20} />} label="LinkedIn" value="satyawan-kumar" /> */}
            </div>

            {/* <div className="flex gap-4">
               {/* Fixed Github access */}
              {/* <a href="https://github.com" className="p-4 rounded-xl border border-white/10 bg-slate-900/50 text-slate-400 hover:text-cyan-400">
                <Lucide.Github size={24} /> */}
              {/* </a> */}
            {/* </div> */} 
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-8 backdrop-blur-xl">
            <form className="space-y-6">
              <input 
                name="name"
                onChange={handleChange}
                placeholder="Your Name" 
                className="w-full rounded-xl border border-white/10 bg-slate-950/50 p-4 text-white outline-none focus:border-violet-500" 
              />
              <input 
                name="email"
                onChange={handleChange}
                placeholder="Your Email" 
                className="w-full rounded-xl border border-white/10 bg-slate-950/50 p-4 text-white outline-none focus:border-cyan-500" 
              />
              <textarea 
                name="message"
                onChange={handleChange}
                placeholder="Your Message" 
                rows={4} 
                className="w-full rounded-xl border border-white/10 bg-slate-950/50 p-4 text-white outline-none focus:border-violet-500" 
              />
              <button className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-4 font-orbitron text-xs font-bold text-white uppercase tracking-widest">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="p-3 rounded-lg bg-violet-500/10 text-violet-400">{icon}</div>
      <div>
        <p className="font-mono text-[9px] uppercase text-slate-500">{label}</p>
        <p className="font-rajdhani text-slate-200">{value}</p>
      </div>
    </div>
  );
}