import type { Metadata } from "next";
import Link from "next/link";
import { siteUrl } from "@/brand";
import { EditorialNote } from "@/components/editorial-note";
import { JsonLd } from "@/components/JsonLd";
import { TopicLinks } from "@/components/topic-links";
import { articleJsonLd } from "@/content/editorial";
import {
  type ExamFamily,
  type Sitting,
  countdownText,
  daysUntil,
  formatDay,
  nextSittingByFamily,
  sittingsForFamilies,
} from "@/content/exam-calendar";

export const revalidate = 3600;

const metaTitle = "2027 YDS, e-YDS ve YÖKDİL Sınav Takvimi (Başvuru Tarihleri & Kaç Gün Kaldı)";
const metaDescription =
  "2027 ÖSYM YDS, e-YDS, YÖKDİL ve e-YÖKDİL sınav tarihleri, başvuru ve geç başvuru günleri, sonuç açıklama tarihleri ve canlı geri sayım.";

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: "/yds-yokdil-takvimi" },
};

const familyLabels: Record<ExamFamily, { label: string; planHref: string; planLabel: string }> = {
  yds: { label: "YDS", planHref: "/yds-calisma-programi", planLabel: "YDS çalışma programı →" },
  eyds: { label: "e-YDS (İngilizce)", planHref: "/yds-calisma-programi", planLabel: "YDS / e-YDS planı →" },
  yokdil: { label: "YÖKDİL", planHref: "/yokdil-calisma-programi", planLabel: "YÖKDİL çalışma programı →" },
  eyokdil: { label: "e-YÖKDİL", planHref: "/yokdil-calisma-programi", planLabel: "YÖKDİL / e-YÖKDİL planı →" },
};

const faqs = [
  {
    question: "2027 e-YDS ne zaman ve İngilizce oturumları hangi aylarda?",
    answer:
      "2027 ÖSYM sınav takviminde İngilizce e-YDS oturumları Ocak (16 Ocak), Şubat (6 Şubat), Nisan (24 Nisan), Haziran (26 Haziran), Eylül (25 Eylül) ve Aralık (18 Aralık) aylarında planlanmıştır. Tüm oturumların sonuçları sınavla aynı gün açıklanır.",
  },
  {
    question: "e-YDS başvurusu nasıl yapılır, neden son günü beklemeden kapanır?",
    answer:
      "e-YDS başvuruları ais.osym.gov.tr üzerinden yapılır ve yalnızca Ankara, İstanbul, İzmir ve Adana’daki e-Sınav merkezlerinin salon kapasitesiyle sınırlıdır. Kontenjan dolduğunda son başvuru tarihi beklenmeden sistem kapanır; bu yüzden başvuru açıldığı ilk gün işlem yapmak gerekir.",
  },
  {
    question: "2027 YDS/1 ve YDS/2 ne zaman, geç başvuru günü var mı?",
    answer:
      "2027-YDS/1 sınavı 28 Mart 2027 Pazar (başvuru 3–11 Şubat, geç başvuru 18 Şubat, sonuç 21 Nisan), 2027-YDS/2 sınavı ise 21 Kasım 2027 Pazar (başvuru 5–13 Ekim, geç başvuru 20 Ekim, sonuç 10 Aralık) tarihindedir. Kağıt YDS oturumlarında tek günlük geç başvuru hakkı bulunur.",
  },
  {
    question: "2027 YÖKDİL/1, YÖKDİL/2 ve e-YÖKDİL ne zaman?",
    answer:
      "2027-YÖKDİL/1 28 Şubat 2027 Pazar (başvuru 12–20 Ocak, geç başvuru 28 Ocak) ve 2027-YÖKDİL/2 25 Temmuz 2027 Pazar (başvuru 8–16 Haziran, geç başvuru 23 Haziran) günlerindedir. e-YÖKDİL oturumları ise Mayıs–Haziran döneminde Sosyal (29 Mayıs), Sağlık (30 Mayıs) ve Fen (5 Haziran) olarak ayrı günlerde yapılır.",
  },
  {
    question: "e-YDS ile kağıt YDS arasında zorluk veya geçerlilik farkı var mı?",
    answer:
      "İkisi de 80 soru ve 180 dakikadır, aynı ÖSYM puan ve harf düzeyi (A–E) sistemiyle değerlendirilir ve hukuki geçerlilikleri birebir aynıdır. Temel fark sınav ortamı (ekran üzerinden okuma) ve sonucun aynı gün açıklanmasıdır.",
  },
  {
    question: "Sınava kalan güne göre nasıl bir çalışma programı seçmeliyim?",
    answer:
      "Sınava 30 gün veya daha az kaldıysa 4 haftalık yoğun planda bağlaç, çeviri ve deneme analizine odaklan. 31–60 gün için 8 haftalık dengeli program, 60 günden fazla varsa sıfırdan cümle iskeleti kuran 12 haftalık program daha verimlidir. İki sınav için de hazır tabloları çalışma programı sayfalarımızda bulabilirsin.",
  },
];

