import type { AcademicDomain, OsymEvidenceReport, OsymLemmaEvidence } from "./osym-evidence";
import type { LexiconPos } from "./inventory";
import type { OfflineWordNet, WordNetPos } from "./wordnet";

export type ThematicUnitSpec = {
  unitNumber: number;
  unitSlug: string;
  titleTr: string;
  focusTr: string;
  checkpointPromptTr: string;
};

export const ESSENTIAL_100_UNITS: ThematicUnitSpec[] = [
  { unitNumber: 1, unitSlug: "unit-01-causality-change", titleTr: "Ünite 1 · Nedensellik, Tetikleme ve Değişim", focusTr: "Bir olguyu başlatan, hızlandıran veya sekteye uğratan akademik fiiller.", checkpointPromptTr: "Bu ünitedeki fiillerin hangisi olumlu kolaylaştırma, hangisi ani tetikleme, hangisi sistematik bozulma bildirir?" },
  { unitNumber: 2, unitSlug: "unit-02-risk-harm-relief", titleTr: "Ünite 2 · Risk, Hasar ve İyileştirme", focusTr: "Zararı azaltan, ağırlaştıran veya ortadan kaldıran yüksek frekanslı fiiller.", checkpointPromptTr: "mitigate, alleviate ve exacerbate fiillerinin klinik ve politika bağlamlarındaki yön farkını ayırt et." },
  { unitNumber: 3, unitSlug: "unit-03-evidence-argument", titleTr: "Ünite 3 · Kanıt, İnceleme ve Bilimsel Tartışma", focusTr: "Araştırma bulgularını doğrulayan, çürüten veya tartışan fiiller ile kanıt isimleri.", checkpointPromptTr: "corroborate, validate ve refute fiillerinin kanıt gücü eksenindeki yerini karşılaştır." },
  { unitNumber: 4, unitSlug: "unit-04-governance-control", titleTr: "Ünite 4 · Yönetim, Kısıtlama ve Sürdürülebilirlik", focusTr: "Politika, kaynak tahsisi, baskılama, müdahale ve kurumsal teşvik bildiren fiiller ve isimler.", checkpointPromptTr: "curb, suppress ve inhibit fiillerinin hangi nesnelerle (enflasyon, bağışıklık, süreç) eşdizim kurduğunu kontrol et." },
  { unitNumber: 5, unitSlug: "unit-05-scale-distribution", titleTr: "Ünite 5 · Ölçek, Yaygınlık ve Kaynak Dengesi", focusTr: "Nüfus, ekonomi ve doğa bilimlerinde miktar, eşik ve dalgalanma bildiren isimler.", checkpointPromptTr: "prevalence, scarcity, surplus ve threshold isimlerinin nicel ipuçlarını cümle içinde tanı." },
  { unitNumber: 6, unitSlug: "unit-06-gap-conflict-risk", titleTr: "Ünite 6 · Uyuşmazlık, Kısıt ve Dayanıklılık", focusTr: "Veri çelişkisi, toplumsal eşitsizlik, yapısal kısıt, ön koşul ve sistemik dayanıklılık bildiren isimler.", checkpointPromptTr: "discrepancy ile disparity, constraint ile prerequisite ve vulnerability ile resilience kavramlarının bağlam farkını karşılaştır." },
  { unitNumber: 7, unitSlug: "unit-07-precision-feasibility", titleTr: "Ünite 7 · Kesinlik, Standartlar ve Uygulanabilirlik", focusTr: "Bilimsel yöntem, kanıt gücü, düzenleyici sıkılık ve çözüm uygulanabilirliği bildiren sıfatlar.", checkpointPromptTr: "rigorous ile stringent, viable ile feasible ve ambiguous ile conclusive sıfatlarının bağlamsal ayrımlarını kontrol et." },
  { unitNumber: 8, unitSlug: "unit-08-risk-severity-prevalence", titleTr: "Ünite 8 · Risk, Şiddet, Hassasiyet ve Yaygınlık", focusTr: "Olumsuz etki, kırılganlık, yoğunluk ve yaygınlık derecesini niteleyen akademik sıfatlar.", checkpointPromptTr: "detrimental ile adverse, ubiquitous ile pervasive ve acute ile imminent sıfatlarının akademik bağlam farklarını ayırt et." },
  { unitNumber: 9, unitSlug: "unit-09-academic-adverbs", titleTr: "Ünite 9 · Akademik Zarflar ve Kapsam Sinyalleri", focusTr: "Niyet, derece, eşzamanlılık, kapsam ve mantıksal karşıtlık bildiren akademik zarflar.", checkpointPromptTr: "inadvertently, predominantly, exclusively ve conversely zarflarının cümlenin mantıksal yönünü nasıl değiştirdiğini test et." },
  { unitNumber: 10, unitSlug: "unit-10-academic-mwes", titleTr: "Ünite 10 · Akademik Öbek Fiiller ve İfadeler", focusTr: "YDS ve YÖKDİL metinlerinde açıklama, oran, kaynak ve ödünleşim kuran kalıplar.", checkpointPromptTr: "account for kalıbının 'açıklamak' ve 'oran oluşturmak' anlamlarını iki ayrı bağlamda ayırt et." },
];

export type Essential100Spec = {
  /** Canonical WordLab sense ID (`wl-*`) reused verbatim for all 30 pilot senses to prevent duplicate generation. */
  senseId: string;
  unitNumber: number;
  reusesPilotBrief: boolean;
  lemma: string;
  pos: Exclude<LexiconPos, "unverified_lemma">;
  senseKey: string;
  targetSenseEn: string;
  conciseTr: string;
  domainRelevance: AcademicDomain[];
  selectionRationale: string;
};

export type Essential100EnrichedEntry = {
  rank: number;
  unitNumber: number;
  unitTitleTr: string;
  senseId: string;
  canonicalWordLabSenseId: string;
  reusesPilotBrief: boolean;
  lemma: string;
  pos: Exclude<LexiconPos, "unverified_lemma">;
  senseKey: string;
  targetSenseEn: string;
  conciseTr: string;
  wordnetEvidence: {
    verifiedPosMatch: boolean;
    synsetId: string | null;
    wordnetSenseId: string | null;
    wordnetDefinition: string | null;
  };
  examEvidence: {
    scope: "lemma_level_not_sense_disambiguated" | "none";
    tokenFrequency: number;
    questionFrequency: number;
    distinctExamFrequency: number;
    yokdilDomainFrequency: {
      health_sciences: number;
      natural_sciences: number;
      social_sciences: number;
    };
    years: number[];
    reliabilityTokenCounts: { verified: number; text_extracted: number; ocr: number };
  };
  domainRelevance: AcademicDomain[];
  priorityScore: number;
  selectionRationale: string;
  editorialStatus: "proposed";
};

/**
 * Curated, balanced Outklas Essential 100 organized into 10 thematic learning units (10 senses/unit).
 * POS Balance: 35 verbs, 25 nouns, 20 adjectives, 10 adverbs, 10 MWEs.
 * - Reuses ALL 30 original WordLab pilot sense IDs verbatim.
 * - Includes mitigate, exacerbate, alleviate, precipitate.
 * - Separates `account for` into explanation (`wl-account-for-mwe-explain`) and proportion (`wl-account-for-mwe-constitute`).
 * - Excludes basic everyday words (understand, often, government, for example), function words, and misattributed POS.
 */
