import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { brand, siteUrl } from "@/brand";
import { TopicLinks } from "@/components/topic-links";
import { yokdilBands } from "@/content/yokdil";
import { getDb, sessions } from "@/db/client";
import { simulatorLimit } from "@/modules/billing/entitlement";
import { ydsBlueprint } from "@/modules/exam/blueprint";
import { currentProfile, readGuestId } from "@/server/auth";
import { entitlementFor } from "@/server/sessions";
import { PendingButton } from "@/components/pending-button";
import { startSimulatorAction } from "@/server/actions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ücretsiz Online YDS, e-YDS ve YÖKDİL Deneme Sınavı Çöz",
  description:
    "Ücretsiz online YDS, e-YDS ve YÖKDİL deneme sınavı çöz. 80 soru, 180 dakika gerçek sınav süresi, anında puan hesabı ve bölüm bazlı yanlış analizi.",
  alternates: { canonical: "/deneme" },
};

const denemeFaqs = [
  {
    question: "Ücretsiz online YDS ve YÖKDİL deneme sınavı nasıl çözülür?",
    answer:
      "Outklas’ta 1 tam deneme (80 soru, 180 dakika) ücretsizdir. Başlamak için yukarıdaki butona tıklaman yeterli; sorular gerçek kitapçık sırasıyla açılır, süre geri sayar, şık eleyip soru işaretleyebilirsin. Sınav bitince puanın ve en çok puan kaybettiğin bölümler anında raporlanır.",
  },
  {
    question: "Online YDS denemesi kaç soru ve kaç dakika sürer?",
    answer:
      "Gerçek ÖSYM formatında olduğu gibi 80 soru ve 180 dakikadır. Her doğru cevap 1,25 puan getirir, yanlış ve boşlar puanını düşürmez. 56 doğru 70 puan, 64 doğru 80 puan, 72 doğru ise 90 puana karşılık gelir.",
  },
  {
    question: "Deneme ekranı e-YDS ve e-YÖKDİL formatına uygun mu?",
    answer:
      "Evet, bilgisayarda süreye karşı soru çözme refleksi kazandırır; soru haritası, işaretleme ve şık eleme özellikleri sınav gününe alışmanı sağlar. Bu ekran ÖSYM’nin resmî sınav arayüzünün birebir kopyası değildir, çalışma amaçlı simülasyondur.",
  },
  {
    question: "YDS deneme PDF indirmek yerine online çözmenin farkı nedir?",
    answer:
      "PDF denemelerde süre takibi, şık eleme ve bölüm bazlı hata analizi manuel kalır; çoğu aday yalnızca toplam doğru sayısına bakıp geçer. Online denemede ise bitişte puanınla birlikte hangi bölümde (okuma, çeviri, bağlaç) kaç puan kaybettiğin otomatik hesaplanır.",
  },
] as const;

const yokdilCount = new Map<string, number>(yokdilBands.map((band) => [band.id, band.count]));

const sectionRows = ydsBlueprint.bands.map((band) => ({
  id: band.section,
  title: band.title,
  yds: band.to - band.from + 1,
  yokdil: yokdilCount.get(band.section) ?? 0,
}));

