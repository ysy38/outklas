import type { Metadata } from "next";
import { ArticlePage } from "@/components/article-page";
import { PdfDownloadCard } from "@/components/pdf-download-card";
import { yokdilCalismaProgrami as article } from "@/content/articles";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: article.metaTitle,
  description: article.description,
  alternates: { canonical: article.path },
};

export default function YokdilStudyPlanPage() {
  return (
    <div>
      <PdfDownloadCard campaign="yokdil_calisma_programi" />
      <ArticlePage article={article} />
    </div>
  );
}
