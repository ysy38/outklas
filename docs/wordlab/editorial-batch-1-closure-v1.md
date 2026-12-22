# Outklas WordLab — Batch 1 Closure Fixes (Phase A)

> **Run ID:** `editorial-batch-1-closure-v1` · **Packages:** 2 (`wl-contend-v-assert` v1.0.1, `wl-refute-v-disprove` v1.0.2) · **Validator:** 2/2 PASS (0 errors, 0 warnings) · **API Spend:** $0.00 · **Status:** Pending Cursor Independent Review & Exact-Version Gemini Verification

> **Preservation Guarantee:** The 8 already-accepted Batch 1 packages in `editorial-batch-1-v1-verify` were NOT modified.

## `wl-contend-v-assert` — **contend** (verb · v1.0.0 → v1.0.1)

- **Previous Hash:** `422e80a505ee82a2d86ae4afa9b261f256a83e7c449828d51aa9370265e4d8e0`
- **New Content Hash:** `2e8c2fea38ac071d68d6343ffa2bf0cb3f1283f3f9c6a6d7434246ab7fbd38d6`
- **Changed Exercises:** `wl-contend-v-assert-ch1`, `wl-contend-v-assert-ch2`, `wl-contend-v-assert-tr1`
- **Unchanged Exercises:** `wl-contend-v-assert-wd1`, `wl-contend-v-assert-ar1`, `wl-contend-v-assert-m1`, `wl-contend-v-assert-m2`
- **Evidence Invalidation:** Not previously Gemini-judged (held back at Cursor editorial review). New v1.0.1 hash requires fresh Cursor editorial approval + full 4/4 Gemini blind solve & content audit.
- **Exact Surgical Changes:**
  - ch1: Replaced weak distractors ('regret', 'forget', 'fear') with academic reporting/argumentative/evidential verbs ('deny', 'doubt', 'concede', 'predict'); added 'Rejecting the common assumption ... instead' to make 'contend' uniquely defensible; updated signals, hints, distractor notes, and fitExplanationTr.
  - ch2: Replaced weak distractors ('feared', 'forgot', 'regretted') with academic verbs ('doubted', 'denied', 'conceded', 'recalled'); established explicit debate stance ('Defending her thesis against rival scholars...') so every distractor is demonstrably impossible; updated signals, hints, and explanations.
  - tr1: Upgraded remaining weak distractors ('pretend', 'regret') to formal academic argumentative/reporting verbs ('concede', 'lament'); updated Hint 3.

### wl-contend-v-assert-ch1 (`context_hunt` · `economics`) **(REPAIRED)**
> Rejecting the common assumption that investor demand alone drives urban rents, several housing economists instead _____ that decades of restrictive land-use rules explain most of the increase.

- **a)** contend **[CORRECT]** — _Doğru seçenek: Yaygın varsayımı reddeden ekonomistlerin bunun yerine kendi alternatif tezlerini kararlılıkla ileri sürdüğünü ifade eder._
- **b)** deny — _Reddetmek anlamına gelir; 'Rejecting ... instead' yapısında yeni bir açıklama ileri sürmek yerine onu reddetmek mantıksal çelişki yaratır._
- **c)** doubt — _Şüphe duymak anlamına gelir; 'instead' bağlacı belirsiz bir kuşku değil, rakip varsayımın yerine konulan kararlı bir tez gerektirir._
- **d)** concede — _İtirazdan sonra isteksizce hak vermek anlamına gelir; kendi alternatif tezini kararlılıkla öne sürme tutumuyla çelişir._
- **e)** predict — _Geleceğe yönelik öngörüde bulunmak anlamına gelir; geçmiş on yıllardaki kira artışını açıklayan mevcut nedensel tezle zamansal olarak uyuşmaz._
- **Signals:** [s1/discourse_relation/rejected_competing_view] "Rejecting the common assumption that investor demand alone drives urban rents" (H1); [s2/discourse_relation/replacement_contrast_marker] "instead" (H1); [s3/syntactic_constraint/reported_causal_thesis] "that decades of restrictive land-use rules explain most of the increase" (H2)
- **Hints:** H1: Cümle başındaki 'Rejecting the common assumption...' yapısı ile 'instead' zarfına dikkat edin: ekonomistler mevcut görüşün yerine kendi açıklamalarını koyuyor. | H2: Boşluk, geçmiş on yıllara ilişkin bu nedensel tezi tartışmada kararlı biçimde ortaya koyan aktarma fiilini gerektirir. | H3 (elim `e`): 'predict' geleceğe dönük bir öngörü bildirir ve geçmiş on yıllardaki artışı açıklama bağlamına uymaz; tartışmada pozisyon bildiren fiili seçin.
- **Fit Explanation:** Yatırımcı talebinin kiraları tek başına yönlendirdiği varsayımını reddeden konut ekonomistleri, bunun yerine imar kısıtlarının belirleyici olduğu tezini ortaya koyduğundan 'contend' doğru seçenektir.

