# Outklas WordLab — Essential 100 Final Batch 5 Dossier (`editorial-batch-5-v1`)

> **Generated:** 2026-12-15T07:20:00.000Z · **Scope:** Final 6 Unit 10 MWE senses · **Validator:** 6/6 PASS (0 errors, 0 warnings, 6/6 compile-idempotent) · **API Spend:** $0.00 · **Status:** Pending Independent Review (Cursor)

## Summary Table

| # | Canonical Sense ID | Lemma | Sense Key | Version | Hash (12) | Context Keys | Micro Keys | Compiler Letter Hint |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `wl-account-for-mwe-constitute` | **account for** | `constitute_proportion` | `1.0.0` | `9f0d6584efd7` | `c/e/b/a` | `b/a` | `a _ _ _ _ _ t f _ r (10 harf / 2 kelime)` |
| 2 | `wl-bring-about-mwe-cause` | **bring about** | `cause_to_happen` | `1.0.0` | `a9ebc6c79e91` | `d/a/e/b` | `a/b` | `b _ _ _ g a _ _ _ t (10 harf / 2 kelime)` |
| 3 | `wl-give-rise-to-mwe-produce` | **give rise to** | `cause_to_exist` | `1.0.0` | `eab3ed5d1e1c` | `e/c/d/a` | `b/a` | `g _ _ e r _ _ e t o (10 harf / 3 kelime)` |
| 4 | `wl-at-the-expense-of-mwe-sacrifice` | **at the expense of** | `with_loss_to` | `1.0.0` | `04b02616b81d` | `b/d/c/e` | `a/b` | `at t_e e_____e of (14 harf / 4 kelime)` |
| 5 | `wl-in-light-of-mwe-considering` | **in light of** | `considering_evidence` | `1.0.0` | `668ef340ba47` | `a/c/d/b` | `b/a` | `i n l _ _ _ t o f (9 harf / 3 kelime)` |
| 6 | `wl-carry-out-mwe-conduct` | **carry out** | `conduct_research` | `1.0.0` | `79a82a425b48` | `d/b/c/e` | `a/b` | `c _ _ _ y o _ t (8 harf / 2 kelime)` |

- **Context Answer-Key Balance (24 contexts):** `a: 4, b: 5, c: 5, d: 5, e: 5`
- **Micro-Reinforcement Balance (12 items):** `a: 6, b: 6`
- **Previously Accepted Packs Verified Untouched:** 94 / 94
- **Core 300 Expansion:** Stopped (Essential 100 only).

---

## 1. `wl-account-for-mwe-constitute` — **account for** (`mwe` / `constitute_proportion`)

- **Version:** `1.0.0` · **Hash:** `9f0d6584efd734587ff980ff6c8cec80997aef85e76def5e6635ffe33a8d2327` · **Polarity:** `neutral`
- **EN:** to make up, represent, or constitute a specified share, fraction, or percentage of a larger total
- **TR:** (bir toplamın belirli bir payını veya oranını) oluşturmak, teşkil etmek
- **Collocations:** `account for nearly half of` (…nın neredeyse yarısını oluşturmak) · `account for a large share of` (…da büyük bir pay oluşturmak) · `account for the majority of` (…nın çoğunluğunu teşkil etmek) · `account for over 60 percent of` (…nın yüzde 60'ından fazlasını oluşturmak)
- **Semantic Relations:** [near_synonym] `make up`: Make up günlük ve akademik metinlerde bir bütünün parçasını oluşturmayı anlatır; account for özellikle yüzdeler, istatistikler ve bütçe/enerji dağılımlarında standart akademik ifadedir. | [near_synonym] `constitute`: Constitute tek sözcüklü resmi karşılıktır; account for özellikle istatistiksel pay, oran ve bütçe kalemi bildiren nicel cümlelerde sıkça tercih edilir. | [contrast] `account for (explain)`: Bir olgunun nedenini açıklamak ayrı bir anlam ve ayrı bir senseId'dir (wl-account-for-mwe-explain); bu kart yalnızca nicel pay/oran oluşturma anlamını öğretir. | [contrast] `fall short of`: Fall short of belirli bir eşik veya hedefin altında kalmayı bildirir; account for ise toplam içindeki fiili oranı belirtir.

### `wl-account-for-mwe-constitute-ch1` (context_hunt · `energy_statistics` · key: `c`)
> According to the national energy census, residential heating and cooling together _____ nearly 58 percent of winter electricity demand, leaving industrial plants and transit networks with the remaining 42 percent.

- **a) `fall short of`** — _Altında kalmak anlamına gelir; sanayi ve ulaşımın kalan yüzde 42'yi oluşturması toplamın yüzde 100'e tamamlandığını gösterir, bu nedenle yüzde 58'in altında kalma ifadesiyle çelişir._
- **b) `stem from`** — _…den kaynaklanmak anlamına gelir; konut ısıtma ve soğutması kış elektrik talebinin yüzde 58'inden kaynaklanmaz, o payı bizzat oluşturur._
- **c) `account for`** **[CORRECT]** — _Doğru seçenek: Konut ısıtma ve soğutmasının kış elektrik talebinin neredeyse yüzde 58'lik payını oluşturduğunu ifade eder._
- **d) `interfere with`** — _Müdahale etmek, aksatmak anlamına gelir; konut tüketimi kış elektrik talebinin yüzde 58'ini aksatmaz, o oranı teşkil eder._
- **e) `compensate for`** — _Telafi etmek anlamına gelir; toplam elektrik talebindeki yüzde 58 ve kalan yüzde 42 dağılımını ifade etmez._

- **Signals:** [s1/contextual_meaning_evidence/quantified_proportion] "nearly 58 percent of winter electricity demand" (H1); [s2/discourse_relation/complementary_remainder] "leaving industrial plants and transit networks with the remaining 42 percent" (H2)
- **H1:** Cümledeki 'nearly 58 percent' ile 'the remaining 42 percent' sayılarının toplamı yüzde yüze tamamlamasına dikkat edin.
- **H2:** Boşluk, konut ısıtma ve soğutmasının toplam kış elektrik talebindeki yüzde 58'lik payı tuttuğunu bildiren çok sözcüklü fiili gerektirir.
- **H3 (elim `a`):** 'fall short of' hedefin altında kalmak demektir ve kalan yüzde 42 ile kurulan tam toplamla çelişir; pay bildiren ifadeyi seçin.
- **Fit Explanation (TR):** Konut ısıtma ve soğutması yüzde 58, sanayi ve ulaşım ise kalan yüzde 42'lik bölümü oluşturduğundan nicel oran bildiren 'account for' tek doğru seçenektir.

### `wl-account-for-mwe-constitute-ch2` (context_hunt · `maritime_trade` · key: `e`)
> Port authority ledgers show that containerized electronics and textiles _____ roughly 64 percent of inbound cargo value last year, while bulk grain and crude fuel made up the other 36 percent.

- **a) `deviated from`** — _…dan sapmak anlamına gelir; konteyner yüklerinin toplam kargo değerinin yüzde 64'ünden sapması, kalan yüzde 36 bilgisiyle bağdaşmaz._
- **b) `stemmed from`** — _…den kaynaklanmak anlamına gelir; konteyner yükleri toplam kargo değerinin yüzde 64'ünden doğmaz, o payı oluşturur._
- **c) `fell short of`** — _…nın altında kalmak anlamına gelir; diğer yüzde 36 ile toplamı yüzde yüze tamamlayan yüzde 64'lük fiili payla çelişir._
- **d) `interfered with`** — _Engellemek, aksatmak anlamına gelir; yıllık liman kargo değeri dağılımını ifade etmez._
- **e) `accounted for`** **[CORRECT]** — _Doğru seçenek: Geçmiş zamanlı yapıda konteynerle taşınan elektronik ve tekstilin geçen yıl gelen kargo değerinin yaklaşık yüzde 64'ünü oluşturduğunu ifade eder._

- **Signals:** [s1/contextual_meaning_evidence/historical_share_figure] "roughly 64 percent of inbound cargo value last year" (H1); [s2/discourse_relation/parallel_proportion_clause] "while bulk grain and crude fuel made up the other 36 percent" (H2)
- **H1:** 'roughly 64 percent ... last year' ifadesi ile 'the other 36 percent' bölümünün birlikte yüzde yüzü tamamlamasına dikkat edin.
- **H2:** Cümlede geçen yılki toplam kargo değerinin yüzde 64'lük dilimini tutan kategoriyi anlatan geçmiş zamanlı çok sözcüklü fiil gerekir.
- **H3 (elim `c`):** 'fell short of' yüzde 64'ün altında kaldığını söyler ve kalan yüzde 36 ile çelişir; oran bildiren geçmiş zamanlı ifadeyi seçin.
- **Fit Explanation (TR):** Konteyner yüklerinin geçen yılki toplam kargo değerinin yüzde 64'lük payını tutması ('last year' geçmiş zaman uyumuyla) 'accounted for' ifadesini gerektirir.

### `wl-account-for-mwe-constitute-wd1` (word_detective · `biodiversity_ecology` · key: `b`)
> Although tropical rainforests cover less than seven percent of Earth's land surface, this biome accounts for over half of all cataloged terrestrial plant and insect species.

