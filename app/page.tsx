"use client";

import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/ui/hero";
import { Discography } from "@/components/ui/discography";
import { Playlist } from "@/components/ui/playlist";
import { About } from "@/components/ui/about";
import { Contact } from "@/components/ui/contact";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500 selection:text-black overflow-hidden">
      <a
        href="#inhalt"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-white px-6 py-3 font-bold text-black focus:translate-y-0"
      >
        Zum Inhalt springen
      </a>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Discography />
        <Playlist />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
