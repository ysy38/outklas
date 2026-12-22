# Outklas WordLab — Essential 100 Final Editorial Closure Dossier (`editorial-release-closure-v1`)

> **Generated:** 2026-12-17T07:15:00.000Z · **Scope:** 12 surgical repairs (8 original-24 REPAIR + frc-001..004) · **Validator:** 12/12 PASS (0e/0w, 12/12 compile-idempotent) · **API Spend:** $0.00 · **Status:** Pending Independent Review (Cursor)

## 1. Executive Summary

| Metric | Value |
| --- | --- |
| Closure Run ID | `editorial-release-closure-v1` |
| Packages Repaired | **12** (8 original-24 REPAIR + 4 `frc-001`..`frc-004`) |
| Remaining Untouched Packages Verified | **88 / 88** exact SHA-256 hash matches on disk (including `frc-005` `wl-allocate-v-distribute`) |
| Validator & Compile Idempotency | **12 / 12 PASS**, **0 errors**, **0 warnings**, **12 / 12 compile-idempotent** |
| Changed Context Exercises Requiring Blind Re-Run | **12 contexts** across 10 packs (`undermine` & `contend` modified only `ar1`/`m1` — 0 contexts changed) |
| Fresh Pack Audits Required | **12** (all 12 version-bumped packs) |
| Stale Evidence Invalidated | All 12 packs set to `status: "rejected"`, `editorialReviewStatus: "pending_independent_review"`, `blindResults: []`, `audit: null`, `evidenceBoundToHash: false` |
| Phase B Real 100-Entry PDF | Gated on Cursor confirming 100/100 exact-version editorial + factory acceptance |
| Writer / External LLM Spend | **$0.00** |
| Flags / DB / Public / Core 300 | Flags OFF · Zero DB writes · 0/100 published · No Core 300 |

## 2. Summary Table (All 12 Repaired Packages)

| # | Cohort | Canonical Sense ID | Version | Prev Hash (12) | New Hash (12) | Changed Exercises | Changed Contexts (Blind) | Unchanged |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `original_24_repair` | `wl-facilitate-v-enable` | `1.0.1` → `1.0.2` | `5c66dc71c77d` | `6c2cd2ddf396` | `ch1` | `ch1` | 6/7 exact |
| 2 | `original_24_repair` | `wl-trigger-v-initiate` | `1.0.1` → `1.0.2` | `61522399c7da` | `3a87ee966aaf` | `ch1`, `wd1`, `ar1` | `ch1`, `wd1` | 4/7 exact |
| 3 | `original_24_repair` | `wl-undermine-v-weaken` | `1.0.1` → `1.0.2` | `ad5b38798dfc` | `d3eae72ce267` | `ar1` | none (0) | 6/7 exact |
| 4 | `original_24_repair` | `wl-scrutinize-v-examine` | `1.0.1` → `1.0.2` | `12452a352afa` | `6d363c194e39` | `ch1` | `ch1` | 6/7 exact |
| 5 | `original_24_repair` | `wl-deficiency-n-lack` | `1.0.1` → `1.0.2` | `a36c45dfc656` | `44497f0a9215` | `tr1` | `tr1` | 6/7 exact |
| 6 | `original_24_repair` | `wl-ambiguous-adj-unclear` | `1.0.1` → `1.0.2` | `095f3c62e277` | `eec0550f6473` | `tr1` | `tr1` | 6/7 exact |
| 7 | `original_24_repair` | `wl-inadvertently-adv-unintentionally` | `1.0.1` → `1.0.2` | `c9cc40075069` | `e1e7f86711fa` | `tr1` | `tr1` | 6/7 exact |
| 8 | `original_24_repair` | `wl-adversely-adv-unfavorably` | `1.0.1` → `1.0.2` | `93c0e29c92ff` | `e0c85b4d8947` | `ch2`, `tr1` | `ch2`, `tr1` | 5/7 exact |
| 9 | `frc_001` | `wl-contend-v-assert` | `1.0.1` → `1.0.2` | `2e8c2fea38ac` | `043f881f2bba` | `m1` | none (0) | 6/7 exact |
| 10 | `frc_002` | `wl-prevalence-n-widespread` | `1.0.2` → `1.0.3` | `95f22c7affe7` | `5c11ed2ec29f` | `ch1` | `ch1` | 6/7 exact |
| 11 | `frc_003` | `wl-viable-adj-feasible` | `1.0.2` → `1.0.3` | `d4a7d3003ab6` | `4a1df09be6cf` | `ch1` | `ch1` | 6/7 exact |
| 12 | `frc_004` | `wl-curb-v-restrain` | `1.0.2` → `1.0.3` | `165754ea18ba` | `cd8df2e30512` | `ch1` | `ch1` | 6/7 exact |

---

