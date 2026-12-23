import type { AcademicDomain, OsymEvidenceReport, OsymLemmaEvidence } from "./osym-evidence";
import { OEWN_2025_PROVENANCE, type OfflineWordNet, type WordNetPos } from "./wordnet";

export type LexiconPos = WordNetPos | "mwe" | "unverified_lemma";

export type PriorityWeights = {
  examRelevance: number;
  academicUtility: number;
  crossDomainApplicability: number;
  semanticCollocationalValue: number;
  studentErrorData: number;
};

export const DEFAULT_PRIORITY_WEIGHTS: PriorityWeights = {
  examRelevance: 0.35,
  academicUtility: 0.2,
  crossDomainApplicability: 0.15,
  semanticCollocationalValue: 0.2,
  studentErrorData: 0.1,
};

export type PriorityBreakdown = {
  /** Normalized 0..100 score computed strictly over available (non-null) evidence signals. */
  compositeScore: number;
  /** Evidence-confidence adjusted ranking score (`compositeScore * (0.55 + 0.45 * evidenceCompleteness)`). */
  rankScore: number;
  /** Fraction of total configured weight backed by actual evidence (0..1). */
  evidenceCompleteness: number;
  /** Explicit list of evidence dimensions unavailable for this entry (never invented). */
  missingEvidence: string[];
  components: {
    examRelevance: number | null;
    academicUtility: number | null;
    crossDomainApplicability: number | null;
    semanticCollocationalValue: number | null;
    studentErrorData: number | null;
  };
};

export type LexiconCandidateEntry = {
  /** Sense-based learning unit key (canonical `wl-*` for curated senses; `olx-headword-*` for uncurated discovery headwords). */
  senseId: string;
  /** Canonical WordLab senseId when mapped to a curated sense; null for uncurated headword candidates. */
  canonicalWordLabSenseId: string | null;
  /** Distinguishes true curated senses from normalized headword discovery candidates. */
  inventoryUnitType: "curated_sense" | "headword_candidate";
  /** True ONLY when target sense has been explicitly curated/disambiguated, never inferred from WordNet headword presence alone. */
  senseVerified: boolean;
  /** Explicitly states whether exam frequency is lemma-level (not POS/sense disambiguated). */
  examEvidenceScope: "lemma_level_not_sense_disambiguated" | "none";
  lemma: string;
  canonicalForm: string;
  pos: LexiconPos;
  /** All POS categories present in WordNet 2025 for this headword (prevents misattributing e.g. know -> noun). */
  wordnetAvailablePos: WordNetPos[];
  senseKey: string;
  category: "single_word" | "phrasal_verb" | "collocation" | "multi_word_expression" | "connector_discourse";
  sources: {
    inYds4000Discovery: boolean;
    yds4000SourceIds: number[];
    curatedSupplement: boolean;
    inWordNet2025: boolean;
    wordnetSynsetId: string | null;
    wordnetSenseId: string | null;
    wordnetDefinition: string | null;
    wordnetSynonyms: string[];
    wordnetAntonyms: string[];
  };
  osymEvidence: OsymLemmaEvidence | null;
  dominantDomain: AcademicDomain | null;
  confusableWith: string[];
  priority: PriorityBreakdown;
  editorialStatus: "proposed";
};

export type SupplementalLexiconSeed = {
  lemma: string;
  pos: LexiconPos;
  senseKey: string;
  category: LexiconCandidateEntry["category"];
  domainHint?: AcademicDomain;
  confusableWith?: string[];
  rationale: string;
};

/**
 * Independently curated academic vocabulary supplements absent from YDS-4000-kelime.pdf
 * (explicitly including mitigate, exacerbate, alleviate, precipitate, and core academic/YDS terms).
 */
