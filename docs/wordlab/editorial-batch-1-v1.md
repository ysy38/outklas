# Outklas WordLab — Editorial Batch 1 (10 Complete Packages)

> **Run ID:** `editorial-batch-1-v1` · **Packs:** 10 (6 recovered + 4 newly authored) · **Unit 3 Completion:** 10/10 (with reusable `scrutinize`, `reinforce`, Sonnet `elicit`) · **API Spend:** $0.00 · **Status:** Pending Independent Review (Cursor)

## 1. `wl-account-for-mwe-explain` — **account for** (mwe · RECOVERED from pilot-30-v2-recovery)

- **Content Version:** `1.0.3` · **Hash:** `42c3f54147f0cbe9503be70c1e05fdb212634761bd4beaf98aab883bfe7c06fd`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** to provide a satisfactory explanation for a phenomenon or finding
- **Definition (TR):** bir olguyu veya bulguyu açıklamak, nedenini izah etmek
- **Polarity:** `neutral` · **Sense Key:** `explain_phenomenon`
- **Previous Hash:** `f810e31b0c685bea896b98523d6ffb1e4e7288e595359d0552c52d2e0a6756fe` · **Changed Exercises:** `wl-account-for-mwe-explain-ch1`, `wl-account-for-mwe-explain-ch2`, `wl-account-for-mwe-explain-wd1`, `wl-account-for-mwe-explain-tr1`, `wl-account-for-mwe-explain-ar1`, `wl-account-for-mwe-explain-m1`
- **Exact Surgical Changes:**
  - ch1: Replaced low-register distractors ('celebrate', 'decorate', 'ignore') with academic verbs ('contradict', 'eliminate', 'preserve'); standardized signal roles to snake_case and polite Turkish hints.
  - ch2: Replaced awkward 'explained as' with 'delayed'; fixed factually inaccurate Hint 3 so it eliminates 'ignored' on semantic incompatibility with inanimate gravitational pull rather than a false participle claim.
  - wd1: Standardized signal roles to snake_case and polite Turkish register; added second signal on 'the missing carbon'.
  - tr1: Rewrote completely in an independent domain ('macroeconomics') and distinct syntactic structure ('Although analysts initially blamed..., sluggish real wage growth may more accurately _____ ...') strictly preserving the explain-only sense.
  - m1: Naturalized Turkish prompt wording ('bağlaşıkta' -> 'akademik eşdizim').

**Collocations:** `account for the variance` (varyansı açıklamak) · `account for the anomaly` (anomalinin nedenini izah etmek) · `account for the difference` (farkı açıklamak)

### wl-account-for-mwe-explain-ch1 (`context_hunt` · `laboratory`)
> The missing reagent logs appeared to _____ the inconsistent titration results once the team reconstructed the notebook.

- **a)** account for **[CORRECT]** — _Doğru seçenek: Eksik reaktif kayıtları tutarsız titrasyon sonuçlarının nedenini izah eder._
- **b)** postpone — _Ertelemek anlamına gelir; zaten elde edilmiş tutarsız sonuçları açıklamaz._
- **c)** contradict — _Çelişmek anlamına gelir; eksik kayıtlar tutarsız sonuçlarla çelişmez, onların nedenini açıklar._
- **d)** eliminate — _Ortadan kaldırmak anlamına gelir; defteri yeniden kurmak geçmişteki tutarsızlığı yok etmez, nedenini gösterir._
- **e)** preserve — _Korumak anlamına gelir; eksik kayıtların tutarsız sonuçları açıklayıcı rolünü karşılamaz._
- **Signals:** [s1/contextual_meaning_evidence/phenomenon_to_explain] "inconsistent titration results" (H1); [s2/semantic_role/causal_source] "missing reagent logs" (H2)
- **Hints:** H1: Eksik laboratuvar kayıtları ile tutarsız titrasyon sonuçları arasındaki nedensel ilişkiye odaklanın. | H2: Boşluk, bir laboratuvar bulgusunun ardındaki sebebi ortaya koyan çok sözcüklü bir fiil gerektirir. | H3 (elim `b`): 'postpone' zamanla ilgili bir erteleme bildirir ve geçmiş sonuçlar için uygun değildir; nedeni izah eden yapıyı seçin.
- **Fit Explanation:** Eksik reaktif kayıtları, tutarsız titrasyon sonuçlarını 'account for' ile açıklar.

### wl-account-for-mwe-explain-ch2 (`context_hunt` · `science`)
> Researchers argued that the unusual orbit of the comet could not be fully _____ by the gravitational pull of the known planets.

- **a)** accounted for **[CORRECT]** — _Doğru seçenek: Edilgen yapıda 'tam olarak açıklanamamak' anlamını verir._
- **b)** dismissed — _Geri çevirmek / reddetmek anlamına gelir; kütleçekim kuvveti bir yörüngeyi bilinçli biçimde reddedemez._
- **c)** overlooked — _Gözden kaçırmak anlamına gelir; cansız bir fiziksel kuvvet gözden kaçırma eylemi yapamaz._
- **d)** delayed — _Geciktirmek anlamına gelir; sıra dışı yörüngenin fiziksel nedenini açıklayamama anlamını vermez._
- **e)** ignored — _Yok saymak anlamına gelir; kütleçekim kuvveti kasıtlı bir yok sayma eylemi gerçekleştiremez._
- **Signals:** [s1/syntactic_constraint/passive_modal] "could not be fully" (H1); [s2/semantic_role/agent_cause] "the gravitational pull of the known planets" (H2)
- **Hints:** H1: 'Could not be fully ... by' edilgen yapısına ve cümlede bilinen gezegenlerin kütleçekimiyle kurulan ilişkiye dikkat edin. | H2: Bilinen gezegenlerin kütleçekimi, kuyruklu yıldızın sıra dışı yörüngesini tek başına izah etmekte yetersiz kalıyor. | H3 (elim `e`): Kütleçekim kuvveti bilinçli bir özne olmadığı için yörüngeyi 'ignored' (yok saymış) olamaz; fiziksel nedensellik kuran yapıyı seçin.
- **Fit Explanation:** Bilinen gezegenlerin kütleçekimi sıra dışı yörüngeyi tam olarak izah edemediği için edilgen yapıda 'accounted for' doğru seçenektir.

### wl-account-for-mwe-explain-wd1 (`word_detective` · `climate_science`)
> Climate scientists could not account for the missing carbon until satellite data revealed illegal logging across the basin.

- **a)** to explain the cause or origin of a finding **[CORRECT]** — _Doğru seçenek: Eksik karbonun nedenini izah etmek._
- **b)** to postpone an investigation until later — _Ertelemek, kayıp karbonu açıklamaz._
- **c)** to ignore inconvenient measurements — _Yok saymak, uydu verisinin açıklayıcı rolü değildir._
- **d)** to collect a tax on carbon emissions — _Vergi toplamak, kaybı izah etmek değildir._
- **e)** to replace one dataset with another — _Veri değiştirmek, neden-sonuç açıklaması değildir._
- **Signals:** [s1/contextual_meaning_evidence/causal_evidence] "until satellite data revealed illegal logging" (H1); [s2/selectional_constraint/unexplained_phenomenon] "the missing carbon" (H2)
- **Hints:** H1: Uydu verileri ortaya çıkana kadar iklim bilimcilerin kayıp karbon karşısında yapamadığı işleme odaklanın. | H2: Yasadışı kesimin ortaya çıkmasıyla çözülen şey, kayıp karbonun ardındaki nedendir. | H3 (elim `b`): Cümlede bir araştırmayı ertelemek ('postpone') değil, kayıp verinin sebebini ortaya koymak anlatılır.
- **Fit Explanation:** Yasadışı kesim ortaya çıkınca kayıp karbon 'account for' ile açıklanır.

### wl-account-for-mwe-explain-tr1 (`transfer` · `macroeconomics`)
> Although analysts initially blamed rising fuel prices for weaker retail sales, sluggish real wage growth may more accurately _____ the prolonged decline in household spending.

- **a)** conceal — _Gizlemek anlamına gelir; yavaş ücret artışının düşüşün nedeni olmasıyla çelişir._
- **b)** outweigh — _Ağır basmak anlamına gelir; iki unsuru karşılaştırır ancak düşüşün nedenini izah etmez._
- **c)** account for **[CORRECT]** — _Doğru seçenek: Zayıf reel ücret artışı hane harcamalarındaki düşüşün nedenini daha doğru biçimde izah eder._
- **d)** withhold — _Alıkoymak, vermemek anlamına gelir; harcama düşüşüyle anlamsal olarak uyuşmaz._
- **e)** postpone — _Ertelemek anlamına gelir; zaten sürmekte olan bir düşüşün nedenini açıklamaz._
- **Signals:** [s1/discourse_relation/competing_explanation] "Although analysts initially blamed rising fuel prices" (H1); [s2/contextual_meaning_evidence/phenomenon_to_explain] "the prolonged decline in household spending" (H2); [s3/semantic_role/proposed_cause] "sluggish real wage growth" (H2)
- **Hints:** H1: Cümlenin başındaki 'Although' yapısına dikkat edin: ilk başta gösterilen bir sebep ile daha isabetli ikinci bir etken karşılaştırılıyor. | H2: Boşluk, yavaş ücret artışının hane harcamalarındaki düşüşün arkasındaki nedeni ortaya koyduğunu ifade etmelidir. | H3 (elim `a`): 'conceal' gerçeği gizlemek demektir; oysa cümle düşüşü daha doğru biçimde izah eden sebebi vurgular.
- **Fit Explanation:** Yakıt fiyatları yerine reel ücret artışındaki yavaşlamanın harcama düşüşünün asıl nedeni olduğu vurgulandığından, neden-sonuç izahı veren 'account for' doğru seçenektir.

### wl-account-for-mwe-explain-ar1 (`active_recall`)
> Improved sanitation and vaccination programs largely _____ the decline in childhood mortality over the last decade.
- **Meaning Cue (TR):** bir olgunun nedenini açıklamak
- **Accepted Variants:** `account for` · **Compiled Letter Hint:** `a _ _ _ _ _ t f _ r (10 harf / 2 kelime)`
- **Explanation:** 'Account for' bir olguyu neden-sonuç bağıyla açıklamak anlamında kullanılır; oran oluşturmak ayrı bir senseId'dir.

- **wl-account-for-mwe-explain-m1 (collocation):** Aşağıdakilerden hangisi 'account for' ile doğal bir akademik eşdizim oluşturur? → a) account for the difference [✓] | b) account with the difference — _'Account for' edatı 'for' ile kullanılır; 'with' ile kurulan yapı bu anlamda doğal değildir._
- **wl-account-for-mwe-explain-m2 (meaning_distinction):** Aşağıdaki cümlede 'account for' hangi anlamda kullanılmıştır? 'Missing reagent logs may account for the inconsistent titration results.' → a) bir olguyu neden-sonuç bağıyla açıklamak [✓] | b) bir toplamın belirli bir payını oluşturmak — _Cümlede tutarsız sonuçların nedeni izah edilir. Oran anlamı wl-account-for-mwe-constitute senseId'sine aittir; bu pack o anlamı öğretmez._

## 2. `wl-corroborate-v-confirm` — **corroborate** (verb · RECOVERED from validation-10-v1)

- **Content Version:** `1.0.1` · **Hash:** `c1edeea8bd60acd055ad54a1d6db8eefc6a1791bce21573fe17cef48f92b8190`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** to confirm or support a theory, claim, or finding with independent evidence
- **Definition (TR):** bir kuramı, iddiayı ya da bulguyu bağımsız kanıtlarla doğrulamak
- **Polarity:** `positive` · **Sense Key:** `confirm_with_evidence`
- **Previous Hash:** `b00538a59e2b3e1d03ea749bf2eca256a0ae8a594b182c514b0755251cb242d4` · **Changed Exercises:** `wl-corroborate-v-confirm-ch1`, `wl-corroborate-v-confirm-tr1`, `wl-corroborate-v-confirm-ar1`, `wl-corroborate-v-confirm-m1`
- **Exact Surgical Changes:**
  - ch1: Replaced awkward distractor 'misplaced' with 'concealed'.
  - tr1: Replaced morphological distractors ('corroborate', 'corroborating') with distinct academic past participles ('abandoned', 'dismissed'); shifted correct option to 'c'; rewrote Hint 1 to focus on contextual evidence rather than V3-only morphology.
  - activeRecall: Rewrote prompt into an unambiguous 'helped to _____' frame accepting only ['corroborate'] (matching compiled 11-letter hint).
  - m1: Replaced unnatural distractor 'corroborate a mood' with realistic selectional contrast 'corroborate a schedule'.

**Collocations:** `corroborate a claim` (bir iddiayı doğrulamak) · `corroborate the findings` (bulguları teyit etmek) · `independent evidence corroborates` (bağımsız kanıtlar doğrular)

### wl-corroborate-v-confirm-ch1 (`context_hunt` · `natural_sciences`)
> Initially, the team's measurements seemed anomalous, but fossil records from three separate continents later _____ the hypothesis that the species had migrated across the former land bridge.

