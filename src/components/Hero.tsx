import { barData } from "../data";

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
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            CHAMAR NO WHATSAPP
          </a>
          <a
            href={barData.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-cream/30 hover:border-cream/60 text-cream px-8 py-4 text-base font-medium tracking-wider transition-colors duration-200 rounded w-full sm:w-auto justify-center"
          >
            📍 COMO CHEGAR
          </a>
        </div>

        {/* Info badges */}
        <div className="animate-fade-in-up delay-500 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-cream-dark">
          <span className="flex items-center gap-2">
            <span>🎱</span> {barData.poolTables} mesas
          </span>
          <span className="hidden sm:inline text-charcoal-600">|</span>
          <span className="flex items-center gap-2">
            <span>🍻</span> Bebidas & porções
          </span>
          <span className="hidden sm:inline text-charcoal-600">|</span>
          <span className="flex items-center gap-2">
            <span>📺</span> TV + música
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
