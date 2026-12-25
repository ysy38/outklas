import type { Article } from "./types";

export const yokdilSosyal: Article = {
  path: "/yokdil-sosyal",
  eyebrow: "YÖKDİL Sosyal · Hazırlık ve Program",
  title: "YÖKDİL Sosyal Bilimler hazırlık:",
  accent: "çıkmış soru analizi, kelimeler ve çalışma programı.",
  metaTitle: "YÖKDİL Sosyal Hazırlık: Çıkmış Soru Analizi, Kelimeler ve Program",
  description:
    "YÖKDİL Sosyal Bilimler çıkmış sorulara nasıl ulaşılır, en sık çıkan sosyal bilimler kelimeleri nelerdir ve 4–12 haftalık çalışma programı nasıl kurulur? 55 ve 70 puan hedefi için net rehber.",
  lead:
    "YÖKDİL Sosyal Bilimler 80 soru ve 180 dakikadır; her doğru 1,25 puan getirir ve yanlış doğruyu götürmez ([ÖSYM](#kaynak-osym)). Doktora ve doçentlik tabanı olan 55 puan için 44 doğru, 70 puan için 56 doğru gerekir ([puan hesaplama](/yds-puan-hesaplama)). Sosyal metinlerde soyut kavramlar, zıtlık bağlaçları ve uzun okuma paragrafları öne çıktığı için bağlaç mantığı, çeviri (12 soru) ve çıkarım okuma pratiği puanı en hızlı taşıyan eksendir.",
  sections: [
    {
      id: "cikmis-sorular",
      title: "YÖKDİL Sosyal çıkmış soruları nereden bulunur ve nasıl çözülür?",
      blocks: [
        {
          kind: "p",
          text: "Forumlarda ve eski PDF sitelerinde dolaşan taranmış dosyalarda sık sık eksik sayfa, kaymış şık ya da hatalı cevap anahtarı çıkar. Yayımlanan geçmiş sınav kitapçıklarına en güvenilir kaynak doğrudan [ÖSYM resmî sitesi](https://www.osym.gov.tr/) üzerinden erişmektir. Telif kuralları gereği ÖSYM sorularını sitemizde kopyalayıp barındırmıyoruz; bunun yerine çözdüğün her kitapçıktan en yüksek verimi nasıl çıkaracağını gösteriyoruz.",
        },
        {
          kind: "steps",
          items: [
            {
              title: "Tek oturuşta süreli çöz ve bölüm kaybını yaz",
              body: "Çıkmış bir kitapçığı 180 dakika süre tutarak çöz. Yalnızca toplam doğru sayısına bakma; özellikle çeviri, bağlaç ve paragraf sorularındaki kayıplarını ayrı ayrı kaydet.",
            },
            {
              title: "Yanlışını 3 katmana göre etiketle",
              body: "Cevap anahtarına baktıktan sonra her hatanı dilbilgisel, sözdizimsel ya da anlamsal olarak sınıflandır. İki şık arasında kalma sebebini görmek için [çeldirici tespit yöntemini](/blog/yds-yokdil-celdirici-nasil-tespit-edilir) uygula.",
            },
            {
              title: "Soyut kavramları ve bağlaç yönünü cümleyle sakla",
              body: "Sosyal metinlerde geçen vurgu fiillerini ve zıtlık bağlaçlarını tek kelime hâlinde ezberleme; yazarın tutumunu ve cümle içi zıtlığı gösteren örnek bağlamıyla kaydet.",
            },
          ],
        },
      ],
    },
    {
      id: "soru-dagilimi",
      title: "YÖKDİL Sosyal soru dağılımı ve 55 / 70 puan hesabı",
      blocks: [
        {
          kind: "p",
          text: "YÖKDİL’in üç alanı (Sosyal, Sağlık, Fen) aynı soru dağılımını kullanır; değişen yalnızca metinlerin konusudur. 12 çeviri sorusu tek başına 15 puan eder; bu yüzden [çeviri rehberi](/rehber/translation), [dil bilgisi rehberi](/rehber/grammar) ve [okuma rehberi](/rehber/reading) YÖKDİL Sosyal adayının en büyük puan deposudur.",
        },
        {
          kind: "table",
          head: ["Bölüm", "Soru sayısı", "Puan değeri", "Öncelik notu"],
          rows: [
            ["Kelime bilgisi", "6", "7,5", "Soyut isim, tutum fiili ve akademik zarflara odaklan"],
            ["Dil bilgisi", "14", "17,5", "Zıtlık/neden-sonuç bağlaçları, edat ve kısaltmalar"],
            ["Paragrafta boşluk doldurma", "10", "12,5", "Argüman akışı ve bağlaç uyumu"],
            ["Cümle tamamlama", "11", "13,75", "Karşıtlık yönü ve özne-zamir takibi"],
            ["Çeviri (EN↔TR)", "12", "15", "En hızlı net artıran bölüm; özne grubu ve yan cümle sınırı"],
            ["Okuduğunu anlama", "15", "18,75", "Yazarın tutumu ve aşırı genelleme çeldiricilerine dikkat"],
            ["Paragraf tamamlama", "6", "7,5", "Tarihsel veya kavramsal geçiş ipuçları"],
            ["Anlam bütünlüğünü bozan cümle", "6", "7,5", "Konu odağından sapan cümleyi ayır"],
            ["Toplam", "80", "100", "55 puan = 44 doğru · 70 puan = 56 doğru"],
          ],
        },
      ],
    },
    {
      id: "sosyal-kelimeleri",
      title: "YÖKDİL Sosyal Bilimler’de en sık çıkan kelime ve eşdizimlilik kümeleri",
      blocks: [
        {
          kind: "p",
          text: "Tarih, sosyoloji, ekonomi, hukuk ve psikoloji metinlerinde yazarlar iddialarını belirli fiiller, soyut kavramlar ve karşılaştırma kalıplarıyla kurar. Araştırmalar kelimelerin düz listelerden değil, bağlam içinde tekrar görüldükçe kalıcılaştığını gösteriyor ([Webb, 2007](#kaynak-webb-2007)). Aşağıdaki kümeleri [akademik kelime rehberiyle](/rehber/vocabulary) birlikte cümle içinde çalış:",
        },
        {
          kind: "table",
          head: ["Tema", "Sık çıkan kelimeler ve kalıplar"],
          rows: [
            ["Tarih, toplum ve kültür", "emerge, prevail, assimilate, heritage, shift, stem from"],
            ["Ekonomi ve yönetim", "allocate, disparity, recession, implement, enact, comply with"],
            ["Sosyoloji ve psikoloji", "perception, ambiguity, profound, inevitable, foster, undermine"],
            ["Akademik tartışma ve vurgu", "assert, refute, contend, predominantly, albeit, in contrast to"],
          ],
          caption: "Kelimeyi tek Türkçe karşılığıyla değil, aldığı edat (stem from, comply with, in contrast to) ve olumlu/olumsuz tonuyla öğren.",
        },
      ],
    },
    {
      id: "calisma-programi",
      title: "4, 8 ve 12 haftalık YÖKDİL Sosyal çalışma programı",
      blocks: [
        {
          kind: "p",
          text: "1 ayda YÖKDİL Sosyal kazanılıp kazanılamayacağı bugünkü puanına bağlıdır. 45–55 bandındaysan 4 haftalık yoğun bir odaklanma 55–65 barajını aşmanı sağlar; daha düşük bir temelden geliyorsan 8–12 hafta gerekir. Hafta sonuna yığılan uzun oturumlar yerine her gün düzenli tekrar çok daha kalıcıdır ([Cepeda ve ark., 2006](#kaynak-cepeda-2006)). Genişletilmiş plan ve PDF seçenekleri [YDS ve YÖKDİL çalışma programı](/yds-calisma-programi) sayfasında.",
        },
        {
          kind: "table",
          head: ["Süre", "Kim için uygun?", "Günlük odak", "Haftalık denge"],
          rows: [
            ["4 hafta (1 ay)", "45–55 bandında olup 55–65 hedefleyenler", "60–90 dk: 12 çeviri/dil bilgisi + 15 sosyal kelimesi + 1 kısa pasaj", "Haftada 1 tam deneme ve detaylı yanlış analizi"],
            ["8 hafta", "40–50 bandından 55–70 hedefleyenler", "45–60 dk: zıtlık bağlaçları + bağlam içi kelime + cümle tamamlama", "İlk 3 hafta konu/soru, sonraki 5 hafta haftada 1 deneme"],
            ["12 hafta", "Temeli zayıf olup 70+ hedefleyenler", "45–60 dk: cümle iskeleti (1–4. hafta) + çeviri/cloze (5–8) + okuma/hız (9–12)", "Son 4 haftada haftada 1–2 süreli tam deneme"],
          ],
          caption: "Sınav yaklaştıkça güçlü olduğun bölümü azaltıp puan kaybının en yüksek olduğu bölüme kaydır.",
        },
      ],
    },
    {
      id: "ucretsiz-basla",
      title: "YÖKDİL Sosyal için nereden başla?",
      blocks: [
        {
          kind: "p",
          text: "Programı tahminle kurmak yerine önce hangi bölümde kaç puan kaybettiğini ölç; ardından [ücretsiz online deneme](/deneme) ile 180 dakikalık gerçek sınav temposunu dene. Hangi sınava girmen gerektiğinden emin değilsen [YDS mi YÖKDİL mi karşılaştırmasına](/yds-mi-yokdil-mi), diğer alanlara hazırlanıyorsan [YÖKDİL Sağlık](/yokdil-saglik) veya [YÖKDİL Fen](/yokdil-fen) rehberlerine geçebilirsin.",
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
      question: "YÖKDİL Sosyal çıkmış soruları nereden bulabilirim?",
      answer:
        "Yayımlanan geçmiş YÖKDİL Sosyal kitapçıklarına en güvenilir kaynak olarak doğrudan ÖSYM’nin resmî internet sitesinden (osym.gov.tr) ulaşabilirsin. Üçüncü parti PDF sitelerindeki eski taranmış dosyalarda eksik sayfa veya hatalı cevap anahtarı olabildiği için her zaman resmî kitapçığı kullanman gerekir.",
    },
    {
      question: "1 ayda YÖKDİL Sosyal kazanılır mı?",
      answer:
        "Temel İngilizce okuma alışkanlığın varsa ve 45–55 bandındaysan 1 aylık disiplinli çalışmayla 55–65 barajını aşmak mümkündür. Bu sürede uzun ders videoları yerine çeviri (12 soru), zıtlık ve neden-sonuç bağlaçları (dil bilgisi 14 soru) ile sık çıkan sosyal kelimelere odaklanman gerekir.",
    },
    {
      question: "YÖKDİL Sosyal Bilimler’de en çok hangi kelimeler çıkar?",
      answer:
        "Tarih ve kültür (emerge, prevail, assimilate, heritage), ekonomi ve yönetim (allocate, disparity, recession, implement), sosyoloji-psikoloji (perception, ambiguity, profound, undermine) ve akademik tartışma (assert, refute, contend, albeit) kavramları sık çıkar. Kelimeleri ton ve edat yapısıyla birlikte cümle içinde öğrenmek gerekir.",
    },
    {
      question: "YÖKDİL Sosyal’den 55 ve 70 almak için kaç doğru gerekir?",
      answer:
        "80 soruluk sınavda yanlış doğruyu götürmez ve her doğru 1,25 puandır. Doktora ve doçentlik tabanı olan 55 puan için 44 doğru, 65 puan için 52 doğru, 70 puan için ise 56 doğru yapman gerekir. Ayrıntılı hesap ve hedef analizi için puan hesaplama aracını kullanabilirsin.",
    },
    {
      question: "YÖKDİL Sosyal’de en çok hangi soru tiplerine ağırlık verilmeli?",
      answer:
        "En yüksek puan getirisi okuduğunu anlama (15 soru), dil bilgisi-bağlaçlar (14 soru), çeviri (12 soru) ve cümle tamamlama (11 soru) bölümlerindedir. Sosyal metinlerde uzun yan cümleler ve zıtlık geçişleri sık kullanıldığı için bağlaç ve çeviri pratiği toplam 65 puanlık çekirdeği doğrudan taşır.",
    },
  ],
  sources: ["osym", "webb-2007", "cepeda-2006"],
  related: [
    { label: "YDS ve YÖKDİL çalışma programı", href: "/yds-calisma-programi" },
    { label: "YDS mi YÖKDİL mi?", href: "/yds-mi-yokdil-mi" },
    { label: "YÖKDİL Sağlık hazırlık", href: "/yokdil-saglik" },
    { label: "YÖKDİL Fen hazırlık", href: "/yokdil-fen" },
    { label: "YDS ve YÖKDİL puan hesaplama", href: "/yds-puan-hesaplama" },
    { label: "Ücretsiz online deneme", href: "/deneme" },
  ],
};
