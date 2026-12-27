/* ============================================================================
   Section 5 — comparison and forward (46–53)
   ========================================================================== */
sec("fwd", "المقارنة وإلى الأمام", "Comparison and forward");

ana({ sec: "fwd", kw: "فجوة gap الأول العاشر ranking ترتيب",
  t: ["الفجوة بين الأول والعاشر", "The gap between first and tenth"],
  s: ["كم مرة يكبر أكبر بلد مانح عن البلد العاشر في الترتيب.",
      "How many times the largest provider country is bigger than the tenth."],
  ex: { what: ["بيقسم سجلات أكبر بلد على سجلات البلد العاشر في الترتيب.",
               "It divides the largest country's records by the tenth country's."],
        ana: ["زي ما تقارن أكبر محل في السوق بعاشر محل: النسبة بتوصف التفاوت، مش الفرق.",
              "Like comparing the biggest shop in a market with the tenth: the ratio describes inequality, not the difference."],
        why: ["بيوضح إن المكتبة مش بس مركّزة، لكن الفجوة بين القمة والوسط كبيرة، وده بيأثر على أي خطة تغطية.",
              "It shows the catalogue is not only concentrated but that the gap between the top and the middle is wide, which affects any coverage plan."] },
  run: function () {
    var a = CTYS[0], b = CTYS[9];
    return {
      html: figs([[t("الأول: " + ctyName(a.id), "First: " + a.id), nfmt(a.count), "", ""],
                  [t("العاشر: " + ctyName(b.id), "Tenth: " + b.id), nfmt(b.count), "", ""],
                  [t("النسبة", "Ratio"), fmt(a.count / b.count, 1) + "×", "", t("الأول ÷ العاشر", "first ÷ tenth")]]),
      f: "ratio = " + nfmt(a.count) + " ÷ " + nfmt(b.count) + " = " + fmt(a.count / b.count, 2),
      as: t("الترتيب بيتغير مع أي إضافة كبيرة، والأرقام مرتبطة بتاريخ اللقطة. البلد العاشر في هذه اللقطة هو " + b.id + ".",
            "The order changes with any large addition and the figures belong to the snapshot date. The tenth country in this snapshot is " + b.id + "."),
      cn: t("أكبر بلد أكبر من العاشر بـ " + fmt(a.count / b.count, 1) + " مرة. الفجوة دي بتفسّر ليه أي تحليل للمكتبة بيتحكم فيه عدد صغير من البلدان.",
            "The largest country is " + fmt(a.count / b.count, 1) + " times the tenth. That gap explains why a few countries dominate any analysis of the catalogue.")
    };
  }});

ana({ sec: "fwd", kw: "أكبر عشر بلدان top ten share نصيب",
  t: ["نصيب أكبر عشر بلدان", "The top ten countries' share"],
  s: ["مجموع سجلات أكبر عشر بلدان كنسبة من المكتبة.",
      "The top ten countries' combined records as a share of the catalogue."],
  ex: { what: ["بيجمع أكبر عشر بلدان ويقسمها على إجمالي المكتبة.",
               "It adds the top ten countries and divides by the catalogue total."],
        ana: ["زي ما تقول عشر مدن فيها نص سكان البلد: الباقي موجود، لكن القرار في العشر.",
              "Like saying ten cities hold half the country's population: the rest exists, but the decision sits with the ten."],
        why: ["بيقول إن التعامل مع عشر بلدان بيغطي معظم المكتبة، والباقي تفاصيل مهمة لكنها أصغر حجماً بكثير.",
              "It says that dealing with ten countries covers most of the catalogue, and the rest is important detail at a much smaller scale."] },
  run: function () {
    var top = CTYS.slice(0, 10), c = sum(top, function (x) { return x.count; });
    return {
      html: figs([[t("مجموع العشرة", "Top ten"), nfmt(c), "", pct(share(c, TOTAL), 1)],
                  [t("الباقي (37 بلداً)", "The rest (37 countries)"), nfmt(TOTAL - c), "", pct(share(TOTAL - c, TOTAL), 1)]]),
      f: "top10 = " + nfmt(c) + "\nshare = " + nfmt(c) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(c, TOTAL), 2),
      as: t("البلدان مرتّبة بالحجم، والعمود قابل للجمع لأن كل سجل له بلد واحد فقط.",
            "Countries are ordered by size, and the column is additive because each record has exactly one country."),
      cn: t("أكبر عشر بلدان بتمثل " + pct(share(c, TOTAL), 1) + " من المكتبة، والباقي " + pct(share(TOTAL - c, TOTAL), 1) +
            ". التغطية العملية ممكن تبدأ بالعشرة، لكن التنوع الحقيقي في الـ37 الباقيين.",
            "The top ten countries hold " + pct(share(c, TOTAL), 1) + " of the catalogue and the rest " + pct(share(TOTAL - c, TOTAL), 1) +
            ". Practical coverage can start with the ten, but real variety sits in the remaining 37.")
    };
  }});

ana({ sec: "fwd", kw: "متوسط وسيط median mean بلد حجم",
  t: ["متوسط حجم البلد مقابل وسيطه", "Mean country size against the median"],
  s: ["الفرق بين المتوسط والوسيط، وما يقوله عن شكل التوزيع.",
      "The difference between mean and median, and what it says about the distribution."],
  ex: { what: ["بيحسب متوسط سجلات البلد الواحد ووسيطها، ويقارن الرقمين.",
               "It computes the mean and the median records per country and compares them."],
        ana: ["زي ما تلاقي متوسط دخل حي أعلى من وسيطه: قليل من الناس بيرفعوا المتوسط، والوسيط بيوصف الشخص العادي.",
              "Like finding a neighbourhood's mean income above its median: a few people lift the mean, and the median describes the ordinary resident."],
        why: ["المتوسط لوحده مضلل في توزيع غير متماثل، والوسيط بيقول إن نصف البلدان صغيرة جداً.",
              "The mean alone misleads in an uneven distribution, and the median shows that half the countries are very small."] },
  run: function () {
    var vals = CTYS.map(function (c) { return c.count; });
    var mean = sum(vals) / vals.length, med = medianOf(vals);
    return {
      html: figs([[t("المتوسط", "Mean"), nfmt(mean), t("سجل", "records"), ""],
                  [t("الوسيط", "Median"), nfmt(med), t("سجل", "records"), ""],
                  [t("المتوسط ÷ الوسيط", "Mean ÷ median"), fmt(mean / med, 2), "", t("عدم تماثل", "skew")]]),
      f: "mean = " + nfmt(sum(vals)) + " ÷ " + vals.length + " = " + nfmt(mean) + "\nmedian = middle value of the 47 country counts = " + nfmt(med),
      as: t("الوسيط محسوب على 47 قيمة بلد، والبلدان متساوية الوزن فيه بغض النظر عن حجمها.",
            "The median is computed over 47 country values, weighting each country equally regardless of size."),
      cn: t("المتوسط " + nfmt(mean) + " والوسيط " + nfmt(med) + "، أي أن المتوسط " + fmt(mean / med, 1) +
            " ضعف الوسيط. نص البلدان عندها أقل من " + nfmt(med) + " سجل، وقليل من البلدان الكبيرة بيرفع المتوسط.",
            "The mean is " + nfmt(mean) + " and the median " + nfmt(med) + ", so the mean is " + fmt(mean / med, 1) +
            " times the median. Half the countries hold fewer than " + nfmt(med) + " records, and a few large ones lift the mean.")
    };
  }});

ana({ sec: "fwd", kw: "إسقاط projection 2030 نمو مستقبل",
  t: ["إسقاط المكتبة لعقد 2030 (سيناريو 3%)", "Projecting the catalogue's 2030s (3% scenario)"],
  s: ["إسقاط حسابي لعقد 2030 انطلاقاً من عقد 2010 المقاس بمعدل 3% لكل عقد.",
      "An arithmetic projection of the 2030s from the measured 2010s at 3% per decade."],
  src: "عقد 2010–2019 المقاس من السلسلة الزمنية، ومعدل نمو افتراضي 3% لكل عقد.",
  ex: { what: ["بياخد عدد السجلات المؤرخة في عقد 2010–2019، ويطبّق عليه نمواً مركّباً 3% لكل عقد لعقدين.",
               "It takes the dated records of the 2010–2019 decade and applies 3% compound growth per decade for two decades."],
        ana: ["زي ما تحسب إيجار بعد سنتين بزيادة 3% كل سنة: الحساب دقيق، والنتيجة احتمالية.",
              "Like working out rent in two years at 3% a year: the arithmetic is exact, the result is a possibility."],
        why: ["بيوضح حجم التغير الممكن لو استمر الاتجاه، ومش بيقول إنه هيستمر. الرقم إسقاط مكتوب عليه.",
              "It shows the possible size of change if the trend continued; it does not say it will. The number is labelled a projection."] },
  run: function () {
    var base = decRange(DEC, 2010, 2019)[0];
    var r = 0.03, steps = 2, p = base.count * Math.pow(1 + r, steps);
    return {
      html: figs([[t("عقد 2010 مقاس", "Measured 2010s"), nfmt(base.count), "", ""],
                  [t("إسقاط 2030s", "Projected 2030s"), nfmt(p), "", t("إسقاط، ليس قياساً", "projection, not a measurement")],
                  [t("الفرق", "Change"), (p - base.count >= 0 ? "+" : "") + nfmt(p - base.count), "", pct(share(p - base.count, base.count), 1)]]),
      f: "projected(2030s) = " + nfmt(base.count) + " × (1 + 0.03)^2\n                  = " + nfmt(p),
      as: t("المعدل 3% افتراض للعرض وليس اتجاهاً منشوراً من Europeana. الأساس عقد 2010 الكامل، وعقد 2020 مستبعد لأنه ناقص في اللقطة.",
            "The 3% rate is a display assumption, not a trend published by Europeana. The base is the complete 2010s decade; the 2020s are excluded because they are incomplete in the snapshot."),
      cn: t("لو استمر النمو 3% لكل عقد، عقد 2030 هيحمل حوالي " + nfmt(p) + " سجل، أي " + pct(share(p - base.count, base.count), 1) +
            " أكثر من عقد 2010. ده إسقاط حسابي، ومش تنبؤ.",
            "At 3% per decade the 2030s would hold about " + nfmt(p) + " records, " + pct(share(p - base.count, base.count), 1) +
            " more than the 2010s. This is arithmetic, not a forecast.")
    };
  }});

ana({ sec: "fwd", kw: "مصر إسقاط projection 2030 نمو",
  t: ["إسقاط سجلات مصر لعقد 2030", "Projecting Egypt's records to the 2030s"],
  s: ["إسقاط حسابي لسجلات مصر المؤرخة في عقد 2030 بمعدل 5% لكل عقد.",
      "An arithmetic projection of Egypt's dated records in the 2030s at 5% per decade."],
  ex: { what: ["بياخد سجلات مصر المؤرخة في عقد 2010 ويطبّق عليها 5% نمواً مركّباً لعقدين.",
               "It takes Egypt's dated records in the 2010s and applies 5% compound growth over two decades."],
        ana: ["زي ما تحسب كام صورة هتتجمع في أرشيف لو زادت 5% كل عشر سنين: رقم حسابي على افتراض.",
              "Like working out how many photos an archive will hold if it grows 5% every ten years: arithmetic on an assumption."],
        why: ["بيقول إن تغطية مصر لو استمرت بنفس الوتيرة هتفضل صغيرة نسبياً؛ التغيير الحقيقي محتاج إضافة مؤسسات مصرية.",
              "It says Egyptian coverage at the same pace stays relatively small; real change needs Egyptian institutions to join."] },
  run: function () {
    var base = decRange(SUB.Egypt.decades, 2010, 2019)[0];
    var r = 0.05, steps = 2, p = base.count * Math.pow(1 + r, steps);
    return {
      html: figs([[t("عقد 2010 مقاس", "Measured 2010s"), nfmt(base.count), "", ""],
                  [t("إسقاط 2030s", "Projected 2030s"), nfmt(p), "", t("إسقاط", "projection")],
                  [t("نصيبه من المكتبة", "Share of catalogue"), pct(share(p, TOTAL), 3), "", t("على إجمالي اليوم", "on today's total")]]),
      f: "projected = " + nfmt(base.count) + " × (1 + 0.05)^2 = " + nfmt(p) + "\nshare of today's catalogue = " + nfmt(p) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(p, TOTAL), 4),
      as: t("المعدل 5% افتراض، والأساس عقد 2010 الكامل لسجلات مصر. النصيب محسوب على إجمالي المكتبة اليوم، والمكتبة نفسها هتتغير.",
            "The 5% rate is an assumption and the base is Egypt's complete 2010s decade. The share uses today's catalogue total, and the catalogue itself will change."),
      cn: t("بمعدل 5% لكل عقد، سجلات مصر المؤرخة في عقد 2030 هتكون حوالي " + nfmt(p) + "، أي " + pct(share(p, TOTAL), 3) +
            " من المكتبة اليوم. حتى بمعدل أعلى، الحجم هيفضل صغير لأن القاعدة صغيرة.",
            "At 5% per decade Egypt's dated 2030s records would be about " + nfmt(p) + ", or " + pct(share(p, TOTAL), 3) +
            " of today's catalogue. Even at a higher rate the volume stays small because the base is small.")
    };
  }});

ana({ sec: "fwd", kw: "معدل مطلوب reverse target ضعف مضاعفة",
  t: ["إيه المعدل المطلوب لمضاعفة سجلات مصر؟", "What rate doubles Egypt's records?"],
  s: ["المعدل اللازم لعقدين ليصل عقد 2030 لضعف عقد 2010.",
      "The rate needed over two decades for the 2030s to reach twice the 2010s."],
  ex: { what: ["بيحسب المعدل المركّب اللي بيحوّل رقم عقد 2010 لضعفه في عقدين.",
               "It computes the compound rate that turns the 2010s figure into double over two decades."],
        ana: ["زي ما تسأل: كام في المية كل سنة لازم تكسبها عشان فلوسك تتضاعف في عشر سنين؟",
              "Like asking what annual return doubles your money in ten years."],
        why: ["بيحوّل هدفاً («نضاعف التغطية») إلى رقم واحد قابل للفحص، ومقارنته بالواقع.",
              "It turns a goal (“double the coverage”) into one testable number you can compare with reality."] },
  run: function () {
    var base = decRange(SUB.Egypt.decades, 2010, 2019)[0], steps = 2;
    var rate = Math.pow(2, 1 / steps) - 1;
    return {
      html: figs([[t("الأساس", "Base"), nfmt(base.count), "", t("عقد 2010", "2010s")],
                  [t("الهدف", "Target"), nfmt(base.count * 2), "", t("الضعف", "double")],
                  [t("المعدل المطلوب", "Rate needed"), pct(rate * 100, 1), t("لكل عقد", "per decade"), t("مركّب", "compound")]]),
      f: "rate = 2^(1 ÷ " + steps + ") − 1 = " + (rate * 100).toFixed(2) + "% per decade",
      as: t("الحساب على أساس مركّب لعقدين، ومش بياخد في الاعتبار إمكانية إضافة مؤسسة مصرية جديدة تغيّر الرقم بقفزة واحدة.",
            "The calculation is compound over two decades and does not consider that a new Egyptian institution could change the figure in one step."),
      cn: t("مضاعفة سجلات مصر في عقدين تحتاج " + pct(rate * 100, 1) + " لكل عقد. ده رقم معقول حسابياً، لكنه بيفترض استمرار النمو بنفس الشكل، وإضافة مؤسسة واحدة كبيرة ممكن تحققه أسرع.",
            "Doubling Egypt's records in two decades needs " + pct(rate * 100, 1) + " per decade. That is arithmetically modest, but it assumes the same kind of growth, and one large institution joining could achieve it faster.")
    };
  }});

ana({ sec: "fwd", kw: "سيناريو إعادة استخدام scenario open 60%",
  t: ["سيناريو: لو نسبة المفتوح زادت خمس نقاط", "Scenario: five points more open"],
  s: ["عدد السجلات الإضافية اللي تبقى مفتوحة لو زادت النسبة خمس نقاط مئوية.",
      "The extra records that become open if the share rises five percentage points."],
  ex: { what: ["بيضيف خمس نقاط مئوية لنسبة المفتوح الحالية، ويحسب كم سجل إضافي ده يمثل.",
               "It adds five percentage points to the current open share and computes how many extra records that represents."],
        ana: ["زي ما تحسب كام كتاب إضافي هيبقى متاح لو رفعت نسبة الكتب المفتوحة في المكتبة 5%: رقم واضح على إجمالي معروف.",
              "Like working out how many extra books become available if you lift a library's open share by 5%: a clear number on a known total."],
        why: ["بيحوّل هدفاً سياسياً إلى رقم ملموس، ويوضح إن الخمس نقاط تعني ملايين السجلات، وده يفسّر بطء التغيير.",
              "It turns a policy goal into a concrete number and shows five points means millions of records, which explains why change is slow."] },
  run: function () {
    var cur = openShare(ENT[0]), add = TOTAL * 5 / 100;
    return {
      html: figs([[t("النسبة الحالية", "Current share"), pct(cur, 2), "", ""],
                  [t("بعد خمس نقاط", "After five points"), pct(cur + 5, 2), "", ""],
                  [t("سجلات إضافية", "Extra records"), "+" + nfmt(add), "", t("حساب على الإجمالي", "computed on the total")]]),
      f: "extra = total × 5 ÷ 100 = " + nfmt(TOTAL) + " × 0.05 = " + nfmt(add),
      as: t("الحساب خطي على إجمالي المكتبة اليوم، ومش بياخد في الاعتبار أن السجلات الجديدة بتضيف بحقوق مختلفة.",
            "The calculation is linear on today's catalogue total and does not consider that new records arrive with different rights."),
      cn: t("خمس نقاط مئوية = " + nfmt(add) + " سجل إضافي مفتوح. رقم كبير جداً، وده بيوضح إن تحسين النسبة بيحتاج قرارات مؤسسات كتير مش حركة واحدة.",
            "Five percentage points is " + nfmt(add) + " extra open records. That is a very large number, which shows improving the share needs many institutions' decisions rather than one move.")
    };
  }});

ana({ sec: "fwd", kw: "حدود limits ما لا تقوله البيانات caveats",
  t: ["ما الذي لا تقوله هذه البيانات؟", "What these data do not say"],
  s: ["أربعة حدود محسوبة بالأرقام: السنة، والحقوق، والملف، والمعنى.",
      "Four limits shown with figures: the year, the rights, the file, and the meaning."],
  ex: { what: ["بيجمع أربع نسب من اللقطة توضح حدود أي استنتاج: نسبة بلا سنة، نسبة غير مفتوحة، نسبة بلا ملف، ونسبة السجلات في أكبر مؤسسة.",
               "It brings together four shares that bound any conclusion: without a year, not open, without a file, and the largest institution's share."],
        ana: ["زي ما تقرا ملصق على صورة: «مش واضح التاريخ، ومش مسموح النشر، والنسخة مفقودة». الملصق بيقول إيه اللي ماتبنِش عليه.",
              "Like reading a label on a photograph: date unclear, publication not allowed, copy missing. The label says what you cannot build on."],
        why: ["عشان أي قرار يتبني على المكتبة يعرف سقفه من الأول، بدل ما يكتشفه بعد شهور من العمل.",
              "So any decision built on the catalogue knows its ceiling from the start rather than discovering it months into the work."] },
  run: function () {
    return {
      html: figs([[t("بلا سنة", "No year"), pct(share(M.undated, TOTAL), 1), "", t("من المكتبة", "of the catalogue")],
                  [t("غير مفتوح", "Not open"), pct(share(TOTAL - reuseCount(ENT[0], "open"), TOTAL), 1), "", t("يحتاج فحص حقوق", "needs a rights check")],
                  [t("بلا ملف", "No file"), pct(share(mediaCount("false"), TOTAL), 1), "", t("وصف بلا مادة", "a description without material")]]) +
        tbl([t("الحد", "Limit"), t("الرقم", "Figure"), t("المعنى", "What it means")], [
        [t("بلا سنة إنشاء", "No creation year"), pct(share(M.undated, TOTAL), 1), t("أي تحليل زمني يخص الربع المؤرخ", "any time analysis covers the dated quarter")],
        [t("غير مفتوح", "Not open"), pct(share(TOTAL - reuseCount(ENT[0], "open"), TOTAL), 1), t("محتاج تحقق حقوق قبل الاستخدام", "needs a rights check before use")],
        [t("بلا ملف وسائط", "No media file"), pct(share(mediaCount("false"), TOTAL), 1), t("سجل وصفي بلا مادة بصرية", "a description without visual material")],
        [t("أكبر مؤسسة", "Largest institution"), pct(share(DPROVS[0].count, TOTAL), 1), t("قرار جهة واحدة بيأثر في المكتبة", "one organisation's decision moves the catalogue")]
      ]),
      f: "dated_gap = " + pct(share(M.undated, TOTAL), 2) + "\nnot_open = " + pct(share(TOTAL - reuseCount(ENT[0], "open"), TOTAL), 2) + "\nno_media = " + pct(share(mediaCount("false"), TOTAL), 2) + "\ntop_institution = " + pct(share(DPROVS[0].count, TOTAL), 2),
      as: t("الأرقام من نفس اللقطة ومن نفس التصنيفات المستخدمة في كل التحليلات السابقة، فمفيش رقم جديد هنا.",
            "Every figure comes from the same snapshot and the same classifications used in the earlier analyses; nothing new is introduced here."),
      cn: t("المكتبة مفيدة جداً للصور المفتوحة، وأقل فائدة لأي شيء يحتاج سنة مؤكدة أو صوتاً أو ملفاً عالي الجودة. القرار الصح هو اختيار الجزء المناسب منها، مش استخدامها كلها.",
            "The catalogue is very useful for open images and much less useful for anything needing a confirmed year, sound, or a high-quality file. The right decision is to pick the right part of it, not to use all of it.")
    };
  }});
