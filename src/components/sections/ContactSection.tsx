"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Heading } from "@/components/heading";
import { Text } from "@/components/text";
import { Button } from "@/components/button";
import { MagneticButton } from "@/components/MagneticButton";

export function ContactSection() {
  return (
    <footer aria-label="Contact and Footer" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[200px] bg-blue-500/10 rounded-[100%] blur-[100px] pointer-events-none" aria-hidden="true" />
      
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
      >
        <Heading level={2} className="text-4xl md:text-6xl tracking-tight text-white mb-8">Ready to Build?</Heading>
        <Text className="text-zinc-400 text-xl max-w-xl mx-auto mb-12 leading-relaxed">
          Whether you need a functional proof of concept, an interactive demo, or someone to bridge the gap between UX and engineering, let's connect.
        </Text>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <MagneticButton>
            <Button href="mailto:oi38@cornell.edu" color="white" className="flex items-center gap-3 h-14 px-8 text-lg w-full sm:w-auto shadow-2xl hover:scale-105 transition-transform">
              <Mail size={20} aria-hidden="true" />
              oi38@cornell.edu
            </Button>
          </MagneticButton>
          
          <MagneticButton>
            <Button href="https://www.linkedin.com/in/oiboi" outline rel="noopener noreferrer" className="flex items-center gap-3 h-14 px-8 text-lg w-full sm:w-auto bg-zinc-900/50 backdrop-blur-md hover:bg-zinc-800 hover:scale-105 transition-transform">
              LinkedIn
            </Button>
          </MagneticButton>
        </div>

        <div className="mt-24 text-zinc-400 font-mono text-sm flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
          <span>STATUS: ONLINE</span>
        </div>
      </motion.div>
    </footer>
  );
}