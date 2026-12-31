import type { Article } from "./types";

export const ydsCalismaProgrami: Article = {
  path: "/yds-calisma-programi",
  eyebrow: "YDS · YÖKDİL · Çalışma Programı",
  title: "YDS ve YÖKDİL çalışma programı:",
  accent: "4, 8 ve 12 haftalık uygulanabilir plan.",
  metaTitle: "YDS ve YÖKDİL Çalışma Programı (4, 8 ve 12 Haftalık + Ücretsiz PDF)",
  description:
    "Seviyene ve kalan sürene göre 4, 8 ve 12 haftalık YDS ve YÖKDİL çalışma programı. Günlük rutin tablosu, ücretsiz kelime PDF’i ve seviye testiyle kişisel planını kur.",
  lead:
    "YDS ve YÖKDİL’in ikisi de 80 soru ve 180 dakikadır; her doğru 1,25 puan getirir ve yanlış doğruyu götürmez ([ÖSYM](#kaynak-osym)). İyi bir çalışma programı herkese aynı listeyi ezberletmez; bugünkü puanına, hedefine (55, 65, 70 veya 80+) ve kalan haftana göre her gün en çok puan getirecek bölüme odaklanır. Hedefinin kaç doğru ettiğini [puan hesaplama aracında](/yds-puan-hesaplama) görebilir, temelin sıfıra yakınsa [sıfırdan ilk 12 hafta rehberine](/yds-sifirdan-hazirlik) geçebilirsin.",
  sections: [
    {
      id: "program-secimi",
      title: "Kalan süreye ve seviyene göre hangi program?",
      blocks: [
        {
          kind: "p",
          text: "Sınavına kalan süre ile başlangıç bandın birbirini dengeler. Aşağıdaki tablodan bugün sana uyan süreyi seç; ardından aynı sayfadaki haftalık plana ve günlük 50–60 dakikalık rutine geç.",
        },
        {
          kind: "table",
          head: ["Program süresi", "Başlangıç bandı", "Gerçekçi hedef", "Günlük süre", "Ana öncelik"],
          rows: [
            ["4 hafta (1 ay)", "45–55 puan", "55–65 puan", "60–90 dk", "Çeviri, bağlaç, yüksek frekanslı kelime ve haftada 1 tam deneme"],
            ["8 hafta", "40–55 puan", "65–70 puan", "45–60 dk", "Dil bilgisi-bağlaç oturtma, cümle tamamlama ve düzenli deneme analizi"],
            ["12 hafta", "30–50 puan", "70–80+ puan", "45–60 dk", "Cümle iskeleti (1–4. hafta) + çeviri/cloze (5–8) + okuma/hız (9–12)"],
          ],
          caption: "Süreler düzenli günlük çalışma varsayar; başlangıç seviyeni tahmin etmek yerine 40 soruluk testle ölç.",
        },
      ],
    },
    {
      id: "haftalik-plan",
      title: "12 haftalık YDS ve YÖKDİL çalışma programı (Hafta hafta)",
      blocks: [
        {
          kind: "p",
          text: "Aynı saati hafta sonu tek oturuma yığmak yerine haftanın günlerine yaymak çok daha kalıcı öğrenme sağlar ([Cepeda ve ark., 2006](#kaynak-cepeda-2006)). Pasif tekrar okumak yerine kendini sınamak ve aralıklı çalışmak en yüksek getirili tekniklerdendir ([Dunlosky ve ark., 2013](#kaynak-dunlosky-2013)). 4 haftalık bir plan yapıyorsan son iki satırı öne çekip her hafta bir deneme ekle; 8 haftalık planda ise ilk iki satırı birer haftada geç.",
        },
        {
          kind: "table",
          head: ["Hafta", "Kelime & bağlaç", "Yapı & dil bilgisi", "Soru tipi odağı", "Deneme & tekrar"],
          rows: [
            ["1–2", "Günlük 10 akademik fiil + zıtlık/sebep bağlaçları", "Özne-yüklem bulma, zamanlar ve pasif yapı", "Kısa cümle çözümleme ve temel dil bilgisi", "Tam deneme yok; teşhisle başlangıç ölçümü"],
            ["3–4", "Fiil-edat kalıpları (result in, rely on, lead to)", "Relative/noun clauses ve kısaltmalar", "Dil bilgisi ve kısa cümle tamamlama", "İlk 2 haftanın yanlışlarını yeniden çöz"],
            ["5–6", "Koşul ve amaç bağlaçları (unless, so that, despite)", "Modals ve zaman uyumu kontrolleri", "Çeviri (EN↔TR) ve cümle tamamlama", "1. tam deneme + bölüm kayıp tablosu"],
            ["7–8", "Alan kelimeleri (Sağlık, Fen veya Sosyal)", "Karşılaştırma ve kapsam sözcükleri (only, most, may)", "Paragrafta boşluk (cloze) ve çeviri hızlandırma", "2. tam deneme; en zayıf 2 bölümü öne al"],
            ["9–10", "Yanlış yaptığın kelimelerin aralıklı tekrarı", "Zaman ve zamir referans takibi", "Okuduğunu anlama, paragraf tamamlama ve anlam bütünlüğü", "Haftada 1 süreli tam deneme"],
            ["11–12", "Yalnızca eksik kalan yüksek frekanslı kelimeler", "Yeni konu yok; hız ve süre disiplini", "Sadece en çok puan kaçırdığın 2 soru tipi", "Haftada 1–2 tam deneme ve 180 dk prova"],
          ],
          caption: "Bu sayfayı yukarıdaki 'Programı PDF kaydet / yazdır' butonuyla doğrudan PDF olarak saklayabilirsin.",
        },
      ],
    },
    {
      id: "gunluk-rutin",
      title: "Çalışanlar için günde 50–60 dakikalık rutin",
      blocks: [
        {
          kind: "p",
          text: "Yoğun iş veya akademik tempoda her gün 3 saat ayırmak çoğu zaman ikinci haftada çöker. Sürdürülebilir ve puan getiren günlük akış şu dört bloktan oluşur:",
        },
        {
          kind: "steps",
          items: [
            {
              title: "10 dk · Bağlam içinde kelime",
              body: "Uzun listeleri baştan sona ezberleme. Araştırmalar kelimelerin farklı cümlelerde tekrar görüldükçe yerleştiğini gösteriyor ([Webb, 2007](#kaynak-webb-2007)). Günde 10 kelimeyi örnek cümlesi ve aldığı edatla çalış.",
            },
            {
              title: "15 dk · En çok puan kaybettiren bölüm",
              body: "O gün iyi olduğun bölüme dokunma. Zayıf olduğun tek bir bölümden (örneğin YÖKDİL’de çeviri, YDS’de okuma veya bağlaç) 10–15 soru çöz.",
            },
            {
              title: "15 dk · Çeldirici analizi",
              body: "Doğru cevabı okuyup geçme; yanlış işaretlediğin şık seni neden çekti? Dilbilgisel, sözdizimsel ya da anlamsal tuzağı ayırmak için [çeldirici tespit rehberindeki](/blog/yds-yokdil-celdirici-nasil-tespit-edilir) yöntemi kullan.",
            },
            {
              title: "10 dk · Önceki yanlışların tekrarı",
              body: "3, 7 ve 21 gün önce yanlış yaptığın kelime, bağlaç veya soruları yeniden çöz. Unutma eğrisini bu 10 dakika kırar.",
            },
          ],
        },
      ],
    },
    {
      id: "kitap-pdf-vs-adaptif",
      title: "YDS çalışma kitabı ve PDF arıyorsan: Statik liste neden yetmez?",
      blocks: [
        {
          kind: "p",
          text: "İyi hazırlanmış bir kelime PDF’i (örneğin yukarıdaki Essential 100 rehberi) ve temiz bir haftalık program başlangıçta çok iş görür. Ancak 600 sayfalık kalın bir çalışma kitabı ya da rastgele indirilmiş PDF deneme arşivi, senin hangi bölümde takıldığını ölçmez. Aynı 100 saatlik videoyu veya herkes için aynı programı takip etmenin neden tıkanıklık yarattığını [100 saatlik video izleme devri yazımızda](/blog/yds-yokdil-100-saatlik-video-devri-neden-kapandi) anlattık.",
        },
        {
          kind: "p",
          text: "YÖKDİL’e hazırlanıyorsan temel iskelet aynıdır; ancak soru ağırlıkları farklı olduğu için ayrı hazırladığımız [YÖKDİL çalışma programı](/yokdil-calisma-programi) sayfasını kullanman daha verimlidir. Kalan haftanı hesaplamak için [2027 YDS ve YÖKDİL takvimi](/yds-yokdil-takvimi) sayfasına bakabilir, alan kelimeleri için [YÖKDİL Sağlık](/yokdil-saglik), [YÖKDİL Fen](/yokdil-fen) ve [YÖKDİL Sosyal](/yokdil-sosyal) rehberlerine geçebilirsin.",
        },
      ],
    },
    {
      id: "kisisel-program",
      title: "Hazır şablon yerine kendi açığına göre plan kur",
      blocks: [
        {
          kind: "p",
          text: "Şablonlar iyi bir başlangıçtır ama hangi bölümün sana en ucuz puanı getireceğini kendi verin söyler. Önce seviye testini çöz, ardından [ücretsiz online deneme](/deneme) ile 180 dakikalık gerçek süreni kontrol et.",
        },
        {
          kind: "cta",
          text: "40 soruluk ücretsiz seviye testiyle en çok puan kaybettiğin bölümleri gör ve günlük planını ona göre başlat.",
          href: "/teshis",
          label: "Ücretsiz seviye testi →",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "YDS ve YÖKDİL’e kaç ay çalışılmalı?",
      answer:
        "Başlangıç seviyene ve hedef puanına göre değişir. 45–55 bandından 55–65’e çıkmak için düzenli 1–2 ay yeterliyken, 70+ hedefinde genellikle 2–3 ay gerekir. Temelin sıfıra yakınsa 6–9 ay planlamak daha gerçekçidir. Ay sayısından çok, günde hangi açığa düzenli çalıştığın sonucu belirler.",
    },
    {
      question: "Günde kaç saat çalışarak YDS’den 70 alınır?",
      answer:
        "Haftada bir gün 5–6 saat yüklenmek yerine her gün 45–60 dakika düzenli çalışmak daha kalıcı sonuç verir. Günlük rutini 10 dk bağlam içi kelime, 15 dk en zayıf bölüm sorusu, 15 dk çeldirici analizi ve 10 dk önceki yanlışların tekrarı şeklinde bölmek sürdürülebilirliği artırır.",
    },
    {
      question: "1 ayda YDS veya YÖKDİL kazanılır mı?",
      answer:
        "Temel okuma ve cümle yapısı bilgin varsa 1 ayda 50–65 bandını geçmek mümkündür. Ancak sıfırdan 1 ayda 70+ almak gerçekçi değildir. 4 haftalık yoğun planda uzun konu videolarını bırakıp çeviri, bağlaçlar, sık çıkan kelimeler ve haftalık tam deneme analizine odaklanman gerekir.",
    },
    {
      question: "YDS çalışma programı PDF olarak indirilebilir mi?",
      answer:
        "Evet. Bu sayfanın üst kısmındaki 'Programı PDF kaydet / yazdır' butonuyla 4, 8 ve 12 haftalık tabloyu doğrudan PDF olarak saklayabilirsin. Aynı kutudan Outklas Essential 100 akademik kelime PDF rehberini de ücretsiz indirebilirsin.",
    },
    {
      question: "YÖKDİL çalışma programı YDS programından farklı mı?",
      answer:
        "İskelet aynıdır, ağırlıklar farklıdır. YÖKDİL’de diyalog ve anlamca yakın cümle yoktur; çeviri 12, dil bilgisi 14 ve okuma 15 sorudur. YÖKDİL’e özel 4, 8 ve 12 haftalık plan için [YÖKDİL çalışma programı](/yokdil-calisma-programi) sayfamıza bakabilirsin.",
    },
  ],
  sources: ["osym", "cepeda-2006", "dunlosky-2013", "webb-2007"],
  related: [
    { label: "YDS ve YÖKDİL hazırlık", href: "/yds-hazirlik" },
    { label: "YDS’ye sıfırdan hazırlık", href: "/yds-sifirdan-hazirlik" },
    { label: "YDS’de 70, 80, 90 nasıl alınır?", href: "/yds-70-80-90-nasil-alinir" },
    { label: "YDS ve YÖKDİL puan hesaplama", href: "/yds-puan-hesaplama" },
    { label: "YÖKDİL Sağlık hazırlık", href: "/yokdil-saglik" },
    { label: "Ücretsiz online deneme", href: "/deneme" },
  ],
};
