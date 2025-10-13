export default function CTASection() {
  return (
    <section id="contacto" className="py-8 md:py-12">
      <div className="container px-4 mx-auto">
        <div className="relative py-12 md:py-20 px-6 md:px-8 bg-gradient-radial-dark overflow-hidden rounded-3xl md:rounded-5xl border border-gray-900 border-opacity-30">
          <div className="text-center md:max-w-xl mx-auto">
            <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
              Agenda tu Consulta
            </span>
            <h2 className="font-heading mb-4 md:mb-6 text-3xl md:text-5xl lg:text-6xl text-white tracking-tight">
              ¿Necesitas asesoría legal o financiera?
            </h2>
            <p className="mb-6 md:mb-8 text-sm md:text-base text-gray-300 relative z-10">
              Contáctanos y descubre cómo Global Serv VJ, S.C. puede ayudarte a
              alcanzar tus objetivos con soluciones estratégicas y
              profesionales.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <a
                className="inline-block px-6 md:px-8 py-3 md:py-4 text-sm md:text-base tracking-tight bg-green-400 hover:bg-green-500 text-black font-semibold focus:ring-2 focus:ring-green-500 focus:ring-opacity-40 rounded-full transition duration-200"
                href="tel:+525555555555"
              >
                Llamar Ahora
              </a>
              <a
                className="inline-block px-6 md:px-8 py-3 md:py-4 text-sm md:text-base tracking-tight text-white hover:text-black hover:bg-white border border-white focus:ring-2 focus:ring-white focus:ring-opacity-40 rounded-full transition duration-200"
                href="mailto:contacto@globalserv.com"
              >
                Enviar Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
