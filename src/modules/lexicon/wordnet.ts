import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export const OEWN_2025_PROVENANCE = {
  source: "Open English WordNet",
  edition: "2025",
  downloadUrl: "https://en-word.net/static/english-wordnet-2025-json.zip",
  archiveSha256: "7d749f6e2c39e6970e4997839dcf6e42fd281f3c2fae0171d2192bae8cfa4b51",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  attribution:
    "Includes lexical sense, definition, and semantic-relation evidence derived from Open English WordNet 2025 (https://en-word.net/), licensed under CC BY 4.0.",
  modificationDisclosure:
    "Outklas indexes and filters OEWN 2025 offline for editorial sense disambiguation and lexical verification; student-facing Turkish/English pedagogical content is independently authored.",
  limitations:
    "Open English WordNet is NOT an academic frequency database, collocation authority, or official CEFR level source.",
} as const;

export type WordNetPos = "noun" | "verb" | "adjective" | "adverb";

type RawOewnSense = {
  id: string;
  synset: string;
  antonym?: string[];
  similar?: string[];
  derivation?: string[];
  also?: string[];
  pertainym?: string[];
};

type RawOewnEntryByPos = Record<
  string,
  {
    pronunciation?: { value: string; variety?: string }[];
    sense?: RawOewnSense[];
  }
>;

type RawOewnSynset = {
  definition?: string[];
  example?: string[];
  members?: string[];
  partOfSpeech?: string;
  ili?: string;
  hypernym?: string[];
  hyponym?: string[];
  similar?: string[];
  causes?: string[];
  entails?: string[];
  domain_topic?: string[];
};

export type WordNetSenseRecord = {
  senseId: string;
  synsetId: string;
  ili: string | null;
  pos: WordNetPos;
  definitions: string[];
  examples: string[];
  synonyms: string[];
  antonyms: string[];
  semanticRelations: {
    hypernyms: string[];
    hyponyms: string[];
    similar: string[];
    derivations: string[];
    domainTopics: string[];
  };
};

export type WordNetLookupResult = {
  found: boolean;
  queriedForm: string;
  matchedLemma: string | null;
  matchedViaSpellingVariant: boolean;
  pronunciations: string[];
  senses: WordNetSenseRecord[];
  provenance: typeof OEWN_2025_PROVENANCE;
};

const POS_MAP: Record<string, WordNetPos> = {
  n: "noun",
  v: "verb",
  a: "adjective",
  s: "adjective",
  r: "adverb",
};

const SPELLING_PAIRS: [string, string][] = [
  ["analyse", "analyze"],
  ["behaviour", "behavior"],
  ["catalogue", "catalog"],
  ["centre", "center"],
  ["colour", "color"],
  ["criticise", "criticize"],
  ["defence", "defense"],
  ["emphasise", "emphasize"],
  ["favour", "favor"],
  ["favourable", "favorable"],
  ["fulfil", "fulfill"],
  ["honour", "honor"],
  ["jeopardise", "jeopardize"],
  ["labour", "labor"],
  ["licence", "license"],
  ["minimise", "minimize"],
  ["modernise", "modernize"],
  ["neighbour", "neighbor"],
  ["offence", "offense"],
  ["organise", "organize"],
  ["practise", "practice"],
  ["prioritise", "prioritize"],
  ["realise", "realize"],
  ["recognise", "recognize"],
  ["rumour", "rumor"],
  ["skilful", "skillful"],
  ["specialise", "specialize"],
  ["stabilise", "stabilize"],
  ["standardise", "standardize"],
  ["summarise", "summarize"],
  ["utilise", "utilize"],
  ["vigour", "vigor"],
];

const VARIANT_MAP = new Map<string, string>();
for (const [uk, us] of SPELLING_PAIRS) {
  VARIANT_MAP.set(uk, us);
  VARIANT_MAP.set(us, uk);
}

function lemmaFromSenseRef(ref: string): string {
  const idx = ref.indexOf("%");
  const raw = idx > 0 ? ref.slice(0, idx) : ref;
  return raw.replace(/_/g, " ");
}

export function defaultWordNetDir(rootDir: string = process.cwd()): string {
  return path.join(rootDir, ".data", "lexicon", "wordnet-2025");
}

/**
 * Offline Open English WordNet 2025 lookup engine.
 * Loads alphabetical entry shards lazily and caches synset tables in memory.
 * Zero network calls, zero paid APIs.
 */
export class OfflineWordNet {
  private readonly entryShardCache = new Map<string, Record<string, RawOewnEntryByPos>>();
  private synsetCache: Map<string, RawOewnSynset> | null = null;

  constructor(private readonly dir: string = defaultWordNetDir()) {}

  isAvailable(): boolean {
    return existsSync(path.join(this.dir, "entries-a.json"));
  }

  private loadEntryShard(firstChar: string): Record<string, RawOewnEntryByPos> {
    const bucket = /^[a-z]$/.test(firstChar) ? firstChar : "0";
    const cached = this.entryShardCache.get(bucket);
    if (cached) return cached;
    const filePath = path.join(this.dir, `entries-${bucket}.json`);
    if (!existsSync(filePath)) {
      this.entryShardCache.set(bucket, {});
      return {};
    }
    const parsed = JSON.parse(readFileSync(filePath, "utf8")) as Record<string, RawOewnEntryByPos>;
    this.entryShardCache.set(bucket, parsed);
    return parsed;
  }

