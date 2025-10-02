import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="relative pt-20 lg:pt-28 md:py-28">
      <div className="relative z-10 container px-4 mx-auto">
        <div className="relative mb-24 text-center md:max-w-4xl  mx-auto">
          <span className="inline-block mb-2.5 text-sm text-green-400 font-medium tracking-tighter">
            Consultoría Legal y Financiera
          </span>
          <h1 className="font-heading mb-10 text-5xl lg:text-8xl xl:text-8xl text-white tracking-tighter">
            Soluciones Estratégicas para el Sector Público y Privado
          </h1>
          <a
            className="inline-block px-8 py-4 tracking-tighter bg-green-400 hover:bg-green-500 text-black focus:ring-4 focus:ring-green-500 focus:ring-opacity-40 rounded-full transition duration-300"
            href="#servicios"
          >
            Conoce nuestros servicios
          </a>
        </div>
        <div className="relative max-w-max mx-auto">
          <Image
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"
            alt="Consultoría Legal Global Serv"
            width={800}
            height={500}
            className="rounded-2xl"
          />
        </div>
      </div>
      <Image
        width={1000}
        height={1000}
        className="absolute top-0 left-48 opacity-30"
        src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=100&auto=format&fit=crop&blur=100"
        alt=""
      />
      <Image
        width={1000}
        height={1000}
        className="absolute bottom-0 right-0 opacity-20"
        src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=100&auto=format&fit=crop&blur=100"
        alt=""
      />
    </div>
  );
}
