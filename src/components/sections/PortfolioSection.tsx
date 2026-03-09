"use client";

import { motion } from "framer-motion";
import { Lock, ExternalLink } from "lucide-react";
import { Heading } from "@/components/heading";
import { Text } from "@/components/text";
import { Badge } from "@/components/badge";
import { AnimatedCard } from "@/components/AnimatedCard";
import { portfolioData } from "@/data/portfolio";

export function PortfolioSection() {
  return (
    <section id="portfolio" aria-label="Artifacts and Projects" className="py-32">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-20"
      >
        <Heading level={2} className="text-4xl md:text-5xl text-white flex items-center gap-4">
          <span className="text-cyan-400 font-mono font-light">03.</span> Artifacts
        </Heading>
        <div className="h-px w-full max-w-sm bg-gradient-to-r from-cyan-400/50 to-transparent mt-6 mb-8" />
        <Text className="text-xl text-zinc-400 max-w-2xl">
          A selection of proofs of concept, prototypes, and production dashboards.
        </Text>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.map((proj, i) => (
          <motion.div
            key={proj.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="h-full group"
          >
            <AnimatedCard className="p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col h-full hover:border-cyan-400/30 transition-colors duration-500">
              <div className="relative z-10 flex flex-col h-full" style={{ transform: "translateZ(20px)" }}>
                <div className="flex justify-between items-center mb-6">
                  <Badge color="zinc" className="bg-zinc-800/50 border-zinc-700 font-mono text-xs">{proj.cat}</Badge>
                  {proj.locked ? (
                    <div className="p-2 bg-zinc-800/50 rounded-full" aria-label="Confidential project">
                      <Lock size={16} className="text-zinc-500 group-hover:text-violet-400 transition-colors" />
                    </div>
                  ) : (
                    <div className="p-2 bg-cyan-400/10 rounded-full" aria-label="External link available">
                      <ExternalLink size={16} className="text-cyan-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                  )}
                </div>
                
                <Heading level={3} className="text-2xl text-white mb-4 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-violet-500 group-hover:to-cyan-400 transition-all duration-500">{proj.title}</Heading>
                <Text className="text-zinc-400 mb-8 flex-grow">{proj.desc}</Text>
                
                <div>
                  <Badge color={proj.locked ? "zinc" : "cyan"} className="shadow-sm">
                    {proj.locked ? "Confidential" : "Coming Soon"}
                  </Badge>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}