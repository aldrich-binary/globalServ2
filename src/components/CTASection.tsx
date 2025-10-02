import Link from "next/link";

export default function CTASection() {
  return (
    <section id="contacto" className="py-12">
      <div className="container px-4 mx-auto">
        <div className="relative pt-20 px-4 bg-gradient-radial-dark overflow-hidden rounded-6xl border border-gray-900 border-opacity-30">
          <div className="text-center md:max-w-xl mx-auto pb-20">
            <span className="inline-block mb-4 text-sm text-green-400 font-medium tracking-tighter">
              Agenda tu Consulta
            </span>
            <h2 className="font-heading mb-6 text-7xl text-white tracking-8xl">
              ¿Necesitas asesoría legal o financiera?
            </h2>
            <p className="mb-8 text-gray-300 relative z-10">
              Contáctanos y descubre cómo Global Serv VJ, S.C. puede ayudarte a
              alcanzar tus objetivos con soluciones estratégicas y
              profesionales.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                className="inline-block px-8 py-4 tracking-tighter bg-green-400 hover:bg-green-500 text-black font-semibold focus:ring-4 focus:ring-green-500 focus:ring-opacity-40 rounded-full transition duration-300"
                href="/contact"
              >
                Llamar Ahora
              </Link>
              <Link
                className="inline-block px-8 py-4 tracking-tighter text-white hover:text-black hover:bg-white border-2 border-white focus:ring-4 focus:ring-white focus:ring-opacity-40 rounded-full transition duration-300"
                href="mailto:contacto@globalserv.com"
              >
                Enviar Email
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
