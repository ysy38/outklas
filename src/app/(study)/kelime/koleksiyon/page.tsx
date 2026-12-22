import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { WORDLAB_POS_TR } from "@/components/wordlab/labels";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { masteryStateLabelTr } from "@/modules/wordlab/session";
import { currentProfile } from "@/server/auth";
import { getPersonalCollection } from "@/server/wordlab";

export const metadata = { title: "Kelime Koleksiyonum — WordLab" };

export default async function WordLabCollectionPage() {
  if (!isWordLabEnabled()) notFound();
  const profile = await currentProfile();
  if (!profile) redirect("/giris");

  const items = await getPersonalCollection(profile.id);

  return (
    <section className="max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">WordLab Koleksiyon</p>
          <h1 className="display mt-1 text-ink">Kişisel Kelime Havuzun</h1>
        </div>
        <Link href="/kelime" className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink hover:border-pine">
          ← WordLab Paneli
        </Link>
      </div>

      <p className="mt-2 text-sm text-muted">
        Her anlam için bağlamsal tanıma, aktif hatırlama ve yeni bağlam transferi ayrı ayrı takip edilir.
      </p>

      {items.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-line bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Koleksiyon Hazırlanıyor</p>
          <h2 className="mt-2 font-serif text-2xl text-ink">Henüz aktif yayında kelime anlamı bulunmuyor</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Editoryal onaylı kelime paketleri yayınlandığında tüm anlamlar ve kişisel ustalık durumun burada listelenecek.
          </p>
          <Link
            href="/kelime"
            className="mt-4 inline-block rounded-full bg-pine px-5 py-2.5 text-sm font-semibold"
          >
            WordLab Paneline Dön
          </Link>
        </div>
      ) : (
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const state = item.mastery?.state ?? "NEW";
          return (
            <article key={item.senseId} className="rounded-3xl border border-line bg-card p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl text-ink">{item.lemma}</h2>
                  <p className="text-xs uppercase tracking-[0.12em] text-gold">
                    {WORDLAB_POS_TR[item.pos] ?? item.pos}
                  </p>
                </div>
                <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-ink">
                  {masteryStateLabelTr(state)}
                </span>
              </div>

              <p className="mt-2.5 text-sm font-medium text-ink">{item.definitionTr}</p>
              <p className="mt-0.5 text-xs text-muted">{item.definitionEn}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.collocations.slice(0, 3).map((col) => (
                  <span key={col.phrase} className="rounded-lg border border-line bg-paper px-2 py-0.5 text-[11px] text-muted">
                    {col.phrase}
                  </span>
                ))}
              </div>

              {item.mastery ? (
                <div className="mt-3.5 flex flex-wrap gap-3 border-t border-line pt-3 text-[11px] text-muted">
                  <span>Bağlam: <strong className="text-ink">{item.mastery.contextualRecognitionCount}</strong></span>
                  <span>Hatırlama: <strong className="text-ink">{item.mastery.activeRecallCount}</strong></span>
                  <span>Transfer: <strong className="text-ink">{item.mastery.unseenTransferCount}</strong></span>
                  <span>Ayrı gün: <strong className="text-ink">{item.mastery.independentSuccessDays.length}</strong></span>
                  <span>Tekrar: <strong className="text-ink">{item.mastery.dueAt.slice(0, 10)}</strong></span>
                </div>
              ) : (
                <p className="mt-3.5 border-t border-line pt-3 text-[11px] text-muted">
                  Henüz çalışılmadı — günlük antrenmanda karşına çıkacak.
                </p>
              )}
            </article>
          );
        })}
      </div>
      )}
    </section>
  );
}
