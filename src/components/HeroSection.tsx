import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="relative pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-28 lg:pb-32">
      <div className="relative z-10 container px-4 mx-auto">
        <div className="relative mb-12 md:mb-20 text-center md:max-w-4xl mx-auto">
          <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
            Despacho Boutique Especializado
          </span>
          <h1 className="font-heading mb-6 md:mb-10 text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-white tracking-tight">
            Consultoría Integral en Ciencias Sociales para el Desarrollo
            Nacional
          </h1>
          <a
            className="inline-block px-6 md:px-8 py-3 md:py-4 text-sm md:text-base tracking-tight bg-green-400 hover:bg-green-500 text-black font-semibold focus:ring-2 focus:ring-green-500 focus:ring-opacity-40 rounded-full transition duration-200"
            href="#contacto"
          >
            Contáctanos
          </a>
        </div>
        <div className="relative max-w-max mx-auto">
          <Image
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"
            alt="Consultoría Legal Global Serv"
            width={800}
            height={500}
            className="rounded-2xl w-full h-auto"
            priority
          />
        </div>
      </div>
      <Image
        width={1000}
        height={1000}
        className="hidden md:block absolute top-0 left-48 opacity-20 pointer-events-none"
        src="https://images.unsplash.com/photo-1436450412740-6b988f486c6b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt=""
        aria-hidden="true"
      />
      <Image
        width={1000}
        height={1000}
        className="hidden md:block absolute bottom-0 right-0 opacity-15 pointer-events-none"
        src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt=""
        aria-hidden="true"
      />
    </div>
  );
}
