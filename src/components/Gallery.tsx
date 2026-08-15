"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "Take OFF Event",
    year: "2026",
    caption: "A flagship youth, fellowship & leadership event by Rotaract Club of Coimbatore Millennium.",
    src: "/gallery/Take%20OFF.jpeg",
  },
  {
    id: 2,
    title: "25th Silver Jubilee",
    year: "2025",
    caption: "Grand Silver Jubilee Celebration honoring a quarter century of impactful service.",
    src: "/gallery/silver-jubilee.jpg",
  },
  {
    id: 3,
    title: "Convocation & Awards",
    year: "2026",
    caption: "Rotaract Convocation & Annual Awards Ceremony celebrating member achievements.",
    src: "/gallery/graduation-ceremony.jpg",
  },
  {
    id: 4,
    title: "G4 Kacheri Youth Event",
    year: "2026",
    caption: "G4 Kacheri Youth Cultural Event and musical celebration.",
    src: "/gallery/g4-kacheri.jpg",
  },
  {
    id: 5,
    title: "27th Installation Ceremony",
    year: "2026",
    caption: "Official Installation Ceremony of the Board of Directors & Club Leadership.",
    src: "/gallery/installation-ceremony.jpg",
  },
  {
    id: 6,
    title: "Walk with Safety",
    year: "2026",
    caption: "Community initiative promoting women safety and Kavalan App awareness.",
    src: "/gallery/digital-initiative.jpg",
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  return (
    <section id="gallery" className="py-32 bg-millennium-dark relative">
      {/* Section Header - Styled like Hall of Fame */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-millennium-accent/20 flex items-center justify-center text-millennium-accent">
            <Camera size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            Through our <span className="text-gradient-gold">Lens</span>
          </motion.h2>
        </div>
        <p className="text-white/70 max-w-xl text-lg">
          Moments captured during our journey of service, fellowship, and leadership.
        </p>
      </div>

      {/* Horizontal Slider - Styled exactly like Hall of Fame */}
      <div className="pl-6 md:pl-[calc((100vw-1280px)/2+1.5rem)] pb-12 overflow-x-auto hide-scrollbar snap-x snap-mandatory flex gap-4">
        {galleryItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => setSelectedImage(item)}
            className="relative shrink-0 w-[280px] md:w-[350px] aspect-video rounded-md overflow-hidden cursor-pointer group snap-start bg-white/5 shadow-[0_0_0_rgba(255,209,102,0)] hover:shadow-[0_0_30px_rgba(255,209,102,0.3)] transition-all duration-500"
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 280px, 350px"
              loading="lazy"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs font-bold text-millennium-accent uppercase tracking-wider mb-1 block">
                {item.year}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-white leading-tight">
                {item.title}
              </h3>
            </div>

            {/* Hover Indicator */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center backdrop-blur-sm bg-black/20">
                <span className="text-white ml-0.5 text-lg">►</span>
              </div>
            </div>
          </motion.div>
        ))}
        {/* Right edge spacer */}
        <div className="shrink-0 w-6 md:w-[calc((100vw-1280px)/2)]" />
      </div>

      {/* Lightbox Detail Modal - Styled exactly like Hall of Fame */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <div
              className="absolute inset-0 bg-millennium-dark/90 backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            />

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-[#0c1a32] rounded-xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black transition-colors"
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>

              <div className="w-full aspect-[21/9] relative">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a32] via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-8 md:p-12 -mt-16 relative z-10">
                <span className="inline-block px-3 py-1 rounded-sm bg-millennium-accent text-black text-xs font-bold uppercase tracking-wider mb-4">
                  {selectedImage.year}
                </span>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  {selectedImage.title}
                </h3>
                <p className="text-lg text-white/80 leading-relaxed max-w-2xl">
                  {selectedImage.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
