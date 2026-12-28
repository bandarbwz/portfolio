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

const SITE_URL = "https://bandar-portfolio-mu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Bandar Khaled Bawazir | بندر خالد باوزير — Software Engineering & AI Portfolio",
  description:
    "الموقع الرسمي وبورتفوليو المهندس بندر خالد باوزير (مهندس كمبيوتر وهندسة برمجيات، علوم البيانات والذكاء الاصطناعي). Official portfolio of Bandar Khaled Bawazir — Software Engineering, Data Science & AI Developer, 1st Place NMKKN AI Hackathon 2026.",
  keywords: [
    "بندر خالد",
    "بندر خالد باوزير",
    "بندر خالد بورتفوليو",
    "بندر خالد المعرض",
    "المهندس بندر خالد",
    "مهندس كمبيوتر بندر خالد",
    "مهندس الكمبيوتر بندر خالد",
    "مهندس برمجيات بندر خالد",
    "Bandar Khaled",
    "Bandar Khaled Bawazir",
    "Bandar Bawazir",
    "Bandar Khaled Portfolio",
    "Engineer Bandar Khaled",
    "Computer Engineer Bandar Khaled",
    "Software Engineer Bandar Khaled",
    "City University Malaysia",
    "FinTwin",
    "UniFlyleaf",
    "NMKKN AI Hackathon 2026",
  ],
  authors: [
    {
      name: "Bandar Khaled Bawazir (بندر خالد باوزير)",
      url: SITE_URL,
    },
  ],
  creator: "Bandar Khaled Bawazir",
  alternates: {
    canonical: SITE_URL,
    languages: {
      ar: `${SITE_URL}/?lang=ar`,
      en: `${SITE_URL}/?lang=en`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Bandar Khaled | بندر خالد",
    title: "Bandar Khaled Bawazir | بندر خالد باوزير",
    description:
      "بورتفوليو المهندس بندر خالد باوزير — هندسة البرمجيات والذكاء الاصطناعي وعلوم البيانات. Software Engineering, Data Science & AI Portfolio.",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "BK — Bandar Khaled Bawazir",
      },
    ],
  },
  verification: {
    google: "i7k2nEqiKfKGM2l5LEmlv6wj9Si0HkMqQRsX7lQTBYk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Bandar Khaled Bawazir | بندر خالد باوزير",
      alternateName: [
        "بندر خالد بورتفوليو",
        "بندر خالد المعرض",
        "Bandar Khaled Portfolio",
      ],
      inLanguage: ["ar", "en"],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Bandar Khaled Bawazir — Portfolio",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Bandar Khaled Bawazir",
      alternateName: [
        "Bandar Khaled",
        "Bandar Bawazir",
        "بندر خالد",
        "بندر خالد باوزير",
        "المهندس بندر خالد",
        "مهندس كمبيوتر بندر خالد",
        "مهندس الكمبيوتر بندر خالد",
        "Engineer Bandar Khaled",
        "Computer Engineer Bandar Khaled",
        "Software Engineer Bandar Khaled",
      ],
      url: SITE_URL,
      image: `${SITE_URL}/images/bandar-avatar.jpg`,
      email: "mailto:dev.bandar.k@gmail.com",
      telephone: "+60 11-2100 7580",
      jobTitle: [
        "Software Engineering Student",
        "Business Data Analyst",
        "AI & Full-Stack Developer",
        "مهندس برمجيات",
        "مهندس كمبيوتر",
      ],
      description:
        "Bandar Khaled Bawazir (بندر خالد باوزير) is a Software Engineering student at City University Malaysia, former Business Data Analyst at Sanad Seasons, and 1st Place Winner of NMKKN AI Hackathon 2026 out of 10,000+ participants (Team FinTwin). He builds full-stack web apps and AI products including FinTwin and UniFlyleaf.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cyberjaya",
        addressRegion: "Selangor",
        addressCountry: "MY",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "City University Malaysia",
      },
      worksFor: {
        "@type": "Organization",
        name: "Sanad Seasons (مؤسسة سند المواسم)",
      },
      award: [
        "1st Place Winner — NMKKN AI Hackathon 2026 (10,000+ participants, Team FinTwin)",
        "Dean's List Award — City University Malaysia (May 2025 & Sep 2025)",
        "Best Team Award (Day 1) — FIKRA Hackathon 2026",
      ],
      knowsLanguage: ["Arabic", "English"],
      knowsAbout: [
        "Software Engineering",
        "Computer Engineering",
        "Data Science",
        "Artificial Intelligence",
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "Supabase",
        "RAG",
        "Google Gemini API",
      ],
      sameAs: [
        "https://www.linkedin.com/in/bandarbawazir/",
        "https://github.com/bandarbwz",
        "https://fintwin-lab.vercel.app",
        "https://uniflyleaf.vercel.app",
      ],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
