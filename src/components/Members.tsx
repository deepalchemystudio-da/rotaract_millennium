"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const roles = ["Executives", "Board"];

const allMembers = [
  // Executives — President + 2 Secretaries (real photos)
  { id: 1,  name: "Anirudh Vijayan",    role: "President",                              image: "/gallery/Rtr.Anirudh%20Vijayan.jpeg", position: "center" },
  { id: 2,  name: "Sree Shanmuga Priya",role: "Secretary — Administration",             image: "/gallery/Rtr.Sree%20Shanmuga%20Priya%20M.jpeg" },
  { id: 3,  name: "Afraz Ahmed",        role: "Secretary — Communication",              image: "/gallery/Rtr.Afraz%20Ahmed.jpeg" },

  // Board — all other office bearers
  { id: 4,  name: "PP. Abhijeet",       role: "Advisor",                                image: "/gallery/Rtr.Abhijeeth.JPG" },
  { id: 5,  name: "IPP. Darshini",      role: "Immediate Past President",               image: "/gallery/Rtr.Dharshini.jpeg", position: "center top 20%" },
  { id: 6,  name: "Aaradhya",           role: "Vice President",                         image: "/gallery/Rtr.Aaradhya.jpeg" },
  { id: 7,  name: "Krithika",           role: "Treasurer",                              image: "/gallery/Rtr.kiruthika.jpeg" },
  { id: 8,  name: "Armaan",             role: "Sergeant at Arms",                       image: "/gallery/Rtr.Armaan.jpeg" },
  { id: 9,  name: "Sri Sundeep Krishna",role: "Membership Chair",                       image: "/gallery/Rtr.Sundeep%20krishna.jpeg" },
  { id: 10, name: "PP. Sam Joel Sarath",role: "Club Learning Facilitator",              image: "/gallery/Rtr.Sam%20Joel.jpeg" },
  { id: 11, name: "Charumathi",         role: "Community Service Director",             image: "/gallery/Rtr.Charumathi.jpeg" },
  { id: 12, name: "Loganathan",         role: "Young Leaders Contact / Foundation Chair", image: "/gallery/Rtr.Logan.jpeg" },
  { id: 13, name: "Pooja Sri",          role: "Club Service Director",                  image: "/gallery/Rtr.Pooja%20Sri.jpeg" },
  { id: 14, name: "Rachel Carolina",    role: "Professional Service Director",          image: "/gallery/Rtr.Rachel%20Carolina_.jpeg" },
  { id: 15, name: "Thirisana",          role: "All Avenue Chair",                       image: "/gallery/Rtr.Thirisana.jpeg" },
  { id: 16, name: "Divya Shivani",      role: "Public Relations",                       image: "/gallery/Rtr.Divya%20Shivani_.jpeg" },
  { id: 17, name: "Vaishnu Devi",       role: "District Priority Project",              image: "/gallery/Rtr.Vaishnu%20devi.jpeg", position: "center top 20%" },
  { id: 18, name: "Mahathi Amudhan",    role: "International Service Director",         image: "/gallery/Rtr.Mahathi%20Amudhan.jpeg" },
];

function MemberCard({ member, isCinematic = false }: { member: typeof allMembers[0]; isCinematic?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: isCinematic ? 1.05 : 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      layout
      className={cn(
        "relative w-full aspect-[3/4] rounded-2xl glass cursor-pointer group transition-transform",
        isCinematic ? "z-10 shadow-[0_0_30px_rgba(212,175,55,0.3)] border border-millennium-accent/50 md:scale-[1.1]" : "border border-white/5"
      )}
    >
      <div
        className="absolute inset-2 rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]"
        style={{ transform: "translateZ(30px)" }}
      >
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 170px, 240px"
          loading="lazy"
          className="object-cover rounded-xl"
          style={{ objectPosition: member.position || "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-millennium-dark/90 via-millennium-dark/30 to-transparent rounded-xl pointer-events-none" />
      </div>
      <div
        className="absolute bottom-3 left-2 right-2 md:bottom-6 md:left-6 md:right-6 text-center transition-all duration-300 group-hover:-translate-y-2"
        style={{ transform: "translateZ(50px)" }}
      >
        <h3 className="text-sm md:text-xl font-bold text-white mb-1 leading-tight">{member.name}</h3>
        <p className="text-[10px] md:text-sm text-millennium-accent font-medium uppercase tracking-wide md:tracking-widest leading-tight">{member.role}</p>
      </div>
    </motion.div>
  );
}

export function Members() {
  const [filter, setFilter] = useState("Executives");
  const [search, setSearch] = useState("");

  const filteredMembers = allMembers.filter((member) => {
    let matchesFilter = false;
    if (filter === "Executives") {
      matchesFilter = ["President", "Secretary — Administration", "Secretary — Communication"].includes(member.role);
    } else {
      matchesFilter = !["President", "Secretary — Administration", "Secretary — Communication"].includes(member.role);
    }
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="members" className="pt-20 md:pt-32 pb-12 bg-millennium-dark relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            >
              Our <span className="text-gradient-gold">Family</span>
            </motion.h2>
            <p className="text-white/70 max-w-xl text-lg">
              Meet the passionate individuals who make up the Millennium family.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={18} />
              <input
                type="text"
                placeholder="Search members..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-64 bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:border-millennium-accent transition-colors"
              />
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 bg-white/5 p-1 rounded-full border border-white/10 w-full sm:w-auto overflow-x-auto hide-scrollbar">
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => setFilter(r)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                    filter === r ? "bg-millennium-accent text-millennium-dark" : "text-white/70 hover:text-white"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="flex justify-center w-full">
          <div
            className={cn(
              "flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 perspective-[1000px] w-full max-w-6xl",
              filter === "Executives" ? "max-w-4xl" : ""
            )}
          >
            <AnimatePresence mode="popLayout">
              {filteredMembers.map((member) => {
                const isPresident = member.role === "President";
                const isSecAdmin = member.role === "Secretary — Administration";
                const isSecComm = member.role === "Secretary — Communication";

                let wrapperClass = "w-[calc(50%-8px)] sm:w-[calc(33.333%-16px)] md:w-[220px]";

                if (filter === "Executives") {
                  if (isPresident) {
                    wrapperClass = "order-1 md:order-2 w-full flex justify-center md:w-auto md:self-center";
                  } else if (isSecAdmin) {
                    wrapperClass = "order-2 md:order-1 w-[calc(50%-8px)] max-w-[170px] sm:max-w-none sm:w-[190px] md:w-[220px] md:self-center";
                  } else if (isSecComm) {
                    wrapperClass = "order-3 md:order-3 w-[calc(50%-8px)] max-w-[170px] sm:max-w-none sm:w-[190px] md:w-[220px] md:self-center";
                  }
                }

                return (
                  <div 
                    key={member.id} 
                    className={cn("shrink-0", wrapperClass)}
                  >
                    {isPresident && filter === "Executives" ? (
                      <div className="w-[190px] sm:w-[220px] md:w-[240px]">
                        <MemberCard 
                          member={member} 
                          isCinematic={true} 
                        />
                      </div>
                    ) : (
                      <MemberCard 
                        member={member} 
                        isCinematic={false} 
                      />
                    )}
                  </div>
                );
              })}
            </AnimatePresence>
            {filteredMembers.length === 0 && (
              <div className="w-full py-20 text-center text-white/50">
                No members found matching your criteria.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
