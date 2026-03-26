"use client";

import { TypeAnimation } from "react-type-animation";

export default function TypingText() {
  return (

      <TypeAnimation
        sequence={[
          "Satyawan Software Developer", 
          2000,
          "Full Stack Developer",
          2000,
          "React Developer",
          2000,
          "Node.js Developer",
          2000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
      />
   
  );
}