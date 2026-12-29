import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { ProcessAndFounders } from "@/components/ProcessAndFounders";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-obsidian text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <ProcessAndFounders />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
