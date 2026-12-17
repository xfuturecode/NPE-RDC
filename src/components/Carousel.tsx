import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

const slides = [
  { color: "#0f5132", label: "Bassin du Congo" },
  { color: "#1a3026", label: "Forêt tropicale" },
  { color: "#376543", label: "Faune sauvage" },
  { color: "#c9dfaa", label: "Communautés locales" },
];

export function Carousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[500px] overflow-hidden rounded-lg shadow-lg border border-line">
      {slides.map((slide, i) => (
        <div
          key={slide.color}
          className={`absolute inset-0 w-full h-full opacity-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          } bg-[${slide.color}]`}
        >
          <div className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
            {slide.label}
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Diapositive ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === index ? "bg-forest" : "bg-white/60 hover:bg-forest/80"
            }`}
          />
        ))}
      </div>
      <button
        aria-label="Précédent"
        onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
      >
        <Icon name="arrow" size={16} className="rotate-180" />
      </button>
      <button
        aria-label="Suivant"
        onClick={() => setIndex((i) => (i + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
      >
        <Icon name="arrow" size={16} />
      </button>
    </div>
  );
}
