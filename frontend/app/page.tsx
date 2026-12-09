"use client";
import Building3D from "@/components/Building3D";
import ApartmentExplorer from "@/components/ApartmentExplorer";

import { useState } from "react";
import {
  Building2,
  MapPin,
  ArrowRight,
  BedDouble,
  Bath,
  Maximize,
  Menu,
  X,
} from "lucide-react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#101a25] text-white">
      <nav className="flex items-center justify-between px-6 md:px-16 py-6 border-b border-white/10">
        <h1 className="text-2xl font-serif tracking-widest text-[#d7bd8a]">
          AURELIA
        </h1>

        <div className="hidden md:flex gap-9 text-sm text-gray-300">
          <a href="#home">Home</a>
          <a href="#residences">Residences</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a
          href="#contact"
          className="hidden md:block bg-[#d7bd8a] text-black px-6 py-3 text-sm"
        >
          Book a Visit
        </a>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-5 p-6 bg-[#172535] md:hidden">
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#residences" onClick={() => setMenuOpen(false)}>
            Residences
          </a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experience
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
      )}

      <section
        id="home"
        className="relative min-h-[680px] flex items-center px-6 md:px-20"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(10,20,30,.95),rgba(10,20,30,.25)),url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-2xl py-28">
          <p className="text-[#d7bd8a] tracking-[.35em] text-sm mb-7">
            AN ADDRESS ABOVE THE ORDINARY
          </p>

          <h2 className="text-6xl md:text-8xl font-serif leading-tight">
            Live Beyond
            <br />
            <span className="text-[#d7bd8a]">Luxury.</span>
          </h2>

          <p className="text-gray-300 mt-7 text-lg leading-8">
            Discover an exceptional collection of residences designed for people
            who appreciate architecture, privacy and timeless elegance.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="#residences"
              className="bg-[#d7bd8a] text-black px-8 py-4 flex items-center gap-3"
            >
              Explore Residences <ArrowRight size={18} />
            </a>

            <a href="#contact" className="border border-white/50 px-8 py-4">
              Book a Viewing
            </a>
          </div>

          <div className="mt-14 flex gap-8 text-sm text-gray-300">
            <span>32 Floors</span>
            <span>Luxury Living</span>
            <span>Premium Design</span>
          </div>
        </div>
      </section>
      <section id="building" className="px-6 md:px-20 py-20 bg-[#101a25]">
        <div className="mb-10">
          <p className="text-[#d7bd8a] tracking-widest text-sm">
            INTERACTIVE ARCHITECTURE
          </p>

          <h2 className="text-4xl font-serif mt-4">Explore Your Future Home</h2>
        </div>

        <Building3D />
      </section>

      <section id="residences" className="px-6 md:px-20 py-24">
        <p className="text-[#d7bd8a] tracking-widest text-sm">THE COLLECTION</p>

        <h2 className="text-4xl md:text-5xl font-serif mt-4">
          Residences Designed Around You
        </h2>

        <div className="grid md:grid-cols-3 gap-7 mt-12">
          {[
            {
              name: "One Bedroom Suite",
              beds: "1 Bedroom",
              area: "950 sq.ft",
              image: "photo-1600210492486-724fe5c67fb0",
            },
            {
              name: "Two Bedroom Residence",
              beds: "2 Bedrooms",
              area: "1450 sq.ft",
              image: "photo-1600607687920-4e2a09cf159d",
            },
            {
              name: "Three Bedroom Penthouse",
              beds: "3 Bedrooms",
              area: "2200 sq.ft",
              image: "photo-1600607687939-ce8a6c25118c",
            },
          ].map((item) => (
            <article key={item.name} className="bg-[#1b2937] overflow-hidden">
              <img
                src={`https://images.unsplash.com/${item.image}?w=800`}
                alt={item.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-serif">{item.name}</h3>
                <div className="flex gap-5 text-sm text-gray-400 mt-5">
                  <span className="flex gap-2 items-center">
                    <BedDouble size={16} /> {item.beds}
                  </span>
                  <span className="flex gap-2 items-center">
                    <Maximize size={16} /> {item.area}
                  </span>
                </div>
                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 text-[#d7bd8a]"
                >
                  Enquire Now <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ApartmentExplorer />

      <section id="experience" className="px-6 md:px-20 py-24 bg-[#172535]">
        <div className="max-w-3xl">
          <p className="text-[#d7bd8a] tracking-widest text-sm">
            THE AURELIA EXPERIENCE
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mt-5">
            Architecture Meets Elegance
          </h2>
          <p className="text-gray-300 leading-8 mt-6">
            Every residence is thoughtfully planned to bring natural light,
            comfort and sophisticated living into your everyday experience.
          </p>
        </div>
      </section>

      <section id="contact" className="px-6 md:px-20 py-24">
        <div className="max-w-xl mx-auto text-center">
          <Building2 className="mx-auto text-[#d7bd8a]" size={38} />
          <h2 className="text-4xl font-serif mt-5">Your New Address Awaits</h2>
          <p className="text-gray-400 mt-5">
            Schedule a private viewing of Aurelia Residences.
          </p>
          <a
            href="mailto:hello@example.com?subject=Viewing%20Request%20-%20Aurelia%20Residences"
            className="inline-flex mt-8 bg-[#d7bd8a] text-black px-8 py-4 gap-3 items-center"
          >
            <MapPin size={18} /> Contact Our Team
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 md:px-20 py-8 text-center text-gray-500 text-sm">
        © 2026 Aurelia Residences. All rights reserved.
      </footer>
    </main>
  );
}
