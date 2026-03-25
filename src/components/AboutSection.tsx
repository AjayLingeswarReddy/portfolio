import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ end, label }: { end: number; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / 40);
    const interval = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(interval); }
      else setCount(start);
    }, 30);
    return () => clearInterval(interval);
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold neon-text font-display">{count}+</div>
      <div className="text-sm text-muted-foreground mt-2 font-heading uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <h2 className="section-title">
            About <span className="neon-text">Me</span>
          </h2>
          <p className="section-subtitle">Crafting the future, one line of code at a time.</p>

          <div className="max-w-4xl mx-auto glass rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Who I <span className="neon-text-cyan">Am</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I'm a <span className="text-foreground font-medium">B.Tech 3rd Year</span> student passionate about building intelligent systems.
                  My focus lies at the intersection of <span className="neon-text-cyan">Machine Learning</span> and <span className="neon-text">Full Stack Development</span>.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I love solving real-world problems with technology, creating efficient algorithms,
                  and building beautiful, functional web applications that push boundaries.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-8">
                <Counter end={10} label="Projects Completed" />
                <Counter end={15} label="Skills Learned" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
