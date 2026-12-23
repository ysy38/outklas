import { z } from "zod";
import type { Essential100EnrichedEntry } from "./essential-100";
import { buildCampaignUrl, type AcquisitionChannel } from "./marketing";
import type { LexiconCandidateEntry, OutklasLexiconInventory } from "./inventory";
import { OEWN_2025_PROVENANCE } from "./wordnet";

export const collectionManifestSchema = z.object({
  collectionId: z.string().min(2).max(80),
  version: z.string().min(1).max(32),
  editorialStatus: z.enum(["proposed", "approved"]),
  title: z.string().min(3).max(120),
  subtitle: z.string().min(5).max(240),
  selectedSenseIds: z.array(z.string().min(1)).min(1),
  theme: z.enum(["outklas-editorial-light", "outklas-academic-compact"]),
  layout: z.enum(["a4-single-card", "a4-two-column"]),
  targetExam: z.string().min(2).max(80),
  domain: z.string().min(2).max(80),
  attributionRequirements: z.object({
    includeWordNetCcBy4: z.boolean(),
    wordnetNotice: z.string(),
    modificationDisclosure: z.string(),
    osymDisclaimer: z.string(),
  }),
  ctaDestination: z.string().url(),
  campaign: z.object({
    channel: z.enum(["instagram", "tiktok", "x", "organic_search", "pdf_referral"]),
    campaign: z.string().min(2).max(80),
    content: z.string().max(80).optional(),
  }),
});
export type CollectionManifest = z.infer<typeof collectionManifestSchema>;

export type PublishableSignal = {
  spanText: string;
  role: string;
  explanationTr: string;
};

/**
 * Sanitized public-export vocabulary card consumed by PDFs, social assets, and public pages.
 * Strictly excludes reserved `transfer` contexts, unreleased assessment items, and answer keys.
 */
export type PublishableVocabEntry = {
  senseId: string;
  unitNumber?: number;
  unitTitleTr?: string;
  lemma: string;
  pos: string;
  senseKey: string;
  polarity: "positive" | "negative" | "neutral" | "contextual";
  definitionEn: string;
  definitionTr: string;
  /** Exact surface form of the target word inside `academicExampleEn` for distinct visual highlighting. */
  targetSurfaceForm?: string;
  /** Public teaching example (NEVER sourced from reserved `transfer` or unreleased exam stems). */
  academicExampleEn: string;
  /** Concise Turkish translation of `academicExampleEn`. */
  academicExampleTr?: string;
  signals: PublishableSignal[];
  collocations: { phrase: string; meaningTr: string; exampleEn: string }[];
  confusableNote?: {
    term: string;
    distinctionTr: string;
  };
  sourceApprovalStatus: "approved" | "demo_fixture_unapproved";
};

export type ExportSourcePack = {
  senseId: string;
  lemma: string;
  pos: string;
  senseKey: string;
  polarity: "positive" | "negative" | "neutral" | "contextual";
  definitionEn: string;
  definitionTr: string;
  collocations: { phrase: string; meaningTr: string; exampleEn: string }[];
  semanticRelations?: { relation: string; term: string; nuanceTr: string }[];
  contexts: {
    kind: "context_hunt" | "word_detective" | "transfer";
    sentence: string;
    targetSurfaceForm: string;
    signals: { spanText: string; role: string; explanationTr: string }[];
  }[];
  /** Informational only; publishing gate ALWAYS consults `authoritativeApprovals`. */
  editorialStatus?: "approved" | "staging" | "rejected" | "demo_fixture_unapproved";
};

export type AuthoritativeApprovalState = "published" | "staging" | "rejected";

export type ExportGateResult = {
  ok: boolean;
  isPublicDistributionAllowed: boolean;
  entries: PublishableVocabEntry[];
  blockedSenseIds: { senseId: string; reason: string }[];
};