- **a) `eliminates the natural habitat of`** — _Doğal yaşam alanını yok etmek anlamına gelir; tropikal ormanların zengin tür çeşitliliğine ev sahipliği yapmasıyla çelişir._
- **b) `constitutes a specified proportion of`** **[CORRECT]** — _Doğru seçenek: Kara yüzeyinin yüzde 7'sinden azını kaplayan bu biyomun, kayıtlı kara bitki ve böcek türlerinin yarısından fazlasını oluşturduğunu tanımlar._
- **c) `depends exclusively on migration outside`** — _Yalnızca dışarıdan göçe dayanmak anlamına gelir; 'over half of all cataloged ... species' nicel pay ifadesini karşılamaz._
- **d) `explains the tectonic formation of`** — _Tektonik oluşumunu açıklamak anlamına gelir; burada neden-sonuç izahı değil tür toplamı içindeki pay vurgulanmaktadır._
- **e) `prevents the seasonal reproduction of`** — _Mevsimsel üremeyi engellemek anlamına gelir; yağmur ormanlarının biyolojik çeşitlilik payıyla çelişir._

- **Signals:** [s1/discourse_relation/small_area_contrast] "Although tropical rainforests cover less than seven percent of Earth's land surface" (H1); [s2/contextual_meaning_evidence/quantified_majority_share] "over half of all cataloged terrestrial plant and insect species" (H2)
- **H1:** Yüzde 7'den küçük bir kara alanının kayıtlı türlerin 'over half' kadarıyla yan yana getirilmesine odaklanın.
- **H2:** Burada bir olayın sebebi açıklanmıyor; bir bütün içindeki sayısal oran ve pay belirtiliyor.
- **H3 (elim `d`):** 'explains the tectonic formation of' neden açıklamasıdır ve tür yüzdesi bağlamına uymaz; oran/pay tanımını seçin.
- **Fit Explanation (TR):** Yüzde 7'den az alan kaplayan yağmur ormanlarının tüm kayıtlı kara bitki ve böcek türlerinin yarısından fazlasını barındırması, 'accounts for' ifadesinin 'constitutes a specified proportion of' anlamını doğrular.

### `wl-account-for-mwe-constitute-tr1` (transfer · `municipal_finance` · key: `a`)
> In the city's annual operating budget, payroll for teachers, firefighters, and transit staff _____ nearly three-quarters of total spending, leaving just over one-quarter for capital repairs and debt service.

- **a) `accounts for`** **[CORRECT]** — _Doğru seçenek: Tekil özne 'payroll' ile uyumlu olarak personel maaşlarının toplam belediye harcamasının neredeyse dörtte üçünü oluşturduğunu ifade eder._
- **b) `falls short of`** — _Altında kalmak anlamına gelir; onarım ve borç servisine kalan dörtte birlik payla birlikte toplamı tamamlayan dörtte üçlük payla çelişir._
- **c) `breaks away from`** — _…dan kopmak, ayrılmak anlamına gelir; bütçe kaleminin toplam harcama içindeki oranını anlatmaz._
- **d) `competes with`** — _… ile rekabet etmek anlamına gelir; maaş giderleri toplam harcamanın dörtte üçüyle rekabet etmez, bizzat o dilimi oluşturur._
- **e) `derives from`** — _…den türemek anlamına gelir; personel giderleri toplam harcamanın dörtte üçünden türemez, o payı teşkil eder._

- **Signals:** [s1/contextual_meaning_evidence/budget_proportion_figure] "nearly three-quarters of total spending" (H1); [s2/discourse_relation/budget_remainder_proof] "leaving just over one-quarter for capital repairs and debt service" (H2)
- **H1:** 'nearly three-quarters of total spending' ile 'leaving just over one-quarter' arasındaki bütün-parça ilişkisine dikkat edin.
- **H2:** Tekil 'payroll' öznesiyle uyumlu olarak toplam bütçenin dörtte üçlük dilimini tuttuğunu anlatan çok sözcüklü fiil gerekir.
- **H3 (elim `d`):** 'competes with' rekabet etmek demektir ve bütçenin dörtte üçlük dilimini tanımlamaz; oran bildiren ifadeyi seçin.
- **Fit Explanation (TR):** Personel maaşlarının toplam belediye bütçesinin dörtte üçünü tutması ve geriye kalan dörtte birlik dilimi bırakması, tekil özneyle uyumlu 'accounts for' ifadesini gerektirir.

### `wl-account-for-mwe-constitute-ar1` (active_recall)
> In arid river basins, irrigated crops typically _____ more than seventy percent of freshwater withdrawals, while households and factories share the remaining thirty percent.
- **Cue (TR):** (bir toplamın belirli bir yüzdesini veya payını) oluşturmak (2 kelime) · **Accepted:** `account for` · **Letter Hint:** `a _ _ _ _ _ t f _ r (10 harf / 2 kelime)`
- **Explanation (TR):** Kurak havzalarda sulanan ürünlerin toplam tatlı su çekiminin yüzde yetmişinden fazlasını oluşturması (geri kalan yüzde otuzun haneler ve fabrikalarca paylaşılmasıyla) 'account for' ile ifade edilir.

### `wl-account-for-mwe-constitute-m1` (micro: collocation · key: `b`)
- **Prompt:** Hangi ifade 'emisyonların yüzde 40'ını oluşturmak' anlamında doğru edatla kurulmuştur?
  - a) account of 40 percent of emissions
  - b) account for 40 percent of emissions **[CORRECT]**
- **Feedback:** Nicel oran oluşturma anlamında fiil daima 'for' edatıyla kullanılır: 'account for 40 percent of emissions'.

### `wl-account-for-mwe-constitute-m2` (micro: meaning_distinction · key: `a`)
- **Prompt:** 'Solar panels now account for nearly a third of rural electricity supply.' cümlesinde 'account for' hangi anlamdadır?
  - a) Bir toplamın belirli bir payını veya oranını oluşturmak **[CORRECT]**
  - b) Bir arızanın veya olgunun nedenini izah etmek
- **Feedback:** Burada kırsal elektrik arzının neredeyse üçte birlik payı belirtilir (wl-account-for-mwe-constitute); neden izahı ayrı bir anlamdır (wl-account-for-mwe-explain).

---

## 2. `wl-bring-about-mwe-cause` — **bring about** (`mwe` / `cause_to_happen`)

- **Version:** `1.0.0` · **Hash:** `a9ebc6c79e914ccccb7fbd28ae6474e3163be705d7476a7fe103085ca204969d` · **Polarity:** `contextual`
- **EN:** to cause a significant change, reform, transformation, or measurable outcome to occur
- **TR:** yol açmak, meydana getirmek, (büyük bir değişimi) gerçekleştirmek
- **Collocations:** `bring about a transformation` (köklü bir dönüşüm meydana getirmek) · `bring about lasting reform` (kalıcı reform gerçekleştirmek) · `bring about a decline in` (…da düşüşe yol açmak) · `bring about major changes` (büyük değişikliklere yol açmak)
- **Semantic Relations:** [near_synonym] `give rise to`: İkisi nedensellikte sıkça örtüşür; bring about özellikle büyük değişim ve reform yaratmada ('bring about reform'), give rise to ise yeni durum, tartışma veya olgu doğurmada öne çıkar. | [near_synonym] `trigger`: Trigger daha çok ani bir başlangıç tetiklemesini vurgular; bring about ise aşamalı ya da planlı bir etkiyle köklü bir değişimi meydana getirmeyi de kapsar. | [antonym] `ward off`: Ward off bir olayın veya zararın gerçekleşmesini önleyip savuşturmaktır; bring about ise o değişimin meydana gelmesini sağlamaktır. | [contrast] `stem from`: Nedensel yön tersidir: 'A brings about B' (A, B'yi meydana getirir); 'A stems from B' (A, B'den kaynaklanır).

### `wl-bring-about-mwe-cause-ch1` (context_hunt · `food_history` · key: `d`)
> The nineteenth-century expansion of refrigerated railcars _____ a lasting transformation in urban diets by allowing fresh dairy and meat to reach inland cities year-round.

- **a) `ruled out`** — _Olasılık dışı bırakmak, elemek anlamına gelir; soğutmalı vagonlar şehir beslenmesindeki kalıcı dönüşümü elemedi, bizzat başlattı._
- **b) `warded off`** — _Savuşturmak, önlemek anlamına gelir; taze süt ve etin yıl boyu ulaşmasıyla oluşan beslenme dönüşümünü engellemedi._
- **c) `put off`** — _Ertelemek anlamına gelir; soğutmalı vagonların şehir beslenmesinde yarattığı kalıcı dönüşümle çelişir._
- **d) `brought about`** **[CORRECT]** — _Doğru seçenek: Soğutmalı tren vagonlarının yaygınlaşmasının şehir beslenmesinde kalıcı bir dönüşüm meydana getirdiğini ifade eder._
- **e) `backed out of`** — _Bir sözden veya girişimden caymak anlamına gelir; cansız ulaşım teknolojisi ve 'a lasting transformation' nesnesiyle bağdaşmaz._

- **Signals:** [s1/collocation/induced_major_change] "a lasting transformation in urban diets" (H1); [s2/semantic_role/enabling_causal_mechanism] "by allowing fresh dairy and meat to reach inland cities year-round" (H2)
- **H1:** Soğutmalı tren vagonlarının taze süt ve eti yıl boyu iç şehirlere ulaştırarak 'a lasting transformation in urban diets' üzerinde oynadığı role dikkat edin.
- **H2:** Boşluk, geçmiş zamanda büyük ve kalıcı bir dönüşümü fiilen doğuran çok sözcüklü fiili gerektirir.
- **H3 (elim `b`):** 'warded off' bir durumu savuşturup önlemek demektir ve dönüşümün gerçekleşmesiyle çelişir; değişimi doğuran ifadeyi seçin.
- **Fit Explanation (TR):** Soğutmalı tren vagonlarının taze gıdayı yıl boyu iç şehirlere taşıyarak beslenmede kalıcı bir dönüşüm yaratması 'brought about a lasting transformation' eşdizimini gerektirir.

