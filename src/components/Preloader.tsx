"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export function Preloader() {
  const [loading, setLoading] = useState(0);
  const [complete, setComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("has_preloaded")) {
      setComplete(true);
      return;
    }

    // Prevent scrolling while preloader is active
    document.body.style.overflow = "hidden";

    // Faster progress simulation — reaches 100% in ~600ms instead of 1.5s
    const interval = setInterval(() => {
      setLoading((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(prev + Math.floor(Math.random() * 25) + 10, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (loading >= 100 && !complete) {
      const tl = gsap.timeline({
        onComplete: () => {
          if (typeof window !== "undefined") {
            sessionStorage.setItem("has_preloaded", "true");
          }
          setComplete(true);
          document.body.style.overflow = "auto";
        }
      });

      // Explosion and fade out effect
      tl.to(logoRef.current, {
        scale: 1.5,
        opacity: 0,
        duration: 0.6,
        ease: "power3.in"
      }, "+=0.1")
      .to(textRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in"
      }, "-=0.5")
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "expo.inOut"
      }, "-=0.2");
    }
  }, [loading, complete]);

  if (complete) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-millennium-dark text-white"
    >
      <div className="absolute inset-0 noise-bg" />
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Placeholder for the particle logo build effect */}
        <div 
          ref={logoRef}
          className="w-40 h-40 mb-8 relative flex items-center justify-center"
        >
          {/* Animated rings behind logo */}
          <div className="absolute inset-0 rounded-full border border-millennium-accent/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
          <div className="absolute inset-[-8px] rounded-full border border-millennium-accent/30 animate-[spin_8s_linear_infinite]" />
          {/* Official Logo */}
          <Image
            src="/logo.png" 
            alt="Rotaract Club of Coimbatore Millennium" 
            width={144}
            height={144}
            priority
            className="object-contain relative z-10 rounded-full"
          />
        </div>

        <div ref={textRef} className="flex flex-col items-center">
          <div className="text-6xl font-light tracking-tighter tabular-nums">
            {Math.min(loading, 100)}%
          </div>
          <div className="mt-4 h-[2px] w-48 bg-white/10 overflow-hidden rounded-full">
            <div 
              className="h-full bg-millennium-accent transition-all duration-200 ease-out rounded-full"
              style={{ width: `${Math.min(loading, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
