# Outklas WordLab — Batch 4 Phase A Closure Repairs (`editorial-batch-4-closure-v1`)

> **Generated:** 2026-12-15T06:30:00.000Z · **Scope:** 5 surgical single-exercise repairs (v1.0.0 → v1.0.1) · **API Spend:** $0.00 · **Status:** Pending Independent Review (Cursor) · **Batch 5:** Halted awaiting closure approval

## Summary Table

| # | Canonical Sense ID | Repaired Exercise (1/7) | Version | Prev Hash (12) | New Hash (12) | Unchanged (6/7) | Validator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `wl-acute-adj-severe` | `wl-acute-adj-severe-tr1` | `1.0.0` → `1.0.1` | `cb28cf41b7fa` | `8b622388992d` | 6/7 exact match | PASS (0e/0w, idempotent) |
| 2 | `wl-fragile-adj-delicate` | `wl-fragile-adj-delicate-tr1` | `1.0.0` → `1.0.1` | `3ff0be369ab4` | `96f6ace638c1` | 6/7 exact match | PASS (0e/0w, idempotent) |
| 3 | `wl-ubiquitous-adj-everywhere` | `wl-ubiquitous-adj-everywhere-tr1` | `1.0.0` → `1.0.1` | `1e25313a4db0` | `b4914281eb88` | 6/7 exact match | PASS (0e/0w, idempotent) |
| 4 | `wl-conversely-adv-opposite` | `wl-conversely-adv-opposite-ar1` | `1.0.0` → `1.0.1` | `162f048c13d1` | `d9c22e0a0579` | 6/7 exact match | PASS (0e/0w, idempotent) |
| 5 | `wl-inevitably-adv-unavoidably` | `wl-inevitably-adv-unavoidably-tr1` | `1.0.0` → `1.0.1` | `f8d9c8c00a6d` | `fb544ee412df` | 6/7 exact match | PASS (0e/0w, idempotent) |

- **Previously Accepted Packages Verified Untouched on Disk:** 89 / 89
- **Original v1.0.0 Artifacts Preserved:** `.data/wordlab/runs/editorial-batch-4-v1/packs/*.json` unmodified; pre-compile drafts preserved under `.data/wordlab/runs/editorial-batch-4-closure-v1/drafts/*.json`.
- **Invalidated Evidence:** All 5 packs reset to `status: "rejected"`, `editorialReviewStatus: "pending_independent_review"`, `blindResults: []`, `audit: null`, `evidenceBoundToHash: false`.

## 1. `wl-acute-adj-severe` — `wl-acute-adj-severe-tr1`

- **Version:** `1.0.0` → `1.0.1` · **Hash:** `cb28cf41b7fa` → `8b622388992d`
- **Changed Exercise (1/7):** `wl-acute-adj-severe-tr1`
- **Unchanged Exercises (6/7):** `wl-acute-adj-severe-ch1`, `wl-acute-adj-severe-ch2`, `wl-acute-adj-severe-wd1`, `wl-acute-adj-severe-ar1`, `wl-acute-adj-severe-m1`, `wl-acute-adj-severe-m2`
- **Before (v1.0.0):** Domain: `cardiology` — Emergency triage protocols prioritize patients arriving with sudden, _____ chest pain over those visiting for routine follow-up of long-standing hypertension.
- **After (v1.0.1):** Domain: `energy_infrastructure` — When an unseasonable freeze halted regional pipeline deliveries, northern utilities confronted _____ heating-fuel shortfalls that forced steel mills to suspend overnight shifts.

### Options & Explicit Substitution Notes

- **a) `slight`** — _Hafif, önemsiz anlamına gelir; boru hattı sevkiyatının durması ve çelik fabrikalarının gece vardiyalarını askıya almasıyla çelişir._
- **b) `manageable`** — _Başa çıkılabilir, yönetilebilir anlamına gelir; çelik fabrikalarının gece vardiyalarını durdurmak zorunda kalmasıyla çelişir._
- **c) `nominal`** — _Sembolik, önemsiz düzeyde anlamına gelir; sanayi üretimini durduran ağır yakıt açığıyla çelişir._
- **d) `acute`** **[CORRECT]** — _Doğru seçenek: Boru hattı sevkiyatının kesilmesiyle çelik fabrikalarını gece vardiyalarını durdurmaya zorlayan kritik ve şiddetli ısınma yakıtı açığını ifade eder._
- **e) `marginal`** — _Sınırda, çok küçük anlamına gelir; ağır arz kesintisinin sanayide yarattığı acil daralma ile uyuşmaz._