### `wl-bring-about-mwe-cause-ch2` (context_hunt · `public_health_policy` · key: `a`)
> Economists studying tobacco control found that steep excise taxes combined with plain packaging can _____ a measurable drop in adolescent smoking within five years.

- **a) `bring about`** **[CORRECT]** — _Doğru seçenek: Yüksek vergiler ile düz paketlemenin beş yıl içinde ergen sigara kullanımında ölçülebilir bir düşüş meydana getirebileceğini ifade eder._
- **b) `stem from`** — _…den kaynaklanmak anlamına gelir; yüksek vergiler sigara kullanımındaki düşüşten kaynaklanmaz, tam tersine o düşüşe neden olur._
- **c) `hold back`** — _Frenlemek, engellemek anlamına gelir; tütün kontrol politikaları sigara kullanımındaki düşüşü engellemez, hedefler._
- **d) `call off`** — _İptal etmek anlamına gelir; vergi ve paketleme politikaları 'a measurable drop' gibi bir istatistiksel düşüşü iptal etmez._
- **e) `refrain from`** — _…dan kaçınmak anlamına gelir; cansız vergi politikaları iradi kaçınma eylemi gösteremez._

- **Signals:** [s1/semantic_role/policy_intervention_cause] "steep excise taxes combined with plain packaging" (H1); [s2/collocation/policy_outcome] "a measurable drop in adolescent smoking" (H2)
- **H1:** Yüksek vergi ve düz paketleme uygulamaları ile beş yıl içindeki 'a measurable drop in adolescent smoking' arasındaki etki yönüne odaklanın.
- **H2:** 'can' yardımcı fiilinden sonra gelen yalın biçimli ifade, politikaların ölçülebilir bir düşüşü doğurduğunu anlatmalıdır.
- **H3 (elim `b`):** 'stem from' nedensel yönü ters çevirir (sonuçtan sebebe gider); oysa vergiler düşüşün sebebidir. Sonucu oluşturan ifadeyi seçin.
- **Fit Explanation (TR):** Yüksek vergi ve düz paketlemenin beş yıl içinde ergen sigara kullanımında ölçülebilir bir düşüş oluşturması 'can bring about a measurable drop' ifadesiyle anlatılır.

### `wl-bring-about-mwe-cause-wd1` (word_detective · `printing_history` · key: `e`)
> The spread of movable-type printing presses across fifteenth-century Europe brought about a sharp decline in book prices and accelerated the circulation of scientific treatises.

- **a) `postponed for several centuries`** — _Yüzyıllarca erteledi anlamına gelir; matbaanın kitap fiyatlarını hızla düşürmesi ve bilimsel metinlerin yayılmasını hızlandırmasıyla çelişir._
- **b) `concealed from university scholars`** — _Üniversite bilginlerinden gizledi anlamına gelir; bilimsel risalelerin dolaşımını hızlandırmasıyla çelişir._
- **c) `prevented from occurring across cities`** — _Şehirlerde gerçekleşmesini önledi anlamına gelir; matbaanın fiyat düşüşü üzerindeki olumlu etkisiyle zıttır._
- **d) `originated strictly as a result of`** — _Doğrudan …nın sonucu olarak doğdu anlamına gelir; nedensel yönü ters çevirir (matbaa fiyat düşüşünün sonucu değil sebebidir)._
- **e) `caused to happen or occur`** **[CORRECT]** — _Doğru seçenek: Hareketli harfli matbaanın yaygınlaşmasının kitap fiyatlarında keskin bir düşüş meydana getirdiğini tanımlar._

- **Signals:** [s1/semantic_role/technological_driver] "The spread of movable-type printing presses" (H1); [s2/discourse_relation/resulting_historical_shift] "a sharp decline in book prices and accelerated the circulation" (H2)
- **H1:** Hareketli harfli matbaaların yayılması ile kitap fiyatlarındaki keskin düşüş arasındaki sebep-sonuç yönüne dikkat edin.
- **H2:** Matbaanın yaygınlaşması bu fiyat düşüşünün sonucu değil, onu fiilen ortaya çıkaran nedenidir.
- **H3 (elim `d`):** 'originated strictly as a result of' neden-sonuç yönünü tersine çevirir; olayı meydana getiren anlamı seçin.
- **Fit Explanation (TR):** Hareketli harfli matbaaların yayılması kitap fiyatlarında keskin bir düşüş doğurduğundan 'brought about' ifadesi 'caused to happen or occur' anlamındadır.

### `wl-bring-about-mwe-cause-tr1` (transfer · `marine_restoration` · key: `b`)
> Coastal ecologists hoped that rebuilding salt marshes and oyster reefs would help _____ a gradual recovery in juvenile fish populations after decades of harbor dredging.

- **a) `ward off`** — _Savuşturmak, engellemek anlamına gelir; ekolojistler genç balık popülasyonlarının toparlanmasını engellemek değil sağlamak ister._
- **b) `bring about`** **[CORRECT]** — _Doğru seçenek: Tuzlu bataklıkların ve istiridye resiflerinin onarılmasının genç balık popülasyonlarında kademeli bir toparlanma meydana getirmesine yardımcı olacağını ifade eder._
- **c) `rule out`** — _Olasılık dışı bırakmak anlamına gelir; habitat onarımı balıkların toparlanmasını dışlamaz, mümkün kılar._
- **d) `break off`** — _Yarım kesmek, sonlandırmak anlamına gelir; ekolojik toparlanma umuduyla çelişir._
- **e) `back away from`** — _Geri çekilmek, uzaklaşmak anlamına gelir; habitat onarımının toparlanmayı başlatma amacıyla çelişir._

- **Signals:** [s1/semantic_role/restoration_action] "rebuilding salt marshes and oyster reefs" (H1); [s2/contextual_meaning_evidence/desired_ecological_change] "a gradual recovery in juvenile fish populations" (H2)
- **H1:** Tuzlu bataklık ve istiridye resiflerini onarmanın 'a gradual recovery in juvenile fish populations' hedefine nasıl hizmet etmesinin umulduğuna dikkat edin.
- **H2:** 'would help' yapısından sonra yalın biçimli, kademeli bir toparlanmayı fiilen ortaya çıkaran çok sözcüklü fiil gerekir.
- **H3 (elim `a`):** 'ward off' bir şeyi savuşturup uzaklaştırmak demektir ve toparlanma hedefiyle çelişir; değişimi gerçekleştiren ifadeyi seçin.
- **Fit Explanation (TR):** Bataklık ve istiridye resifi onarımının genç balık popülasyonlarında kademeli bir toparlanma yaratmasına yardımcı olması 'help bring about a gradual recovery' eşdizimiyle ifade edilir.

### `wl-bring-about-mwe-cause-ar1` (active_recall)
> Independent safety inspectors argued that mandatory whistle-blower protections could _____ meaningful reforms in hazardous mining operations.
- **Cue (TR):** (önemli bir değişimi veya reformu) meydana getirmek, sağlamak (2 kelime) · **Accepted:** `bring about` · **Letter Hint:** `b _ _ _ g a _ _ _ t (10 harf / 2 kelime)`
- **Explanation (TR):** Zorunlu ihbarcı korumasının madencilikte anlamlı reformlar meydana getirebileceği 'could bring about meaningful reforms' eşdizimiyle anlatılır.

### `wl-bring-about-mwe-cause-m1` (micro: collocation · key: `a`)
- **Prompt:** Hangi ifade 'kalıcı reform meydana getirmek' anlamında dilbilgisel olarak doğrudur?
  - a) bring about lasting reform **[CORRECT]**
  - b) bring about from lasting reform
- **Feedback:** 'Bring about' geçişli bir deyimsel fiildir ve araya 'from' almadan doğrudan nesnesini alır: 'bring about lasting reform'.

### `wl-bring-about-mwe-cause-m2` (micro: meaning_distinction · key: `b`)
- **Prompt:** 'Bring about' ile 'give rise to' arasındaki ilişki hakkında hangisi doğrudur?
  - a) İkisi zıt anlamlıdır; bring about bir süreci durdurur, give rise to ise başlatır.
  - b) İkisi nedensellikte sıkça örtüşür; bring about özellikle büyük değişim ve reform yaratmada sık kullanılır. **[CORRECT]**
- **Feedback:** Her iki ifade de bir sonuca yol açmayı anlatır ve pek çok bağlamda örtüşür; 'bring about' özellikle reform, dönüşüm ve yapısal değişimle sık eşdizim kurar.

---

## 3. `wl-give-rise-to-mwe-produce` — **give rise to** (`mwe` / `cause_to_exist`)

- **Version:** `1.0.0` · **Hash:** `eab3ed5d1e1c17eef2beb5769e5c4a4612adae79e25cdbd05593d532dbb04d86` · **Polarity:** `contextual`
- **EN:** to cause a situation, condition, dispute, concern, or phenomenon to emerge or exist
- **TR:** doğurmak, ortaya çıkarmak, (bir durum veya olguya) zemin hazırlayıp yol açmak
- **Collocations:** `give rise to concerns` (endişelere yol açmak / endişe doğurmak) · `give rise to debate` (tartışma doğurmak) · `give rise to complications` (komplikasyonlara yol açmak) · `give rise to disputes` (anlaşmazlıklara yol açmak)
- **Semantic Relations:** [near_synonym] `bring about`: İkisi nedensellikte sıkça örtüşür; give rise to özellikle yeni durum, endişe veya tartışma doğurmada ('give rise to debate'), bring about ise dönüşüm ve reform yaratmada öne çıkar. | [near_synonym] `generate`: Generate tek sözcüklü karşılıktır; give rise to akademik düzyazıda bir koşulun zincirleme olarak doğurduğu durum ve tartışmalar için resmi bir çok sözcüklü kalıptır. | [contrast] `stem from`: Nedensel yön tersidir: 'A gives rise to B' (A, B'yi doğurur); 'A stems from B' (A, B'den kaynaklanır). | [antonym] `put an end to`: Put an end to süren bir durumu sona erdirir; give rise to ise yeni bir durumun veya sorunun doğmasına neden olur.

