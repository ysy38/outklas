import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { openPdf } from "../lib/pdf";
import type { YokdilDocumentTextInput } from "@/modules/lexicon/osym-evidence";

function detectYokdilDomain(file: string): "health_sciences" | "natural_sciences" | "social_sciences" | null {
  const lower = file.toLowerCase();
  if (lower.includes("saglik")) return "health_sciences";
  if (lower.includes("fen")) return "natural_sciences";
  if (lower.includes("sosyal")) return "social_sciences";
  return null;
}

function detectYear(file: string): number | null {
  const m = file.match(/(20\d{2})/);
  return m ? Number.parseInt(m[1], 10) : null;
}

/**
 * Deterministic text-layer extractor for `sources/YOKDIL/*.pdf`.
 * Joins pdfjs-dist text items with spaces so multi-column options never concatenate.
 * Zero OCR, zero LLM, zero redistribution of copyrighted text.
 */
export async function extractYokdilPdfTexts(
  rootDir: string = process.cwd(),
): Promise<YokdilDocumentTextInput[]> {
  const yokdilDir = path.join(rootDir, "sources", "YOKDIL");
  if (!existsSync(yokdilDir)) return [];

  const files = readdirSync(yokdilDir)
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort();

  const docs: YokdilDocumentTextInput[] = [];
  for (const file of files) {
    const domain = detectYokdilDomain(file);
    if (!domain) continue;
    const year = detectYear(file);
    const slug = file.replace(/\.pdf$/i, "").toLowerCase();
    const bytes = new Uint8Array(readFileSync(path.join(yokdilDir, file)));
    const pdf = await openPdf(bytes);
    const pages: string[] = [];

    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const content = await page.getTextContent();
      const tokens: string[] = [];
      for (const item of content.items) {
        if (!("str" in item)) continue;
        const s = item.str.trim();
        if (s) tokens.push(s);
      }
      page.cleanup();
      pages.push(tokens.join(" "));
    }

    docs.push({ slug, file, year, domain, pages });
  }
  return docs;
}
