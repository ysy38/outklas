import jsQR from "jsqr";
import { describe, expect, it } from "vitest";
import { STARTER_VERIFIED_WORDPACKS } from "@/content/wordlab-starter";
import { buildEnrichedEssential100, ESSENTIAL_100_SPECS, ESSENTIAL_100_UNITS } from "./essential-100";
import { buildStressTest100Entries, PREVIEW_DEMO_ENTRIES } from "./preview-fixtures";
import {
  buildOutklasLexiconInventory,
  computePriorityBreakdown,
  CURATED_ACADEMIC_SUPPLEMENTS,
} from "./inventory";
import { buildCampaignUrl, LEXICON_FUNNEL_EVENTS } from "./marketing";
import { classifyAcademicDomain, extractOsymLexicalEvidence, lemmatizeToken } from "./osym-evidence";
import { renderVocabularyGuideHtml, resolveCoverConfig } from "./pdf-template";
import {
  buildProposedCollectionManifests,
  selectPublishableEntries,
  type AuthoritativeApprovalState,
  type CollectionManifest,
  type ExportSourcePack,
} from "./publishing";
import { encodeQrMatrix, renderQrSvg } from "./qr";
import {
  renderEssential100PublicReleaseHtml,
  renderEssential100ReleaseCandidateHtml,
} from "./release-candidate";
import { defaultWordNetDir, OEWN_2025_PROVENANCE, OfflineWordNet } from "./wordnet";

/** Renders a boolean QR matrix to an RGBA buffer and decodes it with the independent `jsqr` decoder. */
function decodeQrIndependently(matrix: boolean[][]): string | null {
  const scale = 4;
  const quiet = 4;
  const dim = (matrix.length + quiet * 2) * scale;
  const rgba = new Uint8ClampedArray(dim * dim * 4).fill(255);
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix.length; c++) {
      if (!matrix[r][c]) continue;
      for (let dr = 0; dr < scale; dr++) {
        for (let dc = 0; dc < scale; dc++) {
          const y = (r + quiet) * scale + dr;
          const x = (c + quiet) * scale + dc;
          const idx = (y * dim + x) * 4;
          rgba[idx] = 0;
          rgba[idx + 1] = 0;
          rgba[idx + 2] = 0;
          rgba[idx + 3] = 255;
        }
      }
    }
  }
  const decoded = jsQR(rgba, dim, dim);
  return decoded?.data ?? null;
}

const sharedWordNet = new OfflineWordNet(defaultWordNetDir());

describe("Lexicon: Open English WordNet 2025 offline lookup", () => {
  const wn = sharedWordNet;

  it("looks up lemma, POS, synsets, definitions, synonyms, antonyms, and spelling variants offline", () => {
    expect(wn.isAvailable()).toBe(true);

    const mitigate = wn.lookup("mitigate", "verb");
    expect(mitigate.found).toBe(true);
    expect(mitigate.senses.length).toBeGreaterThan(0);
    expect(mitigate.senses[0].synsetId).toMatch(/^\d+-v$/);
    expect(mitigate.senses[0].definitions.length).toBeGreaterThan(0);
    expect(mitigate.provenance.license).toBe("CC BY 4.0");
    expect(mitigate.provenance.edition).toBe("2025");

    const uk = wn.lookup("analyse", "verb");
    expect(uk.found).toBe(true);

    const prec = wn.lookup("precipitate");
    expect(prec.found).toBe(true);
    expect(prec.senses.some((s) => s.pos === "verb")).toBe(true);
    expect(prec.senses.some((s) => s.pos === "noun")).toBe(true);
  });
});

describe("Lexicon: Deduplicated ÖSYM & YÖKDİL lexical evidence extraction", () => {
  it("lemmatizes regular and irregular forms deterministically", () => {
    const targets = new Set(["mitigate", "discrepancy", "undermine", "arise", "curb"]);
    expect(lemmatizeToken("mitigated", targets)).toBe("mitigate");
    expect(lemmatizeToken("discrepancies", targets)).toBe("discrepancy");
    expect(lemmatizeToken("undermining", targets)).toBe("undermine");
    expect(lemmatizeToken("arose", targets)).toBe("arise");
    expect(lemmatizeToken("curbed", targets)).toBe("curb");
  });

  it("classifies academic domains deterministically", () => {
    expect(classifyAcademicDomain("Clinical trials revealed viral immune responses in patients.")).toBe("health_sciences");
    expect(classifyAcademicDomain("Glacial melting alters marine biodiversity and carbon cycles.")).toBe("natural_sciences");
    expect(classifyAcademicDomain("Economic inequality reshaped urban migration and public policy.")).toBe("social_sciences");
  });

  it("separates token, question, and distinct exam frequencies with deduplication and reliability tiers", () => {
    const report = extractOsymLexicalEvidence({
      targetSingleWords: ["mitigate", "undermine", "prevalence", "ambiguous", "enhance", "alleviate"],
      targetMwes: ["account for", "stem from", "bring about", "cope with"],
      yokdilDocuments: [
        {
          slug: "yokdil_2021_saglik_synth",
          file: "synthetic.pdf",
          year: 2021,
          domain: "health_sciences",
          pages: ["Clinical interventions alleviate severe symptoms and mitigate chronic inflammation in older patients."],
        },
      ],
    });
    expect(report.corpusCoverage.documentsScanned).toBeGreaterThan(10);
    expect(report.deduplication.uniqueQuestionsCounted).toBeLessThanOrEqual(report.deduplication.rawQuestionsScanned);
    const alleviate = report.evidenceByLemma.alleviate;
    expect(alleviate).toBeDefined();
    expect(alleviate.tokenFrequency).toBeGreaterThanOrEqual(alleviate.questionFrequency);
    expect(alleviate.questionFrequency).toBeGreaterThanOrEqual(alleviate.distinctExamFrequency);
    expect(alleviate.yokdilDomainFrequency.health_sciences).toBeGreaterThanOrEqual(1);
    expect(alleviate.reliabilityTokenCounts.text_extracted).toBeGreaterThanOrEqual(1);
  });
});

describe("Lexicon: Sense-level inventory, Essential 100 balance & subset nesting", () => {
  it("explicitly reports missing evidence and never fabricates student error data", () => {
    const score = computePriorityBreakdown({
      osym: null,
      inWordNet: true,
      wordnetHasRelations: true,
      isMweOrCollocation: false,
      isAcademicLengthOrSupplement: true,
      studentErrorRate: null,
    });
    expect(score.components.examRelevance).toBeNull();
    expect(score.components.studentErrorData).toBeNull();
    expect(score.missingEvidence).toContain("osym_exam_evidence");
    expect(score.missingEvidence).toContain("student_error_data");
    expect(score.rankScore).toBeLessThan(score.compositeScore);
  });

  it("curates 100 balanced Essential senses across 10 units with canonical wl-* IDs, 30/30 pilot reuse, and strict subset nesting", () => {
    expect(ESSENTIAL_100_SPECS.length).toBe(100);
    expect(new Set(ESSENTIAL_100_SPECS.map((s) => s.senseId)).size).toBe(100);
    expect(ESSENTIAL_100_SPECS.every((s) => s.senseId.startsWith("wl-"))).toBe(true);
    expect(ESSENTIAL_100_SPECS.filter((s) => s.reusesPilotBrief).length).toBe(30);
    expect(ESSENTIAL_100_UNITS.length).toBe(10);

    // Separated account for senses
    expect(ESSENTIAL_100_SPECS.some((s) => s.senseId === "wl-account-for-mwe-explain")).toBe(true);
    expect(ESSENTIAL_100_SPECS.some((s) => s.senseId === "wl-account-for-mwe-constitute")).toBe(true);

    // No basic everyday words / function words
    const lemmas = new Set(ESSENTIAL_100_SPECS.map((s) => s.lemma));
    for (const banned of ["understand", "often", "government", "for example", "for instance", "know", "keep"]) {
      expect(lemmas.has(banned)).toBe(false);
    }

    const posCounts = ESSENTIAL_100_SPECS.reduce<Record<string, number>>((acc, s) => {
      acc[s.pos] = (acc[s.pos] ?? 0) + 1;
      return acc;
    }, {});
    expect(posCounts).toEqual({ verb: 35, noun: 25, adjective: 20, adverb: 10, mwe: 10 });

    const wn = sharedWordNet;
    const osymReport = extractOsymLexicalEvidence({
      targetSingleWords: ESSENTIAL_100_SPECS.filter((s) => !s.lemma.includes(" ")).map((s) => s.lemma),
      targetMwes: ESSENTIAL_100_SPECS.filter((s) => s.lemma.includes(" ")).map((s) => s.lemma),
    });
    const essential100 = buildEnrichedEssential100({ wordnet: wn, osymReport });
    const inv = buildOutklasLexiconInventory({
      discoveryCandidates: [
        { sourceId: 1, canonicalForm: "know", category: "single_word" },
        { sourceId: 2, canonicalForm: "compare", category: "single_word" },
        { sourceId: 3, canonicalForm: "give rise to", category: "multi_word_expression" },
        { sourceId: 4, canonicalForm: "resist to", category: "invalid_or_ambiguous" },
      ],
      wordnet: wn,
      osymReport,
    });
    expect(inv.stats.overlapBetweenDiscoveryAndSupplements).toBe(1);
    expect(inv.stats.overlapLemmas).toEqual(["give rise to"]);
    // Multi-POS uncurated headwords MUST NOT be misattributed to "noun"
    expect(inv.entries.find((e) => e.lemma === "know")?.pos).toBe("unverified_lemma");
    expect(inv.entries.find((e) => e.lemma === "compare")?.pos).toBe("unverified_lemma");
    expect(inv.entries.find((e) => e.lemma === "mitigate")?.inventoryUnitType).toBe("curated_sense");

    const manifests = buildProposedCollectionManifests(inv, essential100);
    const e100 = new Set(manifests.find((m) => m.collectionId === "essential-100")!.selectedSenseIds);
    const c300 = new Set(manifests.find((m) => m.collectionId === "core-300")!.selectedSenseIds);
    const a1000 = new Set(manifests.find((m) => m.collectionId === "academic-1000")!.selectedSenseIds);

    expect([...e100].every((id) => c300.has(id))).toBe(true);
    expect([...c300].every((id) => a1000.has(id))).toBe(true);
  });
});

describe("Lexicon: Authoritative publishing gate & independent QR verification", () => {
  const samplePack: ExportSourcePack = {
    senseId: STARTER_VERIFIED_WORDPACKS[0].senseId,
    lemma: STARTER_VERIFIED_WORDPACKS[0].lemma,
    pos: STARTER_VERIFIED_WORDPACKS[0].pos,
    senseKey: STARTER_VERIFIED_WORDPACKS[0].senseKey,
    polarity: STARTER_VERIFIED_WORDPACKS[0].polarity,
    definitionEn: STARTER_VERIFIED_WORDPACKS[0].definitionEn,
    definitionTr: STARTER_VERIFIED_WORDPACKS[0].definitionTr,
    collocations: STARTER_VERIFIED_WORDPACKS[0].collocations,
    semanticRelations: STARTER_VERIFIED_WORDPACKS[0].semanticRelations,
    contexts: STARTER_VERIFIED_WORDPACKS[0].contexts.map((c) => ({
      kind: c.kind,
      sentence: c.sentence,
      targetSurfaceForm: c.targetSurfaceForm,
      signals: c.signals.map((s) => ({ spanText: s.spanText, role: s.role, explanationTr: s.explanationTr })),
    })),
    // Caller attempts to spoof editorialStatus: "approved" on the pack object!
    editorialStatus: "approved",
  };

  const manifest: CollectionManifest = {
    collectionId: "test-col",
    version: "1.0.0",
    editorialStatus: "approved",
    title: "Test Guide",
    subtitle: "Test subtitle for guide",
    selectedSenseIds: [samplePack.senseId],
    theme: "outklas-editorial-light",
    layout: "a4-single-card",
    targetExam: "YDS",
    domain: "general_academic",
    attributionRequirements: {
      includeWordNetCcBy4: true,
      wordnetNotice: OEWN_2025_PROVENANCE.attribution,
      modificationDisclosure: OEWN_2025_PROVENANCE.modificationDisclosure,
      osymDisclaimer: "No affiliation with OSYM.",
    },
    ctaDestination: "https://outklas.com/kelime?utm_source=outklas_pdf&utm_medium=lead_magnet&utm_campaign=test-col",
    campaign: { channel: "pdf_referral", campaign: "test-col" },
  };

  it("ignores spoofed caller-side approved labels and requires authoritative DB approval state", () => {
    // Authoritative map says "staging" -> MUST block despite samplePack.editorialStatus === "approved"!
    const stagingAuth = new Map<string, AuthoritativeApprovalState>([[samplePack.senseId, "staging"]]);
    const blocked = selectPublishableEntries(manifest, [samplePack], { authoritativeApprovals: stagingAuth });
    expect(blocked.entries.length).toBe(0);
    expect(blocked.isPublicDistributionAllowed).toBe(false);
    expect(blocked.blockedSenseIds[0].reason).toBe("authoritative_status_blocked:staging");

    // Authoritative map says "published" -> allowed
    const publishedAuth = new Map<string, AuthoritativeApprovalState>([[samplePack.senseId, "published"]]);
    const allowed = selectPublishableEntries(manifest, [samplePack], { authoritativeApprovals: publishedAuth });
    expect(allowed.ok).toBe(true);
    expect(allowed.isPublicDistributionAllowed).toBe(true);

    // Reserved transfer contexts are NEVER exported
    const transferOnly: ExportSourcePack = {
      ...samplePack,
      contexts: samplePack.contexts.filter((c) => c.kind === "transfer"),
    };
    const transferBlocked = selectPublishableEntries(manifest, [transferOnly], { authoritativeApprovals: publishedAuth });
    expect(transferBlocked.entries.length).toBe(0);
    expect(transferBlocked.blockedSenseIds[0].reason).toBe("no_non_transfer_public_context_available");
  });

  it("generates scannable QR codes verified by the independent jsQR decoder and valid A4 HTML", () => {
    const url = buildCampaignUrl("/kelime", { channel: "pdf_referral", campaign: "essential-100", content: "guide_cta" });
    expect(LEXICON_FUNNEL_EVENTS.some((e) => e.event === "pdf_download")).toBe(true);

    const matrix = encodeQrMatrix(url);
    const decoded = decodeQrIndependently(matrix);
    expect(decoded).toBe(url);

    const svg = renderQrSvg(url);
    expect(svg).toContain("<svg");

    const html = renderVocabularyGuideHtml({
      manifest: {
        ...manifest,
        collectionId: "essential-preview",
        title: "Outklas Essential 100",
        targetExam: "YDS & YÖKDİL",
      },
      entries: PREVIEW_DEMO_ENTRIES,
      previewWatermark: "TASARIM ÖNİZLEMESİ · 5 ÖRNEK ANLAM · YAYINLANMAMIŞ İÇERİK",
    });
    expect(html).toContain("100<span>.</span>");
    expect(html).toContain("Akademik Kelime");
    expect(html).toContain("Open English WordNet 2025");
    expect(html).toContain("CC BY 4.0");
    expect(html).toContain("target-pill");
    expect(html).toContain("sig-highlight");
    expect(html).toContain("unit-opening");
    expect(html).toContain("unit-closing");
    expect(html).toContain("unit-checkpoint");
    // Checkpoints reference collection + unit honestly without claiming a unit-specific workout route
    expect(html).toContain('<span lang="en">Essential 100</span> · Ünite 2 Kontrol Noktası');
    expect(html).toContain("WordLab’de Bağlam Pratiği →");
    expect(html).not.toContain("Ünite 2 WordLab Alıştırması");
    // Secondary collocation example sentences omitted in compact PDF, retained in underlying content bank
    expect(PREVIEW_DEMO_ENTRIES[0].collocations[0].exampleEn.length).toBeGreaterThan(10);
    expect(html).not.toContain(PREVIEW_DEMO_ENTRIES[0].collocations[0].exampleEn);
    // No literal HTML entities inside CSS `<style>` block (e.g. `&amp;` in running headers)
    const styleBlock = html.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "";
    expect(styleBlock).not.toContain("&amp;");
    expect(styleBlock).not.toContain("overflow: hidden");
    expect(html).not.toContain("mitigate severe hospitalizations");

    // Configurable cover across Core 300, Academic 1000, and domain-specific guides
    const coreCover = resolveCoverConfig({ ...manifest, collectionId: "core-300", title: "Outklas Core 300" }, PREVIEW_DEMO_ENTRIES);
    expect(coreCover.heroNumber).toBe("300");
    expect(coreCover.editionLabel).toBe("CORE SERIES / 02");

    const acadCover = resolveCoverConfig({ ...manifest, collectionId: "academic-1000", title: "Outklas Academic 1000" }, PREVIEW_DEMO_ENTRIES);
    expect(acadCover.heroNumber).toBe("1000");
    expect(acadCover.editionLabel).toBe("ACADEMIC SERIES / 03");

    const healthCover = resolveCoverConfig(
      { ...manifest, collectionId: "health-sciences", title: "Outklas Sağlık Bilimleri", domain: "health_sciences", targetExam: "YÖKDİL Sağlık" },
      PREVIEW_DEMO_ENTRIES,
    );
    expect(healthCover.editionLabel).toContain("SAĞLIK");
    expect(healthCover.kicker).toBe("YÖKDİL Sağlık");

    // 100-entry offline stress test produces all 100 entries across 10 units
    const stressEntries = buildStressTest100Entries();
    expect(stressEntries.length).toBe(100);
    expect(new Set(stressEntries.map((e) => e.unitNumber)).size).toBe(10);
    expect(stressEntries.every((e) => e.sourceApprovalStatus === "demo_fixture_unapproved")).toBe(true);
    const stressHtml = renderVocabularyGuideHtml({
      manifest: { ...manifest, collectionId: "essential-100", editorialStatus: "proposed" },
      entries: stressEntries,
      previewWatermark: "DÜZEN STRES TESTİ · 100 ANLAM · YAYINLANMAMIŞ İÇERİK",
    });
    expect(stressHtml).toContain('<span class="num-pill">100</span>');
  });

  it("renders the watermarked Essential 100 RC-1 HTML from 100 hash-verified packs with zero transfer or metadata leaks", () => {
    const rc = renderEssential100ReleaseCandidateHtml(process.cwd(), { generatedDate: "2026-12-17" });
    expect(rc.verifiedCount).toBe(100);
    expect(rc.entries.length).toBe(100);
    expect(rc.manifest.editorialStatus).toBe("proposed");
    expect(rc.manifest.version).toBe("1.0.0-rc1");
    expect(rc.html).toContain("İÇ YAYIN ADAYI (RC-1)");
    expect(rc.html).toContain('<span class="num-pill">100</span>');
    expect(rc.html).toContain("Ünite 7 · Kesinlik, Standartlar ve Uygulanabilirlik");
    expect(rc.html).toContain("Ünite 8 · Risk, Şiddet, Hassasiyet ve Yaygınlık");
    expect(rc.html).toContain("Ünite 9 · Akademik Zarflar ve Kapsam Sinyalleri");
    expect(rc.html).not.toContain("senseId");
    expect(rc.html).not.toContain("wl-account-for-");
    expect(rc.html).not.toContain("conclusive vs. conclusive vs.");
    expect(rc.html).toContain("utm_content=cover_cta");
    expect(rc.html).toContain("utm_content=closing_wordlab_cta");
    expect(rc.html).toContain("utm_content=pdf_diagnostic_cta");
    expect(rc.html).toContain("40 soruluk testle");
    expect(rc.html).toContain("yaklaşık 30 dakikada ölç");
    expect(rc.html).not.toContain("15 dakikada ölç");
    expect(rc.excludedTransferSentences.length).toBe(200);
    expect(rc.excludedRecallSentences.length).toBe(100);
  });

  it("renders the authorized public Essential 100 v1.0 HTML with zero RC watermarks or unpublished labels", () => {
    const pub = renderEssential100PublicReleaseHtml(process.cwd(), { generatedDate: "2026-12-22" });
    expect(pub.approvedCount).toBe(100);
    expect(pub.entries.length).toBe(100);
    expect(pub.manifest.version).toBe("1.0.0");
    expect(pub.manifest.editorialStatus).toBe("approved");
    expect(pub.html).toContain("ESSENTIAL SERIES / 01");
    expect(pub.html).toContain("ESSENTIAL 100  /  ONAYLI BASKI");
    expect(pub.html).toContain("Sürüm:</strong> 1.0.0");
    expect(pub.html).toContain("utm_content=cover_cta");
    expect(pub.html).toContain("utm_content=closing_wordlab_cta");
    expect(pub.html).toContain("utm_content=pdf_diagnostic_cta");
    expect(pub.html).toContain("40 soruluk testle");
    expect(pub.html).toContain("yaklaşık 30 dakikada ölç");
    expect(pub.html).not.toContain("RC-1");
    expect(pub.html).not.toContain("İÇ YAYIN ADAYI");
    expect(pub.html).not.toContain("YAYINLANMAMIŞ");
    expect(pub.html).not.toContain("İÇ ÖNİZLEME");
    expect(pub.html).not.toContain("Önizleme Durumu");
    expect(pub.html).not.toContain('class="demo-note"');
    expect(pub.html).not.toContain('class="attr-watermark"');
    expect(pub.html).not.toContain("senseId");
    expect(pub.html).not.toContain("wl-account-for-");
  });
});
