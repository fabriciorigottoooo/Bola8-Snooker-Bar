import { barData } from "../data";
import { useInView } from "../hooks/useInView";
import { BrandIcon } from "./BrandIcons";

export default function Location() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="localizacao"
      className="py-20 md:py-28 bg-charcoal-900"
      aria-label="Localização"
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-cream mb-4">
            Encontre o Bola 8
          </h2>
          <div className="w-12 h-0.5 bg-felt-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Address info */}
          <div className="text-center md:text-left">
            <div className="mb-8">
              <p className="text-lg text-cream font-medium mb-1">
                {barData.address.street}
              </p>
              <p className="text-cream-dark">
                {barData.address.city} — {barData.address.state}
              </p>
              <p className="text-sm text-cream-dark mt-3 inline-flex items-center gap-2">
                <BrandIcon name="map" className="text-felt-400" size={16} />
                {barData.address.reference}
              </p>
            </div>

            <a
              href={barData.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-felt-600 hover:bg-felt-500 active:bg-felt-700 text-cream px-8 py-4 text-base font-medium tracking-wider transition-colors duration-200 rounded"
            >
              <BrandIcon name="map" className="text-cream" size={18} />
              COMO CHEGAR
            </a>
          </div>

          {/* Google Maps embed */}
          <div className="bg-charcoal-800 border border-charcoal-700 rounded overflow-hidden aspect-[4/3]">
            <iframe
              title="Localização do Bola 8 Snooker Bar"
              src="https://www.google.com/maps?q=Av.%20Raymundo%20Marques%20Pirangi%20SP&z=15&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