### `wl-give-rise-to-mwe-produce-ch1` (context_hunt · `transboundary_water` · key: `e`)
> When an upstream country constructs a large hydroelectric dam without a water-sharing treaty, the reduced downstream flow frequently _____ diplomatic disputes among neighboring agricultural regions.

- **a) `stems from`** — _…den kaynaklanmak anlamına gelir; azalan nehir akışı diplomatik anlaşmazlıklardan kaynaklanmaz, tam tersine o anlaşmazlıkları doğurur._
- **b) `puts an end to`** — _Sona erdirmek anlamına gelir; antlaşmasız baraj inşasının azalttığı su akışı anlaşmazlıkları bitirmez, başlatır._
- **c) `complies with`** — _…ya uymak anlamına gelir; azalan nehir akışı diplomatik anlaşmazlıklara uymaz._
- **d) `steers clear of`** — _…dan uzak durmak anlamına gelir; cansız su akışı diplomatik gerilimlerden bilinçli biçimde kaçınamaz._
- **e) `gives rise to`** **[CORRECT]** — _Doğru seçenek: Antlaşmasız baraj nedeniyle azalan nehir akışının komşu tarım bölgeleri arasında sık sık diplomatik anlaşmazlıklar doğurduğunu ifade eder._

- **Signals:** [s1/semantic_role/conflict_trigger_condition] "constructs a large hydroelectric dam without a water-sharing treaty" (H1); [s2/collocation/emergent_conflict_object] "diplomatic disputes among neighboring agricultural regions" (H2)
- **H1:** Su paylaşım antlaşması olmadan kurulan barajın azalttığı akış ile 'diplomatic disputes' arasındaki sebep-sonuç yönüne odaklanın.
- **H2:** Tekil 'flow' öznesiyle uyumlu olarak diplomatik anlaşmazlıkların ortaya çıkmasına neden olan çok sözcüklü ifade gerekir.
- **H3 (elim `a`):** 'stems from' yönü ters çevirir (akış anlaşmazlıktan doğmaz, anlaşmazlık akışın azalmasından doğar); sonucu başlatan ifadeyi seçin.
- **Fit Explanation (TR):** Antlaşmasız baraj nedeniyle azalan nehir akışı komşu bölgeler arasında diplomatik anlaşmazlıklar doğurduğundan tekil özneyle uyumlu 'gives rise to' tek doğru seçenektir.

### `wl-give-rise-to-mwe-produce-ch2` (context_hunt · `clinical_cardiology` · key: `c`)
> Conflicting trial outcomes across three European cardiology centers have _____ renewed debate over whether routine daily aspirin therapy benefits low-risk adults.

- **a) `ruled out`** — _Olasılık dışı bırakmak, elemek anlamına gelir; çelişen klinik deney sonuçları tartışmayı elemez, aksine yeniden canlandırır._
- **b) `put an end to`** — _Sona erdirmek anlamına gelir; üç merkezin çelişkili bulguları 'renewed debate' (yenilenen tartışma) ifadesiyle çelişir._
- **c) `given rise to`** **[CORRECT]** — _Doğru seçenek: 'have given rise to renewed debate' kalıbıyla çelişkili deney sonuçlarının yeni bir bilimsel tartışma doğurduğunu ifade eder._
- **d) `shied away from`** — _…dan çekinmek, kaçınmak anlamına gelir; cansız deney sonuçları bir tartışmadan çekinemez._
- **e) `fallen short of`** — _…nın altında kalmak anlamına gelir; 'renewed debate' nesnesiyle anlamca uyuşmaz._

- **Signals:** [s1/semantic_role/contradictory_evidence_cause] "Conflicting trial outcomes across three European cardiology centers" (H1); [s2/collocation/emergent_discourse_collocate] "renewed debate over" (H2)
- **H1:** Üç kardiyoloji merkezinden gelen çelişkili bulguların 'renewed debate' üzerindeki etkisine dikkat edin.
- **H2:** 'have' yardımcı fiilinden sonra gelen geçmiş ortaçlı (V3) çok sözcüklü ifade, yeni bir tartışmanın doğmasına neden olmayı anlatmalıdır.
- **H3 (elim `b`):** 'put an end to' tartışmayı bitirmek demektir ve çelişkili sonuçların yeni tartışma başlatmasıyla çelişir; tartışma başlatan ifadeyi seçin.
- **Fit Explanation (TR):** Çelişkili klinik deney sonuçlarının rutin aspirin kullanımı üzerine yeni bir tartışma başlatması 'have given rise to renewed debate' eşdizimiyle tam örtüşür.

### `wl-give-rise-to-mwe-produce-wd1` (word_detective · `urban_climatology` · key: `d`)
> Replacing vegetated parkland with dark asphalt roofs and wide parking lots gives rise to localized urban heat islands that keep nighttime temperatures several degrees warmer than surrounding farmland.

- **a) `eliminates the thermal effect of`** — _Isıl etkisini ortadan kaldırır anlamına gelir; gece sıcaklıklarının birkaç derece daha sıcak kalmasıyla çelişir._
- **b) `originates directly from`** — _Doğrudan …den kaynaklanır anlamına gelir; nedensel yönü ters çevirir (asfaltlaşma ısı adasının sonucu değil sebebidir)._
- **c) `fails to keep pace with`** — _…nın hızına yetişemez anlamına gelir; kentsel ısı adasının oluşumunu karşılamaz._
- **d) `causes a phenomenon or condition to emerge`** **[CORRECT]** — _Doğru seçenek: Yeşil parkların koyu asfalt çatı ve otoparklara dönüşmesinin yerel kentsel ısı adası olgusunu ortaya çıkardığını tanımlar._
- **e) `shields residential neighborhoods against`** — _Yerleşim mahallelerini …ya karşı korur anlamına gelir; gece sıcaklıklarını yükseltmesiyle çelişir._

- **Signals:** [s1/semantic_role/physical_surface_cause] "Replacing vegetated parkland with dark asphalt roofs and wide parking lots" (H1); [s2/contextual_meaning_evidence/emergent_climate_phenomenon] "localized urban heat islands that keep nighttime temperatures several degrees warmer" (H2)
- **H1:** Yeşil alanların koyu asfaltla değiştirilmesi ile gece sıcaklıklarını yükselten kentsel ısı adaları arasındaki sebep-sonuç sırasına dikkat edin.
- **H2:** Asfaltlaşma kentsel ısı adalarının kaynağıdır; yani bu fiziksel olgunun var olmasına neden olmaktadır.
- **H3 (elim `b`):** 'originates directly from' sebep ve sonucu ters çevirir; yeni bir olgunun oluşmasına neden olan anlamı seçin.
- **Fit Explanation (TR):** Yeşil alanların asfaltla kaplanması yerel kentsel ısı adası olgusunu ortaya çıkardığından 'gives rise to' ifadesi 'causes a phenomenon or condition to emerge' anlamındadır.

### `wl-give-rise-to-mwe-produce-tr1` (transfer · `data_privacy` · key: `a`)
> Legal scholars warn that linking anonymous transit-card logs with public smartphone location feeds can _____ serious privacy vulnerabilities even when passengers' names are removed.

- **a) `give rise to`** **[CORRECT]** — _Doğru seçenek: İsimler silinse bile ulaşım kartı kayıtlarını telefon konum verileriyle eşleştirmenin ciddi gizlilik açıkları doğurabileceğini ifade eder._
- **b) `guard against`** — _…ya karşı korumak, önlem almak anlamına gelir; veri eşleştirmenin gizlilik açıkları yaratması uyarısıyla zıttır._
- **c) `do away with`** — _Ortadan kaldırmak, lağvetmek anlamına gelir; hukukçuların gizlilik açığı oluşacağı uyarısıyla çelişir._
- **d) `stem from`** — _…den kaynaklanmak anlamına gelir; veri kayıtlarını birleştirmek gizlilik açıklarından kaynaklanmaz, o açıkları yaratır._
- **e) `fall back on`** — _Zor durumda …ya başvurmak / bel bağlamak anlamına gelir; gizlilik zafiyeti doğurma bağlamıyla ilgisizdir._

- **Signals:** [s1/semantic_role/reidentification_trigger] "linking anonymous transit-card logs with public smartphone location feeds" (H1); [s2/contextual_meaning_evidence/emergent_security_risk] "serious privacy vulnerabilities even when passengers' names are removed" (H2)
- **H1:** Hukukçuların ulaşım kartı kayıtlarını telefon konum verileriyle birleştirme konusunda yaptığı 'serious privacy vulnerabilities' uyarısına odaklanın.
- **H2:** 'can' yardımcı fiilinden sonra gelen yalın biçimli ifade, ciddi gizlilik zafiyetlerinin oluşmasına neden olmayı anlatmalıdır.
- **H3 (elim `b`):** 'guard against' bir riske karşı korumak demektir ve hukukçuların uyarısıyla çelişir; riski oluşturan ifadeyi seçin.
- **Fit Explanation (TR):** Anonim ulaşım kartı kayıtlarının konum verileriyle birleştirilmesi ciddi gizlilik zafiyetleri doğurabileceğinden 'can give rise to serious privacy vulnerabilities' tek doğru seçenektir.