- **Signals:** [s1/semantic_role/supply_disruption_cause] "halted regional pipeline deliveries" (H1); [s2/discourse_relation/severe_industrial_impact] "forced steel mills to suspend overnight shifts" (H2)
- **Hints:**
  - H1: Beklenmedik donun bölgesel boru hattı sevkiyatını durdurmasına ve çelik fabrikalarının gece vardiyalarını askıya almasına dikkat edin.
  - H2: Boşluk, sanayi üretimini durduracak denli kritik ve derin bir yakıt açığını niteleyen sıfatı gerektirir.
  - H3 (elim `b`): 'manageable' başa çıkılabilir demektir ve fabrikaların gece vardiyalarını askıya almasıyla çelişir; acil ve ağır açık sıfatını seçin.
- **Fit Explanation (TR):** Bölgesel boru hattı sevkiyatının durması ve çelik fabrikalarının gece vardiyalarını askıya alması yakıt açığının kritik düzeyde olduğunu gösterdiğinden 'acute heating-fuel shortfalls' tek doğru seçenektir.

### Exact Changes Summary
- Replaced duplicate clinical-emergency acute-vs-chronic transfer context in wl-acute-adj-severe-tr1 with a genuinely independent non-medical energy_infrastructure context ('acute heating-fuel shortfalls' forcing steel mills to suspend overnight shifts).
- Preserved canonical sense coverage (ch1 covers clinical acute-vs-chronic onset; ch2/wd1/tr1/ar1 cover non-medical and cross-domain critical severity) with zero domain overlap against emergency_medicine, healthcare_workforce, or water_resources.
- Updated TR1 options (slight, manageable, nominal, acute, marginal), signals, progressive hints, and fitExplanationTr; preserved ch1, ch2, wd1, ar1, m1, m2, definitions, collocations, and semanticRelations byte-for-byte unmodified.
- Incremented contentVersion from 1.0.0 to 1.0.1 and invalidated historical verification evidence pending Cursor independent review and exact-version Gemini verification.

## 2. `wl-fragile-adj-delicate` — `wl-fragile-adj-delicate-tr1`

- **Version:** `1.0.0` → `1.0.1` · **Hash:** `3ff0be369ab4` → `96f6ace638c1`
- **Changed Exercise (1/7):** `wl-fragile-adj-delicate-tr1`
- **Unchanged Exercises (6/7):** `wl-fragile-adj-delicate-ch1`, `wl-fragile-adj-delicate-ch2`, `wl-fragile-adj-delicate-wd1`, `wl-fragile-adj-delicate-ar1`, `wl-fragile-adj-delicate-m1`, `wl-fragile-adj-delicate-m2`
- **Before (v1.0.0):** Options: a) elastic, b) resilient, c) fragile, d) rigid, e) dense — Archivists photographed the two-thousand-year-old papyrus scrolls using non-contact scanners because the dried fibers had grown too _____ to unroll by hand without crumbling.
- **After (v1.0.1):** Options: a) elastic, b) resilient, c) fragile, d) durable, e) dense — Archivists photographed the two-thousand-year-old papyrus scrolls using non-contact scanners because the dried fibers had grown too _____ to unroll by hand without crumbling.

### Options & Explicit Substitution Notes

- **a) `elastic`** — _Esnek anlamına gelir; elle açıldığında ufalanıp dağılma riskiyle çelişir._
- **b) `resilient`** — _Dayanıklı, esneyip eski hâline dönebilen anlamına gelir; kuruyup ufalanan papirüs lifleriyle çelişir._
- **c) `fragile`** **[CORRECT]** — _Doğru seçenek: Kurumuş papirüs liflerinin elle açıldığında ufalanmadan duramayacak kadar kırılgan ve nazik hâle geldiğini ifade eder._
- **d) `durable`** — _Dayanıklı, aşınmaya ve yıpranmaya dirençli anlamına gelir; iki bin yıllık kurumuş papirüs liflerinin elle açıldığında ufalanıp dağılma riskiyle doğrudan çelişir._
- **e) `dense`** — _Yoğun anlamına gelir; temassız tarayıcı gerektiren ufalanma hassasiyetini karşılamaz._

