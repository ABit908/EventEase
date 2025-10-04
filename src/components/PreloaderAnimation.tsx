import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderAnimationProps {
  onComplete: () => void;
}

const PreloaderAnimation: React.FC<PreloaderAnimationProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [textPhase, setTextPhase] = useState(0);

  useEffect(() => {
    // Text animation phases
    const textTimer = setTimeout(() => setTextPhase(1), 600);
    const textTimer2 = setTimeout(() => setTextPhase(2), 1200);

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsComplete(true);
            setTimeout(onComplete, 600);
          }, 400);
          return 100;
        }
        return prev + Math.random() * 12 + 8;
      });
    }, 80);

    return () => {
      clearInterval(timer);
      clearTimeout(textTimer);
      clearTimeout(textTimer2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-background flex items-center justify-center overflow-hidden"
        >
          {/* Minimal background texture */}
          <div className="absolute inset-0 opacity-[0.015]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--foreground))_1px,transparent_0)] bg-[length:40px_40px]" />
          </div>

          <div className="relative text-center max-w-4xl px-8">
            {/* Studio Voila style text reveal */}
            <div className="mb-16 overflow-hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-7xl md:text-8xl lg:text-9xl font-black leading-none"
              >
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <span className="text-foreground">Bringing</span>
                  </motion.div>
                </div>
                
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: textPhase >= 1 ? 0 : "100%" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <span className="text-foreground">Events</span>
                  </motion.div>
                </div>
                
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: textPhase >= 2 ? 0 : "100%" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <span className="text-foreground/60">to Life.</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Minimal progress indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="flex items-center justify-center gap-8"
            >
              <div className="relative w-48 h-[1px] bg-foreground/10 overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-foreground origin-left"
                  style={{
                    scaleX: progress / 100
                  }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                />
              </div>
              
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.8 }}
                className="text-xs font-medium text-foreground/40 tracking-[0.3em] tabular-nums min-w-[3ch]"
              >
                {Math.round(progress)}
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PreloaderAnimation;