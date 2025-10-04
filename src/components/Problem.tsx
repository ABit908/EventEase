import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const Problem = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const services = [
    {
      number: "001",
      title: "Event Planning",
      subtitle: "Comprehensive Solutions",
      description: "We don't just plan events, we create unforgettable experiences that resonate with your vision.",
      category: "Strategy"
    },
    {
      number: "002", 
      title: "Vendor Network",
      subtitle: "Trusted Partners",
      description: "Access to vetted vendors across all categories with transparent pricing and quality guarantees.",
      category: "Network"
    },
    {
      number: "003",
      title: "Emergency Support", 
      subtitle: "24/7 Availability",
      description: "Round-the-clock support for urgent requirements and last-minute event solutions.",
      category: "Support"
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="min-h-screen bg-background py-32 overflow-hidden relative"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="section-container relative z-10">
        {/* Header Section - Uncommon Studio Style */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-32"
        >
          <motion.h2 
  style={{ y }}
  className="text-[8rem] lg:text-[12rem] xl:text-[15rem] font-black text-gray-700 leading-none tracking-tight mb-8 select-none"
>
  PROBLEMS
</motion.h2>

          
          <div className="max-w-4xl">
            <motion.h3
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-6xl lg:text-8xl font-black text-foreground mb-12 leading-tight"
            >
              Design that delivers uncommonly good results
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 lg:grid-cols-8 gap-4 text-foreground/70"
            >
              {["We", "don't", "just", "plan,", "we", "partner", "with", "you", "to", "achieve", "unmatched", "quality."].map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="text-2xl lg:text-3xl font-light"
                >
                  {word}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Services Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mb-20"
        >
          <h4 className="text-2xl font-light text-foreground/60 mb-4">Our Services</h4>
          <h4 className="text-2xl font-light text-foreground/60">Our Services</h4>
        </motion.div>

        {/* Services Cards - Uncommon Studio Style */}
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 1, 
                delay: 1.5 + index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="group cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Number */}
                <div className="lg:col-span-2">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="text-6xl font-light text-foreground/30 group-hover:text-foreground/60 transition-colors duration-500"
                  >
                    {service.number}
                  </motion.div>
                </div>

                {/* Title */}
                <div className="lg:col-span-6">
                  <motion.h5
                    className="text-6xl lg:text-8xl font-black text-foreground mb-4 leading-none tracking-tight group-hover:text-foreground/80 transition-colors duration-500"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {service.title}
                  </motion.h5>
                  
                  <motion.p
                    className="text-2xl lg:text-3xl font-light text-foreground/50 mb-6"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {service.subtitle}
                  </motion.p>
                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="text-sm uppercase tracking-[0.2em] text-foreground/40 font-medium">
                      {service.category}
                    </div>
                    <p className="text-lg text-foreground/70 leading-relaxed group-hover:text-foreground/90 transition-colors duration-500">
                      {service.description}
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Divider Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                viewport={{ once: true }}
                className="h-px bg-gradient-to-r from-foreground/20 via-foreground/10 to-transparent mt-16 origin-left"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="mt-32 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="text-lg font-medium text-foreground border border-foreground/20 px-8 py-4 rounded-full hover:bg-foreground hover:text-background transition-all duration-500"
          >
            View All Services
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;