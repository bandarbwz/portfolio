import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";

export const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-en-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const spaceGrotesk = Space_Grotesk({
  variable: "--font-en-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const thmanyahSans = localFont({
  variable: "--font-thmanyah-sans",
  display: "swap",
  src: [
    {
      path: "../../public/fonts/thmanyah/thmanyahsans-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahsans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahsans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahsans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahsans-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});

export const thmanyahSerifDisplay = localFont({
  variable: "--font-thmanyah-display",
  display: "swap",
  src: [
    {
      path: "../../public/fonts/thmanyah/thmanyahserifdisplay-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahserifdisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahserifdisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahserifdisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahserifdisplay-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});

export const thmanyahSerifText = localFont({
  variable: "--font-thmanyah-serif",
  display: "swap",
  src: [
    {
      path: "../../public/fonts/thmanyah/thmanyahseriftext-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahseriftext-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahseriftext-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahseriftext-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/thmanyah/thmanyahseriftext-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});
