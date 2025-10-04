import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Section, SectionHeading, SectionSubheading } from './ui/section';
import { SplitText, RevealText } from './AnimatedText';
import ParallaxText from './AnimatedText';

const AboutUs = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={containerRef} className="section-light relative overflow-hidden">
      {/* Parallax background elements */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 opacity-5"
      >
        <svg className="w-full h-full" viewBox="0 0 1440 800">
          <path
            d="M0,400 Q360,200 720,400 T1440,400 V800 H0 Z"
            fill="currentColor"
          />
        </svg>
      </motion.div>

      <div className="section-container section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 rounded-full border border-black/10 mb-6"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="w-2 h-2 bg-black/40 rounded-full"
                />
                <span className="text-micro text-black/70 tracking-wider">OUR MISSION</span>
              </motion.div>
              
              <h2 className="text-section text-black mb-6 overflow-hidden">
                <SplitText stagger={0.08} delay={0.5}>
                  Revolutionizing Event Planning in India
                </SplitText>
              </h2>
            </div>

            <div className="space-y-6">
              <RevealText delay={1} className="text-body-lg text-black/80 leading-relaxed">
                EventEase was born from a simple observation: event planning in India is fragmented, 
                time-consuming, and often unreliable. We're building the infrastructure to change that.
              </RevealText>

              <RevealText delay={1.3} className="text-body text-black/70 leading-relaxed">
                Our platform connects verified vendors with customers through transparent pricing, 
                real-time availability, and seamless booking experiences. From intimate celebrations 
                to grand weddings, we handle the complexity so you can focus on what matters.
              </RevealText>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 }}
              viewport={{ once: true }}
              className="mt-8 grid grid-cols-3 gap-6"
            >
              {[
                { number: "500+", label: "Verified Vendors" },
                { number: "50+", label: "Cities Covered" },
                { number: "5000+", label: "Events Planned" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold text-black mb-1">{stat.number}</div>
                  <div className="text-caption text-black/60">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main vision card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-elegant border border-black/10 relative overflow-hidden">
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full -translate-y-16 translate-x-16"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              
              <div className="relative z-10">
                <h3 className="text-heading font-bold text-black mb-6">Our Vision</h3>
                
                <div className="space-y-4 mb-6">
                  {[
                    "Make event planning accessible to everyone",
                    "Create transparent marketplace for vendors",
                    "Standardize quality across the industry",
                    "Enable instant, reliable bookings"
                  ].map((vision, index) => (
                    <motion.div
                      key={vision}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <motion.div
                        className="w-6 h-6 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                        whileHover={{ scale: 1.1 }}
                      >
                        <span className="text-white text-xs">✓</span>
                      </motion.div>
                      <span className="text-black/80 leading-relaxed">{vision}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  viewport={{ once: true }}
                  className="pt-6 border-t border-black/10"
                >
                  <div className="text-caption text-black/60 mb-2">Impact Goal</div>
                  <div className="text-lg font-semibold text-black">
                    Transform 1 Million events by 2026
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              viewport={{ once: true }}
              className="absolute -top-6 -left-6 bg-white rounded-xl p-4 shadow-lg border border-black/10"
            >
              <div className="text-center">
                <div className="text-xl font-bold text-black">2024</div>
                <div className="text-xs text-black/60">Founded</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg border border-black/10"
            >
              <div className="text-center">
                <div className="text-xl font-bold text-black">98%</div>
                <div className="text-xs text-black/60">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scrolling text */}
      <div className="mt-20 py-8 border-y border-black/10 overflow-hidden">
        <ParallaxText baseVelocity={-100} className="text-4xl font-bold text-black/20">
          TRUSTED VENDORS • SEAMLESS BOOKING • TRANSPARENT PRICING • 
        </ParallaxText>
      </div>
    </section>
  );
};

export default AboutUs;