export const CURATED_ACADEMIC_SUPPLEMENTS: SupplementalLexiconSeed[] = [
  { lemma: "mitigate", pos: "verb", senseKey: "reduce_severity", category: "single_word", domainHint: "natural_sciences", confusableWith: ["alleviate", "militate"], rationale: "High-value academic verb absent from YDS-4000 discovery PDF" },
  { lemma: "exacerbate", pos: "verb", senseKey: "make_worse", category: "single_word", domainHint: "health_sciences", confusableWith: ["aggravate", "exaggerate"], rationale: "High-value academic verb absent from YDS-4000 discovery PDF" },
  { lemma: "alleviate", pos: "verb", senseKey: "ease_suffering", category: "single_word", domainHint: "health_sciences", confusableWith: ["mitigate", "elevate"], rationale: "High-value clinical/policy verb absent from YDS-4000 discovery PDF" },
  { lemma: "precipitate", pos: "verb", senseKey: "cause_suddenly", category: "single_word", domainHint: "social_sciences", confusableWith: ["participate", "accelerate"], rationale: "Polysemous causal academic verb (distinct from chemistry noun sense)" },
  { lemma: "corroborate", pos: "verb", senseKey: "confirm_with_evidence", category: "single_word", domainHint: "natural_sciences", confusableWith: ["collaborate"], rationale: "Academic evidence/research verb; frequent confusable with collaborate" },
  { lemma: "disparity", pos: "noun", senseKey: "marked_difference", category: "single_word", domainHint: "social_sciences", confusableWith: ["discrepancy", "despair"], rationale: "Core sociology/public-health inequality noun" },
  { lemma: "resilience", pos: "noun", senseKey: "capacity_to_recover", category: "single_word", domainHint: "natural_sciences", confusableWith: ["resistance"], rationale: "Cross-domain ecology/psychology/infrastructure noun" },
  { lemma: "precedent", pos: "noun", senseKey: "earlier_standard", category: "single_word", domainHint: "social_sciences", confusableWith: ["president", "precedence"], rationale: "Core governance/law academic noun" },
  { lemma: "repercussion", pos: "noun", senseKey: "unintended_consequence", category: "single_word", domainHint: "social_sciences", confusableWith: ["consequence"], rationale: "High-frequency academic consequence noun" },
  { lemma: "ubiquitous", pos: "adjective", senseKey: "present_everywhere", category: "single_word", domainHint: "technology_engineering", confusableWith: ["ambiguous"], rationale: "High-utility academic adjective" },
  { lemma: "stringent", pos: "adjective", senseKey: "strict_and_exacting", category: "single_word", domainHint: "social_sciences", confusableWith: ["rigid", "urgent"], rationale: "Core regulatory/scientific standards adjective" },
  { lemma: "foster", pos: "verb", senseKey: "encourage_development", category: "single_word", domainHint: "social_sciences", confusableWith: ["bolster"], rationale: "High-frequency academic policy/education verb" },
  { lemma: "threshold", pos: "noun", senseKey: "critical_point", category: "single_word", domainHint: "natural_sciences", confusableWith: ["limit"], rationale: "Cross-domain physics/climate/medicine noun" },
  { lemma: "scarcity", pos: "noun", senseKey: "insufficient_supply", category: "single_word", domainHint: "social_sciences", confusableWith: ["shortage", "sanctity"], rationale: "Core economics/ecology noun" },
  { lemma: "predominantly", pos: "adverb", senseKey: "for_the_most_part", category: "single_word", domainHint: "social_sciences", confusableWith: ["prominently"], rationale: "High-frequency academic hedging adverb" },
  { lemma: "at the expense of", pos: "mwe", senseKey: "with_loss_to", category: "multi_word_expression", domainHint: "social_sciences", rationale: "High-value academic trade-off expression" },
  { lemma: "bring about", pos: "mwe", senseKey: "cause_to_happen", category: "phrasal_verb", domainHint: "social_sciences", rationale: "Core causal phrasal verb in YDS/YÖKDİL" },
  { lemma: "give rise to", pos: "mwe", senseKey: "cause_to_exist", category: "multi_word_expression", domainHint: "natural_sciences", rationale: "Core causal academic MWE" },
  { lemma: "in light of", pos: "mwe", senseKey: "considering_evidence", category: "multi_word_expression", domainHint: "social_sciences", rationale: "Core academic evidence-framing MWE" },
  { lemma: "elicit", pos: "verb", senseKey: "draw_out_response", category: "single_word", domainHint: "health_sciences", confusableWith: ["illicit"], rationale: "Classic academic confusable pair (elicit/illicit)" },
  { lemma: "bolster", pos: "verb", senseKey: "strengthen_argument", category: "single_word", domainHint: "social_sciences", confusableWith: ["foster"], rationale: "High-utility academic argumentation verb" },
  { lemma: "ameliorate", pos: "verb", senseKey: "improve_bad_condition", category: "single_word", domainHint: "health_sciences", confusableWith: ["alleviate", "deteriorate"], rationale: "Advanced academic reform/clinical verb" },
  { lemma: "proliferate", pos: "verb", senseKey: "increase_rapidly", category: "single_word", domainHint: "natural_sciences", confusableWith: ["propagate"], rationale: "Core biology/technology growth verb" },
  { lemma: "pervasive", pos: "adjective", senseKey: "spreading_widely", category: "single_word", domainHint: "social_sciences", confusableWith: ["persuasive"], rationale: "Classic YDS confusable pair (pervasive/persuasive)" },
];

