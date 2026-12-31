import type { MetadataRoute } from "next";
import { siteUrl } from "@/brand";

const privatePaths = [
  "/api/",
  "/auth/",
  "/bugun",
  "/admin",
  "/oturum",
  "/profil",
  "/odeme",
  "/baglac",
  "/kelime",
  "/hatalar",
  "/ilerleme",
  "/rapor",
  "/setler",
  "/teshis-v2",
  // /giris is intentionally allowed here so crawlers can read its noindex meta + X-Robots-Tag and drop parameterized URLs.
  "/dogrula",
  "/sifremi-unuttum",
  "/sifre-sifirla",
];

/** Allow general crawlers + major AI/GEO bots; keep study/account/API routes private. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "GPTBot",
        allow: ["/", "/rehber/", "/llms.txt"],
        disallow: privatePaths,
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: "ClaudeBot",
        allow: ["/", "/rehber/", "/llms.txt"],
        disallow: privatePaths,
      },
      {
        userAgent: "anthropic-ai",
        allow: ["/", "/rehber/", "/llms.txt"],
        disallow: privatePaths,
      },
      {
        userAgent: "Google-Extended",
        allow: ["/", "/rehber/", "/llms.txt"],
        disallow: privatePaths,
      },
      {
        userAgent: "Applebot-Extended",
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
