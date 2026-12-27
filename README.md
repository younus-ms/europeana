# يوروبيانا — Europeana

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** أي بلد أنتج أكثر؟ وما نسبة المادة الحرة الاستخدام؟
**Questions it answers:** Which country produced the most, and how much of it is openly reusable?

### تطبيق تحليل من فهرس التراث الثقافي الأوروبي — ملف HTML واحد يعمل بدون إنترنت

---

## بالعربي

### إيه ده؟
تطبيق واحد، ملف HTML واحد، بيفتح بالدبل كليك من غير إنترنت ومن غير تثبيت. جواه لقطة من **مجموعة بيانات Europeana** على بوابة data.europa.eu: فهرس وصفي لأكثر من **63.6 مليون** شيء تراثي رقمي من مؤسسات في **47 بلداً**.

الفهرس بيوصف الأشياء، ومش بينشرها: كل سجل بيقول مين صاحب الشيء، إيه نوعه، إيه حقوقه، وفين محفوظ.

**الملف:** `Europeana.html` (حوالي 515 كيلوبايت، البيانات مخزّنة جواه).

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | ثمانية أرقام رئيسية، أربع جمل محسوبة من الأرقام، رسم السجلات على عقود الزمن، جدول أكبر عشر بلدان مانحة، وشرح إيه اللي المكتبة دي بالظبط |
| السلاسل الزمنية | تختار المكتبة كلها أو بلداً أو مكاناً (مصر مثلاً)، وتشوف السجلات على عقود سنة الإنشاء، بجدول وقائمة العقود الفاضية |
| المقارنة | البلدان المانحة بالأشرطة والجدول (حجم، تركيب، انفتاح)، وجدول منفصل لتغطية الأماكن: مصر وجيرانها |
| محاكاة | آخر عقد كامل مقاس + معدل تختاره = إسقاط بمعادلة ظاهرة، مع حساب عكسي للمعدل المطلوب، وسيناريو لنسبة المفتوح |
| التحليلات | **106 تحليلاً مرقّماً** في 12 قسماً، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته |
| المصادر والمنهج | المصدر، الترخيص، حقوق الأشياء، طريقة السحب، مصر في المصدر، الحدود، وتنزيل كل الأرقام CSV |

### اللي طلبته وموجود
- **ملف واحد يفتح بالدبل كليك ويعمل أوفلاين** — اللقطة مخزّنة جوه الملف، مفيش أي طلب شبكة وقت التشغيل.
- **عربي وإنجليزي** بزر تبديل، **مع لغة افتراضية قابلة للتحديد** بتتحفظ في المتصفح، واتجاه RTL كامل.
- **شرح مبسط** (مطوي، يفتح بكليك) على **كل شاشة وكل رسم وكل جدول وكل تحكم وكل تحليل**: بيقيس إيه، مثال من الحياة، من أين تأتي الأرقام، وليه يهم.
- **كل رقم بيسمّي مؤشره وسنته**، ومكتوب تحته الاستعلام اللي جابه.
- **السنوات الناقصة فراغ مش صفر**: الخط بيقف عند العقد الفاضي، والجدول بيسمّي العقود الفاضية، والعقد الناقص (2020–2029) مكتوب عليه «ناقص» ومستبعد من الرسم.
- **الإسقاطات مكتوب عليها «إسقاط»** والمعادلة ظاهرة، ومفيش أي رقم إسقاط منسوب لـEuropeana.
- **مفيش ادعاء سببي**: التحليلات بتوصف وبتفرّق صريح بين الارتباط والسبب.

### التحليلات (106)
1. **المكتبة ككل (1–10):** الحجم ونصيب المؤسسة الواحدة، أكبر بلد، تركيز البلدان (HHI)، كام بلد بيمثل نص المكتبة، الذيل الطويل، تركيب الأنواع، نسبة الصور للنصوص، تركيز المجمّعات، مؤسسة واحدة أكبر من بلد، أكبر عشر مؤسسات.
2. **الزمن (11–20):** نسبة السجلات المؤرخة، أعلى عقد، القرن العشرون، القرن التاسع عشر، ما قبل 1500، المواد الحديثة، النمو بين قرنين، سنتان تحملان ثلث العقد، العقد الوسيط، المدى الزمني.
3. **الحقوق وإعادة الاستخدام (21–33):** نسبة المفتوح، المسموح تجارياً، المحفوظ الحقوق، الملكية العامة، غير التجاري، الحقوق حسب النوع، الصوت، أكثر وأقل بلد انفتاحاً، ارتباط الحجم بالانفتاح، الملفات، الصيغ، المجسّمات.
4. **مصر (34–45):** مصر كمكان، أين تذكر، الأنواع، البلدان الحاملة، المؤسسات، الزمن، مصر القديمة، القاهرة والإسكندرية، ترتيبها بين الجيران، الانفتاح، الملفات، اللغات.
5. **المقارنة وإلى الأمام (46–53):** الفجوة بين الأول والعاشر، نصيب العشرة، المتوسط والوسيط، إسقاط المكتبة، إسقاط مصر، المعدل المطلوب للمضاعفة، سيناريو الانفتاح، وما لا تقوله البيانات.
6. **التركيز والتفاوت (54–61):** معامل جيني على المؤسسات، HHI على ثلاث طبقات، مجمّع واحد بيضيف خمس المكتبة، مؤسسة واحدة أكبر من 42 بلداً، الـ42% اللي القائمة مش بتعرضها، ومجمّع واحد بيمسك 88% من بلد.
7. **مقارنة البلدان السبعة والأربعين (62–69):** مدى الانفتاح 11%–99%، ارتباط الحجم بالانفتاح (صفر)، تخصص البلدان، النوع الغالب في كل بلد، طريقتان للإغلاق، وترتيب الانفتاح مقابل ترتيب الحجم.
8. **الحقوق والملفات بعمق (70–77):** الفيديو أقل نوع انفتاحاً، تغطية الملفات بالنوع، 3.4 مليون سجل له صورة مصغرة وبلا ملف، عائلات الحقوق، والاستخدام التجاري، وشكل الإغلاق.
9. **اللغة (78–83):** ثلاث لغات تغطي النصف، إنتروبيا اللغات، السجلات متعددة اللغات، اللغات داخل كل نوع، ولغات سجلات مصر.
10. **شكل الزمن (84–91):** نصيب ما قبل 1800، أكبر قفزة بين عقدين ومش معناها، إنتروبيا العقود، 3D في العشرينات، الفيديو في 2010s، الصوت في الخمسينات، العقد الوسيط لكل نوع، وهبوط الأربعينات.
11. **المحاكاة والعكس (92–98):** الفيديو لـ30%، تغطية الملفات لـ95%، الصوت لـ10%، إسقاط 3D والفيديو، نفس المعدل بيحافظ على النسبة، والانفتاح لـ70%.
12. **مصر بعمق (99–106):** الفارق مع المكتبة في الانفتاح، تلتين السجلات من ثلاث مؤسسات، تغطية الملفات، توزيع الحقول، المدن، مصر القديمة، الترتيب بين الجيران، و95% بلا سنة.

### البيانات والمنهج
- **المصدر:** Europeana Foundation — مجموعة بيانات Europeana على data.europa.eu، عبر **واجهة Europeana البحثية** `https://api.europeana.eu/record/v2/search.json`.
- **الترخيص:** البيانات الوصفية تحت **CC0 1.0** (تنازل عن الحقوق، يسمح بالاستخدام التجاري). **الأشياء الرقمية نفسها** حقوقها في حقل الحقوق في كل سجل، ومش كلها مفتوح: 53.8% مفتوح، و18.2% محفوظ الحقوق، و17.3% علامة ملكية عامة.
- **تاريخ السحب:** 26 ديسمبر 2026، 17:06 UTC — مكتوب جوه البرنامج في صفحة المصادر.
- **450 طلباً** على الواجهة (325 في اللقطة الأولى + 125 في التوسعة)، كل رقم من طلب واحد محدد، والطلبات محفوظة في `data/queries.json` و`data/queries-ext.json`.
- **الفراغات:** أي سنة مش منشورة بتفضل فراغ. الرقم اللي مالوش سنة مش صفر.
- **مصر:** مش بلد مانح في Europeana (مفيش مؤسسة مصرية في قائمة البلدان)، لكنها موجودة كمكان في **119,481** سجل، وفي **161,880** سجل لو بحثنا في كل الحقول.

### التحقق
**36 رقماً** اتراجعوا **مستقلين**: طلب جديد لكل رقم من الواجهة (مش من اللقطة)، ومقارنة بالرقم اللي الصفحة بتعرضه فعلاً في متصفح حقيقي (Chrome headless، قراءة من الـDOM). **36/36 مطابق**. التفاصيل في `verify.py` و`data/verification.json`.

