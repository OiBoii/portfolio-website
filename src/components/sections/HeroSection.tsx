"use client";

import { motion } from "framer-motion";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { Terminal, Code, Cpu } from "lucide-react";

import { Text } from "@/components/text";
import { Button } from "@/components/button";
import { Badge } from "@/components/badge";
import { MagneticButton } from "@/components/MagneticButton";

export function HeroSection() {
  return (
    <section aria-label="Hero" className="relative flex flex-col justify-center min-h-screen py-20">
      <motion.div
        initial={{ opacity: 0, filter: "blur(10px)", y: 40 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="inline-block mb-8"
        >
          <Badge color="blue" className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900/80 border border-blue-500/20 backdrop-blur-md shadow-lg shadow-blue-500/10">
            <Terminal size={14} className="text-blue-400 animate-pulse" />
            <span className="text-zinc-300 tracking-wide uppercase text-xs font-mono">System Initialized</span>
          </Badge>
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
          Omer Ifrah
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-500 to-cyan-400 bg-300% animate-gradient">
            Product Solutions Engineer
          </span>
        </h1>

        <Text className="text-xl md:text-2xl text-zinc-400 max-w-2xl leading-relaxed mb-12">
          Bridging the gap between UX, engineering, and customer communication. 
          I turn ambiguous ideas into <span className="text-zinc-200">concrete, working software</span>.
        </Text>

        <div className="flex flex-wrap items-center gap-6">
          <MagneticButton>
            <Button href="#portfolio" color="blue" className="flex items-center gap-2 group h-12 px-6 text-base shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
              <Code size={18} />
              View Artifacts
              <ChevronRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </MagneticButton>
          
          <MagneticButton>
            <Button href="#experience" outline className="flex items-center gap-2 h-12 px-6 text-base bg-zinc-900/50 hover:bg-zinc-800/80 backdrop-blur-sm border-zinc-800">
              <Cpu size={18} />
              Career Journey
            </Button>
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}