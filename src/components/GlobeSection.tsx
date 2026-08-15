"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Html, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";

// Procedural stars/dots for the globe surface
function GlobeSurface() {
  const points = useMemo(() => {
    const p = new Float32Array(3000);
    for (let i = 0; i < 3000; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2; // radius
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group>
      <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#ffffff" size={0.02} sizeAttenuation={true} depthWrite={false} opacity={0.3} />
      </Points>
      {/* Base sphere for occlusion */}
      <Sphere args={[1.98, 64, 64]}>
        <meshBasicMaterial color="#071a3d" />
      </Sphere>
    </group>
  );
}

const pins = [
  { id: 1, lat: 20, lng: 30, title: "Community Service", desc: "Medical camp in rural area", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070" },
  { id: 2, lat: -10, lng: 110, title: "International Collab", desc: "Joint project with Rotaract club of Singapore", img: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2092" },
  { id: 3, lat: 40, lng: -70, title: "Rotary Events", desc: "District Assembly 2023", img: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=1974" },
  { id: 4, lat: -30, lng: -50, title: "Leadership Program", desc: "Youth leadership summit", img: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1949" }
];

function GlobePins({ onHover }: { onHover: (pin: any) => void }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {pins.map((pin) => {
        // Convert lat/lng to 3D spherical coordinates
        const phi = (90 - pin.lat) * (Math.PI / 180);
        const theta = (pin.lng + 180) * (Math.PI / 180);
        const r = 2.05; // slightly above surface
        const x = -(r * Math.sin(phi) * Math.cos(theta));
        const z = (r * Math.sin(phi) * Math.sin(theta));
        const y = (r * Math.cos(phi));

        return (
          <group key={pin.id} position={[x, y, z]}>
            <Html center>
              <div 
                className="cursor-pointer text-millennium-accent hover:scale-150 transition-transform duration-300"
                onMouseEnter={() => onHover(pin)}
                onMouseLeave={() => onHover(null)}
              >
                <div className="relative">
                  <MapPin size={24} className="relative z-10 drop-shadow-[0_0_8px_rgba(255,209,102,0.8)]" />
                  <div className="absolute inset-0 bg-millennium-accent rounded-full animate-ping opacity-50" />
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export function GlobeSection() {
  const [hoveredPin, setHoveredPin] = useState<any>(null);

  return (
    <section className="py-32 relative bg-millennium-dark h-[120vh] flex flex-col justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 mb-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
        >
          Global <span className="text-gradient-gold">Footprint</span>
        </motion.h2>
        <p className="text-white/70 max-w-xl mx-auto text-lg">
          Our impact transcends borders through international collaborations and community service.
        </p>
      </div>

      <div className="absolute inset-0 top-32">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <GlobeSurface />
          <GlobePins onHover={setHoveredPin} />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            minPolarAngle={Math.PI / 2.5}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Canvas>
      </div>

      {/* Info Popup */}
      <AnimatePresence>
        {hoveredPin && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-sm glass rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: `url(${hoveredPin.img})` }} />
            <div className="p-6">
              <h3 className="text-xl font-bold text-millennium-accent mb-2">{hoveredPin.title}</h3>
              <p className="text-white/80">{hoveredPin.desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