### wl-contend-v-assert-ch2 (`context_hunt` · `history`) **(REPAIRED)**
> Defending her thesis against rival scholars with evidence from fifteenth-century port ledgers, the economic historian _____ that merchant guilds lowered transaction risks long before centralized commercial courts emerged.

- **a)** doubted — _Şüphe duymak anlamına gelir; rakip akademisyenlere karşı kendi tezini arşiv kanıtlarıyla savunmasıyla çelişir._
- **b)** denied — _Reddetmek anlamına gelir; kendi tezini liman defterleriyle desteklerken onu inkâr etmek mantıken olanaksızdır._
- **c)** conceded — _Karşı tarafa isteksizce hak vermek anlamına gelir; rakip akademisyenlere karşı kendi tezini savunma tutumunun tam tersidir._
- **d)** contended **[CORRECT]** — _Doğru seçenek: Tarihçinin akademik tartışmada arşiv defterlerine dayanarak kendi tezini kararlılıkla ortaya koyduğunu ifade eder._
- **e)** recalled — _Kişisel hafızadan anımsamak anlamına gelir; modern bir tarihçi on beşinci yüzyıldaki olayları bizzat hatırlayamaz._
- **Signals:** [s1/discourse_relation/argumentative_stance] "Defending her thesis against rival scholars" (H1); [s2/semantic_role/archival_evidence] "with evidence from fifteenth-century port ledgers" (H2); [s3/syntactic_constraint/reported_thesis_clause] "that merchant guilds lowered transaction risks" (H2)
- **Hints:** H1: Cümle başındaki 'Defending her thesis against rival scholars' ifadesine bakın; tarihçinin akademik tartışmadaki tutumu ne yönde? | H2: On beşinci yüzyıl arşiv kanıtlarına dayanarak 'that...' yan cümlesindeki tarihsel tezi kararlı biçimde aktaran fiili arayın. | H3 (elim `c`): 'conceded' rakip görüşe boyun eğip hak vermek demektir ve tezini savunma bağlamıyla çelişir; karşıtlık içinde pozisyon bildiren fiili seçin.
- **Fit Explanation:** Tarihçi rakip akademisyenlere karşı kendi tezini on beşinci yüzyıl liman defterleriyle savunarak loncaların işlem riskini azalttığını ortaya koyduğundan 'contended' doğru seçenektir.

### wl-contend-v-assert-wd1 (`word_detective` · `bioethics`) *(unchanged)*
> Legal scholars contend that automated triage software should undergo public safety audits before hospitals rely on its risk scores.

- **a)** to delay a regulatory review indefinitely — _Denetimi süresiz ertelemek anlamına gelir; cümlede güvenlik denetimi talep eden bir görüş vardır._
- **b)** to argue or assert a viewpoint in a debate **[CORRECT]** — _Doğru seçenek: Bir tartışmada belirli bir görüşü savunmak veya ortaya koymak anlamını karşılar._
- **c)** to program an algorithm for clinical use — _Yazılım geliştirmek demektir; hukuk bilimcilerin tartışma tutumunu ifade etmez._
- **d)** to accept an opposing claim reluctantly — _Bu 'concede' fiilinin anlamıdır; cümlede karşıt görüşe boyun eğme yoktur._
- **e)** to inspect hospital equipment physically — _Tıbbi cihazı fiziksel olarak incelemek anlamına gelir; 'that' yan cümlesiyle fikir bildirmeyi karşılamaz._
- **Signals:** [s1/semantic_role/arguing_agent] "Legal scholars" (H1); [s2/syntactic_constraint/normative_claim] "should undergo public safety audits" (H2)
- **Hints:** H1: Özne olan 'Legal scholars' ve devamındaki 'that ... should undergo' öneri yapısına dikkat edin. | H2: Hukuk bilimciler yazılımların güvenlik denetiminden geçmesi gerektiğine dair bir tutum bildiriyor. | H3 (elim `c`): Cümlede yazılım programlamak ('program an algorithm') değil, bir ilkeyi tartışmada savunmak anlatılır.
- **Fit Explanation:** Hukuk bilimciler otomatik triyaj yazılımlarının kamusal güvenlik denetiminden geçmesi gerektiğini tartışmada ortaya koyduğu için 'contend' bu anlamda kullanılmıştır.

