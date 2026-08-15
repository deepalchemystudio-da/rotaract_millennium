"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "./ui/MagneticButton";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !videoRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax effect for background video/image
      gsap.to(videoRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Content fade out on scroll
      gsap.to(contentRef.current, {
        y: 100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-millennium-dark flex items-center justify-center">
      {/* Background Video / Image with priority loading */}
      <div 
        ref={videoRef} 
        className="absolute inset-0 -top-[10%] h-[120%] w-full bg-[#051026] overflow-hidden"
      >
        <Image
          src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070"
          alt="Hero background"
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-center opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-millennium-dark via-millennium-dark/80 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-millennium-dark via-transparent to-millennium-dark/50 pointer-events-none" />
      </div>

      {/* Particles Overlay (Placeholder) */}
      <div className="absolute inset-0 pointer-events-none noise-bg" />

      {/* Floating 3D Logo Placeholder (Could be R3F later) */}
      <motion.div 
        className="absolute right-[10%] top-[20%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] opacity-10 pointer-events-none"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-full h-full rounded-full border-4 border-dashed border-millennium-accent" />
      </motion.div>

      <div ref={contentRef} className="container relative z-10 mx-auto px-6 pt-20 flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-millennium-accent animate-pulse" />
          <span className="text-xs font-medium tracking-widest uppercase text-white/80">Welcome to the future of service</span>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] text-white max-w-5xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7, ease: "easeOut" }}
        >
          Rotaract Club of <br />
          <span className="text-gradient-gold">Coimbatore Millennium</span>
        </motion.h1>

        <motion.p 
          className="mt-8 text-xl md:text-2xl text-white/70 max-w-2xl font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2, ease: "easeOut" }}
        >
          Creating Leaders. Building Communities. Inspiring Change.
        </motion.p>

        <motion.div 
          className="mt-12 flex flex-col sm:flex-row items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2, ease: "easeOut" }}
        >
          <MagneticButton>
            <a href="#about" className="px-8 py-4 rounded-full bg-white text-millennium-dark font-semibold transition-transform hover:scale-105">
              Explore Our Journey
            </a>
          </MagneticButton>
          <MagneticButton glow>
            <a href="#join" className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold transition-all hover:bg-white/5 hover:border-millennium-accent">
              Join Us
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <span className="text-xs tracking-widest uppercase rotate-90 mb-6">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-white"
            animate={{ y: [0, 50] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
