import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Global Serv VJ, S.C. - Consultoría Integral en Ciencias Sociales",
  description:
    "Despacho boutique especializado en servicios contables, financieros, administrativos, fiscales, legales, económicos y políticos. Expertos en transición gubernamental y consultoría gubernamental desde 2016.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@400,300,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${playfair.variable} antialiased bg-black text-white font-body`}
      >
        {children}
      </body>
    </html>
  );
}
