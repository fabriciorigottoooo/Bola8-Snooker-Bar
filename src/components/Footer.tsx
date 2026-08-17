import { barData } from "../data";
import { BrandIcon } from "./BrandIcons";

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 border-t border-charcoal-800 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
              <BrandIcon name="billiard" className="text-felt-400" size={28} />
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl tracking-wider text-cream">
                  BOLA 8
                </span>
                <span className="text-[10px] tracking-[0.25em] text-felt-400 uppercase font-medium">
                  Snooker Bar
                </span>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-cream-dark">
              <span className="inline-flex items-center gap-2"><BrandIcon name="billiard" className="text-felt-400" size={16} /> Sinuca</span>
              <span className="inline-flex items-center gap-2"><BrandIcon name="beer" className="text-felt-400" size={16} /> Bebidas</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-cream-dark mt-1">
              <span className="inline-flex items-center gap-2"><BrandIcon name="music" className="text-felt-400" size={16} /> Música</span>
              <span className="inline-flex items-center gap-2"><BrandIcon name="tv" className="text-felt-400" size={16} /> TV</span>
            </div>
          </div>

          {/* Address */}
          <div className="text-center">
            <h3 className="font-display text-lg tracking-wider text-cream mb-3">
              ENDEREÇO
            </h3>
            <p className="text-sm text-cream-dark leading-relaxed">
              {barData.address.street}
              <br />
              {barData.address.city} — {barData.address.state}
            </p>
            <p className="text-xs text-charcoal-500 mt-2">
              {barData.address.reference}
            </p>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <h3 className="font-display text-lg tracking-wider text-cream mb-3">
              CONTATO
            </h3>
            <p className="text-sm text-cream-dark mb-1">
              WhatsApp: {barData.whatsapp}
            </p>
            <p className="text-sm text-cream-dark">
              Instagram:{" "}
              <a
                href={barData.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-felt-400 hover:text-felt-300 transition-colors"
              >
                {barData.instagram.handle}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-charcoal-800 pt-8 text-center">
          <p className="text-xs text-charcoal-500">
            © 2026 Bola 8 Snooker Bar. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
