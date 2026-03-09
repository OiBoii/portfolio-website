"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { useRef } from "react";

import { MouseGlow } from "@/components/MouseGlow";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Divider } from "@/components/divider";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div ref={containerRef} className="relative text-white min-h-screen selection:bg-blue-500/30 font-sans overflow-hidden bg-zinc-950">
      <MouseGlow />
      <AnimatedBackground />

      {/* Progress Bar */}
      {!shouldReduceMotion && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 origin-left z-50"
          style={{ scaleX }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <PortfolioSection />
        <Divider className="opacity-10 mt-12 border-zinc-800" />
        <ContactSection />
      </div>
    </div>
  );
}