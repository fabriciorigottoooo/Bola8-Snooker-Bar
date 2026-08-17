import { useState } from "react";
import { barData, type MenuItem } from "../data";
import { useInView } from "../hooks/useInView";
import { BrandIcon } from "./BrandIcons";

type CategoryKey = "bebidas" | "porcoes" | "lanches";

const categories: { key: CategoryKey; label: string; icon: "beer" | "camera" | "phone" }[] = [
  { key: "bebidas", label: "Bebidas", icon: "beer" },
  { key: "porcoes", label: "Porções", icon: "camera" },
  { key: "lanches", label: "Lanches", icon: "phone" },
];

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="bg-charcoal-800 border border-charcoal-700 rounded overflow-hidden group hover:border-charcoal-600 transition-colors duration-300">
      {/* Placeholder image area */}
      <div className="h-40 sm:h-44 bg-charcoal-700 flex items-center justify-center relative overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            width="400"
            height="176"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="text-center text-charcoal-500">
            <div className="mb-1 flex justify-center"><BrandIcon name="camera" size={32} /></div>
            <span className="text-xs">Foto em breve</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-display text-lg tracking-wider text-cream mb-1">
          {item.name}
        </h4>
        <p className="text-sm text-cream-dark mb-3">{item.description}</p>
        <span className="text-felt-400 font-semibold text-sm">{item.price}</span>
      </div>
    </div>
  );
}

export default function Menu() {
  const { ref, isVisible } = useInView();

  // Filter to only categories with items
  const availableCategories = categories.filter(
    (cat) => barData.menu[cat.key] && barData.menu[cat.key].length > 0
  );

  const [activeCategory, setActiveCategory] = useState<CategoryKey>(
    availableCategories[0]?.key || "bebidas"
  );

  if (availableCategories.length === 0) return null;

  const currentItems = barData.menu[activeCategory] || [];

  return (
    <section
      id="cardapio"
      className="py-20 md:py-28 bg-charcoal-900"
      aria-label="Cardápio"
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
            Cardápio
          </h2>
          <div className="w-12 h-0.5 bg-felt-500 mx-auto" />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10 flex-wrap">
          {availableCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium tracking-wider rounded transition-all duration-200 ${
                activeCategory === cat.key
                  ? "bg-felt-600 text-cream"
                  : "bg-charcoal-800 text-cream-dark hover:bg-charcoal-700 border border-charcoal-700"
              }`}
              aria-pressed={activeCategory === cat.key}
            >
              <BrandIcon name={cat.icon} size={16} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {currentItems.map((item, index) => (
            <MenuCard key={`${activeCategory}-${index}`} item={item} />
          ))}
        </div>

        <p className="text-center text-xs text-charcoal-500 mt-8">
          Cardápio sujeito a alterações. Preços e produtos em atualização.
        </p>
      </div>
    </section>
  );
}
