import type { MetadataRoute } from "next";

const BASE_URL = "https://bandar-portfolio-mu.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          ar: `${BASE_URL}/?lang=ar`,
          en: `${BASE_URL}/?lang=en`,
        },
      },
    },
  ];
}
