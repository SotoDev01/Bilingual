// Importamos el tipo Metadata de Next.js para metadatos de la página
import type { Metadata } from "next";
// Importamos las fuentes de Google
import { Inter, Noto_Sans } from "next/font/google";
// Importamos el componente de navegación inferior
import { BottomNav } from "@/components/bottom-nav";
// Importamos los estilos globales
import "./globals.css";

// Configuramos la fuente Inter
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Configuramos la fuente Noto Sans con múltiples pesos
const notoSans = Noto_Sans({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto" 
});

// Metadatos de la página (título y descripción)
export const metadata: Metadata = {
  title: "English AI App",
  description: "Learn English with AI Roleplay",
};

// Componente layout raíz de la aplicación
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Etiqueta HTML con idioma en inglés y modo oscuro
    <html lang="en" className="dark">
      <head>
        {/* Link a los íconos de Material Symbols */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0" />
      </head>
      {/* Body con variables de fuentes, estilos globales y fondo oscuro */}
      <body className={`${inter.variable} ${notoSans.variable} font-sans antialiased bg-[#101922] text-white`}>
        {/* Renderizamos el contenido de las páginas */}
        {children}
        {/* Componente de navegación inferior (aparece en todas las páginas) */}
        <BottomNav />
      </body>
    </html>
  );
}