## 1. `wl-facilitate-v-enable` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `5c66dc71c77d94c8c50a7ffc57c4a1f583c8abadd369fb45a48d628f8b91ef57`
- **New Hash:** `6c2cd2ddf39658a35faa40086ddf296cdb7b3d239e9fc2063f9a6ebc61117973` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-facilitate-v-enable-ch1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-facilitate-v-enable-ch2`, `wl-facilitate-v-enable-wd1`, `wl-facilitate-v-enable-tr1`, `wl-facilitate-v-enable-ar1`, `wl-facilitate-v-enable-m1`, `wl-facilitate-v-enable-m2`

### `wl-facilitate-v-enable-ch1` (`context_hunt` · `technology` · key: `a`)
- **Sentence (unchanged):** Developers increasingly rely on a standardized API that _____ integration between otherwise incompatible software systems.

- **a) `facilitates`** **[CORRECT]** — _Doğru seçenek; özne 'a standardized API' tekil olduğu için üçüncü tekil form gerekir._
- **b) `hinders`** — _Anlam olarak zıt; entegrasyonu engellemek cümlenin bağlamına uymaz._
- **c) `complicates`** — _Yanlış değil gibi görünse de entegrasyonun zorlaştırılması, standardizasyonun amacıyla çelişir._
- **d) `delays`** — _Entegrasyonu geciktirmek, standardize API'nin olumlu rolüyle bağdaşmaz._
- **e) `restricts`** — _Kısıtlamak, bağlamda bir sınırlama değil kolaylık sağlama işlevini ifade eder._

- **H3 Before:** [elim `b`] Cümlenin olumlu tonu, entegrasyonu zorlaştıran seçenekleri dışarıda bırakır.
- **H3 After:** [elim `c`] Cümlenin olumlu tonu, entegrasyonu zorlaştıran 'complicates' seçeneğini dışarıda bırakır.
- **Fit Explanation:** Standardize bir API'nin işlevi uyumsuz sistemler arasındaki entegrasyonu kolaylaştırmaktır; bu nedenle 'facilitates' hem özne uyumu hem de anlam açısından doğrudur.

### Exact Changes Summary
- ch1 H3: Aligned eliminatedOptionId from 'b' ('hinders') to 'c' ('complicates') and quoted 'complicates' explicitly to match 'entegrasyonu zorlaştıran'.
- Preserved ch2, wd1, tr1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 2. `wl-trigger-v-initiate` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `61522399c7da4d817671f085d36f11ef774267b53b656f6246852ef6471c0533`
- **New Hash:** `3a87ee966aaf2086c53fe4c972c88900a9ebcda89b64deb651934267ec6b905a` (idempotent: `true`)
- **Changed Exercises (3/7):** `wl-trigger-v-initiate-ch1`, `wl-trigger-v-initiate-wd1`, `wl-trigger-v-initiate-ar1`
- **Unchanged Exercises (4/7, byte-identical):** `wl-trigger-v-initiate-ch2`, `wl-trigger-v-initiate-tr1`, `wl-trigger-v-initiate-m1`, `wl-trigger-v-initiate-m2`

### `wl-trigger-v-initiate-ch1` (`context_hunt` · `economics` · key: `b`)
- **Sentence (unchanged):** Analysts warned that a sudden rise in interest rates could _____ a wave of corporate bankruptcies within months.

- **a) `delay`** — _Ertelemek anlamı, 'ani' bir başlangıcı değil, bir sürecin gecikmesini ifade eder; cümlenin 'within months' ifadesiyle çelişir._
- **b) `trigger`** **[CORRECT]** — _Doğru cevap: ani bir faiz artışının iflasları ani biçimde başlatmasını ifade eder._
- **c) `absorb`** — _Emmek/soğurmak anlamı; bir dalganın başlamasıyla değil, bir şeyin içine alınmasıyla ilgilidir._
- **d) `stabilize`** — _Dengelemek anlamı taşır; bu bağlamda 'dalga' (wave) gibi kötü bir sürecin başlamasına karşı gelir._
- **e) `postpone`** — _Ertelemek anlamı, 'sudden rise' ile uyumlu bir başlangıç fiilinin tersidir._

- **H3 Before:** [elim `d`] Cümlenin anlamı bir sürecin gecikmesi veya durdurulması değil, aksine hızla başlamasıdır.
- **H3 After:** [elim `a`] 'delay' süreci geciktirmek demektir; oysa cümle bir iflas dalgasının hızla başlamasını anlatır.
- **Fit Explanation:** 'Trigger', ani bir nedenin (faiz artışı) hızlı ve zincirleme bir sonucu (iflas dalgası) başlatması anlamında, cümlenin hem nedensel yapısına hem de zaman göstergesine tam uyar.

### `wl-trigger-v-initiate-wd1` (`word_detective` · `ecology` · key: `b`)
- **Sentence (unchanged):** A prolonged drought in the region triggered a series of wildfires that spread rapidly across the forest.

- **a) `gradually weakened`** — _Yavaşça zayıflatmak, kuraklığın etkisinin kademeli olduğunu ima eder; cümlede ani bir başlangıç vurgulanmaktadır._
- **b) `suddenly set off`** **[CORRECT]** — _Doğru cevap: ani biçimde harekete geçirmek/başlatmak anlamı, fiilin nedensel ve ani yapısına tam uyar._
- **c) `completely prevented`** — _Tamamen önlemek, 'spread rapidly' ile çelişir ve fiilin anlamının tersidir._
- **d) `slowly measured`** — _Yavaşça ölçmek, bir olayın izlenmesini ifade eder; neden-sonuç ilişkisini içermez._
- **e) `partially absorbed`** — _Kısmen emmek, bir şeyin içine alınmasını ifade eder; yangın dizisinin başlamasıyla ilgisi yoktur._

- **H3 Before:** [elim `c`] Yayılmanın hızlı olması, sürecin yavaş değil ani biçimde başladığını gösterir.
- **H3 After:** [elim `a`] Yangınların hızla yayılması sürecin yavaşça zayıflamadığını ('gradually weakened'), ani biçimde başladığını gösterir.
- **Fit Explanation:** 'Trigger' fiilinin 'ani biçimde harekete geçirmek' anlamı, kuraklığın bir yangın dizisini hızla başlatması ile tam örtüşür.

### `wl-trigger-v-initiate-ar1` (Active Recall)
- **Prompt:** Unexpected policy changes often _____ a rapid shift in public opinion, especially during periods of economic uncertainty.
- **Accepted Variants Before:** `trigger`, `triggers`, `triggered`, `triggering`
- **Accepted Variants After:** `trigger`
- **Compiler Letter Hint:** `t _ _ _ _ _ r (7 harf)`

### Exact Changes Summary
- ar1: Dropped ungrammatical acceptedVariants ('triggers', 'triggered', 'triggering') for plural present frame ('Unexpected policy changes often _____ ...'); kept strictly ['trigger'].
- ch1 H3: Aligned eliminatedOptionId from 'd' ('stabilize') to 'a' ('delay') and quoted 'delay' explicitly.
- wd1 H3: Aligned eliminatedOptionId from 'c' ('completely prevented') to 'a' ('gradually weakened') to match the slow-vs-sudden reasoning.
- Preserved ch2, tr1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 3. `wl-undermine-v-weaken` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `ad5b38798dfc1b9e178348e525d054d8a761c7de8b1c3bae0eadaea43bdd0738`
- **New Hash:** `d3eae72ce26759d1b1ed9c76612dafab54efba2745b8fd9c71cdbc3744187b8b` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-undermine-v-weaken-ar1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-undermine-v-weaken-ch1`, `wl-undermine-v-weaken-ch2`, `wl-undermine-v-weaken-wd1`, `wl-undermine-v-weaken-tr1`, `wl-undermine-v-weaken-m1`, `wl-undermine-v-weaken-m2`

