import { barData } from "../data";
import { useInView } from "../hooks/useInView";
import { BrandIcon } from "./BrandIcons";

export default function CTAWhatsApp() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="cta-whatsapp"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Chamada para ação"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/cta-bg.jpg"
          alt=""
          loading="lazy"
          width="1200"
          height="500"
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-charcoal-950/85" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-cream mb-6">
          Vai encarar uma partida?
        </h2>
        <p className="text-lg md:text-xl text-cream-dark mb-10">
          Chame a galera e venha para o Bola 8.
        </p>
        <a
          href={barData.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-felt-600 hover:bg-felt-500 active:bg-felt-700 text-cream px-10 py-5 text-lg font-medium tracking-wider transition-colors duration-200 rounded"
        >
          <BrandIcon name="phone" className="text-cream" size={20} />
          CHAMAR NO WHATSAPP
        </a>
      </div>
    </section>
  );
}
