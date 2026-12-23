import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type AcademicDomain =
  | "health_sciences"
  | "natural_sciences"
  | "social_sciences"
  | "technology_engineering"
  | "general_academic";

export type SourceReliability = "verified" | "text_extracted" | "ocr";

export type OsymDocumentMeta = {
  slug: string;
  fileUsed: string;
  reliability: SourceReliability;
  year: number | null;
  examFamily: "YDS" | "e-YDS" | "YÖKDİL";
  yokdilDomain?: "health_sciences" | "natural_sciences" | "social_sciences";
  rawQuestionOrPageCount: number;
  uniqueQuestionsCounted: number;
  duplicateQuestionsSkipped: number;
  passageCount: number;
};

export type OsymLemmaEvidence = {
  lemma: string;
  isMwe: boolean;
  /** Total token occurrences across deduplicated stems, options, passages, and YÖKDİL text layers. */
  tokenFrequency: number;
  /** Backwards-compatible alias for tokenFrequency. */
  totalFrequency: number;
  /** Count of unique questions / YÖKDİL pages in which the lemma appears at least once. */
  questionFrequency: number;
  /** Count of distinct exam documents containing the lemma. */
  distinctExamFrequency: number;
  /** Backwards-compatible alias for distinctExamFrequency. */
  distinctDocumentCount: number;
  stemFrequency: number;
  optionFrequency: number;
  passageFrequency: number;
  yokdilTokenFrequency: number;
  yokdilDomainFrequency: {
    health_sciences: number;
    natural_sciences: number;
    social_sciences: number;
  };
  reliabilityTokenCounts: Record<SourceReliability, number>;
  years: number[];
  documentSlugs: string[];
  sectionCounts: Record<string, number>;
  domainCounts: Record<AcademicDomain, number>;
};

export type DuplicateAuditSummary = {
  rawQuestionsScanned: number;
  uniqueQuestionsCounted: number;
  duplicateQuestionInstancesSkipped: number;
  duplicateQuestionGroups: number;
  rawDocPassagesScanned: number;
  uniquePassagesGlobal: number;
  duplicatePassageInstancesSkipped: number;
  overlapPairs: Record<string, number>;
};

export type YokdilDocumentTextInput = {
  slug: string;
  file: string;
  year: number | null;
  domain: "health_sciences" | "natural_sciences" | "social_sciences";
  pages: string[];
};

export type OsymEvidenceReport = {
  generatedAt: string;
  rootCauseOfZeroPreviousMatches: string;
  deduplication: DuplicateAuditSummary;
  corpusCoverage: {
    documentsScanned: number;
    ydsDocuments: number;
    eydsDocuments: number;
    yokdilDocuments: number;
    yokdilByDomain: {
      health_sciences: { exams: number; pages: number; years: number[] };
      natural_sciences: { exams: number; pages: number; years: number[] };
      social_sciences: { exams: number; pages: number; years: number[] };
    };
    totalQuestionsScanned: number;
    uniqueQuestionsCounted: number;
    uniquePassagesScanned: number;
    yearsCovered: number[];
    reliabilityBreakdown: Record<SourceReliability, number>;
    documents: OsymDocumentMeta[];
  };
  limitations: string[];
  totalDistinctLemmasMatched: number;
  totalDistinctMwesMatched: number;
  evidenceByLemma: Record<string, OsymLemmaEvidence>;
};

type RawReconstructEntry = {
  question?: {
    number?: number;
    section?: string;
    stimulusKey?: string | null;
    stimulus?: string | null;
    stem?: string | null;
    options?: Record<string, string> | null;
  };
};

const DOMAIN_KEYWORDS: Record<Exclude<AcademicDomain, "general_academic">, RegExp> = {
  health_sciences:
    /\b(patient|patients|disease|diseases|clinical|medical|medicine|hospital|virus|viral|bacteria|bacterial|immune|vaccine|therapy|treatment|symptom|symptoms|diagnosis|cancer|cardiovascular|neuron|brain|mental|obesity|nutrition|diet|drug|drugs|epidemic|mortality|health|organ|cell|cells|tissue|genetic|gene|genes|infection)\b/i,
  natural_sciences:
    /\b(climate|species|ecosystem|habitat|ocean|marine|atmosphere|carbon|glacial|geological|volcanic|earthquake|planet|galaxy|star|stars|solar|physics|quantum|molecule|chemical|fossil|evolution|biodiversity|wildlife|forest|drought|soil|river|energy|radiation|astronomy|biology|botanical|agriculture)\b/i,
  social_sciences:
    /\b(society|social|economic|economy|political|policy|government|history|historical|culture|cultural|education|school|language|linguistic|psychology|psychological|law|legal|court|urban|population|migration|trade|market|inequality|democracy|institution|archaeology|civilization|sociology|media|literature)\b/i,
  technology_engineering:
    /\b(algorithm|software|digital|computer|computing|network|satellite|robot|robotics|artificial intelligence|cyber|internet|infrastructure|engineering|sensor|battery|semiconductor|automation|data|device|devices|telecommunication|aircraft|railway)\b/i,
};

