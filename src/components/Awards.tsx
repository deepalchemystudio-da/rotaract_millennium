"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, X } from "lucide-react";

const awards = [
  {
    id: 1,
    title: "Best President",
    year: "2025–2026",
    desc: "Awarded to Rtr.Dharshini for exceptional presidential leadership, vision, and service to the club and the community during the 2025–2026 Rotaract year.",
    img: "/gallery/Best%20President%202025-2026.jpeg",
  },
  {
    id: 2,
    title: "Hyper Active Status",
    year: "2025–2026",
    desc: "Recognized for achieving the prestigious Hyper Active Club Status in the 2025–2026 Rotaract year through outstanding service and fellowship.",
    img: "/gallery/Hyper%20Active%20Status%202025-2026.jpeg",
  },
  {
    id: 3,
    title: "DPP Projects",
    year: "2025–2026",
    desc: "Honoured for excellence in District Priority Projects during the 2025–2026 Rotaract year, contributing to community impact at the district level.",
    img: "/gallery/DPP%20Projects%202025-2026.jpeg",
  },
  {
    id: 4,
    title: "Outstanding International Service Performance",
    year: "2023–2024",
    desc: "Awarded for Outstanding International Service Performance during 2023–2024, recognizing the club's global outreach and cross-border community initiatives.",
    img: "/gallery/2023-2024%20OUTSTANDING%20INTERNATIONAL%20SERVICE%20PERFORMANCE.jpeg",
  },
  {
    id: 5,
    title: "Club Achievement 2023–2024",
    year: "2023–2024",
    desc: "A proud milestone capturing the Rotaract Club of Coimbatore Millennium's achievements and highlights of the 2023–2024 Rotaract year.",
    img: "/gallery/2023-2024.jpeg",
  },

];

export function Awards() {
  const [selectedAward, setSelectedAward] = useState<typeof awards[0] | null>(null);

  return (
    <section id="awards" className="py-32 bg-[#051026] relative">
      <div className="container mx-auto px-6 mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-millennium-accent/20 flex items-center justify-center text-millennium-accent">
            <Trophy size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            Hall of <span className="text-gradient-gold">Fame</span>
          </motion.h2>
        </div>
        <p className="text-white/70 max-w-xl text-lg">
          Recognitions that motivate us to push boundaries and serve better.
        </p>
      </div>

      {/* Netflix Slider */}
      <div className="pl-6 md:pl-[calc((100vw-1280px)/2+1.5rem)] pb-12 overflow-x-auto hide-scrollbar snap-x snap-mandatory flex gap-4">
        {awards.map((award, idx) => (
          <motion.div
            key={award.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => setSelectedAward(award)}
            className="relative shrink-0 w-[280px] md:w-[350px] aspect-video rounded-md overflow-hidden cursor-pointer group snap-start bg-white/5"
          >
            <Image
              src={award.img}
              alt={award.title}
              fill
              sizes="(max-width: 768px) 280px, 350px"
              loading="lazy"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs font-bold text-millennium-accent uppercase tracking-wider mb-1 block">
                {award.year}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-white leading-tight">
                {award.title}
              </h3>
            </div>

            {/* Hover Play icon indicator */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center backdrop-blur-sm bg-black/20">
                <span className="text-white ml-1 text-lg">►</span>
              </div>
            </div>
          </motion.div>
        ))}
        {/* Padding element for right edge */}
        <div className="shrink-0 w-6 md:w-[calc((100vw-1280px)/2)]" />
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedAward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <div
              className="absolute inset-0 bg-millennium-dark/90 backdrop-blur-md"
              onClick={() => setSelectedAward(null)}
            />

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-[#0c1a32] rounded-xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedAward(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black transition-colors"
                aria-label="Close award modal"
              >
                <X size={20} />
              </button>

              <div className="w-full aspect-[21/9] relative">
                <Image
                  src={selectedAward.img}
                  alt={selectedAward.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a32] via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-8 md:p-12 -mt-16 relative z-10">
                <span className="inline-block px-3 py-1 rounded-sm bg-millennium-accent text-black text-xs font-bold uppercase tracking-wider mb-4">
                  {selectedAward.year}
                </span>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  {selectedAward.title}
                </h3>
                <p className="text-lg text-white/80 leading-relaxed max-w-2xl">
                  {selectedAward.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
