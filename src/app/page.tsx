"use client";

import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Impact } from "@/components/Impact";

import { SignatureProjects } from "@/components/SignatureProjects";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { Awards } from "@/components/Awards";
import { Members } from "@/components/Members";
import { JoinUs } from "@/components/JoinUs";
import { BackToTop } from "@/components/BackToTop";

import { Footer } from "@/components/Footer";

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
