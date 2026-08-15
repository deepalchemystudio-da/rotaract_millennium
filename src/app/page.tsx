"use client";

import dynamic from "next/dynamic";

// Critical path — imported statically so they render fast
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Impact } from "@/components/Impact";

// Below-the-fold — loaded lazily to keep initial bundle lean
import { SignatureProjects } from "@/components/SignatureProjects";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { Awards } from "@/components/Awards";
import { Members } from "@/components/Members";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

// Heavy client-only components — dynamically imported (no SSR)
const JoinUs = dynamic(() => import("@/components/JoinUs").then((m) => ({ default: m.JoinUs })), {
  ssr: false,
  loading: () => <div className="h-24" />,
});

export default function Home() {
  return (
    <main className="relative bg-millennium-dark overflow-x-hidden">
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Impact />

      <SignatureProjects />
      <Events />
      <Gallery />
      <Awards />
      <Members />
      <JoinUs />

      <Footer />
      <BackToTop />
    </main>
  );
}
