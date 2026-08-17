import { useInView } from "../hooks/useInView";
import { BrandIcon } from "./BrandIcons";

const blocks = [
  {
    icon: "music" as const,
    title: "Música",
    description: "Música para acompanhar a noite.",
  },
  {
    icon: "tv" as const,
    title: "TV",
    description: "Acompanhe os jogos e seus programas favoritos.",
  },
  {
    icon: "billiard" as const,
    title: "Sinuca",
    description: "Quatro mesas para desafiar os amigos.",
  },
];

export default function MusicTV() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="musica-tv"
      className="py-20 md:py-28 bg-charcoal-950"
      aria-label="Música, TV e Sinuca"
    >
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-cream mb-4">
            Jogo, música e resenha.
          </h2>
          <div className="w-12 h-0.5 bg-felt-500 mx-auto" />
        </div>

        {/* Three blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blocks.map((block, index) => (
            <div
              key={index}
              className="bg-charcoal-900 border border-charcoal-700 rounded p-8 md:p-10 text-center group hover:border-felt-600/40 transition-colors duration-300"
            >
              <div className="mb-6 flex justify-center text-felt-400">
                <BrandIcon name={block.icon} size={52} />
              </div>
              <h3 className="font-display text-2xl md:text-3xl tracking-wider text-cream mb-4">
                {block.title}
              </h3>
              <p className="text-cream-dark leading-relaxed">
                {block.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
