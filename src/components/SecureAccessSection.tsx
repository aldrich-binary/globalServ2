import Image from "next/image";

export default function SecureAccessSection() {
  const features = [
    "Capacitación de servidores públicos en transiciones gubernamentales",
    "Diagnóstico situacional y deslinde de responsabilidades",
    "Auditoría legal a fideicomisos y recursos públicos",
    "Estructuración de proyectos de inversión a largo plazo",
  ];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-full md:w-1/2">
            <div className="relative z-10 md:max-w-md">
              <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
                Experiencia Comprobada
              </span>
              <h2 className="font-heading mb-4 md:mb-6 text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
                Soluciones para Gobierno
              </h2>
              <p className="mb-6 md:mb-8 text-sm md:text-base text-white/70">
                Desde 2016, Global Serv VJ, S.C. ha consolidado su experiencia
                en gestión gubernamental y proyectos estratégicos, trabajando
                con gobiernos estatales y municipales en todo México.
              </p>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="flex-shrink-0 mt-0.5"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="10" cy="10" r="10" fill="#4ade80" />
                      <path
                        d="M6 10L9 13L14 7"
                        stroke="black"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-sm md:text-base text-white">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <Image
              className="mx-auto rounded-xl w-full h-auto"
              src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=2070&auto=format&fit=crop"
              alt="Soluciones Gubernamentales"
              width={600}
              height={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