/**
 * Deterministic publishing gate:
 * - Consumes an AUTHORITATIVE editorial approval map (e.g. queried from `wl_senses.status`),
 *   NEVER trusting an arbitrary caller-supplied `pack.editorialStatus` string.
 * - For public distribution (`allowDemoFixtures: false`), ONLY `authoritativeApprovals.get(senseId) === "published"` passes.
 * - NEVER exports `transfer` contexts (reserved exclusively for unseen mastery testing).
 * - Fills the `_____` blank with `targetSurfaceForm` so public guides show complete academic sentences.
 */
export function selectPublishableEntries(
  manifest: CollectionManifest,
  sourcePacks: ExportSourcePack[],
  options: {
    /** Authoritative map of senseId -> DB editorial status (`published` | `staging` | `rejected`). */
    authoritativeApprovals: ReadonlyMap<string, AuthoritativeApprovalState>;
    allowDemoFixtures?: boolean;
  },
): ExportGateResult {
  const byId = new Map(sourcePacks.map((p) => [p.senseId, p]));
  const entries: PublishableVocabEntry[] = [];
  const blockedSenseIds: { senseId: string; reason: string }[] = [];

  for (const senseId of manifest.selectedSenseIds) {
    const pack = byId.get(senseId);
    if (!pack) {
      blockedSenseIds.push({ senseId, reason: "not_found_in_source_bank" });
      continue;
    }

    const authStatus = options.authoritativeApprovals.get(senseId) ?? "unregistered";
    const isAuthoritativelyApproved = authStatus === "published";
    const isAllowedDemo =
      Boolean(options.allowDemoFixtures) && pack.editorialStatus === "demo_fixture_unapproved";

    if (!isAuthoritativelyApproved && !isAllowedDemo) {
      blockedSenseIds.push({
        senseId,
        reason: `authoritative_status_blocked:${authStatus}`,
      });
      continue;
    }

    // Strictly exclude reserved `transfer` contexts! Use only `word_detective` or `context_hunt`.
    const publicContext =
      pack.contexts.find((c) => c.kind === "word_detective") ??
      pack.contexts.find((c) => c.kind === "context_hunt");

    if (!publicContext) {
      blockedSenseIds.push({ senseId, reason: "no_non_transfer_public_context_available" });
      continue;
    }

    const completeSentence = publicContext.sentence.includes("_____")
      ? publicContext.sentence.replace("_____", publicContext.targetSurfaceForm)
      : publicContext.sentence;

    const confusable = pack.semanticRelations?.find(
      (r) => r.relation === "contrast" || r.relation === "nuance_pair" || r.relation === "near_synonym",
    );

    entries.push({
      senseId: pack.senseId,
      lemma: pack.lemma,
      pos: pack.pos,
      senseKey: pack.senseKey,
      polarity: pack.polarity,
      definitionEn: pack.definitionEn,
      definitionTr: pack.definitionTr,
      targetSurfaceForm: publicContext.targetSurfaceForm,
      academicExampleEn: completeSentence,
      signals: publicContext.signals.slice(0, 3).map((s) => ({
        spanText: s.spanText,
        role: s.role,
        explanationTr: s.explanationTr,
      })),
      collocations: pack.collocations.slice(0, 3),
      ...(confusable
        ? { confusableNote: { term: confusable.term, distinctionTr: confusable.nuanceTr } }
        : {}),
      sourceApprovalStatus: isAuthoritativelyApproved ? "approved" : "demo_fixture_unapproved",
    });
  }

  const hasDemo = entries.some((e) => e.sourceApprovalStatus === "demo_fixture_unapproved");
  const isPublicDistributionAllowed =
    manifest.editorialStatus === "approved" && !hasDemo && blockedSenseIds.length === 0 && entries.length > 0;

  return {
    ok: entries.length > 0,
    isPublicDistributionAllowed,
    entries,
    blockedSenseIds,
  };
}