const IRREGULAR_LEMMAS: Record<string, string> = {
  arose: "arise", arisen: "arise", became: "become", began: "begin", begun: "begin",
  bore: "bear", borne: "bear", brought: "bring", built: "build", caught: "catch",
  chose: "choose", chosen: "choose", dealt: "deal", drawn: "draw", drew: "draw",
  driven: "drive", drove: "drive", fell: "fall", fallen: "fall", found: "find",
  forbade: "forbid", forbidden: "forbid", grew: "grow", grown: "grow", held: "hold",
  kept: "keep", knew: "know", known: "know", laid: "lay", led: "lead", left: "leave",
  lost: "lose", made: "make", meant: "mean", met: "meet", overcame: "overcome",
  paid: "pay", ran: "run", rose: "rise", risen: "rise", sought: "seek", sent: "send",
  shook: "shake", shaken: "shake", shown: "show", sold: "sell", spent: "spend",
  stood: "stand", struck: "strike", taken: "take", took: "take", taught: "teach",
  thought: "think", threw: "throw", thrown: "throw", understood: "understand",
  underwent: "undergo", undergone: "undergo", withdrew: "withdraw", withdrawn: "withdraw",
  withstood: "withstand", worn: "wear", wrote: "write", written: "write",
  criteria: "criterion", phenomena: "phenomenon", analyses: "analysis", crises: "crisis",
  hypotheses: "hypothesis", indices: "index", stimuli: "stimulus",
};

const STOPWORDS = new Set([
  "the", "and", "for", "that", "this", "with", "from", "have", "has", "had", "was", "were",
  "are", "been", "being", "will", "would", "could", "should", "may", "might", "must", "can",
  "not", "but", "into", "onto", "over", "under", "about", "above", "below", "between", "among",
  "through", "during", "before", "after", "while", "when", "where", "which", "who", "whom",
  "whose", "what", "why", "how", "than", "then", "there", "their", "they", "them", "these",
  "those", "such", "more", "most", "some", "many", "much", "very", "also", "only", "just",
  "even", "well", "back", "down", "still", "each", "other", "both", "same", "all", "any",
  "one", "two", "three", "four", "five", "first", "second", "third", "new", "old", "used",
  "its", "our", "your", "his", "her", "she", "him", "you", "because", "although", "though",
  "however", "therefore", "thus", "since", "until", "unless", "whether", "either", "neither",
]);

export function classifyAcademicDomain(text: string): AcademicDomain {
  const scores: { domain: Exclude<AcademicDomain, "general_academic">; hits: number }[] = [
    { domain: "health_sciences", hits: (text.match(new RegExp(DOMAIN_KEYWORDS.health_sciences.source, "gi")) ?? []).length },
    { domain: "natural_sciences", hits: (text.match(new RegExp(DOMAIN_KEYWORDS.natural_sciences.source, "gi")) ?? []).length },
    { domain: "social_sciences", hits: (text.match(new RegExp(DOMAIN_KEYWORDS.social_sciences.source, "gi")) ?? []).length },
    { domain: "technology_engineering", hits: (text.match(new RegExp(DOMAIN_KEYWORDS.technology_engineering.source, "gi")) ?? []).length },
  ];
  scores.sort((a, b) => b.hits - a.hits);
  return scores[0].hits > 0 ? scores[0].domain : "general_academic";
}

