"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <section className="relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between py-4 md:py-6">
          <div className="w-auto">
            <Link className="relative z-10 inline-block" href="/">
              <span className="text-xl md:text-2xl font-semibold text-white tracking-tight">
                Global Serv
              </span>
            </Link>
          </div>
          <div className="w-auto">
            <div className="flex items-center gap-8">
              <nav className="hidden lg:block">
                <ul className="flex items-center gap-8">
                  <li className="text-white font-medium hover:text-green-400 tracking-tight transition-colors">
                    <a href="#servicios">Servicios</a>
                  </li>
                  <li className="text-white font-medium hover:text-green-400 tracking-tight transition-colors">
                    <a href="#nosotros">Nosotros</a>
                  </li>
                  <li className="text-white font-medium hover:text-green-400 tracking-tight transition-colors">
                    <a href="#testimonios">Testimonios</a>
                  </li>
                  <li className="text-white font-medium hover:text-green-400 tracking-tight transition-colors">
                    <a href="#contacto">Contacto</a>
                  </li>
                </ul>
              </nav>
              <div className="hidden lg:block">
                <a
                  className="inline-block px-6 py-2.5 text-sm text-white hover:text-black tracking-tight hover:bg-green-400 border border-white focus:border-green-400 hover:border-green-400 focus:ring-2 focus:ring-green-400 focus:ring-opacity-40 rounded-full transition duration-200"
                  href="#contacto"
                >
                  Contáctanos
                </a>
              </div>
              <button
                onClick={() => setMobileNavOpen(!mobileNavOpen)}
                className="lg:hidden relative z-10 inline-block p-2"
                aria-label="Abrir menú"
              >
                <svg
                  className="text-green-400"
                  width="40"
                  height="40"
                  viewBox="0 0 56 56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="56" height="56" rx="28" fill="currentColor" />
                  <path
                    d="M37 32H19M37 24H19"
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          mobileNavOpen ? "block" : "hidden"
        } fixed top-0 left-0 bottom-0 w-4/6 sm:max-w-xs z-50`}
      >
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />
        <nav className="relative z-10 px-6 pt-6 h-full bg-black border-r border-gray-800 overflow-y-auto">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-12">
              <Link
                className="inline-block"
                href="/"
                onClick={() => setMobileNavOpen(false)}
              >
                <span className="text-xl font-semibold text-white">
                  Global Serv
                </span>
              </Link>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="text-white p-2"
                aria-label="Cerrar menú"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 18L18 6M6 6L18 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <ul className="space-y-6">
              <li>
                <a
                  href="#servicios"
                  onClick={() => setMobileNavOpen(false)}
                  className="text-lg text-white font-medium hover:text-green-400 tracking-tight transition-colors block"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  onClick={() => setMobileNavOpen(false)}
                  className="text-lg text-white font-medium hover:text-green-400 tracking-tight transition-colors block"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#testimonios"
                  onClick={() => setMobileNavOpen(false)}
                  className="text-lg text-white font-medium hover:text-green-400 tracking-tight transition-colors block"
                >
                  Testimonios
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  onClick={() => setMobileNavOpen(false)}
                  className="text-lg text-white font-medium hover:text-green-400 tracking-tight transition-colors block"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </section>
  );
}