export const CONFUSABLE_GROUPS: Record<string, string[]> = {
  adapt: ["adopt", "adept"],
  adopt: ["adapt", "adept"],
  adverse: ["averse"],
  affect: ["effect"],
  effect: ["affect"],
  alleviate: ["mitigate", "elevate"],
  ambiguous: ["ambivalent", "ubiquitous"],
  complement: ["compliment"],
  compliment: ["complement"],
  comprehensive: ["comprehensible"],
  continual: ["continuous"],
  continuous: ["continual"],
  corroborate: ["collaborate"],
  credible: ["creditable", "credulous"],
  discrepancy: ["disparity"],
  disparity: ["discrepancy"],
  economic: ["economical"],
  economical: ["economic"],
  elicit: ["illicit"],
  eminent: ["imminent"],
  imminent: ["eminent"],
  exacerbate: ["exaggerate", "aggravate"],
  imply: ["infer"],
  infer: ["imply"],
  mitigate: ["militate", "alleviate"],
  pervasive: ["persuasive"],
  precedent: ["president", "precedence"],
  precipitate: ["participate"],
  principal: ["principle"],
  principle: ["principal"],
  respectable: ["respective", "respectful"],
  respective: ["respectable", "respectful"],
  susceptible: ["suspicious"],
};

/**
 * Transparent, configurable priority computation.
 * Missing signals remain `null` and are listed in `missingEvidence` — NEVER fabricated.
 */
export function computePriorityBreakdown(
  input: {
    osym: OsymLemmaEvidence | null;
    inWordNet: boolean;
    wordnetHasRelations: boolean;
    isMweOrCollocation: boolean;
    isAcademicLengthOrSupplement: boolean;
    studentErrorRate?: number | null;
  },
  weights: PriorityWeights = DEFAULT_PRIORITY_WEIGHTS,
): PriorityBreakdown {
  const missingEvidence: string[] = [];

  // 1. Exam relevance (verified ÖSYM corpus evidence only)
  let examRelevance: number | null = null;
  if (input.osym && input.osym.totalFrequency > 0) {
    const docScore = Math.min(40, input.osym.distinctDocumentCount * 7);
    const freqScore = Math.min(35, Math.round(Math.log2(input.osym.totalFrequency + 1) * 8));
    const vocabOptionBonus = Math.min(
      25,
      (input.osym.sectionCounts.vocabulary ?? 0) * 5 + Math.min(10, input.osym.optionFrequency * 2),
    );
    examRelevance = Math.min(100, docScore + freqScore + vocabOptionBonus);
  } else {
    missingEvidence.push("osym_exam_evidence");
  }

  // 2. Academic utility (WordNet presence + academic register proxy)
  let academicUtility: number | null = null;
  if (input.inWordNet || input.isAcademicLengthOrSupplement) {
    academicUtility = (input.inWordNet ? 55 : 25) + (input.isAcademicLengthOrSupplement ? 35 : 15);
  } else {
    missingEvidence.push("wordnet_lexical_verification");
  }

  // 3. Cross-domain applicability (distinct academic domains in ÖSYM evidence)
  let crossDomainApplicability: number | null = null;
  if (input.osym) {
    const activeDomains = (["health_sciences", "natural_sciences", "social_sciences", "technology_engineering"] as const).filter(
      (d) => (input.osym!.domainCounts[d] ?? 0) > 0,
    ).length;
    crossDomainApplicability = activeDomains > 0 ? Math.min(100, activeDomains * 25) : 20;
  } else {
    missingEvidence.push("cross_domain_corpus_distribution");
  }

  // 4. Semantic & collocational learning value
  let semanticCollocationalValue: number | null = null;
  if (input.inWordNet || input.isMweOrCollocation) {
    semanticCollocationalValue =
      40 + (input.wordnetHasRelations ? 35 : 0) + (input.isMweOrCollocation ? 25 : 10);
  } else {
    missingEvidence.push("semantic_relation_evidence");
  }

  // 5. Student error telemetry (explicitly null when unavailable — never fabricated)
  let studentErrorData: number | null = null;
  if (typeof input.studentErrorRate === "number" && Number.isFinite(input.studentErrorRate)) {
    studentErrorData = Math.max(0, Math.min(100, Math.round(input.studentErrorRate * 100)));
  } else {
    missingEvidence.push("student_error_data");
  }

  const pairs: [number | null, number][] = [
    [examRelevance, weights.examRelevance],
    [academicUtility, weights.academicUtility],
    [crossDomainApplicability, weights.crossDomainApplicability],
    [semanticCollocationalValue, weights.semanticCollocationalValue],
    [studentErrorData, weights.studentErrorData],
  ];

  const totalWeight = pairs.reduce((s, [, w]) => s + w, 0);
  let weightedSum = 0;
  let availableWeight = 0;
  for (const [val, w] of pairs) {
    if (val !== null) {
      weightedSum += val * w;
      availableWeight += w;
    }
  }

  const compositeScore = availableWeight > 0 ? Math.round((weightedSum / availableWeight) * 10) / 10 : 0;
  const evidenceCompleteness = totalWeight > 0 ? Math.round((availableWeight / totalWeight) * 100) / 100 : 0;
  const rankScore = Math.round(compositeScore * (0.55 + 0.45 * evidenceCompleteness) * 10) / 10;

  return {
    compositeScore,
    rankScore,
    evidenceCompleteness,
    missingEvidence,
    components: {
      examRelevance,
      academicUtility,
      crossDomainApplicability,
      semanticCollocationalValue,
      studentErrorData,
    },
  };
}