### `wl-undermine-v-weaken-ar1` (Active Recall)
- **Prompt:** Prolonged budget cuts and political interference gradually _____ the independence of the national judiciary.
- **Accepted Variants Before:** `undermine`, `undermines`, `undermined`, `undermining`
- **Accepted Variants After:** `undermine`
- **Compiler Letter Hint:** `u _ _ _ _ _ _ _ e (9 harf)`

### Exact Changes Summary
- ar1: Dropped ungrammatical/unaligned acceptedVariants ('undermines', 'undermined', 'undermining'); kept strictly ['undermine'] per plural present frame and release gate directive.
- Preserved all 4 contexts (ch1, ch2, wd1, tr1) and both micro-reinforcements (m1, m2) byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 4. `wl-scrutinize-v-examine` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `12452a352afa300b9eb58d8937f32b935248b252088509d97d880eb378196f5e`
- **New Hash:** `6d363c194e3911edffbffa465233cabde6c9af90ba5627aa889e69e41f40ec7a` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-scrutinize-v-examine-ch1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-scrutinize-v-examine-ch2`, `wl-scrutinize-v-examine-wd1`, `wl-scrutinize-v-examine-tr1`, `wl-scrutinize-v-examine-ar1`, `wl-scrutinize-v-examine-m1`, `wl-scrutinize-v-examine-m2`

### `wl-scrutinize-v-examine-ch1` (`context_hunt` · `research` · key: `a`)
- **Sentence (unchanged):** Before publishing the results, the reviewers carefully _____ the methodology to make sure every statistical assumption was justified.

- **a) `scrutinized`** **[CORRECT]** — _Doğru seçenek; metodolojiyi eleştirel ve ayrıntılı biçimde incelemeyi anlatır._
- **b) `skimmed`** — _Yüzeysel göz gezdirmeyi anlatır; ayrıntılı kontrol ima eden 'every assumption' ifadesiyle çelişir._
- **c) `dismissed`** — _Reddetmek anlamındadır; metodolojinin incelenmesi değil, göz ardı edilmesi anlamına gelir._
- **d) `summarized`** — _Özetlemek anlamındadır; eleştirel değerlendirme içermez._
- **e) `celebrated`** — _Kutlamak anlamındadır; bağlamda mantıksal olarak uygun değildir._

- **H3 Before:** [elim `c`] Her varsayımın doğrulanmasını hedefleyen bir işlem, yüzeysel bir bakışla değil, eleştirel bir incelemeyle yapılır.
- **H3 After:** [elim `b`] Her varsayımın doğrulanmasını hedefleyen bir işlem, yüzeysel bir bakış ('skimmed') ile değil eleştirel bir incelemeyle yapılır.
- **Fit Explanation:** Cümle, metodolojinin her varsayımıyla ilgilenen eleştirel ve ayrıntılı bir incelemeyi anlatır; 'scrutinized' bu anlamla tam örtüşür.

### Exact Changes Summary
- ch1 H3: Aligned eliminatedOptionId from 'c' ('dismissed') to 'b' ('skimmed') and quoted 'skimmed' explicitly to match 'yüzeysel bir bakış'.
- Preserved ch2, wd1, tr1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 5. `wl-deficiency-n-lack` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `a36c45dfc6563ab31c06504a3f2db2bb07b1359830bff206df6e80ba8b9df71b`
- **New Hash:** `44497f0a9215bc676f03ab8962f56d9a308b05ec24d3f6a5e9b735beabfaa367` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-deficiency-n-lack-tr1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-deficiency-n-lack-ch1`, `wl-deficiency-n-lack-ch2`, `wl-deficiency-n-lack-wd1`, `wl-deficiency-n-lack-ar1`, `wl-deficiency-n-lack-m1`, `wl-deficiency-n-lack-m2`