- **Signals:** [s1/contextual_meaning_evidence/crumbling_risk_evidence] "unroll by hand without crumbling" (H1); [s2/semantic_role/gentle_handling_measure] "using non-contact scanners" (H2)
- **Hints:**
  - H1: Arşivcilerin temassız tarayıcı kullanmasına ve kurumuş liflerin elle açıldığında ufalanma riskine odaklanın.
  - H2: Boşluk, en küçük fiziksel dokunuşta bile ufalanıp parçalanabilen malzemeyi niteleyen sıfatı gerektirir.
  - H3 (elim `a`): 'elastic' esnek demektir ve elle açınca ufalanma tehlikesiyle çelişir; kolay parçalanabilen sıfatını seçin.
- **Fit Explanation (TR):** İki bin yıllık kurumuş papirüs liflerinin elle açıldığında ufalanma tehlikesi taşıması, 'too fragile to unroll by hand' ifadesiyle tam örtüşür.

### Exact Changes Summary
- Replaced plausible second-answer distractor 'rigid' in wl-fragile-adj-delicate-tr1 (option d) with demonstrably incompatible 'durable' ('too durable to unroll by hand without crumbling' is self-contradictory).
- Updated option d distractorNoteTr accordingly; preserved sentence, signals, hints (H3 eliminates option a 'elastic'), fitExplanationTr, and all other 6 exercises (ch1, ch2, wd1, ar1, m1, m2) byte-for-byte unmodified.
- Incremented contentVersion from 1.0.0 to 1.0.1 and invalidated historical verification evidence pending Cursor independent review and exact-version Gemini verification.

## 3. `wl-ubiquitous-adj-everywhere` — `wl-ubiquitous-adj-everywhere-tr1`

- **Version:** `1.0.0` → `1.0.1` · **Hash:** `1e25313a4db0` → `b4914281eb88`
- **Changed Exercise (1/7):** `wl-ubiquitous-adj-everywhere-tr1`
- **Unchanged Exercises (6/7):** `wl-ubiquitous-adj-everywhere-ch1`, `wl-ubiquitous-adj-everywhere-ch2`, `wl-ubiquitous-adj-everywhere-wd1`, `wl-ubiquitous-adj-everywhere-ar1`, `wl-ubiquitous-adj-everywhere-m1`, `wl-ubiquitous-adj-everywhere-m2`
- **Before (v1.0.0):** Options: a) absent, b) rare, c) dormant, d) ubiquitous, e) fragile — Because hardy soil bacteria of the genus Bacillus form protective spores, they are _____ in terrestrial environments, turning up in desert sands, forest leaf litter, and agricultural fields.
- **After (v1.0.1):** Options: a) absent, b) rare, c) scarce, d) ubiquitous, e) fragile — Because hardy soil bacteria of the genus Bacillus form protective spores, they are _____ in terrestrial environments, turning up in desert sands, forest leaf litter, and agricultural fields.

### Options & Explicit Substitution Notes

- **a) `absent`** — _Yok, bulunmayan anlamına gelir; çöl kumundan tarım arazilerine dek her yerde rastlanmasıyla çelişir._
- **b) `rare`** — _Nadir anlamına gelir; çok farklı kara ekosistemlerinin tamamında ortaya çıkmasıyla çelişir._
- **c) `scarce`** — _Kıt ve zor bulunan anlamına gelir; koruyucu spor oluşturarak çöl kumlarından orman yaprak örtüsüne ve tarım arazilerine dek çok farklı kara ortamlarında karşımıza çıkan dayanıklı bakterilerle doğrudan çelişir._
- **d) `ubiquitous`** **[CORRECT]** — _Doğru seçenek: Koruyucu sporlar oluşturan Bacillus bakterilerinin çöl kumlarından orman tabanına ve tarlalara dek tüm kara ortamlarında bulunduğunu ifade eder._
- **e) `fragile`** — _Kırılgan anlamına gelir; 'hardy soil bacteria ... form protective spores' (dayanıklı bakteriler) ifadesiyle doğrudan çelişir._

