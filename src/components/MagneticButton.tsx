import React from 'react';
import { motion } from 'framer-motion';
import { useMagneticEffect } from '@/hooks/useAnimations';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'dark' | 'outline-dark';
}

const MagneticButton: React.FC<MagneticButtonProps> = ({ 
  children, 
  className = "", 
  onClick,
  variant = 'primary'
}) => {
  const { transform, handleMouseMove, handleMouseLeave } = useMagneticEffect(0.2);

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary': return 'btn-primary';
      case 'secondary': return 'btn-secondary';
      case 'dark': return 'btn-dark';
      case 'outline-dark': return 'btn-outline-dark';
      default: return 'btn-primary';
    }
  };

  return (
    <motion.button
      className={`${getVariantClasses()} ${className} relative overflow-hidden group`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{
        x: transform.x,
        y: transform.y,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute inset-0 bg-white/10"
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default MagneticButton;