- **a)** refuted — _Çürütmek anlamına gelir; kanıtların hipotezi desteklediği bağlama zıttır._
- **b)** corroborated **[CORRECT]** — _Doğru cevap; bağımsız fosil kanıtlarının hipotezi doğruladığını anlatır._
- **c)** postponed — _Ertelemek anlamına gelir; cümlenin mantıksal akışına uymaz._
- **d)** concealed — _Gizlemek anlamına gelir; fosil kayıtları hipotezi gizlemez, kanıtla destekler._
- **e)** exaggerated — _Abartmak anlamına gelir; hipotezin desteklenmesi ile ilgili değildir._
- **Signals:** [s1/discourse_relation/temporal_sequence] "later" (H1); [s2/selectional_constraint/independent_evidence_source] "fossil records from three separate continents" (H2); [s3/semantic_polarity/object_of_confirmation] "the hypothesis that the species had migrated" (H3)
- **Hints:** H1: Cümledeki 'later' ifadesi, başlangıçtaki belirsizlikle bu eylem arasındaki zaman ilişkisine dikkat çeker. | H2: Üç ayrı kıtadan gelen fosil kayıtları, hipotezi destekleyen bağımsız bir kaynak olduğunu gösterir. | H3 (elim `a`): Nesne olan hipotezi doğrulayan, pekiştiren bir eylem aranmalıdır.
- **Fit Explanation:** Bağımsız fosil kanıtları hipotezi doğruladığı için 'corroborated' en uygun seçenektir.

### wl-corroborate-v-confirm-ch2 (`context_hunt` · `social_sciences`)
> The survey data showed a clear rise in remote work after 2020, and interviews with employers and employees _____ the pattern reported in the national labor statistics.

- **a)** contradicted — _Çelişmek anlamına gelir; ancak cümlenin 'and' bağlacıyla kurduğu uyumlu ilişkiye ters düşer._
- **b)** concealed — _Gizlemek anlamına gelir; görüşmelerin örüntüyü gizlemesi mantıksız olur._
- **c)** corroborated **[CORRECT]** — _Doğru cevap; bağımsız görüşme verilerinin istatistik örüntüsünü doğruladığını anlatır._
- **d)** ignored — _Görmezden gelmek anlamına gelir; cümlenin ima ettiği bağlantıyla uyuşmaz._
- **e)** misreported — _Yanlış bildirmek anlamına gelir; görüşmelerin istatistikleri desteklemesi ile çelişir._
- **Signals:** [s1/discourse_relation/independent_source] "interviews with employers and employees" (H1); [s2/semantic_role/object_of_confirmation] "the pattern reported in the national labor statistics" (H2); [s3/collocation/supported_finding] "a clear rise" (H3)
- **Hints:** H1: Görüşmelerin farklı bir kaynak olarak eklenmesi, bir örüntüyü destekleyen ilişkiyi ima eder. | H2: Nesne, ulusal istatistiklerde bildirilen bir örüntüdür ve bu örüntünün doğrulanması beklenir. | H3 (elim `a`): Görüşmelerin bulguyu çürütmediği ve ters bir sonuç göstermediği düşünülmelidir.
- **Fit Explanation:** Görüşmeler istatistiksel örüntüyü bağımsız olarak desteklediğinden 'corroborated' uygun seçenektir.

### wl-corroborate-v-confirm-wd1 (`word_detective` · `natural_sciences`)
> The second laboratory was able to corroborate the earlier results using an entirely different measurement technique.

- **a)** to confirm through independent support **[CORRECT]** — _Doğru cevap; bağımsız bir yöntemle sonuçları doğrulamak anlamına gelir._
- **b)** to repeat the same procedure exactly — _Aynı işlemi tekrarlamak anlamına gelir; ancak farklı bir yöntem kullanıldığını dışlar._
- **c)** to dispute the methodology — _Yöntemi tartışmak anlamına gelir; cümlede sonuçların desteklenmesi vurgulanır._
- **d)** to delay the publication — _Yayını geciktirmek anlamına gelir; cümleyle ilgisizdir._
- **e)** to summarize the data briefly — _Veriyi kısaca özetlemek anlamına gelir; doğrulama eylemini karşılamaz._
- **Signals:** [s1/contextual_meaning_evidence/independent_method] "entirely different measurement technique" (H1); [s2/semantic_role/object_of_confirmation] "the earlier results" (H2)
- **Hints:** H1: 'Entirely different' ifadesi, doğrulamanın bağımsız bir yolla yapıldığını ima eder. | H2: Nesne önceki sonuçlardır ve bunların başka bir yöntemle desteklenmesi söz konusudur. | H3 (elim `b`): Yöntemin tekrarlanması değil, sonuçların bağımsız olarak desteklenmesi vurgulanmaktadır.
- **Fit Explanation:** Farklı bir yöntemle önceki sonuçların desteklenmesi, 'corroborate' fiilinin anlamıyla örtüşür.

### wl-corroborate-v-confirm-tr1 (`transfer` · `medicine`)
> Before the new drug could be approved, regulators required that its efficacy be _____ by at least two independent clinical trials conducted at separate hospitals.

- **a)** disputed — _Tartışmalı kılmak / itiraz etmek anlamına gelir; onay için beklenen kanıt doğrulamasıyla çelişir._
- **b)** abandoned — _Terk etmek anlamına gelir; düzenleyiciler ilacın etkinliğinin terk edilmesini değil doğrulanmasını ister._
- **c)** corroborated **[CORRECT]** — _Doğru seçenek: Edilgen yapıda bağımsız klinik deneylerle doğrulanmayı ifade eder._
- **d)** dismissed — _Geri çevirmek anlamına gelir; bağımsız klinik deneylerin doğrulama işleviyle çelişir._
- **e)** overlooked — _Gözden kaçırmak anlamına gelir; onay öncesi talep edilen bilimsel teyitle uyuşmaz._
- **Signals:** [s1/collocation/approval_requirement] "regulators required" (H1); [s2/semantic_role/independent_evidence_source] "at least two independent clinical trials" (H2); [s3/contextual_meaning_evidence/precondition_clause] "Before the new drug could be approved" (H2)
- **Hints:** H1: İlaç onayı öncesinde düzenleyici kurumların ayrı hastanelerdeki bağımsız deneylerden ne beklediğine odaklanın. | H2: Boşluk, ilacın etkinliğinin bağımsız klinik deneylerle desteklenip teyit edilmesini anlatan edilgen fiili gerektirir. | H3 (elim `a`): 'disputed' itiraz edilmek anlamına gelir ve onay şartıyla çelişir; bağımsız kanıtla destekleme anlamındaki seçeneği belirleyin.
- **Fit Explanation:** Onay öncesinde ilacın etkinliğinin ayrı hastanelerdeki bağımsız klinik deneylerle desteklenmesi gerektiğinden 'corroborated' doğru seçenektir.

### wl-corroborate-v-confirm-ar1 (`active_recall`)
> Archival ship logs from two neighboring ports helped to _____ the meteorologist's reconstruction of the 1894 coastal storm.
- **Meaning Cue (TR):** bağımsız kanıtlarla bir bulguyu veya yeniden kurguyu doğrulamak
- **Accepted Variants:** `corroborate` · **Compiled Letter Hint:** `c _ _ _ _ _ _ _ _ _ e (11 harf)`
- **Explanation:** İki farklı limanın gemi kayıtları meteoroloğun kurgusunu bağımsız kanıtlarla desteklediği için 'corroborate' fiili tam olarak uyar.

- **wl-corroborate-v-confirm-m1 (collocation):** Hangi ifade 'bir iddiayı bağımsız kanıtlarla doğrulamak' anlamında doğal bir akademik eşdizimdir? → a) corroborate a claim [✓] | b) corroborate a schedule — _'Corroborate' iddia, bulgu veya tanıklık gibi kanıtla sınanabilir önermelerle eşdizim kurar; 'schedule' ile kullanılmaz._
- **wl-corroborate-v-confirm-m2 (semantic_relation):** 'Corroborate' ile en yakın anlamlı ilişkiye sahip olan, kanıtlarla destekleme vurgusu taşıyan kelime hangisidir? → a) substantiate [✓] | b) refute — _'Substantiate' kanıtlarla desteklemek anlamına gelen yakın anlamlı bir fiildir; 'refute' ise zıt anlamlıdır._

## 3. `wl-refute-v-disprove` — **refute** (verb · RECOVERED from validation-10-v1-compile-replay)

- **Content Version:** `1.0.1` · **Hash:** `749de48a8b4fd2fd41d33bc1ea341098e6ce55729db2c6fb43025a170908a25f`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** to prove a statement, theory, or claim to be wrong or false
- **Definition (TR):** bir iddia, kuram veya görüşün yanlış olduğunu kanıtlamak; çürütmek
- **Polarity:** `negative` · **Sense Key:** `disprove_claim`
- **Previous Hash:** `363606bf36d1d0f48bbae0e9188aa7736b1cf470df3cbdc05e3d479d5f02df16` · **Changed Exercises:** `wl-refute-v-disprove-ch1`, `wl-refute-v-disprove-ch2`, `wl-refute-v-disprove-wd1`, `wl-refute-v-disprove-tr1`, `wl-refute-v-disprove-ar1`, `wl-refute-v-disprove-m1`
- **Exact Surgical Changes:**
  - ch1: Replaced scientifically dubious faster-than-light premise with accurate deep-sea hydrothermal vent biology; replaced potentially ambiguous 'dismissed' with 'preserved'; aligned polite Turkish register.
  - ch2: Upgraded 'accept' to 'endorse' and aligned polite Turkish register.
  - wd1: Aligned polite Turkish register in progressive hints.
  - tr1: Changed domain from overlapping 'social_sciences' to 'economics'; replaced ungrammatical 'elaborated' (requires 'on') with 'echoed'; aligned polite register.
  - activeRecall: Rewrote prompt into an unambiguous 'was able to _____' frame accepting only ['refute'] (removing ungrammatical base 'refute' from singular-subject past frame).
  - m1: Replaced ungrammatical 'refute a weather' with realistic selectional contrast 'refute an appointment'.

**Collocations:** `refute a theory` (bir kuramı çürütmek) · `refute an argument` (bir argümanı çürütmek) · `refute a claim` (bir iddiayı çürütmek) · `refute the allegation` (iddiayı çürütmek)

### wl-refute-v-disprove-ch1 (`context_hunt` · `natural_sciences`)
> For decades, marine biologists assumed that deep-sea hydrothermal vents were too toxic to sustain complex ecosystems, but submarine expeditions _____ this assumption so decisively that textbooks had to be rewritten.

- **a)** confirmed — _Doğrulamak anlamına gelir; ders kitaplarının yeniden yazılmasını gerektiren zıt sonuçla çelişir._
- **b)** refuted **[CORRECT]** — _Doğru seçenek: Denizaltı keşifleri eski varsayımın yanlış olduğunu kesin biçimde kanıtladı._
- **c)** predicted — _Önceden tahmin etmek anlamına gelir; keşifler varsayımı öngörmedi, aksini gösterdi._
- **d)** preserved — _Korumak anlamına gelir; varsayımın terk edilip kitapların yeniden yazılmasıyla çelişir._
- **e)** measured — _Ölçmek anlamına gelir; bir varsayım ölçülmez, doğrulanır veya çürütülür._
- **Signals:** [s1/discourse_relation/contrast_marker] "but submarine expeditions" (H1); [s2/semantic_polarity/consequence_clause] "so decisively that textbooks had to be rewritten" (H2); [s3/selectional_constraint/target_proposition] "this assumption" (H2)
- **Hints:** H1: Cümledeki 'but' bağlacına dikkat edin; önceki uzun süreli varsayım ile yeni keşifler arasında zıt bir yön vardır. | H2: Ders kitaplarının yeniden yazılması gerektiğine göre boşluktaki fiil, eski varsayımın yanlış olduğunu ortaya koymalıdır. | H3 (elim `a`): 'confirmed' varsayımı desteklemek demektir ve yeni bulguların sonucuyla çelişir; yanlışlığı kanıtlayan fiili seçin.
- **Fit Explanation:** Denizaltı keşifleri, hidrotermal bacaların karmaşık yaşamı destekleyemeyeceği varsayımının yanlışlığını kanıtladığı için 'refuted' doğru seçenektir.

### wl-refute-v-disprove-ch2 (`context_hunt` · `social_sciences`)
> The defense attorney presented a series of time-stamped documents that _____ the witness's account, showing that the events described could not have occurred at the stated location.