المراجعة كشفت غلطتين في البرنامج قبل التسليم (مش في بيانات Europeana): بطاقة «سجلات مفتوحة» كانت بتعرض 0.0% لأن اللقطة كانت بتخزّن قيم الـfacet باسم `id` والبرنامج بيدوّر على `label`؛ وجدول المقارنة كان بيعرض تركيب المكتبة كلها لبلدان مفيهاش تفصيل مسحوب. اتصلحوا الاتنين، والمراجعة البصرية للصور هي اللي كشفتهم.

### الملفات
```
Europeana.html             التطبيق (افتحه بالدبل كليك)
shots/                     12 صورة حقيقية من التطبيق (6 شاشات × عربي/إنجليزي)
build/shell.html           الهيكل والتنسيق
build/app.js               المحرك (بيانات، لغة، رسوم، شاشات، CSV، اختبار ذاتي)
build/ana/*.js             التحليلات (5 ملفات)
build/build.py             تجميع الملف الواحد
build_snapshot.py          سحب البيانات من الواجهة وبناء اللقطة
data/snapshot.json         اللقطة المخزّنة (نفسها المدمجة في الملف)
data/queries.json          كل استعلام اتطلب، بالحرف
data/verification.json     نتيجة التحقق المستقل
verify.py                  سكربت التحقق (API + المتصفح)
CODE-GUIDE.md              دليل الكود
LOG.md                     سجل المشروع
```

### ملاحظات تشغيل
- يفتح في Chrome أو Edge أو Firefox حديث. مفيش أي تثبيت.
- الأرقام كلها إنجليزية (1234.5) في الاتنين عربي وإنجليزي عشان النقل لـExcel مايتلغبطش.
- زر «تنزيل CSV» بينزّل ملف بترميز UTF-8 بعلامة BOM عشان يفتح عربي صح في Excel.
- اختبار ذاتي: افتح الملف بـ`?selftest=1` في آخر العنوان، هيعدّي على كل شاشة وكل تحكم وكل تحليل في اللغتين ويكتب النتيجة في الصفحة.

---

## English

### What this is
One HTML file that opens with a double click, works fully offline, and holds a snapshot of the **Europeana dataset** on the data.europa.eu portal: metadata descriptions of more than **63.6 million** digitised cultural-heritage objects from institutions in **47 countries**.

The catalogue describes objects; it does not publish them. Each record says who holds the object, what type it is, what its rights are, and where it sits.

**File:** `Europeana.html` (~515 KB, data embedded).

### Screens
| Screen | What it holds |
|---|---|
| Overview | Eight headline figures, four sentences computed from the numbers, records by decade, the ten largest provider countries, and what the catalogue actually is |
| Series | Choose the whole catalogue, a country or a place (Egypt, for example) and see records by creation decade, with a table and a list of empty decades |
| Comparison | Provider countries as bars and a table (size, mix, openness), plus a separate table of place coverage: Egypt and its neighbours |
| Simulation | The last complete measured decade + a rate you choose = a projection with the formula shown, plus the reverse calculation and an open-share scenario |
| Analyses | **106 numbered analyses** in twelve sections, each with its figures, formula, assumption and conclusion |
| Sources & method | Source, licence, object rights, how the data were downloaded, Egypt in the source, the limits, and a full CSV export |

### What was asked for, and is here
- **One file, double-click, offline** — the snapshot is stored inside the file; no network request at run time.
- **Arabic and English** with a switch, **plus a configurable default language** remembered by the browser, and full RTL.
- **A collapsed “Plain explanation” block** on every screen, chart, table, control and analysis: what it measures, an everyday analogy, where the numbers come from, why it matters.
- **Every figure names its indicator and its year**, with the query that produced it underneath.
- **Missing years stay gaps**: the line stops at an empty decade, the table names the empty decades, and the incomplete 2020–2029 decade is labelled “partial” and excluded from the charts.
- **Projections are labelled**, with the formula visible; no projected number is attributed to Europeana.
- **No causal claims** anywhere.

