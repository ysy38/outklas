import Link from "next/link";
import { redirect } from "next/navigation";
import { DrillPlayer } from "@/components/drill-player";
import { AppHeader, PublicFooter, PublicHeader } from "@/components/shell";
import { PublicWordLabPractice } from "@/components/wordlab/public-practice";
import { hasTools } from "@/modules/billing/entitlement";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { currentProfile } from "@/server/auth";
import { dailyDrill } from "@/server/drills";
import { entitlementFor } from "@/server/sessions";
import { getPublicPracticeItems, getWordLabDashboard } from "@/server/wordlab";

export const metadata = {
  title: "WordLab — Bağlamsal Akademik Kelime Motoru | Outklas",
  description:
    "Her kelimeyi bilemezsin. Ama bilmediğin kelimeyi çözmeyi öğrenebilirsin. YDS ve YÖKDİL için bağlamsal çıkarım, eşdizim ve aralıklı tekrar motoru.",
};

export default async function KelimePage() {
  const profile = await currentProfile();
  const wordLabOn = isWordLabEnabled();

  // Feature flag OFF: preserve exact legacy behavior without regressions.
  if (!wordLabOn) {
    if (!profile) redirect("/giris");
    const access = await entitlementFor(profile.id);
    const drill = await dailyDrill(profile.id, "word", access.tier);
    return (
      <>
        <AppHeader admin={profile.role === "admin"} />
        <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-5">
          <section className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Günün kelimeleri</p>
            <h1 className="display mt-2">Bugünün {drill.limit} kelimesi</h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              YDS’de sık çıkan kelimeler. Yanlış yaptığın kelime birkaç gün sonra tekrar gelir; bildiğin kelime giderek daha seyrek karşına çıkar.
            </p>
            <div className="mt-6">
              <DrillPlayer
                key={drill.questions.map((question) => question.id).join(",")}
                kind="word"
                questions={drill.questions}
                startDone={drill.today.done}
                startCorrect={drill.today.correct}
                yesterday={drill.yesterday}
                limit={drill.limit}
                unlimited={hasTools(access.tier)}
              />
            </div>
          </section>
        </main>
      </>
    );
  }

  // Feature flag ON + Unauthenticated: Public WordLab Landing Page with live anonymous practice
  if (!profile) {
    const demoItems = await getPublicPracticeItems();
    return (
      <>
        <PublicHeader />
        <main className="page-enter">
          <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Outklas WordLab · Bağlamsal Kelime Öğrenme Motoru
              </p>
              <h1 className="display mt-3 text-ink">
                Her kelimeyi bilemezsin. Ama bilmediğin kelimeyi çözmeyi öğrenebilirsin.
              </h1>
              <p className="mt-4 text-base leading-7 text-muted">
                Ezber kartları yerine akademik cümle içindeki söylem sinyallerini, eşdizimleri ve anlam kısıtlarını okumayı öğren. Günde 5 dakikalık odaklanmış antrenmanla gerçek bağlam ustalığı kazan.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#canli-deneme"
                  className="rounded-full bg-pine px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                >
                  Aşağıda Hemen Dene ↓
                </a>
                <Link
                  href="/giris"
                  className="rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-ink transition hover:border-pine"
                >
                  Giriş Yap ve İlerlemeni Kaydet
                </Link>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-line bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">1 · Anlamsal Rezonans</p>
                <h2 className="mt-2 font-serif text-xl text-ink">Cümle içindeki kanıtı gör</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Zıtlık bağlaçları, eşdizimler ve sözdizimi kısıtları kademeli Röntgen ipuçlarıyla görünür hale gelir.
                </p>
              </div>
              <div className="rounded-3xl border border-line bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">2 · Aktif Hatırlama</p>
                <h2 className="mt-2 font-serif text-xl text-ink">Pasif tanımadan üretime geç</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Çoktan seçmeli bağlam avından sonra yazarak aktif hatırlama ve yeni bağlama transfer adımlarıyla bilgi kalıcılaşır.
                </p>
              </div>
              <div className="rounded-3xl border border-line bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">3 · Gerçek Ustalık</p>
                <h2 className="mt-2 font-serif text-xl text-ink">Kanıta dayalı tekrar takvimi</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  İpuçlu cevaplar ustalık sayılmaz. Her anlam en az 3 ayrı çalışma gününde bağımsız kanıtla ustalaşır.
                </p>
              </div>
            </div>

            <div id="canli-deneme" className="mt-12">
              <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Ücretsiz Önizleme</p>
                <h2 className="mt-1 font-serif text-2xl text-ink sm:text-3xl">
                  Cümle Röntgeni ile şimdi bir kelime çöz
                </h2>
              </div>
              <PublicWordLabPractice initialItems={demoItems} />
            </div>
          </section>
        </main>
        <PublicFooter />
      </>
    );
  }

  // Feature flag ON + Authenticated: WordLab Student Dashboard (real persisted data only)
  const dashboard = await getWordLabDashboard(profile.id);
  const { masteryCounts, dueReviewsCount, unresolvedMistakesCount, todaySession, revengeSession, publishedSenseCount } = dashboard;

  return (
    <>
      <AppHeader admin={profile.role === "admin"} />
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-5">
        <section className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Outklas WordLab</p>
          <h1 className="display mt-2 text-ink">Bağlamsal Kelime Laboratuvarı</h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Her kelimeyi bilemezsin. Ama bilmediğin kelimeyi çözmeyi öğrenebilirsin.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl border border-pine/40 bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Günlük Antrenman · ~5 dk</p>
              <h2 className="mt-2 font-serif text-2xl text-ink">
                {todaySession
                  ? todaySession.status === "completed"
                    ? `Bugün tamamlandı (${todaySession.correctCount}/${todaySession.totalSlots})`
                    : `Devam eden oturum (${todaySession.completedCount}/${todaySession.totalSlots})`
                  : "Bugünün 7 bağlamsal alıştırması"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {dueReviewsCount > 0
                  ? `${dueReviewsCount} vadesi gelen tekrar önceliklendirilir; kalan slotlar yeni kelimeler ve transferle dengelenir.`
                  : "Yeni akademik anlamlar, Bağlam Avı, Kelime Dedektifi ve Aktif Hatırlama adımlarıyla seni bekliyor."}
              </p>
              <Link
                href="/kelime/calis"
                className="mt-5 inline-block rounded-full bg-pine px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
              >
                {todaySession
                  ? todaySession.status === "completed"
                    ? "Bugünkü Özeti Gör →"
                    : "Oturuma Devam Et →"
                  : "Günlük Antrenmana Başla →"}
              </Link>
            </article>

            <article className="rounded-3xl border border-line bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Rövanş Turu</p>
              <h2 className="mt-2 font-serif text-2xl text-ink">
                {revengeSession
                  ? `Devam eden rövanş (${revengeSession.completedCount}/${revengeSession.totalSlots})`
                  : unresolvedMistakesCount > 0
                    ? `${unresolvedMistakesCount} çözülmemiş hata`
                    : "Bekleyen rövanş hatan yok"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {unresolvedMistakesCount > 0
                  ? `Her çözülmemiş hata için ayrı bir soru gelir. Yanlış yaptığın kelimeler aynı cümleyi ezberletmek yerine farklı akademik bağlamlarla tekrar karşına çıkar.`
                  : "Yanlış yaptığın kelimeler aynı cümleyi ezberletmek yerine farklı akademik bağlamlarla tekrar karşına gelir."}
              </p>
              <Link
                href="/kelime/rovans"
                className={`mt-5 inline-block rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  unresolvedMistakesCount > 0 || revengeSession
                    ? "border border-pine bg-paper text-pine hover:bg-pine hover:text-pine-ink"
                    : "border border-line bg-paper text-muted"
                }`}
              >
                {revengeSession
                  ? "Rövanşa Devam Et →"
                  : unresolvedMistakesCount > 0
                    ? "Rövanşa Başla →"
                    : "Rövanş Sayfası →"}
              </Link>
            </article>
          </div>

          <section className="mt-6 rounded-3xl border border-line bg-card p-6" aria-label="Gerçek ustalık dağılımı">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Ustalık Durumun</p>
                <p className="mt-1 text-sm text-muted">
                  Aktif yayındaki {publishedSenseCount} akademik anlam üzerinden kayıtlı ilerlemen
                </p>
              </div>
              <Link href="/kelime/koleksiyon" className="text-sm font-semibold text-pine hover:underline">
                Kelime Koleksiyonum →
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {(
                [
                  ["Yeni", masteryCounts.NEW],
                  ["Keşfedildi", masteryCounts.DISCOVERED],
                  ["Öğreniliyor", masteryCounts.LEARNING],
                  ["Pekiştirildi", masteryCounts.RETAINED],
                  ["Ustalaşıldı", masteryCounts.MASTERED],
                ] as const
              ).map(([label, count]) => (
                <div key={label} className="rounded-2xl border border-line bg-paper p-3.5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{label}</p>
                  <p className="mt-1 font-serif text-2xl text-ink">{count}</p>
                </div>
              ))}
            </div>
          </section>

          {profile.role === "admin" ? (
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-line bg-paper px-4 py-3 text-sm">
              <span className="text-muted">Yönetici: Pilot ve hazırlık aşamasındaki WordPack paketlerini incele.</span>
              <Link href="/admin/kelime" className="font-semibold text-pine hover:underline">
                WordLab Editoryal İnceleme →
              </Link>
            </div>
          ) : null}
        </section>
      </main>
    </>
  );
}