export default async function SimulatorPage() {
  const [profile, guestId, db] = await Promise.all([currentProfile(), readGuestId(), getDb()]);
  const filter = profile ? eq(sessions.profileId, profile.id) : guestId ? eq(sessions.guestId, guestId) : eq(sessions.mode, "__none__");
  const [access, done] = await Promise.all([
    entitlementFor(profile?.id ?? null),
    db
      .select({ id: sessions.id })
      .from(sessions)
      .where(and(filter, eq(sessions.mode, "simulator"), eq(sessions.status, "submitted"))),
  ]);
  const ydt = profile?.exam === "ydt";
  const blocked = done.length >= simulatorLimit(access.tier, { free: brand.freeSimulators, sprint: brand.sprintSimulators });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Ücretsiz Online YDS, e-YDS ve YÖKDİL Deneme Sınavı",
        url: `${siteUrl}/deneme`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: "tr-TR",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "TRY",
          priceValidUntil: brand.priceValidUntil,
        },
        description:
          "80 soruluk, 180 dakikalık ücretsiz online YDS, e-YDS ve YÖKDİL deneme sınavı. Anında puan hesaplama ve bölüm bazlı yanlış analizi sunar.",
      },
      {
        "@type": "FAQPage",
        mainEntity: denemeFaqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <div className="landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-12 sm:px-5 sm:py-20 lg:grid-cols-[1fr_0.9fr]">
        <div className="rise-in">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Online Deneme</p>
          <h1 className="display mt-3">
            {ydt ? "80 soru, 120 dakika. Gerçek YDT gibi." : "Ücretsiz online YDS ve YÖKDİL deneme sınavı."}
          </h1>
          <p className="mt-4 max-w-xl leading-8 text-muted">
            {ydt
              ? "YDT’de süre 120 dakikadır ve dört yanlış bir doğruyu götürür. YDT denemesi çok yakında burada olacak. O zamana kadar seviye testini çözebilir, günlük çalışmana devam edebilirsin."
              : "80 soru, 180 dakika; sorular sınav kitapçığındaki sırayla gelir. Süre geri sayar, dönmek istediğin soruyu işaretleyebilir ve emin olmadığın şıkları eleyebilirsin. Bitince puanını hemen görürsün: her doğru 1,25 puan, yanlışlar doğruları götürmez. Bu ekran ÖSYM’nin birebir kopyası değildir."}
          </p>
          {ydt ? null : (
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
              Başlamadan önce 180 dakikayı nasıl böleceğine{" "}
              <Link href="/yds-taktikleri#sure" className="link-underline text-pine">
                taktikler sayfasında
              </Link>{" "}
              bakabilirsin. Hedefin için kaç doğru gerektiği{" "}
              <Link href="/yds-70-80-90-nasil-alinir" className="link-underline text-pine">
                70, 80, 90 sayfasında
              </Link>
              .
            </p>
          )}
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-3 text-sm">
            {[
              ["80", "soru"],
              [ydt ? "120" : "180", "dakika"],
              [ydt ? "−1/4" : "× 1,25", ydt ? "net" : "puan"],
            ].map(([value, label]) => (
              <div key={label} className="lift glass rounded-2xl border border-line px-3 py-4">
                <dt className="font-serif text-2xl">{value}</dt>
                <dd className="mt-1 text-muted">{label}</dd>
              </div>
            ))}
          </dl>
          {ydt ? (
            <p className="mt-8">
              <Link href="/teshis" className="text-pine">Seviye testine başla.</Link>
            </p>
          ) : blocked ? (
            <p className="mt-8">
              {access.tier === "gelisim" ? "Sprint’teki deneme haklarını kullandın." : "Ücretsiz deneme hakkını kullandın."}{" "}
              <Link href={access.tier === "gelisim" ? "/odeme?paket=kamp" : "/fiyat"} className="text-pine">
                {access.tier === "gelisim" ? "Kamp’ta deneme sınırsız." : `Sprint’te ${brand.sprintSimulators} tam deneme, Kamp’ta sınırsız deneme var.`}
              </Link>
            </p>
          ) : (
            <form action={startSimulatorAction} className="mt-8">
              <PendingButton pendingLabel="Deneme hazırlanıyor…" className="w-full rounded-full bg-pine px-5 py-3 text-cream sm:w-auto">
                Denemeye başla
              </PendingButton>
            </form>
          )}
        </div>
        <aside className="rise-in rise-in-late tilt glass rounded-[32px] border border-line p-5" aria-hidden>
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-gold">
            <span>Soru haritası</span>
            <span>{ydt ? "120:00" : "180:00"}</span>
          </div>
          <div className="mt-4 grid grid-cols-8 gap-1 sm:grid-cols-10">
            {Array.from({ length: 80 }, (_, index) => (
              <span
                key={index}
                className={`grid h-7 place-items-center rounded-md text-[10px] ${index < 6 ? "bg-pine text-cream" : index === 22 ? "ring-1 ring-clay" : "bg-paper text-muted"}`}
              >
                {index + 1}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">İşaretlediğin sorular, elediğin şıklar ve kalan süre hep gözünün önünde. Bitince en çok puan kaybettiğin bölümü görürsün.</p>
        </aside>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-5">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">3 Adım</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Online deneme nasıl işler?</h2>
          <p className="mt-4 leading-8 text-muted">
            PDF çıktısı alıp kronometre tutmak yerine bütün süreci tek ekranda yönet. Hedeflediğin puanın kaç doğru ettiğini{" "}
            <Link href="/yds-puan-hesaplama" className="link-underline text-pine">
              YDS ve YÖKDİL puan hesaplama aracıyla
            </Link>{" "}
            kontrol edebilir, iki sınav arasındaki farkları{" "}
            <Link href="/yds-mi-yokdil-mi" className="link-underline text-pine">
              YDS mi YÖKDİL mi karşılaştırmasında
            </Link>{" "}
            görebilirsin.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "80 soru, 180 dakika süre takibi",
              body: "Sorular kitapçık sırasıyla açılır; geri sayım ekranında gerçek sınav temposunu hissedersin.",
            },
            {
              step: "02",
              title: "Soru işaretleme ve şık eleme",
              body: "İki şık arasında kaldığın soruları işaretleyip son tura bırakabilir, elediğin şıkların üstünü çizebilirsin.",
            },
            {
              step: "03",
              title: "Anında puan ve bölüm kayıp analizi",
              body: "Bitirdiğin an puanın hesaplanır; okuma, çeviri ve dil bilgisi dahil hangi bölümde kaç puan kaybettiğini görürsün.",
            },
          ].map((item) => (
            <article key={item.step} className="glass rounded-3xl border border-line p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-gold">{item.step}</p>
              <h3 className="mt-2 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Soru dağılımı</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">YDS ve YÖKDİL 80 soru dağılımı</h2>
          <p className="mt-4 leading-8 text-muted">
            İki sınavda da 80 soru, 180 dakika ve doğru başına 1,25 puan vardır. YÖKDİL’de diyalog ve anlamca yakın cümle yerine daha fazla çeviri ve dil bilgisi sorusu bulunur.
          </p>
          <p className="mt-4 text-sm leading-7 text-muted">
            Sağlık alanından hazırlanıyorsan{" "}
            <Link href="/yokdil-saglik" className="link-underline text-pine">
              YÖKDİL Sağlık rehberine
            </Link>
            , tüm soru tiplerinin çözüm yöntemine ise{" "}
            <Link href="/rehber" className="link-underline text-pine">
              bölüm rehberine
            </Link>{" "}
            geçebilirsin.
          </p>
        </div>
        <div className="glass overflow-x-auto rounded-[28px] border border-line">
          <table className="w-full min-w-[320px] text-left text-sm">
            <thead className="border-b border-line bg-card/60 text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Bölüm</th>
                <th className="px-5 py-3 text-right font-medium">YDS</th>
                <th className="px-5 py-3 text-right font-medium">YÖKDİL</th>
              </tr>
            </thead>
            <tbody>
              {sectionRows.map((row) => (
                <tr key={row.id} className="border-t border-line">
                  <td className="px-5 py-3">{row.title}</td>
                  <td className="px-5 py-3 text-right">{row.yds} soru</td>
                  <td className={`px-5 py-3 text-right ${row.yokdil ? "" : "text-muted"}`}>
                    {row.yokdil ? `${row.yokdil} soru` : "yok"}
                  </td>
                </tr>
              ))}
              <tr className="border-t border-line bg-card/60 font-medium">
                <td className="px-5 py-3">Toplam</td>
                <td className="px-5 py-3 text-right">80 soru</td>
                <td className="px-5 py-3 text-right">80 soru</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Sık sorulanlar</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Online deneme hakkında sorular</h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {denemeFaqs.map((item) => (
            <details key={item.question} className="faq group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-lg font-normal tracking-normal">{item.question}</h3>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-gold transition duration-300 group-open:rotate-45 group-open:border-pine">+</span>
              </summary>
              <p className="mt-3 pr-10 leading-7 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-5">
        <TopicLinks exclude="/deneme" title="Deneme öncesi ve sonrası" className="max-w-4xl" />
      </div>
    </div>
  );
}
