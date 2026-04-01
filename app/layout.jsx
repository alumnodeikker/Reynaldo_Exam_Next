import { Geist, Geist_Mono, } from "next/font/google";
import "./globals.css";

import { Montserrat } from 'next/font/google';


const montserrat = Montserrat({
subsets: ['latin'],
weight: ['400', '700'], // Seleccionamos los pesos que necesitamos
variable: '--font-montserrat', // Opcional: para usarla con CSS variables/Tailwind
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Reynaldo Examen",
  description: "examaen next js 13"
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={` ${montserrat.className} `}>
        
        {children}</body>
    </html>
  );
}
