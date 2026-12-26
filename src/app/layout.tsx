import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { LanguageProvider } from "@/lib/i18n";
import {
  plusJakarta,
  spaceGrotesk,
  thmanyahSans,
  thmanyahSerifDisplay,
  thmanyahSerifText,
} from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bandar Khaled | بندر خالد",
  description:
    "Software Engineering, Data Science & AI Portfolio — Bandar Khaled",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${thmanyahSans.variable} ${thmanyahSerifDisplay.variable} ${thmanyahSerifText.variable} ${plusJakarta.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-accent/15 selection:text-accent">
        <LanguageProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:py-16">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