### `wl-give-rise-to-mwe-produce-ar1` (active_recall)
> Excessive freshwater pumping from coastal wells can _____ saltwater intrusion that renders nearby farmland unusable for decades.
- **Cue (TR):** (bir durum, sorun veya olguyu) doğurmak, ortaya çıkarmak (3 kelime) · **Accepted:** `give rise to` · **Letter Hint:** `g _ _ e r _ _ e t o (10 harf / 3 kelime)`
- **Explanation (TR):** Kıyı kuyularından aşırı tatlı su çekilmesinin tarım arazilerini kullanılmaz kılan tuzlu su girişimine yol açması 'can give rise to saltwater intrusion' ifadesiyle anlatılır.

### `wl-give-rise-to-mwe-produce-m1` (micro: collocation · key: `b`)
- **Prompt:** Hangi ifade 'ciddi endişeler doğurmak' anlamında doğru edatla kurulmuştur?
  - a) give rise of serious concerns
  - b) give rise to serious concerns **[CORRECT]**
- **Feedback:** Kalıp her zaman 'to' edatıyla biter: 'give rise to concerns / debate / complications'.

### `wl-give-rise-to-mwe-produce-m2` (micro: meaning_distinction · key: `a`)
- **Prompt:** 'Give rise to' ile 'stem from' arasındaki nedensel yön farkı hangisidir?
  - a) A gives rise to B (A, B'yi doğurur); A stems from B (A, B'den kaynaklanır). **[CORRECT]**
  - b) Her ikisi de sonuçtan sebebe giden aynı nedensel yönü ifade eder.
- **Feedback:** 'Give rise to' sebepten sonuca (A → B), 'stem from' ise sonuçtan sebebe (A ← B) yönelir.

---

## 4. `wl-at-the-expense-of-mwe-sacrifice` — **at the expense of** (`mwe` / `with_loss_to`)

- **Version:** `1.0.0` · **Hash:** `04b02616b81dcab41dc15e00591f794ebfd8e393dbfe31e68f2e07f71e6c0a2e` · **Polarity:** `negative`
- **EN:** in a way that harms, reduces, or sacrifices one thing in order to gain or benefit another
- **TR:** … pahasına, … zararına (bir şeyi elde ederken başkasını feda ederek)
- **Collocations:** `at the expense of quality` (kalite pahasına / kaliteden ödün vererek) · `at the expense of long-term` (uzun vadeli … pahasına) · `at the expense of public health` (halk sağlığı pahasına) · `at the expense of accuracy` (doğruluk pahasına)
- **Semantic Relations:** [near_synonym] `to the detriment of`: To the detriment of bir şeyin zararına sonuçlanmayı anlatır; at the expense of özellikle bir kazanım elde edilirken diğer bir unsurun feda edildiği değiş-tokuş (trade-off) ilişkisini vurgular. | [antonym] `for the benefit of`: For the benefit of bir unsurun yararına hareket etmektir; at the expense of ise onun zararına ve onu feda ederek ilerlemektir. | [antonym] `in favor of`: In favor of bir seçeneği destekleyip lehine tercih yapmaktır; at the expense of kaybeden ve zarar gören tarafı işaret eder. | [contrast] `in addition to`: In addition to iki unsuru birbirine zarar vermeden ekler; at the expense of bir kazancın diğerinden kayıp pahasına geldiğini belirtir.

### `wl-at-the-expense-of-mwe-sacrifice-ch1` (context_hunt · `agricultural_ecology` · key: `b`)
> Agronomists warned that chasing record single-season grain yields through heavy synthetic fertilizer use often boosts short-term harvests _____ long-term soil biodiversity and groundwater quality.

- **a) `for the benefit of`** — _…nın yararına anlamına gelir; aşırı sentetik gübre kullanımı toprak biyoçeşitliliği ve yeraltı suyu kalitesinin yararına değil zararınadır._
- **b) `at the expense of`** **[CORRECT]** — _Doğru seçenek: Kısa vadeli rekor hasatların uzun vadeli toprak biyoçeşitliliği ve yeraltı suyu kalitesi pahasına elde edildiğini ifade eder._
- **c) `in defense of`** — _…yı savunmak adına anlamına gelir; aşırı kimyasal gübrenin toprağa verdiği zararla çelişir._
- **d) `in accordance with`** — _… uyarınca, …ya uygun olarak anlamına gelir; 'long-term soil biodiversity' bir kural veya mevzuat değildir._
- **e) `on behalf of`** — _… adına (temsilen) anlamına gelir; kısa vadeli verim ile toprak sağlığı arasındaki feda ilişkisini karşılamaz._

- **Signals:** [s1/discourse_relation/short_term_gain] "boosts short-term harvests" (H1); [s2/semantic_polarity/sacrificed_long_term_value] "long-term soil biodiversity and groundwater quality" (H2)
- **H1:** Ziraat bilimcilerinin yaptığı uyarıda 'short-term harvests' ile 'long-term soil biodiversity and groundwater quality' arasındaki denge kaybına dikkat edin.
- **H2:** Boşluk, kısa vadeli kazanımın uzun vadeli ekolojik değerlerden ödün verilerek elde edildiğini gösteren edat öbeğini gerektirir.
- **H3 (elim `a`):** 'for the benefit of' yararına demektir ve aşırı sentetik gübre uyarısıyla çelişir; ödün verme anlamındaki öbeği seçin.
- **Fit Explanation (TR):** Aşırı sentetik gübreyle kısa vadeli hasat artışı sağlarken uzun vadeli toprak biyoçeşitliliği ve su kalitesinin feda edilmesi 'at the expense of' ifadesini gerektirir.

### `wl-at-the-expense-of-mwe-sacrifice-ch2` (context_hunt · `industrial_safety` · key: `d`)
> Internal auditors concluded that cutting preventative safety inspections inflated quarterly profit margins _____ plant reliability, ultimately triggering three costly refinery shutdowns.

- **a) `in support of`** — _…yı desteklemek amacıyla anlamına gelir; önleyici güvenlik denetimlerini kesmek tesis güvenilirliğini desteklemez, zedeler._
- **b) `for the sake of`** — _… uğruna, …yı korumak için anlamına gelir; üç maliyetli rafineri duruşuna yol açan kesinti tesis güvenilirliği uğruna yapılmamıştır._
- **c) `with the approval of`** — _…nın onayıyla anlamına gelir; cansız 'plant reliability' (tesis güvenilirliği) onay veremez._
- **d) `at the expense of`** **[CORRECT]** — _Doğru seçenek: Çeyreklik kâr marjlarının tesis güvenilirliği pahasına şişirildiğini ve bunun üç maliyetli duruşa yol açtığını ifade eder._
- **e) `in compliance with`** — _…ya uygun olarak anlamına gelir; önleyici güvenlik denetimlerini azaltmak tesis güvenilirliğiyle uyumlu değil ona aykırıdır._

- **Signals:** [s1/semantic_role/cost_cutting_gain] "cutting preventative safety inspections inflated quarterly profit margins" (H1); [s2/discourse_relation/resulting_harm_evidence] "ultimately triggering three costly refinery shutdowns" (H2)
- **H1:** Önleyici denetimlerin kesilmesiyle kâr marjının şişirilmesi ve ardından üç maliyetli rafineri duruşu yaşanması arasındaki bağa odaklanın.
- **H2:** Boşluk, kâr artışının tesis güvenilirliğini zedeleyerek elde edildiğini bildiren çok sözcüklü edat öbeğini gerektirir.
- **H3 (elim `a`):** 'in support of' desteklemek anlamına gelir ve rafinerinin üç kez durmasıyla çelişir; zarar/feda öbeğini seçin.
- **Fit Explanation (TR):** Önleyici denetimleri keserek çeyreklik kâr marjını artırmanın tesis güvenilirliğini feda edip üç rafineri duruşuna yol açması 'at the expense of plant reliability' ile anlatılır.

### `wl-at-the-expense-of-mwe-sacrifice-wd1` (word_detective · `education_policy` · key: `c`)
> Several curriculum committees cautioned that devoting every afternoon to standardized multiple-choice drills raised test scores at the expense of laboratory inquiry and extended writing skills.

- **a) `with generous financial sponsorship from`** — _Cömert mali sponsorlukla anlamına gelir; laboratuvar araştırması ve yazma becerileri sponsor değildir._
- **b) `in strict compliance with national rules on`** — _Ulusal kurallara sıkı uyum içinde anlamına gelir; müfredat komitelerinin uyarısıyla çelişir._
- **c) `in a way that sacrifices or harms`** **[CORRECT]** — _Doğru seçenek: Test puanlarının laboratuvar araştırması ve kapsamlı yazma becerilerinden ödün verilerek yükseltildiğini tanımlar._
- **d) `without any measurable impact upon`** — _Üzerinde ölçülebilir hiçbir etki olmadan anlamına gelir; her öğleden sonrayı test alıştırmasına ayırmanın yarattığı kaybı gizler._
- **e) `for the simultaneous improvement of`** — _Eş zamanlı gelişimi için anlamına gelir; test odaklı alıştırmaların diğer becerilere ayrılan zamanı azaltmasıyla çelişir._

- **Signals:** [s1/semantic_polarity/critical_warning_frame] "Several curriculum committees cautioned" (H1); [s2/discourse_relation/time_crowding_tradeoff] "devoting every afternoon to standardized multiple-choice drills" (H2)
- **H1:** Müfredat komitelerinin her öğleden sonrayı çoktan seçmeli testlere ayırma konusunda neden uyarıda bulunduğuna dikkat edin.
- **H2:** Test puanlarındaki yükseliş, laboratuvar araştırması ve yazma becerilerinden vazgeçilerek elde edilmektedir.
- **H3 (elim `e`):** 'for the simultaneous improvement of' aynı anda gelişme demektir ve komitelerin uyarısıyla çelişir; ödün verme tanımını seçin.
- **Fit Explanation (TR):** Her öğleden sonrayı test alıştırmalarına ayırarak puan yükseltmenin laboratuvar ve yazma becerilerini geriletmesi, 'at the expense of' öbeğinin 'in a way that sacrifices or harms' anlamını doğrular.

