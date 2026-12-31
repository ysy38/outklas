export type TopicLink = { href: string; label: string; note: string };

/** Hub links shown on rehber, guide, method and exam pages. */
export const topicLinks: TopicLink[] = [
  { href: "/yds-hazirlik", label: "YDS ve YÖKDİL hazırlık", note: "Nereden başlanır, 5 adımlık çalışma döngüsü" },
  { href: "/yds-calisma-programi", label: "YDS ve YÖKDİL çalışma programı", note: "4, 8 ve 12 haftalık plan, günlük rutin ve ücretsiz kelime PDF’i" },
  { href: "/yokdil-calisma-programi", label: "YÖKDİL çalışma programı", note: "Sağlık, Fen, Sosyal için 4–12 haftalık plan ve 55/65/70 hedefleri" },
  { href: "/yds-yokdil-takvimi", label: "2027 YDS ve YÖKDİL sınav takvimi", note: "e-YDS, YDS, YÖKDİL başvuru tarihleri ve canlı geri sayım" },
  { href: "/yds-taktikleri", label: "YDS ve YÖKDİL taktikleri", note: "Üç kontrol, yaygın taktiklerin sınırı, 180 dakika planı" },
  { href: "/yds-sifirdan-hazirlik", label: "YDS’ye sıfırdan hazırlık", note: "Üç cümlelik yer tespiti, ilk 100 saat, 12 hafta" },
  { href: "/yds-70-80-90-nasil-alinir", label: "YDS’de 70, 80, 90", note: "Okuma tavanı, 56/64/72 doğru, band band bütçe" },
  { href: "/yds-mi-yokdil-mi", label: "YDS mi YÖKDİL mi?", note: "Zorluk farkı, soru dağılımı, doktora, TUS ve dil tazminatı geçerliliği" },
  { href: "/yokdil-saglik", label: "YÖKDİL Sağlık hazırlık", note: "Çıkmış soru analizi, sık çıkan sağlık kelimeleri ve 4–12 haftalık program" },
  { href: "/yokdil-fen", label: "YÖKDİL Fen hazırlık", note: "Çıkmış soru analizi, sık çıkan fen-mühendislik kelimeleri ve 4–12 haftalık program" },
  { href: "/yokdil-sosyal", label: "YÖKDİL Sosyal hazırlık", note: "Çıkmış soru analizi, sık çıkan sosyal bilimler kelimeleri ve 4–12 haftalık program" },
  { href: "/blog/yds-yokdil-100-saatlik-video-devri-neden-kapandi", label: "100 saatlik video izleme devri", note: "Bloom 2 Sigma adaptif modeli ve çeldirici analizi" },
  { href: "/blog/yds-yokdil-celdirici-nasil-tespit-edilir", label: "İki şık arasında kalma ve çeldirici tespiti", note: "3 katmanlı çeldirici analizi ve şık eleme taktikleri" },
  { href: "/yds-puan-hesaplama", label: "YDS ve YÖKDİL puan hesaplama", note: "55, 65, 70, 80, 90 kaç net, hangi seviye ve TOEFL eşdeğeri" },
];
