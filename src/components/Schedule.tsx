import { barData } from "../data";
import { useInView } from "../hooks/useInView";

const dayLabels: Record<string, string> = {
  segunda: "Segunda-feira",
  terca: "Terça-feira",
  quarta: "Quarta-feira",
  quinta: "Quinta-feira",
  sexta: "Sexta-feira",
  sabado: "Sábado",
  domingo: "Domingo",
};

const dayOrder = [
  "segunda",
  "terca",
  "quarta",
  "quinta",
  "sexta",
  "sabado",
  "domingo",
];

export default function Schedule() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="horarios"
      className="py-20 md:py-28 bg-charcoal-950"
      aria-label="Horário de funcionamento"
    >
      <div
        ref={ref}
        className={`max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-cream mb-4">
            Horário de funcionamento
          </h2>
          <div className="w-12 h-0.5 bg-felt-500 mx-auto" />
        </div>

        {/* Schedule table */}
        <div className="bg-charcoal-900 border border-charcoal-700 rounded p-6 md:p-8">
          <div className="space-y-0 divide-y divide-charcoal-700">
            {dayOrder.map((day) => {
              const value =
                barData.schedule[day as keyof typeof barData.schedule];
              const isClosed = value === "Fechado";
              return (
                <div
                  key={day}
                  className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
                >
                  <span
                    className={`text-sm sm:text-base ${
                      isClosed ? "text-charcoal-500" : "text-cream"
                    }`}
                  >
                    {dayLabels[day]}
                  </span>
                  <span
                    className={`text-sm sm:text-base font-medium ${
                      isClosed
                        ? "text-red-400/70"
                        : "text-felt-400"
                    }`}
                  >
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-center text-xs text-charcoal-500 mt-4">
          Horários sujeitos a alteração.
        </p>
      </div>
    </section>
  );
}
