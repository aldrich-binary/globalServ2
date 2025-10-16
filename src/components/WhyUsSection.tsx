import Image from "next/image";

export default function WhyUsSection() {
  const cards = [
    {
      label: "Transición Gubernamental",
      title:
        "Capacitación y metodologías para procesos de entrega-recepción en gobiernos estatales y municipales",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop",
    },
    {
      label: "Consultoría Gubernamental",
      title:
        "Asesoría especializada en diseño institucional y análisis de transiciones políticas",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
    },
    {
      label: "Auditoría Legal",
      title:
        "Auditoría legal a fideicomisos y recursos públicos con diagnóstico situacional integral",
      image:
        "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2070&auto=format&fit=crop",
    },
  ];

  return (
    <section id="servicios" className="py-16 md:py-24 bg-blueGray-950">
      <div className="container px-4 mx-auto">
        <div className="text-center">
          <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
            Por qué Global Serv VJ, S.C.
          </span>
          <h2 className="font-heading mb-4 md:mb-6 text-4xl md:text-5xl lg:text-6xl text-white tracking-tight md:max-w-md mx-auto">
            Valor Diferenciado en Ciencias Sociales
          </h2>
          <p className="mb-12 md:mb-20 text-sm md:text-base text-gray-300 md:max-w-md mx-auto">
            Despacho boutique que encuentra su valor diferenciado en la
            funcionalidad de las Ciencias Sociales (Derecho-Economía-Política),
            a diferencia de un despacho contable, financiero y de abogados
            tradicional
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {cards.map((card, index) => (
            <div key={index} className="group">
              <a
                href="#contacto"
                className="block relative overflow-hidden rounded-2xl md:rounded-3xl h-[350px] md:h-[400px]"
              >
                <Image
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                  src={card.image}
                  alt={card.title}
                  width={600}
                  height={400}
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-card p-6 md:p-8">
                  <span className="inline-block mb-2 md:mb-3 text-xs md:text-sm text-green-400 font-medium tracking-tight">
                    {card.label}
                  </span>
                  <h3 className="text-xl md:text-2xl lg:text-3xl text-white tracking-tight group-hover:text-green-400 transition-colors">
                    {card.title}
                  </h3>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