- **a)** refute **[CORRECT]** — _Doğru cevap. Belgeler tanığın anlatımının yanlış olduğunu göstermektedir._
- **b)** corroborate — _Corroborate 'doğrulamak, desteklemek' anlamına gelir; belgeler anlatımı desteklemiyor, çelişiyor._
- **c)** summarize — _Summarize 'özetlemek' demektir; bağlam bir özet değil, bir çelişki gerektirir._
- **d)** recount — _Recount 'anlatmak, sıralamak' anlamına gelir; belgeler anlatım yapmaz._
- **e)** endorse — _Desteklemek / onaylamak anlamına gelir; belgeler tanığın anlatımını onaylamaz, aksini kanıtlar._
- **Signals:** [s1/semantic_role/subject] "time-stamped documents" (H1); [s2/selectional_constraint/object] "the witness's account" (H2); [s3/contextual_meaning_evidence/explanation] "could not have occurred at the stated location" (H2)
- **Hints:** H1: Cümlenin öznesi olan zaman damgalı belgelerin bir kanıt işlevi gördüğüne ve boşluğun bu kanıtın etkisini anlattığına dikkat edin. | H2: Açıklama kısmındaki 'could not have occurred' ifadesi, anlatımın doğru olmadığını gösteriyor. | H3 (elim `b`): Belgeler anlatımı destekleyen değil, ona karşı çıkan bir kanıttır; bu da fiilin yanlışlığı göstermek anlamında olması gerektiğini ortaya koyar.
- **Fit Explanation:** Belgeler tanığın anlatımının yanlış olduğunu ortaya koyduğu için 'refute' doğru fiildir. 'Corroborate' ise anlamca tam tersidir.

### wl-refute-v-disprove-wd1 (`word_detective` · `natural_sciences`)
> The astronomer's observations refuted the long-standing hypothesis that the galaxy had no central black hole, forcing the research team to revise their entire model.

- **a)** to show that something is false **[CORRECT]** — _Doğru cevap. Hipotezin yanlış olduğunu göstermek anlamındadır._
- **b)** to support something with evidence — _Bu, 'corroborate' anlamıdır; burada hipotez desteklenmemiştir._
- **c)** to examine something closely — _Bu, 'inspect' anlamıdır; bağlamda yalnızca inceleme değil, sonuç vardır._
- **d)** to state a theory in public — _Bu, 'propose' anlamına yakındır; kuram ortaya atmak değil, çürütmek söz konusudur._
- **e)** to delay a decision — _Bu, 'postpone' anlamıdır; cümlede bir erteleme yoktur._
- **Signals:** [s1/collocation/object] "the long-standing hypothesis" (H1); [s2/discourse_relation/result] "forcing the research team to revise their entire model" (H2)
- **Hints:** H1: Fiilin nesnesi uzun süredir kabul gören bir hipotezdir; bu hipotez üzerinde yapılan işlemin sonraki sonuca etkisini inceleyin. | H2: Cümlenin sonundaki 'revise their entire model' ifadesi, eski hipotezin geçersiz kaldığını gösterir. | H3 (elim `b`): Modelin yeniden düzenlenmesi gerektiyse, hipotezin yanlış olduğu anlamı çıkar.
- **Fit Explanation:** Hipotezin yanlış olduğunu göstermek, modelin revize edilmesine yol açtığı için 'refuted' bu anlamda kullanılmıştır.

### wl-refute-v-disprove-tr1 (`transfer` · `economics`)
> Economists who study the labor market have repeatedly _____ the claim that minimum wage increases always lead to large job losses, using data from several regions.

- **a)** endorsed — _Endorse 'onaylamak, desteklemek' demektir; bağlam iddiaya karşı bir sonuç ifade eder._
- **b)** refuted **[CORRECT]** — _Doğru cevap. Ekonomistler iddianın yanlış olduğunu veriyle göstermiştir._
- **c)** echoed — _Yinelemek / aynı görüşü tekrarlamak anlamına gelir; farklı bölgelerden gelen verilerin iddiayı sorgulayan işleviyle çelişir._
- **d)** summarized — _Summarize 'özetlemek' anlamına gelir; veriler bir özet değil, bir karşı çıkış sunar._
- **e)** postulated — _Postulate 'ileri sürmek' demektir; bu bağlamda iddia zaten ortada olan bir şeydir, yeni bir öneri değildir._
- **Signals:** [s1/semantic_role/means] "using data from several regions" (H1); [s2/selectional_constraint/object] "the claim that minimum wage increases always lead to large job losses" (H2); [s3/semantic_polarity/absolute_qualifier] "always" (H2)
- **Hints:** H1: Cümlenin sonundaki çok bölgeli veri kullanımı ifadesine bakın; verilerin bu mutlak iddiaya karşı nasıl kullanıldığını değerlendirin. | H2: Nesnedeki 'always' gibi mutlak bir genelleme, ampirik verilerle sınandığında nasıl bir sonuca ulaşılır? | H3 (elim `a`): Veriler mutlak bir genellemeyi sınadığında ortaya çıkan sonuç, iddianın yanlış olduğudur.
- **Fit Explanation:** Veriler kesin bir genellemeyi yanlışladığı için 'refuted' en uygun fiildir. 'Endorsed' ise iddiayı destekleyen anlam taşıyarak bağlamla çelişir.

### wl-refute-v-disprove-ar1 (`active_recall`)
> Using newly recovered archival letters, the historian was able to _____ the long-standing claim that the treaty had been signed under military threat.
- **Meaning Cue (TR):** bir iddianın veya kuramın yanlış olduğunu kanıtla ortaya koymak
- **Accepted Variants:** `refute` · **Compiled Letter Hint:** `r _ _ _ _ e (6 harf)`
- **Explanation:** Tarihçi yeni arşiv mektuplarına dayanarak köklü bir iddianın yanlış olduğunu kanıtladığı için 'was able to' yapısından sonra 'refute' gelir.

- **wl-refute-v-disprove-m1 (collocation):** Hangi ifade 'bir iddiayı çürütmek' anlamında doğal bir akademik eşdizimdir? → a) refute a claim [✓] | b) refute an appointment — _'Refute' yalnızca iddia, argüman, kuram veya suçlama gibi doğrulanıp yanlışlanabilir önermelerle kullanılır; 'appointment' ile eşdizim kurmaz._
- **wl-refute-v-disprove-m2 (meaning_distinction):** 'Refute' ile 'dispute' arasındaki temel fark nedir? → a) Refute, kanıtla yanlışlığı göstermeyi; dispute ise sadece itiraz etmeyi ifade eder. [✓] | b) Refute, sadece tartışmaya katılmayı; dispute ise kanıt sunmayı ifade eder. — _'Refute' kanıtla yanlışlığı göstermeyi gerektirirken, 'dispute' yalnızca itiraz etmek ya da sorgulamak anlamına gelebilir._

## 4. `wl-concede-v-admit` — **concede** (verb · RECOVERED from writer-compare-5-haiku-v1)

- **Content Version:** `1.0.1` · **Hash:** `0659f43d15d245110d19415d278221e58ba04d1277fcf75c417e9ef1a6657025`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** to admit that something is true or valid after first denying or resisting it
- **Definition (TR):** kabullenmek, hak vermek
- **Polarity:** `contextual` · **Sense Key:** `admit_reluctantly`
- **Previous Hash:** `bebea68ef04acacc768d2204d89c8f2e3d1a0f87955ba737cd53a7f110eeaa96` · **Changed Exercises:** `wl-concede-v-admit-ch1`, `wl-concede-v-admit-ch2`, `wl-concede-v-admit-tr1`
- **Exact Surgical Changes:**
  - ch1: Replaced stem-echoed distractor 'insisted' with 'denied' and 'publicized' with 'predicted'; updated Hint 3 to eliminate 'denied'.
  - ch2: Replaced morphological distractor 'conceded' with distinct academic verb 'fabricate' (and 'publish' with 'conceal'); updated Hint 3 to eliminate 'dispute' semantically.
  - tr1: Rewrote completely in an independent domain ('public_policy') with a distinct NP-object frame ('had to _____ several procedural shortcomings') eliminating both the syntactic clone of ch2 and the domain overlap warning.

**Collocations:** `concede a point` (bir noktada hak vermek) · `concede defeat` (yenilgiyi kabul etmek) · `grudgingly concede` (isteksizce kabul etmek)

### wl-concede-v-admit-ch1 (`context_hunt` · `social_sciences`)
> For most of the seminar, the sociologist insisted that informal networks had no measurable effect on hiring, but when the audience presented the data from three city surveys, she finally _____ that her earlier claim had overlooked a significant pattern.

- **a)** denied — _Reddetmek anlamına gelir; veri sunulduktan sonra tutumun değişmesiyle çelişir._
- **b)** conceded **[CORRECT]** — _Doğru seçenek: Önceki direncin ardından kanıt karşısında isteksiz kabulü ifade eder._
- **c)** contested — _İtirazı sürdürmek anlamına gelir; cümledeki nihai tutum değişikliğiyle çelişir._
- **d)** suspected — _Şüphelenmek anlamına gelir; kişinin kendi önceki iddiasındaki eksikliği kabul etmesini karşılamaz._
- **e)** predicted — _Önceden tahmin etmek anlamına gelir; geçmişteki bir iddianın eksikliğini kabullenme bağlamına uymaz._
- **Signals:** [s1/discourse_relation/initial_position] "For most of the seminar, the sociologist insisted" (H1); [s2/contextual_meaning_evidence/contrastive_trigger] "but when the audience presented the data" (H2); [s3/syntactic_constraint/that_clause_complement] "that her earlier claim had overlooked a significant pattern" (H3)
- **Hints:** H1: Cümle 'but' ile bir karşıtlık kurar; boşluk, öncesindeki tutumun değiştiği yeri işaret eder. | H2: Yeni verinin sunulması, önceki iddiayı savunmaktan vazgeçme anlamına gelen bir fiil ister. | H3 (elim `a`): 'denied' reddetmeyi sürdürmek demektir; oysa yeni anket verileri karşısında önceki tutumdan geri adım atılıyor.
- **Fit Explanation:** Konuşmacı önce direnç göstermiş, kanıt karşısında ise iddiasındaki eksikliği nihayet kabul etmiştir. Bu, 'concede' fiilinin ilk reddin ardından gelen isteksiz kabul anlamıyla birebir örtüşür.

### wl-concede-v-admit-ch2 (`context_hunt` · `natural_sciences`)
> The physicists had argued for a decade that the anomaly was measurement error, but after the independent laboratory replicated the result under stricter controls, the research group was finally forced to _____ that the effect was real.

- **a)** dispute — _İtiraz etmek anlamına gelir; bağımsız doğrulama sonrası geri adım atma bağlamıyla çelişir._
- **b)** observe — _Gözlemlemek anlamına gelir; uzun süren direncin ardından gelen isteksiz kabulü ifade etmez._
- **c)** fabricate — _Uydurmak anlamına gelir; bağımsız laboratuvarın tekrarladığı gerçek bir etki bağlamıyla uyuşmaz._
- **d)** concede **[CORRECT]** — _Doğru seçenek: On yıllık itirazın ardından bağımsız doğrulama karşısında isteksiz kabulü verir._
- **e)** conceal — _Gizlemek anlamına gelir; 'was finally forced to' ifadesinin gösterdiği gerçekle yüzleşme anlamıyla çelişir._
- **Signals:** [s1/discourse_relation/prior_position] "had argued for a decade that the anomaly was measurement error" (H1); [s2/contextual_meaning_evidence/evidence_trigger] "after the independent laboratory replicated the result under stricter controls" (H2); [s3/syntactic_constraint/infinitive_frame] "was finally forced to" (H3)
- **Hints:** H1: Cümle, uzun süren bir savunmanın değişmesini anlatır; boşluk bu değişimin sonucunu verir. | H2: Bağımsız doğrulama, önceki görüşten vazgeçmeyi zorunlu kılar; bu da bir kabulü ifade eder. | H3 (elim `a`): Bağımsız laboratuvar sonucu tekrarladığı için araştırma grubu artık itiraz edemiyor ('dispute' elenir); isteksiz kabul bildiren fiili seçin.
- **Fit Explanation:** Araştırma grubu uzun süre itiraz etmiş, ancak bağımsız doğrulama karşısında etkinin gerçek olduğunu kabul etmek zorunda kalmıştır. Bu bağlamda 'concede' hem isteksiz kabulü hem de yapısal kalıbı karşılar.

### wl-concede-v-admit-wd1 (`word_detective` · `social_sciences`)
> After months of refusing to acknowledge the flaws in her model, the economist eventually conceded that the assumptions had been unrealistic.

