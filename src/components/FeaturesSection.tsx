import Image from "next/image";

export default function FeaturesSection() {
  return (
    <section id="nosotros" className="relative py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="mb-20 md:max-w-xl text-center mx-auto">
          <span className="inline-block mb-4 text-sm text-green-400 font-medium tracking-tighter">
            Servicios Integrales
          </span>
          <h2 className="font-heading text-7xl lg:text-8xl text-white tracking-tighter-xl">
            Nuestras Áreas
          </h2>
        </div>
        <div className="relative mb-10 py-20 px-16 bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-5xl">
          <div className="max-w-6xl mx-auto">
            <div className="relative z-10 flex flex-wrap items-center -m-8">
              <div className="w-full md:w-1/2 p-8">
                <div className="max-w-md mx-auto text-center">
                  <h2 className="mb-6 text-7xl text-white tracking-tighter-xl">
                    Equipo Multidisciplinario
                  </h2>
                  <p className="text-white text-opacity-60">
                    Contadores, administradores, abogados e ingenieros
                    trabajando en conjunto para ofrecer soluciones integrales
                    adaptadas a las necesidades del sector público y privado.
                  </p>
                </div>
              </div>
              <div className="w-full md:w-1/2 p-8">
                <Image
                  className="mx-auto md:mr-0 rounded-xl"
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop"
                  alt="Equipo Global Serv"
                  width={600}
                  height={400}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap -m-5">
          <div className="w-full md:w-1/2 p-5">
            <div className="relative px-16 pt-14 pb-16 h-full bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-5xl">
              <Image
                className="mb-14 rounded-xl mx-auto"
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop"
                alt="Consultoría"
                width={400}
                height={300}
              />
              <div className="relative z-10 max-w-sm text-center mx-auto">
                <h2 className="mb-6 text-5xl text-white tracking-tighter">
                  Consultoría Especializada
                </h2>
                <p className="text-white text-opacity-60">
                  Asesoría en derecho administrativo, constitucional,
                  contabilidad y auditorías. Experiencia profunda en el marco
                  normativo de la administración pública.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 p-5">
            <div className="relative px-16 pt-14 pb-16 h-full bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-5xl">
              <div className="mb-14 max-w-sm mx-auto">
                <div className="flex flex-wrap justify-center">
                  {[
                    { name: "Derecho", icon: "⚖️" },
                    { name: "Economía", icon: "📊" },
                    { name: "Política", icon: "🏛️" },
                    { name: "Auditoría", icon: "📋" },
                    { name: "Finanzas", icon: "💼" },
                    { name: "Gobierno", icon: "🏢" },
                  ].map((item) => (
                    <div key={item.name} className="w-auto p-2">
                      <div className="flex flex-col items-center justify-center w-24 h-24 bg-gradient-radial-dark border border-gray-900 border-opacity-30 rounded-5xl">
                        <span className="text-3xl mb-1">{item.icon}</span>
                        <span className="text-xs text-white">{item.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative z-10 max-w-sm text-center mx-auto">
                <h2 className="mb-6 text-5xl text-white tracking-tighter">
                  Ciencias Integradas
                </h2>
                <p className="text-white text-opacity-60">
                  Integramos estratégicamente Derecho, Economía y Política para
                  ofrecer un valor diferenciado más allá de los servicios
                  tradicionales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