### `wl-at-the-expense-of-mwe-sacrifice-tr1` (transfer · `sports_medicine` · key: `e`)
> Sports cardiologists cautioned that extreme overnight weight cutting helps wrestlers qualify for a lighter division _____ cardiovascular hydration and reaction speed on match day.

- **a) `in favor of`** — _… lehine anlamına gelir; aşırı hızlı kilo düşme kalp-damar sıvı dengesi ve tepki hızı lehine değil aleyhinedir._
- **b) `in protection of`** — _…yı koruyarak anlamına gelir; spor kardiyologlarının sıvı kaybı ve performans düşüşü uyarısıyla çelişir._
- **c) `with the aid of`** — _…nın yardımıyla anlamına gelir; güreşçiler aşırı kilo düşmeyi sıvı dengesinin yardımıyla değil onu bozarak yapar._
- **d) `in harmony with`** — _… ile uyum içinde anlamına gelir; gece boyu aşırı kilo düşmenin fizyolojik zararıyla çelişir._
- **e) `at the expense of`** **[CORRECT]** — _Doğru seçenek: Daha hafif siklete girmek için yapılan aşırı kilo düşmenin maç günündeki kalp-damar sıvı dengesi ve tepki hızı pahasına gerçekleştiğini ifade eder._

- **Signals:** [s1/semantic_polarity/medical_risk_warning] "Sports cardiologists cautioned that extreme overnight weight cutting" (H1); [s2/discourse_relation/competitive_gain] "qualify for a lighter division" (H2)
- **H1:** Spor kardiyologlarının uyarısında daha hafif siklete girme kazancı ile maç günündeki sıvı dengesi ve tepki hızı arasındaki çatışmaya dikkat edin.
- **H2:** Boşluk, siklet avantajının fizyolojik sağlık ve tepki hızından ödün verilerek elde edildiğini gösteren edat öbeğini gerektirir.
- **H3 (elim `b`):** 'in protection of' korumak demektir ve kardiyologların risk uyarısıyla çelişir; ödün verme öbeğini seçin.
- **Fit Explanation (TR):** Aşırı kilo düşerek daha hafif siklete girmenin maç günündeki sıvı dengesi ve tepki hızını zedelemesi 'at the expense of' ifadesiyle tam örtüşür.

### `wl-at-the-expense-of-mwe-sacrifice-ar1` (active_recall)
> Expanding commuter expressways through historic downtown districts often speeds up suburban car traffic _____ pedestrian safety and neighborhood air quality.
- **Cue (TR):** … pahasına, … zararına (bir kazanım için başka bir değeri feda ederek) (4 kelime) · **Accepted:** `at the expense of` · **Letter Hint:** `at t_e e_____e of (14 harf / 4 kelime)`
- **Explanation (TR):** Banliyö araç trafiğini hızlandırırken yaya güvenliği ve hava kalitesini feda etme ilişkisi 'at the expense of' kalıbıyla ifade edilir.

### `wl-at-the-expense-of-mwe-sacrifice-m1` (micro: collocation · key: `a`)
- **Prompt:** Hangi kalıp 'uzun vadeli istikrar pahasına' anlamında İngilizcede doğrudur?
  - a) at the expense of long-term stability **[CORRECT]**
  - b) on the expense for long-term stability
- **Feedback:** Sabit edat kalıbı daima 'at the expense of' biçimindedir ('on ... for' kullanılmaz).

### `wl-at-the-expense-of-mwe-sacrifice-m2` (micro: meaning_distinction · key: `b`)
- **Prompt:** 'At the expense of' ifadesi bir cümlede hangi temel ilişkiyi kurar?
  - a) İki farklı hedefi hiçbir kayıp olmadan aynı anda başarmayı
  - b) Bir kazanım elde ederken başka bir değeri feda etmeyi veya zarara uğratmayı **[CORRECT]**
- **Feedback:** 'At the expense of' bir kazancın başka bir unsurun kaybı veya zararı pahasına gerçekleştiğini vurgulayan takas (trade-off) ifadesidir.

---

## 5. `wl-in-light-of-mwe-considering` — **in light of** (`mwe` / `considering_evidence`)

- **Version:** `1.0.0` · **Hash:** `668ef340ba47bda3e8432669a919d72572f70e071b54c56413bb9d5f76bdb03b` · **Polarity:** `neutral`
- **EN:** taking into consideration new evidence, findings, data, or changed circumstances
- **TR:** … ışığında, … göz önüne alındığında (yeni kanıt veya koşullar dikkate alınarak)
- **Collocations:** `in light of recent findings` (son bulgular ışığında) · `in light of new evidence` (yeni kanıtlar göz önüne alındığında) · `in light of these developments` (bu gelişmeler ışığında) · `in light of the data` (veriler ışığında)
- **Semantic Relations:** [near_synonym] `in view of`: In view of mevcut koşul veya gerekçeyi dikkate almayı belirtir; in light of özellikle yeni ortaya çıkan kanıt, veri veya bulguların karar ya da yorumu yeniden aydınlatmasını vurgular. | [near_synonym] `given`: Given tek sözcüklü ve daha kısa bir karşılıktır; in light of akademik raporlarda ve politika güncellemelerinde yeni bulgulara dayanan revizyonları çerçeveler. | [antonym] `regardless of`: Regardless of bir kanıtı veya koşulu hiç hesaba katmadan hareket etmektir; in light of ise tam tersine onu merkeze alarak karar vermektir. | [antonym] `in spite of`: In spite of bir bulguya veya engele rağmen zıt yönde ilerlemeyi anlatır; in light of ise bulguyla uyumlu adım atmayı bildirir.

### `wl-in-light-of-mwe-considering-ch1` (context_hunt · `seismic_engineering` · key: `a`)
> Municipal engineers tightened bridge reinforcement standards _____ recent seismic-mapping data showing that a previously unmapped fault runs directly beneath the river valley.

- **a) `in light of`** **[CORRECT]** — _Doğru seçenek: Nehir vadisinin altından daha önce haritalanmamış bir fay geçtiğini gösteren yeni sismik veriler ışığında köprü güçlendirme standartlarının sıkılaştırıldığını ifade eder._
- **b) `in opposition to`** — _…ya karşı çıkarak anlamına gelir; yeni fay verisi standartları sıkılaştırmaya karşı değil doğrudan gerekçedir._
- **c) `regardless of`** — _…dan bağımsız olarak, aldırmaksızın anlamına gelir; mühendislerin yeni sismik haritalamayı dikkate alarak standartları sıkılaştırmasıyla çelişir._
- **d) `contrary to`** — _…nın aksine anlamına gelir; yeni fay hattı bulgusuna karşı değil ona uygun olarak güçlendirme yapılmıştır._
- **e) `instead of`** — _…nın yerine anlamına gelir; güçlendirme standartları sismik verilerin yerine geçmez, onlara dayanılarak güncellenir._

- **Signals:** [s1/semantic_role/new_scientific_evidence] "recent seismic-mapping data showing that a previously unmapped fault runs directly beneath the river valley" (H1); [s2/discourse_relation/evidence_aligned_action] "tightened bridge reinforcement standards" (H2)
- **H1:** Köprü güçlendirme standartlarının sıkılaştırılması ile vadi altında yeni bir fay hattı gösteren son sismik veriler arasındaki uyum yönüne dikkat edin.
- **H2:** Mühendisler yeni veriye rağmen değil, tam aksine yeni veriyi dikkate alarak standartları sıkılaştırmıştır; buna uygun edat öbeği gerekir.
- **H3 (elim `b`):** 'in opposition to' karşı çıkarak demektir ve yeni fay bulgusuyla uyumlu güçlendirme kararıyla çelişir; kanıtı esas alan öbeği seçin.
- **Fit Explanation (TR):** Vadi altındaki yeni fay hattını gösteren son sismik veriler dikkate alınarak köprü güçlendirme standartlarının sıkılaştırılması 'in light of recent seismic-mapping data' ile anlatılır.

### `wl-in-light-of-mwe-considering-ch2` (context_hunt · `pediatric_hematology` · key: `c`)
> Pediatric hematologists revised their iron-supplementation guidelines _____ two large longitudinal trials showing that lower alternate-day doses were absorbed more effectively with fewer side effects.

- **a) `apart from`** — _…nın dışında, … hariç anlamına gelir; kılavuzların güncellenmesi iki büyük deneyin dışında bırakılmasıyla değil onlara dayanmasıyla gerçekleşmiştir._
- **b) `in opposition to`** — _…ya karşı çıkarak, muhalefet ederek anlamına gelir; daha etkili ve az yan etkili dozu gösteren deneylere karşı değil uygun olarak kılavuz yenilenmiştir._
- **c) `in light of`** **[CORRECT]** — _Doğru seçenek: Gün aşırı düşük dozun daha iyi emildiğini gösteren iki büyük uzunlamasına deney ışığında demir takviyesi kılavuzlarının güncellendiğini ifade eder._
- **d) `at the expense of`** — _… pahasına anlamına gelir; kılavuz revizyonu iki büyük klinik deneyi feda ederek yapılmamıştır._
- **e) `in contrast to`** — _…nın aksine, … ile tezat oluşturarak anlamına gelir; deney bulguları kılavuz güncellemesiyle tezat değil onun dayanağıdır._