### Analyses (106)
1. **The catalogue as a whole (1–10):** size and what one institution holds, the largest country, country concentration (HHI), how many countries make up half the catalogue, the long tail, type mix, the image-to-text ratio, aggregator concentration, one institution larger than a country, the ten largest institutions.
2. **Time (11–20):** the share carrying a year, the peak decade, the twentieth century, the nineteenth century, before 1500, recent material, growth between two centuries, two years carrying a third of their decade, the median decade, the span.
3. **Rights and reuse (21–33):** the open share, commercial use, in-copyright material, the public domain, non-commercial material, rights by type, sound, the most and least open country, size against openness, media files, file formats, 3D.
4. **Egypt (34–45):** Egypt as a place, where it is mentioned, types, holding countries, institutions, time, Ancient Egypt, Cairo and Alexandria, its rank among neighbours, openness, files, languages.
5. **Comparison and forward (46–53):** the gap between first and tenth, the top ten's share, mean against median, projecting the catalogue, projecting Egypt, the rate needed to double, the open-share scenario, and what the data do not say.
6. **Concentration and inequality (54–61):** Gini over institutions, HHI on three layers, one aggregator adding a fifth of the catalogue, one institution larger than 42 countries, the 42% the list does not show, and one aggregator holding 88% of a country.
7. **Comparing all 47 countries (62–69):** openness from 11% to 99%, size against openness (no relationship), specialisation, the dominant type per country, two ways to be closed, and openness rank against size rank.
8. **Rights and files, deeper (70–77):** video as the least open type, file coverage by type, 3.4 million records with a thumbnail and no file, rights families, commercial use, and the shape of closure.
9. **Language (78–83):** three languages covering half, language entropy, multilingual records, languages inside each type, and the languages of Egypt's records.
10. **The shape of time (84–91):** the pre-1800 share, the largest jump between decades and what it does not mean, decade entropy, 3D in the 2020s, video in the 2010s, sound in the 1950s, the median decade by type, and the 1940s dip.
11. **Simulation and reverse (92–98):** video to 30%, file coverage to 95%, sound to 10%, projecting 3D and video, why one rate keeps the mix, and openness to 70%.
12. **Egypt in depth (99–106):** the openness premium, two-thirds of the records from three institutions, file coverage, the field spread, the cities, Ancient Egypt, the neighbours' ranking, and the 95% with no year.

### Data and method
- **Source:** Europeana Foundation — the Europeana dataset on data.europa.eu, through the **Europeana Search API** `https://api.europeana.eu/record/v2/search.json`.
- **Licence:** the metadata is **CC0 1.0** (public-domain dedication, commercial use allowed). The **digital objects themselves** carry their rights in each record's rights field and are not all open: 53.8% open, 18.2% in copyright, 17.3% public-domain mark.
- **Snapshot:** 26 December 2026, 17:06 UTC, written on the sources screen inside the app.
- **450 requests** (325 in the first pull, 125 in the extension), one per figure, stored in `data/queries.json` and `data/queries-ext.json`.
- **Gaps:** a year the source does not publish stays a gap; a record without a year is not a zero.
- **Egypt:** not a provider country in Europeana (no Egyptian institution appears in the country list), but present as a place in **119,481** records and in **161,880** records when every field is searched.

### Verification
**36 figures** were checked **independently**: a fresh API request per figure (not the stored snapshot), compared with the number the page actually renders in a real browser (headless Chrome, reading the DOM). **36/36 match**. Details in `verify.py` and `data/verification.json`.

The check caught two bugs in the app before delivery (not in Europeana's data): the “open records” card showed 0.0% because the snapshot stored facet values under `id` while the app looked for `label`; and the comparison table showed catalogue-wide type mix for countries whose cross-tab was not pulled. Both were fixed; the visual review of the screenshots is what surfaced them.

### Files
```
Europeana.html             the app (double-click to open)
shots/                     12 real screenshots (6 screens × AR/EN), re-shot after the upgrade
build/shell.html           shell and styles
build/app.js               engine (data, language, charts, screens, CSV, self-test)
build/ana/*.js             the analyses (5 files)
build/build.py             single-file build
build_snapshot.py          API fetch and snapshot build
data/snapshot.json         stored snapshot (the same one embedded in the app)
data/queries.json          every request made, verbatim
data/verification.json     independent verification result
verify.py                  verification script (API + browser)
CODE-GUIDE.md              code guide
LOG.md                     project log
```

### Running notes
- Opens in a current Chrome, Edge or Firefox. No installation.
- Numbers use Latin digits in both languages so they paste into Excel cleanly.
- “Download CSV” writes UTF-8 with a BOM so Arabic opens correctly in Excel.
- Self-test: open the file with `?selftest=1` appended and it walks every screen, control and analysis in both languages, then writes the result into the page.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/app/Europeana.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/app/Europeana.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