/** Deterministic inflection normalization against a known target lemma set. */
export function lemmatizeToken(rawToken: string, knownTargetSet: Set<string>): string | null {
  const token = rawToken.toLowerCase();
  if (token.length < 3 || STOPWORDS.has(token)) return null;
  if (knownTargetSet.has(token)) return token;
  if (IRREGULAR_LEMMAS[token] && knownTargetSet.has(IRREGULAR_LEMMAS[token])) {
    return IRREGULAR_LEMMAS[token];
  }

  const candidates: string[] = [];
  if (token.endsWith("ies") && token.length > 4) candidates.push(`${token.slice(0, -3)}y`);
  if (token.endsWith("ied") && token.length > 4) candidates.push(`${token.slice(0, -3)}y`);
  if (token.endsWith("es") && token.length > 4) candidates.push(token.slice(0, -2), token.slice(0, -1));
  if (token.endsWith("s") && token.length > 3 && !token.endsWith("ss")) candidates.push(token.slice(0, -1));
  if (token.endsWith("ed") && token.length > 4) {
    candidates.push(token.slice(0, -2), token.slice(0, -1));
    const stem = token.slice(0, -2);
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      candidates.push(stem.slice(0, -1));
    }
  }
  if (token.endsWith("ing") && token.length > 5) {
    const stem = token.slice(0, -3);
    candidates.push(stem, `${stem}e`);
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      candidates.push(stem.slice(0, -1));
    }
  }

  for (const c of candidates) {
    if (knownTargetSet.has(c)) return c;
  }
  return null;
}

function parseYearFromSlug(slug: string): number | null {
  const m = slug.match(/\b(20\d{2})\b/);
  return m ? Number.parseInt(m[1], 10) : null;
}

