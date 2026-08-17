import { barData } from "../data";
import { useInView } from "../hooks/useInView";
import { BrandIcon } from "./BrandIcons";

const features = [
  {
    icon: "billiard" as const,
    title: `${barData.poolTables} mesas`,
    description: "Sinuca com os amigos",
  },
  {
    icon: "music" as const,
    title: "Música",
    description: "Som para a noite toda",
  },
  {
    icon: "tv" as const,
    title: "TV",
    description: "Jogos e programas",
  },
  {
    icon: "beer" as const,
    title: "Bebidas & porções",
    description: "Cardápio completo",
  },
];

export default function Experience() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="experiencia"
      className="py-20 md:py-28 bg-charcoal-900"
      aria-label="Sobre o Bola 8"
    >
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-cream mb-6">
            Sinuca, música e aquela resenha.
          </h2>
          <p className="text-lg md:text-xl text-cream-dark max-w-2xl mx-auto leading-relaxed">
            O Bola 8 é o ponto de encontro para quem quer jogar sinuca, tomar
            uma bebida e curtir com os amigos.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-charcoal-800 border border-charcoal-700 rounded p-6 md:p-8 text-center group hover:border-felt-600/50 transition-colors duration-300"
            >
              <div className="mb-4 flex justify-center text-felt-400">
                <BrandIcon name={feature.icon} size={34} />
              </div>
              <h3 className="font-display text-xl md:text-2xl tracking-wider text-cream mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-cream-dark">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
