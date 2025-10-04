import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const services = [
    {
      number: "001",
      title: "Event\nStrategy",
      subtitle: "Comprehensive Planning",
      description: "We craft bespoke event experiences that align with your vision and exceed expectations through meticulous planning and creative execution.",
      category: "Planning",
      features: ["Concept Development", "Timeline Management", "Vendor Coordination", "Risk Assessment"]
    },
    {
      number: "002", 
      title: "Vendor\nNetwork",
      subtitle: "Curated Partnerships",
      description: "Access our exclusive network of premium vendors, each vetted for quality, reliability, and exceptional service standards.",
      category: "Network",
      features: ["Premium Venues", "Luxury Catering", "Professional Photography", "Entertainment"]
    },
    {
      number: "003",
      title: "Emergency\nSupport", 
      subtitle: "24/7 Availability",
      description: "Round-the-clock support ensures your event runs flawlessly, with immediate response to any challenges that may arise.",
      category: "Support",
      features: ["Crisis Management", "Last-minute Changes", "Technical Support", "Quality Assurance"]
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="min-h-screen bg-background py-32 overflow-hidden relative"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-[0.02]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,hsl(var(--foreground))_1px,transparent_0)] bg-[length:100px_100px]" />
      </motion.div>
      
      <div className="section-container relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-32"
        >
       
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;