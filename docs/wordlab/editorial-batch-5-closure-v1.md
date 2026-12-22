# Outklas WordLab — Essential 100 Final Batch 5 Closure (`editorial-batch-5-closure-v1`)

> **Generated:** 2026-12-15T12:45:00.000Z · **Scope:** 2 final surgical repairs (v1.0.0 → v1.0.1) · **Validator:** 2/2 PASS (0e/0w, compile-idempotent) · **API Spend:** $0.00 · **Status:** Pending Independent Review (Cursor)

## Summary Table

| # | Canonical Sense ID | Version | Prev Hash (12) | New Hash (12) | Changed Exercises | Unchanged Exercises | Validator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `wl-account-for-mwe-constitute` | `1.0.0` → `1.0.1` | `9f0d6584efd7` | `3e61c68bf7f9` | `wl-account-for-mwe-constitute-tr1`, `wl-account-for-mwe-constitute-ar1` | 5/7 exact match | PASS (0e/0w) |
| 2 | `wl-at-the-expense-of-mwe-sacrifice` | `1.0.0` → `1.0.1` | `04b02616b81d` | `c37e1dfe44a8` | `wl-at-the-expense-of-mwe-sacrifice-tr1` | 6/7 exact match | PASS (0e/0w) |

- **Previously Accepted Packages Verified Untouched:** 98 / 98
- **Original v1.0.0 Artifacts Preserved:** `.data/wordlab/runs/editorial-batch-5-v1/packs/*.json` unmodified.
- **Projected Essential 100 State After Approval:** **100 / 100 accepted**, all 10 units complete, 0/100 published, no Core 300 expansion.

## 1. `wl-account-for-mwe-constitute` (`v1.0.0` → `v1.0.1`)

- **Prev Hash:** `9f0d6584efd734587ff980ff6c8cec80997aef85e76def5e6635ffe33a8d2327`
- **New Hash:** `3e61c68bf7f98101783b92e5393dbbb817ff573d088d9653ae2f2e7c12038115` (idempotent: `true`)
- **Changed Exercises:** `wl-account-for-mwe-constitute-tr1`, `wl-account-for-mwe-constitute-ar1`
- **Unchanged Exercises (5/7, byte-identical):** `wl-account-for-mwe-constitute-ch1`, `wl-account-for-mwe-constitute-ch2`, `wl-account-for-mwe-constitute-wd1`, `wl-account-for-mwe-constitute-m1`, `wl-account-for-mwe-constitute-m2`

### Repaired `wl-account-for-mwe-constitute-tr1` (`publishing_economics`)
- **Before (v1.0.0, `municipal_finance`):** In the city's annual operating budget, payroll for teachers, firefighters, and transit staff _____ nearly three-quarters of total spending, leaving just over one-quarter for capital repairs and debt service.
- **After (v1.0.1, `publishing_economics`):** While digital subscriptions represented barely 8 percent of the newspaper's annual revenue in 2015, they now _____ nearly 62 percent of total earnings, making them the publisher's largest single source of income.

- **a) `account for`** **[CORRECT]** — _Doğru seçenek: Dijital aboneliklerin 2015'teki yüzde 8 düzeyinden yükselerek günümüzde toplam kazancın neredeyse yüzde 62'sini oluşturduğunu ifade eder._
- **b) `break away from`** — _…dan kopmak, ayrılmak anlamına gelir; dijital abonelikler toplam kazancın yüzde 62'sinden kopmaz, o payı bizzat oluşturur._
- **c) `stem from`** — _…den kaynaklanmak anlamına gelir; dijital abonelikler toplam kazancın yüzde 62'sinden kaynaklanmaz, tam tersine o kazancın en büyük kaynağını oluşturur._
- **d) `compete with`** — _… ile rekabet etmek anlamına gelir; yayıncının en büyük tekil gelir kaynağı olan abonelikler toplam kazancın yüzde 62'siyle rekabet etmez, o dilimi teşkil eder._
- **e) `interfere with`** — _Aksatmak, müdahale etmek anlamına gelir; dijital aboneliklerin yayıncının en büyük gelir kaynağı olması bilgisiyle çelişir._