### `wl-deficiency-n-lack-tr1` (`transfer` · `ecology` · key: `e`)
- **Sentence (unchanged):** Researchers concluded that the decline of the coral reef was largely due to a _____ of essential nutrients in the surrounding seawater, which weakened the symbiotic algae.

- **a) `abundance`** — _Bolluk anlamı taşır; azalmanın nedeni olarak mantıksızdır._
- **b) `surplus`** — _Fazlalık anlamı taşır; zayıflamanın nedeni olarak uyumsuzdur._
- **c) `concentration`** — _Yoğunluk anlamı taşır; besin azlığıyla çelişir._
- **d) `rotation`** — _Döngü, mercan gerilemesinin nedeni olan besin eksiğini karşılamaz._
- **e) `deficiency`** **[CORRECT]** — _Doğru cevap; 'a deficiency of essential nutrients' kalıbında besin yetersizliğini anlatır._

- **H3 Before:** [elim `a`] Fazlalık ve yoğunluk anlamları, zayıflamanın nedeniyle çelişir; bu nedenle elenmelidir.
- **H3 After:** [elim `b`] 'surplus' (fazlalık) anlamı, simbiyotik alglerin zayıflama nedeniyle çeliştiği için elenmelidir.
- **Fit Explanation:** Mercan resifindeki azalmanın nedeni, deniz suyunda gerekli besin maddelerinin yetersizliğidir. 'a deficiency of' kalıbı bu anlamı doğru biçimde taşır ve sonuç yan tümcesiyle mantıksal bağ kurar.

