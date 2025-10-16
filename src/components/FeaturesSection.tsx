import Image from "next/image";

export default function FeaturesSection() {
  const areas = [
    "Derecho Administrativo",
    "Derecho Constitucional",
    "Economía Pública",
    "Política Gubernamental",
    "Auditoría Legal",
    "Transición Gubernamental",
  ];

  return (
    <section id="nosotros" className="relative py-16 md:py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="mb-12 md:mb-20 md:max-w-xl text-center mx-auto">
          <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
            Especialización Integral
          </span>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white tracking-tight">
            Nuestras Áreas de Especialización
          </h2>
        </div>
        <div className="relative mb-8 md:mb-10 py-12 md:py-20 px-6 md:px-16 bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-3xl md:rounded-5xl">
          <div className="max-w-6xl mx-auto">
            <div className="relative z-10 flex flex-wrap items-center -m-4 md:-m-8">
              <div className="w-full md:w-1/2 p-4 md:p-8">
                <div className="max-w-md mx-auto text-center md:text-left">
                  <h2 className="mb-4 md:mb-6 text-3xl md:text-5xl lg:text-6xl text-white tracking-tight">
                    Profesionistas Asociados
                  </h2>
                  <p className="text-white/70 text-sm md:text-base">
                    Contamos con un equipo de contadores, administradores,
                    abogados e ingenieros que colaboran con la firma, algunos de
                    manera permanente y otros se integran de manera
                    independiente a equipos de trabajo según los compromisos.
                  </p>
                </div>
              </div>
              <div className="w-full md:w-1/2 p-4 md:p-8">
                <Image
                  className="mx-auto md:mr-0 rounded-xl w-full h-auto"
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop"
                  alt="Equipo Global Serv"
                  width={600}
                  height={400}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          <div className="relative px-6 md:px-16 pt-8 md:pt-14 pb-8 md:pb-16 bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-3xl md:rounded-5xl">
            <Image
              className="mb-8 md:mb-14 rounded-xl mx-auto w-full h-auto"
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop"
              alt="Consultoría"
              width={400}
              height={300}
            />
            <div className="relative z-10 max-w-sm text-center mx-auto">
              <h2 className="mb-4 md:mb-6 text-2xl md:text-4xl lg:text-5xl text-white tracking-tight">
                Alianzas y Especialización
              </h2>
              <p className="text-white/70 text-sm md:text-base">
                Nos asociamos con despachos líderes en México con experiencia en
                sectores estratégicos, particularmente en desarrollo del Derecho
                Administrativo y Constitucional, Contabilidad, Auditorías,
                Administración, Finanzas y asesoría en actividades comerciales.
              </p>
            </div>
          </div>
          <div className="relative px-6 md:px-16 pt-8 md:pt-14 pb-8 md:pb-16 bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-3xl md:rounded-5xl">
            <div className="mb-8 md:mb-14 max-w-sm mx-auto">
              <div className="grid grid-cols-3 gap-2 md:gap-3">
                {areas.map((area) => (
                  <div key={area} className="flex items-center justify-center">
                    <div className="flex items-center justify-center px-3 py-2 md:px-4 md:py-3 bg-black/40 border border-gray-800 rounded-lg md:rounded-xl">
                      <span className="text-xs md:text-sm text-white/90 font-medium">
                        {area}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative z-10 max-w-sm text-center mx-auto">
              <h2 className="mb-4 md:mb-6 text-2xl md:text-4xl lg:text-5xl text-white tracking-tight">
                Ciencias Sociales Integradas
              </h2>
              <p className="text-white/70 text-sm md:text-base">
                Surgimos para asesorar, asistir y colaborar de forma integral en
                servicios contables, financieros, administrativos, fiscales,
                legales, económicos y políticos en áreas estratégicas y
                prioritarias para el desarrollo del país.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
