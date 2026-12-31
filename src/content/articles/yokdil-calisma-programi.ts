import type { Article } from "./types";

export const yokdilCalismaProgrami: Article = {
  path: "/yokdil-calisma-programi",
  eyebrow: "YÖKDİL · Çalışma Programı",
  title: "YÖKDİL çalışma programı:",
  accent: "Sağlık, Fen ve Sosyal için 4, 8 ve 12 haftalık plan.",
  metaTitle: "YÖKDİL Çalışma Programı (Sağlık, Fen, Sosyal · 4, 8 ve 12 Haftalık + PDF)",
  description:
    "YÖKDİL’in 12 çeviri, 14 dil bilgisi ve 15 okuma ağırlığına göre 4, 8 ve 12 haftalık YÖKDİL çalışma programı. 55, 65 ve 70 puan hedefleri için günlük rutin ve ücretsiz kelime PDF’i.",
  lead:
    "YÖKDİL’de diyalog ve anlamca yakın cümle soruları yoktur; yerine çeviri 12, dil bilgisi 14, cümle tamamlama 11, cloze 10 ve okuduğunu anlama 15 soruya çıkar. Her doğru 1,25 puan getirir ve yanlış doğruyu götürmez ([ÖSYM](#kaynak-osym)). Bu yüzden YÖKDİL’e hazırlanırken YDS şablonunu birebir kopyalamak yerine çeviri tekniğine, bağlaçlara ve kendi alan kelimelerine (Sağlık, Fen veya Sosyal) daha erken odaklanmalısın. Hedef puanının kaç doğru ettiğini [puan hesaplama aracında](/yds-puan-hesaplama), sınav gününü [2027 takviminde](/yds-yokdil-takvimi) görebilir; iki sınav arasında kararsızsan [YDS mi YÖKDİL mi karşılaştırmasına](/yds-mi-yokdil-mi) bakabilirsin.",
  sections: [
    {
      id: "hedef-ve-sure",
      title: "55, 65 ve 70+ hedefi için hangi YÖKDİL programı?",
      blocks: [
        {
          kind: "p",
          text: "YÖKDİL’i çoğu aday doktora/yüksek lisans (55 puan = 44 doğru), doçentlik (65 puan = 52 doğru) veya TUS/akademik kadro (70+ puan = 56+ doğru) için alır. Aşağıdaki tablodan hedefine ve kalan sürene göre planını seç.",
        },
        {
          kind: "table",
          head: ["Hedef puan", "Gereken doğru", "Önerilen süre", "Günlük süre", "YÖKDİL’de ilk odak"],
          rows: [
            ["55 puan (Doktora / YL)", "44 / 80 doğru", "4 hafta", "60 dk", "12 çeviri + 14 dil bilgisi + 11 cümle tamamlama + temel alan kelimeleri"],
            ["65 puan (Doçentlik)", "52 / 80 doğru", "8 hafta", "45–60 dk", "Bağlaç/edat keskinliği + cloze + 1–2 okuma parçasından tam isabet"],
            ["70+ puan (TUS / Akademik)", "56+ / 80 doğru", "12 hafta", "45–60 dk", "Tüm çeviri/cümle tamamlama + alan odaklı okuma hızı ve çeldirici analizi"],
          ],
          caption: "Süreler başlangıç seviyesi 40–50 bandı için geçerlidir; gerçek başlangıcını tahmin etmek yerine 40 soruluk testle ölç.",
        },
      ],
    },
    {
      id: "yokdil-agirliklari",
      title: "YÖKDİL programı YDS programından nerede ayrılır?",
      blocks: [
        {
          kind: "p",
          text: "YÖKDİL kitapçığında okuma dışındaki 5 bölüm toplam 47 soru (58,75 puan) eder. Bu demek oluyor ki 55 puan eşiğinin tamamı ve 65 puan eşiğinin büyük bölümü uzun paragraflara dalmadan toplanabilir. YDS odaklı genel bir plan arıyorsan [YDS çalışma programı](/yds-calisma-programi) sayfasına geçebilirsin.",
        },
        {
          kind: "table",
          head: ["YÖKDİL bölümü", "Soru sayısı", "Puan değeri", "Programdaki rolü"],
          rows: [
            ["Dil bilgisi ve bağlaçlar", "14 soru", "17,50 puan", "İlk 4 haftanın omurgası; en hızlı net artışı"],
            ["Çeviri (EN↔TR)", "12 soru", "15,00 puan", "Özne-yüklem eşleştirerek 10+ doğru hedeflenir"],
            ["Cümle tamamlama", "11 soru", "13,75 puan", "Bağlaç yönü ve zamir referansı ile çözülür"],
            ["Paragrafta boşluk (cloze)", "10 soru", "12,50 puan", "Bağlam içi kelime ve edat bilgisi"],
            ["Okuduğunu anlama", "15 soru", "18,75 puan", "65 ve 70+ hedefinde belirleyici fark alanı"],
            ["Kelime + Paragraf tamamlama + Akışı bozan", "18 soru", "22,50 puan", "Sınavın son çeyreğinde hız ve eleme disiplini"],
          ],
          caption: "YÖKDİL’de diyalog (YDS’de 5 soru) ve anlamca yakın cümle (YDS’de 4 soru) bölümleri yoktur.",
        },
      ],
    },
    {
      id: "haftalik-yokdil-plani",
      title: "12 haftalık YÖKDİL çalışma programı (Hafta hafta)",
      blocks: [
        {
          kind: "p",
          text: "Çalışmayı hafta sonuna yığmak yerine haftanın günlerine yaymak kalıcı hatırlamayı belirgin biçimde artırır ([Cepeda ve ark., 2006](#kaynak-cepeda-2006)). Konu metnini tekrar tekrar okumak yerine kendini sınamak ve yanlışlarını aralıklı çözmek en verimli yöntemlerdendir ([Dunlosky ve ark., 2013](#kaynak-dunlosky-2013)). 4 haftalık bir plan yapıyorsan 5–6. ve 11–12. haftalardaki çeviri, bağlaç ve deneme adımlarını öne çek; 8 haftalık planda ilk iki bloğu birer haftada tamamla.",
        },
        {
          kind: "table",
          head: ["Hafta", "Kelime & alan odağı", "Dil bilgisi & bağlaç", "YÖKDİL soru odağı", "Deneme & kontrol"],
          rows: [
            ["1–2", "Çekirdek akademik fiiller (increase, indicate, prevent)", "Özne-yüklem, zamanlar, edilgen yapı", "Kısa cümle çözümleme ve temel dil bilgisi", "Seviye testiyle başlangıç kayıp tablosu"],
            ["3–4", "Kendi alanının (Sağlık/Fen/Sosyal) ilk 100 kelimesi", "Zıtlık ve sebep-sonuç bağlaçları", "14’lük dil bilgisi bloğu + kısa çeviri", "İlk 2 haftanın yanlışlarını tekrar çöz"],
            ["5–6", "Fiil-edat ve sıfat-edat kalıpları", "Koşul/amaç bağlaçları ve relative clauses", "12’lik çeviri (EN↔TR) + 11’lik cümle tamamlama", "1. tam YÖKDİL denemesi (süre ölçümü)"],
            ["7–8", "Alan terimleri + kapsam sözcükleri (only, rarely, may)", "Kısaltmalar ve zaman uyumu kontrolleri", "Cloze test (10 soru) + çeviride hızlanma", "2. tam deneme; en zayıf 2 bölümü öne al"],
            ["9–10", "Yanlış defterindeki kelimelerin aralıklı tekrarı", "Zamir referansı ve anlam yönü", "15’lik okuma + paragraf tamamlama + akışı bozan", "Haftada 1 süreli tam deneme"],
            ["11–12", "Yalnızca kaçan yüksek frekanslı kelimeler", "Yeni konu yok; eleme refleksi", "En çok puan kaçan 2 bölüm + 180 dk prova", "Haftada 1–2 tam deneme ve son tekrar"],
          ],
          caption: "Üstteki 'Programı PDF kaydet / yazdır' butonuyla bu tabloyu doğrudan PDF olarak saklayabilirsin.",
        },
      ],
    },
    {
      id: "alan-farki",
      title: "Sağlık, Fen ve Sosyal Bilimler için alan ayarı",
      blocks: [
        {
          kind: "p",
          text: "Akademik metinlerin ortak çekirdek kelime grubu tüm alanlarda tekrar eder ([Coxhead, 2000](#kaynak-coxhead-2000)). Kelime bilgisi tek seferde ezberlemekle değil, farklı cümle bağlamlarında tekrar karşılaştıkça yerleşir ([Webb, 2007](#kaynak-webb-2007)). Haftalık iskeleti koruyup 3. haftadan itibaren yalnızca kendi alanının rehberine geç:",
        },
        {
          kind: "list",
          items: [
            "**Sağlık Bilimleri:** Semptom, tedavi, risk faktörü ve epidemiyoloji fiilleri ön plandadır. Alan kelimeleri ve strateji için [YÖKDİL Sağlık hazırlık](/yokdil-saglik) rehberine bak.",
            "**Fen Bilimleri:** Deneysel süreç, ölçüm, enerji ve malzeme odaklı kavramlar öne çıkar. Alan odağı için [YÖKDİL Fen hazırlık](/yokdil-fen) sayfasını kullan.",
            "**Sosyal Bilimler:** Tarihsel süreç, kurumlar, toplum ve araştırma argümanları ağırlıktadır. Örnek kelime kümeleri için [YÖKDİL Sosyal hazırlık](/yokdil-sosyal) rehberine geç.",
          ],
        },
      ],
    },
    {
      id: "gunluk-yokdil-rutini",
      title: "Çalışan akademisyen ve lisansüstü adayları için günlük 50 dk rutin",
      blocks: [
        {
          kind: "p",
          text: "Yoğun klinik, laboratuvar veya ders temposunda her gün 2–3 saatlik programlar çoğu zaman ilk ay kopar. Sürdürülebilir günlük akış dört kısa bloktan oluşur:",
        },
        {
          kind: "steps",
          items: [
            {
              title: "10 dk · Çekirdek + alan kelimesi",
              body: "Günde 10 kelimeyi Türkçe karşılığıyla değil, örnek cümlesi ve aldığı edatla birlikte gör. Başlangıç seti için üstteki ücretsiz Essential 100 PDF’ini kullanabilirsin.",
            },
            {
              title: "15 dk · Çeviri veya bağlaç bloğu",
              body: "Bir gün 8 çeviri sorusunda ana fiil-özne eşleştir; ertesi gün 12 dil bilgisi/bağlaç sorusu çöz. YÖKDİL’de bu iki blok toplam 26 soru (32,5 puan) getirir.",
            },
            {
              title: "15 dk · Çeldirici analizi",
              body: "Yanlış işaretlediğin şıkta hangi tuzağa düştüğünü işaretle: zaman uyumu mu, zamir referansı mı, aşırı genelleme mi? Adımlar [çeldirici tespit rehberinde](/blog/yds-yokdil-celdirici-nasil-tespit-edilir).",
            },
            {
              title: "10 dk · Önceki yanlışların tekrarı",
              body: "3, 7 ve 21 gün önceki yanlışlarını yeniden çöz. Bu kısa blok, çalıştığın kelimelerin sınav sabahına taşınmasını sağlar.",
            },
          ],
        },
        {
          kind: "p",
          text: "Gerçek 180 dakikalık süreni ve bölüm dağılımını görmek için [ücretsiz online deneme](/deneme) sayfasından tam sınav provası yapabilirsin.",
        },
        {
          kind: "cta",
          text: "40 soruluk ücretsiz seviye testiyle bugün hangi YÖKDİL bölümünde puan kaybettiğini gör ve planını ona göre kur.",
          href: "/teshis",
          label: "Ücretsiz seviye testi →",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "YÖKDİL 55 almak için günde kaç saat ve kaç hafta çalışılmalı?",
      answer:
        "44 doğru (55 puan) için temel okuma aşinalığı olan bir adayda günde 50–60 dakikalık düzenli çalışmayla 4–6 hafta yeterlidir. Bu sürede uzun konu videoları yerine 12 çeviri, 14 dil bilgisi ve 11 cümle tamamlama sorusuna odaklanmak en hızlı puan artışını getirir.",
    },
    {
      question: "YÖKDİL 65 (doçentlik) için 2 ay yeterli mi?",
      answer:
        "Başlangıç puanın 45–55 bandındaysa 8 haftalık (2 ay) düzenli bir programla 65 puana (52 doğru) ulaşmak gerçekçidir. Doçentlik hedefinde bağlaç ve çeviride hata payını düşürüp okuduğunu anlama bölümünden düzenli net eklemek belirleyicidir.",
    },
    {
      question: "YÖKDİL Sağlık, Fen ve Sosyal çalışma programları farklı mı?",
      answer:
        "Haftalık programın iskeleti ve soru tipi ağırlıkları üç alanda da aynıdır. Fark 3. haftadan itibaren çalışılan alan kelimelerinde ve okuma pasajlarının konusunda başlar; bu yüzden Sağlık, Fen ve Sosyal adayları temel fiil çekirdeğinin yanına kendi alan kelimelerini eklemelidir.",
    },
    {
      question: "1 ayda YÖKDİL kazanılır mı?",
      answer:
        "Temel cümle yapısını ve temel zamanları okuyabiliyorsan 1 ayda 55 puan eşiğini geçmek mümkündür. Sıfır temelle 1 ayda 65–70+ hedeflemek gerçekçi değildir. 4 haftalık yoğun planda haftada en az 1 tam deneme ve detaylı çeldirici analizi yapılmalıdır.",
    },
    {
      question: "YÖKDİL çalışma programı PDF olarak indirilebilir mi?",
      answer:
        "Evet. Sayfanın üst kısmındaki 'Programı PDF kaydet / yazdır' butonuyla 4, 8 ve 12 haftalık YÖKDİL programını doğrudan PDF olarak kaydedebilir, aynı kutudan Outklas Essential 100 akademik kelime PDF rehberini ücretsiz indirebilirsin.",
    },
  ],
  sources: ["osym", "cepeda-2006", "dunlosky-2013", "webb-2007", "coxhead-2000"],
  related: [
    { label: "YÖKDİL Sağlık hazırlık", href: "/yokdil-saglik" },
    { label: "YÖKDİL Fen hazırlık", href: "/yokdil-fen" },
    { label: "YÖKDİL Sosyal hazırlık", href: "/yokdil-sosyal" },
    { label: "2027 YDS ve YÖKDİL takvimi", href: "/yds-yokdil-takvimi" },
    { label: "YDS çalışma programı", href: "/yds-calisma-programi" },
    { label: "YDS ve YÖKDİL puan hesaplama", href: "/yds-puan-hesaplama" },
  ],
};