### Exact Changes Summary
- tr1 H3: Aligned eliminatedOptionId from 'a' ('abundance') to 'b' ('surplus') and quoted 'surplus' explicitly to match 'fazlalık'.
- Preserved ch1, ch2, wd1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 6. `wl-ambiguous-adj-unclear` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `095f3c62e2774755759098cd3c8872918bfd8aa88f4e423b8a63d91c9102814f`
- **New Hash:** `eec0550f64736bef486f4ff387d2d29fb23e2af56c0287d9d93bd974f7b7d899` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-ambiguous-adj-unclear-tr1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-ambiguous-adj-unclear-ch1`, `wl-ambiguous-adj-unclear-ch2`, `wl-ambiguous-adj-unclear-wd1`, `wl-ambiguous-adj-unclear-ar1`, `wl-ambiguous-adj-unclear-m1`, `wl-ambiguous-adj-unclear-m2`

### `wl-ambiguous-adj-unclear-tr1` (`transfer` · `medicine` · key: `a`)
- **Before (`medicine`):** The radiologist described the shadow on the scan as _____, so the patient was asked to return for a follow-up examination.
- **After (`medicine`):** Because the radiologist could not tell whether the shadow on the scan was scar tissue or an early nodule, she described the finding as _____ and ordered a higher-resolution follow-up.

- **a) `ambiguous`** **[CORRECT]** — _Doğru seçenek: Taramadaki gölgenin yara dokusu mu yoksa erken bir nodül mü olduğunun ayırt edilememesi nedeniyle bulgunun birden çok yoruma açık olduğunu ifade eder._
- **b) `definitive`** — _Kesin ve tartışmaya yer bırakmayan anlamına gelir; radyoloğun iki olasılık arasında ayrım yapamayıp ek tarama istemesiyle çelişir._
- **c) `unremarkable`** — _Olağan, kayda değer bulgu içermeyen anlamına gelir; olası erken nodül şüphesiyle yüksek çözünürlüklü takip istenmesiyle çelişir._
- **d) `conclusive`** — _Kesin sonuca ulaştıran anlamına gelir; iki farklı olasılığın ayırt edilememesiyle taban tabana zıttır._
- **e) `routine`** — _Sıradan, rutin anlamına gelir; yara dokusu ile erken nodül arasındaki yorum belirsizliğini ifade etmez._

- **H3 Before:** [elim `b`] Kötü huylu anlamı kesin bir tanıyı ima eder; metin ise kesinlik olmadığını söylüyor, bu yüzden “b” elenir.
- **H3 After:** [elim `b`] 'definitive' kesin ve tartışmasız demektir; radyoloğun iki olasılığı ayırt edememesiyle çelişir.
- **Fit Explanation:** Radyoloğun taramadaki gölgenin yara dokusu mu yoksa erken nodül mü olduğunu ayırt edemeyip daha yüksek çözünürlüklü takip istemesi, iki farklı yoruma açıklık bildiren 'ambiguous' sıfatını gerektirir.

### Exact Changes Summary
- tr1: Eliminated medically compatible second answer 'malignant' by replacing it with 'definitive' (plus clinical distractors 'unremarkable', 'conclusive', 'routine') and explicitly anchoring two competing interpretations ('scar tissue or an early nodule').
- tr1: Updated signals, progressive hints (H3 eliminates 'b' 'definitive'), and fitExplanationTr.
- Preserved ch1, ch2, wd1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 7. `wl-inadvertently-adv-unintentionally` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `c9cc40075069ac868e475181274fb2673a41786d652533b4197de6c8ac42c90d`
- **New Hash:** `e1e7f86711fae8e5a951fa6ffcfdc93f238b04f455171b12ed433f50d77ac5da` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-inadvertently-adv-unintentionally-tr1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-inadvertently-adv-unintentionally-ch1`, `wl-inadvertently-adv-unintentionally-ch2`, `wl-inadvertently-adv-unintentionally-wd1`, `wl-inadvertently-adv-unintentionally-ar1`, `wl-inadvertently-adv-unintentionally-m1`, `wl-inadvertently-adv-unintentionally-m2`

### `wl-inadvertently-adv-unintentionally-tr1` (`transfer` · `survey_methodology` · key: `a`)
- **Before (`clinical medicine`):** During the surgical handover, the nurse _____ recorded the wrong dosage in the patient's chart, and the error was caught only during the morning review.
- **After (`survey_methodology`):** By printing the positive response options on the left side of every questionnaire, the polling team _____ biased respondents toward favorable answers without realizing the layout effect until analysts checked the split-sample controls.

- **a) `inadvertently`** **[CORRECT]** — _Doğru seçenek: Anket ekibinin sayfa düzeninin yarattığı etkiyi kontrol grupları incelenene kadar fark etmeden yanıtları yanlı hâle getirdiğini ifade eder._
- **b) `deliberately`** — _Bilerek, kasıtlı olarak anlamına gelir; 'without realizing the layout effect' (düzen etkisini fark etmeden) ifadesiyle doğrudan çelişir._
- **c) `reluctantly`** — _İsteksizce anlamına gelir; farkında olunmayan bir tasarım etkisi isteksizce ve bilinçli bir dirençle yapılmış olamaz._
- **d) `openly`** — _Açıkça, alenen anlamına gelir; analistler kontrol gruplarını inceleyene kadar gizli kalmış bir yanlılıkla çelişir._
- **e) `cautiously`** — _Temkinli biçimde anlamına gelir; fark edilmeden ortaya çıkan anket tasarım yanlılığını ifade etmez._

- **H3 Before:** [elim `b`] Hatanın sonradan fark edilmesi, eylemin kasıtlı olmadığını güçlü biçimde gösterir.
- **H3 After:** [elim `b`] 'deliberately' kasıtlı olarak demektir ve ekibin sayfa düzeni etkisini sonradan anlamasıyla çelişir; kasıtsızlık zarfını seçin.
- **Fit Explanation:** Anket ekibi sayfa düzeninin yarattığı yanlılığı ancak bölünmüş örneklem kontrolleri incelendiğinde anladığı için bu etkinin kasıtsız oluştuğunu anlatan 'inadvertently' tek doğru seçenektir.

