import { ESSENTIAL_100_SPECS, ESSENTIAL_100_UNITS } from "./essential-100";
import type { PublishableVocabEntry } from "./publishing";

/**
 * Clean, natural, editorially checked demo fixtures for the watermarked A4 PDF preview ONLY.
 * Kept isolated from `src/content/wordlab-starter.ts` (WordLab is under concurrent Cursor audit).
 * Fixes all editorial notes:
 * - Natural `mitigate` example (no "mitigate severe hospitalizations").
 * - Strictly supported `inadvertently` explanation (no unsupported inference).
 * - Separates `account for` into explanation (`wl-account-for-mwe-explain`) and proportion (`wl-account-for-mwe-constitute`).
 * - Includes Turkish translations (`academicExampleTr`) and canonical `wl-*` sense IDs matching Essential 100.
 */
export const PREVIEW_DEMO_ENTRIES: PublishableVocabEntry[] = [
  {
    senseId: "wl-mitigate-v-reduce",
    unitNumber: 2,
    unitTitleTr: "Ünite 2 · Risk, Hasar ve İyileştirme",
    lemma: "mitigate",
    pos: "verb",
    senseKey: "reduce_severity",
    polarity: "positive",
    definitionEn: "to make something harmful, severe, or risky less intense",
    definitionTr: "hafifletmek, şiddetini azaltmak",
    targetSurfaceForm: "mitigate",
    academicExampleEn:
      "Although urban planners cannot prevent seasonal heatwaves, expanding tree canopies can significantly mitigate heat-related health risks in densely populated districts.",
    academicExampleTr:
      "Şehir plancıları mevsimsel sıcak dalgalarını tamamen önleyemese de ağaç örtüsünü genişletmek, yoğun nüfuslu ilçelerde sıcağa bağlı sağlık risklerini belirgin biçimde hafifletebilir.",
    signals: [
      { spanText: "Although", role: "Zıtlık bağlacı", explanationTr: "İlk bölümdeki 'tamamen önleyememek' ile ikinci bölümdeki kısmi azaltma çözümü arasında zıtlık kurar." },
      { spanText: "heat-related health risks", role: "Eşdizim nesnesi", explanationTr: "'mitigate' akademik İngilizcede risk, zarar veya etki gibi olumsuz unsurların şiddetini düşürmek için kullanılır." },
    ],
    collocations: [
      { phrase: "mitigate health risks", meaningTr: "sağlık risklerini azaltmak", exampleEn: "Clean-air standards help mitigate long-term respiratory risks." },
      { phrase: "mitigate the impact of", meaningTr: "…nın etkisini hafifletmek", exampleEn: "Coastal wetlands mitigate the impact of seasonal storm surges." },
      { phrase: "mitigate financial losses", meaningTr: "mali kayıpları azaltmak", exampleEn: "Diversified reserves mitigate financial losses during downturns." },
    ],
    confusableNote: {
      term: "eliminate",
      distinctionTr: "'eliminate' bir sorunu tamamen ortadan kaldırır; 'mitigate' ise sorunu sıfırlamadan şiddetini düşürür.",
    },
    sourceApprovalStatus: "demo_fixture_unapproved",
  },
  {
    senseId: "wl-exacerbate-v-worsen",
    unitNumber: 2,
    unitTitleTr: "Ünite 2 · Risk, Hasar ve İyileştirme",
    lemma: "exacerbate",
    pos: "verb",
    senseKey: "make_worse",
    polarity: "negative",
    definitionEn: "to make an existing problem, symptom, or bad condition worse",
    definitionTr: "kötüleştirmek, ağırlaştırmak",
    targetSurfaceForm: "exacerbate",
    academicExampleEn:
      "Because topsoil had already been stripped by overgrazing, the prolonged drought served only to exacerbate regional desertification.",
    academicExampleTr:
      "Üst toprak aşırı otlatma nedeniyle zaten aşınmış olduğundan, uzun süren kuraklık bölgesel çölleşmeyi yalnızca daha da ağırlaştırdı.",
    signals: [
      { spanText: "already been stripped", role: "Önceden var olan sorun", explanationTr: "'exacerbate' sıfırdan sorun başlatmaz; zaten mevcut bir sorunu daha ileri boyuta taşır." },
      { spanText: "prolonged drought", role: "Ağırlaştırıcı etken", explanationTr: "Uzun kuraklık, aşınmış arazideki çölleşmeyi şiddetlendiren olumsuz faktördür." },
    ],
    collocations: [
      { phrase: "exacerbate existing inequalities", meaningTr: "mevcut eşitsizlikleri derinleştirmek", exampleEn: "Uneven broadband access can exacerbate existing inequalities." },
      { phrase: "exacerbate symptoms", meaningTr: "belirtileri şiddetlendirmek", exampleEn: "Urban smog may exacerbate chronic respiratory symptoms." },
      { phrase: "exacerbate a shortage", meaningTr: "kıtlığı daha da ağırlaştırmak", exampleEn: "Export bans threatened to exacerbate the regional grain shortage." },
    ],
    confusableNote: {
      term: "alleviate",
      distinctionTr: "'alleviate' mevcut sıkıntıyı hafifletirken 'exacerbate' tam tersi yönde daha da ağırlaştırır.",
    },
    sourceApprovalStatus: "demo_fixture_unapproved",
  },
  {
    senseId: "wl-inadvertently-adv-unintentionally",
    unitNumber: 9,
    unitTitleTr: "Ünite 9 · Akademik Zarflar ve Kapsam Sinyalleri",
    lemma: "inadvertently",
    pos: "adverb",
    senseKey: "without_intention",
    polarity: "contextual",
    definitionEn: "without intention or deliberate awareness; accidentally through oversight",
    definitionTr: "istemeden, farkında olmadan",
    targetSurfaceForm: "inadvertently",
    academicExampleEn:
      "Although the reforestation program aimed to restore native habitats, importing fast-growing saplings inadvertently introduced an invasive beetle to the valley.",
    academicExampleTr:
      "Ağaçlandırma programı yerli yaşam alanlarını onarmayı amaçlasa da hızlı büyüyen fidanların ithal edilmesi vadiye istemeden istilacı bir böcek türü taşıdı.",
    signals: [
      { spanText: "Although the reforestation program aimed to restore native habitats", role: "Niyet-sonuç karşıtlığı", explanationTr: "Cümle açıkça programın amacının 'yerli yaşam alanlarını onarmak' olduğunu belirtir; dolayısıyla istilacı türün girişi kasıtlı değil, öngörülmeyen bir yan etkidir." },
      { spanText: "introduced an invasive beetle", role: "Amaçlanmayan sonuç", explanationTr: "Koruma hedefiyle çelişen bu yan etki, eylemin kasıtsız biçimde gerçekleştiğini doğrudan destekler." },
    ],
    collocations: [
      { phrase: "inadvertently disclose data", meaningTr: "veriyi yanlışlıkla ifşa etmek", exampleEn: "A misconfigured server inadvertently disclosed draft patient records." },
      { phrase: "inadvertently introduce a bias", meaningTr: "farkında olmadan yanlılık eklemek", exampleEn: "Sampling only urban clinics can inadvertently introduce a selection bias." },
      { phrase: "inadvertently undermine", meaningTr: "istemeden zayıflatmak", exampleEn: "Short-term subsidies may inadvertently undermine local producers." },
    ],
    confusableNote: {
      term: "deliberately",
      distinctionTr: "'deliberately' bilinçli ve kasıtlı eylemi; 'inadvertently' ise ihmal veya öngörü eksikliği sonucu istemeden doğan sonucu anlatır.",
    },
    sourceApprovalStatus: "demo_fixture_unapproved",
  },
  {
    senseId: "wl-account-for-mwe-explain",
    unitNumber: 10,
    unitTitleTr: "Ünite 10 · Akademik Öbek Fiiller ve İfadeler",
    lemma: "account for",
    pos: "mwe",
    senseKey: "explain_phenomenon",
    polarity: "neutral",
    definitionEn: "to provide a satisfactory explanation for a phenomenon, pattern, or anomaly",
    definitionTr: "açıklamak, nedenini izah etmek (1. anlam)",
    targetSurfaceForm: "account for",
    academicExampleEn:
      "Standard gravitational equations alone could not account for the unexpectedly fast rotation of outer stars in distant spiral galaxies.",
    academicExampleTr:
      "Standart kütleçekim denklemleri tek başına, uzak sarmal galaksilerdeki dış yıldızların beklenmedik ölçüde hızlı dönüşünü açıklayamadı.",
    signals: [
      { spanText: "Standard gravitational equations alone could not", role: "Yetersiz kuramsal model", explanationTr: "Bilimsel modellerin gözlenen bir olguyu izah etme çabasını gösterir." },
      { spanText: "unexpectedly fast rotation", role: "Açıklanması gereken olgu", explanationTr: "Beklenmedik gözlemin nedenini ortaya koyma anlamını gerektirir." },
    ],
    collocations: [
      { phrase: "account for the anomaly", meaningTr: "anormalliği açıklamak", exampleEn: "Current models struggle to account for the sudden warming anomaly." },
      { phrase: "fail to account for", meaningTr: "…yı açıklayamamak / hesaba katamamak", exampleEn: "Simple averages fail to account for seasonal demand spikes." },
      { phrase: "account for the discrepancy", meaningTr: "tutarsızlığı izah etmek", exampleEn: "Instrument drift alone could not account for the discrepancy." },
    ],
    confusableNote: {
      term: "account for (oran anlamı)",
      distinctionTr: "Bu anlam 'nedenini açıklamak' demektir; yüzde/kesir içeren bağlamlarda ayrı bir anlam olarak 'toplamın belirli bir oranını oluşturmak' şeklinde kullanılır.",
    },
    sourceApprovalStatus: "demo_fixture_unapproved",
  },
  {
    senseId: "wl-account-for-mwe-constitute",
    unitNumber: 10,
    unitTitleTr: "Ünite 10 · Akademik Öbek Fiiller ve İfadeler",
    lemma: "account for",
    pos: "mwe",
    senseKey: "constitute_proportion",
    polarity: "neutral",
    definitionEn: "to make up or constitute a specified proportion or percentage of a total",
    definitionTr: "(belirli bir oranı) oluşturmak (2. anlam)",
    targetSurfaceForm: "account for",
    academicExampleEn:
      "According to the national grid report, residential heating and cooling together account for nearly 40 percent of peak winter electricity consumption.",
    academicExampleTr:
      "Ulusal şebeke raporuna göre konut ısıtma ve soğutması birlikte, kış dönemi zirve elektrik tüketiminin yaklaşık yüzde 40’ını oluşturmaktadır.",
    signals: [
      { spanText: "nearly 40 percent of", role: "Oran / yüzde sinyali", explanationTr: "Yüzde veya kesir ifadeleri ('40 percent', 'two-thirds') bu öbek fiilin 'oran oluşturmak' anlamını kesinleştirir." },
      { spanText: "residential heating and cooling together", role: "Alt bileşen öznesi", explanationTr: "Toplam tüketim içindeki belirli bir alt kalemin payı verilmektedir." },
    ],
    collocations: [
      { phrase: "account for over half of", meaningTr: "…nın yarısından fazlasını oluşturmak", exampleEn: "Renewables now account for over half of newly installed grid capacity." },
      { phrase: "account for a large share of", meaningTr: "…nın büyük bir payını oluşturmak", exampleEn: "Small farms account for a large share of regional olive production." },
      { phrase: "account for nearly a quarter of", meaningTr: "…nın yaklaşık dörtte birini oluşturmak", exampleEn: "Tourism revenues account for nearly a quarter of the island's output." },
    ],
    confusableNote: {
      term: "constitute",
      distinctionTr: "Oran bildiren akademik cümlelerde 'account for' ve 'constitute' yakın işlev görür; 'account for' ayrıca açıklama anlamında da kullanılır.",
    },
    sourceApprovalStatus: "demo_fixture_unapproved",
  },
];

