"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Walk with Safety",
    date: "July 18, 2026",
    description:
      "A community initiative promoting women safety and awareness through the Kavalan App.",
    image: "/gallery/digital-initiative.jpg",
  },
  {
    id: 2,
    title: "Subway Surfers",
    date: "July 18, 2026",
    description: "A Fun and Engaging Turf Session for the Club Members.",
    image: "/gallery/Subway%20Surfers.jpeg",
  },
  {
    id: 3,
    title: "Editorial Class",
    date: "August 2 2026",
    description: "An interactive editorial, newsletter writing, and content development session for members.",
    image: "/gallery/Editorial%20Class.jpeg",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Events() {
  return (
    <section id="events" className="relative py-20 md:py-32 bg-millennium-dark overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#071a3d] via-[#050f26] to-[#071a3d]" />
      <motion.div
        className="absolute top-1/3 right-0 w-96 h-96 bg-millennium-accent/5 blur-[120px] rounded-full pointer-events-none"
        animate={{ x: ["0%", "-10%", "0%"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.4em] text-millennium-accent uppercase font-semibold mb-4">
            What We've Been Up To
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-5">
            Recent{" "}
            <span className="text-gradient-gold">Events</span>
          </h2>
          <p className="text-white/60 max-w-xl text-lg leading-relaxed">
            Scroll through our recent activities — moments of service, fellowship, and impact.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {events.map((event) => (
            <motion.div
              key={event.id}
              variants={cardVariant}
              className="relative rounded-3xl overflow-hidden group cursor-pointer h-[300px] md:h-[420px]"
            >
              {/* Background image */}
              <Image
                src={event.image}
                alt={event.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="lazy"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* Dark gradient — strong at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020d1e] via-[#071a3d]/50 to-transparent" />

              {/* Gold top edge */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-millennium-accent/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content — pinned to bottom */}
              <div className="absolute inset-0 flex flex-col justify-end p-7">
                {/* Date badge */}
                <span className="self-start px-3 py-1.5 mb-4 rounded-full text-xs font-semibold tracking-wide text-millennium-accent bg-millennium-accent/10 backdrop-blur-md border border-millennium-accent/20">
                  {event.date}
                </span>

                <h3 className="text-2xl font-bold text-white mb-2 leading-snug">
                  {event.title}
                </h3>

                <p className="text-white/70 text-sm leading-relaxed line-clamp-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {event.description}
                </p>

                {/* Arrow */}
                <div className="mt-4 w-9 h-9 rounded-full border border-millennium-accent/40 flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75">
                  <ArrowRight size={16} className="text-millennium-accent" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