### Exact Changes Summary
- tr1: Replaced cloned 'During-[procedure] professional-error' frame with a genuinely independent survey_methodology frame ('By printing the positive response options on the left side..., the polling team _____ biased respondents... without realizing the layout effect...').
- tr1: Verified all 4 distractors (deliberately, reluctantly, openly, cautiously) are falsified by 'without realizing'; updated signals, hints (H3 eliminates 'b' 'deliberately'), and fitExplanationTr.
- Preserved ch1, ch2, wd1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 8. `wl-adversely-adv-unfavorably` (`original_24_repair` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `93c0e29c92fff9cbf828cbeae36d93ce83a55269c3832dfd9c4deb3505be3b5c`
- **New Hash:** `e0c85b4d8947399f8f0b75181e73254474de3003f2d1a7a28ef5969dfaae7cc8` (idempotent: `true`)
- **Changed Exercises (2/7):** `wl-adversely-adv-unfavorably-ch2`, `wl-adversely-adv-unfavorably-tr1`
- **Unchanged Exercises (5/7, byte-identical):** `wl-adversely-adv-unfavorably-ch1`, `wl-adversely-adv-unfavorably-wd1`, `wl-adversely-adv-unfavorably-ar1`, `wl-adversely-adv-unfavorably-m1`, `wl-adversely-adv-unfavorably-m2`

### `wl-adversely-adv-unfavorably-ch2` (`context_hunt` · `economics` · key: `b`)
- **Sentence (unchanged):** Analysts warned that the sudden rise in interest rates would _____ impact household spending and slow down retail growth.

- **a) `beneficially`** — _Yararlı biçimde anlamına gelir; analistlerin perakende büyümesini yavaşlatacağı uyarısıyla çelişir._
- **b) `adversely`** **[CORRECT]** — _Doğru cevap. 'impact' ile birlikte harcamalar üzerinde olumsuz etki ifade eder._
- **c) `positively`** — _Olumlu yönde anlamına gelir; ani faiz artışının harcamaları daraltıp perakende büyümesini yavaşlatmasıyla çelişir._
- **d) `trivially`** — _Önemsiz, cüzi düzeyde anlamına gelir; analistlerin uyarıda bulunması ve büyümenin yavaşlamasıyla uyuşmaz._
- **e) `favorably`** — _Olumlu yönde anlamına gelir; faiz artışının yavaşlatıcı etkisiyle çelişir._

- **H3 Before:** [elim `e`] Olumsuz yönü belirten zarf gerekir; 'favorably' bu bağlamla çelişir.
- **H3 After:** [elim `e`] Olumsuz yönü belirten zarf gerekir; 'favorably' bu bağlamla çelişir.
- **Fit Explanation:** Faiz artışının harcamaları ve büyümeyi kötüleştirdiği bağlamda 'adversely impact' kalıbı doğaldır.

### `wl-adversely-adv-unfavorably-tr1` (`transfer` · `supply_chain_logistics` · key: `c`)
- **Before (`environment`):** Scientists warn that industrial runoff could _____ affect the local fish population if no treatment is introduced.
- **After (`supply_chain_logistics`):** Prolonged port strikes across northern Europe have _____ influenced semiconductor delivery times, forcing electronics manufacturers to halt two assembly lines.

- **a) `favorably`** — _Olumlu yönde anlamına gelir; iki montaj hattının durmak zorunda kalmasıyla doğrudan çelişir._
- **b) `negligibly`** — _İhmal edilebilir düzeyde anlamına gelir; elektronik üreticilerini iki montaj hattını durdurmaya zorlayan ağır aksaklıkla çelişir._
- **c) `adversely`** **[CORRECT]** — _Doğru seçenek: Uzun liman grevlerinin yarı iletken teslimat sürelerini üretimi durduracak biçimde olumsuz etkilediğini ifade eder._
- **d) `beneficially`** — _Yararlı biçimde anlamına gelir; montaj hatlarının kapanmasına yol açan teslimat krizine zıttır._
- **e) `harmlessly`** — _Zararsız biçimde anlamına gelir; iki montaj hattının durması sonucunun tam tersidir._

- **H3 Before:** [elim `a`] Zararlı bir etkiyi niteleyen zarf gerekir; nazik ya da hızlı anlamlı seçenekler bu bağlamda anlamsızdır.
- **H3 After:** [elim `a`] 'favorably' olumlu yönde demektir ve iki montaj hattının durmasıyla çelişir; kötü yönde etki zarfını seçin.
- **Fit Explanation:** Uzun süren liman grevlerinin yarı iletken teslimatlarını iki montaj hattını durduracak biçimde kötü etkilemesi 'have adversely influenced' ifadesiyle tam örtüşür.

### Exact Changes Summary
- ch2: Replaced live second-answer distractor 'considerably' (plus 'unexpectedly'/'proportionally') with unambiguous antonyms/minimizers ('beneficially', 'positively', 'trivially', keeping 'favorably' aligned with H3 eliminatedOptionId='e').
- tr1: Replaced cloned 'MODAL _____ affect [bio NP]' frame with an independent supply_chain_logistics present-perfect frame ('Prolonged port strikes... have _____ influenced semiconductor delivery times, forcing electronics manufacturers to halt two assembly lines.') and unambiguous distractors.
- Preserved ch1, wd1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 9. `wl-contend-v-assert` (`frc_001` · `1.0.1` → `1.0.2`)