function tokenizeWords(text: string): string[] {
  return text.toLowerCase().match(/[a-z]{3,}/g) ?? [];
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeFingerprint(text: string): string {
  return createHash("sha256")
    .update(text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())
    .digest("hex")
    .slice(0, 16);
}

/**
 * Deterministically extracts deduplicated, reliability-tagged lexical evidence from:
 * 1. Reconstructed YDS & e-YDS documents under `.data/analysis/<slug>/reconstruct/`
 * 2. Optional deterministically extracted YÖKDİL domain PDFs (Health, Science, Social Sciences)
 * Never stores or redistributes any copyrighted question or passage text.
 */
export function extractOsymLexicalEvidence(options: {
  rootDir?: string;
  targetSingleWords: string[];
  targetMwes: string[];
  yokdilDocuments?: YokdilDocumentTextInput[];
}): OsymEvidenceReport {
  const rootDir = options.rootDir ?? process.cwd();
  const analysisDir = path.join(rootDir, ".data", "analysis");
  const singleSet = new Set(options.targetSingleWords.map((w) => w.toLowerCase().trim()).filter(Boolean));
  const mweList = [...new Set(options.targetMwes.map((m) => m.toLowerCase().trim()).filter((m) => m.includes(" ")))];

  const mweMatchers = mweList.map((mwe) => {
    const parts = mwe.split(/\s+/);
    const first = parts[0];
    const rest = parts.slice(1).map(escapeRegex).join("\\s+");
    const firstPattern = first.length >= 3 ? `${escapeRegex(first)}(?:s|es|ed|d|ing)?` : escapeRegex(first);
    return {
      mwe,
      regex: new RegExp(`\\b${firstPattern}\\s+${rest}\\b`, "gi"),
    };
  });

  type MutableEvidence = {
    isMwe: boolean;
    tokenFrequency: number;
    questionUnitIds: Set<string>;
    stemFrequency: number;
    optionFrequency: number;
    passageFrequency: number;
    yokdilTokenFrequency: number;
    yokdilDomainFrequency: {
      health_sciences: number;
      natural_sciences: number;
      social_sciences: number;
    };
    reliabilityTokenCounts: Record<SourceReliability, number>;
    docs: Set<string>;
    years: Set<number>;
    sectionCounts: Record<string, number>;
    domainCounts: Record<AcademicDomain, number>;
  };

  const evidenceMap = new Map<string, MutableEvidence>();

  const recordHit = (params: {
    lemma: string;
    isMwe: boolean;
    slot: "stem" | "option" | "passage" | "yokdil_page";
    unitId: string;
    docSlug: string;
    year: number | null;
    section: string;
    domain: AcademicDomain;
    reliability: SourceReliability;
    yokdilDomain?: "health_sciences" | "natural_sciences" | "social_sciences";
    count?: number;
  }) => {
    const count = params.count ?? 1;
    let entry = evidenceMap.get(params.lemma);
    if (!entry) {
      entry = {
        isMwe: params.isMwe,
        tokenFrequency: 0,
        questionUnitIds: new Set(),
        stemFrequency: 0,
        optionFrequency: 0,
        passageFrequency: 0,
        yokdilTokenFrequency: 0,
        yokdilDomainFrequency: { health_sciences: 0, natural_sciences: 0, social_sciences: 0 },
        reliabilityTokenCounts: { verified: 0, text_extracted: 0, ocr: 0 },
        docs: new Set(),
        years: new Set(),
        sectionCounts: {},
        domainCounts: {
          health_sciences: 0,
          natural_sciences: 0,
          social_sciences: 0,
          technology_engineering: 0,
          general_academic: 0,
        },
      };
      evidenceMap.set(params.lemma, entry);
    }
    entry.tokenFrequency += count;
    entry.questionUnitIds.add(params.unitId);
    if (params.slot === "stem") entry.stemFrequency += count;
    else if (params.slot === "option") entry.optionFrequency += count;
    else if (params.slot === "passage") entry.passageFrequency += count;
    else {
      entry.yokdilTokenFrequency += count;
      if (params.yokdilDomain) entry.yokdilDomainFrequency[params.yokdilDomain] += count;
    }
    entry.reliabilityTokenCounts[params.reliability] += count;
    entry.docs.add(params.docSlug);
    if (params.year !== null) entry.years.add(params.year);
    entry.sectionCounts[params.section] = (entry.sectionCounts[params.section] ?? 0) + count;
    entry.domainCounts[params.domain] += count;
  };

  const scanText = (params: {
    text: string;
    slot: "stem" | "option" | "passage" | "yokdil_page";
    unitId: string;
    docSlug: string;
    year: number | null;
    section: string;
    domain: AcademicDomain;
    reliability: SourceReliability;
    yokdilDomain?: "health_sciences" | "natural_sciences" | "social_sciences";
  }) => {
    if (!params.text) return;
    for (const tok of tokenizeWords(params.text)) {
      const lemma = lemmatizeToken(tok, singleSet);
      if (lemma) recordHit({ ...params, lemma, isMwe: false, count: 1 });
    }
    for (const { mwe, regex } of mweMatchers) {
      const matches = params.text.match(regex);
      if (matches && matches.length > 0) {
        recordHit({ ...params, lemma: mwe, isMwe: true, count: matches.length });
      }
    }
  };

  const documents: OsymDocumentMeta[] = [];
  const globalQuestionFingerprints = new Map<string, string[]>();
  const globalPassageFingerprints = new Set<string>();
  let rawQuestionsScanned = 0;
  let uniqueQuestionsCounted = 0;
  let duplicateQuestionInstancesSkipped = 0;
  let rawDocPassagesScanned = 0;
  let duplicatePassageInstancesSkipped = 0;

  if (existsSync(analysisDir)) {
    const subdirs = readdirSync(analysisDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !["cache", "logs", "pglite"].includes(d.name))
      .map((d) => d.name)
      .sort();

    for (const slug of subdirs) {
      const reconDir = path.join(analysisDir, slug, "reconstruct");
      if (!existsSync(reconDir)) continue;

      const candidateFiles: { file: string; reliability: SourceReliability }[] = [
        { file: "questions-verified.json", reliability: "verified" },
        { file: "questions-text.json", reliability: "text_extracted" },
        { file: "questions-ocr.json", reliability: "ocr" },
      ];
      const chosen = candidateFiles.find((c) => existsSync(path.join(reconDir, c.file)));
      if (!chosen) continue;

      const raw = JSON.parse(readFileSync(path.join(reconDir, chosen.file), "utf8")) as RawReconstructEntry[];
      if (!Array.isArray(raw)) continue;

      const year = parseYearFromSlug(slug);
      const examFamily: "YDS" | "e-YDS" = slug.startsWith("e-yds") ? "e-YDS" : "YDS";
      const seenPassagesInDoc = new Set<string>();
      let docUniqueQ = 0;
      let docDupQ = 0;

      for (let qIdx = 0; qIdx < raw.length; qIdx++) {
        const q = raw[qIdx]?.question;
        if (!q) continue;
        rawQuestionsScanned += 1;

        const section = q.section ?? "unknown";
        const optionsSorted = Object.values(q.options ?? {})
          .map((v) => String(v).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())
          .sort()
          .join("|");
        const stemClean = (q.stem ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
        const combinedKey = `${stemClean}|${optionsSorted}`;
        const qFp = normalizeFingerprint(combinedKey);

        // Deduplicate ONLY when the question has non-trivial content (>= 25 chars) and was already seen
        const prevDocs = globalQuestionFingerprints.get(qFp);
        if (combinedKey.length >= 25 && prevDocs) {
          prevDocs.push(slug);
          duplicateQuestionInstancesSkipped += 1;
          docDupQ += 1;
          continue;
        }
        globalQuestionFingerprints.set(qFp, [slug]);
        uniqueQuestionsCounted += 1;
        docUniqueQ += 1;

        const unitId = `${slug}:q:${q.number ?? qIdx}`;
        const combinedForDomain = `${q.stimulus ?? ""} ${q.stem ?? ""}`;
        const domain = classifyAcademicDomain(combinedForDomain);

        if (q.stimulus && q.stimulus.trim().length > 40) {
          const pFp = normalizeFingerprint(q.stimulus);
          if (!seenPassagesInDoc.has(pFp)) {
            seenPassagesInDoc.add(pFp);
            rawDocPassagesScanned += 1;
            if (globalPassageFingerprints.has(pFp)) {
              duplicatePassageInstancesSkipped += 1;
            } else {
              globalPassageFingerprints.add(pFp);
              scanText({
                text: q.stimulus,
                slot: "passage",
                unitId: `passage:${pFp}`,
                docSlug: slug,
                year,
                section,
                domain,
                reliability: chosen.reliability,
              });
            }
          }
        }

        if (q.stem) {
          scanText({
            text: q.stem,
            slot: "stem",
            unitId,
            docSlug: slug,
            year,
            section,
            domain,
            reliability: chosen.reliability,
          });
        }

        if (q.options && typeof q.options === "object") {
          for (const optText of Object.values(q.options)) {
            if (typeof optText === "string") {
              scanText({
                text: optText,
                slot: "option",
                unitId,
                docSlug: slug,
                year,
                section,
                domain,
                reliability: chosen.reliability,
              });
            }
          }
        }
      }

      documents.push({
        slug,
        fileUsed: chosen.file,
        reliability: chosen.reliability,
        year,
        examFamily,
        rawQuestionOrPageCount: raw.length,
        uniqueQuestionsCounted: docUniqueQ,
        duplicateQuestionsSkipped: docDupQ,
        passageCount: seenPassagesInDoc.size,
      });
    }
  }

  // Incorporate deterministic YÖKDİL domain PDFs (if provided)
  const yokdilByDomain = {
    health_sciences: { exams: 0, pages: 0, years: [] as number[] },
    natural_sciences: { exams: 0, pages: 0, years: [] as number[] },
    social_sciences: { exams: 0, pages: 0, years: [] as number[] },
  };

  for (const ydoc of options.yokdilDocuments ?? []) {
    let contentPages = 0;
    for (let pIdx = 0; pIdx < ydoc.pages.length; pIdx++) {
      const pageTextStr = ydoc.pages[pIdx];
      if (!pageTextStr || pageTextStr.trim().length < 80) continue;
      contentPages += 1;
      scanText({
        text: pageTextStr,
        slot: "yokdil_page",
        unitId: `${ydoc.slug}:p:${pIdx + 1}`,
        docSlug: ydoc.slug,
        year: ydoc.year,
        section: "yokdil_booklet",
        domain: ydoc.domain,
        reliability: "text_extracted",
        yokdilDomain: ydoc.domain,
      });
    }
    yokdilByDomain[ydoc.domain].exams += 1;
    yokdilByDomain[ydoc.domain].pages += contentPages;
    if (ydoc.year !== null && !yokdilByDomain[ydoc.domain].years.includes(ydoc.year)) {
      yokdilByDomain[ydoc.domain].years.push(ydoc.year);
      yokdilByDomain[ydoc.domain].years.sort((a, b) => a - b);
    }
    documents.push({
      slug: ydoc.slug,
      fileUsed: ydoc.file,
      reliability: "text_extracted",
      year: ydoc.year,
      examFamily: "YÖKDİL",
      yokdilDomain: ydoc.domain,
      rawQuestionOrPageCount: contentPages,
      uniqueQuestionsCounted: contentPages,
      duplicateQuestionsSkipped: 0,
      passageCount: 0,
    });
  }

  const overlapPairs: Record<string, number> = {};
  let duplicateQuestionGroups = 0;
  for (const docs of globalQuestionFingerprints.values()) {
    if (docs.length <= 1) continue;
    duplicateQuestionGroups += 1;
    const uniq = [...new Set(docs)].sort();
    const key = uniq.length > 1 ? uniq.join(" <-> ") : `${uniq[0]} (intra-doc)`;
    overlapPairs[key] = (overlapPairs[key] ?? 0) + 1;
  }

  const reliabilityBreakdown: Record<SourceReliability, number> = {
    verified: 0,
    text_extracted: 0,
    ocr: 0,
  };
  for (const d of documents) reliabilityBreakdown[d.reliability] += 1;

  const evidenceByLemma: Record<string, OsymLemmaEvidence> = {};
  let singleMatched = 0;
  let mweMatched = 0;

  for (const [lemma, data] of evidenceMap.entries()) {
    if (data.isMwe) mweMatched += 1;
    else singleMatched += 1;
    evidenceByLemma[lemma] = {
      lemma,
      isMwe: data.isMwe,
      tokenFrequency: data.tokenFrequency,
      totalFrequency: data.tokenFrequency,
      questionFrequency: data.questionUnitIds.size,
      distinctExamFrequency: data.docs.size,
      distinctDocumentCount: data.docs.size,
      stemFrequency: data.stemFrequency,
      optionFrequency: data.optionFrequency,
      passageFrequency: data.passageFrequency,
      yokdilTokenFrequency: data.yokdilTokenFrequency,
      yokdilDomainFrequency: data.yokdilDomainFrequency,
      reliabilityTokenCounts: data.reliabilityTokenCounts,
      years: [...data.years].sort((a, b) => a - b),
      documentSlugs: [...data.docs].sort(),
      sectionCounts: data.sectionCounts,
      domainCounts: data.domainCounts,
    };
  }

  const yearsCovered = [...new Set(documents.map((d) => d.year).filter((y): y is number => y !== null))].sort(
    (a, b) => a - b,
  );

  return {
    generatedAt: new Date().toISOString(),
    rootCauseOfZeroPreviousMatches:
      "The earlier WordLab candidate report read `.data/analysis/_corpus/yds-dna-v1.json` looking for `vocab:*` concept keys. However, `yds-dna-v1.json` only aggregates skill/grammar taxonomy concepts (`skill:*`, `grammar:*`, `section:*`) across 4 analyzed exams (`yds-2018`, `yds-2018-2`, `yds-2023-10`, `yds-2024-11`) and contains zero `vocab:` keys. Full lexical evidence resides in the 19 reconstructed YDS/e-YDS artifacts and the 9 YÖKDİL PDF text layers.",
    deduplication: {
      rawQuestionsScanned,
      uniqueQuestionsCounted,
      duplicateQuestionInstancesSkipped,
      duplicateQuestionGroups,
      rawDocPassagesScanned,
      uniquePassagesGlobal: globalPassageFingerprints.size,
      duplicatePassageInstancesSkipped,
      overlapPairs,
    },
    corpusCoverage: {
      documentsScanned: documents.length,
      ydsDocuments: documents.filter((d) => d.examFamily === "YDS").length,
      eydsDocuments: documents.filter((d) => d.examFamily === "e-YDS").length,
      yokdilDocuments: documents.filter((d) => d.examFamily === "YÖKDİL").length,
      yokdilByDomain,
      totalQuestionsScanned: rawQuestionsScanned,
      uniqueQuestionsCounted,
      uniquePassagesScanned: globalPassageFingerprints.size,
      yearsCovered,
      reliabilityBreakdown,
      documents,
    },
    limitations: [
      "Partial historical corpus: covers 12 reconstructed YDS exams (2013–2016, 2018, 2023, 2024), 7 e-YDS topic compilations, and 9 YÖKDİL domain booklets (2019–2021 Health/Science/Social). Does NOT represent complete historical ÖSYM coverage.",
      "YÖKDİL PDFs are scanned at deterministic text-layer page level (not segmented into stem/option/passage), so YÖKDİL occurrences contribute to `yokdilTokenFrequency`, `yokdilDomainFrequency`, `questionFrequency` (page units), and `distinctExamFrequency`, rather than stem/option splits.",
      "`yds-2024-03` uses `questions-ocr.json` (OCR layer), which can contain minor character recognition noise; reliability breakdown is preserved per lemma.",
      "Rule-based lemmatization aggregates homographs at lemma level until sense-tagged; MWE matching uses inflection-tolerant regexes on the leading word.",
      "No copyrighted ÖSYM or YÖKDİL stems, options, or passages are stored or redistributed; only aggregated counts and metadata are emitted.",
    ],
    totalDistinctLemmasMatched: singleMatched,
    totalDistinctMwesMatched: mweMatched,
    evidenceByLemma,
  };
}