- **a)** to admit something reluctantly after resisting it **[CORRECT]** — _Doğru cevap: önceki ret ve sonraki isteksiz kabulü doğru biçimde anlatır._
- **b)** to repeat a claim with greater force — _Bir iddiayı güçlendirerek tekrarlamak anlamına gelir; cümlede bir kabul yoktur._
- **c)** to publish a finding for public attention — _Bir bulguyu yayımlamak anlamına gelir; cümlenin mantığıyla uyuşmaz._
- **d)** to examine something closely and in detail — _Ayrıntılı inceleme anlamına gelir; burada bir teslimiyet yoktur._
- **e)** to predict an outcome based on evidence — _Kanıta dayalı tahmin yürütmek anlamına gelir; cümlede bir hata kabulü vurgulanır, tahmin değil._
- **Signals:** [s1/discourse_relation/prior_resistance] "After months of refusing to acknowledge the flaws" (H1); [s2/contextual_meaning_evidence/reluctant_admission] "eventually conceded that the assumptions had been unrealistic" (H2)
- **Hints:** H1: Cümlenin başındaki uzun süreli ret, sonucun bir değişim olduğunu gösterir. | H2: Kabul edilen şey bir hatadır ve bu kabul isteksizce gelmiştir. | H3 (elim `d`): Cümle bir incelemeyi değil, bir teslimiyeti anlatır.
- **Fit Explanation:** Ekonomist uzun süre hataları kabul etmemiş, sonunda varsayımların gerçekçi olmadığını kabul etmiştir. Bu, 'concede' fiilinin isteksiz kabul anlamıyla örtüşür.

### wl-concede-v-admit-tr1 (`transfer` · `public_policy`)
> Although the municipal council defended its zoning plan throughout the public hearing, its legal counsel had to _____ several procedural shortcomings once the auditor's report became public.

- **a)** impose — _Dayatmak / yürürlüğe koymak anlamına gelir; denetim raporunda ortaya çıkan eksiklikler dayatılmaz._
- **b)** prolong — _Uzatmak anlamına gelir; hukuk danışmanının usul eksikliklerini kabul etmesini ifade etmez._
- **c)** concede **[CORRECT]** — _Doğru seçenek: Savunmanın ardından denetim raporuyla ortaya çıkan eksiklikleri isteksizce kabullenmeyi anlatır._
- **d)** endorse — _Onaylamak / desteklemek anlamına gelir; savunulan planın usul eksiklikleri desteklenmez._
- **e)** fabricate — _Uydurmak anlamına gelir; kamuoyuna açıklanan denetim raporundaki bulgular uydurulmuş değildir._
- **Signals:** [s1/discourse_relation/initial_defense] "Although the municipal council defended its zoning plan" (H1); [s2/contextual_meaning_evidence/external_pressure] "once the auditor's report became public" (H2); [s3/selectional_constraint/acknowledged_flaws] "several procedural shortcomings" (H2)
- **Hints:** H1: Cümle başındaki 'Although' zıtlığına dikkat edin: meclis başlangıçta planını savunuyor, ancak ardından tutum değişiyor. | H2: Denetçi raporunun yayımlanmasıyla hukuk danışmanı usul eksikliklerini kabullenmek zorunda kalıyor. | H3 (elim `d`): Danışman usul eksikliklerini desteklemiyor ('endorse' elenir); savunma sonrası isteksiz kabul bildiren fiili seçin.
- **Fit Explanation:** Belediye meclisi planı savunmasına karşın denetim raporu yayımlanınca hukuk danışmanı usul eksikliklerini kabullenmek zorunda kalmıştır; 'concede' bu anlamı tam karşılar.

### wl-concede-v-admit-ar1 (`active_recall`)
> Faced with the new fossil evidence, the paleontologist had no choice but to _____ that her original dating method was inaccurate.
- **Meaning Cue (TR):** Bir iddiayı ilk önce savunduktan sonra, kanıt karşısında isteksizce kabul etmek
- **Accepted Variants:** `concede` · **Compiled Letter Hint:** `c _ _ _ _ _ e (7 harf)`
- **Explanation:** Kanıt karşısında bir iddianın yanlışlığını kabul etme durumu, 'concede' fiilinin isteksiz kabul anlamıyla örtüşür.

- **wl-concede-v-admit-m1 (collocation):** Hangi ifade 'yenilgiyi kabul etmek' anlamına gelir? → a) concede defeat [✓] | b) deny defeat — _'concede defeat' yenilgiyi kabul etmek anlamında sabit bir kalıptır; 'deny defeat' ise yenilgiyi reddetmek anlamına gelir._
- **wl-concede-v-admit-m2 (semantic_relation):** 'concede' fiilinin en ayırt edici özelliği hangisidir? → a) önceki bir direnç veya itirazın ardından gelen kabul [✓] | b) herhangi bir bilgiyi kendiliğinden paylaşma — _'concede' önce bir direnç gösterildikten sonra isteksiz kabulü ifade eder; kendiliğinden paylaşımı anlatmaz._

## 5. `wl-inhibit-v-restrain` — **inhibit** (verb · RECOVERED from writer-compare-5-haiku-v1)

- **Content Version:** `1.0.1` · **Hash:** `632e3b8b65bdc335abc08c52ca05578acba98749ca2ce5fb2ed6df55559fcb11`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** to hinder, restrain, or prevent a biological, chemical, or social process
- **Definition (TR):** baskılamak, engellemek
- **Polarity:** `negative` · **Sense Key:** `restrain_biological`
- **Previous Hash:** `5ffe13f5a84ca6fc4c43e1a44ddaef6ee5ce23e77078f2479a24c2842c784a26` · **Changed Exercises:** `wl-inhibit-v-restrain-tr1`, `wl-inhibit-v-restrain-ar1`, `wl-inhibit-v-restrain-m1`
- **Exact Surgical Changes:**
  - activeRecall: Restricted acceptedVariants from ['inhibit','inhibits','inhibited','inhibiting'] strictly to ['inhibit'] to match the 'was shown to _____' base-form frame.
  - tr1: Replaced scientifically counterintuitive fertilizer/algae context and overlapping 'natural_sciences' domain with an independent 'psychology' context ('constant public comparison can _____ creative risk-taking').
  - m1: Polished Turkish wording ('eşdizimlilik' -> 'eşdizim').

**Collocations:** `inhibit growth` (büyümeyi engellemek) · `inhibit an enzyme` (bir enzimi baskılamak) · `inhibit the release of` (salınımını engellemek)

### wl-inhibit-v-restrain-ch1 (`context_hunt` · `health_sciences`)
> Researchers found that the new antibiotic could _____ the replication of the bacteria, preventing the infection from spreading through the tissue.

- **a)** inhibit **[CORRECT]** — _Doğru seçenek. Bakteri üremesini durdurma bağlamına tam uyar._
- **b)** accelerate — _Hızlandırmak anlamı taşır; enfeksiyonun yayılmasını engelleyen bir etkiyle çelişir._
- **c)** distribute — _Dağıtmak anlamındadır; üremeyi durdurma eylemi ile bağdaşmaz._
- **d)** exhibit — _Sergilemek anlamındadır; biyolojik bir süreci etkilemez._
- **e)** transmit — _İletmek anlamındadır; enfeksiyonun yayılmasını ima eder, engellemeyi değil._
- **Signals:** [s1/semantic_polarity/result_clause] "preventing the infection from spreading" (H2); [s2/collocation/object_of_blank] "the replication of the bacteria" (H2)
- **Hints:** H1: Boşluktan sonraki ifade bir biyolojik süreci gösterir ve sonuç cümlesi bu sürecin durdurulduğunu belirtir. | H2: Fiilin nesnesi bakterinin üremesidir ve cümlenin sonucu enfeksiyonun yayılmasının önlenmesidir; bu, süreci durdurma anlamına işaret eder. | H3 (elim `b`): Üremeyi hızlandıran ya da yayan bir fiil bu bağlama uymaz; sürecin durdurulması gerekir.
- **Fit Explanation:** Bakterinin üremesini durdurarak enfeksiyonun yayılmasını önleyen bir antibiyotik etkisi, 'inhibit' fiilinin 'biyolojik bir süreci baskılamak' anlamıyla tam örtüşür.

### wl-inhibit-v-restrain-ch2 (`context_hunt` · `natural_sciences`)
> In the laboratory experiment, the high concentration of the chemical was observed to _____ the activity of the enzyme, slowing down the entire metabolic pathway.

- **a)** enhance — _Artırmak anlamındadır; enzim aktivitesini yavaşlatan bir etkiyle çelişir._
- **b)** measure — _Ölçmek anlamındadır; enzim aktivitesini etkileyen bir eylem değildir._
- **c)** inhibit **[CORRECT]** — _Doğru seçenek. Enzim aktivitesini yavaşlatan bir kimyasal etkiyi tam olarak karşılar._
- **d)** isolate — _Ayırmak anlamındadır; enzim aktivitesini değiştirmeyi ima etmez._
- **e)** store — _Depolamak anlamındadır; metabolik bir süreci etkilemez._
- **Signals:** [s1/semantic_polarity/result_clause] "slowing down the entire metabolic pathway" (H2); [s2/selectional_constraint/object_of_blank] "the activity of the enzyme" (H2)
- **Hints:** H1: Cümlenin ikinci yarısı, boşluktaki eylemin bir sonucunu belirtir: metabolik yolun yavaşlaması. | H2: Nesne enzim aktivitesidir ve sonuç yavaşlamadır; bu nedenle fiil aktiviteyi azaltan bir etki taşımalıdır. | H3 (elim `a`): Enzim aktivitesini artıran bir fiil bu bağlamla çelişir, çünkü sonuç yavaşlamadır.
- **Fit Explanation:** Yüksek konsantrasyonun enzim aktivitesini azaltarak metabolik yolu yavaşlatması, 'inhibit' fiilinin biyolojik ya da kimyasal bir süreci baskılama anlamıyla örtüşür.

### wl-inhibit-v-restrain-wd1 (`word_detective` · `health_sciences`)
> The new drug was designed to inhibit the production of inflammatory proteins, thereby reducing swelling and pain in patients with chronic arthritis.

- **a)** to increase the speed of a process — _Bir süreci hızlandırmak anlamındadır; inhibit'in tersidir._
- **b)** to hinder or restrain a process **[CORRECT]** — _Doğru seçenek. Üretim sürecini engelleme ya da baskılama anlamını tam olarak karşılar._
- **c)** to transport a substance to a destination — _Bir maddeyi taşımak anlamındadır; üretimi engellemez._
- **d)** to measure the quantity of a material — _Miktarını ölçmek anlamındadır; süreci değiştirmez._
- **e)** to store a product for later use — _Ürünü saklamak anlamındadır; biyolojik bir süreçle ilgisi yoktur._
- **Signals:** [s1/semantic_role/result] "reducing swelling and pain" (H2)
- **Hints:** H1: Cümlenin sonuç kısmı, hedeflenen eylemin olumlu bir etki yarattığını gösterir. | H2: Protein üretiminin engellenmesi, şişlik ve ağrıyı azaltır; bu sonuç üretimi baskılayan bir eylemle tutarlıdır. | H3 (elim `a`): Bir sürecin hızlandırılması ya da artırılması bu etkiyle çelişir.
- **Fit Explanation:** İltihaplı protein üretiminin engellenmesiyle şişlik ve ağrının azalması, 'inhibit' fiilinin bir süreci baskılama anlamını doğrular.

### wl-inhibit-v-restrain-tr1 (`transfer` · `psychology`)
> Longitudinal classroom studies indicate that constant public comparison can _____ creative risk-taking among adolescent learners, leaving them hesitant to propose unconventional solutions.

- **a)** stimulate — _Uyarmak / teşvik etmek anlamına gelir; öğrencilerin çekingenleşmesi sonucuyla çelişir._
- **b)** document — _Belgelemek anlamına gelir; kamuoyu önünde kıyaslamanın psikolojik baskılama etkisini vermez._
- **c)** reward — _Ödüllendirmek anlamına gelir; yenilikçi çözüm önermekte tereddüt yaratma sonucuyla uyuşmaz._
- **d)** inhibit **[CORRECT]** — _Doğru seçenek: Sürekli kıyaslamanın yaratıcı risk alma davranışını baskılayıp sınırlamasını ifade eder._
- **e)** accelerate — _Hızlandırmak anlamına gelir; çekingenlik yaratan kısıtlayıcı etkiyle zıt yöndedir._
- **Signals:** [s1/discourse_relation/behavioral_consequence] "leaving them hesitant to propose unconventional solutions" (H1); [s2/selectional_constraint/restrained_process] "creative risk-taking" (H2)
- **Hints:** H1: Cümlenin sonundaki 'leaving them hesitant' sonucuna dikkat edin; sürekli kıyaslamanın öğrenciler üzerinde nasıl bir etki bıraktığını düşünün. | H2: Öğrenciler alışılmadık çözümler önermekten çekiniyorsa boşluktaki fiil, yaratıcı risk almayı kısıtlayan bir etki bildirmelidir. | H3 (elim `a`): 'stimulate' süreci teşvik edip canlandırır ve tereddüt sonucuyla çelişir; davranışı baskılayan fiili seçin.
- **Fit Explanation:** Sürekli kıyaslamanın öğrencileri tereddüde itmesi, yaratıcı risk almayı kısıtlayıp baskıladığını gösterir; 'inhibit' bu anlamı tam karşılar.

