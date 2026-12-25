import type { Article } from "./types";

export const ydsMiYokdilMi: Article = {
  path: "/yds-mi-yokdil-mi",
  eyebrow: "YDS · YÖKDİL · Karşılaştırma",
  title: "YDS mi YÖKDİL mi daha kolay?",
  accent: "farklar, geçerlilik ve doğru seçim.",
  metaTitle: "YDS mi YÖKDİL mi Daha Kolay? Farklar, Geçerlilik ve Hangisine Girmeli?",
  description:
    "YDS mi YÖKDİL mi kolay? Soru dağılımı, zorluk farkı, doktora, doçentlik, TUS ve kamu dil tazminatı geçerliliği tablosu ile doğru sınavı seç.",
  lead:
    "Kısa yanıt: İkisi de 80 soru, 180 dakikadır ve her doğru 1,25 puan getirir; yanlış doğruyu götürmez ([ÖSYM](#kaynak-osym)). Birçok adaya YÖKDİL daha kolay gelir çünkü diyalog ve anlamca yakın cümle yoktur, çeviri 12 soruya çıkar ve metinler seçtiğin tek bir alandan (Sağlık, Fen veya Sosyal) gelir. Ancak kamu dil tazminatı gibi başvurular için YDS şarttır. Hedeflediğin puanın kaç doğru ettiğini [YDS ve YÖKDİL puan hesaplama](/yds-puan-hesaplama) aracında, Sağlık alanına özel planı ise [YÖKDİL Sağlık rehberinde](/yokdil-saglik) görebilirsin.",
  sections: [
    {
      id: "kisa-karsilastirma",
      title: "YDS ve YÖKDİL arasındaki temel farklar",
      blocks: [
        {
          kind: "p",
          text: "Sınavı seçerken sadece 'hangisi daha kolay' sorusuna bakmak yetmez. Başvuracağın kurumun hangisini kabul ettiğini, yılda kaç kez yapıldığını ve senin hangi soru tipinde daha rahat olduğunu birlikte düşünmek gerekir.",
        },
        {
          kind: "table",
          head: ["Özellik", "YDS / e-YDS", "YÖKDİL / e-YÖKDİL"],
          rows: [
            ["Soru sayısı ve süre", "80 soru, 180 dakika", "80 soru, 180 dakika"],
            ["Puanlama", "Her doğru 1,25 puan; yanlış doğruyu götürmez", "Her doğru 1,25 puan; yanlış doğruyu götürmez"],
            ["Harf düzeyi", "A–E arası düzey belgede yazar", "Belgede harf düzeyi yazmaz, yalnız puan yazar"],
            ["Alan ayrımı", "Yok; genel akademik İngilizce", "Sağlık, Fen ve Sosyal Bilimler olarak üç alan"],
            ["Diyalog ve yakın anlam", "Var (5 diyalog + 4 restatement)", "Yok"],
            ["Çeviri ve okuma ağırlığı", "Çeviri 6, dil bilgisi 10, okuma 20 soru", "Çeviri 12, dil bilgisi 14, okuma 15 soru"],
            ["Geçerlilik", "Akademik + kamu dil tazminatı ve kurum sınavları", "Ağırlıklı olarak akademik ve lisansüstü başvurular"],
            ["Yapılma sıklığı", "Yılda 2 YDS + 10’dan fazla e-YDS oturumu", "Yılda 2 kâğıt YÖKDİL + e-YÖKDİL oturumları"],
          ],
          caption: "Kurumların güncel kabul şartları ve oturum sayıları için her zaman ÖSYM’nin o yılki başvuru kılavuzunu kontrol et.",
        },
      ],
    },
    {
      id: "gecerlilik",
      title: "Yüksek lisans, doktora, doçentlik, TUS ve memuriyet için hangisi geçerli?",
      blocks: [
        {
          kind: "p",
          text: "En sık yapılan hata, puanı aldıktan sonra başvurulan kurumun o sınavı kabul etmediğini fark etmektir. Özellikle kamu dil tazminatı ve bazı bakanlık alımlarında YÖKDİL yerine YDS istenir.",
        },
        {
          kind: "table",
          head: ["Başvuru türü", "YDS / e-YDS", "YÖKDİL / e-YÖKDİL", "Dikkat edilecek not"],
          rows: [
            ["Yüksek lisans", "Geçerli", "Çoğu üniversitede geçerli", "Bazı üniversiteler kendi taban puanını belirler."],
            ["Doktora ve sanatta yeterlilik", "Geçerli", "Geçerli (YÖK asgari 55)", "Enstitü senatoları 55’in üzerinde puan isteyebilir."],
            ["Doçentlik", "Geçerli", "Geçerli (kendi alanında)", "Güncel ÜAK başvuru koşullarını mutlaka kontrol et."],
            ["TUS / DUS", "Geçerli", "Geçerli (taban 50)", "Genellikle 50 puan (40 doğru) yeterlidir; alan uyumu kolaylık sağlar."],
            ["Öğretim görevlisi / Ar. Gör.", "Geçerli", "Çoğu ilanda geçerli", "İlan metninde yalnızca YDS şartı olup olmadığına bak."],
            ["KPSS ve kamu dil tazminatı", "Geçerli", "Geçerli değil", "Dil tazminatı ve dışişleri/uzmanlık alımlarında YDS aranır."],
          ],
          caption: "Bu tablo genel kuralı özetler; başvuru öncesinde ilgili kurumun ve ÖSYM’nin güncel kılavuzu esastır.",
        },
      ],
    },
    {
      id: "zorluk-farki",
      title: "YÖKDİL neden birçok adaya daha kolay gelir?",
      blocks: [
        {
          kind: "p",
          text: "Zorluk farkı soru köklerinin puanından değil, bölüm dağılımından ve kelime evreninden gelir. YÖKDİL’de kendi alanının (örneğin Sağlık’ta klinik ve epidemiyoloji metinleri) kavramlarıyla karşılaşırsın. Ayrıca günlük konuşma kalıplarını yoklayan diyalog ve ince yeniden yazım isteyen restatement soruları çıkmaz.",
        },
        { kind: "examTable" },
        {
          kind: "p",
          text: "Öte yandan YÖKDİL’de çeviri 12 soruyla tek başına 15 puan taşır. Türkçeden İngilizceye ve İngilizceden Türkçeye çeviride özne, yüklem, zaman ve olumsuzluk kontrolü iyi olan adaylar ciddi avantaj yakalar. Dil bilgisi ve bağlaçlar da 14 soruyla YDS’den ağırdır. Yine de hedeflediğin kurum YDS şartı koşuyorsa vakit kaybetmeden doğrudan YDS’ye çalışmak gerekir.",
        },
      ],
    },
    {
      id: "e-yds-farki",
      title: "e-YDS mi YÖKDİL mi?",
      blocks: [
        {
          kind: "p",
          text: "e-YDS, kâğıt YDS’nin birebir bilgisayarlı hâlidir; soru sayısı (80), süresi (180 dakika) ve puanlaması aynıdır. Yılda 10’dan fazla kez yapıldığı için bir sınavda takılan aday aylar beklemeden tekrar girebilir, ancak başvuru kontenjanı sınırlıdır ve hızlı dolar.",
        },
        {
          kind: "p",
          text: "YÖKDİL yılda 2 kez kâğıt üzerinde (ayrıca e-YÖKDİL oturumlarıyla) yapılır ve puanı akademide işini görüyorsa çoğu aday için ilk hedef olarak daha ulaşılabilirdir. Hangi sınava girersen gir, bilgisayar ekranında süre yönetimine alışmak için [ücretsiz online deneme](/deneme) çözmek ve [YDS hazırlık döngüsünü](/yds-hazirlik) kurmak en hızlı yoldur.",
        },
      ],
    },
    {
      id: "karar-adimi",
      title: "Seçmeden önce seviyeni ölç",
      blocks: [
        {
          kind: "p",
          text: "Okuma metinlerinde mi yoksa çeviri ve bağlaçlarda mı daha rahat olduğunu tahmin ederek değil, kısa bir teşhisle görebilirsin. Bölüm bazlı tablon hem hangi sınava daha yakın olduğunu hem de ilk günden hangi konuya çalışman gerektiğini netleştirir.",
        },
        {
          kind: "cta",
          text: "40 soruluk ücretsiz seviye testiyle okuma, çeviri ve bağlaç dengeni gör.",
          href: "/teshis",
          label: "Ücretsiz seviye testi →",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "YDS mi YÖKDİL mi daha kolay?",
      answer:
        "Birçok adaya YÖKDİL daha kolay gelir. Soru sayısı (80) ve süre (180 dk) aynı olsa da YÖKDİL’de diyalog ve anlamca yakın cümle sorusu yoktur, çeviri 12 soruya çıkar ve metinler seçtiğin tek bir akademik alandan gelir. Yine de temel dil bilgisi ve bağlaç mantığı iki sınavda da ortaktır.",
    },
    {
      question: "Doktora ve doçentlik için YDS mi YÖKDİL mi geçerli?",
      answer:
        "YÖK yönetmeliğine göre doktora ve sanatta yeterlilikte hem YDS hem YÖKDİL geçerlidir; genel asgari taban puan 55’tir (44 doğru). Doçentlik başvurularında da alanına uygun YÖKDİL puanı kabul edilir. Ancak üniversite senatoları daha yüksek puan isteyebileceği için başvuru ilanını mutlaka kontrol et.",
    },
    {
      question: "TUS için YDS mi YÖKDİL mi daha avantajlı?",
      answer:
        "TUS’ta genellikle 50 puan (40 doğru) yeterlidir ve hem YDS hem YÖKDİL geçerlidir. Tıp öğrencileri ve hekimler metin diline zaten aşina olduğu için YÖKDİL Sağlık çoğu zaman daha hızlı sonuca götürür; çeviri sorularının 12 adet olması da ciddi bir avantaj sağlar.",
    },
    {
      question: "Kamu dil tazminatı için YÖKDİL geçerli mi?",
      answer:
        "Hayır. Kamu personelinin yabancı dil tazminatı ve KPSS A grubu dahil pek çok bakanlık kadrosunda YÖKDİL geçerli değildir; bu başvurular için YDS veya e-YDS puanı istenir. Akademik kadro hedeflemiyorsan doğrudan YDS’ye hazırlanman gerekir.",
    },
    {
      question: "e-YDS ile YÖKDİL arasındaki fark nedir?",
      answer:
        "e-YDS bilgisayar ortamında yapılır, genel akademik İngilizce ölçer ve kamu dahil tüm YDS geçerliliklerine sahiptir; yılda 10’dan fazla oturumu vardır ama kontenjanı sınırlıdır. YÖKDİL ise Fen, Sağlık ve Sosyal alanlarında yapılır, daha fazla çeviri sorusu içerir ve esas olarak akademik başvurularda kullanılır.",
    },
  ],
  sources: ["osym"],
  related: [
    { label: "YÖKDİL Sağlık hazırlık", href: "/yokdil-saglik" },
    { label: "YDS ve YÖKDİL puan hesaplama", href: "/yds-puan-hesaplama" },
    { label: "YDS ve YÖKDİL hazırlık", href: "/yds-hazirlik" },
    { label: "YDS’de 70, 80, 90 nasıl alınır?", href: "/yds-70-80-90-nasil-alinir" },
    { label: "Ücretsiz online deneme", href: "/deneme" },
    { label: "YDS ve YÖKDİL taktikleri", href: "/yds-taktikleri" },
  ],
};
