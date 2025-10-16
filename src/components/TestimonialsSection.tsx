"use client";

import { useState } from "react";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  const [showContent, setShowContent] = useState(false);

  const testimonials = {
    column1: [
      {
        avatar: "https://i.pravatar.cc/150?img=12",
        name: "Lic. María González",
        username: "Gobierno Estatal de Puebla",
        content:
          "Global Serv nos acompañó en todo el proceso de transición gubernamental. Su metodología para garantizar el cumplimiento de requisitos normativos en las actas de entrega-recepción fue fundamental.",
      },
      {
        avatar: "https://i.pravatar.cc/150?img=33",
        name: "Dr. Carlos Ramírez",
        username: "Gobierno Estatal de Tamaulipas",
        content:
          "La asesoría en diseño institucional y análisis de información de transición fue excepcional. El equipo multidisciplinario de Global Serv entendió perfectamente nuestras necesidades.",
      },
      {
        avatar: "https://i.pravatar.cc/150?img=14",
        name: "Lic. Roberto Sánchez",
        username: "Director de Finanzas",
        content:
          "Excelente trabajo en la reestructuración de nuestros proyectos PPS. Su conocimiento del marco normativo es impresionante.",
      },
    ],
    column2: [
      {
        avatar: "https://i.pravatar.cc/150?img=45",
        name: "Mtra. Ana Patricia López",
        username: "Presidenta Municipal",
        content:
          "La capacitación que brindaron a nuestro equipo fue fundamental para iniciar la administración con el pie derecho. Recomiendo ampliamente sus servicios de transición gubernamental.",
      },
      {
        avatar: "https://i.pravatar.cc/150?img=20",
        name: "Ing. Francisco Morales",
        username: "Secretario de Obras",
        content:
          "Global Serv nos ayudó a estructurar proyectos de inversión a largo plazo de manera profesional y eficiente.",
      },
    ],
    column3: [
      {
        avatar: "https://i.pravatar.cc/150?img=60",
        name: "Lic. Patricia Hernández",
        username: "Tesorera Municipal",
        content:
          "La auditoría legal a nuestros fideicomisos fue exhaustiva y transparente. Identificaron áreas de mejora que nos ayudaron a optimizar procesos.",
      },
      {
        avatar: "https://i.pravatar.cc/150?img=51",
        name: "C.P. Jorge Martínez",
        username: "Director Administrativo",
        content:
          "Su enfoque integral que combina derecho, economía y política hace la diferencia. No son un despacho tradicional.",
      },
      {
        avatar: "https://i.pravatar.cc/150?img=32",
        name: "Lic. Carmen Rodríguez",
        username: "Síndica Municipal",
        content:
          "Profesionalismo y experiencia comprobada. Global Serv es el aliado ideal para la administración pública.",
      },
    ],
    column4: [
      {
        avatar: "https://i.pravatar.cc/150?img=68",
        name: "Mtro. Alberto García",
        username: "Secretario General",
        content:
          "El diagnóstico situacional que realizaron fue clave para identificar contingencias y tomar decisiones informadas desde el primer día de gobierno.",
      },
      {
        avatar: "https://i.pravatar.cc/150?img=56",
        name: "Lic. Diana Torres",
        username: "Directora Jurídica",
        content:
          "Su conocimiento profundo del derecho administrativo y constitucional nos ha ayudado a resolver casos complejos con éxito.",
      },
    ],
  };

  return (
    <section
      id="testimonios"
      className="relative py-16 md:py-24 overflow-hidden"
    >
      <div className="container px-4 mx-auto">
        <div className="text-center">
          <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
            Principales Clientes
          </span>
          <h2 className="font-heading mb-4 md:mb-6 text-4xl md:text-5xl lg:text-6xl text-white tracking-tight md:max-w-md mx-auto">
            Gobiernos Estatales
          </h2>
          <p className="mb-12 md:mb-20 text-sm md:text-base text-gray-300 md:max-w-md mx-auto">
            Hemos trabajado con los gobiernos estatales de Puebla y Tamaulipas,
            en diversas secretarías de estas administraciones en los últimos
            cinco años.
          </p>
        </div>
        <div className="flex flex-wrap -m-3">
          <div className="w-full md:w-1/2 lg:w-1/4 p-3">
            <div className="flex flex-wrap -m-3">
              {testimonials.column1.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 lg:w-1/4 p-3">
            <div className="flex flex-wrap -m-3">
              {testimonials.column2.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 lg:w-1/4 p-3">
            <div className="flex flex-wrap -m-3">
              {testimonials.column3.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/2 lg:w-1/4 p-3">
            <div className="flex flex-wrap -m-3">
              {testimonials.column4.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${
          showContent ? "hidden" : ""
        } absolute bottom-0 left-0 z-10 py-24 md:py-32 lg:py-48 flex items-center justify-center w-full bg-gradient-radial-darker3`}
      >
        <button
          onClick={() => setShowContent(true)}
          className="inline-block px-6 md:px-8 py-3 md:py-4 text-sm md:text-base font-semibold tracking-tight bg-green-400 hover:bg-green-500 text-black focus:ring-2 focus:ring-green-500 focus:ring-opacity-40 rounded-full transition duration-200"
        >
          Ver más testimonios
        </button>
      </div>
    </section>
  );
}
