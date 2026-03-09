"use client";

import { motion } from "framer-motion";
import { Heading } from "@/components/heading";
import { Text } from "@/components/text";
import { AnimatedCard } from "@/components/AnimatedCard";
import { aboutData } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" aria-label="About Me" className="py-32 relative">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-20"
      >
        <Heading level={2} className="text-4xl md:text-5xl text-white flex items-center gap-4">
          <span className="text-blue-500 font-mono font-light">01.</span> About Me
        </Heading>
        <div className="h-px w-full max-w-sm bg-gradient-to-r from-blue-500/50 to-transparent mt-6 mb-8" />
        <Text className="text-xl text-zinc-400 max-w-3xl leading-relaxed">
          I am a Product Solutions Engineer who does my best work in early or ambiguous environments. 
          My background spans early-stage B2B SaaS and healthtech, where I focus on demo, POC, and workflow-driven roles.
        </Text>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-[1000px]">
        {aboutData.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <AnimatedCard className={`h-full p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-md transition-colors group-hover:border-blue-500/30`}>
              <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
                <div className={`p-4 rounded-xl bg-zinc-800/50 inline-block mb-6 text-zinc-400 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-violet-500 group-hover:to-cyan-400 transition-colors`}>
                  <card.icon size={28} className="group-hover:stroke-[url(#gradient)]" />
                  
                  {/* SVG Gradient definition for the icon */}
                  <svg width="0" height="0">
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop stopColor="#60a5fa" offset="0%" />
                      <stop stopColor="#8b5cf6" offset="50%" />
                      <stop stopColor="#22d3ee" offset="100%" />
                    </linearGradient>
                  </svg>
                </div>
                <Heading level={3} className="text-2xl text-white mb-3 tracking-tight">{card.title}</Heading>
                <Text className="text-zinc-400 text-lg">{card.desc}</Text>
              </div>
            </AnimatedCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}