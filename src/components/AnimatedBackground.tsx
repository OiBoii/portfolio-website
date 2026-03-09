"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export function AnimatedBackground() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const y1 = useTransform(scrollY, [0, 3000], [0, shouldReduceMotion ? 0 : -300]);
  const y2 = useTransform(scrollY, [0, 3000], [0, shouldReduceMotion ? 0 : -600]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-zinc-950" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      {/* Dynamic ambient orbs */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-3/4 right-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[100px]"
      />
    </div>
  );
}
