import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxTextProps {
  children: React.ReactNode;
  baseVelocity: number;
  className?: string;
}

const ParallaxText: React.FC<ParallaxTextProps> = ({ children, baseVelocity = 100, className = "" }) => {
  const baseX = useTransform(useScroll().scrollY, [0, 1000], [0, baseVelocity]);
  
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-block"
        style={{ x: baseX }}
      >
        <span className="block mr-8">{children} </span>
        <span className="block mr-8">{children} </span>
        <span className="block mr-8">{children} </span>
        <span className="block mr-8">{children} </span>
      </motion.div>
    </div>
  );
};

interface SplitTextProps {
  children: string;
  className?: string;
  stagger?: number;
  delay?: number;
}

export const SplitText: React.FC<SplitTextProps> = ({ 
  children, 
  className = "", 
  stagger = 0.05,
  delay = 0 
}) => {
  const words = children.split(" ");
  
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: delay + (i * stagger),
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          viewport={{ once: true }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

interface RevealTextProps {
  children: string;
  className?: string;
  delay?: number;
}

export const RevealText: React.FC<RevealTextProps> = ({ 
  children, 
  className = "",
  delay = 0 
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: "0%" }}
        transition={{
          duration: 1,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface CountUpProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({ 
  end, 
  suffix = "", 
  duration = 2,
  className = "" 
}) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: nodeRef,
    offset: ["start end", "end start"]
  });
  
  const value = useTransform(scrollYProgress, [0, 1], [0, end]);
  
  return (
    <motion.span
      ref={nodeRef}
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <motion.span>{Math.round(value.get())}</motion.span>
      {suffix}
    </motion.span>
  );
};

export default ParallaxText;