- **Prev Hash:** `2e8c2fea38ac071d68d6343ffa2bf0cb3f1283f3f9c6a6d7434246ab7fbd38d6`
- **New Hash:** `043f881f2bbae347f17bfb480e21b8fcd2137a9e30db124ab289e6ca42c6f8d8` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-contend-v-assert-m1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-contend-v-assert-ch1`, `wl-contend-v-assert-ch2`, `wl-contend-v-assert-wd1`, `wl-contend-v-assert-tr1`, `wl-contend-v-assert-ar1`, `wl-contend-v-assert-m2`

### `wl-contend-v-assert-m1` (Micro-Reinforcement)
- **Options:** a) `researchers contend that + cümle` · b) `researchers contend on + cümle` (correct: `a`)
- **Feedback Before:** Görüş veya tez bildirirken 'contend' doğrudan 'that' yan cümlesi alır ('contend that...'); 'contend with' ise 'başa çıkmak' anlamındaki farklı bir kalıptır.
- **Feedback After:** Görüş veya tez bildirirken 'contend' doğrudan 'that' yan cümlesi alır ('researchers contend that...'); 'contend on + cümle' İngilizcede geçerli bir aktarma yapısı değildir.

### Exact Changes Summary
- frc-001 (m1): Fixed feedbackTr mismatch so it addresses actual option b ('contend on + cümle') instead of unrelated 'contend with'.
- Preserved all 4 contexts (ch1, ch2, wd1, tr1), ar1, and m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.1 to 1.0.2 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 10. `wl-prevalence-n-widespread` (`frc_002` · `1.0.2` → `1.0.3`)

- **Prev Hash:** `95f22c7affe7f1d63cae94cf1b0ade6aa71c1bb3f3cb316e666a8154948180f7`
- **New Hash:** `5c11ed2ec29ff6d472e5e064ee8a3766354d49e5ab453d8498e4279a560d920f` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-prevalence-n-widespread-ch1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-prevalence-n-widespread-ch2`, `wl-prevalence-n-widespread-wd1`, `wl-prevalence-n-widespread-tr1`, `wl-prevalence-n-widespread-ar1`, `wl-prevalence-n-widespread-m1`, `wl-prevalence-n-widespread-m2`

### `wl-prevalence-n-widespread-ch1` (`context_hunt` · `epidemiology` · key: `a`)
- **Sentence (unchanged):** A cross-sectional survey conducted in 2019 found that the _____ of hypertension among adults over sixty was far higher than in younger groups.

- **a) `prevalence`** **[CORRECT]** — _Doğru cevap. Kesitsel araştırma, belirli bir andaki mevcut vakaların oranını gösterir._
- **b) `mortality`** — _Ölüm oranı anlamına gelir; sözcük bağlamda hastalığın yaygınlığını değil ölümleri ifade eder._
- **c) `incidence`** — _Yeni vaka hızını anlatır; kesitsel yaygınlık ölçütü değildir._
- **d) `duration`** — _Süreyi anlatır; nüfus içindeki görülme sıklığını vermez._
- **e) `remission`** — _Hastalık belirtilerinin geçici azalması anlamına gelir; yaygınlık ile ilgisi yoktur._

- **H3 Before:** [elim `e`] Kesitsel araştırmada yeni vakalar değil, o andaki tüm mevcut vakaların oranı ölçülür; bu nedenle mevcut durumu ifade eden kavram aranmalıdır.
- **H3 After:** [elim `c`] Kesitsel araştırmada yalnızca yeni vakaları ölçen 'incidence' değil, o andaki tüm mevcut vakaların oranını anlatan kavram aranmalıdır.
- **Fit Explanation:** Kesitsel araştırma belirli bir andaki mevcut vaka oranını ölçtüğü için doğru seçenek 'prevalence'tır. 'Incidence' yalnızca yeni vakaları, 'mortality' ölüm oranını, 'duration' süreyi, 'remission' ise belirtilerin geçici azalmasını anlatır.

### Exact Changes Summary
- frc-002 (ch1 H3): Aligned eliminatedOptionId from 'e' ('remission') to 'c' ('incidence') and quoted 'incidence' explicitly to match the cross-sectional prevalence-vs-incidence explanation.
- Preserved ch2, wd1, tr1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.2 to 1.0.3 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 11. `wl-viable-adj-feasible` (`frc_003` · `1.0.2` → `1.0.3`)