export type DiscoveryInputCandidate = {
  sourceId: number;
  canonicalForm: string;
  category: string;
};

export type OutklasLexiconInventory = {
  generatedAt: string;
  version: string;
  wordnetProvenance: typeof OEWN_2025_PROVENANCE;
  priorityWeights: PriorityWeights;
  stats: {
    totalCandidates: number;
    fromYds4000Discovery: number;
    fromCuratedSupplements: number;
    overlapBetweenDiscoveryAndSupplements: number;
    overlapLemmas: string[];
    curatedSenseCount: number;
    headwordCandidateCount: number;
    wordnetVerifiedCount: number;
    osymMatchedCount: number;
  };
  entries: LexiconCandidateEntry[];
};

function dominantDomainFor(osym: OsymLemmaEvidence | null, hint?: AcademicDomain): AcademicDomain | null {
  if (osym) {
    const specific: AcademicDomain[] = ["health_sciences", "natural_sciences", "social_sciences", "technology_engineering"];
    specific.sort((a, b) => (osym.domainCounts[b] ?? 0) - (osym.domainCounts[a] ?? 0));
    if ((osym.domainCounts[specific[0]] ?? 0) > 0) return specific[0];
    if ((osym.domainCounts.general_academic ?? 0) > 0) return "general_academic";
  }
  return hint ?? null;
}

/**
 * Builds the proprietary Outklas sense-based candidate inventory from:
 * 1. Read-only YDS-4000 discovery candidates (excluding low_priority & invalid_or_ambiguous)
 * 2. Independently curated academic supplements (mitigate, exacerbate, alleviate, precipitate, etc.)
 * 3. Offline Open English WordNet 2025 verification
 * 4. Deterministic ÖSYM corpus lexical evidence
 */
