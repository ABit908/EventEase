import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

interface Card {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

const cards: Card[] = [
  {
    id: 1,
    title: "Birthday Celebrations",
    description: "Complete party packages with decorations, catering, and entertainment",
    image: "🎂",
    category: "Personal Events"
  },
  {
    id: 2,
    title: "Wedding Planning",
    description: "Full-service wedding coordination from venue to vendors",
    image: "💍",
    category: "Special Occasions"
  },
  {
    id: 3,
    title: "Corporate Events",
    description: "Professional event management for meetings and conferences",
    image: "🏢",
    category: "Business"
  },
  {
    id: 4,
    title: "Emergency Services",
    description: "24/7 urgent event planning for last-minute requirements",
    image: "⚡",
    category: "Urgent"
  },
  {
    id: 5,
    title: "Funeral Services",
    description: "Compassionate support for memorial and funeral arrangements",
    image: "🕊️",
    category: "Memorial"
  }
];

const HorizontalCards = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Tokenology-style horizontal scroll animation
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <section ref={containerRef} className="relative overflow-hidden py-32" style={{ backgroundColor: 'hsl(210, 29%, 15%)' }}>
      <div className="section-container mb-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-left max-w-4xl"
        >
          <h2 className="text-7xl lg:text-9xl font-black text-white mb-8 tracking-tight leading-none">
            Scale your events
          </h2>
          <p className="text-xl text-white/70 max-w-2xl leading-relaxed">
            Build and grow your event planning business with the right tools and services, all in one place.
          </p>
        </motion.div>
      </div>

      {/* Tokenology-style overlapping cards container */}
      <div className="relative h-[600px]">
        <motion.div 
          style={{ x }}
          className="flex gap-4 pl-8 absolute top-0 left-0 h-full items-center"
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
              animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              whileHover={{ 
                scale: 1.05,
                y: -25,
                rotateY: 10,
                rotateX: 5,
                zIndex: 10,
                transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
              }}
              className="flex-shrink-0 group cursor-pointer"
              style={{
                width: index % 2 === 0 ? '320px' : '280px',
                height: index % 2 === 0 ? '450px' : '400px',
                marginLeft: index > 0 ? '-40px' : '0',
                zIndex: cards.length - index
              }}
            >
              {/* Tokenology-style rounded rectangle cards */}
              <motion.div
                className="w-full h-full relative overflow-hidden group-hover:shadow-2xl"
                style={{
                  backgroundColor: index % 3 === 0 ? 'hsl(200, 50%, 85%)' : 
                                 index % 3 === 1 ? 'hsl(45, 70%, 75%)' : 'hsl(160, 40%, 80%)',
                  borderRadius: '24px'
                }}
                whileHover={{
                  backgroundColor: index % 3 === 0 ? 'hsl(200, 60%, 90%)' : 
                                   index % 3 === 1 ? 'hsl(45, 80%, 85%)' : 'hsl(160, 50%, 90%)'
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Card content with better positioning */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div>
                    <motion.div
                      className="text-7xl mb-6 filter grayscale"
                      whileHover={{ scale: 1.1, filter: 'grayscale(0%)' }}
                      transition={{ duration: 0.3 }}
                    >
                      {card.image}
                    </motion.div>
                    
                    <motion.div
                      className="text-xs text-black/50 uppercase tracking-[0.15em] mb-4 font-medium"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      {card.category}
                    </motion.div>
                  </div>

                  <div>
                    <motion.h3
                      className="text-3xl font-black text-black mb-4 leading-tight"
                      initial={{ opacity: 0, y: 30 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      {card.title}
                    </motion.h3>
                    
                    <motion.p
                      className="text-black/70 text-sm leading-relaxed mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      {card.description}
                    </motion.p>

                    {/* Tokenology-style subtle button */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center text-black/80 text-sm font-semibold cursor-pointer group-hover:text-black transition-colors"
                    >
                      Learn More
                      <motion.div 
                        className="ml-2 w-4 h-4 flex items-center justify-center"
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        →
                      </motion.div>
                    </motion.div>
                  </div>
                </div>

                {/* Subtle hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Tokenology-style trusted by section */}
      <motion.div
        className="section-container mt-20"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.2 }}
      >
        <div className="text-center">
          <p className="text-white/50 text-sm mb-8 tracking-wide">Trusted by</p>
          <div className="flex justify-center items-center gap-12 opacity-40">
            <div className="text-white font-semibold">WeddingPro</div>
            <div className="text-white font-semibold">EventMasters</div>
            <div className="text-white font-semibold">PartyPlus</div>
            <div className="text-white font-semibold">CelebrationCo</div>
            <div className="text-white font-semibold">VenueVibe</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HorizontalCards;