# Outklas Lexicon — Licensing, Attribution & Provenance Policy

## 1. Open English WordNet 2025 (CC BY 4.0)

- **Source:** Open English WordNet 2025 Edition
- **Official Distribution:** `https://en-word.net/static/english-wordnet-2025-json.zip`
- **Pinned Local Archive SHA-256:** `7d749f6e2c39e6970e4997839dcf6e42fd281f3c2fae0171d2192bae8cfa4b51`
- **License:** Creative Commons Attribution 4.0 International (CC BY 4.0) — `https://creativecommons.org/licenses/by/4.0/`

### Required Attribution Notice (all derivative PDFs & public assets)

> Includes lexical sense, definition, and semantic-relation evidence derived from Open English WordNet 2025 (`https://en-word.net/`), licensed under CC BY 4.0.

### Modification Disclosure

> Outklas indexes and filters Open English WordNet 2025 offline for editorial sense disambiguation, spelling-variant resolution, and lexical verification. Student-facing Turkish/English definitions, academic contexts, Semantic Resonance analyses, and collocation examples are independently authored and editorially reviewed.

### Scope Limitations (Non-Authority Notice)

Open English WordNet is **not** used as:
- an academic corpus frequency database,
- a collocation authority, or
- an official CEFR level classification source.

---

## 2. ÖSYM Historical Exam Evidence (Non-Redistribution Policy)

- **Scope:** Aggregated, non-copyrightable lexical statistics (lemma frequency, document frequency, year coverage, section counts, heuristic domain counts) extracted deterministically from locally reconstructed historical exam artifacts in `.data/analysis/*/reconstruct/`.
- **Strict Non-Redistribution:** No original ÖSYM stems, answer choices, or reading passages are stored in the lexicon inventory or redistributed in any PDF, web page, or social asset.
- **Independence Disclaimer:** Outklas is an independent educational platform and has no affiliation with ÖSYM.
- **Coverage Disclosure:** Local artifacts represent a **partial historical corpus** (reconstructed YDS 2013–2016, 2018, 2023, 2024 and e-YDS topic compilations; YÖKDİL PDFs in `sources/YOKDIL/` are not yet reconstructed). Counts are never presented as complete historical ÖSYM coverage.

---

## 3. Discovery Input (`YDS-4000-kelime.pdf`)

- Used **strictly** as an internal candidate headword discovery input.
- Its Turkish glosses, explanations, and list ordering are never published, exported, or distributed.
- Known source defects (`liable`, `applause`, `revelation`, `resist to`) remain flagged and excluded from trusted lexical data.

---

## 4. Publishing Gate Policy

- Only content explicitly marked `editorialStatus: "approved"` may be exported for public distribution.
- Reserved `transfer` contexts and unreleased assessment items are excluded at the publishing gate (`selectPublishableEntries`) and never appear in downloadable PDFs or social assets.
- Internal prototype renders carry an explicit preview watermark and are blocked from public distribution (`isPublicDistributionAllowed: false`).
