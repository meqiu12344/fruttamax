"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Droplets,
  Gauge,
  Leaf,
  Sparkles,
} from "lucide-react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import BenefitsSection from "./components/BenefitsSection";
import ProductsSection from "./components/ProductsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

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

export default function Home() {
  const [isScrolling, setIsScrolling] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [scrollRevealElements, setScrollRevealElements] = useState<Set<string>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 10);

      // Scroll reveal logic
      const elements = document.querySelectorAll(".scroll-reveal");
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;
        if (isVisible) {
          element.classList.add("in-view");
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsScrolling(true);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => setIsScrolling(false), 600);
  };

  
  const productLines: ProductLine[] = [
    {
      title: "FruttaMax Nowe Smaki",
      description: "Nowości w stałej ofercie",
      highlight: "Dostępne w wersji Classic i Light",
      color: "from-purple-500 to-pink-500",
      icon: <Sparkles className="h-10 w-10 text-white/90" />,
      products: [
        { id: 101, name: "Czerwona Oranżada", category: "Nowe", flavor: "red-orangeade", link: "https://www.sodaexpert.pl/szukaj?q=Czerwona+Oranżada", image: "/product_images/FruttaMax-ORANZADA-1.jpg", description: "Oranżada o intensywnym smaku", size: "500ml na 12L" },
        { id: 102, name: "Mojito", category: "Nowe", flavor: "mojito", link: "https://www.sodaexpert.pl/szukaj?q=Mojito", image: "/product_images/FruttaMax-MOJITO-1.jpg", description: "Limonka, mięta i świeżość", size: "500ml na 12L" },
        { id: 103, name: "Ice Tea Brzoskwinia Light", category: "Nowe", flavor: "ice-tea-peach-light", link: "https://www.sodaexpert.pl/szukaj?q=Ice+Tea", image: "/product_images/FruttaMax-ICE-TEA-PEACH-Light-1.jpg", description: "Herbata z brzoskwinią bez cukru", size: "500ml na 12L" },
        { id: 104, name: "Jabłko Mięta Light", category: "Nowe", flavor: "apple-mint-light", link: "https://www.sodaexpert.pl/szukaj?q=Jabłko+Mięta", image: "/product_images/FruttaMax-JABLKO-MIETA-Light-1.jpg", description: "Jabłko i mięta bez cukru", size: "500ml na 12L" },
        { id: 105, name: "Czerwona Oranżada Light", category: "Nowe", flavor: "red-orangeade-light", link: "https://www.sodaexpert.pl/szukaj?q=Czerwona+Oranżada+Light", image: "/product_images/FruttaMax-ORANZADA-Light-1.jpg", description: "Oranżada bez cukru", size: "500ml na 12L" },
        { id: 106, name: "Mojito Light", category: "Nowe", flavor: "mojito-light", link: "https://www.sodaexpert.pl/szukaj?q=Mojito+Light", image: "/product_images/FruttaMax-MOJITO-Light-1.jpg", description: "Mojito bez cukru", size: "500ml na 12L" },
        { id: 107, name: "Tonic Light", category: "Nowe", flavor: "tonic-light", link: "https://www.sodaexpert.pl/szukaj?q=Tonic+Light", image: "/product_images/FruttaMax-TONIC-Light-1.jpg", description: "Tonic bez cukru", size: "500ml na 12L" },
        { id: 108, name: "Różowy Grejpfrut Light", category: "Nowe", flavor: "pink-grapefruit-light", link: "https://www.sodaexpert.pl/szukaj?q=Różowy+Grejpfrut", image: "/product_images/FruttaMax-GREJPFRUT-Light-1.jpg", description: "Grejpfrut bez cukru", size: "500ml na 12L" },
      ],
    },
    {
      title: "FruttaMax Bubble12",
      description: "Klasyczne syropy owocowe pełne smaku",
      highlight: "Aż 60% zawartości owoców",
      color: "from-red-500 to-orange-500",
      icon: <Droplets className="h-10 w-10 text-white/90" />,
      products: [
        { id: 1, name: "Brzoskwinia", category: "Bubble12", flavor: "peach", link: "https://www.sodaexpert.pl/syrop-fruttamax-brzoskwinia-500-ml-na-12-litrow-p-28.html", image: "/product_images/Bubble_Oszibarack.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 2, name: "Wiśnia", category: "Bubble12", flavor: "cherry", link: "https://www.sodaexpert.pl/syrop-fruttamax-wisnia-500-ml-na-12-litrow-p-29.html", image: "/product_images/Bubble_meggy.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 3, name: "Truskawka", category: "Bubble12", flavor: "strawberry", link: "https://www.sodaexpert.pl/syrop-fruttamax-truskawka-500-ml-na-12-litrow-p-31.html", image: "/product_images/Bubble_eper.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 4, name: "Malina", category: "Bubble12", flavor: "raspberry", link: "https://www.sodaexpert.pl/syrop-fruttamax-malina-500-ml-na-12-litrow-p-30.html", image: "/product_images/Bubble_malna.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 5, name: "Pomarańcza", category: "Bubble12", flavor: "orange", link: "https://www.sodaexpert.pl/syrop-fruttamax-pomarancza-500ml-na-12-litrow-p-21.html", image: "/product_images/Bubble_narancs.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 6, name: "Granat", category: "Bubble12", flavor: "pomegranate", link: "https://www.sodaexpert.pl/szukaj?q=Granat", image: "/product_images/Bubble_granatalma.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 7, name: "Kiwi", category: "Bubble12", flavor: "kiwi", link: "https://www.sodaexpert.pl/szukaj?q=Kiwi", image: "/product_images/Bubble_kiwi.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 8, name: "Czarna porzeczka", category: "Bubble12", flavor: "blackcurrant", link: "https://www.sodaexpert.pl/szukaj?q=Czarna+porzeczka", image: "/product_images/Bubble_feketeribizli.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 9, name: "Cytryna-Limonka", category: "Bubble12", flavor: "lemon-lime", link: "https://www.sodaexpert.pl/syrop-fruttamax-cytryna-limonka-500-ml-na-12-litrow-p-20.html", image: "/product_images/Bubble_citrom.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 10, name: "Borówka", category: "Bubble12", flavor: "blueberry", link: "https://www.sodaexpert.pl/szukaj?q=Borówka", image: "/product_images/Bubble_afonya.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 11, name: "Cola", category: "Bubble12", flavor: "cola", link: "https://www.sodaexpert.pl/syrop-fruttamax-cola-500ml-na-12-litrow-p-22.html", image: "/product_images/Bubble_cola.jpg", description: "Smak klasycznej coli", size: "500ml na 12L" },
        { id: 12, name: "Limonka-Mięta-Bez", category: "Bubble12", flavor: "lime-mint-elderflower", link: "https://www.sodaexpert.pl/szukaj?q=Limonka", image: "/product_images/Bubble_bodza_lime.jpg", description: "Świeża kombinacja smaków", size: "500ml na 12L" },
        { id: 13, name: "Winogrono", category: "Bubble12", flavor: "grape", link: "https://www.sodaexpert.pl/szukaj?q=Winogrono", image: "/product_images/Bubble_szolo.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 14, name: "Mango", category: "Bubble12", flavor: "mango", link: "https://www.sodaexpert.pl/szukaj?q=Mango", image: "/product_images/Bubble_mango.jpg", description: "60% zawartości owoców", size: "500ml na 12L" },
        { id: 15, name: "Tonic", category: "Bubble12", flavor: "tonic", link: "https://www.sodaexpert.pl/szukaj?q=Tonic", image: "/product_images/Bubble_tonic.jpg", description: "Elegancki smak toniku", size: "500ml na 12L" },
        { id: 16, name: "Czerwona Oranżada", category: "Bubble12", flavor: "red-orangeade", link: "https://www.sodaexpert.pl/szukaj?q=Oranżada", image: "/product_images/FruttaMax-ORANZADA-1.jpg", description: "Aromatyczna oranżada", size: "500ml na 12L" },
        { id: 17, name: "Energy Drink", category: "Bubble12", flavor: "energy", link: "https://www.sodaexpert.pl/szukaj?q=Energy", image: "/product_images/energy.png", description: "Energizujący napój", size: "500ml na 12L" },
        { id: 18, name: "Edycja Świąteczna", category: "Bubble12", flavor: "xmas", link: "https://www.sodaexpert.pl/szukaj?q=Świąteczna", image: "/product_images/Bubble_Fahej_szilva.jpg", description: "Limitowana edycja", size: "500ml na 12L" },
        { id: 19, name: "Mojito", category: "Bubble12", flavor: "mojito", link: "https://www.sodaexpert.pl/syrop-fruttamax-mojito-500ml-na-12-litrow-p-139.html", image: "/product_images/FruttaMax-MOJITO-1.jpg", description: "Tropikalny smak mojito", size: "500ml na 12L" },
      ],
    },
    {
      title: "FruttaMax Bubble12 Light",
      description: "Lekkie wersje ulubionych smaków",
      highlight: "Bez dodatku cukru",
      color: "from-green-500 to-lime-500",
      icon: <Leaf className="h-10 w-10 text-white/90" />,
      products: [
        { id: 50, name: "Truskawka Light", category: "Light", flavor: "strawberry-light", link: "https://www.sodaexpert.pl/syrop-fruttamax-truskawka-light-500ml-na-12-litrow-p-18.html", image: "/product_images/Bubble_light_eper.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 51, name: "Malina Light", category: "Light", flavor: "raspberry-light", link: "https://www.sodaexpert.pl/syrop-fruttamax-malina-light-500-ml-na-12-litrow-p-16.html", image: "/product_images/Bubble_light_malna.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 52, name: "Pomarańcza Light", category: "Light", flavor: "orange-light", link: "https://www.sodaexpert.pl/syrop-fruttamax-pomarancza-light-500ml-na-12-litrow-p-15.html", image: "/product_images/Bubble_light_narancs.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 53, name: "Cytryna-Limonka Light", category: "Light", flavor: "lemon-lime-light", link: "https://www.sodaexpert.pl/syrop-fruttamax-cytryna-limonka-light-500-ml-na-12-litrow-p-17.html", image: "/product_images/Bubble_light_citrom.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 54, name: "Limonka-Mięta-Bez Light", category: "Light", flavor: "lime-mint-elderflower-light", link: "https://www.sodaexpert.pl/szukaj?q=Limonka+Light", image: "/product_images/Bubble_light_bodza_lime.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 55, name: "Mango Light", category: "Light", flavor: "mango-light", link: "https://www.sodaexpert.pl/szukaj?q=Mango+Light", image: "/product_images/Bubble_light_mango.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 56, name: "Borówka Light", category: "Light", flavor: "blueberry-light", link: "https://www.sodaexpert.pl/szukaj?q=Borówka+Light", image: "/product_images/Bubble_light_afonya.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 57, name: "Ice Tea Cytryna Light", category: "Light", flavor: "ice-tea-lemon-light", link: "https://www.sodaexpert.pl/szukaj?q=Ice+Tea+Cytryna", image: "/product_images/Bubble_light_zoldtea.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 58, name: "Radler Cytrynowy Light", category: "Light", flavor: "radler-light", link: "https://www.sodaexpert.pl/szukaj?q=Radler", image: "/product_images/Bubble_light_radler.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 59, name: "Morela Light", category: "Light", flavor: "apricot-light", link: "https://www.sodaexpert.pl/szukaj?q=Morela", image: "/product_images/Bubble_light_sargabarack.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 60, name: "Czerwona Oranżada Light", category: "Light", flavor: "red-orangeade-light", link: "https://www.sodaexpert.pl/szukaj?q=Oranżada+Light", image: "/product_images/FruttaMax-ORANZADA-Light-1.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 61, name: "Wiśnia Light", category: "Light", flavor: "cherry-light", link: "https://www.sodaexpert.pl/szukaj?q=Wiśnia+Light", image: "/product_images/Bubble_light_meggy.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 62, name: "Ice Tea Brzoskwinia Light", category: "Light", flavor: "ice-tea-peach-light", link: "https://www.sodaexpert.pl/syrop-fruttamax-ice-tea-brzoskwinia-light-500ml-na-12-litrow-p-136.html", image: "/product_images/FruttaMax-ICE-TEA-PEACH-Light-1.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 63, name: "Energy Drink Light", category: "Light", flavor: "energy-light", link: "https://www.sodaexpert.pl/szukaj?q=Energy+Light", image: "/product_images/energy-light-1.png", description: "Bez cukru, energizujący", size: "500ml na 12L" },
        { id: 64, name: "Mojito Light", category: "Light", flavor: "mojito-light", link: "https://www.sodaexpert.pl/szukaj?q=Mojito+Light", image: "/product_images/FruttaMax-MOJITO-Light-1.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 65, name: "Jabłko Mięta Light", category: "Light", flavor: "apple-mint-light", link: "https://www.sodaexpert.pl/syrop-fruttamax-jablko-mieta-light-500ml-na-12-litrow-p-135.html", image: "/product_images/FruttaMax-JABLKO-MIETA-Light-1.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 66, name: "Różowy Grejpfrut Light", category: "Light", flavor: "pink-grapefruit-light", link: "https://www.sodaexpert.pl/szukaj?q=Grejpfrut+Light", image: "/product_images/FruttaMax-GREJPFRUT-Light-1.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
        { id: 67, name: "Tonic Light", category: "Light", flavor: "tonic-light", link: "https://www.sodaexpert.pl/szukaj?q=Tonic+Light", image: "/product_images/FruttaMax-TONIC-Light-1.jpg", description: "Bez cukru, pełny smak", size: "500ml na 12L" },
      ],
    },
  ];

  const benefits = [
    {
      title: "Niesamowity smak",
      description: "Niebiański aromat owoców w każdej porcji",
      icon: <Sparkles className="h-7 w-7 text-red-500" />,
    },
    {
      title: "Wydajność",
      description: "1 butelka = 12 litrów napoju owocowego",
      icon: <Gauge className="h-7 w-7 text-red-500" />,
    },
    {
      title: "Ekologia",
      description: "Mniej butelek PET, mniej odpadów",
      icon: <Leaf className="h-7 w-7 text-red-500" />,
    },
    {
      title: "Łatwe dozowanie",
      description: "Miarka w każdym opakowaniu",
      icon: <Droplets className="h-7 w-7 text-red-500" />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header isAtTop={isAtTop} onScrollToSection={scrollToSection} />

      <main>
        <HeroSection onScrollToSection={scrollToSection} />
        <BenefitsSection benefits={benefits} />
        <ProductsSection productLines={productLines} />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
