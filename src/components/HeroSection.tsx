import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const roles = [
  "Full Stack Developer",
  "Machine Learning Enthusiast",
  "Problem Solver",
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setRoleIndex((i) => (i + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 pt-20">
        {/* Left content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-lg tracking-widest uppercase text-muted-foreground mb-4">
            Welcome to my universe
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 neon-text leading-tight">
            C Ajay Lingeswara Reddy
          </h1>
          <div className="font-heading text-xl md:text-2xl text-foreground mb-8 h-10">
            <span className="neon-text-cyan">{text}</span>
            <span className="border-r-2 border-neon-cyan ml-1" style={{ animation: "typing-cursor 0.8s infinite" }}>
              &nbsp;
            </span>
          </div>
          <p className="text-muted-foreground max-w-lg mb-10 leading-relaxed text-base">
            A passionate developer building intelligent systems and modern web applications.
            Skilled in Machine Learning, Python, and Full Stack Development.
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <a href="#projects" className="glow-button animate-pulse-glow" onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}>
              Download CV
            </a>
            <a href="#projects" className="glow-button-outline" onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}>
              View Projects
            </a>
          </div>
        </motion.div>

        {/* Right - Profile image */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative">
            {/* Glowing rings */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, hsl(270 100% 50%), hsl(180 100% 50%), hsl(320 100% 60%), hsl(270 100% 50%))",
                animation: "ring-rotate 4s linear infinite",
                padding: "3px",
                borderRadius: "50%",
                filter: "blur(1px)",
                width: "calc(100% + 16px)",
                height: "calc(100% + 16px)",
                top: "-8px",
                left: "-8px",
              }}
            />
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-background flex items-center justify-center bg-secondary">
              <span className="font-display text-6xl md:text-7xl neon-text font-bold">A</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-neon-violet/50 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 rounded-full bg-neon-violet" />
        </div>
      </motion.div>
    </section>
  );
}
