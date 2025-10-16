export default function ResponsibilitySection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
            Responsabilidad Social
          </span>
          <h2 className="font-heading mb-6 md:mb-8 text-3xl md:text-5xl lg:text-6xl text-white tracking-tight">
            Apoyo Pro Bono
          </h2>
          <div className="relative p-8 md:p-12 bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-3xl md:rounded-5xl">
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-6">
              GLOBAL SERV ofrece sus recursos técnicos y humanos, previa
              valoración de los socios, a particulares y comunidades más
              desfavorecidas, así como al sector público, para procesos legales
              que demandan atención profesional y seria pero que carecen de
              recursos suficientes.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-white font-medium">
                  Valoración previa de socios
                </span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-white font-medium">
                  Atención profesional y seria
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
