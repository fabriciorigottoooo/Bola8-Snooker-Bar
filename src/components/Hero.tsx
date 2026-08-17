import { barData } from "../data";
import { BrandIcon } from "./BrandIcons";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Início"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Ambiente do Bola 8 Snooker Bar — placeholder, substituir pela foto real"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/50 to-charcoal-950/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20 pb-12">
        <div className="animate-fade-in-up">
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider leading-none text-cream mb-1">
            BOLA 8
          </h1>
          <p className="font-display text-2xl sm:text-3xl md:text-4xl tracking-[0.3em] text-felt-400 mb-6">
            SNOOKER BAR
          </p>
        </div>

        <p className="animate-fade-in-up delay-200 text-lg sm:text-xl md:text-2xl text-cream/90 font-light mb-3">
          Sua próxima partida começa aqui.
        </p>

        <p className="animate-fade-in-up delay-300 text-sm sm:text-base text-cream-dark tracking-wider mb-10">
          Sinuca • Bebidas • Música • Resenha
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href={barData.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-felt-600 hover:bg-felt-500 active:bg-felt-700 text-cream px-8 py-4 text-base font-medium tracking-wider transition-colors duration-200 rounded w-full sm:w-auto justify-center"
          >
            <BrandIcon name="phone" className="text-cream" size={18} />
            CHAMAR NO WHATSAPP
          </a>
          <a
            href={barData.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-cream/30 hover:border-cream/60 text-cream px-8 py-4 text-base font-medium tracking-wider transition-colors duration-200 rounded w-full sm:w-auto justify-center"
          >
            <BrandIcon name="map" className="text-cream" size={18} />
            COMO CHEGAR
          </a>
        </div>

        {/* Info badges */}
        <div className="animate-fade-in-up delay-500 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-cream-dark">
          <span className="flex items-center gap-2">
            <BrandIcon name="billiard" className="text-felt-400" size={16} />
            {barData.poolTables} mesas
          </span>
          <span className="hidden sm:inline text-charcoal-600">|</span>
          <span className="flex items-center gap-2">
            <BrandIcon name="beer" className="text-felt-400" size={16} />
            Bebidas & porções
          </span>
          <span className="hidden sm:inline text-charcoal-600">|</span>
          <span className="flex items-center gap-2">
            <BrandIcon name="tv" className="text-felt-400" size={16} />
            TV + música
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-cream/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
