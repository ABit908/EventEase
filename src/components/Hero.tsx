import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from './MagneticButton';

// Word-by-word reveal animation (Uncommon Studio style)
const AnimatedWords = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const words = text.split(' ');
  
  return (
    <>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: delay + index * 0.1,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-start overflow-hidden bg-black"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: videoLoaded ? 0.4 : 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full"
        >
          {/* Replace this src with your exported Canva video URL */}
          <video
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={() => setVideoLoaded(true)}
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.7)' }}
          >
            <source src="/placeholder-video.mp4" type="video/mp4" />
            {/* To add your video: Export from Canva as MP4, upload to public folder, and update src */}
          </video>
        </motion.div>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>

      <div className="section-container relative z-10 pt-32 pb-20 min-h-screen flex flex-col justify-between">
        {/* Main Content */}
        <motion.div 
          style={{ y }}
          className="flex-1 flex items-center"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            {/* Left: Main Heading */}
            <div className="lg:col-span-8">
              <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] xl:text-[7rem] font-light leading-[0.95] tracking-tight text-white mb-8">
                <div className="overflow-hidden mb-2">
                  <AnimatedWords text="We specialise in" delay={0.5} />
                </div>
                <div className="overflow-hidden mb-2">
                  <AnimatedWords text="crafting" delay={1.2} />
                </div>
                <div className="overflow-hidden">
                  <motion.span
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 2,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="inline-block italic font-normal"
                  >
                    memorable
                  </motion.span>{' '}
                  <motion.span
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 2.1,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="inline-block"
                  >
                    experiences.
                  </motion.span>
                </div>
              </h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 2.8 }}
                className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed"
              >
                One unified platform to discover verified vendors, customize packages, 
                and book instantly — for all your event needs.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 3.2 }}
                className="flex flex-col sm:flex-row gap-6"
              >
                <MagneticButton variant="primary">
                  Explore Services
                </MagneticButton>
                <MagneticButton variant="secondary">
                  Become a Vendor
                </MagneticButton>
              </motion.div>
            </div>

            {/* Right: Featured Project Card */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, x: 50, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-3xl group-hover:blur-2xl transition-all duration-500" />
                
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden"
                >
                  {/* Card Image/Video Preview */}
                  <div className="aspect-[4/5] bg-gradient-to-br from-primary/30 to-primary/10 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-white/5"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white/40 text-sm font-light">
                        Featured Project
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6">
                    <div className="text-xs text-white/40 mb-2 uppercase tracking-wider">Featured</div>
                    <h3 className="text-xl font-semibold text-white mb-2">Premium Events</h3>
                    <p className="text-white/60 text-sm">
                      Discover our curated collection of premium event services
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4 }}
          className="text-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex flex-col items-center gap-2"
          >
            <span className="text-white/50 text-sm uppercase tracking-wider">Scroll for more</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-white/50"
            >
              <path
                d="M12 5v14m0 0l-7-7m7 7l7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;