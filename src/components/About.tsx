"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Floating particles background ─────────────────────────────────────────
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-millennium-accent/10"
          style={{
            width: `${((i * 7) % 6) + 2}px`,
            height: `${((i * 7) % 6) + 2}px`,
            left: `${((i * 37) % 95) + 2}%`,
            top: `${((i * 53) % 90) + 5}%`,
          }}
          animate={{
            y: [0, -((i * 11) % 30) - 15, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: ((i * 13) % 6) + 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: (i * 0.3) % 4,
          }}
        />
      ))}

      {/* Soft light rays */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-millennium-accent/0 via-millennium-accent/10 to-millennium-accent/0" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-millennium-accent/0 via-white/5 to-millennium-accent/0" />
    </div>
  );
}

// ─── Timeline item component ────────────────────────────────────────────────
function TimelineItem({
  label,
  value,
  index,
}: {
  label: string;
  value: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 50, filter: "blur(8px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power3.out",
        delay: index * 0.15,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [index]);

  return (
    <div ref={ref} className="relative flex gap-4 md:gap-8 items-start opacity-0">
      {/* Timeline dot + line */}
      <div className="flex flex-col items-center flex-shrink-0 pt-1 md:pt-2">
        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-millennium-accent shadow-[0_0_16px_rgba(255,209,102,0.8)] ring-2 md:ring-4 ring-millennium-accent/20 flex-shrink-0" />
        <div className="w-px flex-1 min-h-[30px] md:min-h-[60px] bg-gradient-to-b from-millennium-accent/60 to-millennium-accent/10 mt-2" />
      </div>

      {/* Content */}
      <div className="pb-6 md:pb-10 flex-1">
        <p className="text-[10px] md:text-xs font-semibold tracking-[0.2em] md:tracking-[0.3em] text-millennium-accent uppercase mb-1 md:mb-2">
          {label}
        </p>
        <p className="text-lg md:text-3xl font-bold text-white leading-snug">
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── Portrait card (right side) ─────────────────────────────────────────────
function PortraitCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, scale: 0.85, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      animate={{ y: [0, -12, 0] }}
      // @ts-expect-error - mixing animate and transition
      transition2={{
        y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className="relative w-3/4 max-w-[200px] md:w-full md:max-w-[280px] mx-auto cursor-none"
    >
      {/* Glow halo */}
      <div className="absolute -inset-4 rounded-3xl bg-millennium-accent/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Glass frame */}
      <div
        className="relative rounded-3xl overflow-hidden border border-millennium-accent/40 shadow-[0_0_60px_rgba(255,209,102,0.15),inset_0_0_30px_rgba(255,209,102,0.04)]"
        style={{ transform: "translateZ(20px)" }}
      >
        {/* Gold gradient top edge */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-millennium-accent to-transparent z-10" />

        {/* Portrait image */}
        <div className="relative aspect-[3/4] bg-gradient-to-br from-[#0d2252] to-[#071a3d] overflow-hidden">
          <Image
            src="/founder.png"
            alt="Rtn. Nirmal — Charter President"
            fill
            sizes="(max-width: 768px) 200px, 280px"
            loading="lazy"
            className="object-cover object-top"
          />
          {/* Bottom vignette */}
          <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-[#071a3d] via-[#071a3d]/60 to-transparent pointer-events-none" />
        </div>

        {/* Name plate */}
        <div
          className="absolute bottom-0 left-0 right-0 p-6 text-center"
          style={{ transform: "translateZ(40px)" }}
        >
          <p className="text-xs tracking-[0.35em] text-millennium-accent uppercase font-semibold mb-1">
            Charter President
          </p>
          <p className="text-xl font-bold text-white">Rtn. Nirmal</p>
        </div>

        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-millennium-accent/5 pointer-events-none" />
      </div>

      {/* Bottom gold line sweep */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px overflow-hidden rounded-full"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <div className="w-full h-full bg-gradient-to-r from-transparent via-millennium-accent to-transparent" />
      </motion.div>
    </motion.div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  const milestones = [
    { label: "Founded", value: "18 October 2001" },
    { label: "Parent Club", value: "Rotary Club of Coimbatore Millennium" },
    { label: "Founded By", value: "Rtn. Nirmal" },
  ];

  // Heading parallax
  useEffect(() => {
    if (!headingRef.current) return;
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-millennium-dark overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#071a3d] via-[#050f26] to-[#071a3d]" />
      <div className="absolute inset-0 noise-bg opacity-[0.04]" />
      <Particles />

      {/* Gradient light sweep on scroll */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 left-0 w-1/3 h-96 bg-millennium-accent/5 blur-[120px] rounded-full pointer-events-none"
        animate={{ x: ["-20%", "10%", "-20%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div ref={headingRef} className="mb-24 max-w-2xl opacity-0">
          <motion.p
            className="text-xs tracking-[0.4em] text-millennium-accent uppercase font-semibold mb-4"
          >
            Our Journey
          </motion.p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
            A Legacy That{" "}
            <span className="text-gradient-gold">Began</span>{" "}
            in 2001.
          </h2>
          <p className="text-lg text-white/60 leading-relaxed max-w-xl">
            A legacy of leadership, fellowship, and community service that began
            in the year 2001 and continues to inspire generations.
          </p>
        </div>

        {/* ── Asymmetric split ────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* LEFT: Story timeline */}
          <div className="flex flex-col gap-0 pt-4">
            {milestones.map((m, i) => (
              <TimelineItem key={m.label} label={m.label} value={m.value} index={i} />
            ))}

            {/* Final dot (no line below) */}
            <div className="flex gap-8 items-start">
              <div className="flex flex-col items-center flex-shrink-0 pt-1">
                <div className="w-4 h-4 rounded-full border-2 border-millennium-accent shadow-[0_0_20px_rgba(255,209,102,0.6)] bg-millennium-dark" />
              </div>
              <p className="text-sm text-white/30 italic pt-1">The story continues…</p>
            </div>
          </div>

          {/* RIGHT: Portrait card */}
          <div className="flex justify-center lg:justify-end lg:sticky lg:top-32">
            <PortraitCard />
          </div>
        </div>

      </div>
    </section>
  );
}
