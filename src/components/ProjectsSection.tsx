import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Healthcare Analytics & Disease Prediction",
    description: "Digitized healthcare system for early disease prediction using ML models with interactive dashboards.",
    tech: ["Python", "Flask", "Scikit-learn", "Pandas", "Streamlit"],
    color: "hsl(270 100% 50%)",
  },
  {
    title: "Employee Leave Management System",
    description: "Full-stack leave management with admin panel, leave tracking, and approval workflows.",
    tech: ["Spring Boot", "MySQL", "React", "Thymeleaf"],
    color: "hsl(180 100% 50%)",
  },
  {
    title: "Book Review App",
    description: "Interactive book review platform with user authentication, ratings, and community reviews.",
    tech: ["React", "Node.js"],
    color: "hsl(320 100% 60%)",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    setTilt({ x: y, y: x });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="glass rounded-2xl p-6 md:p-8 cursor-pointer group"
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "box-shadow 0.3s ease",
        boxShadow: `0 0 0px ${project.color}00`,
      }}
      onMouseMove={handleMouse}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${project.color}40, inset 0 0 30px ${project.color}10`; }}
      onMouseOut={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0px ${project.color}00`; }}
    >
      <div className="w-12 h-1 rounded-full mb-6" style={{ background: project.color }} />
      <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-6">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span key={t} className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-foreground border border-border">
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        <button className="glow-button-outline !px-4 !py-2 !text-xs flex items-center gap-2">
          <ExternalLink size={14} /> Live Demo
        </button>
        <button className="glow-button-outline !px-4 !py-2 !text-xs flex items-center gap-2" style={{ color: "hsl(var(--foreground))", borderColor: "hsl(var(--border))" }}>
          <Github size={14} /> GitHub
        </button>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="section-title">
          My <span className="neon-text">Projects</span>
        </h2>
        <p className="section-subtitle">Real-world applications I've built.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