### wl-inhibit-v-restrain-ar1 (`active_recall`)
> The compound was shown to _____ the activity of the cancer-causing enzyme, which limited the tumor's ability to spread.
- **Meaning Cue (TR):** bir süreci ya da enzimi baskılamak, engellemek
- **Accepted Variants:** `inhibit` · **Compiled Letter Hint:** `i _ _ _ _ _ t (7 harf)`
- **Explanation:** Bileşiğin enzim aktivitesini azaltarak tümörün yayılma yeteneğini sınırlaması, 'inhibit' fiilinin biyolojik bir süreci baskılama anlamını gösterir.

- **wl-inhibit-v-restrain-m1 (collocation):** Hangi ifade 'büyümeyi engellemek / baskılamak' anlamında doğal bir akademik eşdizim oluşturur? → a) inhibit the growth [✓] | b) accelerate the growth — _'Inhibit the growth' büyümeyi engellemek anlamında yaygın bir akademik eşdizimdir; 'accelerate' ise büyümeyi hızlandırır._
- **wl-inhibit-v-restrain-m2 (meaning_distinction):** Hangi seçenek 'inhibit' ile 'suppress' arasındaki ince anlam farkını en iyi yansıtır? → a) Inhibit genellikle belirli bir süreci yavaşlatmayı, suppress ise daha geniş ya da daha güçlü bir baskılamayı ifade eder. [✓] | b) Inhibit ve suppress tamamen aynı anlama gelir ve birbirinin yerine her bağlamda kullanılabilir. — _Her iki fiil de baskılama anlamı taşır, ancak 'inhibit' belirli biyolojik ya da kimyasal süreçlere, 'suppress' ise daha geniş bir etkiye daha sık işaret eder._

## 6. `wl-stringent-adj-strict` — **stringent** (adjective · RECOVERED from writer-compare-5-haiku-v1)

- **Content Version:** `1.0.1` · **Hash:** `3b13cf13a9bdd214337ad7a99fa26205aef4392f715ae67af02a99a050f809f6`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** strict, precise, and exacting regarding regulations or standards
- **Definition (TR):** sıkı, katı (kural/standart)
- **Polarity:** `contextual` · **Sense Key:** `strict_and_exacting`
- **Previous Hash:** `7a7c3fa5570d9bcd1ff437b72a621f1a21e119ff36ffebcaadc5917f91c8a0ed` · **Changed Exercises:** `wl-stringent-adj-strict-ch1`, `wl-stringent-adj-strict-ch2`, `wl-stringent-adj-strict-wd1`, `wl-stringent-adj-strict-tr1`, `wl-stringent-adj-strict-ar1`, `wl-stringent-adj-strict-m1`
- **Exact Surgical Changes:**
  - wd1: Removed target-word leak from Level-1 hint ('Stringent' removed) and narrowed signal s1 span to 'quality controls'.
  - tr1: Removed Turkish definition-fragment leak ('kural') from Level-1 hint and moved domain from overlapping 'social_sciences' to 'urban_planning'.
  - ch1, ch2, activeRecall: Refined signal spans so none highlight the '_____' blank marker itself.
  - m1: Replaced cartoonish 'stringent weather' with realistic selectional contrast 'stringent landscape'.

**Collocations:** `stringent regulations` (sıkı düzenlemeler) · `stringent criteria` (katı ölçütler) · `stringent standards` (sıkı standartlar)

### wl-stringent-adj-strict-ch1 (`context_hunt` · `social_sciences`)
> After several corruption scandals, the parliament passed a law imposing _____ rules on how political parties may accept private donations.

- **a)** lenient — _Hoşgörülü anlamına gelir; yasa koyucunun sıkı kurallar getirme bağlamıyla çelişir._
- **b)** stringent **[CORRECT]** — _Doğru seçenek: skandallar sonrası sıkı yasal düzenleme anlamını taşır._
- **c)** ambiguous — _Belirsiz anlamına gelir; kuralların kesinliğini değil, açıklığının eksikliğini anlatır._
- **d)** tentative — _Geçici, deneysel anlamına gelir; kalıcı yasal yükümlülük bağlamına uymaz._
- **e)** negligible — _İhmal edilebilir anlamına gelir; düzenlemenin gücüyle ilgili değildir._
- **Signals:** [s1/discourse_relation/causal_trigger] "After several corruption scandals" (H1); [s2/selectional_constraint/modified_noun] "rules on how political parties may accept private donations" (H2)
- **Hints:** H1: Cümlenin başındaki 'After' ile başlayan zaman ifadesi, yasanın bir olayın sonucunda çıktığını gösterir; boşluğa gelecek sıfat bu nedensel ilişkiye uygun olmalıdır. | H2: 'Rules' ile kullanılan sıfat, kuralların ne kadar katı ve kesin olduğunu belirtmelidir; yolsuzluğu önlemeye yönelik bir bağlam bunu destekler. | H3 (elim `a`): Yolsuzluk sonrası çıkarılan yasa, kuralları gevşetmek değil sıkılaştırmak için yapılır; bu nedenle gevşek anlamlı seçenek elenmelidir.
- **Fit Explanation:** Yolsuzluk skandallarının ardından çıkarılan yasa, parti bağışlarına ilişkin katı ve kesin kurallar getirir; 'stringent' bu anlamı tam olarak karşılar.

### wl-stringent-adj-strict-ch2 (`context_hunt` · `health_sciences`)
> Before a new vaccine can be licensed, regulators require that its safety data meet _____ criteria, with no exceptions for trial participants.

- **a)** tolerable — _Katlanılabilir anlamına gelir; kabul edilebilirlik düzeyini ifade eder, ama ölçütün katılığını değil._
- **b)** stringent **[CORRECT]** — _Doğru seçenek: istisnasız, katı güvenlik ölçütleri anlamını taşır._
- **c)** approximate — _Yaklaşık anlamına gelir; kesin ölçütlerle çelişir._
- **d)** provisional — _Geçici anlamına gelir; 'no exceptions' ifadesinin vurguladığı kalıcı kesinlikle uyuşmaz._
- **e)** accidental — _Tesadüfi anlamına gelir; ölçütlerin planlı niteliğiyle ilgisizdir._
- **Signals:** [s1/syntactic_constraint/adjective_before_noun] "criteria, with no exceptions" (H1); [s2/discourse_relation/strictness_marker] "with no exceptions" (H2); [s3/collocation/requirement_context] "safety data meet" (H3)
- **Hints:** H1: Boşluk 'criteria' isminden önce gelen bir sıfat konumundadır; cümlenin yapısı bu sıfatın ölçütün niteliğini belirtmesini gerektirir. | H2: 'With no exceptions' ifadesi, ölçütlerin esnemeyen ve sıkı olduğunu gösterir; bu bağlama uygun sıfatı seçmelisiniz. | H3 (elim `c`): İlaç onayı bağlamında istisnasız uygulanan güvenlik ölçütleri anlatılıyor; geçici ya da yaklaşık anlamlı seçenekler bu katılığa uymaz.
- **Fit Explanation:** Aşı güvenlik verilerinin istisnasız biçimde karşılaması gereken ölçütler, 'stringent' sıfatıyla tanımlanır.

### wl-stringent-adj-strict-wd1 (`word_detective` · `natural_sciences`)
> The laboratory applied stringent quality controls to every batch of reagents before releasing them for research use.

- **a)** relaxed and flexible — _Gevşek ve esnek anlamına gelir; sıkı kontrolün tersidir._
- **b)** strict and exacting **[CORRECT]** — _Doğru seçenek: kalite kontrollerinin katı ve titiz olduğunu anlatır._
- **c)** expensive and rare — _Pahalı ve nadir anlamına gelir; kontrolün katılığıyla ilgisizdir._
- **d)** hurried and brief — _Aceleci ve kısa anlamına gelir; titizlik ifadesiyle çelişir._
- **e)** visible and obvious — _Görünür ve belli anlamına gelir; kontrolün niteliğini değil görünürlüğünü anlatır._
- **Signals:** [s1/collocation/modified_noun_phrase] "quality controls" (H1); [s2/contextual_meaning_evidence/procedural_gate] "before releasing them" (H2)
- **Hints:** H1: Vurgulanan sıfat 'quality controls' tamlamasını niteliyor; her reaktif partisinin kullanıma verilmeden önce geçtiği aşamaya odaklanın. | H2: Ürünler araştırmada kullanılmadan önce kontrol ediliyor; bu, kontrollerin ciddi ve titiz olduğunu gösterir. | H3 (elim `a`): Kontrollerin serbest bırakma öncesi uygulanması, gevşek ya da geçici bir yaklaşımı dışlar.
- **Fit Explanation:** Her kimyasal partisinin araştırmaya verilmeden önce titizlikle kontrol edilmesi, 'stringent'in katı ve kesin anlamını doğrular.

### wl-stringent-adj-strict-tr1 (`transfer` · `urban_planning`)
> Because the city council wanted to protect its historic district, it adopted _____ zoning requirements that forbid any new construction exceeding three floors.

- **a)** stringent **[CORRECT]** — _Doğru seçenek: tarihi bölgeyi korumak için katı imar gereklilikleri anlamını taşır._
- **b)** hazardous — _Tehlikeli anlamına gelir; imar kurallarının niteliğini değil riskini anlatır._
- **c)** neutral — _Tarafsız anlamına gelir; koruma amacıyla uyumsuzdur._
- **d)** arbitrary — _Keyfi anlamına gelir; koruma gerekçesiyle açıklanan kurallarla çelişir._
- **e)** adjacent — _Bitişik anlamına gelir; kuralların katılığını değil konumunu ifade eder._
- **Signals:** [s1/discourse_relation/purpose_clause] "Because the city council wanted to protect" (H1); [s2/selectional_constraint/restrictive_effect] "forbid any new construction" (H2)
- **Hints:** H1: Cümle başındaki 'Because ... wanted to protect' amacı ile yükseklik sınırı getiren imar düzenlemesi arasındaki ilişkiyi inceleyin. | H2: Yeni inşaatın kesin biçimde yasaklanması, imar kurallarının esnemeyen ve katı olduğunu gösterir. | H3 (elim `d`): Koruma amacıyla getirilen imar yasağı, keyfi ya da tarafsız kurallarla değil, sıkı ve kesin düzenlemelerle açıklanır.
- **Fit Explanation:** Tarihi bölgeyi korumak için yeni inşaata getirilen kesin yasak, imar gerekliliklerinin 'stringent' olduğunu gösterir.

### wl-stringent-adj-strict-ar1 (`active_recall`)
> The hospital's new infection control protocols are so _____ that staff must change gloves between every patient visit.
- **Meaning Cue (TR):** sıkı, katı (kural/standart)
- **Accepted Variants:** `stringent` · **Compiled Letter Hint:** `s _ _ _ _ _ _ _ t (9 harf)`
- **Explanation:** Eldivenlerin her hasta ziyaretinde değiştirilmesi zorunluluğu, protokollerin 'stringent' olduğunu gösterir.

- **wl-stringent-adj-strict-m1 (collocation):** Hangisi 'stringent' sıfatıyla doğal bir akademik eşdizim oluşturur? → a) stringent regulations [✓] | b) stringent landscape — _'Stringent' düzenleme, ölçüt veya güvenlik standardı gibi bağlayıcı yapılarla eşdizim kurar; 'landscape' ile kullanılmaz._
- **wl-stringent-adj-strict-m2 (semantic_relation):** 'Stringent' ile hangisi karşıt anlamlıdır? → a) lenient [✓] | b) rigorous — _'Lenient' hoşgörülü ve esnek anlamına gelerek 'stringent'in tam karşıtıdır; 'rigorous' ise yakın anlamlıdır._

## 7. `wl-validate-v-confirm` — **validate** (verb · NEWLY AUTHORED)

- **Content Version:** `1.0.0` · **Hash:** `bf98b6aaeaee9558f34090be561a6a2acb9e57178778a541658b345093761e37`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** to check or prove the validity, accuracy, or reliability of a method, model, or finding
- **Definition (TR):** geçerliliğini doğrulamak, kanıtlamak
- **Polarity:** `positive` · **Sense Key:** `confirm_accuracy`

**Collocations:** `validate a model` (bir modelin geçerliliğini doğrulamak) · `validate a diagnostic test` (bir tanı testinin doğruluğunu kanıtlamak) · `empirically validate` (deneysel olarak geçerliliğini doğrulamak) · `validate an assumption` (bir varsayımın geçerliliğini doğrulamak)

### wl-validate-v-confirm-ch1 (`context_hunt` · `health_sciences`)
> Before clinics could adopt the rapid blood assay for routine screening, independent researchers had to _____ its diagnostic accuracy against standard tissue biopsies.

