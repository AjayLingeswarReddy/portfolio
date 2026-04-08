import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const milestones = [
  { year: "2023", title: "Started B.Tech", description: "Began my journey in Computer Science, diving into programming fundamentals." },
  { year: "2024", title: "Discovered ML", description: "Built first machine learning models and fell in love with data science." },
  { year: "2025", title: "Full Stack Projects", description: "Developed end-to-end web applications using modern frameworks." },
  { year: "2026", title: "Healthcare AI Project", description: "Created a disease prediction system using advanced ML techniques." },
  { year: "2027", title: "Building the Future", description: "Continuing to push boundaries in AI and web development." },
];

function TimelineItem({ item, index }: { item: typeof milestones[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`flex items-center gap-6 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
    >
      <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
        <div className="glass rounded-xl p-5">
          <span className="font-display text-xs neon-text tracking-widest">{item.year}</span>
          <h4 className="font-heading text-lg font-bold text-foreground mt-1">{item.title}</h4>
          <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
        </div>
      </div>
      {/* Node */}
      <div className="relative flex-shrink-0">
        <div className="w-4 h-4 rounded-full bg-neon-violet shadow-lg" style={{ boxShadow: "0 0 15px hsl(270 100% 50% / 0.6)" }} />
      </div>
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export default function JourneySection() {
  return (
    <section id="journey" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          My <span className="neon-text-cyan">Journey</span>
        </h2>
        <p className="section-subtitle">The path that brought me here.</p>
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-[50%] top-0 bottom-0 w-px bg-gradient-to-b from-neon-violet/50 via-neon-cyan/30 to-transparent hidden md:block" />
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <TimelineItem key={i} item={m} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
