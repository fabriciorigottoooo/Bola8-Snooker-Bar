import { barData } from "../data";
import { useInView } from "../hooks/useInView";
import { BrandIcon } from "./BrandIcons";

export default function Sinuca() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="sinuca"
      className="relative py-20 md:py-28 overflow-hidden"
      aria-label="Sinuca"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/sinuca-section.jpg"
          alt=""
          loading="lazy"
          width="1200"
          height="600"
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-charcoal-950/80" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-cream mb-6">
          Bora jogar?
        </h2>

        <p className="text-lg md:text-xl text-cream-dark mb-10 max-w-xl mx-auto">
          {barData.poolTables} mesas. Fichas na mão e jogo valendo.
        </p>

        {/* Info cards */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <div className="bg-charcoal-800/80 backdrop-blur-sm border border-charcoal-700 rounded px-8 py-6 text-center min-w-[200px]">
            <div className="mb-2 flex justify-center text-felt-400">
              <BrandIcon name="billiard" size={30} />
            </div>
            <span className="font-display text-3xl text-felt-400 tracking-wider block">
              {barData.poolTables}
            </span>
            <span className="text-sm text-cream-dark">mesas de sinuca</span>
          </div>
          <div className="bg-charcoal-800/80 backdrop-blur-sm border border-charcoal-700 rounded px-8 py-6 text-center min-w-[200px]">
            <div className="mb-2 flex justify-center text-felt-400">
              <BrandIcon name="coin" size={30} />
            </div>
            <span className="font-display text-2xl text-felt-400 tracking-wider block">
              {barData.poolSystem}
            </span>
            <span className="text-sm text-cream-dark">sistema de jogo</span>
          </div>
        </div>

        <a
          href={barData.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-felt-600 hover:bg-felt-500 active:bg-felt-700 text-cream px-8 py-4 text-base font-medium tracking-wider transition-colors duration-200 rounded"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          CHAMAR NO WHATSAPP
        </a>
      </div>
    </section>
  );
}
