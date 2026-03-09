"use client";

import { useRef, useState, useId } from "react";
import { motion, useSpring, useReducedMotion, AnimatePresence } from "framer-motion";

export function MagneticButton({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const uniqueId = useId();
  
  const [isHovered, setIsHovered] = useState(false);
  
  // Spring physics for smooth magnetic pull
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    
    requestAnimationFrame(() => {
      if (!ref.current) return;
      const { clientX, clientY } = e;
      const { height, width, left, top } = ref.current.getBoundingClientRect();
      
      // Calculate distance from center of element
      const middleX = clientX - (left + width / 2);
      const middleY = clientY - (top + height / 2);
      
      // Apply a fraction of the distance for the magnetic effect
      x.set(middleX * 0.3);
      y.set(middleY * 0.3);
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x, y }}
      className={`relative inline-block ${className}`}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
    >
      {/* Background glow on hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            layoutId={`magnetic-glow-${uniqueId}`}
            className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
      {children}
    </motion.div>
  );
}