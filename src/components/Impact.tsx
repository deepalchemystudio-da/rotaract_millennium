"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

function Counter({ value, suffix = "+" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
    duration: 3000
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(value);
    }
  }, [inView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(Math.floor(latest)) + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref} className="text-xl min-[400px]:text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-gradient-gold">0{suffix}</span>;
}

const stats = [
  { label: "Events", value: 600 },
  { label: "Projects", value: 300 },
  { label: "Lives Impacted", value: 2000 },
  { label: "Members", value: 100 },
  { label: "Awards", value: 50 },
];

export function Impact() {
  return (
    <section id="impact" className="py-32 relative bg-millennium-dark overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-millennium-accent/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our Impact
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-millennium-accent to-transparent mx-auto"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-6 md:gap-8 max-w-sm sm:max-w-none mx-auto w-full">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-3 sm:p-6 glass rounded-2xl glass-hover transition-colors w-[calc(33.333%-0.5rem)] sm:w-[180px] lg:w-auto lg:flex-1 shrink-0"
            >
              <Counter value={stat.value} />
              <span className="mt-2 sm:mt-4 text-[10px] sm:text-xs md:text-base text-white/70 uppercase tracking-wide sm:tracking-widest font-medium text-center">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