### wl-contend-v-assert-tr1 (`transfer` · `environmental_policy`) **(REPAIRED)**
> Despite skepticism from port developers, coastal ecologists continue to _____ that restored salt marshes absorb moderate storm surges more cost-effectively than concrete seawalls.

- **a)** doubt — _Şüphe duymak anlamına gelir; ekolojistlerin kendi ekolojik tezlerini şüpheciliğe karşın sürdürmesiyle çelişir._
- **b)** deny — _Reddetmek anlamına gelir; ekolojistlerin savunduğu doğa temelli çözümle ters düşer._
- **c)** concede — _İsteksizce hak vermek anlamına gelir; liman geliştiricilerinin şüpheciliğine karşın kendi görüşünde ısrar etme bağlamıyla çelişir._
- **d)** lament — _Üzüntüyle yakınmak anlamına gelir; bataklıkların daha maliyet-etkin olması olumlu bir bulgu olduğu için bağlamla uyuşmaz._
- **e)** contend **[CORRECT]** — _Doğru seçenek: Şüpheciliğe karşın ekolojistlerin kendi tezlerini kararlılıkla sürdürdüğünü ifade eder._
- **Signals:** [s1/discourse_relation/opposition_frame] "Despite skepticism from port developers" (H1); [s2/syntactic_constraint/argued_proposition] "that restored salt marshes absorb moderate storm surges" (H2)
- **Hints:** H1: Cümle başındaki 'Despite skepticism' ifadesine odaklanın; ekolojistler şüpheciliğe karşın tutumlarını nasıl sürdürüyor? | H2: 'continue to _____ that ...' yapısı, şüpheciliğe rağmen bir tezi ortaya koymaya devam etmeyi anlatır. | H3 (elim `c`): 'concede' karşı tarafın itirazına boyun eğip hak vermek demektir ve 'Despite skepticism' bağlamıyla çelişir.
- **Fit Explanation:** Liman geliştiricilerinin şüpheciliğine karşın kıyı ekolojistleri tuz bataklıklarının daha maliyet-etkin olduğu tezini sürdürdüğü için 'contend' doğru seçenektir.

### wl-contend-v-assert-ar1 (`active_recall`) *(unchanged)*
> In her latest monograph, the historian continues to _____ that regional grain markets stabilized far earlier than tax records alone imply.
- **Accepted Variants:** `contend` · **Letter Hint:** `c _ _ _ _ _ d (7 harf)`

## `wl-refute-v-disprove` — **refute** (verb · v1.0.1 → v1.0.2)

- **Previous Hash:** `749de48a8b4fd2fd41d33bc1ea341098e6ce55729db2c6fb43025a170908a25f`
- **New Content Hash:** `5f8f8f06caca1fc44a9b2ae0e3be881bf79384f3f498f9057d50950e8ddb1e79`
- **Changed Exercises:** `wl-refute-v-disprove-tr1`
- **Unchanged Exercises:** `wl-refute-v-disprove-ch1`, `wl-refute-v-disprove-ch2`, `wl-refute-v-disprove-wd1`, `wl-refute-v-disprove-ar1`, `wl-refute-v-disprove-m1`, `wl-refute-v-disprove-m2`
- **Evidence Invalidation:** Prior Gemini audit failure and tr1 blind result in editorial-batch-1-v1-verify (bound to v1.0.1 hash 749de48a8b4f) are invalidated by v1.0.2; tr1 blind verification and pack-level content audit must be re-run against the new v1.0.2 hash (ch1/ch2/wd1 hashes unchanged).
- **Exact Surgical Changes:**
  - tr1: Added decisive empirical falsifying evidence ('citing multi-state payroll records showing that overall employment stayed virtually unchanged after statutory pay hikes') so 'endorsed' and all other distractors are demonstrably impossible while keeping the independent economics transfer situation intact.
  - tr1: Updated contextual signals (s1 now highlights the contradictory employment evidence), non-leaking progressive hints, distractor notes, and fitExplanationTr.
  - ch1, ch2, wd1, ar1, m1, m2: Preserved byte-for-byte untouched (exact exercise hashes unchanged from v1.0.1).