- **Signals:** [s1/contextual_meaning_evidence/cross_habitat_presence] "turning up in desert sands, forest leaf litter, and agricultural fields" (H1); [s2/semantic_role/survival_mechanism] "hardy soil bacteria of the genus Bacillus form protective spores" (H2)
- **Hints:**
  - H1: Bu bakterilerin çöl kumları, orman yaprak örtüsü ve tarım tarlaları gibi bambaşka ortamlarda birden bulunmasına dikkat edin.
  - H2: Boşluk, kara ortamlarının neredeyse tamamında rastlanabilir olmayı anlatan sıfatı gerektirir.
  - H3 (elim `e`): 'fragile' kırılgan demektir ve 'hardy soil bacteria' ifadesiyle çelişir; tüm ortamlarda bulunma sıfatını seçin.
- **Fit Explanation (TR):** Dayanıklı Bacillus bakterilerinin çöl kumundan orman tabanına ve tarlalara kadar tüm kara ortamlarında görülmesi 'ubiquitous' sıfatıyla tam olarak karşılanır.

### Exact Changes Summary
- Replaced biologically true second-answer distractor 'dormant' in wl-ubiquitous-adj-everywhere-tr1 (option c) with distribution/abundance distractor 'scarce' (avoided 'localized' as well because 'localized in terrestrial environments' can be misread in biology as 'situated in').
- Confirmed 'scarce' is grammatically natural ('scarce in terrestrial environments') and demonstrably contradicted by hardy spore-forming Bacillus turning up across desert sands, forest leaf litter, and agricultural fields.
- Updated option c distractorNoteTr; preserved sentence, signals, hints (H3 eliminates option e 'fragile'), fitExplanationTr, and all other 6 exercises byte-for-byte unmodified.
- Incremented contentVersion from 1.0.0 to 1.0.1 and invalidated historical verification evidence pending Cursor independent review and exact-version Gemini verification.

## 4. `wl-conversely-adv-opposite` — `wl-conversely-adv-opposite-ar1`

- **Version:** `1.0.0` → `1.0.1` · **Hash:** `162f048c13d1` → `d9c22e0a0579`
- **Changed Exercise (1/7):** `wl-conversely-adv-opposite-ar1`
- **Unchanged Exercises (6/7):** `wl-conversely-adv-opposite-ch1`, `wl-conversely-adv-opposite-ch2`, `wl-conversely-adv-opposite-wd1`, `wl-conversely-adv-opposite-tr1`, `wl-conversely-adv-opposite-m1`, `wl-conversely-adv-opposite-m2`
- **Before (v1.0.0):** Dense urban neighborhoods reduce per-capita heating emissions; _____, sprawling suburbs generally increase household commuting fuel use.
- **After (v1.0.1):** As atmospheric pressure increases, the boiling point of water rises; _____, as atmospheric pressure decreases, the boiling point falls.

- **Meaning Cue (TR):** önceki değişken ilişkisinin tam tersi yönde, aksine, tam tersine
- **Accepted Variants:** `conversely`
- **Compiler Letter Hint:** `c _ _ _ _ _ _ _ _ y (10 harf)`
- **Signals:** [rs1/discourse_relation/reversed_variable_relationship] "as atmospheric pressure decreases, the boiling point falls" (H1)
- **Explanation (TR):** Atmosfer basıncı arttıkça suyun kaynama noktasının yükselmesi ile basınç azaldıkça kaynama noktasının düşmesi aynı değişkenler arasında tam tersi yönde simetrik bir ilişki kurduğundan 'conversely' kullanılır.

### Exact Changes Summary
- Replaced wl-conversely-adv-opposite-ar1 (which previously contrasted two different variables: heating emissions vs commuting fuel use) with a genuine same-variable physical reversal: 'As atmospheric pressure increases, the boiling point of water rises; _____, as atmospheric pressure decreases, the boiling point falls.'
- Confirmed independence from ch1 (bond markets), ch2 (orographic mountain-slope air cooling/warming), wd1 (sleep/anxiety bidirectional causality), and tr1 (currency exports/imports).
- Aligned meaningCueTr, acceptedVariants (['conversely']), rs1 spanText/role/explanationTr, and explanationTr; preserved all 4 contexts and both micro-reinforcements byte-for-byte unmodified.
- Incremented contentVersion from 1.0.0 to 1.0.1 and invalidated historical verification evidence pending Cursor independent review and exact-version Gemini verification.

## 5. `wl-inevitably-adv-unavoidably` — `wl-inevitably-adv-unavoidably-tr1`