function applyRange(sitting: Sitting) {
  if (!sitting.applyFrom || !sitting.applyUntil) return "—";
  return `${formatDay(sitting.applyFrom)} – ${formatDay(sitting.applyUntil)}`;
}

function cardApplyStatus(sitting: Sitting) {
  if (!sitting.applyFrom || !sitting.applyUntil) return null;
  if (daysUntil(sitting.applyFrom) > 0) return `Başvuru başlangıcı: ${formatDay(sitting.applyFrom)}`;
  if (daysUntil(sitting.applyUntil) >= 0) return `Son başvuru: ${formatDay(sitting.applyUntil)}`;
  if (sitting.lateApply && daysUntil(sitting.lateApply) >= 0) return `Geç başvuru: ${formatDay(sitting.lateApply)}`;
  return "Normal başvuru süresi tamamlandı.";
}

function statusBadge(days: number) {
  if (days < 0) return <span className="text-muted">Yapıldı</span>;
  if (days === 0) return <span className="font-semibold text-pine">Bugün</span>;
  if (days <= 30) return <span className="font-semibold text-pine">{countdownText(days)}</span>;
  return <span className="text-ink">{countdownText(days)}</span>;
}

export default function ExamCalendarPage() {
  const nextCards = nextSittingByFamily();
  const paperRows = sittingsForFamilies(["yds", "yokdil"]);
  const eydsRows = sittingsForFamilies(["eyds"]);
  const eyokdilRows = sittingsForFamilies(["eyokdil"]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/yds-yokdil-takvimi#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "2027 Sınav Takvimi", item: `${siteUrl}/yds-yokdil-takvimi` },
        ],
      },
      articleJsonLd({
        path: "/yds-yokdil-takvimi",
        title: metaTitle,
        description: metaDescription,
      }),
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/yds-yokdil-takvimi#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <div className="landing">
      <JsonLd data={jsonLd} />

      <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-12 sm:px-5 sm:pt-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-gold backdrop-blur">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-pine" />
            ÖSYM 2027 Sınav Takvimi · Canlı Geri Sayım
          </p>
          <h1 className="display-xl mt-6 font-serif">
            2027 YDS, e-YDS ve YÖKDİL takvimi: <span className="grad">kaç gün kaldı?</span>
          </h1>
          <EditorialNote path="/yds-yokdil-takvimi" className="mt-4" />
          <p className="mt-5 text-lg leading-8 text-muted">
            <strong>Kısa yanıt:</strong> 2027’de iki kağıt YDS, iki kağıt YÖKDİL, altı İngilizce e-YDS ve üç alan bazlı e-YÖKDİL oturumu yer alıyor. Aşağıdaki geri sayım kartları İstanbul takvimine göre otomatik güncellenir; tüm başvuru, geç başvuru ve sonuç tarihleri tek sayfada.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nextCards.map(({ family, sitting }) => {
            const meta = familyLabels[family];
            return (
              <article key={family} className="glass flex flex-col rounded-[28px] border border-line p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{meta.label}</p>
                {sitting ? (
                  <>
                    <h2 className="mt-2 text-lg font-medium text-ink">{sitting.name}</h2>
                    <p className="mt-3 font-serif text-3xl text-pine">{countdownText(sitting.days)}</p>
                    <p className="mt-1 text-sm text-ink">{formatDay(sitting.date)}</p>
                    <p className="mt-2 flex-1 text-xs leading-5 text-muted">{cardApplyStatus(sitting) ?? sitting.detail}</p>
                  </>
                ) : (
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted">2027 takviminde yaklaşan oturum kalmadı.</p>
                )}
                <Link href={meta.planHref} className="link-underline mt-4 w-fit text-sm font-semibold text-pine">
                  {meta.planLabel}
                </Link>
              </article>
            );
          })}
        </div>

        <p className="mt-4 text-xs leading-5 text-muted">
          ÖSYM gerekli gördüğünde takvimde güncelleme yapabilir. Başvuru öncesinde her zaman{" "}
          <a href="https://ais.osym.gov.tr/" target="_blank" rel="noopener noreferrer" className="link-underline text-pine">
            ais.osym.gov.tr
          </a>{" "}
          ve{" "}
          <a href="https://www.osym.gov.tr/Sayfa/SinavTakvimi" target="_blank" rel="noopener noreferrer" className="link-underline text-pine">
            osym.gov.tr sınav takvimi
          </a>{" "}
          sayfasındaki güncel duyuruyu kontrol et.
        </p>
      </section>

      <section id="yds-yokdil-tarihleri" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-5">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Kağıt sınavlar</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">2027 YDS ve YÖKDİL Sınav ve Başvuru Tarihleri</h2>
          <p className="mt-3 leading-8 text-muted">
            YDS ve YÖKDİL’in ikisinde de 80 soru için 180 dakika süre verilir ve yanlış cevap doğruyu götürmez. Normal başvuruyu kaçıran adaylar tek günlük geç başvuru hakkını kullanabilir.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-[28px] border border-line bg-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-soft text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Sınav</th>
                <th className="px-4 py-3 font-medium">Sınav tarihi</th>
                <th className="px-4 py-3 font-medium">Başvuru tarihleri</th>
                <th className="px-4 py-3 font-medium">Geç başvuru</th>
                <th className="px-4 py-3 font-medium">Sonuç tarihi</th>
                <th className="px-4 py-3 font-medium">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {paperRows.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3 font-medium text-ink">
                    {row.name}
                    <span className="mt-0.5 block text-xs font-normal text-muted">{row.detail}</span>
                  </td>
                  <td className="px-4 py-3 text-ink">{formatDay(row.date)}</td>
                  <td className="px-4 py-3 text-muted">{applyRange(row)}</td>
                  <td className="px-4 py-3 text-muted">{row.lateApply ? formatDay(row.lateApply) : "—"}</td>
                  <td className="px-4 py-3 text-muted">{row.resultDate ? formatDay(row.resultDate) : "—"}</td>
                  <td className="px-4 py-3">{statusBadge(row.days)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="e-yds-tarihleri" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-5">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Elektronik YDS</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">2027 e-YDS (İngilizce) Tarihleri ve Başvuru Günleri</h2>
          <p className="mt-3 leading-8 text-muted">
            e-YDS ne zaman sorusunun yanıtı sabit değil: İngilizce oturumları yıl içine yayılmış durumdadır. Kontenjan sınırlı olduğu için başvurular genellikle açıldığı gün dolar.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-[28px] border border-line bg-card">
          <table className="w-full min-w-[660px] text-left text-sm">
            <thead className="bg-soft text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Oturum</th>
                <th className="px-4 py-3 font-medium">Sınav tarihi</th>
                <th className="px-4 py-3 font-medium">Başvuru tarihleri</th>
                <th className="px-4 py-3 font-medium">Sonuç tarihi</th>
                <th className="px-4 py-3 font-medium">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {eydsRows.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3 font-medium text-ink">{row.name}</td>
                  <td className="px-4 py-3 text-ink">{formatDay(row.date)}</td>
                  <td className="px-4 py-3 text-muted">{applyRange(row)}</td>
                  <td className="px-4 py-3 text-muted">{row.resultDate ? `${formatDay(row.resultDate)} (aynı gün)` : "—"}</td>
                  <td className="px-4 py-3">{statusBadge(row.days)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 rounded-[24px] border border-pine/25 bg-card/80 p-5 text-sm leading-7 text-muted">
          <p className="font-semibold text-ink">e-YDS başvuru uyarısı (kontenjan ve geç başvuru)</p>
          <p className="mt-1">
            e-YDS oturumları yalnızca Ankara, İstanbul, İzmir ve Adana’daki ÖSYM e-Sınav merkezlerinde yapılır. Kapasite dolduğunda son tarih beklenmeksizin başvuru kapanır ve e-YDS için ayrı geç başvuru günü yoktur. İşlemlerini{" "}
            <a href="https://ais.osym.gov.tr/" target="_blank" rel="noopener noreferrer" className="link-underline font-medium text-pine">
              ÖSYM AİS (ais.osym.gov.tr)
            </a>{" "}
            üzerinden ilk gün tamamlaman önerilir.
          </p>
        </div>
      </section>

      <section id="e-yokdil-tarihleri" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-5">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Elektronik YÖKDİL</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">2027 e-YÖKDİL Tarihleri (Sosyal, Sağlık, Fen)</h2>
          <p className="mt-3 leading-8 text-muted">
            e-YÖKDİL sınavları üç alanda ayrı günlerde uygulanır ve sonuçlar genellikle sınav günü açıklanır.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-[28px] border border-line bg-card">
          <table className="w-full min-w-[660px] text-left text-sm">
            <thead className="bg-soft text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Oturum</th>
                <th className="px-4 py-3 font-medium">Sınav tarihi</th>
                <th className="px-4 py-3 font-medium">Başvuru tarihleri</th>
                <th className="px-4 py-3 font-medium">Sonuç tarihi</th>
                <th className="px-4 py-3 font-medium">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {eyokdilRows.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3 font-medium text-ink">
                    {row.name}
                    <span className="mt-0.5 block text-xs font-normal text-muted">{row.detail}</span>
                  </td>
                  <td className="px-4 py-3 text-ink">{formatDay(row.date)}</td>
                  <td className="px-4 py-3 text-muted">{applyRange(row)}</td>
                  <td className="px-4 py-3 text-muted">{row.resultDate ? `${formatDay(row.resultDate)} (aynı gün)` : "—"}</td>
                  <td className="px-4 py-3">{statusBadge(row.days)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-5">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Hemen başla</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Kalan sürene göre hangi çalışma programı?</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="glass flex flex-col rounded-[28px] border border-line p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pine">≤ 30 gün</p>
            <h3 className="mt-2 text-xl">4 haftalık yoğun plan</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">
              Uzun konu anlatımlarını bırak; bağlaç, çeviri, sık çıkan kelimeler ve haftada 1 tam deneme analiziyle en hızlı puan getiren bölümleri topla.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link href="/yds-calisma-programi" className="link-underline font-semibold text-pine">
                YDS planı →
              </Link>
              <Link href="/yokdil-calisma-programi" className="link-underline font-semibold text-pine">
                YÖKDİL planı →
              </Link>
            </div>
          </article>
          <article className="glass flex flex-col rounded-[28px] border border-line p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pine">31–60 gün</p>
            <h3 className="mt-2 text-xl">8 haftalık dengeli plan</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">
              Dil bilgisi ve bağlaç yapısını oturtup cümle tamamlama ve çeviride hız kazan. 55–70 hedefi için en gerçekçi sprint aralığıdır.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link href="/yds-calisma-programi" className="link-underline font-semibold text-pine">
                YDS planı →
              </Link>
              <Link href="/yokdil-calisma-programi" className="link-underline font-semibold text-pine">
                YÖKDİL planı →
              </Link>
            </div>
          </article>
          <article className="glass flex flex-col rounded-[28px] border border-line p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pine">60+ gün</p>
            <h3 className="mt-2 text-xl">12 haftalık tam program</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">
              İlk 4 hafta cümle iskeleti ve temel gramer, 5–8. hafta çeviri ve cloze, son 4 hafta okuma ve süreli deneme provasıyla 70–80+ bandına çık.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link href="/yds-puan-hesaplama" className="link-underline font-semibold text-pine">
                Puan hedefini hesapla →
              </Link>
            </div>
          </article>
        </div>
        <div className="mt-8 flex flex-col gap-4 rounded-[28px] border border-line bg-card/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl leading-7 text-muted">
            Kalan günleri tahmine değil veriye çevir: 40 soruluk ücretsiz seviye testiyle bugün hangi bölümde puan kaybettiğini hemen gör.
          </p>
          <Link href="/teshis" className="shine inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-pine px-6 py-3 text-center text-sm font-semibold text-cream transition hover:-translate-y-0.5">
            Ücretsiz seviye testi →
          </Link>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Sık sorulanlar</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Takvim ve başvuru soruları</h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item) => (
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
        <TopicLinks exclude="/yds-yokdil-takvimi" title="Hazırlık ve program rehberleri" className="max-w-4xl" />
      </div>
    </div>
  );
}