- **Signals:** [s1/discourse_relation/historical_share_baseline] "represented barely 8 percent of the newspaper's annual revenue in 2015" (H1); [s2/contextual_meaning_evidence/dominant_revenue_share] "nearly 62 percent of total earnings, making them the publisher's largest single source of income" (H2)
- **H1:** 2015'te yıllık gelirin yalnızca yüzde 8'ini temsil eden dijital aboneliklerin günümüzde yüzde 62'lik payla en büyük gelir kaynağı hâline gelmesine dikkat edin.
- **H2:** Boşluk, dijital aboneliklerin toplam kazancın neredeyse yüzde 62'lik dilimini tuttuğunu bildiren çok sözcüklü fiili gerektirir.
- **H3 (elim `d`):** 'compete with' rekabet etmek demektir ve yayıncının en büyük gelir kaynağı olma bilgisiyle çelişir; pay bildiren ifadeyi seçin.
- **Fit Explanation (TR):** Dijital aboneliklerin 2015'teki yüzde 8 düzeyinden yükselerek günümüzde toplam kazancın neredeyse yüzde 62'sini tutması ve en büyük gelir kaynağı olması, nicel pay bildiren 'account for' ifadesini gerektirir.

### Repaired `wl-account-for-mwe-constitute-ar1` (Active Recall)
- **Before (v1.0.0):** In arid river basins, irrigated crops typically _____ more than seventy percent of freshwater withdrawals, while households and factories share the remaining thirty percent.
- **After (v1.0.1):** In arid river basins, irrigated crops typically _____ more than seventy percent of freshwater withdrawals, while households and factories share less than thirty percent.
- **Accepted Variants:** `account for` · **Letter Hint:** `a _ _ _ _ _ t f _ r (10 harf / 2 kelime)`
- **Explanation (TR):** Kurak havzalarda sulanan ürünlerin toplam tatlı su çekiminin yüzde yetmişinden fazlasını oluşturması (hanelerin ve fabrikaların yüzde otuzdan azını paylaşmasıyla) 'account for' ile ifade edilir.

### Changes Summary
- AR1: Fixed mathematical inconsistency by changing 'the remaining thirty percent' to 'less than thirty percent' to pair accurately with 'more than seventy percent'; preserved acceptedVariants=['account for'] and updated explanationTr.
- TR1: Replaced complementary-remainder municipal-finance frame with an independent publishing_economics time-series revenue-share + largest-single-source frame (8% in 2015 -> nearly 62% of total earnings now) without any complementary remainder or target leak in the stem.
- TR1: Verified every multiword distractor (break away from, stem from, compete with, interfere with) individually against the complete sentence; updated signals, progressive hints, and fitExplanationTr.
- Preserved ch1, ch2, wd1, m1, m2, definitions, collocations, and semanticRelations byte-for-byte unmodified.
- Incremented contentVersion from 1.0.0 to 1.0.1 and invalidated historical v1.0.0 evidence pending Cursor independent review and exact-version Gemini verification.

## 2. `wl-at-the-expense-of-mwe-sacrifice` (`v1.0.0` → `v1.0.1`)

- **Prev Hash:** `04b02616b81dcab41dc15e00591f794ebfd8e393dbfe31e68f2e07f71e6c0a2e`
- **New Hash:** `c37e1dfe44a824c8f39cc670eb21c51fe3cbdf1bf5434a138ea69f55dc13d443` (idempotent: `true`)
- **Changed Exercises:** `wl-at-the-expense-of-mwe-sacrifice-tr1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-at-the-expense-of-mwe-sacrifice-ch1`, `wl-at-the-expense-of-mwe-sacrifice-ch2`, `wl-at-the-expense-of-mwe-sacrifice-wd1`, `wl-at-the-expense-of-mwe-sacrifice-ar1`, `wl-at-the-expense-of-mwe-sacrifice-m1`, `wl-at-the-expense-of-mwe-sacrifice-m2`