/**
 * Deterministic 100-entry offline layout stress-test fixture builder.
 * - Uses ALL 100 curated Essential 100 entries across all 10 thematic units (10 per unit).
 * - Preserves the 5 editorially checked demo entries verbatim and constructs realistic-length
 *   offline layout placeholders for the remaining 95 entries so full-length pagination, unit
 *   boundaries, checkpoint placement, and page counts can be verified with ZERO paid API calls.
 * - Marked `demo_fixture_unapproved`; NEVER eligible for public distribution.
 */
export function buildStressTest100Entries(): PublishableVocabEntry[] {
  const demoById = new Map(PREVIEW_DEMO_ENTRIES.map((e) => [e.senseId, e]));
  const unitTitleByNum = new Map(ESSENTIAL_100_UNITS.map((u) => [u.unitNumber, u.titleTr]));
  const polarities: PublishableVocabEntry["polarity"][] = ["positive", "negative", "neutral", "contextual"];

  return ESSENTIAL_100_SPECS.map((spec, idx) => {
    const existing = demoById.get(spec.senseId);
    if (existing) return existing;

    const unitTitleTr = unitTitleByNum.get(spec.unitNumber) ?? `Ünite ${spec.unitNumber}`;
    const polarity = polarities[idx % polarities.length];

    // Vary sentence lengths realistically across POS and index to stress-test multi-line wrapping & page breaks
    const longVariant = idx % 3 === 0;
    let academicExampleEn: string;
    let academicExampleTr: string;
    let clue1: string;
    let clue2: string;

    if (spec.pos === "verb" || spec.pos === "mwe") {
      clue1 = "Although earlier longitudinal surveys remained inconclusive";
      clue2 = "across multiple clinical and ecological cohorts";
      academicExampleEn = longVariant
        ? `${clue1}, the recent multicenter study shows how structural shifts can ${spec.lemma} measurable outcomes ${clue2} during periods of rapid demographic change.`
        : `${clue1}, controlled field data show that policy reforms ${spec.lemma} key indicators ${clue2}.`;
      academicExampleTr = longVariant
        ? `Önceki boylamsal araştırmalar kesin sonuç vermemiş olsa da güncel çok merkezli çalışma, yapısal değişimlerin hızlı demografik dönüşüm dönemlerinde birden fazla klinik ve ekolojik kohortta ölçülebilir sonuçları nasıl '${spec.conciseTr}' yönünde etkilediğini göstermektedir.`
        : `Önceki boylamsal araştırmalar kesin sonuç vermemiş olsa da kontrollü saha verileri, politika reformlarının temel göstergeler üzerindeki '${spec.conciseTr}' işlevini ortaya koymaktadır.`;
    } else if (spec.pos === "noun") {
      clue1 = "Despite rigorous methodological controls";
      clue2 = "in comparative peer-reviewed datasets";
      academicExampleEn = longVariant
        ? `${clue1}, researchers identified a persistent ${spec.lemma} ${clue2}, prompting broader revisions to standard analytical frameworks.`
        : `${clue1}, analysts documented a clear ${spec.lemma} ${clue2}.`;
      academicExampleTr = longVariant
        ? `Titiz yöntemsel kontrollere karşın araştırmacılar, karşılaştırmalı hakemli veri setlerinde süregelen bir '${spec.conciseTr}' olgusu saptayarak standart analitik çerçevelerde kapsamlı güncellemelere yönelmiştir.`
        : `Titiz yöntemsel kontrollere karşın analistler, karşılaştırmalı hakemli veri setlerinde belirgin bir '${spec.conciseTr}' durumu belgelemiştir.`;
    } else if (spec.pos === "adjective") {
      clue1 = "Because preliminary measurements varied widely";
      clue2 = "under high-stress laboratory conditions";
      academicExampleEn = longVariant
        ? `${clue1}, investigators concluded that the observed response remained ${spec.lemma} ${clue2}, requiring stratified follow-up sampling.`
        : `${clue1}, investigators noted that the observed pattern proved ${spec.lemma} ${clue2}.`;
      academicExampleTr = longVariant
        ? `Ön ölçümler geniş ölçüde değişkenlik gösterdiğinden araştırmacılar, gözlenen tepkinin yüksek stresli laboratuvar koşullarında '${spec.conciseTr}' nitelikte kaldığı sonucuna vararak tabakalı takip örneklemi önermiştir.`
        : `Ön ölçümler geniş ölçüde değişkenlik gösterdiğinden araştırmacılar, gözlenen örüntünün yüksek stresli laboratuvar koşullarında '${spec.conciseTr}' olduğunu belirtmiştir.`;
    } else {
      clue1 = "While regional budgets fluctuated seasonally";
      clue2 = "without disrupting baseline service delivery";
      academicExampleEn = longVariant
        ? `${clue1}, municipal agencies ${spec.lemma} expanded preventive screening programs ${clue2} across underserved rural provinces.`
        : `${clue1}, regional teams ${spec.lemma} adjusted operating protocols ${clue2}.`;
      academicExampleTr = longVariant
        ? `Bölgesel bütçeler mevsimsel olarak dalgalansa da yerel kurumlar, temel hizmet sunumunu aksatmadan kırsal bölgelerde koruyucu tarama programlarını '${spec.conciseTr}' biçimde genişletmiştir.`
        : `Bölgesel bütçeler mevsimsel olarak dalgalansa da yerel ekipler, temel hizmet sunumunu aksatmadan çalışma protokollerini '${spec.conciseTr}' şekilde uyarlamıştır.`;
    }

    const includeConfusable = idx % 3 !== 2;

    return {
      senseId: spec.senseId,
      unitNumber: spec.unitNumber,
      unitTitleTr,
      lemma: spec.lemma,
      pos: spec.pos,
      senseKey: spec.senseKey,
      polarity,
      definitionEn: spec.targetSenseEn,
      definitionTr: spec.conciseTr,
      targetSurfaceForm: spec.lemma,
      academicExampleEn,
      academicExampleTr,
      signals: [
        {
          spanText: clue1,
          role: "Söylem çerçevesi",
          explanationTr: `Örnek düzen testi sinyali: '${spec.lemma}' anlamını çevreleyen akademik bağlam çerçevesini işaret eder.`,
        },
        {
          spanText: clue2,
          role: "Bağlamsal ipucu",
          explanationTr: `Akademik veri bağlamı, hedef kelimenin '${spec.conciseTr}' anlamıyla tutarlı kullanımını destekler.`,
        },
      ],
      collocations: [
        {
          phrase: `${spec.lemma} in academic contexts`,
          meaningTr: `akademik bağlamda ${spec.conciseTr}`,
          exampleEn: `Stress-test fixture example retained in underlying content bank for ${spec.lemma}.`,
        },
        {
          phrase: `significantly ${spec.lemma}`,
          meaningTr: `belirgin biçimde ${spec.conciseTr}`,
          exampleEn: `Secondary collocation sentence omitted in compact PDF for ${spec.lemma}.`,
        },
        {
          phrase: `empirical ${spec.lemma}`,
          meaningTr: `deneysel bağlamda ${spec.conciseTr}`,
          exampleEn: `Third collocation sentence retained in content bank for ${spec.lemma}.`,
        },
      ],
      ...(includeConfusable
        ? {
            confusableNote: {
              term: `${spec.lemma} (yakın anlam ayrımı)`,
              distinctionTr: `Stres testi notu: '${spec.lemma}' (${spec.conciseTr}) hedef anlamı sınav bağlamında yakın çeldiricilerden bağlam ipuçlarıyla ayrılır.`,
            },
          }
        : {}),
      sourceApprovalStatus: "demo_fixture_unapproved",
    };
  });
}