- **a)** disrupt — _Sekteye uğratmak anlamına gelir; yeni bir tanı testinin klinik onay öncesi sınanmasıyla çelişir._
- **b)** postpone — _Ertelemek anlamına gelir; 'against standard tissue biopsies' karşılaştırmasıyla anlamca uyuşmaz._
- **c)** validate **[CORRECT]** — _Doğru seçenek: Hızlı kan testinin tanısal doğruluğunu standart biyopsi sonuçlarıyla karşılaştırıp geçerliliğini kanıtlamayı ifade eder._
- **d)** exaggerate — _Abartmak anlamına gelir; bağımsız araştırmacıların bilimsel doğrulama göreviyle ters düşer._
- **e)** conceal — _Gizlemek anlamına gelir; standart biyopsilerle karşılaştırmalı doğrulama süreciyle uyuşmaz._
- **Signals:** [s1/discourse_relation/precondition_clause] "Before clinics could adopt the rapid blood assay" (H1); [s2/collocation/evaluated_property] "its diagnostic accuracy" (H2); [s3/contextual_meaning_evidence/reference_benchmark] "against standard tissue biopsies" (H2)
- **Hints:** H1: Cümle başındaki 'Before clinics could adopt' ön koşuluna dikkat edin: rutin kullanım öncesinde yeni bir testten ne beklenir? | H2: Testin tanısal doğruluğu standart biyopsilerle kıyaslanıyor; boşluk bu yöntemin güvenilirliğini resmen teyit eden fiili ister. | H3 (elim `d`): 'exaggerate' abartmak demektir ve bağımsız bilimsel değerlendirme ile bağdaşmaz; geçerliliği sınayıp kanıtlayan fiili seçin.
- **Fit Explanation:** Yeni bir kan testinin rutin taramaya girmeden önce standart biyopsilerle karşılaştırılarak tanısal doğruluğunun kanıtlanması 'validate' fiiliyle ifade edilir.

### wl-validate-v-confirm-ch2 (`context_hunt` · `technology_engineering`)
> To ensure that the storm-surge simulation performed reliably under extreme conditions, coastal engineers _____ its forecasts using thirty years of historical tide-gauge records.

- **a)** abandoned — _Terk etmek anlamına gelir; simülasyonun güvenilir çalışmasını sağlama amacıyla çelişir._
- **b)** validated **[CORRECT]** — _Doğru seçenek: Simülasyon tahminlerinin güvenilirliğini 30 yıllık gelgit kayıtlarıyla sınayıp doğruladıklarını anlatır._
- **c)** obstructed — _Engellemek anlamına gelir; mühendislerin modelin performansını güvenceye alma hedefiyle uyuşmaz._
- **d)** discarded — _Elden çıkarmak / atmak anlamına gelir; tarihsel kayıtlarla güvenilirlik denetimi yapılmasıyla çelişir._
- **e)** overlooked — _Gözden kaçırmak anlamına gelir; 30 yıllık kayıtlarla yapılan kapsamlı güvenilirlik sınamasıyla çelişir._
- **Signals:** [s1/discourse_relation/purpose_clause] "To ensure that the storm-surge simulation performed reliably" (H1); [s2/contextual_meaning_evidence/empirical_benchmark] "using thirty years of historical tide-gauge records" (H2)
- **Hints:** H1: Cümlenin başındaki 'To ensure that ... performed reliably' amaç ifadesini inceleyin; mühendisler hangi adımı atıyor? | H2: Otuz yıllık geçmiş kayıtlar, simülasyon tahminlerinin gerçek verilere ne kadar uyduğunu sınamak için kullanılıyor. | H3 (elim `a`): 'abandoned' modeli bırakmak anlamına gelir ve güvenilirlik güvencesi amacıyla çelişir; ölçüm verisiyle doğrulama bildiren fiili seçin.
- **Fit Explanation:** Kıyı mühendisleri fırtına dalgası simülasyonunun güvenilirliğini otuz yıllık gerçek kayıtlarla karşılaştırarak kanıtladığı için 'validated' doğru seçenektir.

### wl-validate-v-confirm-wd1 (`word_detective` · `social_sciences`)
> Psychologists validated the anxiety questionnaire across four multilingual student cohorts to demonstrate that every item measured the same underlying construct.

- **a)** to shorten a survey by removing difficult questions — _Soruları azaltarak anketi kısaltmak anlamına gelir; dört grupta ölçüm tutarlılığını göstermeyi karşılamaz._
- **b)** to translate a questionnaire into foreign languages — _Yalnızca çeviri yapmayı anlatır; maddelerin aynı yapıyı ölçtüğünü kanıtlamayı kapsamaz._
- **c)** to distribute a form to collect raw responses — _Ham yanıt toplamak için form dağıtmak anlamına gelir; ölçüm geçerliliğini kanıtlamaz._
- **d)** to establish the accuracy and reliability of an instrument **[CORRECT]** — _Doğru seçenek: Bir ölçüm aracının doğruluğunu ve güvenilirliğini kanıtlamak anlamını tam karşılar._
- **e)** to criticize a scoring rubric for containing bias — _Puanlama ölçeğini yanlılık gerekçesiyle eleştirmek demektir; cümledeki olumlu kanıtlama amacıyla çelişir._
- **Signals:** [s1/discourse_relation/validation_goal] "to demonstrate that every item measured the same underlying construct" (H1); [s2/collocation/evaluated_instrument] "the anxiety questionnaire" (H2)
- **Hints:** H1: Cümlenin ikinci yarısındaki 'to demonstrate that...' ifadesine odaklanın; psikologların ölçek hakkında neyi göstermek istediğine bakın. | H2: Farklı dillerdeki dört öğrenci grubunda aynı yapıyı ölçtüğünü göstermek, aracın ölçüm güvenilirliğini ortaya koymaktır. | H3 (elim `e`): Cümle anketi eleştirmekten ('criticize') değil, ölçüm gücünü ortaya koymaktan söz eder.
- **Fit Explanation:** Psikologlar, kaygı anketinin dört farklı grupta aynı yapıyı güvenilir biçimde ölçtüğünü ortaya koyduğu için 'validated' burada ölçüm aracının doğruluğunu ve güvenilirliğini kanıtlamak anlamındadır.

### wl-validate-v-confirm-tr1 (`transfer` · `archaeology`)
> Radiocarbon dates obtained from burnt wooden beams can be _____ independently by matching their growth rings against regional bristlecone pine chronologies.

- **a)** concealed — _Gizlemek anlamına gelir; ağaç halkalarıyla bağımsız karşılaştırma yapma amacıyla çelişir._
- **b)** postponed — _Ertelemek anlamına gelir; radyokarbon tarihlerinin kronolojiyle eşleştirilmesini ifade etmez._
- **c)** distorted — _Çarpıtmak anlamına gelir; bağımsız kronoloji eşleştirmesi tarihleri çarpıtmak değil sınamak için yapılır._
- **d)** ignored — _Yok saymak anlamına gelir; büyüme halkalarıyla eşleştirme tarihleri yok saymaz, doğrular._
- **e)** validated **[CORRECT]** — _Doğru seçenek: Radyokarbon tarihlerinin ağaç halkası kronolojisiyle bağımsız biçimde doğrulanabileceğini anlatır._
- **Signals:** [s1/contextual_meaning_evidence/cross_check_method] "by matching their growth rings against regional bristlecone pine chronologies" (H1); [s2/selectional_constraint/tested_measurement] "Radiocarbon dates" (H2)
- **Hints:** H1: 'by matching their growth rings against...' yöntemiyle yanmış ahşap kirişlerden elde edilen tarihler üzerinde nasıl bir işlem yapıldığına bakın. | H2: İki bağımsız tarihlendirme yöntemini eşleştirmek, elde edilen bilimsel ölçümlerin güvenilirliğini ortaya koymaya yarar. | H3 (elim `c`): 'distorted' veriyi çarpıtmak demektir ve bağımsız kronoloji kontrolüyle çelişir; doğruluğu teyit eden fiili seçin.
- **Fit Explanation:** Radyokarbon ölçümlerinin ağaç halkası kronolojisiyle eşleştirilerek bağımsız biçimde doğrulanabilmesi, edilgen yapıda 'validated' fiiliyle ifade edilir.

### wl-validate-v-confirm-ar1 (`active_recall`)
> Before publishing the new climate index, the research team used satellite temperature records to _____ its accuracy across arid regions.
- **Meaning Cue (TR):** bir yöntem, ölçüm veya modelin geçerliliğini ve doğruluğunu kanıtlamak
- **Accepted Variants:** `validate` · **Compiled Letter Hint:** `v _ _ _ _ _ _ e (8 harf)`
- **Explanation:** Yeni iklim endeksinin doğruluğunu uydu verileriyle kanıtlamak anlamında 'to' yapısından sonra 'validate' kullanılır.

- **wl-validate-v-confirm-m1 (collocation):** Hangi ifade 'validate' fiiliyle doğal bir akademik eşdizim oluşturur? → a) validate a diagnostic method [✓] | b) validate a rainfall season — _'Validate' yöntem, model, test veya varsayım gibi geçerliliği sınanabilir yapılarla kullanılır; 'rainfall season' ile eşdizim kurmaz._
- **wl-validate-v-confirm-m2 (meaning_distinction):** 'Validate' ile 'invalidate' arasındaki ilişki nedir? → a) Validate bir yöntemin geçerliliğini kanıtlar; invalidate ise onu geçersiz kılar. [✓] | b) Her iki fiil de bir araştırmanın doğruluğunu desteklemek için eş anlamlı kullanılır. — _'in-' olumsuzluk ön ekiyle türeyen 'invalidate', 'validate' fiilinin tam karşıtıdır ve geçersiz kılmak anlamına gelir._

## 8. `wl-contend-v-assert` — **contend** (verb · NEWLY AUTHORED)

- **Content Version:** `1.0.0` · **Hash:** `422e80a505ee82a2d86ae4afa9b261f256a83e7c449828d51aa9370265e4d8e0`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** to assert or argue a position firmly in an academic, legal, or public debate
- **Definition (TR):** ileri sürmek, savunmak (görüş/tez)
- **Polarity:** `neutral` · **Sense Key:** `assert_in_argument`

**Collocations:** `contend that` (… olduğunu ileri sürmek) · `critics contend` (eleştirmenler … ileri sürer) · `historians contend` (tarihçiler … savunur)

### wl-contend-v-assert-ch1 (`context_hunt` · `economics`)
> Challenging the view that investor demand alone drives urban rents, several housing economists _____ that decades of restrictive land-use rules explain most of the increase.

- **a)** contend **[CORRECT]** — _Doğru seçenek: Ekonomistlerin mevcut görüşe karşı alternatif bir tez ileri sürdüğünü ifade eder._
- **b)** deny — _Reddetmek anlamına gelir; 'Challenging the view...' ifadesiyle desteklenen yeni açıklamayı reddetmek mantıken çelişir._
- **c)** regret — _Pişmanlık / üzüntü duymak anlamına gelir; akademik bir ekonomik tez savunmasını ifade etmez._
- **d)** forget — _Unutmak anlamına gelir; araştırmacıların bilinçli olarak öne sürdüğü karşıt görüşle uyuşmaz._
- **e)** fear — _Endişe duymak anlamına gelir; geçmiş on yıllardaki kira artışına ilişkin bilimsel bir açıklama sunmaz._
- **Signals:** [s1/discourse_relation/competing_viewpoint] "Challenging the view that investor demand alone drives urban rents" (H1); [s2/syntactic_constraint/reported_thesis_clause] "that decades of restrictive land-use rules explain most of the increase" (H2)
- **Hints:** H1: 'Challenging the view...' ifadesine dikkat edin: ekonomistler yaygın bir açıklamaya karşı alternatif bir yorum sunuyor. | H2: Boşluktan hemen sonra 'that' ile başlayan tam bir tez cümlesi geliyor; bu konuma görüş bildiren bir fiil gelmelidir. | H3 (elim `b`): 'deny' bir açıklamayı reddetmek demektir; oysa ekonomistler kısıtlayıcı imar kurallarının etkisini ortaya koyuyor.
- **Fit Explanation:** Konut ekonomistleri, politika yapıcıların açıklamasına karşılık farklı bir ekonomik tezi kararlılıkla ortaya koyduğu için 'contend' doğru seçenektir.

### wl-contend-v-assert-ch2 (`context_hunt` · `history`)
> Drawing on medieval port ledgers, the economic historian _____ that merchant guilds reduced transaction risks long before centralized commercial courts emerged.

- **a)** doubted — _Şüphe duymak anlamına gelir; liman defterlerine dayanarak olumlu bir tarihsel tez sunma bağlamıyla çelişir._
- **b)** feared — _Korkmak / endişe duymak anlamına gelir; Orta Çağ ticaret loncalarına dair tarihsel analize uymaz._
- **c)** forgot — _Unutmak anlamına gelir; arşiv kayıtlarına dayanarak yorum geliştirme süreciyle bağdaşmaz._
- **d)** contended **[CORRECT]** — _Doğru seçenek: Tarihçinin liman defterlerine dayanarak bir tezi savunduğunu ifade eder._
- **e)** regretted — _Üzülmek / pişman olmak anlamına gelir; bilimsel bir tarih tezi sunma bağlamıyla ilgisizdir._
- **Signals:** [s1/semantic_role/evidentiary_basis] "Drawing on medieval port ledgers" (H1); [s2/syntactic_constraint/reported_thesis_clause] "that merchant guilds reduced transaction risks" (H2)
- **Hints:** H1: Cümle başındaki 'Drawing on medieval port ledgers' ifadesine bakın; tarihçi bu kayıtlara dayanarak ne yapıyor? | H2: Boşluktan sonra 'that' ile bağlanan tarihsel bir yorum yer alıyor; bu konuma akademik bir tezi aktaran fiil gerekir. | H3 (elim `a`): 'doubted' şüphe duymak demektir; oysa tarihçi arşiv defterlerine dayanarak bir yorum ortaya koyuyor.
- **Fit Explanation:** Tarihçi liman defterlerine dayanarak loncaların işlem riskini azalttığı tezini ortaya koyduğundan 'contended' doğru seçenektir.

