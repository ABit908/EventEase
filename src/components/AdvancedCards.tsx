import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';

interface AdvancedCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  color: string;
}

const cards: AdvancedCard[] = [
  {
    id: "01",
    title: "Birthday Celebrations",
    subtitle: "Complete Party Solutions",
    description: "Transform ordinary birthdays into extraordinary memories with our comprehensive packages including decoration, catering, entertainment, and custom themes.",
    category: "Personal Events",
    tags: ["Decoration", "Catering", "Entertainment", "Photography"],
    image: "🎂",
    color: "rgba(255,255,255,0.05)"
  },
  {
    id: "02",
    title: "Wedding Planning",
    subtitle: "Dream Day Execution",
    description: "From intimate ceremonies to grand celebrations, we orchestrate every detail of your special day with precision and elegance.",
    category: "Special Occasions",
    tags: ["Venue", "Flowers", "Music", "Coordination"],
    image: "💍",
    color: "rgba(255,255,255,0.08)"
  },
  {
    id: "03",
    title: "Corporate Events",
    subtitle: "Professional Excellence",
    description: "Elevate your business gatherings with sophisticated event planning that reflects your brand's professionalism and vision.",
    category: "Business",
    tags: ["Conferences", "Meetings", "Networking", "Branding"],
    image: "🏢",
    color: "rgba(255,255,255,0.06)"
  },
  {
    id: "04",
    title: "Emergency Services",
    subtitle: "24/7 Rapid Response",
    description: "Last-minute events handled with urgency and professionalism. Our emergency team ensures your event happens flawlessly, no matter the timeline.",
    category: "Urgent",
    tags: ["24/7", "Rapid", "Flexible", "Reliable"],
    image: "⚡",
    color: "rgba(255,255,255,0.07)"
  }
];

const AdvancedCards = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const springX = useSpring(mouseX, { stiffness: 500, damping: 50 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 50 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      mouseX.set((e.clientX - centerX) / rect.width);
      mouseY.set((e.clientY - centerY) / rect.height);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="section-dark py-32 relative overflow-hidden">
      {/* Konpo-style background grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-8xl lg:text-9xl font-black text-white mb-8 tracking-tighter"
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d"
            }}
          >
            Services
          </motion.h2>
          <motion.p 
            className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Comprehensive event solutions designed to transform your vision into reality with precision, creativity, and flawless execution.
          </motion.p>
        </motion.div>

        {/* Advanced card grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 100, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCard(selectedCard === card.id ? null : card.id)}
            >
              <motion.div
                className="relative h-96 bg-black/50 backdrop-blur-sm rounded-3xl overflow-hidden"
                style={{
                  background: hoveredCard === card.id ? card.color : "rgba(0,0,0,0.3)"
                }}
                whileHover={{
                  scale: 1.02,
                  rotateY: 5,
                  rotateX: -5,
                  z: 50
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 30 
                }}
              >
                {/* Card number */}
                <motion.div
                  className="absolute top-6 left-6 text-6xl font-black text-white/20 select-none"
                  animate={{
                    opacity: hoveredCard === card.id ? 0.4 : 0.2,
                    scale: hoveredCard === card.id ? 1.1 : 1
                  }}
                >
                  {card.id}
                </motion.div>

                {/* Category badge */}
                <motion.div
                  className="absolute top-6 right-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-xs text-white/80 font-medium">
                    {card.category}
                  </div>
                </motion.div>

                {/* Main content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex-1 flex items-center justify-center">
                    <motion.div
                      className="text-8xl"
                      animate={{
                        scale: hoveredCard === card.id ? 1.2 : 1,
                        rotate: hoveredCard === card.id ? 10 : 0
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {card.image}
                    </motion.div>
                  </div>

                  <div className="space-y-4">
                    <motion.h3
                      className="text-2xl font-bold text-white group-hover:text-white/90"
                      layoutId={`title-${card.id}`}
                    >
                      {card.title}
                    </motion.h3>
                    
                    <motion.p
                      className="text-white/70 text-sm font-medium"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      {card.subtitle}
                    </motion.p>

                    {/* Tags */}
                    <motion.div
                      className="flex flex-wrap gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredCard === card.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {card.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          className="bg-white/5 text-white/60 text-xs px-2 py-1 rounded-full border border-white/10"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: tagIndex * 0.05 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>
                  </div>
                </div>

                {/* Konpo-style morphing border */}
                <motion.div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: `linear-gradient(45deg, transparent, ${card.color}, transparent)`,
                    padding: '1px'
                  }}
                  animate={{
                    opacity: hoveredCard === card.id ? 1 : 0,
                    rotate: hoveredCard === card.id ? 360 : 0
                  }}
                  transition={{ duration: 2, ease: "linear" }}
                >
                  <div className="w-full h-full bg-black/80 rounded-3xl" />
                </motion.div>

                {/* Glass effect overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-3xl"
                  animate={{
                    opacity: hoveredCard === card.id ? 0.3 : 0.1
                  }}
                />
              </motion.div>

              {/* Expanded content */}
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: selectedCard === card.id ? "auto" : 0,
                  opacity: selectedCard === card.id ? 1 : 0
                }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="overflow-hidden"
              >
                <div className="bg-white/5 backdrop-blur-sm rounded-b-3xl p-8 mt-2">
                  <p className="text-white/80 leading-relaxed mb-6">
                    {card.description}
                  </p>
                  
                  <motion.button
                    className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Konpo-style floating interaction hint */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 text-white/40 text-sm"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center">
              <motion.div
                className="w-1 h-1 bg-white/40 rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
            <span>Hover to explore • Click to expand</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdvancedCards;