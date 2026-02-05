"use client";

import { ReactNode } from "react";

interface Benefit {
  title: string;
  description: string;
  icon: ReactNode;
}

interface BenefitsSectionProps {
  benefits: Benefit[];
}

export default function BenefitsSection({ benefits }: BenefitsSectionProps) {
  return (
    <section id="features" className="py-20 bg-gradient-to-b from-transparent via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-4 animate-fade-in-up">
          Dlaczego <span className="text-transparent bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text">FruttaMax?</span>
        </h2>
        <p className="text-center text-gray-600 text-xl max-w-2xl mx-auto mb-16 animate-fade-in-up" style={{animationDelay: "0.1s"}}>
          Cztery powody, dla których kochamy nasze syropy
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`gradient-card p-8 rounded-2xl border border-white/50 shadow-smooth hover:shadow-lg group cursor-pointer scroll-reveal animate-fade-in-up transition-all hover:shadow-xl hover:-translate-y-1`}
              style={{animation: `fadeInUp 0.6s ease-out ${0.1 * (index + 1)}s both`}}
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 border border-gray-200 group-hover:scale-105 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