- **Signals:** [s1/discourse_relation/updated_clinical_policy] "revised their iron-supplementation guidelines" (H1); [s2/semantic_role/motivating_trial_evidence] "two large longitudinal trials showing that lower alternate-day doses were absorbed more effectively" (H2)
- **H1:** Kılavuzların güncellenmesi ile daha etkili emilim gösteren iki büyük uzunlamasına klinik çalışma arasındaki ilişkiye odaklanın.
- **H2:** Boşluk, klinik kılavuz revizyonunun bu iki yeni çalışmanın bulgularını hesaba katarak yapıldığını bildiren edat öbeğini gerektirir.
- **H3 (elim `b`):** 'in opposition to' karşı çıkarak demektir ve kanıta dayalı kılavuz güncellemesiyle çelişir; yeni bulguları esas alan öbeği seçin.
- **Fit Explanation (TR):** Hematologların demir takviyesi kılavuzlarını iki büyük klinik çalışmanın yeni bulgularını dikkate alarak güncellemesi 'in light of' ifadesiyle tam örtüşür.

### `wl-in-light-of-mwe-considering-wd1` (word_detective · `bronze_age_archaeology` · key: `d`)
> Historians reevaluated trade links across the Bronze Age Mediterranean in light of newly decoded clay shipping tablets unearthed in coastal warehouses.

- **a) `without consulting or examining`** — _İncelemeden, danışmadan anlamına gelir; yeni çözülen kil tabletler yeniden değerlendirmenin doğrudan kaynağıdır._
- **b) `directly opposing the conclusions of`** — _Sonuçlarına doğrudan karşı çıkarak anlamına gelir; yeni bulunan tabletler tarihçilerin yeni yorumunu destekleyen kanıttır._
- **c) `as a permanent replacement for`** — _Kalıcı bir ikame olarak anlamına gelir; ticaret bağlarının yeniden değerlendirilmesi kil tabletlerin yerine geçmez._
- **d) `taking into consideration new evidence from`** **[CORRECT]** — _Doğru seçenek: Kıyı depolarında bulunan ve yeni çözülen kil sevkiyat tabletlerinin sunduğu yeni kanıtları dikkate alarak anlamını tanımlar._
- **e) `while deliberately concealing the contents of`** — _İçeriğini kasıtlı gizleyerek anlamına gelir; tarihçilerin tabletleri çözüp kullanmasıyla çelişir._

- **Signals:** [s1/discourse_relation/scholarly_revision] "Historians reevaluated trade links" (H1); [s2/contextual_meaning_evidence/fresh_archival_evidence] "newly decoded clay shipping tablets unearthed in coastal warehouses" (H2)
- **H1:** Tarihçilerin Tunç Çağı ticaret bağlarını yeniden değerlendirmesini tetikleyen yeni çözülmüş kil tabletlere dikkat edin.
- **H2:** Bu çok sözcüklü ifade, yeniden değerlendirmenin yeni ortaya çıkan tablet kanıtlarını temel aldığını gösterir.
- **H3 (elim `a`):** 'without consulting' tabletleri incelemeden demektir ve yeni çözülen kayıtların kullanılmasıyla çelişir; yeni kanıtı hesaba katma tanımını seçin.
- **Fit Explanation (TR):** Tarihçilerin Tunç Çağı ticaret bağlarını yeni çözülen kil tabletleri temel alarak yeniden değerlendirmesi, 'in light of' ifadesinin 'taking into consideration new evidence from' anlamını doğrular.

### `wl-in-light-of-mwe-considering-tr1` (transfer · `aviation_safety` · key: `b`)
> Aviation regulators shortened turbine-blade inspection intervals _____ metallurgical findings revealing microscopic fatigue cracks earlier than factory models had predicted.

- **a) `contrary to`** — _…nın aksine anlamına gelir; erken yorulma çatlaklarının saptanması denetim aralığını kısaltmaya zıt değil doğrudan sebeptir._
- **b) `in light of`** **[CORRECT]** — _Doğru seçenek: Mikroskobik yorulma çatlaklarının beklenenden erken oluştuğunu gösteren metalürji bulguları ışığında denetim aralıklarının kısaltıldığını ifade eder._
- **c) `regardless of`** — _…ya bakmaksızın anlamına gelir; havacılık kurumlarının metalürji bulgularına dayanarak önlem almasıyla çelişir._
- **d) `in return for`** — _… karşılığında anlamına gelir; denetim aralıklarının kısaltılması metalürji bulgularıyla yapılan ticari bir takas değildir._
- **e) `apart from`** — _… hariç, …nın dışında anlamına gelir; kararın doğrudan dayandığı metalürji bulgularını dışlamaz._

- **Signals:** [s1/discourse_relation/precautionary_revision] "shortened turbine-blade inspection intervals" (H1); [s2/semantic_role/decisive_technical_evidence] "metallurgical findings revealing microscopic fatigue cracks earlier than factory models had predicted" (H2)
- **H1:** Denetim aralıklarının kısaltılması ile yorulma çatlaklarının beklenenden erken göründüğünü ortaya koyan metalürji bulguları arasındaki uyuma dikkat edin.
- **H2:** Boşluk, düzenleyicilerin bu yeni teknik bulguları hesaba katarak daha sık denetim kararı aldığını anlatan edat öbeğini gerektirir.
- **H3 (elim `c`):** 'regardless of' bulguları hiç hesaba katmadan demektir ve erken çatlaklara karşı alınan önlemle çelişir; bulguyu temel alan öbeği seçin.
- **Fit Explanation (TR):** Beklenenden erken mikroskobik yorulma çatlakları gösteren metalürji bulguları dikkate alınarak denetim aralıklarının kısaltılması 'in light of metallurgical findings' ile ifade edilir.

### `wl-in-light-of-mwe-considering-ar1` (active_recall)
> Water-quality authorities lowered the permissible lead limit for older school pipes _____ updated toxicology evidence linking even trace exposure to learning deficits.
- **Cue (TR):** … ışığında, … göz önüne alındığında (yeni kanıt dikkate alınarak) (3 kelime) · **Accepted:** `in light of` · **Letter Hint:** `i n l _ _ _ t o f (9 harf / 3 kelime)`
- **Explanation (TR):** Güncel toksikoloji kanıtları dikkate alınarak eski okul borularındaki izin verilen kurşun sınırının düşürülmesi 'in light of updated toxicology evidence' ifadesiyle anlatılır.

### `wl-in-light-of-mwe-considering-m1` (micro: collocation · key: `b`)
- **Prompt:** Hangi ifade 'son kanıtlar ışığında' anlamında doğru edatla kurulmuştur?
  - a) in light from recent evidence
  - b) in light of recent evidence **[CORRECT]**
- **Feedback:** Kalıp her zaman 'of' edatıyla tamamlanır: 'in light of recent evidence / new data'.

### `wl-in-light-of-mwe-considering-m2` (micro: semantic_relation · key: `a`)
- **Prompt:** 'In light of' (kanıtı dikkate alarak) ifadesinin anlamca karşıtı hangisidir?
  - a) regardless of **[CORRECT]**
  - b) in view of
- **Feedback:** 'Regardless of' kanıtı veya koşulu hiç hesaba katmadan demektir ve 'in light of' ile zıttır; 'in view of' ise yakın anlamlıdır.

---

## 6. `wl-carry-out-mwe-conduct` — **carry out** (`mwe` / `conduct_research`)

- **Version:** `1.0.0` · **Hash:** `79a82a425b48f9a5b03e543076f91d7e527cabe7cd3ccde6d4906788ced1592e` · **Polarity:** `neutral`
- **EN:** to conduct, perform, or execute a planned study, experiment, inspection, survey, or procedure systematically
- **TR:** yürütmek, gerçekleştirmek, icra etmek (deney, araştırma, denetim, plan)
- **Collocations:** `carry out an experiment` (bir deney gerçekleştirmek) · `carry out a survey` (bir tarama / anket çalışması yürütmek) · `carry out inspections` (denetimler gerçekleştirmek) · `carry out a clinical trial` (klinik deney yürütmek)
- **Semantic Relations:** [near_synonym] `conduct`: Conduct tek sözcüklü resmi eşanlamlıdır ('conduct research'); carry out ise akademik İngilizcede araştırma, deney, denetim ve saha görevlerini fiilen uygulamada en yaygın deyimsel fiildir. | [near_synonym] `execute`: Execute özellikle önceden hazırlanmış bir teknik plan, komut veya prosedürün eksiksiz uygulanmasını öne çıkarır; carry out hem deney/araştırma hem saha çalışması için geniştir. | [antonym] `call off`: Call off planlanan bir çalışmayı veya deneyi iptal etmektir; carry out ise onu fiilen gerçekleştirmektir. | [antonym] `put off`: Put off bir görevi veya çalışmayı daha sonraya ertelemektir; carry out ise uygulamaya koymaktır.

### `wl-carry-out-mwe-conduct-ch1` (context_hunt · `marine_biology` · key: `d`)
> Oceanographers deployed autonomous underwater gliders to _____ a six-month acoustic survey of deep-sea whale migration corridors along the continental shelf.

- **a) `call off`** — _İptal etmek anlamına gelir; otonom sualtı planörleri altı aylık akustik taramayı iptal etmek için değil yapmak için konuşlandırılmıştır._
- **b) `rule out`** — _Olasılık dışı bırakmak anlamına gelir; sualtı planörleri bir araştırma taramasını olasılık dışı bırakmaz, yürütür._
- **c) `put off`** — _Ertelemek anlamına gelir; planörlerin sahaya konuşlandırılması taramayı ertelemek değil başlatıp yürütmek içindir._
- **d) `carry out`** **[CORRECT]** — _Doğru seçenek: Otonom sualtı planörlerinin derin deniz balina göç koridorlarında altı aylık bir akustik tarama yürütmek üzere konuşlandırıldığını ifade eder._
- **e) `back out of`** — _Bir taahhütten caymak anlamına gelir; oşinografların cihaz konuşlandırma amacıyla tamamen çelişir._

