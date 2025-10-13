"use client";

import { useState } from "react";
import Image from "next/image";

export default function BillingSection() {
  const [active, setActive] = useState("transicion");

  const tabs = [
    { id: "transicion", label: "Transición Gubernamental" },
    { id: "proyectos", label: "Proyectos Estratégicos" },
    { id: "legal", label: "Asesoría Legal" },
    { id: "auditoria", label: "Auditoría" },
    { id: "financiero", label: "Servicios Financieros" },
  ];

  const images: Record<string, string> = {
    transicion:
      "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=2067&auto=format&fit=crop",
    proyectos:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    legal:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop",
    auditoria:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    financiero:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  };

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="mb-8 md:mb-12 md:max-w-4xl text-center mx-auto">
          <span className="inline-block mb-3 md:mb-4 text-sm text-green-400 font-medium tracking-tight">
            Áreas de Especialización
          </span>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl xl:text-7xl text-white tracking-tight">
            Servicios Integrales para el Sector Público y Privado
          </h2>
        </div>
        <ul className="mb-8 md:mb-16 flex flex-wrap justify-center gap-2 md:gap-3">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                onClick={() => setActive(tab.id)}
                className={`inline-block px-4 md:px-5 py-2.5 md:py-3 text-sm md:text-base font-medium tracking-tight border rounded-full transition duration-200 ${
                  active === tab.id
                    ? "text-green-400 border-green-400"
                    : "text-gray-300 border-transparent hover:border-gray-700"
                }`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
        {Object.entries(images).map(([key, src]) => (
          <Image
            key={key}
            className={`${
              active !== key ? "hidden" : ""
            } mx-auto rounded-xl w-full h-auto`}
            src={src}
            alt={tabs.find((t) => t.id === key)?.label || ""}
            width={1200}
            height={600}
          />
        ))}
      </div>
    </section>
  );
}
