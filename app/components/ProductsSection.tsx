"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  flavor: string;
  link: string;
  image?: string;
  description?: string;
  size?: string;
}

interface ProductLine {
  title: string;
  description: string;
  highlight: string;
  products: Product[];
  color: string;
  icon: ReactNode;
}

interface ProductsSectionProps {
  productLines: ProductLine[];
}

export default function ProductsSection({ productLines }: ProductsSectionProps) {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-16 animate-fade-in-up">
          Nasze <span className="text-transparent bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text">Kolekcje</span>
        </h2>
        
        <div className="space-y-20">
          {productLines.map((line, lineIndex) => (
            <div key={lineIndex} className="scroll-reveal">
              <div className={`bg-gradient-to-r ${line.color} rounded-3xl p-12 mb-12 text-white shadow-xl`}>
                <div className="flex items-center gap-4 mb-4">
                  {line.icon}
                  <h3 className="text-4xl md:text-5xl font-black">{line.title}</h3>
                </div>
                <div>
                  <p className="text-white/90 mb-2">{line.description}</p>
                  <p className="font-bold text-white">{line.highlight}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {line.products.map((product, prodIndex) => (
                  <a
                    key={product.id}
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <div className="gradient-card rounded-2xl overflow-hidden shadow-smooth h-full flex flex-col border border-white/60">
                      {product.image ? (
                        <div className="w-full h-96 flex items-center justify-center overflow-hidden bg-white relative group-hover:scale-110 transition-transform duration-500 ease-out">
                          <Image 
                            src={product.image} 
                            alt={product.name}
                            width={500}
                            height={500}
                            className="w-full h-full object-contain p-3"
                            priority={prodIndex < 3}
                          />
                        </div>
                      ) : (
                        <div className={`w-full h-96 bg-gradient-to-br ${line.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ease-out`}>
                          <div className="h-20 w-20 text-white/90">
                            {line.icon}
                          </div>
                        </div>
                      )}
                      <div className="px-4 py-3 bg-white/98 backdrop-blur-sm flex flex-col flex-grow">
                        <h4 className="font-black text-sm text-gray-900 mb-2 line-clamp-2">
                          {product.name}
                        </h4>
                        {product.description && (
                          <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                            {product.description}
                          </p>
                        )}
                        {product.size && (
                          <p className="text-xs font-semibold text-gray-700 mb-3">
                            📦 {product.size}
                          </p>
                        )}
                        <button className="w-full py-2 px-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg text-sm font-bold inline-flex items-center justify-center gap-2 mt-auto">
                          Sprawdź ofertę
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