export function buildOutklasLexiconInventory(options: {
  discoveryCandidates: DiscoveryInputCandidate[];
  wordnet: OfflineWordNet;
  osymReport: OsymEvidenceReport;
  weights?: PriorityWeights;
  studentErrorByLemma?: Map<string, number>;
}): OutklasLexiconInventory {
  const weights = options.weights ?? DEFAULT_PRIORITY_WEIGHTS;
  const byCanonical = new Map<string, { sourceIds: number[]; category: string }>();

  for (const c of options.discoveryCandidates) {
    if (c.category === "low_priority" || c.category === "invalid_or_ambiguous") continue;
    const norm = c.canonicalForm.trim().toLowerCase();
    if (!norm) continue;
    const existing = byCanonical.get(norm);
    if (existing) {
      existing.sourceIds.push(c.sourceId);
    } else {
      byCanonical.set(norm, { sourceIds: [c.sourceId], category: c.category });
    }
  }

  const supplementMap = new Map<string, SupplementalLexiconSeed>();
  for (const sup of CURATED_ACADEMIC_SUPPLEMENTS) {
    supplementMap.set(sup.lemma.toLowerCase(), sup);
  }

  const allLemmas = new Set<string>([...byCanonical.keys(), ...supplementMap.keys()]);
  const entries: LexiconCandidateEntry[] = [];

  for (const lemma of [...allLemmas].sort()) {
    const disc = byCanonical.get(lemma);
    const sup = supplementMap.get(lemma);
    const category = (sup?.category ?? disc?.category ?? "single_word") as LexiconCandidateEntry["category"];
    const isMwe = category !== "single_word" && lemma.includes(" ");

    const wn = options.wordnet.lookup(lemma, sup && sup.pos !== "mwe" && sup.pos !== "unverified_lemma" ? sup.pos : undefined);
    const wordnetAvailablePos = [...new Set(wn.senses.map((s) => s.pos))];
    const primarySense = sup ? wn.senses[0] ?? null : null;
    // CRITICAL: Never assign wn.senses[0].pos (often "noun" for verbs like know/compare/keep) to uncurated headwords!
    const pos: LexiconPos = sup?.pos ?? (isMwe ? "mwe" : wordnetAvailablePos.length === 1 ? wordnetAvailablePos[0] : "unverified_lemma");
    const senseKey = sup?.senseKey ?? "uncurated_headword";
    const canonicalWordLabSenseId = sup ? `wl-${lemma.replace(/[^a-z0-9]+/g, "-")}-${pos === "verb" ? "v" : pos === "noun" ? "n" : pos === "adjective" ? "adj" : pos === "adverb" ? "adv" : "mwe"}-${senseKey.split("_")[0]}` : null;
    const senseId = canonicalWordLabSenseId ?? `olx-headword-${lemma.replace(/[^a-z0-9]+/g, "-")}`;

    const osym = options.osymReport.evidenceByLemma[lemma] ?? null;
    const wordnetHasRelations = Boolean(
      wn.senses.some(
        (s) => s.synonyms.length > 0 || s.antonyms.length > 0 || s.semanticRelations.hypernyms.length > 0,
      ),
    );

    const priority = computePriorityBreakdown(
      {
        osym,
        inWordNet: wn.found,
        wordnetHasRelations,
        isMweOrCollocation: isMwe || category === "collocation" || category === "phrasal_verb",
        isAcademicLengthOrSupplement: Boolean(sup) || lemma.length >= 7,
        studentErrorRate: options.studentErrorByLemma?.get(lemma) ?? null,
      },
      weights,
    );

    const confusableWith = [...new Set([...(sup?.confusableWith ?? []), ...(CONFUSABLE_GROUPS[lemma] ?? [])])];

    entries.push({
      senseId,
      canonicalWordLabSenseId,
      inventoryUnitType: sup ? "curated_sense" : "headword_candidate",
      senseVerified: Boolean(sup),
      examEvidenceScope: osym ? "lemma_level_not_sense_disambiguated" : "none",
      lemma,
      canonicalForm: lemma,
      pos,
      wordnetAvailablePos,
      senseKey,
      category,
      sources: {
        inYds4000Discovery: Boolean(disc),
        yds4000SourceIds: disc?.sourceIds ?? [],
        curatedSupplement: Boolean(sup),
        inWordNet2025: wn.found,
        wordnetSynsetId: primarySense?.synsetId ?? null,
        wordnetSenseId: primarySense?.senseId ?? null,
        wordnetDefinition: primarySense?.definitions[0] ?? null,
        wordnetSynonyms: primarySense?.synonyms.slice(0, 6) ?? [],
        wordnetAntonyms: primarySense?.antonyms.slice(0, 6) ?? [],
      },
      osymEvidence: osym,
      dominantDomain: dominantDomainFor(osym, sup?.domainHint),
      confusableWith,
      priority,
      editorialStatus: "proposed",
    });
  }

  // Deterministic ranking: evidence-adjusted rankScore desc, distinct ÖSYM docs desc, lemma asc
  entries.sort(
    (a, b) =>
      b.priority.rankScore - a.priority.rankScore ||
      (b.osymEvidence?.distinctDocumentCount ?? 0) - (a.osymEvidence?.distinctDocumentCount ?? 0) ||
      a.lemma.localeCompare(b.lemma),
  );

  const overlapLemmas = CURATED_ACADEMIC_SUPPLEMENTS.filter((s) =>
    byCanonical.has(s.lemma.toLowerCase()),
  ).map((s) => s.lemma);

  return {
    generatedAt: new Date().toISOString(),
    version: "lexicon.v1",
    wordnetProvenance: OEWN_2025_PROVENANCE,
    priorityWeights: weights,
    stats: {
      totalCandidates: entries.length,
      fromYds4000Discovery: byCanonical.size,
      fromCuratedSupplements: CURATED_ACADEMIC_SUPPLEMENTS.length,
      overlapBetweenDiscoveryAndSupplements: overlapLemmas.length,
      overlapLemmas,
      curatedSenseCount: entries.filter((e) => e.inventoryUnitType === "curated_sense").length,
      headwordCandidateCount: entries.filter((e) => e.inventoryUnitType === "headword_candidate").length,
      wordnetVerifiedCount: entries.filter((e) => e.sources.inWordNet2025).length,
      osymMatchedCount: entries.filter((e) => e.osymEvidence !== null).length,
    },
    entries,
  };
}