- **Signals:** [s1/semantic_role/field_deployment_instrument] "deployed autonomous underwater gliders" (H1); [s2/collocation/research_procedure_object] "a six-month acoustic survey" (H2)
- **H1:** Oşinografların otonom sualtı planörlerini altı aylık akustik tarama için sahaya konuşlandırma amacına dikkat edin.
- **H2:** 'to' mastar ekinden sonra, planlı bir bilimsel taramayı fiilen uygulamaya koymayı anlatan çok sözcüklü fiil gerekir.
- **H3 (elim `a`):** 'call off' iptal etmek demektir ve cihazların konuşlandırılmasıyla çelişir; çalışmayı icra etme ifadesini seçin.
- **Fit Explanation (TR):** Otonom sualtı planörlerinin altı aylık akustik balina göçü taramasını fiilen uygulaması 'carry out a six-month acoustic survey' eşdizimiyle anlatılır.

### `wl-carry-out-mwe-conduct-ch2` (context_hunt · `structural_engineering` · key: `b`)
> Before reopening the century-old suspension bridge to freight trucks, certified engineers _____ ultrasonic weld tests on every anchor cable and published a 120-page clearance report.

- **a) `called off`** — _İptal etti anlamına gelir; 120 sayfalık onay raporunun yayımlanması testlerin iptal edilmediğini, bizzat yapıldığını kanıtlar._
- **b) `carried out`** **[CORRECT]** — _Doğru seçenek: Sertifikalı mühendislerin her ana ankraj kablosunda ultrasonik kaynak testleri gerçekleştirdiğini ifade eder._
- **c) `put off`** — _Erteledi anlamına gelir; köprüyü kamyonlara açmadan önce 120 sayfalık rapor yayımlanmasıyla çelişir._
- **d) `backed out of`** — _Vazgeçti, geri çekildi anlamına gelir; testleri tamamlayıp kapsamlı rapor yayımlamalarıyla çelişir._
- **e) `gave up on`** — _Ümidini kesip bıraktı anlamına gelir; her ankraj kablosunun test edilip onay raporu hazırlanmasıyla çelişir._

- **Signals:** [s1/collocation/technical_inspection_object] "ultrasonic weld tests on every anchor cable" (H1); [s2/discourse_relation/completed_execution_proof] "published a 120-page clearance report" (H2)
- **H1:** Mühendislerin köprüyü yeniden açmadan önce 120 sayfalık bir onay raporu yayımlamasına dikkat edin.
- **H2:** Boşluk, her ankraj kablosunda ultrasonik kaynak testlerinin geçmiş zamanda eksiksiz uygulandığını anlatan çok sözcüklü fiili gerektirir.
- **H3 (elim `c`):** 'put off' ertelemek demektir ve 120 sayfalık raporun yayımlanmasıyla çelişir; testleri uygulama ifadesini seçin.
- **Fit Explanation (TR):** Sertifikalı mühendislerin tüm ankraj kablolarında ultrasonik kaynak testleri yapıp 120 sayfalık onay raporu yayımlaması 'carried out ultrasonic weld tests' ifadesini gerektirir.

### `wl-carry-out-mwe-conduct-wd1` (word_detective · `clinical_epidemiology` · key: `c`)
> Independent biostatisticians were commissioned to carry out a multi-center randomized trial evaluating whether home telemonitoring reduced thirty-day hospital readmissions.

- **a) `indefinitely postpone or suspend`** — _Süresiz ertelemek veya askıya almak anlamına gelir; bağımsız biyoistatistikçilerin çok merkezli deney için görevlendirilmesiyle çelişir._
- **b) `publicly refute the findings of`** — _Bulgularını alenen çürütmek anlamına gelir; henüz yürütülüp değerlendirme yapacak bir klinik deney için görevlendirmeyle uyuşmaz._
- **c) `conduct, perform, or execute`** **[CORRECT]** — _Doğru seçenek: Bağımsız biyoistatistikçilerin çok merkezli randomize klinik deneyi sistemli biçimde yürütmek üzere görevlendirildiğini tanımlar._
- **d) `eliminate as an impossible option`** — _İmkânsız bir seçenek olarak elemek anlamına gelir; deneyin gerçekleştirilmesi amacıyla çelişir._
- **e) `quietly withdraw funding from`** — _Sessizce fonunu çekmek anlamına gelir; uzmanların deneyi değerlendirmek üzere görevlendirilmesiyle çelişir._

- **Signals:** [s1/semantic_role/assigned_research_team] "Independent biostatisticians were commissioned" (H1); [s2/collocation/formal_study_object] "a multi-center randomized trial" (H2)
- **H1:** Bağımsız biyoistatistikçilerin 'a multi-center randomized trial' için görevlendirilme amacına dikkat edin.
- **H2:** Bu deyimsel fiil, planlı bir klinik deneyi veya bilimsel incelemeyi fiilen uygulamaya koymak anlamına gelir.
- **H3 (elim `a`):** 'indefinitely postpone' süresiz ertelemek demektir ve uzmanların görevlendirilmesiyle çelişir; deneyi icra etme tanımını seçin.
- **Fit Explanation (TR):** Bağımsız biyoistatistikçilerin çok merkezli randomize klinik deneyi gerçekleştirmek üzere görevlendirilmesi, 'carry out' ifadesinin 'conduct, perform, or execute' anlamını doğrular.

### `wl-carry-out-mwe-conduct-tr1` (transfer · `archaeological_fieldwork` · key: `e`)
> Because the medieval cistern lay beneath a busy subway interchange, excavations had to be _____ during overnight maintenance windows using hand trowels rather than heavy machinery.

- **a) `ruled out`** — _Olasılık dışı bırakılmak anlamına gelir; gece bakım aralıklarında el malalarıyla yapılması kazıların elenmediğini, fiilen yapıldığını gösterir._
- **b) `called off`** — _İptal edilmek anlamına gelir; ağır iş makineleri yerine el malalarıyla gece çalışılmasıyla çelişir._
- **c) `put off`** — _Ertelenmek anlamına gelir; cümle kazıların ne zaman ve hangi aletlerle ('using hand trowels') icra edildiğini belirtir._
- **d) `set aside`** — _Bir kenara bırakılmak, rafa kaldırılmak anlamına gelir; gece bakım aralıklarında el malalarıyla kazı yapılmasıyla çelişir._
- **e) `carried out`** **[CORRECT]** — _Doğru seçenek: Edilgen yapıda arkeolojik kazıların gece bakım aralıklarında ağır makineler yerine el malaları kullanılarak yürütülmek zorunda kalındığını ifade eder._

- **Signals:** [s1/syntactic_constraint/passive_obligation_frame] "excavations had to be" (H1); [s2/contextual_meaning_evidence/execution_method_and_schedule] "during overnight maintenance windows using hand trowels rather than heavy machinery" (H2)
- **H1:** Kazıların 'during overnight maintenance windows using hand trowels' biçiminde belirli bir zaman ve yöntemle yapılmasına dikkat edin.
- **H2:** 'had to be' edilgen yapısından sonra, saha kazılarının fiilen yerine getirildiğini bildiren geçmiş ortaçlı çok sözcüklü fiil gerekir.
- **H3 (elim `b`):** 'called off' iptal edilmek demektir ve el malalarıyla gece çalışılmasıyla çelişir; uygulama/icra ifadesini seçin.
- **Fit Explanation (TR):** Metro aktarma istasyonu altındaki kazıların gece bakım aralıklarında el malalarıyla yapılması zorunluluğu edilgen yapıda 'had to be carried out' ifadesini gerektirir.

### `wl-carry-out-mwe-conduct-ar1` (active_recall)
> The polar research station received a three-year grant to _____ continuous ice-core measurements of trapped greenhouse gases.
- **Cue (TR):** (bir araştırma, deney veya ölçümü) yürütmek, gerçekleştirmek (2 kelime) · **Accepted:** `carry out` · **Letter Hint:** `c _ _ _ y o _ t (8 harf / 2 kelime)`
- **Explanation (TR):** Kutup araştırma istasyonunun üç yıllık hibeyle kesintisiz buz çekirdeği ölçümleri yürütmesi 'to carry out continuous ice-core measurements' eşdizimiyle anlatılır.

### `wl-carry-out-mwe-conduct-m1` (micro: collocation · key: `a`)
- **Prompt:** Hangi eşdizim 'carry out' deyimsel fiilinin akademik İngilizcedeki doğal kullanımına örnektir?
  - a) carry out a longitudinal study **[CORRECT]**
  - b) carry out a sudden earthquake
- **Feedback:** 'Carry out' araştırma, deney, denetim veya anket gibi planlı ve iradi işlemlerle kullanılır; deprem gibi doğal afetlerle kullanılmaz.

### `wl-carry-out-mwe-conduct-m2` (micro: semantic_relation · key: `b`)
- **Prompt:** 'Carry out an inspection' (denetim gerçekleştirmek) ifadesinin anlamca karşıtı hangisidir?
  - a) conduct an inspection
  - b) call off an inspection **[CORRECT]**
- **Feedback:** 'Call off an inspection' denetimi iptal etmek demektir ve 'carry out' ile zıttır; 'conduct' ise yakın anlamlıdır.
