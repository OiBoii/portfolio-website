"use client";

import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Heading, Subheading } from "@/components/heading";
import { Text } from "@/components/text";
import { experienceData } from "@/data/portfolio";

export function ExperienceSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const scaleY = useTransform(springProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" ref={containerRef} aria-label="Career Journey" className="py-32 relative">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-20"
      >
        <Heading level={2} className="text-4xl md:text-5xl text-white flex items-center gap-4">
          <span className="text-violet-500 font-mono font-light">02.</span> Career Journey
        </Heading>
        <div className="h-px w-full max-w-sm bg-gradient-to-r from-violet-500/50 to-transparent mt-6 mb-8" />
      </motion.div>

      <div className="relative space-y-16">
        {/* Ambient background track */}
        <div className="absolute left-[1.1rem] md:left-12 top-4 bottom-0 w-[2px] bg-zinc-800" aria-hidden="true" />
        
        {/* Scroll-filling gradient beam */}
        {!shouldReduceMotion && (
          <motion.div 
            className="absolute left-[1.1rem] md:left-12 top-4 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 origin-top shadow-[0_0_15px_rgba(139,92,246,0.5)] z-0" 
            style={{ scaleY }}
            aria-hidden="true"
          />
        )}

        {experienceData.map((exp, i) => (
          <motion.div 
            key={exp.company + exp.role} 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative pl-12 md:pl-28 group"
          >
            {/* Timeline node that glows on hover */}
            <div 
              className={`absolute w-5 h-5 rounded-full left-[0.75rem] md:left-[2.35rem] top-1.5 border-4 border-zinc-950 bg-zinc-800 group-hover:bg-violet-500 transition-colors duration-500 z-10 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.8)]`} 
              aria-hidden="true"
            />
            
            <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-3 gap-2">
              <Heading level={3} className="text-2xl text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-violet-500 group-hover:to-cyan-400 transition-colors duration-500">
                {exp.role}
              </Heading>
              <Text className="font-mono text-sm text-zinc-400 bg-zinc-900/50 px-3 py-1 rounded-full border border-zinc-800">{exp.date}</Text>
            </div>
            
            <Subheading className="text-zinc-300 mb-4 text-lg">{exp.company}</Subheading>
            
            <div className="p-6 rounded-xl bg-zinc-900/30 border border-zinc-800/30 group-hover:border-violet-500/30 group-hover:bg-zinc-900/60 transition-all duration-500">
              <Text className="text-zinc-400 text-base leading-relaxed">{exp.desc}</Text>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}