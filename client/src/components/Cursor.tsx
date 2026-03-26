"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Spring physics for the "lagging" outer ring
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const ringX = useSpring(0, springConfig);
  const ringY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update the main dot immediately
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Update the ring's target position (offset to center it)
      ringX.set(e.clientX - 18);
      ringY.set(e.clientY - 18);
    };

    // Check if user is hovering over a button or link to scale the cursor
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("button") || 
        target.classList.contains("cursor-pointer")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [ringX, ringY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {/* 1. The Main Dot (Follows mouse exactly) */}
      <motion.div
        className="fixed h-3 w-3 rounded-full bg-cyan-400 z-[10000]"
        animate={{
          scale: isHovering ? 0.5 : 1,
        }}
        style={{
          left: mousePos.x - 6,
          top: mousePos.y - 6,
          boxShadow: "0 0 15px #22d3ee, 0 0 30px #22d3ee",
        }}
      />

      {/* 2. The Outer Ring (Follows with Spring physics) */}
      <motion.div
        className="fixed h-9 w-9 rounded-full border border-violet-500 z-[9999]"
        animate={{
          scale: isHovering ? 2 : 1,
          borderColor: isHovering ? "#a78bfa" : "#7c3aed",
          backgroundColor: isHovering ? "rgba(124, 58, 237, 0.1)" : "transparent",
        }}
        style={{
          x: ringX,
          y: ringY,
          boxShadow: "0 0 10px rgba(139, 92, 246, 0.5)",
        }}
      />
    </div>
  );
}