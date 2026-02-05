"use client";

import { Building2, Mail, Phone, Users } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-4 animate-fade-in-up">
          Mamy pytania? <span className="text-transparent bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text">Piszemy!</span>
        </h2>
        <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">Chętnie odpowiemy na wszystkie Twoje pytania. Wybierz najwygodniejszy dla Ciebie sposób kontaktu.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="gradient-card rounded-2xl p-10 shadow-smooth border border-white/50 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 scroll-reveal animate-slide-in-left">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 border border-gray-200 group-hover:scale-105 transition-transform duration-300 group-hover:bg-red-50">
              <Users className="h-6 w-6 text-red-500 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-black text-2xl text-gray-900 mb-2">Dla klientów detalicznych</h3>
            <p className="text-sm text-gray-600 mb-6">Informacje o produktach, zamawianie, wsparcie</p>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wide">Telefon</p>
                <a href="tel:+48721321123" className="text-red-500 font-black text-lg hover:text-orange-500 transition flex items-center gap-2 mb-3">
                  <Phone className="h-5 w-5" />
                  +48 721 321 123
                </a>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wide">Email</p>
                <a href="mailto:info@fruttamax.pl" className="text-red-500 font-black text-lg hover:text-orange-500 transition flex items-center gap-2 mb-3">
                  <Mail className="h-5 w-5" />
                  info@fruttamax.pl
                </a>
              </div>
              <div className="pt-4 border-t border-white/30">
                <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-2">Godziny pracy</p>
                <p className="text-gray-700 font-semibold">Pn-Pt: 9:00 - 17:00</p>
                <p className="text-gray-600 text-sm">Sb-Nd: Zamknięte</p>
              </div>
            </div>
          </div>

          <div className="gradient-card rounded-2xl p-10 shadow-smooth border border-white/50 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 scroll-reveal animate-slide-in-right">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 border border-gray-200 group-hover:scale-105 transition-transform duration-300 group-hover:bg-red-50">
              <Building2 className="h-6 w-6 text-red-500 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-black text-2xl text-gray-900 mb-2">Dla klientów hurtowych</h3>
            <p className="text-sm text-gray-600 mb-6">Zamówienia duże, współpraca B2B, oferty specjalne</p>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wide">Telefon</p>
                <a href="tel:+48797457481" className="text-red-500 font-black text-lg hover:text-orange-500 transition flex items-center gap-2 mb-3">
                  <Phone className="h-5 w-5" />
                  +48 797 457 481
                </a>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1 font-semibold uppercase tracking-wide">Email</p>
                <a href="mailto:biuro@fruttamax.pl" className="text-red-500 font-black text-lg hover:text-orange-500 transition flex items-center gap-2 mb-3">
                  <Mail className="h-5 w-5" />
                  biuro@fruttamax.pl
                </a>
              </div>
              <div className="pt-4 border-t border-white/30">
                <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-2">Godziny pracy</p>
                <p className="text-gray-700 font-semibold">Pn-Pt: 8:00 - 18:00</p>
                <p className="text-gray-600 text-sm">Sb: 9:00 - 13:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-12 text-center shadow-xl scroll-reveal hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 mb-12">
          <p className="text-white/90 mb-3 text-lg font-semibold">Wyłączny importer na Polskę:</p>
          <h4 className="text-4xl md:text-5xl font-black text-white mb-6 hover:scale-105 transition-transform duration-300">SODAEXPERT</h4>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              <span>ul. Zdrojowa 27, 66-003 Przytok</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <a href="tel:+48721321123" className="hover:text-white transition">+48 721 321 123</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              <a href="mailto:info@sodaexpert.pl" className="hover:text-white transition">info@sodaexpert.pl</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