### Updated Collocation (`collocations[1]`)
- **Before:** `at the expense of long-term` (uzun vadeli … pahasına) — _Overfishing raises short-term revenue at the expense of long-term marine stocks._
- **After:** `at the expense of long-term stability` (uzun vadeli istikrar pahasına) — _Depleting emergency reserves can cover a quarterly deficit at the expense of long-term stability._

### Repaired `wl-at-the-expense-of-mwe-sacrifice-tr1` (`sports_medicine`)
- **Before (v1.0.0, `sports_medicine`):** Sports cardiologists cautioned that extreme overnight weight cutting helps wrestlers qualify for a lighter division _____ cardiovascular hydration and reaction speed on match day.
- **After (v1.0.1, `sports_medicine`):** Sports cardiologists cautioned that extreme overnight weight cutting helps wrestlers qualify for a lighter division _____ hydration status and cardiovascular function on match day.

- **a) `in favor of`** — _… lehine anlamına gelir; aşırı hızlı kilo düşme maç günündeki sıvı dengesi ve kalp-damar işlevi lehine değil aleyhinedir._
- **b) `in protection of`** — _…yı koruyarak anlamına gelir; spor kardiyologlarının sıvı kaybı ve kalp-damar yükü uyarısıyla çelişir._
- **c) `with the aid of`** — _…nın yardımıyla anlamına gelir; güreşçiler aşırı kilo düşmeyi sıvı dengesi ve kalp-damar işlevinin yardımıyla değil onları zorlayarak yapar._
- **d) `in harmony with`** — _… ile uyum içinde anlamına gelir; gece boyu aşırı kilo düşmenin fizyolojik zararıyla çelişir._
- **e) `at the expense of`** **[CORRECT]** — _Doğru seçenek: Daha hafif siklete girmek için yapılan aşırı kilo düşmenin maç günündeki sıvı dengesi ve kalp-damar işlevi pahasına gerçekleştiğini ifade eder._

- **Signals:** [s1/semantic_polarity/medical_risk_warning] "Sports cardiologists cautioned that extreme overnight weight cutting" (H1); [s2/discourse_relation/competitive_gain] "qualify for a lighter division" (H2)
- **H1:** Spor kardiyologlarının uyarısında daha hafif siklete girme kazancı ile maç günündeki sıvı dengesi ve kalp-damar işlevi arasındaki çatışmaya dikkat edin.
- **H2:** Boşluk, siklet avantajının sıvı dengesi ve kalp-damar sağlığından ödün verilerek elde edildiğini gösteren edat öbeğini gerektirir.
- **H3 (elim `b`):** 'in protection of' korumak demektir ve kardiyologların risk uyarısıyla çelişir; ödün verme öbeğini seçin.
- **Fit Explanation (TR):** Aşırı kilo düşerek daha hafif siklete girmenin maç günündeki sıvı dengesi ve kalp-damar işlevini zedelemesi 'at the expense of' ifadesiyle tam örtüşür.

### Changes Summary
- Collocations[1]: Replaced incomplete 'at the expense of long-term' with complete collocation 'at the expense of long-term stability' and aligned Turkish gloss and example sentence.
- TR1: Replaced unnatural phrase 'cardiovascular hydration and reaction speed' with clinically accurate sports-medicine phrasing 'hydration status and cardiovascular function'.
- TR1: Updated dependent distractor notes, s2 explanationTr, H1/H2 hints, and fitExplanationTr.
- Preserved all other 6 exercises (ch1, ch2, wd1, ar1, m1, m2), definitions, and semanticRelations byte-for-byte unmodified.
- Incremented contentVersion from 1.0.0 to 1.0.1 and invalidated historical v1.0.0 evidence pending Cursor independent review and exact-version Gemini verification.
