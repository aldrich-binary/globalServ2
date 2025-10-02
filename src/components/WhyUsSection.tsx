import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function WhyUsSection() {
  const cards = [
    {
      label: "Transición Gubernamental",
      title: "Gestión experta de procesos de transición estatal y municipal",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop",
    },
    {
      label: "Proyectos Estratégicos",
      title: "Reestructuración y financiamiento de proyectos PPS y APP",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
    },
    {
      label: "Asesoría Legal",
      title: "Derecho administrativo, constitucional y litigio profesional",
      image:
        "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2070&auto=format&fit=crop",
    },
  ];

  return (
    <section id="servicios" className="pt-20 pb-24 bg-blueGray-950">
      <div className="container px-4 mx-auto">
        <div className="text-center">
          <span className="inline-block mb-4 text-sm text-green-400 font-medium tracking-tighter">
            Por qué Global Serv
          </span>
          <h2 className="font-heading mb-6 text-7xl lg:text-6xl text-white tracking-8xl md:max-w-md mx-auto">
            Experiencia desde 2016
          </h2>
          <p className="mb-20 text-gray-300 md:max-w-md mx-auto">
            Despacho boutique especializado en integrar Derecho, Economía y
            Política para ofrecer soluciones estratégicas
          </p>
        </div>
        <div className="flex flex-wrap -m-4">
          {cards.map((card, index) => (
            <div key={index} className="w-full md:w-1/2 lg:w-1/3 p-4">
              <div className="relative mb-8 overflow-hidden rounded-5xl h-[400px]">
                <Image
                  className="w-full h-full object-cover transform hover:scale-125 transition duration-1000"
                  src={card.image}
                  alt={card.title}
                  width={600}
                  height={400}
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-card p-8">
                  <span className="inline-block mb-4 text-sm text-green-400 font-medium tracking-tighter">
                    {card.label}
                  </span>
                  <a className="group inline-block max-w-sm" href="#contacto">
                    <h3 className="mb-4 text-3xl text-white tracking-3xl hover:underline">
                      {card.title}
                    </h3>
                  </a>
                  <Link
                    className="group inline-flex items-center"
                    href="/contact"
                  >
                    <span className="mr-3.5 text-white font-medium">
                      Contáctanos
                    </span>
                    <MoveUpRight />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
