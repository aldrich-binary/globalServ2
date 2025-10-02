import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Global Serv VJ, S.C. - Consultoría Legal y Financiera",
  description:
    "Despacho boutique especializado en consultoría, analítica y servicios legales desde 2016. Expertos en transición gubernamental, proyectos estratégicos y asesoría legal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@400,300,500&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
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
