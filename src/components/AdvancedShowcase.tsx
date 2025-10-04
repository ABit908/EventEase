import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ProjectCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  category: string;
  image: string;
  stats: { label: string; value: string }[];
}

const projects: ProjectCard[] = [
  {
    id: "01",
    title: "Wedding Extravaganza",
    subtitle: "Luxury Celebration",
    description: "A grand wedding celebration featuring 500+ guests, custom décor, live entertainment, and seamless coordination across multiple venues.",
    year: "2024",
    category: "Wedding",
    image: "💍",
    stats: [
      { label: "Guests", value: "500+" },
      { label: "Venues", value: "3" },
      { label: "Duration", value: "3 Days" },
      { label: "Rating", value: "5.0" }
    ]
  },
  {
    id: "02",
    title: "Corporate Summit",
    subtitle: "Business Excellence",
    description: "International business summit with keynote speakers, networking sessions, and cutting-edge technology integration.",
    year: "2024",
    category: "Corporate",
    image: "🏢",
    stats: [
      { label: "Attendees", value: "1000+" },
      { label: "Speakers", value: "15" },
      { label: "Countries", value: "25" },
      { label: "Sessions", value: "40" }
    ]
  },
  {
    id: "03",
    title: "Birthday Spectacular",
    subtitle: "Milestone Celebration",
    description: "A themed birthday celebration with custom entertainment, gourmet catering, and immersive experience design.",
    year: "2024",
    category: "Personal",
    image: "🎂",
    stats: [
      { label: "Guests", value: "150" },
      { label: "Themes", value: "5" },
      { label: "Hours", value: "12" },
      { label: "Surprises", value: "8" }
    ]
  }
];

const AdvancedShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<string>("01");
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const titleScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  return (
    <section ref={containerRef} className="section-light relative overflow-hidden py-32">
      {/* Konpo-style animated background */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{ y: backgroundY }}
      >
        <div className="grid grid-cols-20 grid-rows-20 gap-1 w-full h-full">
          {Array.from({ length: 400 }).map((_, i) => (
            <motion.div
              key={i}
              className="bg-black/20 rounded-sm"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 3,
                delay: i * 0.01,
                repeat: Infinity,
                repeatDelay: 5
              }}
            />
          ))}
        </div>
      </motion.div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          style={{ scale: titleScale }}
        >
          <motion.h2
            className="text-8xl lg:text-9xl font-black text-black mb-8 tracking-tighter"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Showcase
          </motion.h2>
          
          <motion.p
            className="text-xl text-black/60 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Discover our most ambitious projects and the stories behind exceptional events
          </motion.p>
        </motion.div>

        {/* Project navigation */}
        <motion.div
          className="flex justify-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex gap-4 bg-black/5 p-2 rounded-2xl backdrop-blur-sm">
            {projects.map((project) => (
              <motion.button
                key={project.id}
                onClick={() => setActiveProject(project.id)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  activeProject === project.id
                    ? 'bg-black text-white shadow-lg'
                    : 'text-black/60 hover:text-black hover:bg-black/5'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {project.title}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Active project display */}
        <div className="relative">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className={`${activeProject === project.id ? 'block' : 'hidden'}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Project content */}
                <motion.div
                  className="space-y-8"
                  layoutId={`content-${project.id}`}
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="text-6xl"
                      whileHover={{ 
                        scale: 1.2,
                        rotate: 360
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      {project.image}
                    </motion.div>
                    <div>
                      <div className="text-sm text-black/40 uppercase tracking-wider">
                        {project.category} • {project.year}
                      </div>
                      <h3 className="text-4xl font-bold text-black">{project.title}</h3>
                      <p className="text-xl text-black/60">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-lg text-black/70 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Stats grid */}
                  <div className="grid grid-cols-2 gap-6">
                    {project.stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className="text-center p-4 bg-black/5 rounded-2xl"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        whileHover={{ 
                          scale: 1.05,
                          backgroundColor: "rgba(0,0,0,0.1)"
                        }}
                      >
                        <div className="text-2xl font-black text-black">{stat.value}</div>
                        <div className="text-sm text-black/60 uppercase tracking-wider">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    className="bg-black text-white px-8 py-4 rounded-2xl font-medium group overflow-hidden relative"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span
                      className="relative z-10"
                      whileHover={{ x: 5 }}
                    >
                      View Case Study
                    </motion.span>
                    <motion.div
                      className="absolute inset-0 bg-black/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </motion.div>

                {/* Project visualization */}
                <motion.div
                  className="relative"
                  layoutId={`visual-${project.id}`}
                >
                  <motion.div
                    className="aspect-square bg-black/5 rounded-3xl p-8 relative overflow-hidden"
                    whileHover={{ 
                      rotateY: 10,
                      rotateX: -5,
                      scale: 1.02
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Floating elements */}
                    <motion.div
                      className="absolute top-8 right-8 w-16 h-16 bg-black/10 rounded-2xl flex items-center justify-center text-2xl"
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 5, 0]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {project.image}
                    </motion.div>

                    {/* Background pattern */}
                    <div className="absolute inset-0 opacity-5">
                      <div 
                        className="w-full h-full"
                        style={{
                          backgroundImage: `radial-gradient(circle at 25% 25%, black 2px, transparent 2px)`,
                          backgroundSize: '50px 50px'
                        }}
                      />
                    </div>

                    {/* Central display */}
                    <div className="h-full flex items-center justify-center">
                      <motion.div
                        className="text-center"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="text-8xl font-black text-black/20 mb-4">
                          {project.id}
                        </div>
                        <div className="text-sm text-black/40 uppercase tracking-widest">
                          Project Preview
                        </div>
                      </motion.div>
                    </div>

                    {/* Animated border */}
                    <motion.div
                      className="absolute inset-2 border-2 border-black/10 rounded-2xl"
                      animate={{
                        borderColor: ["rgba(0,0,0,0.1)", "rgba(0,0,0,0.3)", "rgba(0,0,0,0.1)"]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvancedShowcase;