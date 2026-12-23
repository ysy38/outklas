import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { STARTER_VERIFIED_WORDPACKS } from "@/content/wordlab-starter";
import { getDb } from "@/db/client";
import { wlSenses } from "@/db/wordlab-schema";
import {
  buildEnrichedEssential100,
  ESSENTIAL_100_SPECS,
  renderEssential100Markdown,
} from "@/modules/lexicon/essential-100";
import {
  buildOutklasLexiconInventory,
  CURATED_ACADEMIC_SUPPLEMENTS,
  type DiscoveryInputCandidate,
} from "@/modules/lexicon/inventory";
import { extractOsymLexicalEvidence } from "@/modules/lexicon/osym-evidence";
import { buildStressTest100Entries, PREVIEW_DEMO_ENTRIES } from "@/modules/lexicon/preview-fixtures";
import { renderVocabularyGuideHtml } from "@/modules/lexicon/pdf-template";
import {
  renderEssential100PublicReleaseHtml,
  renderEssential100ReleaseCandidateHtml,
} from "@/modules/lexicon/release-candidate";
import {
  buildProposedCollectionManifests,
  collectionManifestSchema,
  selectPublishableEntries,
  type AuthoritativeApprovalState,
  type CollectionManifest,
  type ExportSourcePack,
} from "@/modules/lexicon/publishing";
import { defaultWordNetDir, OEWN_2025_PROVENANCE, OfflineWordNet } from "@/modules/lexicon/wordnet";
import { extractYokdilPdfTexts } from "./yokdil-extract";

function findHeadlessBrowser(): string | null {
  const candidates = [
    "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe",
    "/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
  ];
  return candidates.find((p) => existsSync(p)) ?? null;
}

function toWindowsPathIfNeeded(browserBin: string, linuxPath: string): string {
  if (!browserBin.endsWith(".exe")) return linuxPath;
  return execFileSync("wslpath", ["-w", linuxPath], { encoding: "utf8" }).trim();
}

function renderPdfFromHtml(htmlPath: string, pdfPath: string): string | null {
  const browser = findHeadlessBrowser();
  if (!browser) return null;
  const htmlArg = browser.endsWith(".exe")
    ? `file:///${toWindowsPathIfNeeded(browser, htmlPath).replace(/\\/g, "/")}`
    : `file://${htmlPath}`;
  const pdfArg = toWindowsPathIfNeeded(browser, pdfPath);
  execFileSync(
    browser,
    [
      "--headless",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--print-to-pdf=${pdfArg}`,
      htmlArg,
    ],
    { stdio: "pipe" },
  );
  return existsSync(pdfPath) ? browser : null;
}

function loadDiscoveryCandidates(rootDir: string): DiscoveryInputCandidate[] {
  const reportPath = path.join(rootDir, ".data", "wordlab", "candidate-report.json");
  if (!existsSync(reportPath)) {
    throw new Error(`Discovery candidate report not found at ${reportPath}.`);
  }
  const raw = JSON.parse(readFileSync(reportPath, "utf8")) as {
    candidates: { sourceId: number; canonicalForm: string; category: string }[];
  };
  return raw.candidates.map((c) => ({
    sourceId: c.sourceId,
    canonicalForm: c.canonicalForm,
    category: c.category,
  }));
}

async function runBuildAll(rootDir: string) {
  const outDir = path.join(rootDir, ".data", "lexicon");
  const collectionsDir = path.join(outDir, "collections");
  const docsDir = path.join(rootDir, "docs", "lexicon");
  mkdirSync(collectionsDir, { recursive: true });
  mkdirSync(docsDir, { recursive: true });

  const wordnet = new OfflineWordNet(defaultWordNetDir(rootDir));
  const wnStats = wordnet.stats();
  if (!wnStats.available) {
    throw new Error(
      `Open English WordNet 2025 snapshot not found in ${defaultWordNetDir(rootDir)}. Download ${OEWN_2025_PROVENANCE.downloadUrl} first.`,
    );
  }

  const discovery = loadDiscoveryCandidates(rootDir);
  const targetSingleWords = new Set<string>();
  const targetMwes = new Set<string>();

  for (const c of discovery) {
    if (c.category === "low_priority" || c.category === "invalid_or_ambiguous") continue;
    if (c.canonicalForm.includes(" ")) targetMwes.add(c.canonicalForm);
    else targetSingleWords.add(c.canonicalForm);
  }
  for (const sup of CURATED_ACADEMIC_SUPPLEMENTS) {
    if (sup.lemma.includes(" ")) targetMwes.add(sup.lemma.toLowerCase());
    else targetSingleWords.add(sup.lemma.toLowerCase());
  }
  for (const e100 of ESSENTIAL_100_SPECS) {
    if (e100.lemma.includes(" ")) targetMwes.add(e100.lemma.toLowerCase());
    else targetSingleWords.add(e100.lemma.toLowerCase());
  }

  const yokdilDocuments = await extractYokdilPdfTexts(rootDir);

  const osymReport = extractOsymLexicalEvidence({
    rootDir,
    targetSingleWords: [...targetSingleWords],
    targetMwes: [...targetMwes],
    yokdilDocuments,
  });

  const osymPath = path.join(outDir, "osym-evidence-report.json");
  writeFileSync(osymPath, JSON.stringify(osymReport, null, 2));

  const inventory = buildOutklasLexiconInventory({
    discoveryCandidates: discovery,
    wordnet,
    osymReport,
  });

  const inventoryPath = path.join(outDir, "inventory.json");
  writeFileSync(inventoryPath, JSON.stringify(inventory, null, 2));

  const essential100 = buildEnrichedEssential100({ wordnet, osymReport });
  const essentialJsonPath = path.join(collectionsDir, "essential-100.json");
  const essentialMdPath = path.join(docsDir, "essential-100.md");
  writeFileSync(essentialJsonPath, JSON.stringify(essential100, null, 2));
  writeFileSync(essentialMdPath, renderEssential100Markdown(essential100), "utf8");

  const manifests = buildProposedCollectionManifests(inventory, essential100);
  for (const m of manifests) {
    writeFileSync(path.join(collectionsDir, `${m.collectionId}.manifest.json`), JSON.stringify(m, null, 2));
  }

  // Verify strict subset nesting
  const e100Set = new Set(manifests.find((m) => m.collectionId === "essential-100")!.selectedSenseIds);
  const c300Set = new Set(manifests.find((m) => m.collectionId === "core-300")!.selectedSenseIds);
  const a1000Set = new Set(manifests.find((m) => m.collectionId === "academic-1000")!.selectedSenseIds);
  const e100InC300 = [...e100Set].every((id) => c300Set.has(id));
  const c300InA1000 = [...c300Set].every((id) => a1000Set.has(id));

  console.log(
    JSON.stringify(
      {
        wordnet: { ...wnStats, edition: OEWN_2025_PROVENANCE.edition, license: OEWN_2025_PROVENANCE.license },
        osym: {
          ...osymReport.corpusCoverage,
          documents: undefined,
          deduplication: osymReport.deduplication,
          totalDistinctLemmasMatched: osymReport.totalDistinctLemmasMatched,
          totalDistinctMwesMatched: osymReport.totalDistinctMwesMatched,
          reportPath: osymPath,
        },
        inventory: {
          ...inventory.stats,
          inventoryPath,
        },
        essential100: {
          count: essential100.length,
          wordnetVerifiedPosCount: essential100.filter((e) => e.wordnetEvidence.verifiedPosMatch).length,
          examMatchedCount: essential100.filter((e) => e.examEvidence.tokenFrequency > 0).length,
          subsetNestingVerified: { e100InC300, c300InA1000 },
          jsonPath: essentialJsonPath,
          mdPath: essentialMdPath,
        },
      },
      null,
      2,
    ),
  );
}

function runPreviewPdf(rootDir: string) {
  const previewsDir = path.join(rootDir, ".data", "lexicon", "previews");
  mkdirSync(previewsDir, { recursive: true });

  const previewManifest: CollectionManifest = {
    collectionId: "essential-preview",
    version: "0.3.0-preview",
    editorialStatus: "proposed",
    title: "YDS & YÖKDİL için 100 Akademik Kelime",
    subtitle: "Bağlamsal çıkarım, Türkçe çevirili akademik örnekler ve doğal eşdizimlerle 10 tematik ünitelik çalışma rehberi (5 örnek anlamlık iç önizleme)",
    selectedSenseIds: PREVIEW_DEMO_ENTRIES.map((p) => p.senseId),
    theme: "outklas-editorial-light",
    layout: "a4-single-card",
    targetExam: "YDS / e-YDS / YÖKDİL",
    domain: "general_academic",
    attributionRequirements: {
      includeWordNetCcBy4: true,
      wordnetNotice: OEWN_2025_PROVENANCE.attribution,
      modificationDisclosure: OEWN_2025_PROVENANCE.modificationDisclosure,
      osymDisclaimer:
        "Outklas bağımsız bir eğitim platformudur; ÖSYM ile herhangi bir kurumsal bağlantısı yoktur. Hiçbir telifli sınav sorusu veya metni yeniden yayımlanmamıştır.",
    },
    ctaDestination:
      "https://outklas.com/kelime?utm_source=outklas_pdf&utm_medium=lead_magnet&utm_campaign=essential-100&utm_content=cover_cta",
    campaign: {
      channel: "pdf_referral",
      campaign: "essential-100",
      content: "preview_prototype",
    },
  };

  const html = renderVocabularyGuideHtml({
    manifest: previewManifest,
    entries: PREVIEW_DEMO_ENTRIES,
    previewWatermark: "TASARIM ÖNİZLEMESİ · 5 ÖRNEK ANLAM · YAYINLANMAMIŞ İÇERİK",
  });

  const htmlPath = path.join(previewsDir, "outklas-essential-preview.html");
  const pdfPath = path.join(previewsDir, "outklas-essential-preview.pdf");
  writeFileSync(htmlPath, html, "utf8");
  const renderer = renderPdfFromHtml(htmlPath, pdfPath);

  console.log(
    JSON.stringify(
      {
        previewManifest: previewManifest.collectionId,
        isPublicDistributionAllowed: false,
        exportedCount: PREVIEW_DEMO_ENTRIES.length,
        blockedCount: 0,
        htmlPath,
        pdfPath: renderer ? pdfPath : null,
        renderer: renderer ?? "html_only_no_headless_browser",
      },
      null,
      2,
    ),
  );
}

function runStressTestPdf(rootDir: string) {
  const previewsDir = path.join(rootDir, ".data", "lexicon", "previews");
  mkdirSync(previewsDir, { recursive: true });

  const entries = buildStressTest100Entries();
  const stressManifest: CollectionManifest = {
    collectionId: "essential-100",
    version: "0.3.0-stress-test",
    editorialStatus: "proposed",
    title: "Outklas Essential 100",
    subtitle: "10 tematik ünite. Ezberin ötesinde, bağlamdan anlam çıkarma.",
    selectedSenseIds: entries.map((e) => e.senseId),
    theme: "outklas-editorial-light",
    layout: "a4-single-card",
    targetExam: "YDS / e-YDS / YÖKDİL",
    domain: "general_academic",
    attributionRequirements: {
      includeWordNetCcBy4: true,
      wordnetNotice: OEWN_2025_PROVENANCE.attribution,
      modificationDisclosure: OEWN_2025_PROVENANCE.modificationDisclosure,
      osymDisclaimer:
        "Outklas bağımsız bir eğitim platformudur; ÖSYM ile herhangi bir kurumsal bağlantısı yoktur. Hiçbir telifli sınav sorusu veya metni yeniden yayımlanmamıştır.",
    },
    ctaDestination:
      "https://outklas.com/kelime?utm_source=outklas_pdf&utm_medium=lead_magnet&utm_campaign=essential-100&utm_content=cover_cta",
    campaign: {
      channel: "pdf_referral",
      campaign: "essential-100",
      content: "stress_test_100",
    },
  };

  const html = renderVocabularyGuideHtml({
    manifest: stressManifest,
    entries,
    previewWatermark: "DÜZEN STRES TESTİ · 100 ANLAM · ÇEVRİMDIŞI FİKSTÜR · YAYINLANMAMIŞ İÇERİK",
    cover: {
      runningHeaderRight: "ESSENTIAL 100  /  STRES TESTİ (YAYINLANMAMIŞ)",
    },
  });

  const htmlPath = path.join(previewsDir, "outklas-essential-100-stress-test.html");
  const pdfPath = path.join(previewsDir, "outklas-essential-100-stress-test.pdf");
  writeFileSync(htmlPath, html, "utf8");
  const renderer = renderPdfFromHtml(htmlPath, pdfPath);

  console.log(
    JSON.stringify(
      {
        stressTestManifest: stressManifest.collectionId,
        isPublicDistributionAllowed: false,
        exportedCount: entries.length,
        htmlPath,
        pdfPath: renderer ? pdfPath : null,
        renderer: renderer ?? "html_only_no_headless_browser",
      },
      null,
      2,
    ),
  );
}

function runReleaseCandidatePdf(rootDir: string) {
  const previewsDir = path.join(rootDir, ".data", "lexicon", "previews");
  mkdirSync(previewsDir, { recursive: true });

  const rc = renderEssential100ReleaseCandidateHtml(rootDir);
  const htmlPath = path.join(previewsDir, "outklas-essential-100-rc.html");
  const pdfPath = path.join(previewsDir, "outklas-essential-100-rc.pdf");
  writeFileSync(htmlPath, rc.html, "utf8");
  const renderer = renderPdfFromHtml(htmlPath, pdfPath);

  console.log(
    JSON.stringify(
      {
        collectionId: rc.manifest.collectionId,
        version: rc.manifest.version,
        editorialStatus: rc.manifest.editorialStatus,
        isPublicDistributionAllowed: false,
        watermarked: true,
        verifiedPackCount: rc.verifiedCount,
        excludedTransferChecks: rc.excludedTransferSentences.length,
        excludedRecallChecks: rc.excludedRecallSentences.length,
        htmlPath,
        pdfPath: renderer ? pdfPath : null,
        renderer: renderer ?? "html_only_no_headless_browser",
      },
      null,
      2,
    ),
  );
}

/**
 * Authorized public v1.0 publishing command.
 * Fail-closed: verifies all 100 frozen RAW packs match `WORDLAB_PUBLIC_APPROVALS`,
 * enforces zero RC watermarks / unpublished labels / reserved content leaks,
 * writes the approved manifest + export + receipt, and copies the PDF to `public/guides/`.
 */
function runPublishPublicPdf(rootDir: string, args: string[]) {
  const colIdx = args.indexOf("--collection");
  const collectionId = colIdx >= 0 ? args[colIdx + 1] : undefined;
  if (collectionId !== "essential-100") {
    throw new Error(
      `Usage: npm run lexicon -- publish --collection essential-100 (received: ${collectionId ?? "none"})`,
    );
  }

  const generatedAt = new Date().toISOString();
  const generatedDate = generatedAt.slice(0, 10);
  const pub = renderEssential100PublicReleaseHtml(rootDir, { generatedDate });

  const collectionsDir = path.join(rootDir, ".data", "lexicon", "collections");
  const exportsDir = path.join(rootDir, ".data", "lexicon", "exports");
  const publicGuidesDir = path.join(rootDir, "public", "guides");
  mkdirSync(collectionsDir, { recursive: true });
  mkdirSync(exportsDir, { recursive: true });
  mkdirSync(publicGuidesDir, { recursive: true });

  const manifestPath = path.join(collectionsDir, "essential-100.manifest.json");
  const htmlPath = path.join(exportsDir, `essential-100-${pub.manifest.version}.html`);
  const pdfPath = path.join(exportsDir, `essential-100-${pub.manifest.version}.pdf`);
  const receiptPath = path.join(exportsDir, `essential-100-${pub.manifest.version}.receipt.json`);
  const publicPath = path.join(publicGuidesDir, "outklas-essential-100-v1.0.pdf");

  writeFileSync(manifestPath, JSON.stringify(pub.manifest, null, 2), "utf8");
  writeFileSync(htmlPath, pub.html, "utf8");
  const renderer = renderPdfFromHtml(htmlPath, pdfPath);
  if (!renderer || !existsSync(pdfPath)) {
    throw new Error("FAIL-CLOSED: Headless browser PDF rendering failed; public PDF was not published.");
  }

  const pdfBytesBuf = readFileSync(pdfPath);
  const pdfSha256 = createHash("sha256").update(pdfBytesBuf).digest("hex");
  copyFileSync(pdfPath, publicPath);

  const receipt = {
    collectionId: pub.manifest.collectionId,
    version: pub.manifest.version,
    editorialStatus: pub.manifest.editorialStatus,
    isPublicDistributionAllowed: true,
    watermarked: false,
    approvedPackCount: pub.approvedCount,
    excludedTransferChecks: pub.excludedTransferSentences.length,
    excludedRecallChecks: pub.excludedRecallSentences.length,
    pdfSha256,
    pdfBytes: pdfBytesBuf.length,
    generatedAt,
    manifestPath,
    htmlPath,
    pdfPath,
    publicPath,
    publicUrlPath: "/guides/outklas-essential-100-v1.0.pdf",
    renderer,
  };
  writeFileSync(receiptPath, JSON.stringify(receipt, null, 2), "utf8");

  console.log(JSON.stringify({ ...receipt, receiptPath }, null, 2));
}

/**
 * Parameterized fail-closed collection export command.
 * Reads authoritative editorial approval state from `wl_senses.status` (read-only SELECT).
 * Refuses to export if manifest is not approved OR if approved packs are insufficient.
 */
async function runParameterizedExport(rootDir: string, args: string[]) {
  const colIdx = args.indexOf("--collection");
  const collectionId = colIdx >= 0 ? args[colIdx + 1] : undefined;
  if (!collectionId) {
    throw new Error("Usage: npm run lexicon -- export --collection <collectionId>");
  }

  const manifestPath = path.join(rootDir, ".data", "lexicon", "collections", `${collectionId}.manifest.json`);
  if (!existsSync(manifestPath)) {
    throw new Error(`Collection manifest not found: ${manifestPath}`);
  }
  const manifest = collectionManifestSchema.parse(JSON.parse(readFileSync(manifestPath, "utf8")));

  if (manifest.editorialStatus !== "approved") {
    throw new Error(
      `FAIL-CLOSED: Collection "${collectionId}" has editorialStatus="${manifest.editorialStatus}". Only "approved" manifests may be exported for public distribution.`,
    );
  }

  // Read-only query of authoritative editorial state from wl_senses
  const db = await getDb();
  const rows = await db.select().from(wlSenses);
  const authoritativeApprovals = new Map<string, AuthoritativeApprovalState>();
  const sourcePacks: ExportSourcePack[] = [];

  for (const row of rows) {
    const status = (row.status === "published" || row.status === "staging" || row.status === "rejected"
      ? row.status
      : "staging") as AuthoritativeApprovalState;
    authoritativeApprovals.set(row.id, status);
    const p = row.pack as ExportSourcePack;
    if (p && Array.isArray(p.contexts)) {
      sourcePacks.push({ ...p, senseId: row.id });
    }
  }

  const gate = selectPublishableEntries(manifest, sourcePacks, {
    authoritativeApprovals,
    allowDemoFixtures: false,
  });

  if (!gate.isPublicDistributionAllowed || gate.blockedSenseIds.length > 0) {
    throw new Error(
      `FAIL-CLOSED: Collection "${collectionId}" cannot be exported (${gate.entries.length} approved, ${gate.blockedSenseIds.length} blocked/missing). First blocked: ${JSON.stringify(gate.blockedSenseIds.slice(0, 5))}`,
    );
  }

  const outDir = path.join(rootDir, ".data", "lexicon", "exports");
  mkdirSync(outDir, { recursive: true });
  const htmlPath = path.join(outDir, `${collectionId}-${manifest.version}.html`);
  const pdfPath = path.join(outDir, `${collectionId}-${manifest.version}.pdf`);
  const html = renderVocabularyGuideHtml({ manifest, entries: gate.entries });
  writeFileSync(htmlPath, html, "utf8");
  const renderer = renderPdfFromHtml(htmlPath, pdfPath);

  console.log(JSON.stringify({ ok: true, collectionId, exportedCount: gate.entries.length, htmlPath, pdfPath: renderer ? pdfPath : null }, null, 2));
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const rootDir = process.cwd();

  if (!command || command === "help" || command === "--help") {
    console.log(
      [
        "Outklas Lexicon & Publishing CLI (Zero paid API calls)",
        "Commands:",
        "  npm run lexicon -- build                           Extract deduplicated YDS/e-YDS/YÖKDİL evidence + OEWN 2025 + inventory + Essential 100 + 8 manifests",
        "  npm run lexicon -- preview-pdf                     Render watermarked 5-sense editorial A4 HTML & PDF preview (demo fixtures only)",
        "  npm run lexicon -- stress-test-pdf                 Render watermarked 100-entry offline layout stress-test A4 HTML & PDF",
        "  npm run lexicon -- release-candidate-pdf           Render watermarked internal RC-1 Essential 100 A4 HTML & PDF from 100 verified packs",
        "  npm run lexicon -- publish --collection essential-100  Publish authorized public Essential 100 v1.0 PDF (no watermark, fail-closed approvals)",
        "  npm run lexicon -- export --collection <id>        Fail-closed public export consuming authoritative DB editorial approval state",
      ].join("\n"),
    );
    return;
  }

  if (command === "build") {
    await runBuildAll(rootDir);
    return;
  }
  if (command === "preview-pdf") {
    runPreviewPdf(rootDir);
    return;
  }
  if (command === "stress-test-pdf") {
    runStressTestPdf(rootDir);
    return;
  }
  if (command === "release-candidate-pdf") {
    runReleaseCandidatePdf(rootDir);
    return;
  }
  if (command === "publish") {
    runPublishPublicPdf(rootDir, rest);
    return;
  }
  if (command === "export") {
    await runParameterizedExport(rootDir, rest);
    return;
  }
  throw new Error(`Unknown lexicon command: ${command}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
