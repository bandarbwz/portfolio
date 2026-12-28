import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { IntroOverlay } from "@/components/IntroOverlay";
import { Navbar } from "@/components/Navbar";
import { CvModalHost } from "@/components/ui/cv-modal";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import {
  inter,
  thmanyahSans,
  thmanyahSerifDisplay,
  thmanyahSerifText,
} from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bandar Khaled | بندر خالد",
  description:
    "Software Engineering, Data Science & AI Portfolio · Bandar Khaled",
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${thmanyahSans.variable} ${thmanyahSerifDisplay.variable} ${thmanyahSerifText.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-background text-foreground font-sans selection:bg-accent/15 selection:text-accent">
        <ThemeProvider>
          <LanguageProvider>
            <IntroOverlay />
            <Navbar />
            <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-24 pb-12 sm:pt-28 sm:pb-16">
              {children}
            </main>
            <Footer />
            <CvModalHost />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