const DEFAULT_ATTRIBUTION = {
  includeWordNetCcBy4: true,
  wordnetNotice: OEWN_2025_PROVENANCE.attribution,
  modificationDisclosure: OEWN_2025_PROVENANCE.modificationDisclosure,
  osymDisclaimer:
    "Outklas bağımsız bir eğitim platformudur; ÖSYM ile herhangi bir kurumsal bağlantısı yoktur. Hiçbir telifli sınav sorusu veya metni yeniden yayımlanmamıştır.",
};

function makeProposedManifest(params: {
  collectionId: string;
  title: string;
  subtitle: string;
  selectedSenseIds: string[];
  targetExam: string;
  domain: string;
  channel?: AcquisitionChannel;
  layout?: CollectionManifest["layout"];
}): CollectionManifest {
  const channel = params.channel ?? "pdf_referral";
  const ctaDestination = buildCampaignUrl("/kelime", {
    channel,
    campaign: params.collectionId,
    content: "guide_cta",
  });
  return collectionManifestSchema.parse({
    collectionId: params.collectionId,
    version: "0.2.0-proposed",
    editorialStatus: "proposed",
    title: params.title,
    subtitle: params.subtitle,
    selectedSenseIds: params.selectedSenseIds,
    theme: "outklas-editorial-light",
    layout: params.layout ?? "a4-single-card",
    targetExam: params.targetExam,
    domain: params.domain,
    attributionRequirements: DEFAULT_ATTRIBUTION,
    ctaDestination,
    campaign: {
      channel,
      campaign: params.collectionId,
      content: "pdf_lead_magnet",
    },
  });
}

/**
 * Generates the 8 proposed editorial candidate collection manifests from the ranked Outklas Lexicon inventory.
 * Guarantees strict subset nesting by construction: Essential 100 ⊂ Core 300 ⊂ Academic 1000.
 * All generated manifests remain `editorialStatus: "proposed"` (never auto-approved).
 */
