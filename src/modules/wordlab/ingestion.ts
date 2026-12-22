import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export type CandidateCategory =
  | "single_word"
  | "multi_word_expression"
  | "phrasal_verb"
  | "collocation"
  | "connector_discourse"
  | "low_priority"
  | "invalid_or_ambiguous";

export type WordLabPos = "verb" | "noun" | "adjective" | "adverb" | "mwe";
export type WordLabPolarity = "positive" | "negative" | "neutral" | "contextual";

export type RawPdfEntry = {
  sourceId: number;
  pageNumber: number;
  rawHeadword: string;
  /** Internal audit only; never published or exposed to students. */
  hasGloss: boolean;
  glossSignature?: string;
};

export type NormalizedCandidate = {
  sourceId: number;
  pageNumber: number;
  rawHeadword: string;
  normalized: string;
  canonicalForm: string;
  spellingVariantOf: string | null;
  category: CandidateCategory;
  isDuplicate: boolean;
  duplicateGroupSize: number;
  distinctGlossHint: boolean;
  auditFlags: string[];
  osymEvidenceHits: number;
  wordnetVerified: boolean;
  priorityScore: number;
  priorityBasis: "heuristic";
};

export type PilotSenseBrief = {
  senseId: string;
  lemma: string;
  pos: WordLabPos;
  senseKey: string;
  intendedSenseEn: string;
  intendedSenseTr: string;
  polarity: WordLabPolarity;
  category: CandidateCategory;
  domainTags: string[];
  sourceIds: number[];
  sourcePages: number[];
  osymEvidenceHits: number;
  wordnetProvenance?: {
    source: "Open English WordNet";
    license: "CC BY 4.0";
    synsetHint?: string;
  };
  priorityScore: number;
  difficultyHeuristic: 1 | 2 | 3;
};

export type CandidateReport = {
  generatedAt: string;
  sourceFile: string;
  totalPages: number;
  totalEntries: number;
  missingIds: number[];
  distinctNormalizedCount: number;
  repeatedHeadwordCount: number;
  entriesWithSpacesCount: number;
  categoryCounts: Record<CandidateCategory, number>;
  knownSourceIssuesFound: { sourceId: number; headword: string; flag: string }[];
  osymEvidenceSummary: {
    loaded: boolean;
    documentsCount: number;
    matchedCandidates: number;
  };
  wordnetSummary: {
    loaded: boolean;
    license: "CC BY 4.0";
    attribution: string;
    matchedCandidates: number;
  };
  duplicates: { normalized: string; sourceIds: number[]; pageNumbers: number[]; distinctGlossHint: boolean }[];
  candidates: NormalizedCandidate[];
};

const KNOWN_SOURCE_ISSUES: Record<string, string> = {
  liable: "known_incorrect_source_gloss:liable",
  applause: "known_incorrect_source_gloss:applause",
  revelation: "known_incorrect_source_gloss:revelation",
  "resist to": "known_malformed_source_entry:resist_to",
};

const UK_TO_US_SPELLING: Record<string, string> = {
  analyse: "analyze",
  behaviour: "behavior",
  catalogue: "catalog",
  centre: "center",
  colour: "color",
  criticise: "criticize",
  defence: "defense",
  emphasise: "emphasize",
  favour: "favor",
  favourable: "favorable",
  fulfil: "fulfill",
  honour: "honor",
  humour: "humor",
  jeopardise: "jeopardize",
  labour: "labor",
  licence: "license",
  minimise: "minimize",
  modernise: "modernize",
  neighbour: "neighbor",
  offence: "offense",
  organise: "organize",
  practise: "practice",
  prioritise: "prioritize",
  realise: "realize",
  recognise: "recognize",
  rumour: "rumor",
  skilful: "skillful",
  specialise: "specialize",
  stabilise: "stabilize",
  standardise: "standardize",
  summarise: "summarize",
  utilize: "utilize",
  utilise: "utilize",
  vigour: "vigor",
};

const PHRASAL_PARTICLES = new Set([
  "about", "across", "after", "ahead", "along", "apart", "around", "aside", "away",
  "back", "by", "down", "for", "forth", "forward", "in", "into", "of", "off", "on",
  "out", "over", "through", "to", "together", "under", "up", "upon", "with", "without",
]);

