export const ContactSection = () => {
  return (
    <section id="contacto" className="relative py-16 md:py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="mb-12 md:mb-20 md:max-w-xl text-center mx-auto">
          <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
            Contáctanos
          </span>
          <h2 className="font-heading mb-4 md:mb-6 text-4xl md:text-6xl lg:text-7xl text-white tracking-tight">
            Estamos Aquí para Ayudarte
          </h2>
          <p className="text-sm md:text-base text-gray-300">
            Completa el formulario y nuestro equipo se pondrá en contacto
            contigo a la brevedad posible.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto bg-gradient-radial-dark overflow-hidden border border-gray-900 border-opacity-30 rounded-2xl md:rounded-3xl lg:rounded-5xl">
          <div className="md:flex">
            {/* Sidebar izquierdo */}
            <div className="md:w-1/3 p-6 md:p-10 border-b md:border-b-0 md:border-r border-gray-900 border-opacity-30">
              <div className="mb-8 md:mb-10">
                <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-white tracking-tight mb-4 md:mb-6">
                  ¿Por qué contactarnos?
                </h3>
                <ul className="space-y-4 md:space-y-6">
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-5 w-5 md:h-6 md:w-6 text-green-400 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm md:text-base text-white/70 tracking-tight">
                      Asesoría especializada de expertos
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-5 w-5 md:h-6 md:w-6 text-green-400 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm md:text-base text-white/70 tracking-tight">
                      Recomendaciones personalizadas
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-5 w-5 md:h-6 md:w-6 text-green-400 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm md:text-base text-white/70 tracking-tight">
                      Respuesta rápida a consultas
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-5 w-5 md:h-6 md:w-6 text-green-400 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm md:text-base text-white/70 tracking-tight">
                      Soluciones integrales
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 md:pt-10 border-t border-gray-900 border-opacity-30">
                <h4 className="text-white font-semibold tracking-tight mb-2 md:mb-3">
                  ¿Necesitas asistencia inmediata?
                </h4>
                <a
                  href="tel:+525555555555"
                  className="block text-green-400 text-base md:text-lg font-medium tracking-tight mb-2 hover:text-green-300 transition-colors"
                >
                  +52 (555) 555-5555
                </a>
                <p className="text-xs md:text-sm text-white/60 tracking-tight">
                  Lunes a Viernes, 9:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            {/* Formulario */}
            <div className="md:w-2/3 p-6 md:p-10">
              <form className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-white tracking-tight mb-2">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Juan Pérez"
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-black/50 border border-gray-800 rounded-lg md:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-medium text-white tracking-tight mb-2">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="juan@ejemplo.com"
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-black/50 border border-gray-800 rounded-lg md:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-medium text-white tracking-tight mb-2">
                      Número de Teléfono
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+52 (xxx) xxx-xxxx"
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-black/50 border border-gray-800 rounded-lg md:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-medium text-white tracking-tight mb-2">
                      Servicio de Interés
                    </label>
                    <select
                      name="service"
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-black/50 border border-gray-800 rounded-lg md:rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"
                      required
                    >
                      <option value="">Selecciona un servicio</option>
                      <option value="consultoria-legal">
                        Consultoría Legal
                      </option>
                      <option value="consultoria-financiera">
                        Consultoría Financiera
                      </option>
                      <option value="auditoria">Auditoría</option>
                      <option value="transicion-gubernamental">
                        Transición Gubernamental
                      </option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-medium text-white tracking-tight mb-2">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base bg-black/50 border border-gray-800 rounded-lg md:rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-semibold tracking-tight bg-green-400 hover:bg-green-500 text-black focus:ring-2 focus:ring-green-500 focus:ring-opacity-40 rounded-full transition-colors"
                  >
                    Enviar Mensaje
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
