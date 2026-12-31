"use client";

import { PrintButton } from "@/components/print-button";
import { trackEvent } from "@/lib/analytics";

export function PdfDownloadCard({ campaign = "yds_calisma_programi" }: { campaign?: string }) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-5 print:hidden">
      <div className="glass flex flex-col gap-4 rounded-[28px] border border-pine/25 bg-card/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.16em] text-gold">Ücretsiz PDF kaynakları</p>
          <h2 className="mt-1.5 text-xl font-medium">Programı PDF kaydet ve temel kelime rehberini indir</h2>
          <p className="mt-1.5 text-sm leading-6 text-muted">
            Outklas Essential 100 akademik kelime rehberini doğrudan PDF olarak indirebilir ya da bu sayfadaki çalışma programını tek tıkla yazdırıp PDF olarak saklayabilirsin.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <a
            href="/guides/outklas-essential-100-v1.0.pdf"
            download
            onClick={() =>
              trackEvent("pdf_download", {
                collection_id: "essential_100",
                collection_version: "1.0",
                utm_source: "organic_search",
                utm_campaign: campaign,
              })
            }
            className="rounded-full border border-pine px-5 py-2.5 text-sm font-medium text-pine transition hover:bg-pine hover:text-cream"
          >
            Essential 100 Kelime PDF İndir
          </a>
          <PrintButton label="Programı PDF kaydet / yazdır" />
        </div>
      </div>
    </div>
  );
}