- **Version:** `1.0.0` → `1.0.1` · **Hash:** `f8d9c8c00a6d` → `fb544ee412df`
- **Changed Exercise (1/7):** `wl-inevitably-adv-unavoidably-tr1`
- **Unchanged Exercises (6/7):** `wl-inevitably-adv-unavoidably-ch1`, `wl-inevitably-adv-unavoidably-ch2`, `wl-inevitably-adv-unavoidably-wd1`, `wl-inevitably-adv-unavoidably-ar1`, `wl-inevitably-adv-unavoidably-m1`, `wl-inevitably-adv-unavoidably-m2`
- **Before (v1.0.0):** Domain: `evolutionary_medicine` — Microbiologists emphasize that prescribing broad-spectrum antibiotics for viral colds does not cure the patient and _____ accelerates the emergence of drug-resistant bacteria.
- **After (v1.0.1):** Domain: `industrial_cost_accounting` — If a factory produces the same number of units but consumes twice as much electricity at an unchanged price per kilowatt-hour, its electricity cost per unit will _____ double.

### Options & Explicit Substitution Notes

- **a) `rarely`** — _Nadiren anlamına gelir; üretim adedi ve birim elektrik fiyatı sabitken iki kat elektrik tüketiminin birim elektrik maliyetini her durumda kesin olarak ikiye katlamasıyla çelişir._
- **b) `inevitably`** **[CORRECT]** — _Doğru seçenek: Aynı sayıda ürün üretilirken sabit kilovatsaat fiyatıyla iki kat elektrik tüketmenin birim elektrik maliyetini aritmetik zorunlulukla kaçınılmaz biçimde ikiye katlayacağını ifade eder._
- **c) `arbitrarily`** — _Keyfi ve dayanaksız biçimde anlamına gelir; sabit fiyat ve üretim altında maliyetin ikiye katlanması keyfi değil matematiksel bir zorunluluktur._
- **d) `unpredictably`** — _Öngörülemez biçimde anlamına gelir; açıkça verilen sabit fiyat ve sabit üretim varsayımları altında maliyetin ikiye katlanması tamamen öngörülebilir ve kesindir._
- **e) `improbably`** — _Düşük olasılıkla anlamına gelir; verilen açık varsayımlar altında birim elektrik maliyetinin ikiye katlanması olasılıksız değil aritmetik olarak kesindir._

- **Signals:** [s1/semantic_role/doubled_input_ratio] "produces the same number of units but consumes twice as much electricity" (H1); [s2/contextual_meaning_evidence/fixed_unit_price_assumption] "at an unchanged price per kilowatt-hour" (H2)
- **Hints:**
  - H1: Fabrikanın aynı sayıda ürün üretmesine rağmen değişmeyen kilovatsaat fiyatıyla iki kat elektrik tüketmesine dikkat edin.
  - H2: Bu açık varsayımlar altında birim başına elektrik maliyetinin ikiye katlanması olasılığa değil matematiksel kesinliğe dayanır.
  - H3 (elim `d`): 'unpredictably' öngörülemez biçimde demektir; oysa sabit birim fiyat ve üretimle maliyet artışı tamamen kesindir. Zorunlu sonuç zarfını seçin.
- **Fit Explanation (TR):** Üretim adedi ve kilovatsaat fiyatı sabitken iki kat elektrik tüketilmesi birim elektrik maliyetini aritmetik olarak kesin biçimde ikiye katlayacağından 'will inevitably double' tek doğru seçenektir.

### Exact Changes Summary
- Replaced unsupported antibiotic-resistance absolute in wl-inevitably-adv-unavoidably-tr1 with an arithmetically necessary consequence under explicit assumptions (industrial_cost_accounting: fixed output + doubled electricity consumption + unchanged price per kWh -> electricity cost per unit will inevitably double).
- Confirmed domain independence from ch1 (hydrogeology), ch2 (demographics), wd1 (civil_infrastructure), and ar1 (urban floodplains).
- Checked every distractor (rarely, arbitrarily, unpredictably, improbably) in the complete sentence; all are grammatically valid and logically falsified by the explicit premises. Preserved all other 6 exercises byte-for-byte unmodified.
- Incremented contentVersion from 1.0.0 to 1.0.1 and invalidated historical verification evidence pending Cursor independent review and exact-version Gemini verification.
