import type { Article } from "./types";

export const yokdilFen: Article = {
  path: "/yokdil-fen",
  eyebrow: "YÖKDİL Fen · Hazırlık ve Program",
  title: "YÖKDİL Fen Bilimleri hazırlık:",
  accent: "çıkmış soru analizi, kelimeler ve çalışma programı.",
  metaTitle: "YÖKDİL Fen Hazırlık: Çıkmış Soru Analizi, Kelimeler ve Program",
  description:
    "YÖKDİL Fen Bilimleri çıkmış sorulara nasıl ulaşılır, en sık çıkan fen-mühendislik kelimeleri nelerdir ve 4–12 haftalık çalışma programı nasıl kurulur? 55 ve 70 puan hedefi için net rehber.",
  lead:
    "YÖKDİL Fen Bilimleri 80 soru ve 180 dakikadır; her doğru 1,25 puan getirir ve yanlış doğruyu götürmez ([ÖSYM](#kaynak-osym)). Doktora ve doçentlik tabanı olan 55 puan için 44 doğru, 70 puan için 56 doğru gerekir ([puan hesaplama](/yds-puan-hesaplama)). Sınavda en büyük ağırlığı çeviri (12 soru), dil bilgisi (14 soru) ve okuma parçaları (15 soru) taşır; bu yüzden genel İngilizce çalışmak yerine doğrudan fen ve mühendislik metinlerine, bağlaçlara ve çeviri yapısına odaklanmak süreci ciddi biçimde kısaltır.",
  sections: [
    {
      id: "cikmis-sorular",
      title: "YÖKDİL Fen çıkmış soruları nereden bulunur ve nasıl çözülür?",
      blocks: [
        {
          kind: "p",
          text: "Forumlarda ve paylaşım sitelerinde dolaşan eski taranmış PDF dosyalarında sık sık eksik sayfa, kaymış şık ya da hatalı cevap anahtarı çıkar. Yayımlanan geçmiş sınav kitapçıklarına en güvenilir kaynak doğrudan [ÖSYM resmî sitesi](https://www.osym.gov.tr/) üzerinden erişmektir. Telif kuralları gereği ÖSYM sorularını sitemizde kopyalayıp barındırmıyoruz; bunun yerine çözdüğün her kitapçıktan en yüksek verimi nasıl çıkaracağını gösteriyoruz.",
        },
        {
          kind: "steps",
          items: [
            {
              title: "Tek oturuşta süreli çöz ve bölüm kaybını yaz",
              body: "Çıkmış bir kitapçığı 180 dakika süre tutarak çöz. Yalnızca toplam doğru sayısına bakma; hangi bölümde (çeviri, bağlaç, okuma) kaç yanlış yaptığını ayrı ayrı not et.",
            },
            {
              title: "Yanlışını 3 katmana göre etiketle",
              body: "Cevap anahtarına baktıktan sonra her hatanı dilbilgisel, sözdizimsel ya da anlamsal olarak ayır. İki şık arasında kalma sebebini görmek için [çeldirici tespit yöntemini](/blog/yds-yokdil-celdirici-nasil-tespit-edilir) uygula.",
            },
            {
              title: "Geçen fiilleri ve edatları cümleyle kaydet",
              body: "Sorularda karşılaştığın deney, süreç ve neden-sonuç fiillerini tek başına listeleme; çıktığı cümlenin bağlamıyla kaydet ve birkaç gün sonra tekrar kontrol et.",
            },
          ],
        },
      ],
    },
    {
      id: "soru-dagilimi",
      title: "YÖKDİL Fen soru dağılımı ve 55 / 70 puan hesabı",
      blocks: [
        {
          kind: "p",
          text: "YÖKDİL’in üç alanı (Fen, Sağlık, Sosyal) aynı soru dağılımını kullanır; değişen yalnızca metinlerin konusudur. 12 çeviri sorusu tek başına 15 puan eder; bu yüzden [çeviri rehberi](/rehber/translation), [dil bilgisi rehberi](/rehber/grammar) ve [okuma rehberi](/rehber/reading) YÖKDİL Fen adayının asıl puan deposudur.",
        },
        {
          kind: "table",
          head: ["Bölüm", "Soru sayısı", "Puan değeri", "Öncelik notu"],
          rows: [
            ["Kelime bilgisi", "6", "7,5", "Deney, ölçüm ve doğa süreci fiillerine odaklan"],
            ["Dil bilgisi", "14", "17,5", "Bağlaç, edat, pasif yapılar ve kısaltmalar"],
            ["Paragrafta boşluk doldurma", "10", "12,5", "Hem teknik bağlam kelimesi hem bağlaç akışı"],
            ["Cümle tamamlama", "11", "13,75", "Neden-sonuç, zıtlık ve referans zamiri takibi"],
            ["Çeviri (EN↔TR)", "12", "15", "En hızlı net artıran bölüm; ana fiil ve özne kilidi"],
            ["Okuduğunu anlama", "15", "18,75", "Kesinlik ifadelerine (all, never, only) ve veri yönüne dikkat"],
            ["Paragraf tamamlama", "6", "7,5", "Önceki ve sonraki cümlenin konu bağı"],
            ["Anlam bütünlüğünü bozan cümle", "6", "7,5", "Alt başlık veya zaman kayması yapan cümleyi yakala"],
            ["Toplam", "80", "100", "55 puan = 44 doğru · 70 puan = 56 doğru"],
          ],
        },
      ],
    },
    {
      id: "fen-kelimeleri",
      title: "YÖKDİL Fen Bilimleri’nde en sık çıkan kelime ve eşdizimlilik kümeleri",
      blocks: [
        {
          kind: "p",
          text: "Doğa bilimleri, kimya, fizik ve mühendislik metinlerinde aynı süreç fiilleri ve ölçü sıfatları tekrar tekrar karşımıza çıkar. Araştırmalar kelimelerin düz listelerden değil, farklı cümlelerde tekrar görüldükçe kalıcılaştığını gösteriyor ([Webb, 2007](#kaynak-webb-2007)). Aşağıdaki kümeleri [akademik kelime rehberiyle](/rehber/vocabulary) birlikte cümle içinde çalış:",
        },
        {
          kind: "table",
          head: ["Tema", "Sık çıkan kelimeler ve kalıplar"],
          rows: [
            ["Doğa olayları ve ekoloji", "deplete, emit, erode, abundant, scarce, withstand"],
            ["Deney ve ölçüm", "conduct, yield, fluctuate, verify, account for, derive from"],
            ["Fiziksel ve kimyasal süreç", "trigger, accelerate, dissolve, convert into, expose to, interact with"],
            ["Mühendislik ve teknoloji", "utilize, enhance, feasible, durable, rely on, susceptible to"],
          ],
          caption: "Kelimeyi tek Türkçe karşılığıyla değil, aldığı edat (derive from, expose to, convert into) ve süreç yönüyle öğren.",
        },
      ],
    },
    {
      id: "calisma-programi",
      title: "4, 8 ve 12 haftalık YÖKDİL Fen çalışma programı",
      blocks: [
        {
          kind: "p",
          text: "1 ayda YÖKDİL Fen kazanılıp kazanılamayacağı bugünkü seviyene bağlıdır. 45–55 bandındaysan 4 haftalık yoğun bir odaklanma 55–65 eşiğini geçmeni sağlar; temelin daha zayıfsa 8–12 haftalık plan gerekir. Hafta sonuna yığılan uzun oturumlar yerine her gün düzenli tekrar çok daha etkilidir ([Cepeda ve ark., 2006](#kaynak-cepeda-2006)). Genişletilmiş plan ve PDF seçenekleri [YDS ve YÖKDİL çalışma programı](/yds-calisma-programi) sayfasında.",
        },
        {
          kind: "table",
          head: ["Süre", "Kim için uygun?", "Günlük odak", "Haftalık denge"],
          rows: [
            ["4 hafta (1 ay)", "45–55 bandında olup 55–65 hedefleyenler", "60–90 dk: 12 çeviri/dil bilgisi + 15 fen kelimesi + 1 kısa pasaj", "Haftada 1 tam deneme ve detaylı yanlış analizi"],
            ["8 hafta", "40–50 bandından 55–70 hedefleyenler", "45–60 dk: bağlaç ve pasif yapı + bağlam içi kelime + cümle tamamlama", "İlk 3 hafta konu/soru, sonraki 5 hafta haftada 1 deneme"],
            ["12 hafta", "Temeli zayıf olup 70+ hedefleyenler", "45–60 dk: cümle iskeleti (1–4. hafta) + çeviri/cloze (5–8) + okuma/hız (9–12)", "Son 4 haftada haftada 1–2 süreli tam deneme"],
          ],
          caption: "Sınav yaklaştıkça güçlü olduğun bölümü azaltıp puan kaybının en yüksek olduğu bölüme kaydır.",
        },
      ],
    },
    {
      id: "ucretsiz-basla",
      title: "YÖKDİL Fen için nereden başla?",
      blocks: [
        {
          kind: "p",
          text: "Programı tahminle kurmak yerine önce hangi bölümde kaç puan kaybettiğini ölç; ardından [ücretsiz online deneme](/deneme) ile 180 dakikalık gerçek sınav temposunu dene. Hangi sınava girmen gerektiğinden emin değilsen [YDS mi YÖKDİL mi karşılaştırmasına](/yds-mi-yokdil-mi), diğer alanlara hazırlanıyorsan [YÖKDİL Sağlık](/yokdil-saglik) veya [YÖKDİL Sosyal](/yokdil-sosyal) rehberlerine geçebilirsin.",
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
      question: "YÖKDİL Fen çıkmış soruları nereden bulabilirim?",
      answer:
        "Yayımlanan geçmiş YÖKDİL Fen kitapçıklarına en güvenilir kaynak olarak doğrudan ÖSYM’nin resmî internet sitesinden (osym.gov.tr) ulaşabilirsin. Üçüncü parti PDF sitelerindeki eski taranmış dosyalarda eksik sayfa veya hatalı cevap anahtarı çıkabildiği için her zaman resmî kitapçığı kullanman gerekir.",
    },
    {
      question: "1 ayda YÖKDİL Fen kazanılır mı?",
      answer:
        "Temel İngilizce okuma alışkanlığın varsa ve 45–55 bandındaysan 1 aylık disiplinli çalışmayla 55–65 barajını aşmak mümkündür. Bu sürede uzun konu videolarında vakit kaybetmeden çeviri (12 soru), bağlaç ve pasif yapılar (dil bilgisi 14 soru) ile sık çıkan fen kelimelerine odaklanman gerekir.",
    },
    {
      question: "YÖKDİL Fen Bilimleri’nde en çok hangi kelimeler çıkar?",
      answer:
        "Doğa olayları ve ekoloji (deplete, emit, erode, abundant), deney ve ölçüm (conduct, yield, fluctuate, verify), fiziksel-kimyasal süreç (trigger, accelerate, dissolve, interact with) ve mühendislik (utilize, enhance, feasible, durable) fiil ve sıfatları yüksek sıklıkla çıkar. Kelimeleri edat ve cümle bağlamıyla öğrenmek kalıcılığı artırır.",
    },
    {
      question: "YÖKDİL Fen’den 55 ve 70 almak için kaç doğru gerekir?",
      answer:
        "80 soruluk sınavda yanlış doğruyu götürmez ve her doğru 1,25 puandır. Doktora ve doçentlik tabanı olan 55 puan için 44 doğru, 65 puan için 52 doğru, 70 puan için ise 56 doğru yapman gerekir. Ayrıntılı hesap ve hedef analizi için puan hesaplama aracını kullanabilirsin.",
    },
    {
      question: "YÖKDİL Fen’e çalışırken hangi bölümlere öncelik verilmeli?",
      answer:
        "En yüksek puan getirisi okuduğunu anlama (15 soru), dil bilgisi-bağlaçlar (14 soru), çeviri (12 soru) ve cümle tamamlama (11 soru) bölümlerindedir. Özellikle pasif yapılı teknik cümlelerde özne ve ana fiili bulma alışkanlığı, çeviri ve okuma netlerini en hızlı yükselten beceridir.",
    },
  ],
  sources: ["osym", "webb-2007", "cepeda-2006"],
  related: [
    { label: "YDS ve YÖKDİL çalışma programı", href: "/yds-calisma-programi" },
    { label: "YDS mi YÖKDİL mi?", href: "/yds-mi-yokdil-mi" },
    { label: "YÖKDİL Sağlık hazırlık", href: "/yokdil-saglik" },
    { label: "YÖKDİL Sosyal hazırlık", href: "/yokdil-sosyal" },
    { label: "YDS ve YÖKDİL puan hesaplama", href: "/yds-puan-hesaplama" },
    { label: "Ücretsiz online deneme", href: "/deneme" },
  ],
};
