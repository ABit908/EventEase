import React from 'react';
import { motion } from 'framer-motion';
import { useCursor } from '@/hooks/useAnimations';

const CustomCursor = () => {
  const { position, isPointer, isClicking } = useCursor();

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: position.x - 12,
          y: position.y - 12,
          scale: isClicking ? 0.8 : isPointer ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
        }}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 20,
        }}
      />
    </>
  );
};

export default CustomCursor;