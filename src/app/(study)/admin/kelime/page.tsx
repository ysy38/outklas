import Link from "next/link";
import { redirect } from "next/navigation";
import { WordLabEditorialReview } from "@/components/wordlab/editorial-review";
import type { WordPack } from "@/modules/wordlab/schema";
import { currentProfile } from "@/server/auth";
import { listEditorialWordPacks } from "@/server/wordlab";

export const metadata = { title: "WordLab Editoryal İnceleme" };

export default async function AdminWordLabPage() {
  const profile = await currentProfile();
  if (!profile) redirect("/giris");
  if (profile.role !== "admin") return <p>Bu sayfa yönetici hesabına açık.</p>;

  const { senses, runs } = await listEditorialWordPacks();
  const initialRows = senses.map((s) => ({
    id: s.id,
    lemma: s.lemma,
    pos: s.pos,
    senseKey: s.senseKey,
    definitionEn: s.definitionEn,
    definitionTr: s.definitionTr,
    polarity: s.polarity,
    status: s.status,
    editorialNotes: s.editorialNotes,
    runId: s.runId,
    pack: s.pack as WordPack,
    reviewEvidence: s.reviewEvidence as {
      gateStatus?: string;
      repaired?: boolean;
      blindAgreementRate?: number;
      rejectionReasons?: string[];
      audit?: { passed?: boolean; criticalIssues?: string[] } | null;
    } | null,
  }));

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">WordLab Editoryal Kapı</p>
          <h1 className="mt-1 font-serif text-4xl text-ink">WordPack İnceleme ve Onay</h1>
          <p className="mt-1 text-sm text-muted">
            Çevrimdışı fabrikadan çıkan paketler yalnızca insan onayıyla öğrenci havuzuna alınır.
          </p>
        </div>
        <Link href="/admin" className="rounded-xl border border-line bg-card px-4 py-2 text-sm text-muted hover:text-ink">
          ← Yönetim
        </Link>
      </div>

      {runs.length > 0 ? (
        <div className="rounded-2xl border border-line bg-card p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Son Üretim Koşuları</p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th className="py-1.5 pr-3">Run ID</th>
                  <th className="py-1.5 pr-3">Durum</th>
                  <th className="py-1.5 pr-3">Kabul / Red</th>
                  <th className="py-1.5 pr-3">Yazar → Hakem</th>
                  <th className="py-1.5">Tahmini Maliyet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {runs.map((run) => (
                  <tr key={run.id}>
                    <td className="py-2 pr-3 font-mono text-[11px]">{run.id}</td>
                    <td className="py-2 pr-3">{run.status}</td>
                    <td className="py-2 pr-3">
                      {run.acceptedCount} / {run.rejectedCount} (onarım: {run.repairedCount})
                    </td>
                    <td className="py-2 pr-3">
                      {run.writerModel} → {run.judgeModel}
                    </td>
                    <td className="py-2">
                      {run.estimatedCostUsd != null ? `$${run.estimatedCostUsd.toFixed(4)}` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <WordLabEditorialReview initialRows={initialRows} />
    </section>
  );
}
