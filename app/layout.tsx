import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LanguageProvider } from "./i18n/LanguageContext";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fast Moving | Professional Movers in Miami",
  description:
    "Reliable moving services in Miami with careful crews, transparent pricing, and flexible options for every move.",
  keywords: ["Miami movers", "moving services Miami", "local moving company", "mudanzas Miami"],
  openGraph: {
    title: "Fast Moving | Professional Movers in Miami",
    description: "Reliable local moving services with careful crews, clear pricing, and flexible options.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
