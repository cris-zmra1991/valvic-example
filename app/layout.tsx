import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LanguageProvider } from "./i18n/LanguageContext";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Valvic Moving & Services | Mudanzas en Miami",
  description:
    "Servicio profesional de mudanzas en Miami. Personal calificado, precios transparentes y soluciones completas de transporte.",
  keywords: "mudanzas miami, moving services, servicio de mudanza, transporte miami",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
