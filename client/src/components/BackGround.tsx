"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function Background() {
  // 1. Generate star data once using useMemo for better performance.
  // This calculates random positions and twinkling offsets before rendering.
  const stars = useMemo(() => {
    return [...Array(80)].map((_, i) => ({
      id: i,
      // Random position across the screen (0% to 100%)
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      // Random size from 1px to 2.5px
      size: `${Math.random() * 1.5 + 1}px`,
      // Give each star a unique animation delay and duration so they look natural
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#020617]">
      {/* 1. Cyber Grid */}
      <div 
        className="absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"
        style={{
          backgroundImage: `linear-gradient(to right, #1e293b 1px, transparent 1px), 
                            linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* 2. CRT Scanline Effect Overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.03)_50%),linear-gradient(90deg,rgba(255,0,0,0.01),rgba(0,255,0,0.01),rgba(0,0,255,0.01))] bg-[size:100%_4px,3px_100%]" />

      {/* 3. The New Twinkling Star Field */}
      <div className="absolute inset-0 z-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            // Use hardware-accelerated transforms for the animation
            animate={{
              // Star opacity "twinkles" between low and medium-high
              opacity: [0.3, 0.7, 0.3],
              // Give them a very subtle breath/scale effect
              scale: [1, 1.15, 1],
            }}
            transition={{
              // Custom duration and delay for each star to randomize them
              duration: star.duration,
              delay: star.delay,
              // Never stop twinkling
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-white"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              // Add the main "neon glow" around each star using cyan
              boxShadow: `0 0 5px rgba(34, 211, 238, 0.6), 0 0 10px rgba(139, 92, 246, 0.3)`,
            }}
          />
        ))}
      </div>

      {/* 4. Floating Animated Nebulae (Glows) */}
      
      {/* Top Left Violet Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-[10%] -top-[10%] h-[600px] w-[600px] rounded-full bg-violet-600/15 blur-[120px]"
      />

      {/* Bottom Right Cyan Glow */}
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-[10%] -bottom-[10%] h-[600px] w-[600px] rounded-full bg-cyan-600/15 blur-[120px]"
      />

      {/* 5. Center Radial Vignette (Keeps the background dark/focused) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,15,35,0)_0%,rgba(2,6,23,1)_100%)]" />

      {/* 6. Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}