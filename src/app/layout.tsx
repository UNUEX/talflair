//layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono, Raleway } from "next/font/google";
import "./globals.css";
import { ClientLayout } from "./client-layout";
import { Roboto } from "next/font/google";
import { Montserrat } from "next/font/google";
import { Arimo } from "next/font/google";


const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

const raleway = Raleway({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--font-raleway", // ИСПРАВЬТЕ: было --font-roboto
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const arimo = Arimo({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arimo",
});

export const metadata: Metadata = {
  title: "Talflair",
  description: "Инновационные решения для образования",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      // УБРАЛИ lang="en" - язык будет управляться динамически через i18n
      className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${arimo.variable} ${raleway.variable} ${roboto.variable}`}
    >
      <body className="bg-black text-white">
        <main>
          <ClientLayout>
            {children}
          </ClientLayout>
        </main>
      </body>
    </html>
  );
}