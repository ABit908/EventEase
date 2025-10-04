import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const Packages = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const whyUsCards = [
    {
      number: "01",
      title: "Exceptional\nCurated Network",
      description: "Every vendor in our network has been meticulously vetted through our rigorous 7-stage verification process, ensuring uncompromising quality and reliability for your special moments.",
      metrics: "500+ Premium Vendors",
      features: ["Multi-stage vetting", "Quality assurance", "Performance tracking", "Continuous monitoring"]
    },
    {
      number: "02",
      title: "Seamless\nEvent Orchestration", 
      description: "Our sophisticated coordination system ensures flawless execution, with real-time communication channels and precision timing that transforms complex events into effortless experiences.",
      metrics: "99.8% Success Rate",
      features: ["Real-time coordination", "Advanced logistics", "Contingency planning", "Quality control"]
    },
    {
      number: "03",
      title: "Transparent\nPricing Model",
      description: "No hidden fees, no surprise charges. Our transparent pricing structure provides clear visibility into every aspect of your event costs, ensuring complete financial clarity.",
      metrics: "100% Price Transparency",
      features: ["Upfront pricing", "No hidden costs", "Detailed breakdowns", "Fixed quotations"]
    },
    {
      number: "04",
      title: "24/7 Emergency\nSupport System",
      description: "Our dedicated crisis management team stands ready around the clock, equipped with rapid response protocols to handle any situation with professional expertise and calm assurance.",
      metrics: "< 5min Response Time",
      features: ["Round-the-clock support", "Crisis management", "Rapid response", "Expert assistance"]
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="min-h-screen bg-foreground py-32 overflow-hidden relative"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground via-foreground/95 to-foreground" />
      <motion.div
        style={{ y: yOffset }}
        className="absolute inset-0 opacity-[0.03]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,hsl(var(--background))_1px,transparent_0)] bg-[length:80px_80px]" />
      </motion.div>
      
      <div className="section-container relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-32"
        >
          <motion.h2 
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, -40]) }}
            className="text-[6rem] lg:text-[10rem] xl:text-[12rem] font-black text-background/5 leading-none tracking-tight mb-8 select-none"
          >
            WHY US
          </motion.h2>
          
          <div className="max-w-5xl">
            <motion.h3
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-5xl lg:text-7xl font-black text-background mb-8 leading-tight"
            >
              Excellence that sets us apart from ordinary event planning
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl lg:text-2xl font-light text-background/60 leading-relaxed max-w-3xl"
            >
              We've redefined event management through innovation, precision, and an unwavering 
              commitment to creating extraordinary experiences that exceed every expectation.
            </motion.p>
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {whyUsCards.map((card, index) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 120 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 1.2, 
                delay: 1 + index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="group cursor-pointer"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-background/5 backdrop-blur-sm border border-background/10 rounded-3xl p-8 lg:p-10 hover:bg-background/10 hover:border-background/20 transition-all duration-700"
              >
                {/* Number */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.4 }}
                  className="text-5xl lg:text-6xl font-light text-background/30 mb-6 group-hover:text-background/50 transition-colors duration-700"
                >
                  {card.number}
                </motion.div>

                {/* Title */}
                <motion.h4
                  className="text-3xl lg:text-4xl font-black text-background mb-6 leading-tight group-hover:text-background/90 transition-colors duration-700"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.4 }}
                >
                  {card.title.split('\n').map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </motion.h4>

                {/* Metrics */}
                <motion.div
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="text-sm uppercase tracking-[0.3em] text-background/40 font-medium mb-6 group-hover:text-background/60 transition-colors duration-700"
                >
                  {card.metrics}
                </motion.div>

                {/* Description */}
                <motion.p
                  className="text-lg text-background/60 leading-relaxed mb-8 group-hover:text-background/80 transition-colors duration-700"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  {card.description}
                </motion.p>

                {/* Features */}
                <div className="space-y-3">
                  {card.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        duration: 0.6, 
                        delay: 1.5 + index * 0.2 + featureIndex * 0.1 
                      }}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 text-sm text-background/50 group-hover:text-background/70 transition-all duration-500"
                    >
                      <motion.div 
                        whileHover={{ scale: 1.5 }}
                        className="w-1 h-1 bg-background/30 rounded-full group-hover:bg-background/50 transition-colors duration-500" 
                      />
                      {feature}
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <motion.div
                  className="mt-8 pt-8 border-t border-background/10"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-sm font-medium text-background/70 hover:text-background transition-colors duration-300"
                  >
                    Learn More →
                  </motion.button>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-32 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="inline-block"
          >
            <button className="text-lg font-medium text-background border border-background/20 px-12 py-4 rounded-full hover:bg-background hover:text-foreground transition-all duration-700 bg-background/5 backdrop-blur-sm">
              Experience the Difference
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;