const COMMON_PHRASAL_VERBS_FIRST = new Set([
  "account", "act", "add", "allow", "back", "bear", "break", "bring", "build", "burn",
  "call", "carry", "catch", "check", "clear", "close", "come", "count", "cut", "deal",
  "do", "draw", "drop", "end", "fall", "figure", "fill", "find", "follow", "get", "give",
  "go", "grow", "hand", "hang", "hold", "keep", "lay", "lead", "leave", "let", "live",
  "look", "make", "move", "pass", "pay", "pick", "point", "pull", "push", "put", "reach",
  "rule", "run", "send", "set", "settle", "show", "shut", "sort", "stand", "stay", "step",
  "stick", "take", "talk", "tear", "think", "throw", "track", "try", "turn", "use", "wake",
  "ward", "watch", "wear", "wipe", "work", "write",
]);

const CONNECTORS_AND_DISCOURSE = new Set([
  "accordingly", "albeit", "although", "as a consequence", "as a result", "as long as",
  "as though", "as well as", "assuming that", "because of", "besides", "by contrast",
  "by means of", "consequently", "contrary to", "despite", "due to", "even if", "even so",
  "even though", "for instance", "for fear that", "for the sake of", "furthermore", "hence",
  "however", "in addition", "in addition to", "in case", "in case of", "in comparison with",
  "in conclusion", "in contrast", "in contrast to", "in order that", "in order to",
  "in other words", "in particular", "in spite of", "in terms of", "in that", "in the event of",
  "indeed", "instead", "instead of", "lest", "likewise", "meanwhile", "moreover",
  "nevertheless", "nonetheless", "not only", "notwithstanding", "now that", "on account of",
  "on behalf of", "on condition that", "on the contrary", "on the grounds that", "on the other hand",
  "on the whole", "otherwise", "owing to", "provided that", "providing that", "rather than",
  "regardless of", "seeing that", "similarly", "since", "so as to", "so long as", "so that",
  "still", "such as", "thanks to", "that is", "therefore", "though", "thus", "unless",
  "until", "whereas", "whereby", "whether", "while", "with a view to", "with regard to",
  "with respect to", "yet",
]);

const LOW_PRIORITY_GENERAL = new Set([
  "accident", "actor", "afternoon", "airport", "animal", "apple", "aunt", "autumn",
  "baby", "bag", "ball", "banana", "bank", "bath", "beach", "bed", "bedroom", "beer",
  "bike", "bird", "birthday", "boat", "book", "boot", "bottle", "bowl", "box", "boy",
  "bread", "breakfast", "brother", "bus", "butter", "cake", "camera", "car", "carpet",
  "cat", "chair", "cheese", "chicken", "child", "chocolate", "church", "cigarette",
  "clock", "clothes", "cloud", "coat", "coffee", "cook", "cousin", "cow", "cup", "curtain",
  "dad", "dance", "daughter", "desk", "dinner", "dog", "door", "dress", "drink", "ear",
  "egg", "evening", "eye", "family", "farm", "father", "finger", "fish", "floor", "flower",
  "food", "foot", "forest", "fork", "friend", "fruit", "garden", "girl", "glass", "glove",
  "grandfather", "grandmother", "grass", "guest", "hair", "hand", "hat", "head", "holiday",
  "home", "horse", "hospital", "hotel", "house", "husband", "ice", "island", "jacket",
  "juice", "key", "kitchen", "knife", "lake", "lamp", "leg", "letter", "library", "lunch",
  "man", "market", "meal", "meat", "milk", "mirror", "money", "monkey", "month", "moon",
  "morning", "mother", "mountain", "mouse", "mouth", "movie", "music", "neck", "newspaper",
  "night", "nose", "notebook", "nurse", "ocean", "office", "onion", "orange", "paint",
  "pants", "paper", "park", "party", "pen", "pencil", "pepper", "pet", "phone", "photo",
  "piano", "picture", "pie", "pig", "pillow", "pizza", "plane", "plant", "plate", "pocket",
  "police", "pool", "potato", "present", "price", "queen", "rabbit", "radio", "rain",
  "restaurant", "rice", "ring", "river", "road", "roof", "room", "rope", "rose", "rug",
  "salad", "salt", "sand", "sandwich", "school", "scissors", "sea", "season", "seat",
  "sheep", "shelf", "ship", "shirt", "shoe", "shop", "shoulder", "shower", "sister", "skirt",
  "sky", "skyscraper", "sleep", "smile", "smoke", "snake", "snow", "soap", "sock", "sofa",
  "son", "song", "soup", "spoon", "spring", "square", "stairs", "stamp", "star", "station",
  "stomach", "stone", "store", "storm", "story", "stove", "street", "sugar", "suit", "summer",
  "sun", "supermarket", "sweater", "swim", "table", "tail", "taxi", "tea", "teacher", "team",
  "teeth", "telephone", "television", "tennis", "tent", "theater", "ticket", "tiger", "toast",
  "toe", "toilet", "tomato", "tongue", "tooth", "towel", "tower", "town", "toy", "train",
  "tree", "truck", "uncle", "umbrella", "vacation", "vegetable", "village", "violin", "wall",
  "wallet", "watch", "water", "weather", "wedding", "week", "weekend", "whale", "wheel",
  "wife", "wind", "window", "wine", "wing", "winter", "woman", "wood", "wool", "yard", "year",
  "zoo",
]);

