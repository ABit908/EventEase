import React from 'react';
import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useAnimations';

const ScrollProgress = () => {
  const progress = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-white z-50 origin-left"
      style={{
        width: `${progress * 100}%`,
        background: 'linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,1) 100%)'
      }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.3 }}
    />
  );
};

export default ScrollProgress;