### wl-refute-v-disprove-ch1 (`context_hunt` · `natural_sciences`) *(unchanged)*
> For decades, marine biologists assumed that deep-sea hydrothermal vents were too toxic to sustain complex ecosystems, but submarine expeditions _____ this assumption so decisively that textbooks had to be rewritten.

- **a)** confirmed — _Doğrulamak anlamına gelir; ders kitaplarının yeniden yazılmasını gerektiren zıt sonuçla çelişir._
- **b)** refuted **[CORRECT]** — _Doğru seçenek: Denizaltı keşifleri eski varsayımın yanlış olduğunu kesin biçimde kanıtladı._
- **c)** predicted — _Önceden tahmin etmek anlamına gelir; keşifler varsayımı öngörmedi, aksini gösterdi._
- **d)** preserved — _Korumak anlamına gelir; varsayımın terk edilip kitapların yeniden yazılmasıyla çelişir._
- **e)** measured — _Ölçmek anlamına gelir; bir varsayım ölçülmez, doğrulanır veya çürütülür._
- **Signals:** [s1/discourse_relation/contrast_marker] "but submarine expeditions" (H1); [s2/semantic_polarity/consequence_clause] "so decisively that textbooks had to be rewritten" (H2); [s3/selectional_constraint/target_proposition] "this assumption" (H2)
- **Hints:** H1: Cümledeki 'but' bağlacına dikkat edin; önceki uzun süreli varsayım ile yeni keşifler arasında zıt bir yön vardır. | H2: Ders kitaplarının yeniden yazılması gerektiğine göre boşluktaki fiil, eski varsayımın yanlış olduğunu ortaya koymalıdır. | H3 (elim `a`): 'confirmed' varsayımı desteklemek demektir ve yeni bulguların sonucuyla çelişir; yanlışlığı kanıtlayan fiili seçin.
- **Fit Explanation:** Denizaltı keşifleri, hidrotermal bacaların karmaşık yaşamı destekleyemeyeceği varsayımının yanlışlığını kanıtladığı için 'refuted' doğru seçenektir.

### wl-refute-v-disprove-ch2 (`context_hunt` · `social_sciences`) *(unchanged)*
> The defense attorney presented a series of time-stamped documents that _____ the witness's account, showing that the events described could not have occurred at the stated location.

- **a)** refute **[CORRECT]** — _Doğru cevap. Belgeler tanığın anlatımının yanlış olduğunu göstermektedir._
- **b)** corroborate — _Corroborate 'doğrulamak, desteklemek' anlamına gelir; belgeler anlatımı desteklemiyor, çelişiyor._
- **c)** summarize — _Summarize 'özetlemek' demektir; bağlam bir özet değil, bir çelişki gerektirir._
- **d)** recount — _Recount 'anlatmak, sıralamak' anlamına gelir; belgeler anlatım yapmaz._
- **e)** endorse — _Desteklemek / onaylamak anlamına gelir; belgeler tanığın anlatımını onaylamaz, aksini kanıtlar._
- **Signals:** [s1/semantic_role/subject] "time-stamped documents" (H1); [s2/selectional_constraint/object] "the witness's account" (H2); [s3/contextual_meaning_evidence/explanation] "could not have occurred at the stated location" (H2)
- **Hints:** H1: Cümlenin öznesi olan zaman damgalı belgelerin bir kanıt işlevi gördüğüne ve boşluğun bu kanıtın etkisini anlattığına dikkat edin. | H2: Açıklama kısmındaki 'could not have occurred' ifadesi, anlatımın doğru olmadığını gösteriyor. | H3 (elim `b`): Belgeler anlatımı destekleyen değil, ona karşı çıkan bir kanıttır; bu da fiilin yanlışlığı göstermek anlamında olması gerektiğini ortaya koyar.
- **Fit Explanation:** Belgeler tanığın anlatımının yanlış olduğunu ortaya koyduğu için 'refute' doğru fiildir. 'Corroborate' ise anlamca tam tersidir.

### wl-refute-v-disprove-wd1 (`word_detective` · `natural_sciences`) *(unchanged)*
> The astronomer's observations refuted the long-standing hypothesis that the galaxy had no central black hole, forcing the research team to revise their entire model.

