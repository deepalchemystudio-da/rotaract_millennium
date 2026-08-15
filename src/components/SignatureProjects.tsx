"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    id: "aurora",
    title: "AURORA",
    category: "Flagship Event",
    stats: { edition: "Annual", theme: "Innovation" },
    image: "/gallery/AURORA.png",
  },
  {
    id: "atom",
    title: "ATOM",
    category: "Club Event",
    stats: { edition: "Annual", focus: "Leadership" },
    image: "/gallery/Atom.png",
  },
  {
    id: "speakup",
    title: "Speak Up",
    category: "Public Speaking",
    stats: { participants: "100+", rounds: "Multiple" },
    image: "/gallery/Speak%20Up.png",
  },
  {
    id: "starsofkovai",
    title: "Stars of Kovai",
    category: "Community Recognition",
    stats: { awardees: "50+", edition: "Annual" },
    image: "/gallery/Stars%20Of%20Kovai.jpeg",
  }
];

export function SignatureProjects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 bg-millennium-dark">
      <div className="container mx-auto px-6 mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
        >
          Flagship <span className="text-gradient-gold">Events</span>
        </motion.h2>
        <p className="text-white/70 max-w-xl text-lg">
          Our signature annual events that define the spirit of Rotaract Millennium — innovation, leadership, and community excellence.
        </p>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row h-[800px] md:h-[600px] gap-4">
          {projects.map((project, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;

            return (
              <motion.div
                key={project.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={cn(
                  "relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                  isHovered ? "md:flex-[3]" : isAnyHovered ? "md:flex-[1]" : "md:flex-[2]"
                )}
                style={{ flex: isHovered ? 3 : isAnyHovered ? 1 : 2 }}
              >

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  className={cn(
                    "object-cover object-center transition-transform duration-1000",
                    isHovered ? "scale-110" : "scale-100"
                  )}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-millennium-dark via-millennium-dark/40 to-transparent transition-opacity duration-500" />
                <div className={cn("absolute inset-0 bg-millennium-dark/50 transition-opacity duration-500", isHovered ? "opacity-0" : "opacity-60")} />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex justify-between items-end">
                    <div>
                      <motion.p
                        className="text-millennium-accent uppercase tracking-widest text-xs font-semibold mb-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        {project.category}
                      </motion.p>
                      <motion.h3
                        className={cn(
                          "font-bold text-white transition-all duration-500 line-clamp-1",
                          isHovered ? "text-3xl md:text-5xl mb-6" : "text-2xl md:text-3xl"
                        )}
                        layout
                      >
                        {project.title}
                      </motion.h3>

                      <div className={cn(
                        "overflow-hidden transition-all duration-500",
                        isHovered ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                      )}>
                        <div className="flex gap-8 border-t border-white/20 pt-6">
                          {Object.entries(project.stats).map(([key, value]) => (
                            <div key={key}>
                              <div className="text-2xl md:text-3xl font-light text-white mb-1">{value}</div>
                              <div className="text-xs uppercase tracking-widest text-white/50">{key}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <motion.div
                      className={cn(
                        "w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-500 shrink-0",
                        isHovered ? "bg-white text-millennium-dark rotate-45 scale-110" : "text-white"
                      )}
                    >
                      <ArrowUpRight size={24} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