export function buildProposedCollectionManifests(
  inventory: OutklasLexiconInventory,
  essential100Entries?: Essential100EnrichedEntry[],
): CollectionManifest[] {
  const all = inventory.entries;

  // Enforce strict subset nesting: Essential 100 ⊂ Core 300 ⊂ Academic 1000
  const essentialIds = essential100Entries
    ? essential100Entries.map((e) => e.senseId)
    : all.slice(0, 100).map((e) => e.senseId);
  const essentialLemmaSet = new Set(
    essential100Entries ? essential100Entries.map((e) => e.lemma.toLowerCase()) : all.slice(0, 100).map((e) => e.lemma.toLowerCase()),
  );

  const remainingForCore = all
    .filter((e) => !essentialLemmaSet.has(e.lemma.toLowerCase()))
    .slice(0, Math.max(0, 300 - essentialIds.length))
    .map((e) => e.senseId);
  const core300Ids = [...essentialIds, ...remainingForCore];
  const coreIdSet = new Set(core300Ids);

  const remainingForAcademic = all
    .filter((e) => !essentialLemmaSet.has(e.lemma.toLowerCase()) && !coreIdSet.has(e.senseId))
    .slice(0, Math.max(0, 1000 - core300Ids.length))
    .map((e) => e.senseId);
  const academic1000Ids = [...core300Ids, ...remainingForAcademic];

  const byDomain = (domain: "health_sciences" | "natural_sciences" | "social_sciences", limit = 150) =>
    [...all]
      .filter(
        (e) =>
          e.dominantDomain === domain ||
          (e.osymEvidence?.domainCounts[domain] ?? 0) > 0 ||
          (e.osymEvidence?.yokdilDomainFrequency[domain] ?? 0) > 0,
      )
      .sort(
        (a, b) =>
          (b.osymEvidence?.yokdilDomainFrequency[domain] ?? 0) - (a.osymEvidence?.yokdilDomainFrequency[domain] ?? 0) ||
          (b.osymEvidence?.domainCounts[domain] ?? 0) - (a.osymEvidence?.domainCounts[domain] ?? 0) ||
          b.priority.rankScore - a.priority.rankScore,
      )
      .slice(0, limit)
      .map((e) => e.senseId);

  const confusables = all
    .filter((e) => e.confusableWith.length > 0)
    .slice(0, 100)
    .map((e) => e.senseId);

  const collocations = all
    .filter(
      (e) =>
        e.category === "collocation" ||
        e.category === "phrasal_verb" ||
        e.category === "multi_word_expression",
    )
    .slice(0, 150)
    .map((e) => e.senseId);

  return [
    makeProposedManifest({
      collectionId: "essential-100",
      title: "Outklas Essential 100",
      subtitle: "YDS ve YÖKDİL için en yüksek öncelikli 100 akademik anlam ve bağlamsal çözüm rehberi",
      selectedSenseIds: essentialIds,
      targetExam: "YDS / e-YDS / YÖKDİL",
      domain: "general_academic",
    }),
    makeProposedManifest({
      collectionId: "core-300",
      title: "Outklas Core 300",
      subtitle: "Akademik okuma ve kelime sorularının çekirdeğini oluşturan 300 temel anlam",
      selectedSenseIds: core300Ids,
      targetExam: "YDS / e-YDS / YÖKDİL",
      domain: "general_academic",
      layout: "a4-two-column",
    }),
    makeProposedManifest({
      collectionId: "academic-1000",
      title: "Outklas Academic 1000",
      subtitle: "İleri düzey akademik İngilizce ve tam sınav kapsamı için 1000 anlamlık ana envanter",
      selectedSenseIds: academic1000Ids,
      targetExam: "YDS / e-YDS / YÖKDİL",
      domain: "general_academic",
      layout: "a4-two-column",
    }),
    makeProposedManifest({
      collectionId: "health-sciences",
      title: "Outklas Sağlık Bilimleri Kelime Rehberi",
      subtitle: "YÖKDİL Sağlık ve klinik akademik metinlerde öne çıkan anlamlar",
      selectedSenseIds: byDomain("health_sciences"),
      targetExam: "YÖKDİL Sağlık",
      domain: "health_sciences",
    }),
    makeProposedManifest({
      collectionId: "natural-sciences",
      title: "Outklas Fen Bilimleri Kelime Rehberi",
      subtitle: "YÖKDİL Fen, ekoloji, fizik ve mühendislik metinlerinde öne çıkan anlamlar",
      selectedSenseIds: byDomain("natural_sciences"),
      targetExam: "YÖKDİL Fen",
      domain: "natural_sciences",
    }),
    makeProposedManifest({
      collectionId: "social-sciences",
      title: "Outklas Sosyal Bilimler Kelime Rehberi",
      subtitle: "YÖKDİL Sosyal, ekonomi, hukuk, tarih ve sosyoloji metinlerinde öne çıkan anlamlar",
      selectedSenseIds: byDomain("social_sciences"),
      targetExam: "YÖKDİL Sosyal",
      domain: "social_sciences",
    }),
    makeProposedManifest({
      collectionId: "confusable-words",
      title: "Outklas Karıştırılan Akademik Kelimeler",
      subtitle: "Biçim veya anlam açısından sık karıştırılan çiftler ve bağlamsal ayrımları",
      selectedSenseIds: confusables,
      targetExam: "YDS / YÖKDİL",
      domain: "confusable_pairs",
    }),
    makeProposedManifest({
      collectionId: "academic-collocations",
      title: "Outklas Akademik Eşdizimler ve Öbek Fiiller",
      subtitle: "Sınav metinlerinde birlikte kullanılan fiil-edat kalıpları ve akademik ifadeler",
      selectedSenseIds: collocations,
      targetExam: "YDS / YÖKDİL",
      domain: "collocations_mwe",
    }),
  ];
}