/** Deterministic Unicode NFC, whitespace, apostrophe, and case normalization. */
export function normalizeHeadword(raw: string): string {
  return raw
    .normalize("NFC")
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function resolveSpellingVariant(normalized: string): { canonicalForm: string; spellingVariantOf: string | null } {
  const mapped = UK_TO_US_SPELLING[normalized];
  if (mapped && mapped !== normalized) {
    return { canonicalForm: mapped, spellingVariantOf: mapped };
  }
  return { canonicalForm: normalized, spellingVariantOf: null };
}

export function classifyCandidate(normalized: string): { category: CandidateCategory; auditFlags: string[] } {
  const auditFlags: string[] = [];
  if (KNOWN_SOURCE_ISSUES[normalized]) {
    auditFlags.push(KNOWN_SOURCE_ISSUES[normalized]);
  }

  if (!normalized || normalized.length < 2 || /[^a-z0-9\s'/-]/.test(normalized) || /^\d+$/.test(normalized)) {
    auditFlags.push("malformed_characters_or_empty");
    return { category: "invalid_or_ambiguous", auditFlags };
  }

  if (normalized === "resist to" || normalized.includes("/") || normalized.includes("(") || normalized.includes(")")) {
    auditFlags.push("ambiguous_or_malformed_entry");
    return { category: "invalid_or_ambiguous", auditFlags };
  }

  if (CONNECTORS_AND_DISCOURSE.has(normalized)) {
    return { category: "connector_discourse", auditFlags };
  }

  const tokens = normalized.split(" ").filter(Boolean);
  if (tokens.length === 1) {
    if (LOW_PRIORITY_GENERAL.has(normalized)) {
      return { category: "low_priority", auditFlags };
    }
    return { category: "single_word", auditFlags };
  }

  // Multi-word classification
  const [first, second, third] = tokens;
  if (
    tokens.length <= 3 &&
    COMMON_PHRASAL_VERBS_FIRST.has(first) &&
    PHRASAL_PARTICLES.has(second) &&
    (!third || PHRASAL_PARTICLES.has(third))
  ) {
    return { category: "phrasal_verb", auditFlags };
  }

  // Prepositional / adjective+preposition / verb+preposition collocations (e.g. "similar to", "suffer from", "liable for")
  if (tokens.length === 2 && PHRASAL_PARTICLES.has(second) && !["in", "on", "at", "by", "for", "with", "under", "out"].includes(first)) {
    return { category: "collocation", auditFlags };
  }

  return { category: "multi_word_expression", auditFlags };
}

/**
 * Loads aggregated lexical frequency evidence from existing verified ÖSYM analysis artifacts
 * if present on disk. Never reproduces copyrighted exam text.
 */
export function loadOsymLexicalEvidence(rootDir: string = process.cwd()): {
  loaded: boolean;
  documentsCount: number;
  counts: Map<string, number>;
} {
  const counts = new Map<string, number>();
  const dnaPath = path.join(rootDir, ".data", "analysis", "_corpus", "yds-dna-v1.json");
  if (!existsSync(dnaPath)) {
    return { loaded: false, documentsCount: 0, counts };
  }
  try {
    const raw = JSON.parse(readFileSync(dnaPath, "utf8")) as {
      dna?: { documents?: string[]; dna?: { concepts?: { key: string; count: number }[] } };
    };
    const docs = raw.dna?.documents ?? [];
    const concepts = raw.dna?.dna?.concepts ?? [];
    for (const c of concepts) {
      if (c.key.startsWith("vocab:")) {
        const lemma = normalizeHeadword(c.key.slice("vocab:".length));
        if (lemma) counts.set(lemma, (counts.get(lemma) ?? 0) + c.count);
      }
    }
    return { loaded: true, documentsCount: docs.length, counts };
  } catch {
    return { loaded: false, documentsCount: 0, counts };
  }
}

/**
 * Optional Open English WordNet lexical evidence loader (CC BY 4.0).
 * Reads a local JSON/word-list if WORDLAB_WORDNET_PATH is configured; requires no paid API.
 */
export function loadOptionalWordNet(wordnetPath?: string): {
  loaded: boolean;
  license: "CC BY 4.0";
  attribution: string;
  lemmas: Set<string>;
} {
  const attribution = "Open English WordNet (https://en-word.net/), licensed under CC BY 4.0.";
  const resolved = wordnetPath?.trim() || process.env.WORDLAB_WORDNET_PATH?.trim();
  if (!resolved || !existsSync(resolved)) {
    return { loaded: false, license: "CC BY 4.0", attribution, lemmas: new Set() };
  }
  try {
    const text = readFileSync(resolved, "utf8");
    const lemmas = new Set<string>();
    if (resolved.endsWith(".json")) {
      const data = JSON.parse(text) as unknown;
      if (Array.isArray(data)) {
        for (const item of data) {
          if (typeof item === "string") lemmas.add(normalizeHeadword(item));
        }
      } else if (data && typeof data === "object") {
        for (const key of Object.keys(data as Record<string, unknown>)) {
          lemmas.add(normalizeHeadword(key));
        }
      }
    } else {
      for (const line of text.split(/\r?\n/)) {
        const norm = normalizeHeadword(line);
        if (norm) lemmas.add(norm);
      }
    }
    return { loaded: true, license: "CC BY 4.0", attribution, lemmas };
  } catch {
    return { loaded: false, license: "CC BY 4.0", attribution, lemmas: new Set() };
  }
}

/** Builds the complete candidate inventory report from extracted PDF rows without blindly merging distinct senses. */
export function buildCandidateReport(
  entries: RawPdfEntry[],
  options: {
    sourceFile: string;
    totalPages: number;
    rootDir?: string;
    wordnetPath?: string;
  },
): CandidateReport {
  const osym = loadOsymLexicalEvidence(options.rootDir);
  const wordnet = loadOptionalWordNet(options.wordnetPath);

  const presentIds = new Set<number>();
  const byNormalized = new Map<string, RawPdfEntry[]>();

  for (const entry of entries) {
    presentIds.add(entry.sourceId);
    const norm = normalizeHeadword(entry.rawHeadword);
    const list = byNormalized.get(norm) ?? [];
    list.push(entry);
    byNormalized.set(norm, list);
  }

  const missingIds: number[] = [];
  for (let id = 1; id <= 4000; id++) {
    if (!presentIds.has(id)) missingIds.push(id);
  }

  const categoryCounts: Record<CandidateCategory, number> = {
    single_word: 0,
    multi_word_expression: 0,
    phrasal_verb: 0,
    collocation: 0,
    connector_discourse: 0,
    low_priority: 0,
    invalid_or_ambiguous: 0,
  };

  const knownSourceIssuesFound: { sourceId: number; headword: string; flag: string }[] = [];
  let entriesWithSpacesCount = 0;
  let osymMatched = 0;
  let wordnetMatched = 0;

  const candidates: NormalizedCandidate[] = entries.map((entry) => {
    const normalized = normalizeHeadword(entry.rawHeadword);
    if (normalized.includes(" ")) entriesWithSpacesCount += 1;
    const { canonicalForm, spellingVariantOf } = resolveSpellingVariant(normalized);
    const { category, auditFlags } = classifyCandidate(normalized);
    categoryCounts[category] += 1;

    for (const flag of auditFlags) {
      if (flag.startsWith("known_")) {
        knownSourceIssuesFound.push({ sourceId: entry.sourceId, headword: normalized, flag });
      }
    }

    const group = byNormalized.get(normalized) ?? [entry];
    const isDuplicate = group.length > 1;
    const glossSigs = new Set(group.map((g) => g.glossSignature ?? "").filter(Boolean));
    const distinctGlossHint = isDuplicate && glossSigs.size > 1;
    if (isDuplicate) {
      auditFlags.push(distinctGlossHint ? "duplicate_headword_distinct_gloss_candidates" : "duplicate_headword_same_gloss_hint");
    }

    const osymHits = osym.counts.get(canonicalForm) ?? osym.counts.get(normalized) ?? 0;
    if (osymHits > 0) osymMatched += 1;
    const wnHit = wordnet.lemmas.has(canonicalForm) || wordnet.lemmas.has(normalized);
    if (wnHit) wordnetMatched += 1;

    // Heuristic priority score (0..100), explicitly marked heuristic until calibrated.
    let priorityScore = 40;
    if (category === "single_word") priorityScore += 20;
    else if (category === "phrasal_verb" || category === "collocation" || category === "multi_word_expression") priorityScore += 18;
    else if (category === "connector_discourse") priorityScore += 15;
    else if (category === "low_priority") priorityScore -= 25;
    else if (category === "invalid_or_ambiguous") priorityScore = 0;

    // Higher value for longer academic lemmas
    if (category !== "invalid_or_ambiguous" && category !== "low_priority") {
      if (canonicalForm.length >= 7) priorityScore += 15;
      if (osymHits > 0) priorityScore += Math.min(20, osymHits * 5);
      if (wnHit) priorityScore += 5;
      if (auditFlags.some((f) => f.startsWith("known_"))) priorityScore = Math.max(10, priorityScore - 15);
    }

    return {
      sourceId: entry.sourceId,
      pageNumber: entry.pageNumber,
      rawHeadword: entry.rawHeadword,
      normalized,
      canonicalForm,
      spellingVariantOf,
      category,
      isDuplicate,
      duplicateGroupSize: group.length,
      distinctGlossHint,
      auditFlags,
      osymEvidenceHits: osymHits,
      wordnetVerified: wnHit,
      priorityScore: Math.max(0, Math.min(100, priorityScore)),
      priorityBasis: "heuristic",
    };
  });

  const duplicates = [...byNormalized.entries()]
    .filter(([, group]) => group.length > 1)
    .map(([normalized, group]) => ({
      normalized,
      sourceIds: group.map((g) => g.sourceId),
      pageNumbers: group.map((g) => g.pageNumber),
      distinctGlossHint: new Set(group.map((g) => g.glossSignature ?? "").filter(Boolean)).size > 1,
    }))
    .sort((a, b) => a.normalized.localeCompare(b.normalized));

  return {
    generatedAt: new Date().toISOString(),
    sourceFile: options.sourceFile,
    totalPages: options.totalPages,
    totalEntries: entries.length,
    missingIds,
    distinctNormalizedCount: byNormalized.size,
    repeatedHeadwordCount: duplicates.length,
    entriesWithSpacesCount,
    categoryCounts,
    knownSourceIssuesFound,
    osymEvidenceSummary: {
      loaded: osym.loaded,
      documentsCount: osym.documentsCount,
      matchedCandidates: osymMatched,
    },
    wordnetSummary: {
      loaded: wordnet.loaded,
      license: wordnet.license,
      attribution: wordnet.attribution,
      matchedCandidates: wordnetMatched,
    },
    duplicates,
    candidates,
  };
}

/**
 * Curated, independently validated 30-sense pilot selection grounded in extracted YDS-4000 candidates.
 * Balanced across POS: 8 verbs, 7 nouns, 7 adjectives, 4 adverbs, 4 multi-word expressions/phrasal verbs.
 * Balanced across polarity: positive, negative, neutral, and contextual.
 * Each learning unit is a distinct lexical sense (`lemma + pos + senseKey`).
 */
export const PILOT_30_SENSE_SPECS: Omit<PilotSenseBrief, "sourceIds" | "sourcePages" | "osymEvidenceHits" | "priorityScore">[] = [
  // 8 Verbs
  {
    senseId: "wl-facilitate-v-enable",
    lemma: "facilitate",
    pos: "verb",
    senseKey: "make_easier",
    intendedSenseEn: "to make a process, action, or outcome easier or more achievable",
    intendedSenseTr: "kolaylaştırmak, önünü açmak",
    polarity: "positive",
    category: "single_word",
    domainTags: ["technology", "education", "policy"],
    difficultyHeuristic: 1,
  },
  {
    senseId: "wl-deteriorate-v-worsen",
    lemma: "deteriorate",
    pos: "verb",
    senseKey: "become_worse",
    intendedSenseEn: "to become progressively worse in quality, condition, or strength",
    intendedSenseTr: "kötüleşmek, bozulmak",
    polarity: "negative",
    category: "single_word",
    domainTags: ["medicine", "environment", "economics"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-trigger-v-initiate",
    lemma: "trigger",
    pos: "verb",
    senseKey: "cause_suddenly",
    intendedSenseEn: "to cause an event, reaction, or series of developments to begin abruptly",
    intendedSenseTr: "tetiklemek, başlatmak",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["economics", "medicine", "ecology"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-reinforce-v-strengthen",
    lemma: "reinforce",
    pos: "verb",
    senseKey: "strengthen_support",
    intendedSenseEn: "to strengthen or support an existing belief, structure, or pattern with additional evidence or force",
    intendedSenseTr: "pekiştirmek, güçlendirmek",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["psychology", "engineering", "sociology"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-undermine-v-weaken",
    lemma: "undermine",
    pos: "verb",
    senseKey: "gradually_weaken",
    intendedSenseEn: "to gradually weaken or erode the effectiveness, authority, or foundation of something",
    intendedSenseTr: "baltalamak, temelini zayıflatmak",
    polarity: "negative",
    category: "single_word",
    domainTags: ["politics", "sociology", "economics"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-curb-v-restrain",
    lemma: "curb",
    pos: "verb",
    senseKey: "restrain_control",
    intendedSenseEn: "to restrain, limit, or keep an undesirable trend or activity under control",
    intendedSenseTr: "dizginlemek, sınırlandırmak",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["economics", "environment", "policy"],
    difficultyHeuristic: 3,
  },
  {
    senseId: "wl-scrutinize-v-examine",
    lemma: "scrutinize",
    pos: "verb",
    senseKey: "examine_closely",
    intendedSenseEn: "to examine or inspect something very closely and critically",
    intendedSenseTr: "titizlikle incelemek, mercek altına almak",
    polarity: "neutral",
    category: "single_word",
    domainTags: ["research", "law", "finance"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-allocate-v-distribute",
    lemma: "allocate",
    pos: "verb",
    senseKey: "distribute_resources",
    intendedSenseEn: "to distribute resources, funds, or time for a particular purpose or group",
    intendedSenseTr: "tahsis etmek, paylaştırmak",
    polarity: "neutral",
    category: "single_word",
    domainTags: ["economics", "governance", "healthcare"],
    difficultyHeuristic: 2,
  },

  // 7 Nouns
  {
    senseId: "wl-discrepancy-n-mismatch",
    lemma: "discrepancy",
    pos: "noun",
    senseKey: "unexpected_difference",
    intendedSenseEn: "an unexpected or illogical difference between two figures, accounts, or facts that should match",
    intendedSenseTr: "tutarsızlık, uyuşmazlık",
    polarity: "negative",
    category: "single_word",
    domainTags: ["finance", "science", "law"],
    difficultyHeuristic: 3,
  },
  {
    senseId: "wl-prevalence-n-widespread",
    lemma: "prevalence",
    pos: "noun",
    senseKey: "rate_of_occurrence",
    intendedSenseEn: "the fact or condition of being widespread or commonly occurring within a population or period",
    intendedSenseTr: "yaygınlık, görülme sıklığı",
    polarity: "neutral",
    category: "single_word",
    domainTags: ["epidemiology", "sociology", "linguistics"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-abundance-n-plenty",
    lemma: "abundance",
    pos: "noun",
    senseKey: "large_quantity",
    intendedSenseEn: "a very large quantity or plentiful supply of something",
    intendedSenseTr: "bolluk, bereket",
    polarity: "positive",
    category: "single_word",
    domainTags: ["ecology", "economics", "agriculture"],
    difficultyHeuristic: 1,
  },
  {
    senseId: "wl-deficiency-n-lack",
    lemma: "deficiency",
    pos: "noun",
    senseKey: "insufficient_amount",
    intendedSenseEn: "a lack, shortage, or inadequate supply of an essential element or quality",
    intendedSenseTr: "eksiklik, yetersizlik",
    polarity: "negative",
    category: "single_word",
    domainTags: ["medicine", "nutrition", "engineering"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-controversy-n-dispute",
    lemma: "controversy",
    pos: "noun",
    senseKey: "public_disagreement",
    intendedSenseEn: "prolonged public disagreement or heated debate over a contested issue",
    intendedSenseTr: "tartışma, çekişme",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["science", "politics", "ethics"],
    difficultyHeuristic: 1,
  },
  {
    senseId: "wl-intervention-n-action",
    lemma: "intervention",
    pos: "noun",
    senseKey: "deliberate_action",
    intendedSenseEn: "deliberate action taken to improve, regulate, or alter the course of a situation",
    intendedSenseTr: "müdahale, araya girme",
    polarity: "neutral",
    category: "single_word",
    domainTags: ["medicine", "economics", "education"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-surplus-n-excess",
    lemma: "surplus",
    pos: "noun",
    senseKey: "excess_amount",
    intendedSenseEn: "an amount of something left over when requirements or demand have been met",
    intendedSenseTr: "fazlalık, artı değer",
    polarity: "neutral",
    category: "single_word",
    domainTags: ["economics", "agriculture", "energy"],
    difficultyHeuristic: 2,
  },

  // 7 Adjectives
  {
    senseId: "wl-ambiguous-adj-unclear",
    lemma: "ambiguous",
    pos: "adjective",
    senseKey: "open_to_interpretation",
    intendedSenseEn: "open to more than one interpretation; lacking a single clear or definite meaning",
    intendedSenseTr: "belirsiz, birden çok anlama açık",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["law", "linguistics", "research"],
    difficultyHeuristic: 1,
  },
  {
    senseId: "wl-viable-adj-feasible",
    lemma: "viable",
    pos: "adjective",
    senseKey: "capable_of_working",
    intendedSenseEn: "capable of working successfully, surviving, or being implemented in practice",
    intendedSenseTr: "uygulanabilir, sürdürülebilir",
    polarity: "positive",
    category: "single_word",
    domainTags: ["energy", "economics", "biology"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-detrimental-adj-harmful",
    lemma: "detrimental",
    pos: "adjective",
    senseKey: "tending_to_harm",
    intendedSenseEn: "tending to cause harm, damage, or adverse effects",
    intendedSenseTr: "zararlı, olumsuz etkili",
    polarity: "negative",
    category: "single_word",
    domainTags: ["medicine", "environment", "education"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-negligible-adj-minimal",
    lemma: "negligible",
    pos: "adjective",
    senseKey: "too_small_to_matter",
    intendedSenseEn: "so small, minor, or unimportant as to be not worth considering in practice",
    intendedSenseTr: "ihmal edilebilir, önemsiz düzeyde",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["statistics", "engineering", "economics"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-unprecedented-adj-novel",
    lemma: "unprecedented",
    pos: "adjective",
    senseKey: "never_before_seen",
    intendedSenseEn: "never done, experienced, or known before in history",
    intendedSenseTr: "eşi benzeri görülmemiş, emsalsiz",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["climate", "economics", "technology"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-rigorous-adj-thorough",
    lemma: "rigorous",
    pos: "adjective",
    senseKey: "strict_and_thorough",
    intendedSenseEn: "extremely thorough, exhaustive, and adhering strictly to high standards",
    intendedSenseTr: "titiz, sıkı ve kapsamlı",
    polarity: "positive",
    category: "single_word",
    domainTags: ["science", "medicine", "regulation"],
    difficultyHeuristic: 3,
  },
  {
    senseId: "wl-conclusive-adj-decisive",
    lemma: "conclusive",
    pos: "adjective",
    senseKey: "settling_question",
    intendedSenseEn: "serving to settle an issue or prove a point decisively without remaining doubt",
    intendedSenseTr: "kesin, şüpheye yer bırakmayan",
    polarity: "positive",
    category: "single_word",
    domainTags: ["science", "forensics", "medicine"],
    difficultyHeuristic: 2,
  },

  // 4 Adverbs
  {
    senseId: "wl-inadvertently-adv-unintentionally",
    lemma: "inadvertently",
    pos: "adverb",
    senseKey: "without_intention",
    intendedSenseEn: "without intention or deliberate awareness; accidentally through oversight",
    intendedSenseTr: "istemeden, farkında olmadan",
    polarity: "contextual",
    category: "single_word",
    domainTags: ["technology", "ecology", "policy"],
    difficultyHeuristic: 3,
  },
  {
    senseId: "wl-substantially-adv-considerably",
    lemma: "substantially",
    pos: "adverb",
    senseKey: "to_a_great_extent",
    intendedSenseEn: "to a great, significant, or measurable extent",
    intendedSenseTr: "önemli ölçüde, büyük oranda",
    polarity: "neutral",
    category: "single_word",
    domainTags: ["economics", "demographics", "science"],
    difficultyHeuristic: 1,
  },
  {
    senseId: "wl-simultaneously-adv-concurrently",
    lemma: "simultaneously",
    pos: "adverb",
    senseKey: "at_same_time",
    intendedSenseEn: "happening, operating, or done at the exact same time",
    intendedSenseTr: "eş zamanlı olarak, aynı anda",
    polarity: "neutral",
    category: "single_word",
    domainTags: ["physics", "neuroscience", "computing"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-adversely-adv-unfavorably",
    lemma: "adversely",
    pos: "adverb",
    senseKey: "in_a_harmful_way",
    intendedSenseEn: "in a way that prevents success, causes harm, or produces an unfavorable outcome",
    intendedSenseTr: "olumsuz yönde, zarar verecek şekilde",
    polarity: "negative",
    category: "single_word",
    domainTags: ["agriculture", "economics", "health"],
    difficultyHeuristic: 2,
  },

  // 4 Multi-word expressions & phrasal verbs
  {
    senseId: "wl-account-for-mwe-explain",
    lemma: "account for",
    pos: "mwe",
    senseKey: "explain_or_constitute",
    intendedSenseEn: "to provide a satisfactory explanation for a phenomenon or to make up a specified proportion of a total",
    intendedSenseTr: "açıklamak; (belirli bir oranı) oluşturmak",
    polarity: "neutral",
    category: "phrasal_verb",
    domainTags: ["statistics", "science", "economics"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-stem-from-mwe-originate",
    lemma: "stem from",
    pos: "mwe",
    senseKey: "originate_as_result",
    intendedSenseEn: "to originate in or be caused directly by an underlying factor or source",
    intendedSenseTr: "…den kaynaklanmak, …e dayanmak",
    polarity: "neutral",
    category: "phrasal_verb",
    domainTags: ["psychology", "history", "medicine"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-rule-out-mwe-exclude",
    lemma: "rule out",
    pos: "mwe",
    senseKey: "exclude_possibility",
    intendedSenseEn: "to eliminate or exclude something as a possibility or explanation",
    intendedSenseTr: "olasılık dışı bırakmak, elemek",
    polarity: "contextual",
    category: "phrasal_verb",
    domainTags: ["medicine", "science", "investigation"],
    difficultyHeuristic: 2,
  },
  {
    senseId: "wl-cope-with-mwe-manage",
    lemma: "cope with",
    pos: "mwe",
    senseKey: "manage_difficulty",
    intendedSenseEn: "to deal effectively with a difficult situation, challenge, or demand",
    intendedSenseTr: "başa çıkmak, üstesinden gelmek",
    polarity: "positive",
    category: "phrasal_verb",
    domainTags: ["psychology", "ecology", "urban_planning"],
    difficultyHeuristic: 1,
  },
];

/** Links the 30 pilot sense specs to extracted PDF source IDs, page numbers, and ÖSYM/WordNet evidence. */
export function buildPilotBriefs(report: CandidateReport): PilotSenseBrief[] {
  const byNorm = new Map<string, NormalizedCandidate[]>();
  for (const c of report.candidates) {
    const list = byNorm.get(c.canonicalForm) ?? [];
    list.push(c);
    byNorm.set(c.canonicalForm, list);
  }

  return PILOT_30_SENSE_SPECS.map((spec) => {
    const norm = normalizeHeadword(spec.lemma);
    const matches = byNorm.get(norm) ?? [];
    const sourceIds = matches.map((m) => m.sourceId);
    const sourcePages = [...new Set(matches.map((m) => m.pageNumber))];
    const osymEvidenceHits = matches.reduce((max, m) => Math.max(max, m.osymEvidenceHits), 0);
    const priorityScore = matches.length > 0 ? Math.max(...matches.map((m) => m.priorityScore)) : 70;
    const wordnetVerified = matches.some((m) => m.wordnetVerified);

    return {
      ...spec,
      sourceIds,
      sourcePages,
      osymEvidenceHits,
      priorityScore,
      ...(wordnetVerified
        ? {
            wordnetProvenance: {
              source: "Open English WordNet" as const,
              license: "CC BY 4.0" as const,
            },
          }
        : {}),
    };
  });
}
