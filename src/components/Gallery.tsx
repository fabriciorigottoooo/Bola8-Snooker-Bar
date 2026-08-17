import { barData } from "../data";
import { useInView } from "../hooks/useInView";

export default function Gallery() {
  const { ref, isVisible } = useInView();

  const images = barData.gallery;

  return (
    <section
      id="galeria"
      className="py-20 md:py-28 bg-charcoal-950"
      aria-label="Galeria de fotos"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-cream mb-4">
            Conheça o Bola 8
          </h2>
          <div className="w-12 h-0.5 bg-felt-500 mx-auto" />
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] sm:auto-rows-[220px] md:auto-rows-[250px]">
          {/* Large image - spans 2 cols and 2 rows */}
          {images[0] && (
            <div className="col-span-2 row-span-2 relative overflow-hidden rounded group">
              <img
                src={images[0].src}
                alt={images[0].alt}
                loading="lazy"
                width="800"
                height="500"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/20 transition-colors duration-300" />
            </div>
          )}

          {/* Top right */}
          {images[1] && (
            <div className="relative overflow-hidden rounded group">
              <img
                src={images[1].src}
                alt={images[1].alt}
                loading="lazy"
                width="400"
                height="250"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/20 transition-colors duration-300" />
            </div>
          )}

          {/* Right of top right */}
          {images[2] && (
            <div className="relative overflow-hidden rounded group">
              <img
                src={images[2].src}
                alt={images[2].alt}
                loading="lazy"
                width="400"
                height="250"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/20 transition-colors duration-300" />
            </div>
          )}

          {/* Bottom right wide */}
          {images[3] && (
            <div className="col-span-2 relative overflow-hidden rounded group">
              <img
                src={images[3].src}
                alt={images[3].alt}
                loading="lazy"
                width="800"
                height="250"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/20 transition-colors duration-300" />
            </div>
          )}

          {/* Bottom full width */}
          {images[4] && (
            <div className="col-span-2 md:col-span-4 relative overflow-hidden rounded group h-[200px] md:h-[300px]">
              <img
                src={images[4].src}
                alt={images[4].alt}
                loading="lazy"
                width="1200"
                height="300"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/20 transition-colors duration-300" />
            </div>
          )}
        </div>

        <p className="text-center text-xs text-charcoal-500 mt-4">
          Imagens ilustrativas — fotos reais do Bola 8 em breve.
        </p>
      </div>
    </section>
  );
}
