"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="mb-6 flex justify-center">
          <Image
            src="/logo.png"
            alt="FruttaMax Logo"
            width={150}
            height={60}
            className="h-auto w-auto max-h-14 max-w-xs"
          />
        </div>
        <p className="text-gray-400 mb-2">© 2026 FruttaMax. Wszystkie prawa zastrzeżone.</p>
        <p className="text-gray-500 text-sm">Syropy owocowe jakości premium</p>
      </div>
    </footer>
  );
}
