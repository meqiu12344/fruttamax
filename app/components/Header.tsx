"use client";

import Image from "next/image";

interface HeaderProps {
  isAtTop: boolean;
  onScrollToSection: (section: string) => void;
}

export default function Header({ isAtTop, onScrollToSection }: HeaderProps) {
  return (
    <header
      className={`fixed w-full mx-auto top-0 z-50 transition-all duration-300 ${
        isAtTop
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="FruttaMax Logo"
            width={150}
            height={60}
            className="h-auto w-auto max-h-16 max-w-xs transition-all duration-300"
            priority
          />
        </div>
        <nav className="hidden md:flex gap-10 text-sm font-semibold">
          <button
            onClick={() => onScrollToSection("features")}
            className={`${isAtTop ? "text-white/90 hover:text-white" : "text-gray-700 hover:text-red-500"} transition duration-300`}
          >
            Korzyści
          </button>
          <button
            onClick={() => onScrollToSection("products")}
            className={`${isAtTop ? "text-white/90 hover:text-white" : "text-gray-700 hover:text-red-500"} transition duration-300`}
          >
            Produkty
          </button>
          <button
            onClick={() => onScrollToSection("contact")}
            className={`${isAtTop ? "text-white/90 hover:text-white" : "text-gray-700 hover:text-red-500"} transition duration-300`}
          >
            Kontakt
          </button>
        </nav>
        <a href="https://www.sodaexpert.pl/syropy-fruttamax-c-4.html" className="btn btn-primary shadow-lg">
          Kupuj Teraz
        </a>
      </div>
    </header>
  );
}
