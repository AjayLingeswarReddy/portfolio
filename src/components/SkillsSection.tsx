import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  {
    name: "HTML / CSS / JavaScript",
    level: 90,
    gradient: "linear-gradient(90deg, hsl(270 100% 50%), hsl(220 100% 60%))",
    glow: "hsl(270 100% 50% / 0.5)",
  },
  {
    name: "React",
    level: 80,
    gradient: "linear-gradient(90deg, hsl(180 100% 50%), hsl(220 100% 60%))",
    glow: "hsl(180 100% 50% / 0.5)",
  },
  {
    name: "Python",
    level: 85,
    gradient: "linear-gradient(90deg, hsl(55 90% 50%), hsl(140 70% 45%))",
    glow: "hsl(80 80% 45% / 0.5)",
  },
  {
    name: "Machine Learning",
    level: 75,
    gradient: "linear-gradient(90deg, hsl(320 100% 60%), hsl(270 100% 50%))",
    glow: "hsl(320 100% 60% / 0.5)",
  },
  {
    name: "Flask",
    level: 70,
    gradient: "linear-gradient(90deg, hsl(25 100% 55%), hsl(0 85% 55%))",
    glow: "hsl(25 100% 55% / 0.5)",
  },
  {
    name: "Git / Linux",
    level: 75,
    gradient: "linear-gradient(90deg, hsl(170 80% 45%), hsl(140 70% 45%))",
    glow: "hsl(170 80% 45% / 0.5)",
  },
];

function SkillBar({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-heading text-sm font-semibold tracking-wide text-foreground">
          {skill.name}
        </span>
        <motion.span
          className="font-heading text-sm font-semibold tabular-nums"
          style={{ color: skill.glow.replace("/ 0.5", "/ 1") }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.5 }}
        >
          {skill.level}%
        </motion.span>
      </div>

      {/* Track */}
      <div className="h-3.5 rounded-full bg-secondary/80 overflow-hidden relative backdrop-blur-sm border border-border/30 group-hover:scale-[1.01] transition-transform duration-300">
        {/* Animated fill */}
        <motion.div
          className="h-full rounded-full relative will-change-transform"
          style={{
            background: skill.gradient,
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{
            duration: 1.5,
            delay: index * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {/* Shimmer effect */}
          <div
            className="absolute inset-0 rounded-full opacity-40"
            style={{
              background: "linear-gradient(90deg, transparent 0%, hsla(0,0%,100%,0.3) 50%, transparent 100%)",
              animation: inView ? "shimmer 2s ease-in-out 1.5s 1" : "none",
            }}
          />
        </motion.div>

        {/* Glow behind the bar */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none group-hover:opacity-100 transition-opacity duration-300"
          style={{
            boxShadow: `inset 0 0 12px ${skill.glow}, 0 0 16px ${skill.glow}`,
            opacity: 0,
          }}
          animate={inView ? { opacity: 0.5 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.8 }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          My <span className="neon-text-cyan">Skills</span>
        </h2>
        <p className="section-subtitle">Technologies and tools I work with.</p>

        {/* Glassmorphism container */}
        <div className="max-w-3xl mx-auto glass rounded-2xl p-8 md:p-10 space-y-7">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>

      {/* Shimmer keyframe */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </section>
  );
}
