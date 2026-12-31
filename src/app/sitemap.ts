import type { MetadataRoute } from "next";
import { siteUrl } from "@/brand";
import { updatedAt } from "@/content/editorial";
import { guides } from "@/content/guides";
import { legalDocs } from "@/content/legal";
import { ydsBlueprint } from "@/modules/exam/blueprint";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/yds-hazirlik",
    "/yds-calisma-programi",
    "/yokdil-calisma-programi",
    "/yds-yokdil-takvimi",
    "/yds-taktikleri",
    "/yds-sifirdan-hazirlik",
    "/yds-70-80-90-nasil-alinir",
    "/yds-mi-yokdil-mi",
    "/yokdil-saglik",
    "/yokdil-fen",
    "/yokdil-sosyal",
    "/blog",
    "/blog/yds-yokdil-100-saatlik-video-devri-neden-kapandi",
    "/blog/yds-yokdil-celdirici-nasil-tespit-edilir",
    "/teshis",
    "/yontem",
    "/rehber",
    ...ydsBlueprint.bands.map((band) => `/rehber/${band.section}`),
    "/deneme",
    "/fiyat",
    "/yds-puan-hesaplama",
    ...guides.map((guide) => `/${guide.slug}`),
    ...legalDocs.map((doc) => doc.path),
  ];
  return paths.map((path) => {
    const updated = updatedAt[path || "/"];
    return {
      url: `${siteUrl}${path}`,
      ...(updated ? { lastModified: updated } : {}),
      changeFrequency: path === "" ? "daily" : path === "/yds-yokdil-takvimi" || path.startsWith("/rehber") ? "weekly" : "monthly",
      priority:
        path === ""
          ? 1
          : path === "/yds-hazirlik" || path === "/yds-calisma-programi" || path === "/yokdil-calisma-programi" || path === "/yds-yokdil-takvimi" || path === "/teshis" || path === "/yds-puan-hesaplama" || path === "/deneme"
            ? 0.9
            : path === "/yds-mi-yokdil-mi" || path === "/yokdil-saglik" || path === "/yokdil-fen" || path === "/yokdil-sosyal" || path.startsWith("/rehber")
              ? 0.8
              : 0.7,
    };
  });
}
