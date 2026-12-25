import type { Article } from "./types";

export const yokdilSaglik: Article = {
  path: "/yokdil-saglik",
  eyebrow: "YÖKDİL Sağlık · Hazırlık ve Program",
  title: "YÖKDİL Sağlık hazırlık:",
  accent: "çıkmış soru analizi, kelimeler ve çalışma programı.",
  metaTitle: "YÖKDİL Sağlık Hazırlık: Çıkmış Soru Analizi, Kelimeler ve Program",
  description:
    "YÖKDİL Sağlık çıkmış sorulara nasıl ulaşılır, en sık çıkan tıp-sağlık kelimeleri nelerdir ve 4–12 haftalık çalışma programı nasıl kurulur? 55 ve 70 puan hedefi için net rehber.",
  lead:
    "YÖKDİL Sağlık 80 soru ve 180 dakikadır; her doğru 1,25 puan getirir ve yanlış doğruyu götürmez ([ÖSYM](#kaynak-osym)). Doktora ve doçentlik tabanı olan 55 puan için 44 doğru, 70 puan için 56 doğru gerekir ([puan hesaplama](/yds-puan-hesaplama)). Sınavda en büyük ağırlığı çeviri (12 soru), dil bilgisi (14 soru) ve okuma parçaları (15 soru) taşır; bu yüzden rastgele genel İngilizce çalışmak yerine doğrudan sağlık metinlerine, bağlaçlara ve çeviri yapısına odaklanmak süreyi yarı yarıya kısaltır.",
  sections: [
    {
      id: "cikmis-sorular",
      title: "YÖKDİL Sağlık çıkmış soruları nereden bulunur ve nasıl çözülür?",
      blocks: [
        {
          kind: "p",
          text: "Forumlarda ve eski paylaşım sitelerinde dolaşan taranmış PDF dosyalarında sık sık eksik sayfa, kaymış şık ya da hatalı cevap anahtarı çıkar. Yayımlanan geçmiş sınav kitapçıklarına en güvenli yol doğrudan [ÖSYM resmî sitesi](https://www.osym.gov.tr/) üzerinden erişmektir. Biz telif kuralları gereği ÖSYM sorularını sitemizde kopyalayıp barındırmıyoruz; bunun yerine o sorulardan en yüksek verimi nasıl çıkaracağını gösteriyoruz.",
        },
        {
          kind: "steps",
          items: [
            {
              title: "Önce süreli çöz ve bölüm kaybını yaz",
              body: "Çıkmış bir kitapçığı tek oturuşta 180 dakika süre tutarak çöz. Sadece toplam doğru sayısına bakma; hangi bölümde (çeviri, bağlaç, okuma) kaç yanlış yaptığını ayrı ayrı not et.",
            },
            {
              title: "Yanlışını 3 katmana göre etiketle",
              body: "Cevap anahtarına baktıktan sonra her hatanı dilbilgisel, sözdizimsel ya da anlamsal olarak sınıflandır. İki şık arasında kalma sebebini görmek için [çeldirici tespit yöntemini](/blog/yds-yokdil-celdirici-nasil-tespit-edilir) uygula.",
            },
            {
              title: "Geçen kelimeleri cümleyle tekrar et",
              body: "Sorularda karşılaştığın bilinmeyen fiilleri ve edatları tek başına listeleme; çıktığı cümlenin bağlamıyla kaydet ve birkaç gün sonra tekrar kontrol et.",
            },
          ],
        },
      ],
    },
    {
      id: "soru-dagilimi",
      title: "YÖKDİL Sağlık soru dağılımı ve 55 / 70 puan hesabı",
      blocks: [
        {
          kind: "p",
          text: "YÖKDİL’in üç alanı (Sağlık, Fen, Sosyal) aynı soru dağılımını kullanır; değişen yalnızca metinlerin konusudur. 12 çeviri sorusu tek başına 15 puan eder; bu yüzden [çeviri rehberi](/rehber/translation), [dil bilgisi rehberi](/rehber/grammar) ve [okuma rehberi](/rehber/reading) YÖKDİL Sağlık adayının asıl puan deposudur.",
        },
        {
          kind: "table",
          head: ["Bölüm", "Soru sayısı", "Puan değeri", "Öncelik notu"],
          rows: [
            ["Kelime bilgisi", "6", "7,5", "Fiil, zarf ve edat eşdizimliliklerine odaklan"],
            ["Dil bilgisi", "14", "17,5", "Bağlaç, edat, zaman uyumu ve kısaltmalar"],
            ["Paragrafta boşluk doldurma", "10", "12,5", "Hem kelime hem bağlaç-zaman akışı"],
            ["Cümle tamamlama", "11", "13,75", "Bağlaç yönü ve özne-zamir uyumu"],
            ["Çeviri (EN↔TR)", "12", "15", "En hızlı net artıran bölüm; ana fiil ve özne kilidi"],
            ["Okuduğunu anlama", "15", "18,75", "Soru kökündeki kesinlik ifadelerine (all, never, only) dikkat"],
            ["Paragraf tamamlama", "6", "7,5", "Referans zamiri ve konu geçişi takibi"],
            ["Anlam bütünlüğünü bozan cümle", "6", "7,5", "Odak kayması yapan cümleyi yakala"],
            ["Toplam", "80", "100", "55 puan = 44 doğru · 70 puan = 56 doğru"],
          ],
        },
      ],
    },
    {
      id: "saglik-kelimeleri",
      title: "YÖKDİL Sağlık’ta en sık çıkan kelime ve eşdizimlilik kümeleri",
      blocks: [
        {
          kind: "p",
          text: "Klinik ve biyomedikal makalelerde aynı çekirdek fiiller, sıfatlar ve kalıplar sürekli döner. Araştırmalar kelimelerin yalın listelerden değil, farklı cümlelerde tekrar tekrar görüldükçe kalıcılaştığını gösteriyor ([Webb, 2007](#kaynak-webb-2007)). Aşağıdaki kümeleri [akademik kelime rehberiyle](/rehber/vocabulary) birlikte cümle içinde çalış:",
        },
        {
          kind: "table",
          head: ["Tema", "Sık çıkan kelimeler ve kalıplar"],
          rows: [
            ["Semptom ve seyir", "alleviate, exacerbate, manifest, persistent, acute / chronic, susceptible to"],
            ["Tedavi ve müdahale", "administer, efficacy, adverse effects, regimen, mitigate, counteract"],
            ["Epidemiyoloji ve araştırma", "prevalence, incidence, outbreak, cohort, correlate with, attribute to"],
            ["Biyolojik süreç ve mekanizma", "impair, trigger, inhibit, secrete, vulnerable to, deficient in"],
          ],
          caption: "Kelimeyi tek Türkçe karşılığıyla değil, aldığı edat (susceptible to, deficient in, correlate with) ve olumlu/olumsuz anlam yönüyle öğren.",
        },
      ],
    },
    {
      id: "calisma-programi",
      title: "4, 8 ve 12 haftalık YÖKDİL Sağlık çalışma programı",
      blocks: [
        {
          kind: "p",
          text: "1 ayda YÖKDİL Sağlık kazanılıp kazanılamayacağı bugünkü puanına bağlıdır. Hâlihazırda 45–55 bandındaysan 4 haftalık yoğun bir odaklanma 55–65 barajını rahat geçirebilir; temelin daha zayıfsa 8–12 hafta gerekir. Hafta sonu tek oturuşta saatlerce çalışmak yerine her gün kısa ve düzenli tekrar yapmak çok daha kalıcı sonuç verir ([Cepeda ve ark., 2006](#kaynak-cepeda-2006)). Genişletilmiş plan ve PDF seçenekleri [YDS ve YÖKDİL çalışma programı](/yds-calisma-programi) sayfasında.",
        },
        {
          kind: "table",
          head: ["Süre", "Kim için uygun?", "Günlük odak", "Haftalık denge"],
          rows: [
            ["4 hafta (1 ay)", "45–55 bandında olup 55–65 hedefleyenler", "60–90 dk: 12 çeviri/dil bilgisi + 15 sağlık kelimesi + 1 kısa pasaj", "Haftada 1 tam deneme ve detaylı yanlış analizi"],
            ["8 hafta", "40–50 bandından 55–70 hedefleyenler", "45–60 dk: bağlaç ve zaman uyumu + bağlam içinde kelime + cümle tamamlama", "İlk 3 hafta konu/soru, sonraki 5 hafta haftada 1 deneme"],
            ["12 hafta", "Temeli zayıf olup 70+ hedefleyenler", "45–60 dk: cümle iskeleti (1–4. hafta) + çeviri/cloze (5–8) + okuma/hız (9–12)", "Son 4 haftada haftada 1–2 süreli tam deneme"],
          ],
          caption: "Sınav tarihin yaklaştıkça iyi olduğun bölümü azaltıp puan kaybının en yüksek olduğu bölüme kaydır.",
        },
      ],
    },
    {
      id: "ucretsiz-basla",
      title: "YÖKDİL Sağlık için nereden başla?",
      blocks: [
        {
          kind: "p",
          text: "Programı rastgele kurmak yerine önce hangi bölümde kaç puan kaybettiğini ölç. Ardından [ücretsiz online deneme](/deneme) ile 180 dakikalık gerçek sınav temposunu dene. Hangi sınava girmen gerektiğinden emin değilsen [YDS mi YÖKDİL mi karşılaştırmasına](/yds-mi-yokdil-mi), diğer alanlara hazırlanıyorsan [YÖKDİL Fen](/yokdil-fen) veya [YÖKDİL Sosyal](/yokdil-sosyal) rehberlerine göz atabilirsin.",
        },
        {
          kind: "cta",
          text: "Seviye testinde okuma, çeviri ve bağlaç açığını ölç; sonra 80 soruluk ücretsiz denemeyle kendini test et.",
          href: "/teshis",
          label: "Ücretsiz seviye testi →",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "YÖKDİL Sağlık çıkmış soruları nereden bulabilirim?",
      answer:
        "Yayımlanan geçmiş YÖKDİL Sağlık kitapçıklarına en güvenilir kaynak olarak doğrudan ÖSYM’nin resmî internet sitesinden (osym.gov.tr) ulaşabilirsin. Üçüncü parti PDF sitelerindeki eski taranmış dosyalarda eksik sayfa veya yanlış cevap anahtarı olabildiği için her zaman resmî kitapçığı kullanman gerekir.",
    },
    {
      question: "1 ayda YÖKDİL Sağlık kazanılır mı?",
      answer:
        "Temel İngilizce okuma alışkanlığın varsa ve 45–55 bandındaysan 1 aylık disiplinli çalışmayla 55–65 barajını aşmak mümkündür. Bu sürede konu anlatımı videolarında vakit kaybetmeden çeviri (12 soru), bağlaçlar (dil bilgisi 14 soru) ve sık çıkan sağlık kelimelerine odaklanman gerekir.",
    },
    {
      question: "YÖKDİL Sağlık’ta en çok hangi kelimeler çıkar?",
      answer:
        "Semptom ve hastalık seyri (alleviate, exacerbate, susceptible to), tedavi süreçleri (administer, efficacy, adverse effects), epidemiyoloji (prevalence, incidence, outbreak) ve biyolojik mekanizma (inhibit, impair, trigger) fiil ve sıfatları yüksek sıklıkla çıkar. Kelimeleri tek başına değil edat ve cümle bağlamıyla öğrenmek gerekir.",
    },
    {
      question: "YÖKDİL Sağlık’tan 55 ve 70 almak için kaç doğru gerekir?",
      answer:
        "80 soruluk sınavda yanlış doğruyu götürmez ve her doğru 1,25 puandır. Doktora ve doçentlik tabanı olan 55 puan için 44 doğru, 65 puan için 52 doğru, 70 puan için ise 56 doğru yapman gerekir. Ayrıntılı hesap için puan hesaplama aracını kullanabilirsin.",
    },
    {
      question: "YÖKDİL Sağlık’a çalışırken hangi bölümlere öncelik verilmeli?",
      answer:
        "En yüksek puan getirisi okuduğunu anlama (15 soru), dil bilgisi-bağlaçlar (14 soru), çeviri (12 soru) ve cümle tamamlama (11 soru) bölümlerindedir. Özellikle çeviri soruları kurallı çözüm tekniğiyle en hızlı net artışı sağlayan alandır; bu dört bölüm toplam 65 puana denk gelir.",
    },
  ],
  sources: ["osym", "webb-2007", "cepeda-2006"],
  related: [
    { label: "YDS mi YÖKDİL mi?", href: "/yds-mi-yokdil-mi" },
    { label: "YDS ve YÖKDİL puan hesaplama", href: "/yds-puan-hesaplama" },
    { label: "Ücretsiz online deneme", href: "/deneme" },
    { label: "Akademik kelime rehberi", href: "/rehber/vocabulary" },
    { label: "Çeviri rehberi", href: "/rehber/translation" },
    { label: "YDS ve YÖKDİL hazırlık", href: "/yds-hazirlik" },
  ],
};
