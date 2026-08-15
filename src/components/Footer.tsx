"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const ShareIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>
  </svg>
);

export function Footer() {
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Rotaract Club of Coimbatore Millennium",
          text: "Creating Leaders. Building Communities. Inspiring Change. Join us!",
          url: window.location.origin,
        });
      } else {
        // Fallback for browsers that don't support native sharing
        navigator.clipboard.writeText(window.location.origin);
        alert("Link copied to clipboard!");
      }
    } catch (error) {
      console.log("Error sharing:", error);
    }
  };

  return (
    <footer id="contact" className="relative pt-16 md:pt-32 bg-millennium-dark overflow-hidden border-t border-white/10">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 relative shadow-[0_0_20px_rgba(255,209,102,0.2)]">
                <Image
                  src="/logo.png"
                  alt="Rotaract Club of Coimbatore Millennium"
                  width={56}
                  height={56}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Rotaract Club of</h3>
                <p className="text-millennium-accent font-medium">Coimbatore Millennium</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Creating leaders, building communities, and inspiring change through fellowship and service.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li><a href="#about" className="hover:text-millennium-accent transition-colors">About Us</a></li>
              <li><a href="#projects" className="hover:text-millennium-accent transition-colors">Signature Projects</a></li>
              <li><a href="#events" className="hover:text-millennium-accent transition-colors">Events</a></li>
              <li><a href="#leadership" className="hover:text-millennium-accent transition-colors">Leadership</a></li>
              <li><a href="#join" className="hover:text-millennium-accent transition-colors">Join Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li><a href="mailto:rotaractmillenniumcbe@gmail.com" className="hover:text-millennium-accent transition-colors">rotaractmillenniumcbe@gmail.com</a></li>
              <li>Coimbatore, Tamil Nadu, India</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Social</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/rotaractmillennium/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-millennium-dark hover:bg-millennium-accent transition-all hover:shadow-[0_0_15px_rgba(255,209,102,0.5)]">
                <InstagramIcon size={18} />
              </a>
              <a href="https://www.linkedin.com/company/rotaract-club-of-coimbatore-millennium/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-millennium-dark hover:bg-millennium-accent transition-all hover:shadow-[0_0_15px_rgba(255,209,102,0.5)]">
                <LinkedinIcon size={18} />
              </a>
              <button onClick={handleShare} aria-label="Share this page" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-millennium-dark hover:bg-millennium-accent transition-all hover:shadow-[0_0_15px_rgba(255,209,102,0.5)]">
                <ShareIcon size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <p>&copy; {new Date().getFullYear()} Rotaract Club of Coimbatore Millennium. All rights reserved.</p>
          <p>Designed By Deep Alchemy Studio.</p>
        </div>
      </div>

      {/* Animated Skyline Placeholder */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10 pointer-events-none flex items-end justify-around">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-white w-full mx-1"
            style={{
              height: `${((i * 17) % 80) + 20}px`,
              borderTopLeftRadius: '4px',
              borderTopRightRadius: '4px'
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: ((i * 11) % 3) + 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </footer>
  );
}