- **Prev Hash:** `d4a7d3003ab6a0de31a72ffe44555142a08ee1aa264185d117a0ff584458f76e`
- **New Hash:** `4a1df09be6cffb7731c6019c934f94397c875a3a569d6cc1a946528978d0b311` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-viable-adj-feasible-ch1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-viable-adj-feasible-ch2`, `wl-viable-adj-feasible-wd1`, `wl-viable-adj-feasible-tr1`, `wl-viable-adj-feasible-ar1`, `wl-viable-adj-feasible-m1`, `wl-viable-adj-feasible-m2`

### `wl-viable-adj-feasible-ch1` (`context_hunt` · `energy` · key: `a`)
- **Sentence (unchanged):** Engineers concluded that geothermal drilling was only _____ in regions where the underground heat was consistently high and stable.

- **a) `viable`** **[CORRECT]** — _Doğru cevap; enerji üretimi bağlamında uygulanabilirliği ifade eder._
- **b) `immaterial`** — _Önemsiz anlamına gelir; ekonomik uygulanabilirlik bağlamında anlamsızdır._
- **c) `obsolete`** — _Modası geçmiş, kullanımdan kalkmış anlamına gelir; sürekli ve kararlı yeraltı ısısı jeotermal sondajı modası geçmiş kılmaz, uygulanabilir kılar._
- **d) `redundant`** — _Gereksiz, fazlalık anlamına gelir; yüksek ve kararlı yeraltı ısısı jeotermal sondajı gereksiz değil işleyebilir kılar._
- **e) `sporadic`** — _Aralıklı, seyrek anlamına gelir; sürekli yüksek ısı koşuluna ters düşer._

- **H3 Before:** [elim `d`] Kayıtsız ya da isteksiz gibi kişisel tutum bildiren sözcükler teknik bir değerlendirmeye uymaz.
- **H3 After:** [elim `c`] 'obsolete' modası geçmiş demektir ve yüksek, kararlı yeraltı ısısının sağladığı teknik uygunlukla çelişir; uygulanabilirlik sıfatını seçin.
- **Fit Explanation:** Jeotermal sondajın yalnızca belirli koşullarda işleyebildiğini belirten teknik bir değerlendirme gerektiğinden 'viable' en uygun seçenektir.

### Exact Changes Summary
- frc-003 (ch1): Replaced weak personal-attitude distractors ('reluctant', 'indifferent') with engineering/feasibility distractors ('obsolete', 'redundant') and aligned H3 to eliminatedOptionId='c' ('obsolete').
- Preserved ch2, wd1, tr1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.2 to 1.0.3 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.

---

## 12. `wl-curb-v-restrain` (`frc_004` · `1.0.2` → `1.0.3`)

- **Prev Hash:** `165754ea18ba05b00e0b80aa4dfb38c7985ef7f937765f891f081bc5dfc856b6`
- **New Hash:** `cd8df2e3051210e480c7286c834544d30c05b87e821730021234db0c3c8f53d2` (idempotent: `true`)
- **Changed Exercises (1/7):** `wl-curb-v-restrain-ch1`
- **Unchanged Exercises (6/7, byte-identical):** `wl-curb-v-restrain-ch2`, `wl-curb-v-restrain-wd1`, `wl-curb-v-restrain-tr1`, `wl-curb-v-restrain-ar1`, `wl-curb-v-restrain-m1`, `wl-curb-v-restrain-m2`

### `wl-curb-v-restrain-ch1` (`context_hunt` · `economics` · key: `a`)
- **Sentence (unchanged):** To _____ the rapid rise in consumer prices, the central bank decided to raise its benchmark interest rate by half a percentage point.

- **a) `curb`** **[CORRECT]** — _Doğru cevap. Hedef fiil, fiyat artışını kontrol altına almak anlamında kullanılmıştır._
- **b) `assess`** — _Değerlendirmek anlamı burada uymaz; cümlede bir eylemin sonucu değil, durdurulması hedeflenen bir artış vardır._
- **c) `stimulate`** — _Teşvik etmek fiyat artışını körükler; cümlenin mantığına ters düşer._
- **d) `monitor`** — _İzlemek fiyatları takip etmeyi anlatır, ancak cümledeki faiz artırma eylemiyle bağdaşmaz._
- **e) `fuel`** — _Körüklemek, daha da artırmak anlamına gelir; merkez bankasının faiz artırarak fiyat yükselişini frenleme amacıyla taban tabana zıttır._

- **H3 Before:** [elim `c`] 'stimulate' fiyat artışını körüklemek anlamına gelir ve faiz artırımıyla çelişir; istenmeyen eğilimi sınırlandıran fiili seçin.
- **H3 After:** [elim `c`] 'stimulate' fiyat artışını körüklemek anlamına gelir ve faiz artırımıyla çelişir; istenmeyen eğilimi sınırlandıran fiili seçin.
- **Fit Explanation:** 'Curb' fiili, istenmeyen bir eğilimi (hızlı fiyat artışı) sınırlandırmak ya da kontrol altına almak anlamında kullanılır. Faiz artırımının amacı bu eğilimi durdurmaktır.

### Exact Changes Summary
- frc-004 (ch1): Replaced weak distractor 'ignore' (option e) with sharp monetary-policy antonym 'fuel' ('fuel the rapid rise in consumer prices'); preserved H3 eliminatedOptionId='c' ('stimulate').
- Preserved ch2, wd1, tr1, ar1, m1, m2 byte-for-byte unmodified.
- Incremented contentVersion from 1.0.2 to 1.0.3 and invalidated stale verification evidence pending Cursor independent review and exact-version Gemini verification.