### wl-contend-v-assert-wd1 (`word_detective` · `bioethics`)
> Legal scholars contend that automated triage software should undergo public safety audits before hospitals rely on its risk scores.

- **a)** to delay a regulatory review indefinitely — _Denetimi süresiz ertelemek anlamına gelir; cümlede güvenlik denetimi talep eden bir görüş vardır._
- **b)** to argue or assert a viewpoint in a debate **[CORRECT]** — _Doğru seçenek: Bir tartışmada belirli bir görüşü savunmak veya ortaya koymak anlamını karşılar._
- **c)** to program an algorithm for clinical use — _Yazılım geliştirmek demektir; hukuk bilimcilerin tartışma tutumunu ifade etmez._
- **d)** to accept an opposing claim reluctantly — _Bu 'concede' fiilinin anlamıdır; cümlede karşıt görüşe boyun eğme yoktur._
- **e)** to inspect hospital equipment physically — _Tıbbi cihazı fiziksel olarak incelemek anlamına gelir; 'that' yan cümlesiyle fikir bildirmeyi karşılamaz._
- **Signals:** [s1/semantic_role/arguing_agent] "Legal scholars" (H1); [s2/syntactic_constraint/normative_claim] "should undergo public safety audits" (H2)
- **Hints:** H1: Özne olan 'Legal scholars' ve devamındaki 'that ... should undergo' öneri yapısına dikkat edin. | H2: Hukuk bilimciler yazılımların güvenlik denetiminden geçmesi gerektiğine dair bir tutum bildiriyor. | H3 (elim `c`): Cümlede yazılım programlamak ('program an algorithm') değil, bir ilkeyi tartışmada savunmak anlatılır.
- **Fit Explanation:** Hukuk bilimciler otomatik triyaj yazılımlarının kamusal güvenlik denetiminden geçmesi gerektiğini tartışmada ortaya koyduğu için 'contend' bu anlamda kullanılmıştır.

### wl-contend-v-assert-tr1 (`transfer` · `environmental_policy`)
> Despite skepticism from port developers, coastal ecologists continue to _____ that restored salt marshes absorb moderate storm surges more cost-effectively than concrete seawalls.

- **a)** doubt — _Şüphe etmek anlamına gelir; liman geliştiricilerinin şüpheciliğine karşın ekolojistlerin kendi tezlerini sürdürmesiyle çelişir._
- **b)** deny — _Reddetmek anlamına gelir; ekolojistlerin savunduğu doğa temelli çözümle ters düşer._
- **c)** pretend — _Öyleymiş gibi yapmak anlamına gelir; bilimsel bir ekoloji tartışmasındaki kararlı tutumu karşılamaz._
- **d)** regret — _Pişmanlık duymak anlamına gelir; tuz bataklıklarının maliyet etkinliğini savunma bağlamına uymaz._
- **e)** contend **[CORRECT]** — _Doğru seçenek: Şüpheciliğe karşın ekolojistlerin kendi tezlerini kararlılıkla sürdürdüğünü ifade eder._
- **Signals:** [s1/discourse_relation/opposition_frame] "Despite skepticism from port developers" (H1); [s2/syntactic_constraint/argued_proposition] "that restored salt marshes absorb moderate storm surges" (H2)
- **Hints:** H1: Cümle başındaki 'Despite skepticism' ifadesine odaklanın; ekolojistler şüpheciliğe karşın tutumlarını nasıl sürdürüyor? | H2: 'continue to _____ that ...' yapısı, şüpheciliğe rağmen bir tezi ortaya koymaya devam etmeyi anlatır. | H3 (elim `b`): 'deny' reddetmek demektir ve şüpheciliğe karşın sürdürülen bilimsel pozisyonla çelişir.
- **Fit Explanation:** Liman geliştiricilerinin şüpheciliğine karşın kıyı ekolojistleri tuz bataklıklarının daha verimli olduğu tezini sürdürdüğü için 'contend' doğru seçenektir.

### wl-contend-v-assert-ar1 (`active_recall`)
> In her latest monograph, the historian continues to _____ that regional grain markets stabilized far earlier than tax records alone imply.
- **Meaning Cue (TR):** akademik bir tartışmada bir görüşü veya tezi kararlılıkla ileri sürmek
- **Accepted Variants:** `contend` · **Compiled Letter Hint:** `c _ _ _ _ _ d (7 harf)`
- **Explanation:** Tarihçi mevcut vergi kayıtlarına karşı kendi yorumunu sürdürdüğü için 'continues to' sonrasında 'contend' kullanılır.

- **wl-contend-v-assert-m1 (collocation):** Akademik metinlerde '… olduğunu ileri sürmek' anlamında 'contend' hangi yapıyla kullanılır? → a) researchers contend that + cümle [✓] | b) researchers contend on + cümle — _Görüş veya tez bildirirken 'contend' doğrudan 'that' yan cümlesi alır ('contend that...'); 'contend with' ise 'başa çıkmak' anlamındaki farklı bir kalıptır._
- **wl-contend-v-assert-m2 (meaning_distinction):** 'Contend' ile 'concede' arasındaki temel yön farkı nedir? → a) Contend kendi tezini savunmayı; concede ise dirençten sonra karşı görüşe hak vermeyi anlatır. [✓] | b) Contend karşı görüşe hak vermeyi; concede ise yeni bir tez ortaya atmayı anlatır. — _Akademik tartışmada 'contend' bir pozisyonu kararlılıkla ileri sürmeyi, 'concede' ise itirazın ardından karşı tarafa hak vermeyi ifade eder._

## 9. `wl-consensus-n-agreement` — **consensus** (noun · NEWLY AUTHORED)

- **Content Version:** `1.0.0` · **Hash:** `d395ed1149181560ddb9b293a6e7c1666513ed957d377d15205a91dd3727512c`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** general agreement reached among a group of experts, researchers, or stakeholders
- **Definition (TR):** görüş birliği, uzlaşma
- **Polarity:** `neutral` · **Sense Key:** `general_agreement`

**Collocations:** `scientific consensus` (bilimsel görüş birliği) · `reach a consensus` (görüş birliğine varmak) · `growing consensus` (giderek güçlenen görüş birliği) · `lack of consensus` (görüş birliği eksikliği)

### wl-consensus-n-agreement-ch1 (`context_hunt` · `climate_science`)
> Although individual glaciologists still debate the exact timeline of sea-level rise, there is broad scientific _____ that alpine glaciers have retreated rapidly since the 1980s.

- **a)** controversy — _Tartışma / görüş ayrılığı anlamına gelir; 'Although ... still debate' zıtlığının ikinci yarısıyla çelişir._
- **b)** consensus **[CORRECT]** — _Doğru seçenek: Ayrıntılar tartışılsa da bilim insanları arasında geniş bir ortak görüş bulunduğunu ifade eder._
- **c)** scarcity — _Kıtlık anlamına gelir; 'scientific _____ that...' yapısında ortak bilimsel yargıyı karşılamaz._
- **d)** reluctance — _İsteksizlik anlamına gelir; bilim insanlarının hızlı geri çekilme konusunda hemfikir olmasıyla uyuşmaz._
- **e)** disruption — _Aksama / kesinti anlamına gelir; 'scientific _____ that...' yan cümlesini taşıyan bir uzlaşma adı değildir._
- **Signals:** [s1/discourse_relation/concessive_contrast] "Although individual glaciologists still debate the exact timeline" (H1); [s2/collocation/collocational_modifier] "broad scientific" (H2)
- **Hints:** H1: 'Although individual glaciologists still debate...' yapısına dikkat edin: ilk yarıda tartışma varken ikinci yarı zıt bir durum sunuyor. | H2: 'broad scientific _____ that...' kalıbı, bilim topluluğu genelinde paylaşılan ortak bir yargıyı adlandırır. | H3 (elim `a`): 'controversy' tartışma demektir ve ilk bölümdeki 'debate' ile zıtlık kurmaz; ortak kabul bildiren adı seçin.
- **Fit Explanation:** Bireysel araştırmacılar kesin takvimi tartışsa da buzulların hızla gerilediği konusunda geniş bir bilimsel ortak yargı bulunduğundan 'consensus' doğru seçenektir.

### wl-consensus-n-agreement-ch2 (`context_hunt` · `public_policy`)
> After two months of negotiations between transit unions and business associations, the city council finally reached a _____ on peak-hour congestion fees.

- **a)** threshold — _Eşik / kritik sınır anlamına gelir; tarafların müzakere sonucu vardığı ortak kararı karşılamaz._
- **b)** deficiency — _Eksiklik anlamına gelir; 'reached a _____' kalıbında müzakere sonucunu ifade etmez._
- **c)** fluctuation — _Dalgalanma anlamına gelir; sendikalar ve iş derneklerinin ortak karara ulaşmasıyla ilgisizdir._
- **d)** consensus **[CORRECT]** — _Doğru seçenek: Farklı paydaşların iki aylık müzakere sonunda vardığı ortak kararı anlatır._
- **e)** shortage — _Kıtlık anlamına gelir; 'reached a _____' müzakere bağlamıyla anlamsal olarak uyuşmaz._
- **Signals:** [s1/contextual_meaning_evidence/negotiation_process] "After two months of negotiations between transit unions and business associations" (H1); [s2/collocation/verb_noun_collocation] "finally reached a" (H2)
- **Hints:** H1: Ulaşım sendikaları ile iş dernekleri arasındaki iki aylık müzakere sürecinin nasıl bir sonuca ulaştığına odaklanın. | H2: 'finally reached a _____' kalıbı, tarafların sonunda ortak bir zeminde buluştuğunu gösteren adı gerektirir. | H3 (elim `b`): 'deficiency' eksiklik anlamına gelir ve müzakere başarısını anlatmaz; ortak karar bildiren adı seçin.
- **Fit Explanation:** Farklı paydaşlar iki aylık müzakere sonunda ortak bir zeminde buluştuğu için 'reached a consensus' doğal ve doğru seçenektir.

### wl-consensus-n-agreement-wd1 (`word_detective` · `medicine`)
> Following three international clinical trials, an emerging consensus among cardiologists now favors earlier blood-pressure screening for adults over thirty.

- **a)** a sudden shortage of diagnostic equipment — _Tanı ekipmanı kıtlığı anlamına gelir; kardiyologların ortak klinik tutumunu karşılamaz._
- **b)** a sharp disagreement dividing specialists — _Uzmanları bölen keskin ayrılık demektir; 'consensus'un tam tersidir._
- **c)** general agreement shared by a group of experts **[CORRECT]** — _Doğru seçenek: Uzmanlar topluluğu içinde oluşan genel ortak kanaati tam olarak karşılar._
- **d)** a legal penalty imposed on clinics — _Kliniklere verilen yasal ceza anlamına gelir; cümledeki bilimsel kanaatle ilgisizdir._
- **e)** an unexpected measurement error in trials — _Deneylerdeki beklenmedik ölçüm hatası demektir; cümledeki klinik öneriyle uyuşmaz._
- **Signals:** [s1/semantic_role/expert_group] "among cardiologists" (H1); [s2/contextual_meaning_evidence/shared_recommendation] "now favors earlier blood-pressure screening" (H2)
- **Hints:** H1: 'Following three international clinical trials' ve 'among cardiologists' ifadelerine bakın; uzmanlar grubunda ne oluşuyor? | H2: Kardiyologların ortak biçimde erken taramayı desteklemesi, birden çok uzmanın aynı noktada buluştuğunu gösterir. | H3 (elim `b`): Cümlede uzmanlar arasında bölünme ('disagreement') değil, ortak bir klinik eğilim anlatılır.
- **Fit Explanation:** Üç uluslararası klinik deneyin ardından kardiyologlar arasında erken tarama yönünde ortak bir kanaat oluştuğu için 'consensus' uzmanlar arası genel uzlaşma anlamındadır.

### wl-consensus-n-agreement-tr1 (`transfer` · `archaeology`)
> Despite more than sixty years of excavations across the island, there remains no _____ among epigraphers about how the undeciphered bronze script was pronounced.