export const ESSENTIAL_100_SPECS: Essential100Spec[] = [
  // === UNIT 1: Causality, Triggering & Change (10 verbs) ===
  { senseId: "wl-facilitate-v-enable", unitNumber: 1, reusesPilotBrief: true, lemma: "facilitate", pos: "verb", senseKey: "make_easier", targetSenseEn: "make a process, action, or outcome easier or more achievable", conciseTr: "kolaylaştırmak, önünü açmak", domainRelevance: ["technology_engineering", "social_sciences", "health_sciences"], selectionRationale: "Pilot verb; cross-domain academic process verb tested heavily in vocabulary and cloze." },
  { senseId: "wl-trigger-v-initiate", unitNumber: 1, reusesPilotBrief: true, lemma: "trigger", pos: "verb", senseKey: "cause_suddenly", targetSenseEn: "cause a reaction, symptom, or chain of events to begin suddenly", conciseTr: "tetiklemek, başlatmak", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "Pilot verb; high-frequency causal verb in immunology, neuroscience, and economics." },
  { senseId: "wl-precipitate-v-trigger", unitNumber: 1, reusesPilotBrief: false, lemma: "precipitate", pos: "verb", senseKey: "cause_suddenly", targetSenseEn: "cause an undesirable or sudden event to happen abruptly", conciseTr: "ani şekilde tetiklemek", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "High-value polysemous causal verb distinct from chemistry noun sense." },
  { senseId: "wl-induce-v-bring", unitNumber: 1, reusesPilotBrief: false, lemma: "induce", pos: "verb", senseKey: "bring_about_state", targetSenseEn: "bring about a physiological, chemical, or behavioral state", conciseTr: "yol açmak, uyarmak (tıbbi/bilimsel)", domainRelevance: ["health_sciences", "natural_sciences"], selectionRationale: "Essential YÖKDİL Sağlık/Fen verb (induce sleep/inflammation/mutation)." },
  { senseId: "wl-disrupt-v-interrupt", unitNumber: 1, reusesPilotBrief: false, lemma: "disrupt", pos: "verb", senseKey: "interrupt_process", targetSenseEn: "interrupt or seriously disturb a normal system or process", conciseTr: "sekteye uğratmak, bozmak", domainRelevance: ["health_sciences", "natural_sciences", "technology_engineering"], selectionRationale: "Frequent in circadian biology, ecosystems, and supply-chain passages." },
  { senseId: "wl-deteriorate-v-worsen", unitNumber: 1, reusesPilotBrief: true, lemma: "deteriorate", pos: "verb", senseKey: "become_worse", targetSenseEn: "become progressively worse in quality, health, or condition", conciseTr: "kötüleşmek, bozulmak", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "Pilot verb; core intransitive decline verb in clinical, ecological, and economic texts." },
  { senseId: "wl-diminish-v-reduce", unitNumber: 1, reusesPilotBrief: false, lemma: "diminish", pos: "verb", senseKey: "reduce_gradually", targetSenseEn: "make or become less in size, importance, or intensity", conciseTr: "azaltmak, azalmak", domainRelevance: ["natural_sciences", "health_sciences", "social_sciences"], selectionRationale: "Core academic scalar verb appearing consistently across YDS/YÖKDİL." },
  { senseId: "wl-proliferate-v-multiply", unitNumber: 1, reusesPilotBrief: false, lemma: "proliferate", pos: "verb", senseKey: "increase_rapidly", targetSenseEn: "increase rapidly in number or multiply", conciseTr: "hızla çoğalmak, yayılmak", domainRelevance: ["health_sciences", "natural_sciences", "technology_engineering"], selectionRationale: "Core cellular biology, ecology, and technology diffusion verb." },
  { senseId: "wl-enhance-v-improve", unitNumber: 1, reusesPilotBrief: false, lemma: "enhance", pos: "verb", senseKey: "improve_quality", targetSenseEn: "intensify, increase, or further improve quality, value, or effectiveness", conciseTr: "artırmak, geliştirmek", domainRelevance: ["health_sciences", "technology_engineering", "social_sciences"], selectionRationale: "High-frequency verified ÖSYM academic verb across YDS and YÖKDİL." },
  { senseId: "wl-foster-v-encourage", unitNumber: 1, reusesPilotBrief: false, lemma: "foster", pos: "verb", senseKey: "encourage_development", targetSenseEn: "encourage or promote the gradual development of an idea, skill, or cooperation", conciseTr: "teşvik etmek, gelişimini desteklemek", domainRelevance: ["social_sciences", "technology_engineering"], selectionRationale: "High-utility academic education, policy, and innovation verb." },

  // === UNIT 2: Risk, Harm & Relief (10 verbs) ===
  { senseId: "wl-mitigate-v-reduce", unitNumber: 2, reusesPilotBrief: false, lemma: "mitigate", pos: "verb", senseKey: "reduce_severity", targetSenseEn: "make something harmful, severe, or risky less intense", conciseTr: "hafifletmek, şiddetini azaltmak", domainRelevance: ["natural_sciences", "health_sciences", "social_sciences"], selectionRationale: "Core YDS/YÖKDİL risk-reduction verb; strong collocations (mitigate risk/impact)." },
  { senseId: "wl-exacerbate-v-worsen", unitNumber: 2, reusesPilotBrief: false, lemma: "exacerbate", pos: "verb", senseKey: "make_worse", targetSenseEn: "make an existing problem, symptom, or bad situation worse", conciseTr: "kötüleştirmek, ağırlaştırmak", domainRelevance: ["health_sciences", "social_sciences", "natural_sciences"], selectionRationale: "Direct pedagogical antonym pair with mitigate/alleviate in clinical and policy texts." },
  { senseId: "wl-alleviate-v-ease", unitNumber: 2, reusesPilotBrief: false, lemma: "alleviate", pos: "verb", senseKey: "ease_suffering", targetSenseEn: "make pain, distress, or difficulty less severe", conciseTr: "dindirmek, hafifletmek", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "Verified YÖKDİL Sağlık & YDS verb; key nuance contrast with mitigate/eliminate." },
  { senseId: "wl-ameliorate-v-improve", unitNumber: 2, reusesPilotBrief: false, lemma: "ameliorate", pos: "verb", senseKey: "improve_bad_condition", targetSenseEn: "make an unsatisfactory or harmful condition better", conciseTr: "iyileştirmek, ıslah etmek", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "Advanced academic reform and clinical improvement verb." },
  { senseId: "wl-remedy-v-correct", unitNumber: 2, reusesPilotBrief: false, lemma: "remedy", pos: "verb", senseKey: "set_right", targetSenseEn: "set right an undesirable situation, flaw, or deficiency", conciseTr: "düzeltmek, çare bulmak", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "High-value policy and clinical problem-solving verb." },
  { senseId: "wl-undermine-v-weaken", unitNumber: 2, reusesPilotBrief: true, lemma: "undermine", pos: "verb", senseKey: "gradually_weaken", targetSenseEn: "gradually weaken the effectiveness, authority, or foundation of something", conciseTr: "baltalamak, temelini zayıflatmak", domainRelevance: ["social_sciences", "health_sciences"], selectionRationale: "Pilot verb; frequent academic argumentation verb across YDS/YÖKDİL passages." },
  { senseId: "wl-erode-v-wear", unitNumber: 2, reusesPilotBrief: false, lemma: "erode", pos: "verb", senseKey: "gradually_wear_away", targetSenseEn: "gradually wear away rock, soil, or abstract trust/value", conciseTr: "aşındırmak, yıpratmak", domainRelevance: ["natural_sciences", "social_sciences"], selectionRationale: "Teaches literal geological + figurative institutional semantic extension." },
  { senseId: "wl-jeopardize-v-endanger", unitNumber: 2, reusesPilotBrief: false, lemma: "jeopardize", pos: "verb", senseKey: "put_at_risk", targetSenseEn: "put someone or something into a situation of danger, loss, or failure", conciseTr: "tehlikeye atmak", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Frequent YDS vocabulary option for risk/threat contexts." },
  { senseId: "wl-impede-v-hinder", unitNumber: 2, reusesPilotBrief: false, lemma: "impede", pos: "verb", senseKey: "hinder_progress", targetSenseEn: "delay or prevent someone or something by obstructing progress", conciseTr: "engellemek, yavaşlatmak", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "High-utility academic obstruction verb (impede recovery/growth)." },
  { senseId: "wl-bolster-v-strengthen", unitNumber: 2, reusesPilotBrief: false, lemma: "bolster", pos: "verb", senseKey: "strengthen_argument", targetSenseEn: "support, strengthen, or prop up an argument, economy, or defense", conciseTr: "desteklemek, takviye etmek", domainRelevance: ["social_sciences", "health_sciences"], selectionRationale: "Formal academic nuance partner for reinforce/sustain." },

  // === UNIT 3: Evidence, Inquiry & Academic Argument (8 verbs + 2 nouns) ===
  { senseId: "wl-scrutinize-v-examine", unitNumber: 3, reusesPilotBrief: true, lemma: "scrutinize", pos: "verb", senseKey: "examine_closely", targetSenseEn: "examine or inspect something very closely and critically", conciseTr: "titizlikle incelemek", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Pilot verb; key academic methodology and legal/financial audit verb." },
  { senseId: "wl-corroborate-v-confirm", unitNumber: 3, reusesPilotBrief: false, lemma: "corroborate", pos: "verb", senseKey: "confirm_with_evidence", targetSenseEn: "confirm or support a theory or finding with independent evidence", conciseTr: "kanıtla doğrulamak", domainRelevance: ["natural_sciences", "social_sciences"], selectionRationale: "High-value scientific evidence verb; classic confusable with collaborate." },
  { senseId: "wl-validate-v-confirm", unitNumber: 3, reusesPilotBrief: false, lemma: "validate", pos: "verb", senseKey: "confirm_accuracy", targetSenseEn: "check or prove the validity, accuracy, or reliability of a method or claim", conciseTr: "geçerliliğini doğrulamak", domainRelevance: ["natural_sciences", "health_sciences", "technology_engineering"], selectionRationale: "Essential research-design verb in experimental passages." },
  { senseId: "wl-refute-v-disprove", unitNumber: 3, reusesPilotBrief: false, lemma: "refute", pos: "verb", senseKey: "disprove_claim", targetSenseEn: "prove a statement, theory, or claim to be wrong or false", conciseTr: "çürütmek, aksini kanıtlamak", domainRelevance: ["natural_sciences", "social_sciences"], selectionRationale: "Essential academic discourse verb contrasting with corroborate/validate." },
  { senseId: "wl-reinforce-v-strengthen", unitNumber: 3, reusesPilotBrief: true, lemma: "reinforce", pos: "verb", senseKey: "strengthen_support", targetSenseEn: "strengthen an existing belief, pattern, or physical structure", conciseTr: "pekiştirmek, güçlendirmek", domainRelevance: ["social_sciences", "technology_engineering", "health_sciences"], selectionRationale: "Pilot verb; cross-domain verb pairing naturally as antonym to undermine." },
  { senseId: "wl-elicit-v-draw", unitNumber: 3, reusesPilotBrief: false, lemma: "elicit", pos: "verb", senseKey: "draw_out_response", targetSenseEn: "evoke or draw out a response, reaction, or piece of information", conciseTr: "ortaya çıkarmak, uyandırmak (tepki)", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "High-value clinical/psychological verb; classic confusable with illicit." },
  { senseId: "wl-concede-v-admit", unitNumber: 3, reusesPilotBrief: false, lemma: "concede", pos: "verb", senseKey: "admit_reluctantly", targetSenseEn: "admit that something is true or valid after first denying or resisting it", conciseTr: "kabullenmek, hak vermek", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Core academic concession verb in reading comprehension and discourse." },
  { senseId: "wl-contend-v-assert", unitNumber: 3, reusesPilotBrief: false, lemma: "contend", pos: "verb", senseKey: "assert_in_argument", targetSenseEn: "assert or argue a position firmly in an academic or public debate", conciseTr: "ileri sürmek, savunmak", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "High-frequency reporting verb in YDS/YÖKDİL reading passages." },
  { senseId: "wl-consensus-n-agreement", unitNumber: 3, reusesPilotBrief: false, lemma: "consensus", pos: "noun", senseKey: "general_agreement", targetSenseEn: "general agreement reached among a group of experts or stakeholders", conciseTr: "görüş birliği, uzlaşma", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Frequent in scientific-review and policy passages; antonym of controversy." },
  { senseId: "wl-anomaly-n-deviation", unitNumber: 3, reusesPilotBrief: false, lemma: "anomaly", pos: "noun", senseKey: "deviation_from_norm", targetSenseEn: "something that deviates from what is standard, normal, or expected", conciseTr: "anormallik, sapma", domainRelevance: ["natural_sciences", "health_sciences", "technology_engineering"], selectionRationale: "Core scientific observation noun in astronomy, genetics, and data science." },

  // === UNIT 4: Governance, Control & Sustainability (7 verbs + 3 nouns) ===
  { senseId: "wl-curb-v-restrain", unitNumber: 4, reusesPilotBrief: true, lemma: "curb", pos: "verb", senseKey: "restrain_control", targetSenseEn: "restrain or keep an undesirable trend or activity under control", conciseTr: "dizginlemek, sınırlandırmak", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Pilot verb; concise policy/emissions verb (curb inflation/emissions)." },
  { senseId: "wl-allocate-v-distribute", unitNumber: 4, reusesPilotBrief: true, lemma: "allocate", pos: "verb", senseKey: "distribute_resources", targetSenseEn: "distribute resources, funds, or time for a specific purpose", conciseTr: "tahsis etmek, paylaştırmak", domainRelevance: ["social_sciences", "health_sciences"], selectionRationale: "Pilot verb; core economics, public health, and resource-management verb." },
  { senseId: "wl-inhibit-v-restrain", unitNumber: 4, reusesPilotBrief: false, lemma: "inhibit", pos: "verb", senseKey: "restrain_biological", targetSenseEn: "hinder, restrain, or prevent a biological, chemical, or social process", conciseTr: "baskılamak, engellemek", domainRelevance: ["health_sciences", "natural_sciences"], selectionRationale: "Core biomedical and psychological mechanism verb." },
  { senseId: "wl-suppress-v-restrain", unitNumber: 4, reusesPilotBrief: false, lemma: "suppress", pos: "verb", senseKey: "restrain_forcibly", targetSenseEn: "forcibly put an end to or prevent the expression or activity of something", conciseTr: "bastırmak, baskılamak", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "High-frequency in immunology (suppress immune response) and history/politics." },
  { senseId: "wl-sustain-v-maintain", unitNumber: 4, reusesPilotBrief: false, lemma: "sustain", pos: "verb", senseKey: "maintain_over_time", targetSenseEn: "strengthen, support, or keep an activity or ecosystem going over time", conciseTr: "sürdürmek, desteklemek", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Core sustainability and physiology verb across YDS & YÖKDİL." },
  { senseId: "wl-prevail-v-persist", unitNumber: 4, reusesPilotBrief: false, lemma: "prevail", pos: "verb", senseKey: "prove_more_powerful", targetSenseEn: "prove more powerful or widespread; persist in a given context", conciseTr: "hâkim olmak, üstün gelmek", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Key formal verb linking morphologically to prevalent/prevalence." },
  { senseId: "wl-abolish-v-end", unitNumber: 4, reusesPilotBrief: false, lemma: "abolish", pos: "verb", senseKey: "formally_end", targetSenseEn: "formally put an end to a system, practice, or institution", conciseTr: "yürürlükten kaldırmak, lağvetmek", domainRelevance: ["social_sciences"], selectionRationale: "Frequent in YDS/YÖKDİL Sosyal historical and legal texts." },
  { senseId: "wl-intervention-n-action", unitNumber: 4, reusesPilotBrief: true, lemma: "intervention", pos: "noun", senseKey: "deliberate_action", targetSenseEn: "deliberate action taken to improve, treat, or alter a situation", conciseTr: "müdahale, girişim", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "Pilot noun; core clinical (early intervention) and policy noun." },
  { senseId: "wl-incentive-n-motivation", unitNumber: 4, reusesPilotBrief: false, lemma: "incentive", pos: "noun", senseKey: "motivating_factor", targetSenseEn: "something that motivates or encourages a person or group to act", conciseTr: "teşvik, güdüleyici unsur", domainRelevance: ["social_sciences"], selectionRationale: "Core economics, governance, and behavioral-science noun." },
  { senseId: "wl-precedent-n-example", unitNumber: 4, reusesPilotBrief: false, lemma: "precedent", pos: "noun", senseKey: "earlier_standard", targetSenseEn: "an earlier event or decision regarded as a guide for later similar cases", conciseTr: "emsal, önceki örnek", domainRelevance: ["social_sciences"], selectionRationale: "Core law/history noun; key morphological link to unprecedented." },

  // === UNIT 5: Scale, Prevalence & Resource Balance (10 nouns) ===
  { senseId: "wl-prevalence-n-widespread", unitNumber: 5, reusesPilotBrief: true, lemma: "prevalence", pos: "noun", senseKey: "rate_of_occurrence", targetSenseEn: "the condition of being widespread or commonly occurring in a population", conciseTr: "yaygınlık, görülme sıklığı", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "Pilot noun; anchor epidemiology and sociology noun in YÖKDİL Sağlık & YDS." },
  { senseId: "wl-abundance-n-plenty", unitNumber: 5, reusesPilotBrief: true, lemma: "abundance", pos: "noun", senseKey: "large_quantity", targetSenseEn: "a very large quantity or plentiful supply of something", conciseTr: "bolluk, bereket", domainRelevance: ["natural_sciences", "social_sciences"], selectionRationale: "Pilot noun; direct contrast pair with scarcity in ecology and economics." },
  { senseId: "wl-scarcity-n-shortage", unitNumber: 5, reusesPilotBrief: false, lemma: "scarcity", pos: "noun", senseKey: "insufficient_supply", targetSenseEn: "the state of being in short supply relative to demand or need", conciseTr: "kıtlık, yetersizlik", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Core economics and environmental-resource noun; antonym of abundance." },
  { senseId: "wl-deficiency-n-lack", unitNumber: 5, reusesPilotBrief: true, lemma: "deficiency", pos: "noun", senseKey: "insufficient_amount", targetSenseEn: "a lack or inadequate supply of an essential nutrient, element, or quality", conciseTr: "eksiklik, yetersizlik", domainRelevance: ["health_sciences", "natural_sciences"], selectionRationale: "Pilot noun; very high frequency in YÖKDİL Sağlık (15 health hits)." },
  { senseId: "wl-surplus-n-excess", unitNumber: 5, reusesPilotBrief: true, lemma: "surplus", pos: "noun", senseKey: "excess_amount", targetSenseEn: "an amount left over when requirements or demand have been met", conciseTr: "fazlalık, artı değer", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Pilot noun; key economics and agriculture noun contrasting with deficit." },
  { senseId: "wl-threshold-n-limit", unitNumber: 5, reusesPilotBrief: false, lemma: "threshold", pos: "noun", senseKey: "critical_point", targetSenseEn: "the level or point at which a qualitative change or effect begins", conciseTr: "eşik, kritik sınır", domainRelevance: ["natural_sciences", "health_sciences", "technology_engineering"], selectionRationale: "Core scientific boundary noun (pain/climate/statistical threshold)." },
  { senseId: "wl-fluctuation-n-variation", unitNumber: 5, reusesPilotBrief: false, lemma: "fluctuation", pos: "noun", senseKey: "irregular_variation", targetSenseEn: "irregular rising and falling in number, level, or amount", conciseTr: "dalgalanma, iniş çıkış", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Core quantitative-trend noun (hormonal/temperature/market fluctuations)." },
  { senseId: "wl-magnitude-n-scale", unitNumber: 5, reusesPilotBrief: false, lemma: "magnitude", pos: "noun", senseKey: "great_size_scale", targetSenseEn: "the great size, scale, or extent of an event or phenomenon", conciseTr: "büyüklük, şiddet, ölçek", domainRelevance: ["natural_sciences", "social_sciences"], selectionRationale: "High-value scientific scale noun (seismic/economic magnitude)." },
  { senseId: "wl-proximity-n-nearness", unitNumber: 5, reusesPilotBrief: false, lemma: "proximity", pos: "noun", senseKey: "nearness_in_space", targetSenseEn: "nearness in space, time, or relationship", conciseTr: "yakınlık (konum/zaman)", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Common YDS/YÖKDİL noun (in close proximity to)." },
  { senseId: "wl-deterioration-n-decline", unitNumber: 5, reusesPilotBrief: false, lemma: "deterioration", pos: "noun", senseKey: "gradual_decline", targetSenseEn: "the process of becoming progressively worse in condition or quality", conciseTr: "bozulma, kötüleşme", domainRelevance: ["health_sciences", "natural_sciences"], selectionRationale: "Frequent nominalization in medical and environmental exam stems." },

  // === UNIT 6: Gap, Conflict, Consequence & Conditions (10 nouns) ===
  { senseId: "wl-discrepancy-n-mismatch", unitNumber: 6, reusesPilotBrief: true, lemma: "discrepancy", pos: "noun", senseKey: "unexpected_difference", targetSenseEn: "an unexpected difference between two figures or accounts that should match", conciseTr: "tutarsızlık, uyuşmazlık", domainRelevance: ["natural_sciences", "social_sciences"], selectionRationale: "Pilot noun; high-precision academic noun, frequent confusable with disparity." },
  { senseId: "wl-disparity-n-inequality", unitNumber: 6, reusesPilotBrief: false, lemma: "disparity", pos: "noun", senseKey: "marked_difference", targetSenseEn: "a significant and often unfair difference or imbalance between groups", conciseTr: "belirgin eşitsizlik, uçurum", domainRelevance: ["social_sciences", "health_sciences"], selectionRationale: "Core public-health and socioeconomic inequality noun." },
  { senseId: "wl-controversy-n-dispute", unitNumber: 6, reusesPilotBrief: true, lemma: "controversy", pos: "noun", senseKey: "public_disagreement", targetSenseEn: "prolonged public disagreement or heated debate over a contested issue", conciseTr: "tartışma, çekişme", domainRelevance: ["social_sciences", "health_sciences", "natural_sciences"], selectionRationale: "Pilot noun; frequent framing noun in academic reading passages." },
  { senseId: "wl-ambiguity-n-uncertainty", unitNumber: 6, reusesPilotBrief: false, lemma: "ambiguity", pos: "noun", senseKey: "multiple_meanings", targetSenseEn: "the quality of being open to more than one interpretation", conciseTr: "belirsizlik, çift anlamlılık", domainRelevance: ["social_sciences", "technology_engineering"], selectionRationale: "Core legal, linguistic, and cognitive-science nominalization." },
  { senseId: "wl-repercussion-n-consequence", unitNumber: 6, reusesPilotBrief: false, lemma: "repercussion", pos: "noun", senseKey: "unintended_consequence", targetSenseEn: "an unintended, typically unwelcome consequence occurring after an action", conciseTr: "yansıma, istenmeyen sonuç", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "High-value academic consequence noun with negative semantic prosody." },
  { senseId: "wl-constraint-n-limit", unitNumber: 6, reusesPilotBrief: false, lemma: "constraint", pos: "noun", senseKey: "limiting_factor", targetSenseEn: "a limitation, restriction, or boundary that confines action or design", conciseTr: "kısıt, sınırlama", domainRelevance: ["technology_engineering", "social_sciences", "natural_sciences"], selectionRationale: "High-utility noun (budgetary/environmental/biological constraints)." },
  { senseId: "wl-obstacle-n-barrier", unitNumber: 6, reusesPilotBrief: false, lemma: "obstacle", pos: "noun", senseKey: "blocking_barrier", targetSenseEn: "a thing that blocks one's way or hinders progress toward a goal", conciseTr: "engel, mani", domainRelevance: ["social_sciences", "technology_engineering", "health_sciences"], selectionRationale: "High-frequency YDS/YÖKDİL noun (overcome an obstacle)." },
  { senseId: "wl-prerequisite-n-requirement", unitNumber: 6, reusesPilotBrief: false, lemma: "prerequisite", pos: "noun", senseKey: "prior_requirement", targetSenseEn: "a thing that is required as a prior condition for something else to happen", conciseTr: "ön koşul, ön şart", domainRelevance: ["social_sciences", "health_sciences", "natural_sciences"], selectionRationale: "Strong logical-condition noun frequently tested in academic inference." },
  { senseId: "wl-vulnerability-n-exposure", unitNumber: 6, reusesPilotBrief: false, lemma: "vulnerability", pos: "noun", senseKey: "exposure_to_harm", targetSenseEn: "the quality or state of being exposed to physical, clinical, or systemic harm", conciseTr: "kırılganlık, savunmasızlık", domainRelevance: ["health_sciences", "natural_sciences", "technology_engineering"], selectionRationale: "Cross-domain noun across climate risk, cybersecurity, and epidemiology." },
  { senseId: "wl-resilience-n-recovery", unitNumber: 6, reusesPilotBrief: false, lemma: "resilience", pos: "noun", senseKey: "capacity_to_recover", targetSenseEn: "the capacity to withstand or recover quickly from adversity or disturbance", conciseTr: "dayanıklılık, toparlanma gücü", domainRelevance: ["natural_sciences", "health_sciences", "social_sciences"], selectionRationale: "Cross-domain ecology, psychology, and climate-adaptation noun." },

  // === UNIT 7: Clarity, Evidence & Scientific Standards (10 adjectives) ===
  { senseId: "wl-ambiguous-adj-unclear", unitNumber: 7, reusesPilotBrief: true, lemma: "ambiguous", pos: "adjective", senseKey: "open_to_interpretation", targetSenseEn: "open to more than one interpretation; lacking one definite meaning", conciseTr: "belirsiz, yoruma açık", domainRelevance: ["social_sciences", "health_sciences"], selectionRationale: "Pilot adjective; high-value contextual-polarity adjective." },
  { senseId: "wl-conclusive-adj-decisive", unitNumber: 7, reusesPilotBrief: true, lemma: "conclusive", pos: "adjective", senseKey: "settling_question", targetSenseEn: "serving to settle an issue or prove a point decisively", conciseTr: "kesin, şüpheye yer bırakmayan", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "Pilot adjective; core evidence-strength adjective (conclusive evidence)." },
  { senseId: "wl-rigorous-adj-thorough", unitNumber: 7, reusesPilotBrief: true, lemma: "rigorous", pos: "adjective", senseKey: "strict_and_thorough", targetSenseEn: "extremely thorough, exhaustive, and adhering strictly to standards", conciseTr: "titiz, sıkı ve kapsamlı", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "Pilot adjective; key scientific-method adjective (rigorous clinical trials)." },
  { senseId: "wl-stringent-adj-strict", unitNumber: 7, reusesPilotBrief: false, lemma: "stringent", pos: "adjective", senseKey: "strict_and_exacting", targetSenseEn: "strict, precise, and exacting regarding regulations or standards", conciseTr: "sıkı, katı (kural/standart)", domainRelevance: ["social_sciences", "health_sciences", "natural_sciences"], selectionRationale: "Strong collocational adjective (stringent regulations/criteria)." },
  { senseId: "wl-coherent-adj-consistent", unitNumber: 7, reusesPilotBrief: false, lemma: "coherent", pos: "adjective", senseKey: "logical_consistent", targetSenseEn: "logical, consistent, and forming a unified whole", conciseTr: "tutarlı, bütünlüklü", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Core academic argumentation and discourse adjective." },
  { senseId: "wl-comprehensive-adj-thorough", unitNumber: 7, reusesPilotBrief: false, lemma: "comprehensive", pos: "adjective", senseKey: "thorough_complete", targetSenseEn: "complete and including all or nearly all elements or aspects", conciseTr: "kapsamlı, etraflı", domainRelevance: ["health_sciences", "social_sciences", "natural_sciences"], selectionRationale: "High-frequency YDS/YÖKDİL adjective; confusable with comprehensible." },
  { senseId: "wl-arbitrary-adj-random", unitNumber: 7, reusesPilotBrief: false, lemma: "arbitrary", pos: "adjective", senseKey: "based_on_whim", targetSenseEn: "based on random choice or personal whim rather than reason or system", conciseTr: "keyfi, rastgele", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Frequent in methodology, law, and statistical-threshold discussions." },
  { senseId: "wl-viable-adj-feasible", unitNumber: 7, reusesPilotBrief: true, lemma: "viable", pos: "adjective", senseKey: "capable_of_working", targetSenseEn: "capable of working successfully, surviving, or being implemented", conciseTr: "uygulanabilir, sürdürülebilir", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Pilot adjective; core collocation adjective (economically viable)." },
  { senseId: "wl-feasible-adj-practical", unitNumber: 7, reusesPilotBrief: false, lemma: "feasible", pos: "adjective", senseKey: "possible_practical", targetSenseEn: "possible and practical to carry out or achieve", conciseTr: "yapılabilir, uygulanabilir", domainRelevance: ["technology_engineering", "social_sciences", "natural_sciences"], selectionRationale: "High-utility engineering/policy adjective; nuance pair with viable." },
  { senseId: "wl-compatible-adj-harmonious", unitNumber: 7, reusesPilotBrief: false, lemma: "compatible", pos: "adjective", senseKey: "able_to_coexist", targetSenseEn: "able to exist, work, or be used together without conflict", conciseTr: "uyumlu, bağdaşabilir", domainRelevance: ["technology_engineering", "health_sciences", "social_sciences"], selectionRationale: "High-frequency cross-domain adjective (compatible with)." },

  // === UNIT 8: Impact, Severity, Scale & Vulnerability (10 adjectives) ===
  { senseId: "wl-detrimental-adj-harmful", unitNumber: 8, reusesPilotBrief: true, lemma: "detrimental", pos: "adjective", senseKey: "tending_to_harm", targetSenseEn: "tending to cause harm, damage, or adverse effects", conciseTr: "zararlı, olumsuz etkili", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "Pilot adjective; high-frequency YDS/YÖKDİL adjective (detrimental to)." },
  { senseId: "wl-adverse-adj-unfavorable", unitNumber: 8, reusesPilotBrief: false, lemma: "adverse", pos: "adjective", senseKey: "harmful_unfavorable", targetSenseEn: "preventing success or development; harmful and unfavorable", conciseTr: "olumsuz, zararlı", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "Top YÖKDİL Sağlık collocation adjective (adverse effects/reactions)." },
  { senseId: "wl-acute-adj-severe", unitNumber: 8, reusesPilotBrief: false, lemma: "acute", pos: "adjective", senseKey: "severe_or_sharp", targetSenseEn: "present or experienced to a severe, intense, or rapid degree", conciseTr: "akut, şiddetli, keskin", domainRelevance: ["health_sciences", "social_sciences"], selectionRationale: "Core clinical contrast with chronic; also used for acute shortages." },
  { senseId: "wl-susceptible-adj-vulnerable", unitNumber: 8, reusesPilotBrief: false, lemma: "susceptible", pos: "adjective", senseKey: "likely_affected", targetSenseEn: "likely or liable to be influenced or harmed by a particular thing", conciseTr: "yatkın, duyarlı, açık (zarara)", domainRelevance: ["health_sciences", "natural_sciences"], selectionRationale: "High frequency in YÖKDİL Sağlık/Fen (susceptible to infection)." },
  { senseId: "wl-fragile-adj-delicate", unitNumber: 8, reusesPilotBrief: false, lemma: "fragile", pos: "adjective", senseKey: "easily_damaged", targetSenseEn: "easily broken, damaged, or disrupted", conciseTr: "kırılgan, hassas", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Frequent in ecology (fragile ecosystems) and economics." },
  { senseId: "wl-negligible-adj-minimal", unitNumber: 8, reusesPilotBrief: true, lemma: "negligible", pos: "adjective", senseKey: "too_small_to_matter", targetSenseEn: "so small or unimportant as to be not worth considering", conciseTr: "ihmal edilebilir, önemsiz düzeyde", domainRelevance: ["natural_sciences", "technology_engineering", "social_sciences"], selectionRationale: "Pilot adjective; core quantitative-reasoning adjective contrasting with substantial." },
  { senseId: "wl-unprecedented-adj-novel", unitNumber: 8, reusesPilotBrief: true, lemma: "unprecedented", pos: "adjective", senseKey: "never_before_seen", targetSenseEn: "never done, experienced, or known before", conciseTr: "eşi benzeri görülmemiş", domainRelevance: ["natural_sciences", "social_sciences", "technology_engineering"], selectionRationale: "Pilot adjective; high frequency across climate, tech, and history passages." },
  { senseId: "wl-ubiquitous-adj-everywhere", unitNumber: 8, reusesPilotBrief: false, lemma: "ubiquitous", pos: "adjective", senseKey: "present_everywhere", targetSenseEn: "present, appearing, or found everywhere at the same time", conciseTr: "her yerde bulunan, çok yaygın", domainRelevance: ["technology_engineering", "natural_sciences", "social_sciences"], selectionRationale: "High-utility advanced academic adjective across modern tech & ecology." },
  { senseId: "wl-pervasive-adj-widespread", unitNumber: 8, reusesPilotBrief: false, lemma: "pervasive", pos: "adjective", senseKey: "spreading_widely", targetSenseEn: "spreading widely throughout an area, culture, or system", conciseTr: "yaygın, her yana nüfuz eden", domainRelevance: ["social_sciences", "health_sciences", "technology_engineering"], selectionRationale: "High-value academic adjective; classic confusable with persuasive." },
  { senseId: "wl-imminent-adj-impending", unitNumber: 8, reusesPilotBrief: false, lemma: "imminent", pos: "adjective", senseKey: "about_to_happen", targetSenseEn: "about to happen very soon, often referring to danger or major change", conciseTr: "yakın, eli kulağında", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Classic YDS confusable pair with eminent." },

  // === UNIT 9: Academic Adverbs — Degree, Intent, Scope & Contrast (10 adverbs) ===
  { senseId: "wl-inadvertently-adv-unintentionally", unitNumber: 9, reusesPilotBrief: true, lemma: "inadvertently", pos: "adverb", senseKey: "without_intention", targetSenseEn: "without intention or deliberate awareness; through oversight", conciseTr: "istemeden, farkında olmadan", domainRelevance: ["technology_engineering", "natural_sciences", "social_sciences"], selectionRationale: "Pilot adverb; tests intent vs. unintended-consequence inference." },
  { senseId: "wl-substantially-adv-considerably", unitNumber: 9, reusesPilotBrief: true, lemma: "substantially", pos: "adverb", senseKey: "to_a_great_extent", targetSenseEn: "to a great, significant, or measurable extent", conciseTr: "önemli ölçüde, büyük oranda", domainRelevance: ["social_sciences", "natural_sciences", "health_sciences"], selectionRationale: "Pilot adverb; high-frequency quantitative-degree adverb across all domains." },
  { senseId: "wl-simultaneously-adv-concurrently", unitNumber: 9, reusesPilotBrief: true, lemma: "simultaneously", pos: "adverb", senseKey: "at_same_time", targetSenseEn: "at the exact same time", conciseTr: "eş zamanlı olarak, aynı anda", domainRelevance: ["natural_sciences", "technology_engineering", "health_sciences"], selectionRationale: "Pilot adverb; core temporal-coordination adverb in scientific processes." },
  { senseId: "wl-adversely-adv-unfavorably", unitNumber: 9, reusesPilotBrief: true, lemma: "adversely", pos: "adverb", senseKey: "in_a_harmful_way", targetSenseEn: "in a way that prevents success or produces a harmful outcome", conciseTr: "olumsuz yönde, zararlı biçimde", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "Pilot adverb; core collocation adverb (adversely affect)." },
  { senseId: "wl-predominantly-adv-mainly", unitNumber: 9, reusesPilotBrief: false, lemma: "predominantly", pos: "adverb", senseKey: "for_the_most_part", targetSenseEn: "mainly, chiefly, or for the greatest part", conciseTr: "ağırlıklı olarak, çoğunlukla", domainRelevance: ["social_sciences", "natural_sciences", "health_sciences"], selectionRationale: "Essential academic hedging/proportion adverb." },
  { senseId: "wl-consistently-adv-steadily", unitNumber: 9, reusesPilotBrief: false, lemma: "consistently", pos: "adverb", senseKey: "in_same_way", targetSenseEn: "in every case or on every occasion; steadily without contradiction", conciseTr: "tutarlı biçimde, istikrarlı olarak", domainRelevance: ["health_sciences", "natural_sciences", "social_sciences"], selectionRationale: "High-frequency empirical-replication adverb (studies consistently show)." },
  { senseId: "wl-conversely-adv-opposite", unitNumber: 9, reusesPilotBrief: false, lemma: "conversely", pos: "adverb", senseKey: "in_opposite_way", targetSenseEn: "introducing a statement or idea that reverses one just made", conciseTr: "aksine, tam tersine", domainRelevance: ["natural_sciences", "social_sciences"], selectionRationale: "High-value academic contrast adverb in reading and cloze." },
  { senseId: "wl-drastically-adv-severely", unitNumber: 9, reusesPilotBrief: false, lemma: "drastically", pos: "adverb", senseKey: "severely_radically", targetSenseEn: "in a way that has a strong, far-reaching, or severe effect", conciseTr: "köklü biçimde, çarpıcı ölçüde", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Strong collocation adverb (drastically reduce/alter)." },
  { senseId: "wl-exclusively-adv-solely", unitNumber: 9, reusesPilotBrief: false, lemma: "exclusively", pos: "adverb", senseKey: "solely_only", targetSenseEn: "to the exclusion of others; only or solely", conciseTr: "yalnızca, münhasıran", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Key scope-restriction adverb frequently tested in inference traps." },
  { senseId: "wl-inevitably-adv-unavoidably", unitNumber: 9, reusesPilotBrief: false, lemma: "inevitably", pos: "adverb", senseKey: "as_certain_result", targetSenseEn: "as is certain to happen; unavoidably", conciseTr: "kaçınılmaz olarak", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "Core causal-certainty adverb in academic prose." },

  // === UNIT 10: Academic Phrasal Verbs & Multi-Word Expressions (10 MWEs) ===
  { senseId: "wl-account-for-mwe-explain", unitNumber: 10, reusesPilotBrief: true, lemma: "account for", pos: "mwe", senseKey: "explain_phenomenon", targetSenseEn: "provide a satisfactory explanation for a phenomenon or anomaly", conciseTr: "açıklamak, nedenini izah etmek", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Pilot MWE (explanation sense separated from proportion sense for sense-level clarity)." },
  { senseId: "wl-account-for-mwe-constitute", unitNumber: 10, reusesPilotBrief: false, lemma: "account for", pos: "mwe", senseKey: "constitute_proportion", targetSenseEn: "make up or constitute a specified proportion or percentage of a total", conciseTr: "(belirli bir oranı) oluşturmak", domainRelevance: ["social_sciences", "natural_sciences", "health_sciences"], selectionRationale: "Separated proportion sense of 'account for' (e.g. account for 40% of consumption)." },
  { senseId: "wl-stem-from-mwe-originate", unitNumber: 10, reusesPilotBrief: true, lemma: "stem from", pos: "mwe", senseKey: "originate_as_result", targetSenseEn: "originate in or be caused directly by an underlying factor", conciseTr: "…den kaynaklanmak", domainRelevance: ["health_sciences", "social_sciences", "natural_sciences"], selectionRationale: "Pilot MWE; core causal-origin phrasal verb across all YDS & YÖKDİL sections." },
  { senseId: "wl-rule-out-mwe-exclude", unitNumber: 10, reusesPilotBrief: true, lemma: "rule out", pos: "mwe", senseKey: "exclude_possibility", targetSenseEn: "exclude or eliminate something as a possibility or diagnosis", conciseTr: "olasılık dışı bırakmak, elemek", domainRelevance: ["health_sciences", "natural_sciences"], selectionRationale: "Pilot MWE; essential clinical diagnosis and scientific-hypothesis phrasal verb." },
  { senseId: "wl-cope-with-mwe-manage", unitNumber: 10, reusesPilotBrief: true, lemma: "cope with", pos: "mwe", senseKey: "manage_difficulty", targetSenseEn: "deal effectively with a difficult situation, stress, or demand", conciseTr: "başa çıkmak, üstesinden gelmek", domainRelevance: ["health_sciences", "social_sciences", "natural_sciences"], selectionRationale: "Pilot MWE; high-frequency phrasal verb in psychology, ecology, and policy." },
  { senseId: "wl-bring-about-mwe-cause", unitNumber: 10, reusesPilotBrief: false, lemma: "bring about", pos: "mwe", senseKey: "cause_to_happen", targetSenseEn: "cause a significant change, reform, or outcome to occur", conciseTr: "yol açmak, meydana getirmek", domainRelevance: ["social_sciences", "natural_sciences", "technology_engineering"], selectionRationale: "Core causal-change phrasal verb in YDS/YÖKDİL." },
  { senseId: "wl-give-rise-to-mwe-produce", unitNumber: 10, reusesPilotBrief: false, lemma: "give rise to", pos: "mwe", senseKey: "cause_to_exist", targetSenseEn: "cause a situation, condition, or phenomenon to happen or exist", conciseTr: "yol açmak, doğurmak", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Formal academic causal MWE frequently tested in sentence completion." },
  { senseId: "wl-at-the-expense-of-mwe-sacrifice", unitNumber: 10, reusesPilotBrief: false, lemma: "at the expense of", pos: "mwe", senseKey: "with_loss_to", targetSenseEn: "in a way that harms or sacrifices one thing to benefit another", conciseTr: "… pahasına, … zararına", domainRelevance: ["social_sciences", "natural_sciences"], selectionRationale: "High-value trade-off MWE in economics, ecology, and ethics." },
  { senseId: "wl-in-light-of-mwe-considering", unitNumber: 10, reusesPilotBrief: false, lemma: "in light of", pos: "mwe", senseKey: "considering_evidence", targetSenseEn: "taking into consideration new evidence, findings, or circumstances", conciseTr: "… ışığında, … göz önüne alındığında", domainRelevance: ["natural_sciences", "social_sciences", "health_sciences"], selectionRationale: "Core academic evidence-framing expression." },
  { senseId: "wl-carry-out-mwe-conduct", unitNumber: 10, reusesPilotBrief: false, lemma: "carry out", pos: "mwe", senseKey: "conduct_research", targetSenseEn: "conduct, perform, or execute an experiment, study, or plan", conciseTr: "yürütmek, gerçekleştirmek", domainRelevance: ["natural_sciences", "health_sciences", "social_sciences"], selectionRationale: "Verified high-frequency YDS/YÖKDİL research-execution phrasal verb." },
];

export function buildEnrichedEssential100(options: {
  wordnet: OfflineWordNet;
  osymReport: OsymEvidenceReport;
}): Essential100EnrichedEntry[] {
  const unitMap = new Map(ESSENTIAL_100_UNITS.map((u) => [u.unitNumber, u.titleTr]));

  return ESSENTIAL_100_SPECS.map((spec, idx) => {
    const wnPos = spec.pos === "mwe" ? undefined : (spec.pos as WordNetPos);
    const wn = options.wordnet.lookup(spec.lemma, wnPos);
    const targetWords = new Set(spec.targetSenseEn.toLowerCase().match(/[a-z]{4,}/g) ?? []);
    let bestSense = wn.senses[0] ?? null;
    let bestOverlap = -1;
    for (const s of wn.senses) {
      const defWords = (s.definitions[0] ?? "").toLowerCase().match(/[a-z]{4,}/g) ?? [];
      const overlap = defWords.filter((w) => targetWords.has(w)).length;
      if (overlap > bestOverlap) {
        bestOverlap = overlap;
        bestSense = s;
      }
    }

    const osym: OsymLemmaEvidence | null = options.osymReport.evidenceByLemma[spec.lemma.toLowerCase()] ?? null;
    const examScore = osym
      ? Math.min(100, osym.distinctExamFrequency * 6 + Math.round(Math.log2(osym.tokenFrequency + 1) * 10))
      : 0;
    const domainScore = Math.min(100, spec.domainRelevance.length * 33);
    const wnBonus = bestSense ? 85 : 60;
    const priorityScore = Math.round((examScore * 0.4 + domainScore * 0.35 + wnBonus * 0.25) * 10) / 10;

    return {
      rank: idx + 1,
      unitNumber: spec.unitNumber,
      unitTitleTr: unitMap.get(spec.unitNumber) ?? `Ünite ${spec.unitNumber}`,
      senseId: spec.senseId,
      canonicalWordLabSenseId: spec.senseId,
      reusesPilotBrief: spec.reusesPilotBrief,
      lemma: spec.lemma,
      pos: spec.pos,
      senseKey: spec.senseKey,
      targetSenseEn: spec.targetSenseEn,
      conciseTr: spec.conciseTr,
      wordnetEvidence: {
        verifiedPosMatch: Boolean(bestSense),
        synsetId: bestSense?.synsetId ?? null,
        wordnetSenseId: bestSense?.senseId ?? null,
        wordnetDefinition: bestSense?.definitions[0] ?? null,
      },
      examEvidence: {
        scope: osym ? "lemma_level_not_sense_disambiguated" : "none",
        tokenFrequency: osym?.tokenFrequency ?? 0,
        questionFrequency: osym?.questionFrequency ?? 0,
        distinctExamFrequency: osym?.distinctExamFrequency ?? 0,
        yokdilDomainFrequency: osym?.yokdilDomainFrequency ?? {
          health_sciences: 0,
          natural_sciences: 0,
          social_sciences: 0,
        },
        years: osym?.years ?? [],
        reliabilityTokenCounts: osym?.reliabilityTokenCounts ?? {
          verified: 0,
          text_extracted: 0,
          ocr: 0,
        },
      },
      domainRelevance: spec.domainRelevance,
      priorityScore,
      selectionRationale: spec.selectionRationale,
      editorialStatus: "proposed" as const,
    };
  });
}

export function renderEssential100Markdown(entries: Essential100EnrichedEntry[]): string {
  const lines: string[] = [];
  lines.push("# Outklas Essential 100 — YDS & YÖKDİL için 100 Akademik Kelime (Proposed)");
  lines.push("");
  lines.push("> [!IMPORTANT]");
  lines.push("> **Editorial Status:** `proposed` (not automatically approved for public distribution).");
  lines.push("> **Canonical Sense IDs:** All 100 entries use canonical `wl-*` WordLab sense IDs (reusing all 30/30 WordLab pilot briefs + `mitigate`, `exacerbate`, `alleviate`, `precipitate` + separated explanation/proportion senses of `account for`).");
  lines.push("> **Exam Evidence Note:** Exam frequencies are lemma-level across the partial 28-document YDS/e-YDS/YÖKDİL corpus, NOT sense-disambiguated.");
  lines.push("> **Subset Guarantee:** `Essential 100 ⊂ Core 300 ⊂ Academic 1000`.");
  lines.push("");
  const posCounts = entries.reduce<Record<string, number>>((acc, e) => {
    acc[e.pos] = (acc[e.pos] ?? 0) + 1;
    return acc;
  }, {});
  lines.push(
    `**POS Balance (${entries.length} senses, 10 thematic units):** ` +
      Object.entries(posCounts)
        .map(([k, v]) => `${k}: ${v}`)
        .join(" · ") +
      ` · Pilot overlap: ${entries.filter((e) => e.reusesPilotBrief).length}/30`,
  );
  lines.push("");

  for (const unit of ESSENTIAL_100_UNITS) {
    const unitEntries = entries.filter((e) => e.unitNumber === unit.unitNumber);
    lines.push(`## ${unit.titleTr}`);
    lines.push(`_${unit.focusTr}_`);
    lines.push("");
    lines.push("| # | Sense ID | Lemma | POS | Target Sense | Türkçe Anlam | WordNet 2025 | Exam Evidence (Lemma-level Tok / Q / Exams / YÖKDİL H-N-S) | Score | Rationale |");
    lines.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const e of unitEntries) {
      const wn = e.wordnetEvidence.synsetId ? `\`${e.wordnetEvidence.synsetId}\`` : "—";
      const yd = e.examEvidence.yokdilDomainFrequency;
      const ev = `${e.examEvidence.tokenFrequency} / ${e.examEvidence.questionFrequency} / ${e.examEvidence.distinctExamFrequency} (${yd.health_sciences}-${yd.natural_sciences}-${yd.social_sciences})`;
      lines.push(
        `| ${e.rank} | \`${e.senseId}\` | **${e.lemma}** | ${e.pos} | \`${e.senseKey}\`: ${e.targetSenseEn} | ${e.conciseTr} | ${wn} | ${ev} | ${e.priorityScore} | ${e.selectionRationale} |`,
      );
    }
    lines.push("");
    lines.push(`> **Ünite ${unit.unitNumber} Kontrol Noktası:** ${unit.checkpointPromptTr}`);
    lines.push("");
  }

  return lines.join("\n");
}