- **a)** to show that something is false **[CORRECT]** — _Doğru cevap. Hipotezin yanlış olduğunu göstermek anlamındadır._
- **b)** to support something with evidence — _Bu, 'corroborate' anlamıdır; burada hipotez desteklenmemiştir._
- **c)** to examine something closely — _Bu, 'inspect' anlamıdır; bağlamda yalnızca inceleme değil, sonuç vardır._
- **d)** to state a theory in public — _Bu, 'propose' anlamına yakındır; kuram ortaya atmak değil, çürütmek söz konusudur._
- **e)** to delay a decision — _Bu, 'postpone' anlamıdır; cümlede bir erteleme yoktur._
- **Signals:** [s1/collocation/object] "the long-standing hypothesis" (H1); [s2/discourse_relation/result] "forcing the research team to revise their entire model" (H2)
- **Hints:** H1: Fiilin nesnesi uzun süredir kabul gören bir hipotezdir; bu hipotez üzerinde yapılan işlemin sonraki sonuca etkisini inceleyin. | H2: Cümlenin sonundaki 'revise their entire model' ifadesi, eski hipotezin geçersiz kaldığını gösterir. | H3 (elim `b`): Modelin yeniden düzenlenmesi gerektiyse, hipotezin yanlış olduğu anlamı çıkar.
- **Fit Explanation:** Hipotezin yanlış olduğunu göstermek, modelin revize edilmesine yol açtığı için 'refuted' bu anlamda kullanılmıştır.

### wl-refute-v-disprove-tr1 (`transfer` · `economics`) **(REPAIRED)**
> Economists who study the labor market have repeatedly _____ the claim that minimum wage increases always trigger large job losses, citing multi-state payroll records showing that overall employment stayed virtually unchanged after statutory pay hikes.

- **a)** endorsed — _Onaylamak / desteklemek anlamına gelir; istihdamın neredeyse değişmediğini gösteren bordro kayıtları iddiayı desteklemez, aksine çelişir._
- **b)** refuted **[CORRECT]** — _Doğru seçenek: Ekonomistler, istihdamın sabit kaldığını gösteren çok eyaletli bordro kayıtlarıyla mutlak iş kaybı iddiasını kanıtla çürütmüştür._
- **c)** echoed — _Aynı görüşü yinelemek anlamına gelir; ücret artışından sonra istihdamın değişmediğini gösteren verilerle çelişir._
- **d)** summarized — _Özetlemek anlamına gelir; karşıt ampirik bordro verisi sunmak iddiayı özetlemek değil, yanlışlamaktır._
- **e)** postulated — _Kanıtsız bir varsayım olarak ileri sürmek anlamına gelir; burada mevcut bir iddia çok eyaletli verilerle geçersiz kılınmaktadır._
- **Signals:** [s1/contextual_meaning_evidence/contradictory_evidence] "showing that overall employment stayed virtually unchanged after statutory pay hikes" (H1); [s2/selectional_constraint/falsified_claim] "the claim that minimum wage increases always trigger large job losses" (H2); [s3/semantic_polarity/absolute_qualifier] "always" (H2)
- **Hints:** H1: Cümlenin ikinci yarısındaki ücret artışları sonrası istihdam verisine odaklanın: bu bulgu, baştaki iddiayla aynı yönde mi yoksa ona karşıt bir sonuç mu veriyor? | H2: Yasal ücret artışlarına karşın toplam istihdamın neredeyse sabit kalması, 'her zaman büyük iş kaybı' şeklindeki mutlak iddiayı geçersiz kılar. | H3 (elim `a`): İstihdamın değişmediğini gösteren bordro kayıtları iddiayı desteklemez ('endorsed' elenir); iddianın aksini veriyle ortaya koyan fiili seçin.
- **Fit Explanation:** Çok eyaletli bordro kayıtları yasal ücret artışları sonrasında toplam istihdamın neredeyse hiç değişmediğini gösterdiğinden, 'her zaman büyük iş kaybı' iddiası veriyle geçersiz kılınmıştır; bu nedenle 'refuted' tek doğru seçenektir.

### wl-refute-v-disprove-ar1 (`active_recall`) *(unchanged)*
> Using newly recovered archival letters, the historian was able to _____ the long-standing claim that the treaty had been signed under military threat.
- **Accepted Variants:** `refute` · **Letter Hint:** `r _ _ _ _ e (6 harf)`