- **a)** precedent — _Emsal / önceki örnek anlamına gelir; yazıt bilimciler arasındaki ortak yargıyı ifade etmez._
- **b)** surplus — _Fazlalık anlamına gelir; yazıt bilimcilerin telaffuz konusundaki ortak yargı eksikliğini karşılamaz._
- **c)** consensus **[CORRECT]** — _Doğru seçenek: Altmış yıllık kazılara karşın yazıt bilimciler arasında hâlâ ortak bir uzlaşma bulunmadığını anlatır._
- **d)** shortage — _Kıtlık / eksiklik anlamına gelir; uzmanlar arası ortak karar yokluğunu ifade etmez._
- **e)** incentive — _Teşvik anlamına gelir; yazıtın nasıl okunduğu üzerindeki uzman kanaatini ifade etmez._
- **Signals:** [s1/discourse_relation/concessive_frame] "Despite more than sixty years of excavations" (H1); [s2/contextual_meaning_evidence/expert_uncertainty_domain] "among epigraphers about how the undeciphered bronze script was pronounced" (H2)
- **Hints:** H1: 'Despite more than sixty years of excavations' ve 'no _____ among epigraphers' yapısına dikkat edin: uzun kazılara rağmen ne hâlâ oluşmadı? | H2: Yazıt hâlâ çözülemediği için yazıt bilimciler arasında telaffuz konusunda ortak bir uzlaşma oluşmamış durumdadır. | H3 (elim `b`): 'surplus' miktar fazlalığı demektir ve uzmanların ortak yargısını karşılamaz; topluluk içi ortak kanaat bildiren adı seçin.
- **Fit Explanation:** Altmış yılı aşkın kazıya karşın yazıt bilimciler arasında telaffuz konusunda hâlâ ortak bir uzlaşma sağlanamadığını belirtmek için 'no consensus' kullanılır.

### wl-consensus-n-agreement-ar1 (`active_recall`)
> After three days of technical hearings, the international standards panel finally reached a _____ on battery recycling protocols.
- **Meaning Cue (TR):** uzmanlar veya paydaşlar arasında varılan genel ortak karar
- **Accepted Variants:** `consensus` · **Compiled Letter Hint:** `c _ _ _ _ _ _ _ s (9 harf)`
- **Explanation:** Uluslararası heyetin üç günlük oturum sonunda ortak karara varması 'reached a consensus' kalıbıyla ifade edilir.

- **wl-consensus-n-agreement-m1 (collocation):** Akademik İngilizcede 'görüş birliğine varmak' hangi fiille doğal bir eşdizim oluşturur? → a) reach a consensus [✓] | b) perform a consensus — _Görüş birliğine varmak 'reach a consensus' veya 'achieve a consensus' şeklinde kullanılır; 'perform' fiiliyle eşdizim kurmaz._
- **wl-consensus-n-agreement-m2 (semantic_relation):** 'Consensus' kelimesinin akademik metinlerdeki en temel karşıtı hangisidir? → a) controversy [✓] | b) precedent — _'Controversy' uzun süreli tartışma ve görüş ayrılığı anlamına gelerek 'consensus' ile doğrudan karşıtlık kurar._

## 10. `wl-anomaly-n-deviation` — **anomaly** (noun · NEWLY AUTHORED)

- **Content Version:** `1.0.0` · **Hash:** `b95d0c2b7665dfa349c169ba23ecfaac77ceec6cedb875b7b31c3343089e3c7a`
- **Validator:** PASS (0 errors, 0 warnings)
- **Definition (EN):** something that deviates noticeably from what is standard, normal, or expected
- **Definition (TR):** anormallik, sapma, olağan dışı durum
- **Polarity:** `contextual` · **Sense Key:** `deviation_from_norm`

**Collocations:** `statistical anomaly` (istatistiksel sapma / aykırılık) · `temperature anomaly` (sıcaklık sapması) · `detect an anomaly` (olağan dışı bir sapma tespit etmek) · `chromosomal anomaly` (kromozomal anormallik)

### wl-anomaly-n-deviation-ch1 (`context_hunt` · `astronomy`)
> When nineteenth-century astronomers noticed a slight orbital _____ in Uranus that Newton's equations did not predict, they inferred the presence of an unseen outer planet.

- **a)** consensus — _Görüş birliği anlamına gelir; gezegen yörüngesindeki beklenmedik fiziksel sapmayı ifade etmez._
- **b)** incentive — _Teşvik anlamına gelir; gökbilimsel yörünge gözlemiyle ilgisizdir._
- **c)** anomaly **[CORRECT]** — _Doğru seçenek: Newton denklemlerinin öngörmediği yörünge sapmasını tam olarak ifade eder._
- **d)** precedent — _Emsal / önceki örnek anlamına gelir; fiziksel yörüngedeki olağan dışı sapmayı karşılamaz._
- **e)** surplus — _Fazlalık anlamına gelir; öngörülmeyen yörünge davranışıyla anlamsal olarak uyuşmaz._
- **Signals:** [s1/contextual_meaning_evidence/expectation_violation] "that Newton's equations did not predict" (H1); [s2/collocation/scientific_modifier] "a slight orbital" (H2)
- **Hints:** H1: 'that Newton's equations did not predict' ifadesine odaklanın: gökbilimcilerin Uranüs'ün yörüngesinde fark ettiği durum beklentiyle uyuşmuyor. | H2: Boşluk, standart bilimsel öngörüden sapan olağan dışı gözlemi adlandıran bir isim gerektirir. | H3 (elim `a`): 'consensus' uzmanlar arası ortak karar demektir ve yörünge gözlemini adlandırmaz; beklentiden sapma bildiren adı seçin.
- **Fit Explanation:** Uranüs'ün yörüngesinde Newton denklemlerinin öngörmediği bu beklenmedik sapma, astronomide 'orbital anomaly' olarak adlandırılır.

### wl-anomaly-n-deviation-ch2 (`context_hunt` · `finance`)
> Automated auditing software flagged a sudden billing _____ in the third quarter because the expense stood sharply apart from five years of steady vendor invoices.

- **a)** anomaly **[CORRECT]** — _Doğru seçenek: Beş yıllık düzenli fatura akışından keskin biçimde ayrılan olağan dışı kaydı ifade eder._
- **b)** equilibrium — _Denge anlamına gelir; beş yıllık istikrarlı akıştan keskin biçimde kopan bir harcamayla çelişir._
- **c)** foundation — _Temel anlamına gelir; denetim yazılımının işaretlediği sıra dışı harcamayı karşılamaz._
- **d)** proximity — _Yakınlık anlamına gelir; fatura kayıtlarındaki olağan dışı sapmayla ilgisizdir._
- **e)** abundance — _Bolluk anlamına gelir; düzenli faturalardan ayrılan tekil denetim uyarısını anlatmaz._
- **Signals:** [s1/discourse_relation/baseline_contrast] "because the expense stood sharply apart from five years of steady vendor invoices" (H1); [s2/collocation/detection_verb_frame] "Automated auditing software flagged" (H2)
- **Hints:** H1: 'because the expense stood sharply apart from five years of steady vendor invoices' gerekçesini inceleyin: bu harcama alışılmış düzene uyuyor mu? | H2: Beş yıllık istikrarlı örüntüden keskin biçimde ayrılan bir kayıt, denetim yazılımının işaretlediği olağan dışı bir durumdur. | H3 (elim `b`): 'equilibrium' denge demektir ve yerleşik düzenden ani kopuşla çelişir; olağan dışı sapma bildiren adı seçin.
- **Fit Explanation:** Harcama beş yıllık istikrarlı fatura örüntüsünden keskin biçimde ayrıldığı için denetim yazılımının işaretlediği bu sıra dışı kayıt 'anomaly' ile adlandırılır.

### wl-anomaly-n-deviation-wd1 (`word_detective` · `genetics`)
> Geneticists initially dismissed the chromosomal anomaly as a sequencing artifact until the exact same unusual segment appeared in three unrelated families.

- **a)** a standard trait shared across every healthy population — _Tüm sağlıklı nüfuslarda görülen standart özellik demektir; 'unusual segment' ifadesiyle çelişir._
- **b)** a deviation from the normal or expected pattern **[CORRECT]** — _Doğru seçenek: Normal veya beklenen genetik örüntüden sapmayı doğru biçimde tanımlar._
- **c)** a laboratory instrument used to amplify DNA — _DNA çoğaltan cihaz anlamına gelir; kromozom üzerindeki sıra dışı segmenti karşılamaz._
- **d)** a formal agreement among clinical researchers — _Bu 'consensus' anlamıdır; kromozomal bulguyu anlatmaz._
- **e)** a planned therapy approved for inherited disorders — _Kalıtsal hastalık tedavisi anlamına gelir; cümledeki gözlemsel bulguyla uyuşmaz._
- **Signals:** [s1/contextual_meaning_evidence/initial_error_hypothesis] "as a sequencing artifact" (H1); [s2/contextual_meaning_evidence/paraphrase_clue] "the exact same unusual segment" (H2)
- **Hints:** H1: Genetikçilerin bulguyu başlangıçta bir dizileme hatası sanmasına odaklanın; bu durum bulgunun olağan yapıyla ilişkisi hakkında ne söyler? | H2: Devamındaki 'unusual segment' ifadesi, vurgulanan adın normal genetik örüntüden ayrılan bir yapıyı anlattığını destekler. | H3 (elim `a`): Bulgu standart bir özellik ('standard trait') olsaydı dizileme hatası sanılmazdı; bu seçenek elenir.
- **Fit Explanation:** Başlangıçta dizileme hatası sanılan bu sıra dışı kromozom segmenti, normal genetik yapıdan sapmayı ifade eden 'anomaly' kelimesinin tipik bilimsel kullanımıdır.

### wl-anomaly-n-deviation-tr1 (`transfer` · `oceanography`)
> Deep-sea buoy sensors recorded a brief thermal _____ in the North Atlantic where bottom temperatures departed sharply from the thirty-year seasonal baseline.

- **a)** prerequisite — _Ön koşul anlamına gelir; okyanus tabanındaki beklenmedik sıcaklık değişimini ifade etmez._
- **b)** repercussion — _İstenmeyen sonuç / yansıma anlamına gelir; 'thermal _____' ölçüm sapması kalıbına uymaz._
- **c)** intervention — _Müdahale anlamına gelir; sensörlerin kaydettiği doğal sıcaklık sapmasını karşılamaz._
- **d)** anomaly **[CORRECT]** — _Doğru seçenek: Otuz yıllık mevsimsel ortalamadan keskin biçimde ayrılan kısa süreli sıcaklık sapmasını anlatır._
- **e)** constraint — _Kısıt / sınırlama anlamına gelir; sıcaklığın referans değerden ayrılmasını ifade etmez._
- **Signals:** [s1/contextual_meaning_evidence/baseline_deviation] "departed sharply from the thirty-year seasonal baseline" (H1); [s2/collocation/measurement_modifier] "a brief thermal" (H2)
- **Hints:** H1: Cümlenin ikinci yarısındaki 'departed sharply from the thirty-year seasonal baseline' ifadesine odaklanın. | H2: Otuz yıllık normal ortalamadan keskin biçimde ayrılan bu kısa süreli sıcaklık ölçümü nasıl adlandırılır? | H3 (elim `a`): 'prerequisite' ön koşul demektir ve fiziksel bir ölçüm kaydını anlatmaz; standarttan sapma bildiren adı seçin.
- **Fit Explanation:** Derin deniz sıcaklıklarının otuz yıllık mevsimsel referans değerden keskin biçimde ayrılması, oşinografide 'thermal anomaly' olarak adlandırılır.

### wl-anomaly-n-deviation-ar1 (`active_recall`)
> Because every surrounding weather station recorded normal seasonal rainfall, meteorologists treated the isolated desert downpour as a statistical _____.
- **Meaning Cue (TR):** beklenen normal örüntüden veya standarttan belirgin biçimde sapan durum
- **Accepted Variants:** `anomaly` · **Compiled Letter Hint:** `a _ _ _ _ _ y (7 harf)`
- **Explanation:** Çevredeki normal yağış örüntüsünden ayrılan tekil sağanak 'a statistical anomaly' olarak adlandırılır.

- **wl-anomaly-n-deviation-m1 (collocation):** Veri analizinde 'istatistiksel sapma / aykırılık' hangi eşdizimle ifade edilir? → a) statistical anomaly [✓] | b) statistical consensus — _Normal dağılımdan veya beklentiden sapan veri noktası 'statistical anomaly' olarak adlandırılır._
- **wl-anomaly-n-deviation-m2 (meaning_distinction):** 'Anomaly' ile 'discrepancy' arasındaki ince fark hangisidir? → a) Anomaly beklenen genel normdan sapmayı; discrepancy ise uyuşması gereken iki kayıt veya rakam arasındaki tutarsızlığı ifade eder. [✓] | b) Anomaly yalnızca mali tablolarda, discrepancy ise yalnızca gökbilimde kullanılır. — _Her iki ad da beklenmedik bir farklılığa işaret eder; ancak 'anomaly' normal örüntüden sapmayı, 'discrepancy' ise iki kaynak/rakam arasındaki uyuşmazlığı vurgular._