  private loadSynsets(): Map<string, RawOewnSynset> {
    if (this.synsetCache) return this.synsetCache;
    const map = new Map<string, RawOewnSynset>();
    if (!existsSync(this.dir)) {
      this.synsetCache = map;
      return map;
    }
    for (const file of readdirSync(this.dir)) {
      if (!file.endsWith(".json")) continue;
      if (file.startsWith("entries-") || file === "frames.json") continue;
      const data = JSON.parse(readFileSync(path.join(this.dir, file), "utf8")) as Record<string, RawOewnSynset>;
      for (const [synsetId, syn] of Object.entries(data)) {
        map.set(synsetId, syn);
      }
    }
    this.synsetCache = map;
    return map;
  }

  private resolveSynsetMembers(synsetIds: string[] | undefined, limit = 6): string[] {
    if (!synsetIds?.length) return [];
    const synsets = this.loadSynsets();
    const out: string[] = [];
    const seen = new Set<string>();
    for (const id of synsetIds) {
      const syn = synsets.get(id);
      if (!syn?.members) continue;
      for (const m of syn.members) {
        if (!seen.has(m)) {
          seen.add(m);
          out.push(m);
        }
        if (out.length >= limit) return out;
      }
    }
    return out;
  }

  private findRawEntry(candidate: string): { key: string; entry: RawOewnEntryByPos } | null {
    const norm = candidate.trim().toLowerCase();
    if (!norm) return null;
    const shard = this.loadEntryShard(norm[0]);
    if (shard[norm]) return { key: norm, entry: shard[norm] };
    // Try title case (some proper/nominal forms) or hyphen/space swap
    const hyphen = norm.replace(/\s+/g, "-");
    if (hyphen !== norm && shard[hyphen]) return { key: hyphen, entry: shard[hyphen] };
    const spaced = norm.replace(/-/g, " ");
    if (spaced !== norm && shard[spaced]) return { key: spaced, entry: shard[spaced] };
    return null;
  }

  lookup(query: string, filterPos?: WordNetPos): WordNetLookupResult {
    const normalized = query.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();
    if (!this.isAvailable() || !normalized) {
      return {
        found: false,
        queriedForm: normalized,
        matchedLemma: null,
        matchedViaSpellingVariant: false,
        pronunciations: [],
        senses: [],
        provenance: OEWN_2025_PROVENANCE,
      };
    }

    let hit = this.findRawEntry(normalized);
    let matchedViaSpellingVariant = false;
    if (!hit) {
      const alt = VARIANT_MAP.get(normalized);
      if (alt) {
        hit = this.findRawEntry(alt);
        if (hit) matchedViaSpellingVariant = true;
      }
    }

    if (!hit) {
      return {
        found: false,
        queriedForm: normalized,
        matchedLemma: null,
        matchedViaSpellingVariant: false,
        pronunciations: [],
        senses: [],
        provenance: OEWN_2025_PROVENANCE,
      };
    }

    const synsets = this.loadSynsets();
    const pronunciations = new Set<string>();
    const senses: WordNetSenseRecord[] = [];

    for (const [posCode, posBlock] of Object.entries(hit.entry)) {
      const pos = POS_MAP[posCode];
      if (!pos) continue;
      if (filterPos && pos !== filterPos) continue;
      for (const p of posBlock.pronunciation ?? []) {
        if (p.value) pronunciations.add(p.value);
      }
      for (const rawSense of posBlock.sense ?? []) {
        const syn = synsets.get(rawSense.synset);
        const synonyms = (syn?.members ?? []).filter(
          (m) => m.toLowerCase() !== hit.key.toLowerCase(),
        );
        const antonyms = [...new Set((rawSense.antonym ?? []).map(lemmaFromSenseRef))];
        const derivations = [...new Set((rawSense.derivation ?? []).map(lemmaFromSenseRef))].slice(0, 8);

        senses.push({
          senseId: rawSense.id,
          synsetId: rawSense.synset,
          ili: syn?.ili ?? null,
          pos,
          definitions: syn?.definition ?? [],
          examples: syn?.example ?? [],
          synonyms,
          antonyms,
          semanticRelations: {
            hypernyms: this.resolveSynsetMembers(syn?.hypernym, 6),
            hyponyms: this.resolveSynsetMembers(syn?.hyponym, 6),
            similar: this.resolveSynsetMembers(syn?.similar, 6),
            derivations,
            domainTopics: this.resolveSynsetMembers(syn?.domain_topic, 4),
          },
        });
      }
    }

    return {
      found: senses.length > 0,
      queriedForm: normalized,
      matchedLemma: hit.key,
      matchedViaSpellingVariant,
      pronunciations: [...pronunciations],
      senses,
      provenance: OEWN_2025_PROVENANCE,
    };
  }

  stats(): { available: boolean; entryShards: number; synsetCount: number } {
    if (!this.isAvailable()) return { available: false, entryShards: 0, synsetCount: 0 };
    const files = readdirSync(this.dir);
    const entryShards = files.filter((f) => f.startsWith("entries-") && f.endsWith(".json")).length;
    const synsets = this.loadSynsets();
    return { available: true, entryShards, synsetCount: synsets.size };
  }
}
