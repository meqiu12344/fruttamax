"use client";

import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onScrollToSection: (section: string) => void;
}

export default function HeroSection({ onScrollToSection }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-black min-h-screen flex items-center justify-center">
      {/* Full Background Image */}
      <div className="absolute inset-0 w-full">
        <img 
          src="./hatter-nelkul.avif" 
          alt="FruttaMax syropy" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50"></div>
      </div>

      {/* Scroll Down Arrow - Centered */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20">
        <button
          onClick={() => onScrollToSection("features")}
          className="group flex flex-col items-center gap-3 hover:scale-125 transition-transform duration-300"
        >
          <div className="w-8 h-12 border-3 border-white rounded-full flex justify-center group-hover:border-red-400 transition">
            <ArrowDown className="h-5 w-5 text-white animate-arrow" />
          </div>
          <span className="text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">Sprawdź nasze oferty</span>
        </button>
      </div>
    </section>
  );
}
