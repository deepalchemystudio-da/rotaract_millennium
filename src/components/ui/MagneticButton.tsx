"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export function MagneticButton({ 
  children, 
  className = "",
  glow = false
}: { 
  children: React.ReactNode; 
  className?: string;
  glow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-flex items-center justify-center cursor-pointer ${className}`}
    >
      {glow && (
        <div className="absolute inset-0 bg-millennium-accent/20 blur-md rounded-full pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
      )}
      {children}
    </motion.div>
  );
}
