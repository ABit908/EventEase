import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Section } from './ui/section';
import { SplitText, CountUp } from './AnimatedText';

const Statistics = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const stats = [
    {
      number: 500,
      suffix: "+",
      label: "Verified Vendors",
      description: "Rigorously vetted professionals",
      icon: "🏪"
    },
    {
      number: 50000,
      suffix: "+",
      label: "Happy Customers",
      description: "Successful event experiences",
      icon: "👥"
    },
    {
      number: 98,
      suffix: "%",
      label: "Success Rate",
      description: "First-time booking success",
      icon: "✨"
    },
    {
      number: 24,
      suffix: "/7",
      label: "Support Available",
      description: "Round-the-clock assistance",
      icon: "🛟"
    },
    {
      number: 3.5,
      suffix: " min",
      label: "Average Booking Time",
      description: "From search to confirmation",
      icon: "⚡"
    },
    {
      number: 50000,
      suffix: " Cr",
      label: "Market Opportunity",
      description: "Total addressable market",
      icon: "📈"
    }
  ];

  return (
    <section ref={containerRef} className="section-dark relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 opacity-10"
      >
        <svg className="w-full h-full" viewBox="0 0 1440 600">
          <defs>
            <pattern id="stats-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stats-pattern)" />
        </svg>
      </motion.div>

      <div className="section-container section-padding relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-6">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-white/60 rounded-full"
            />
            <span className="text-micro text-white/70 tracking-wider">BY THE NUMBERS</span>
          </div>
          
          <h2 className="text-section text-white mb-6 overflow-hidden">
            <SplitText stagger={0.1} delay={0.3}>
              The Impact We're Making
            </SplitText>
          </h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
            className="text-body-lg text-white/80 max-w-3xl mx-auto"
          >
            Real numbers from real customers and vendors who trust EventEase 
            to handle their most important moments.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="relative group"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center relative overflow-hidden">
                {/* Hover effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={false}
                />
                
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="text-4xl mb-4 relative z-10"
                >
                  {stat.icon}
                </motion.div>

                {/* Number */}
                <div className="mb-4 relative z-10">
                  <motion.div
                    className="text-4xl md:text-5xl font-bold text-white mb-2"
                    whileInView={{ scale: [0.8, 1.1, 1] }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <CountUp 
                      end={stat.number} 
                      suffix={stat.suffix}
                      duration={2}
                    />
                  </motion.div>
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold text-white mb-2 relative z-10">
                  {stat.label}
                </h3>
                
                {/* Description */}
                <p className="text-white/60 text-sm relative z-10">
                  {stat.description}
                </p>

                {/* Decorative elements */}
                <motion.div
                  className="absolute top-4 right-4 w-8 h-8 bg-white/5 rounded-full"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center bg-white/5 rounded-2xl p-12 border border-white/10 backdrop-blur-sm relative overflow-hidden"
        >
          {/* Background animation */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />
          
          <div className="relative z-10">
            <motion.h3
              className="text-heading font-bold text-white mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              Join the EventEase Revolution
            </motion.h3>
            
            <motion.p
              className="text-white/80 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              viewport={{ once: true }}
            >
              Every number tells a story of trust, quality, and successful events. 
              Be part of India's largest verified event marketplace.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Start Planning Your Event
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Become a Partner Vendor
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Statistics;