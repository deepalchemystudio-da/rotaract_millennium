"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./ui/MagneticButton";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronRight, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "About",     href: "/#about" },
  { name: "Projects",  href: "/#projects" },
  { name: "Events",    href: "/#events" },
  { name: "Gallery",   href: "/#gallery" },
  { name: "Members",   href: "/#members" },
  { name: "Bulletins", href: "/bulletins" },
  { name: "Contact",   href: "/#contact" },
];

const SECTION_IDS = ["about", "projects", "events", "gallery", "members", "contact"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "py-3 bg-millennium-dark/80 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)]" : "py-6 bg-transparent"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-10 flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden transition-transform duration-500 group-hover:scale-110 flex-shrink-0 relative">
              <Image 
                src="/logo.png" 
                alt="Rotaract Club of Coimbatore Millennium Logo" 
                width={40}
                height={40}
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-lg tracking-tight hidden sm:block">
              Millennium
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 glass px-6 py-2 rounded-full">
            {NAV_LINKS.map((link) => (
              <MagneticButton key={link.name}>
                <Link
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors hover:text-millennium-accent",
                    activeSection === link.name.toLowerCase() ? "text-millennium-accent" : "text-white/80"
                  )}
                >
                  {link.name}
                </Link>
              </MagneticButton>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">

            <MagneticButton className="group" glow>
              <Link
                href="#join"
                className="relative px-6 py-2.5 rounded-full bg-millennium-accent text-millennium-dark font-semibold text-sm transition-transform duration-300 group-hover:scale-105 shadow-[0_0_20px_rgba(255,209,102,0.3)] hover:shadow-[0_0_30px_rgba(255,209,102,0.6)]"
              >
                Join Us
              </Link>
            </MagneticButton>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-white/80 hover:text-white transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-[60] flex flex-col bg-millennium-dark/98 backdrop-blur-2xl lg:hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 relative">
                  <Image 
                    src="/logo.png" 
                    alt="Rotaract Club of Coimbatore Millennium Logo" 
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="font-semibold text-base tracking-tight block text-white">Millennium</span>
                  <span className="text-[10px] text-white/50 tracking-wider uppercase block font-mono">RID 3206</span>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 transition-all"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Navigation Area */}
            <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col justify-between" data-lenis-prevent>
              <nav className="flex flex-col gap-1.5 py-1">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40 px-3 pb-1">
                  Navigation
                </span>
                {NAV_LINKS.map((link, i) => {
                  const isActive = activeSection === link.name.toLowerCase();
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.035, duration: 0.2 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "group flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-200",
                          isActive
                            ? "bg-white/10 text-millennium-accent font-medium border border-millennium-accent/25"
                            : "text-white/75 hover:text-white hover:bg-white/5"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            "font-mono text-xs transition-colors",
                            isActive ? "text-millennium-accent" : "text-white/30 group-hover:text-white/60"
                          )}>
                            0{i + 1}
                          </span>
                          <span className="text-base font-medium tracking-tight">
                            {link.name}
                          </span>
                        </div>
                        <ChevronRight 
                          size={16} 
                          className={cn(
                            "transition-transform duration-200",
                            isActive ? "text-millennium-accent translate-x-0.5" : "text-white/30 group-hover:text-white/80 group-hover:translate-x-0.5"
                          )} 
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Bottom Quick Info & CTA */}
              <div className="pt-4 border-t border-white/10 mt-4 space-y-3 shrink-0">
                <Link
                  href="#join"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-millennium-accent text-millennium-dark font-semibold text-sm shadow-[0_0_20px_rgba(255,209,102,0.25)] hover:shadow-[0_0_25px_rgba(255,209,102,0.45)] hover:scale-[1.01] active:scale-[0.98] transition-all"
                >
                  <span>Join Our Club</span>
                  <ArrowUpRight size={16} />
                </Link>

                <div className="flex items-center justify-between px-2 text-[11px] text-white/40 pt-1 font-mono">
                  <span>Coimbatore, TN</span>
                  <span>Est. 2001</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
