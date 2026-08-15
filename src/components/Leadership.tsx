"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Link as LinkIcon, MessageCircle, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const leaders = [
  {
    id: 1,
    name: "John Doe",
    role: "President",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974",
    bio: "Leading the club with a vision for sustainable community development and youth empowerment.",
    achievements: ["Best President 2023", "Organized 50+ mega events", "100% member retention"],
    social: {
      instagram: "#",
      linkedin: "#",
      email: "mailto:president@example.com"
    }
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Vice President",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976",
    bio: "Driving international collaborations and ensuring the smooth execution of all signature projects.",
    achievements: ["International Service Award", "Keynote Speaker at District Assembly"],
    social: {
      instagram: "#",
      linkedin: "#",
      email: "mailto:vp@example.com"
    }
  },
  {
    id: 3,
    name: "Michael Johnson",
    role: "Secretary",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974",
    bio: "The backbone of the club's administration, ensuring flawless communication and documentation.",
    achievements: ["Star Secretary 2023", "Digitized club records"],
    social: {
      linkedin: "#",
      email: "mailto:secretary@example.com"
    }
  },
  {
    id: 4,
    name: "Emily Chen",
    role: "Treasurer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961",
    bio: "Managing club finances with utmost transparency and raising funds for mega projects.",
    achievements: ["Highest Fundraiser", "Financial Transparency Award"],
    social: {
      instagram: "#",
      linkedin: "#",
    }
  },
  {
    id: 5,
    name: "Robert Wilson",
    role: "Director of Club Service",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070",
    bio: "Fostering fellowship and building strong bonds among members.",
    achievements: ["Best Fellowship Event", "100% Attendance"],
    social: {
      instagram: "#",
    }
  }
];

export function Leadership() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedLeader, setSelectedLeader] = useState<typeof leaders[0] | null>(null);

  const next = () => setActiveIndex((prev) => (prev + 1) % leaders.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + leaders.length) % leaders.length);

  return (
    <section id="leadership" className="py-32 bg-millennium-dark relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
        >
          Our <span className="text-gradient-gold">Leadership</span>
        </motion.h2>
        <p className="text-white/70 max-w-xl mx-auto text-lg">
          The visionaries steering the club towards excellence and unmatched impact.
        </p>
      </div>

      {/* 3D Carousel */}
      <div className="relative h-[500px] w-full flex items-center justify-center perspective-[1000px]">
        {leaders.map((leader, index) => {
          const isActive = index === activeIndex;
          const isPrev = index === (activeIndex - 1 + leaders.length) % leaders.length;
          const isNext = index === (activeIndex + 1) % leaders.length;
          
          let x = 0;
          let z = -300;
          let rotateY = 0;
          let opacity = 0;
          let zIndex = 0;

          if (isActive) {
            x = 0;
            z = 0;
            rotateY = 0;
            opacity = 1;
            zIndex = 30;
          } else if (isPrev) {
            x = -40; // percentage based on window width would be better but px is fine for now
            z = -150;
            rotateY = 25;
            opacity = 0.6;
            zIndex = 20;
          } else if (isNext) {
            x = 40;
            z = -150;
            rotateY = -25;
            opacity = 0.6;
            zIndex = 20;
          } else {
            opacity = 0;
            zIndex = 10;
          }

          return (
            <motion.div
              key={leader.id}
              onClick={() => {
                if (isActive) setSelectedLeader(leader);
                else if (isPrev) prev();
                else if (isNext) next();
              }}
              animate={{
                x: `${x}vw`,
                z,
                rotateY,
                opacity,
                scale: isActive ? 1 : 0.85
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className={cn(
                "absolute w-[300px] h-[400px] md:w-[350px] md:h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl glass",
                isActive ? "glass-hover shadow-[0_0_50px_rgba(255,209,102,0.15)]" : ""
              )}
              style={{ zIndex }}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${leader.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-millennium-dark via-millennium-dark/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-1">{leader.name}</h3>
                <p className="text-millennium-accent font-medium">{leader.role}</p>
                {isActive && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-xs uppercase tracking-widest text-white/50 border border-white/20 rounded-full px-4 py-2 inline-block backdrop-blur-md"
                  >
                    Click to view profile
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 z-40">
          <button onClick={prev} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
             &larr;
          </button>
          <button onClick={next} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
            &rarr;
          </button>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedLeader && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
          >
            <div 
              className="absolute inset-0 bg-millennium-dark/80 backdrop-blur-xl"
              onClick={() => setSelectedLeader(null)}
            />
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-millennium-dark border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedLeader(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-full md:w-1/2 h-[300px] md:h-auto relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${selectedLeader.image})` }}
                />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-bold mb-2">{selectedLeader.name}</h3>
                <p className="text-xl text-millennium-accent mb-6 font-medium">{selectedLeader.role}</p>
                
                <p className="text-white/80 leading-relaxed mb-8">
                  {selectedLeader.bio}
                </p>

                <div className="mb-8">
                  <h4 className="text-sm uppercase tracking-widest text-white/50 mb-4">Key Achievements</h4>
                  <ul className="space-y-3">
                    {selectedLeader.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-millennium-accent mt-1">✦</span>
                        <span className="text-white/90">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  {selectedLeader.social.instagram && (
                    <a href={selectedLeader.social.instagram} className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-millennium-accent hover:text-millennium-dark transition-all">
                      <MessageCircle size={20} />
                    </a>
                  )}
                  {selectedLeader.social.linkedin && (
                    <a href={selectedLeader.social.linkedin} className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-millennium-accent hover:text-millennium-dark transition-all">
                      <LinkIcon size={20} />
                    </a>
                  )}
                  {selectedLeader.social.email && (
                    <a href={selectedLeader.social.email} className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-millennium-accent hover:text-millennium-dark transition-all">
                      <Mail size={20} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
