/* ============================================================================
   Section 2 — time (11–20)
   ========================================================================== */
sec("time", "الزمن", "Time");

ana({ sec: "time", kw: "سنة مؤرخ undated dated سنة مفقودة",
  t: ["كم سجل له سنة أصلاً؟", "How many records carry a year at all?"],
  s: ["السجلات اللي فيها سنة إنشاء منشورة مقابل اللي مفيهاش، ومطابقة الأرقام.",
      "Records with a published creation year against those without, and whether the two add up."],
  src: "استعلامان: * مع فلتر السنة [0000 TO 2099]، و* NOT YEAR:* — والمقارنة بإجمالي المكتبة.",
  ex: { what: ["بيعد السجلات اللي ليها سنة في حقل السنة، والسجلات اللي مفيهاش، ويقارن مجموعهم بإجمالي المكتبة.",
               "It counts records with a year in the year field, records without one, and compares their sum with the catalogue total."],
        ana: ["زي ما تعد كتب مكتبة: كام كتاب عليه تاريخ طباعة وكام لأ. اللي مالوش تاريخ مش معناه قديم، معناه مش معروف.",
              "Like counting a library's books: how many carry a printing date and how many do not. No date does not mean old; it means unknown."],
        why: ["لأن كل تحليل زمني في البرنامج بيخص النسبة المؤرخة بس. الرقم ده بيقول لك حجم اللي بتتكلم عنه فعلاً.",
              "Because every time analysis here covers the dated share only. This figure says how much of the catalogue you are actually talking about."] },
  run: function () {
    var s = M.dated + M.undated, gap = TOTAL - s;
    return {
      html: figs([[t("سجلات لها سنة", "With a year"), nfmt(M.dated), "", pct(share(M.dated, TOTAL), 2)],
                  [t("بلا سنة", "Without a year"), nfmt(M.undated), "", pct(share(M.undated, TOTAL), 2)],
                  [t("المجموع", "Sum"), nfmt(s), "", pct(share(s, TOTAL), 2)],
                  [t("فرق عن الإجمالي", "Gap to total"), nfmt(gap), "", pct(share(gap, TOTAL), 3)]]),
      f: "with_year    = count(query * AND YEAR:[0000 TO 2099]) = " + nfmt(M.dated) + "\n" +
         "without_year = count(query * NOT YEAR:*)              = " + nfmt(M.undated) + "\n" +
         "sum = " + nfmt(s) + "   total = " + nfmt(TOTAL) + "   gap = " + nfmt(gap),
      as: t("الفرق " + nfmt(gap) + " سجل (" + pct(share(gap, TOTAL), 2) + ") هو سجلات ليها قيمة سنة لكنها خارج المدى 0000–2099 أو بصيغة غير رقمية، فمادخلتش في أي من العدّين. البرنامج بيسيبها كما هي ومش بيوزعها.",
            "The gap of " + nfmt(gap) + " records (" + pct(share(gap, TOTAL), 2) + ") holds records that do have a year value but outside 0000–2099 or in a non-numeric form, so they fall into neither count. The app leaves them as they are and does not allocate them."),
      cn: t("حوالي ثلاثة أرباع المكتبة (" + pct(share(M.undated, TOTAL), 1) + ") مفيهاش سنة منشورة. أي رقم في القسم ده أو في الرسم الزمني بيتكلم عن " +
            nfmt(M.dated) + " سجل بس، ومش عن المكتبة كلها. الفرق الصغير (" + pct(share(gap, TOTAL), 2) + ") مذكور ومش مخفي.",
            "About three quarters of the catalogue (" + pct(share(M.undated, TOTAL), 1) + ") carry no published year. Every figure in this section and in the time chart describes " +
            nfmt(M.dated) + " records only, not the whole catalogue. The small gap (" + pct(share(gap, TOTAL), 2) + ") is named rather than hidden.")
    };
  }});

ana({ sec: "time", kw: "أعلى عقد peak decade 1910",
  t: ["أعلى عقد في التاريخ", "The peak decade"],
  s: ["العقد اللي فيه أكبر عدد سجلات مؤرخة، ونصيبه من السجلات المؤرخة.",
      "The decade holding the most dated records, and its share of dated records."],
  ex: { what: ["بيجد العقد اللي فيه أكبر عدد من السجلات اللي ليها سنة إنشاء.",
               "It finds the decade with the largest number of records carrying a creation year."],
        ana: ["زي ما تلاقي سنة معينة اتولد فيها أكبر عدد من الناس في بلد: مش لأنها أحسن سنة، لكن لأنها اللي فيها أكبر جيل.",
              "Like finding the year with the most births in a country: not the best year, just the year of the biggest cohort."],
        why: ["بيقول أي فترة تاريخية اتغطت أكتر في الرقمنة، وده بيعكس أولويات المؤسسات مش أهمية الفترة نفسها.",
              "It shows which historical period got digitised most, which reflects institutions' priorities rather than the period's importance."] },
  run: function () {
    var pk = decPeak(DEC), dt = decTotal(DEC);
    var prev = DEC[DEC.indexOf(pk) - 1], next = DEC[DEC.indexOf(pk) + 1];
    return {
      html: figs([[t("العقد", "Decade"), pk.from + "–" + pk.to, "", ""],
                  [t("سجلات", "Records"), nfmt(pk.count), "", pct(share(pk.count, dt), 2) + t(" من المؤرخة", " of dated")],
                  [t("العقد السابق", "Previous"), prev ? nfmt(prev.count) : "—", "", prev ? prev.from + "–" + prev.to : ""],
                  [t("العقد التالي", "Next"), next ? nfmt(next.count) : "—", "", next ? next.from + "–" + next.to : ""]]),
      f: "peak = argmax(records per decade)\n     = " + pk.from + "–" + pk.to + " with " + nfmt(pk.count) + " records\n" +
         "share of dated = " + nfmt(pk.count) + " ÷ " + nfmt(dt) + " = " + pct(share(pk.count, dt), 2),
      as: t("الحساب على السجلات اللي ليها سنة فقط. العقد 2020–2029 ناقص في اللقطة (ديسمبر " + (M.snapshot_utc || "").slice(0, 4) + ") فمش داخل في المقارنة كعقد كامل.",
            "The calculation covers dated records only. The 2020–2029 decade is incomplete in the snapshot (December " + (M.snapshot_utc || "").slice(0, 4) + "), so it is not compared as a full decade."),
      cn: t("أعلى عقد هو " + pk.from + "–" + pk.to + " بـ " + nfmt(pk.count) + " سجل، أي " + pct(share(pk.count, dt), 2) +
            " من كل السجلات المؤرخة. الفترة دي هي اللي اتصوّرت واتسجلت أكتر في المؤسسات الأوروبية، وده مش دليل على إنها أهم فترة تاريخياً.",
            "The peak decade is " + pk.from + "–" + pk.to + " with " + nfmt(pk.count) + " records, " + pct(share(pk.count, dt), 2) +
            " of all dated records. This is the period European institutions photographed and catalogued most, which is not evidence that it mattered most historically.")
    };
  }});

ana({ sec: "time", kw: "القرن العشرين twentieth century 1900",
  t: ["نصيب القرن العشرين", "The twentieth century's share"],
  s: ["مجموع عقود 1900–1999 كنسبة من كل السجلات المؤرخة.",
      "The decades 1900–1999 added together, as a share of all dated records."],
  ex: { what: ["بيجمع سجلات عشر عقود من 1900 لـ1999 ويقسمها على مجموع السجلات المؤرخة.",
               "It adds the records of the ten decades from 1900 to 1999 and divides by all dated records."],
        ana: ["زي ما تقول إن نص صور العيلة من فترة واحدة: مش لأن الفترة أهم، لكن لأنها الفترة اللي اتصوّرت فيها أكتر.",
              "Like saying half the family photos come from one period: not because that period mattered most, but because it was photographed most."],
        why: ["بيوضح إن الرقمنة بتميل للقرن العشرين، وده بيفسّر ليه الصور الفوتوغرافية هي أكبر مكوّن في المكتبة.",
              "It shows digitisation leans toward the twentieth century, which explains why photographs are the catalogue's largest component."] },
  run: function () {
    var c = sum(decRange(DEC, 1900, 1999), function (x) { return x.count; }), dt = decTotal(DEC);
    return {
      html: figs([[t("سجلات 1900–1999", "Records 1900–1999"), nfmt(c), "", pct(share(c, dt), 1) + t(" من المؤرخة", " of dated")],
                  [t("باقي الفترات", "All other periods"), nfmt(dt - c), "", pct(share(dt - c, dt), 1)]]),
      f: "sum(1900..1999) = " + nfmt(c) + "\nshare = " + nfmt(c) + " ÷ " + nfmt(dt) + " = " + pct(share(c, dt), 2),
      as: t("المقام هو مجموع السجلات في السلسلة الزمنية (" + nfmt(dt) + ") وليس عدد السجلات المؤرخة (" + nfmt(M.dated) + ")، لأن السجل ممكن يحمل أكثر من سنة. الفرق " + nfmt(dt - M.dated) + " سجل مذكور في صفحة المصادر.",
            "The denominator is the sum of the time series (" + nfmt(dt) + "), not the count of dated records (" + nfmt(M.dated) + "), because a record can carry more than one year. The difference of " + nfmt(dt - M.dated) + " is named on the sources screen."),
      cn: t("القرن العشرين لوحده بيمثل " + pct(share(c, dt), 1) + " من السجلات المؤرخة. ده بيفسّر التركيز على الصور: التصوير الفوتوغرافي الجماهيري بدأ في القرن العشرين.",
            "The twentieth century alone is " + pct(share(c, dt), 1) + " of dated records. That explains the weight of images: mass photography began in that century.")
    };
  }});

ana({ sec: "time", kw: "القرن التاسع عشر nineteenth 1800",
  t: ["نصيب القرن التاسع عشر", "The nineteenth century's share"],
  s: ["مجموع عقود 1800–1899 كنسبة من السجلات المؤرخة، ومقارنته بالقرن العشرين.",
      "The decades 1800–1899 as a share of dated records, compared with the twentieth century."],
  ex: { what: ["بيجمع سجلات القرن التاسع عشر ويقارنها بالقرن العشرين.",
               "It adds the nineteenth century's records and compares them with the twentieth."],
        ana: ["زي ما تقارن عدد صور جدك بصور أبوك: الاتنين موجودين، لكن الكاميرا كانت أقل.",
              "Like comparing your grandfather's photos with your father's: both exist, but cameras were rarer."],
        why: ["بيوضح إن المادة القديمة موجودة لكنها أقل، وده مهم لو بتدور على مواد نادرة أو على تغطية تاريخية بعيدة.",
              "It shows older material is present but thinner, which matters if you are looking for rare items or deep historical coverage."] },
  run: function () {
    var c19 = sum(decRange(DEC, 1800, 1899), function (x) { return x.count; });
    var c20 = sum(decRange(DEC, 1900, 1999), function (x) { return x.count; });
    var dt = decTotal(DEC);
    return {
      html: figs([[t("القرن التاسع عشر", "19th century"), nfmt(c19), "", pct(share(c19, dt), 1)],
                  [t("القرن العشرون", "20th century"), nfmt(c20), "", pct(share(c20, dt), 1)],
                  [t("النسبة", "Ratio"), fmt(c20 / c19, 2), t("ضعف", "times"), t("العشرين ÷ التاسع عشر", "20th ÷ 19th")]]),
      f: "19th = " + nfmt(c19) + "  20th = " + nfmt(c20) + "\nratio = " + nfmt(c20) + " ÷ " + nfmt(c19) + " = " + fmt(c20 / c19, 3),
      as: t("نفس ملاحظة التحليل السابق: المقام مجموع السلسلة وليس عدد السجلات المؤرخة، بسبب تعدد السنين في السجل الواحد.",
            "Same note as the previous analysis: the denominator is the series sum rather than the dated-record count, because one record can carry several years."),
      cn: t("القرن العشرون أكبر من التاسع عشر بـ " + fmt(c20 / c19, 2) + " مرة. المادة القديمة موجودة (" + nfmt(c19) + " سجل) لكنها مش العمود الفقري للمكتبة.",
            "The twentieth century is " + fmt(c20 / c19, 2) + " times the nineteenth. Older material exists (" + nfmt(c19) + " records) but it is not the catalogue's backbone.")
    };
  }});

ana({ sec: "time", kw: "قبل 1500 مخطوطات medieval قديم",
  t: ["ما قبل 1500: أقدم ما في المكتبة", "Before 1500: the oldest material"],
  s: ["سجلات العقود من 1400 لـ1499، وأقدم عقد ظاهر في السلسلة.",
      "Records in the 1400–1499 decades, and the earliest decade the series shows."],
  ex: { what: ["بيجمع سجلات العقود قبل 1500 ويقول أقدم عقد ظاهر في السلسلة.",
               "It adds the pre-1500 decades and names the earliest decade the series shows."],
        ana: ["زي ما تدور على أقدم كتاب في المكتبة: عدد قليل، لكنه بيقول إن المكتبة بتغطي تاريخ طويل مش بس الحديث.",
              "Like looking for the oldest book in a library: few in number, but it shows the library covers a long history, not only recent material."],
        why: ["عشان تعرف إن التغطية التاريخية بتمتد لقرون، وإن المادة القديمة نادرة وممكن تكون الأصعب في الحقوق والوصول.",
              "So you know coverage reaches back centuries, and that old material is rare and likely the hardest on rights and access."] },
  run: function () {
    var pre = sum(decRange(DEC, 1400, 1499), function (x) { return x.count; });
    var oldest = DEC[0], dt = decTotal(DEC);
    return {
      html: figs([[t("سجلات 1400–1499", "Records 1400–1499"), nfmt(pre), "", pct(share(pre, dt), 3)],
                  [t("أقدم عقد في السلسلة", "Earliest decade in series"), oldest.from + "–" + oldest.to, "", nfmt(oldest.count) + t(" سجل", " records")],
                  [t("السلسلة تبدأ من", "Series starts at"), String(oldest.from), "", t("قبلها غير محسوب", "earlier years not counted")]]),
      f: "pre1500 = " + nfmt(pre) + "\nshare = " + nfmt(pre) + " ÷ " + nfmt(dt) + " = " + pct(share(pre, dt), 3) + "\nseries starts at " + oldest.from,
      as: t("السلسلة تبدأ من 1400 في اللقطة، فأي سجل بسنة أقدم من كده مش داخل في الحساب. الرقم حد أدنى للمادة القديمة، مش حصرها.",
            "The series starts at 1400 in this snapshot, so any record with an earlier year is outside the count. The figure is a floor for old material, not an inventory of it."),
      cn: t("قبل 1500 فيه " + nfmt(pre) + " سجل مؤرخ فقط (" + pct(share(pre, dt), 3) + "). المادة القديمة موجودة لكنها نادرة جداً، وأي مشروع عليها لازم يتعامل مع أرقام صغيرة وحقوق معقدة.",
            "Only " + nfmt(pre) + " dated records fall before 1500 (" + pct(share(pre, dt), 3) + "). Old material is present but very thin, and any project on it has to work with small numbers and complicated rights.")
    };
  }});

ana({ sec: "time", kw: "بعد 2000 حديث recent born digital",
  t: ["المواد الحديثة: 2000 وما بعدها", "Recent material: 2000 onwards"],
  s: ["سجلات العقود الثلاثة الأخيرة، ونصيبها من المؤرخ.",
      "Records in the last three decades, and their share of dated records."],
  ex: { what: ["بيجمع عقود 2000 و2010 و2020 ويقارنها بكل السجلات المؤرخة.",
               "It adds the 2000s, 2010s and 2020s and compares them with all dated records."],
        ana: ["زي ما تلاحظ إن جزء من مكتبة بيتكلم عن حاجات حصلت في حياتك: مش قديم، لكنه اتجمع بنفس الطريقة.",
              "Like noticing part of a library is about things that happened in your lifetime: not old, but collected the same way."],
        why: ["بيوضح إن المكتبة مش أرشيف تاريخي بس؛ فيها مواد معاصرة، ودي اللي حقوقها غالباً محفوظة ومش مفتوحة.",
              "It shows the catalogue is not only a historical archive; it holds contemporary material, which is exactly the part usually still in copyright."] },
  run: function () {
    var rec = sum(decRange(DEC, 2000, 2029), function (x) { return x.count; });
    var d00 = sum(decRange(DEC, 2000, 2009), function (x) { return x.count; });
    var d10 = sum(decRange(DEC, 2010, 2019), function (x) { return x.count; });
    var d20 = sum(decRange(DEC, 2020, 2029), function (x) { return x.count; });
    var dt = decTotal(DEC);
    return {
      html: figs([[t("2000–2009", "2000–2009"), nfmt(d00), "", ""], [t("2010–2019", "2010–2019"), nfmt(d10), "", ""],
                  [t("2020–2029 (ناقص)", "2020–2029 (partial)"), nfmt(d20), "", t("اللقطة ديسمبر 2026", "snapshot December 2026")],
                  [t("الثلاثة معاً", "All three"), nfmt(rec), "", pct(share(rec, dt), 1) + t(" من المؤرخة", " of dated")]]),
      f: "recent = " + nfmt(d00) + " + " + nfmt(d10) + " + " + nfmt(d20) + " = " + nfmt(rec) + "\nshare = " + nfmt(rec) + " ÷ " + nfmt(dt) + " = " + pct(share(rec, dt), 2),
      as: t("عقد 2020–2029 ناقص لأن اللقطة في ديسمبر 2026، فالرقم حد أدنى للعقد الحالي. المقارنة بين العقود الكاملة فقط هي الصحيحة.",
            "The 2020–2029 decade is incomplete because the snapshot is December 2026, so that figure is a floor. Only comparisons between complete decades are sound."),
      cn: t("المواد من 2000 وما بعدها بتمثل " + pct(share(rec, dt), 1) + " من المؤرخ. جزء كبير منها حقوقه محفوظة، وده بيفسّر إن نسبة المفتوح مش أعلى من كده رغم حجم المكتبة.",
            "Material from 2000 onward is " + pct(share(rec, dt), 1) + " of dated records. Much of it is still in copyright, which explains why the open share is not higher given the catalogue's size.")
    };
  }});

ana({ sec: "time", kw: "نمو growth 1800 1900 مضاعف",
  t: ["النمو من القرن التاسع عشر للعشرين", "Growth from the 19th to the 20th century"],
  s: ["نسبة سجلات القرن العشرين إلى القرن التاسع عشر، أي كم مرة كبرت المادة المؤرخة.",
      "The twentieth century's records divided by the nineteenth's: how many times the dated material grew."],
  ex: { what: ["بيقسم سجلات القرن العشرين على سجلات القرن التاسع عشر.",
               "It divides the twentieth century's records by the nineteenth's."],
        ana: ["زي ما تقارن عدد الصور في ألبومين: النسبة بتقول أيهما أكبر بكم مرة، مش الفرق بينهم.",
              "Like comparing the number of photos in two albums: the ratio says how many times bigger one is, not the difference."],
        why: ["بيوصف تحول في نوع المادة: من كتب ومخطوطات لصور وصحف، وده اللي بيحدد شكل المكتبة النهارده.",
              "It describes a shift in the material: from books and manuscripts to photographs and newspapers, which is what shapes the catalogue today."] },
  run: function () {
    var a = sum(decRange(DEC, 1800, 1899), function (x) { return x.count; });
    var b = sum(decRange(DEC, 1900, 1999), function (x) { return x.count; });
    return {
      html: figs([[t("التاسع عشر", "19th"), nfmt(a), "", ""], [t("العشرون", "20th"), nfmt(b), "", ""],
                  [t("النسبة", "Ratio"), fmt(b / a, 2), t("مرة", "times"), ""]]),
      f: "ratio = 20th ÷ 19th = " + nfmt(b) + " ÷ " + nfmt(a) + " = " + fmt(b / a, 3),
      as: t("المقارنة بين قرنين كاملين فقط، ولا تدخل فيها عقود 2000 وما بعدها. الرقم بيقيس حجم المادة المؤرخة، ومش عدد الأشياء اللي اتصنعت في كل قرن.",
            "Only two complete centuries are compared; the 2000s are excluded. The figure measures dated material, not how many objects were made in each century."),
      cn: t("القرن العشرون أكبر بـ " + fmt(b / a, 2) + " مرة من التاسع عشر. النمو ده هو اللي خلى الصور الفوتوغرافية أكبر نوع في المكتبة.",
            "The twentieth century is " + fmt(b / a, 2) + " times the nineteenth. That growth is what made photographs the largest type in the catalogue.")
    };
  }});

ana({ sec: "time", kw: "2011 2012 سنة spike أعلى سنة",
  t: ["سنّتان تحملان ثلث العقد", "Two years carry a third of their decade"],
  s: ["أكبر سنتين منفردتين ونصيبهما من عقد 2010–2019.",
      "The two largest single years and their share of the 2010–2019 decade."],
  ex: { what: ["بياخد أكبر سنتين من قائمة السنين، ويقارن مجموعهما بعقد 2010–2019 اللي بينتموا له.",
               "It takes the two largest single years and compares their sum with the 2010–2019 decade they belong to."],
        ana: ["زي ما تلاقي شهرين في السنة فيهم نص مبيعات المحل: مش لأن الشهرين أهم، لكن حاجة حصلت فيهم.",
              "Like finding two months hold half a shop's sales: not because those months matter more, but because something happened in them."],
        why: ["التركيز الشديد في سنتين معناه إن رقم العقد كله حساس لدفعة واحدة كبيرة، وده مهم لو بتحسب متوسطات أو اتجاهات.",
              "Heavy concentration in two years means the decade's total is sensitive to one large batch, which matters if you compute averages or trends."] },
  run: function () {
    var y1 = YEARS[0], y2 = YEARS[1];
    var d10 = sum(decRange(DEC, 2010, 2019), function (x) { return x.count; });
    var two = y1.count + y2.count;
    return {
      html: figs([[t("أعلى سنة: " + y1.id, "Largest year: " + y1.id), nfmt(y1.count), "", ""],
                  [t("التالية: " + y2.id, "Next: " + y2.id), nfmt(y2.count), "", ""],
                  [t("السنتان معاً", "Both years"), nfmt(two), "", pct(share(two, d10), 1) + t(" من عقد 2010", " of the 2010s")]]),
      f: "two_years = " + nfmt(y1.count) + " + " + nfmt(y2.count) + " = " + nfmt(two) + "\ndecade_2010s = " + nfmt(d10) + "\nshare = " + nfmt(two) + " ÷ " + nfmt(d10) + " = " + pct(share(two, d10), 2),
      as: t("أرقام السنين من قائمة أكبر 50 سنة اللي ترجعها الواجهة، وليس من عدّ كامل. المقارنة صحيحة لأن السنتين والعقد من نفس المصدر.",
            "The year figures come from the API's top-50 year list, not a full count. The comparison holds because both the years and the decade come from the same source."),
      cn: t("سنتا " + y1.id + " و" + y2.id + " لوحدهما بيمثلوا " + pct(share(two, d10), 1) + " من سجلات العقد. ده يعني إن العقد مش توزيعاً منتظماً، وفيه دفعة واحدة كبيرة غيّرت الرقم.",
            "The years " + y1.id + " and " + y2.id + " alone are " + pct(share(two, d10), 1) + " of the decade's records. The decade is not an even spread; one large batch moved the number.")
    };
  }});

ana({ sec: "time", kw: "وسيط median سنة منتصف",
  t: ["العقد الوسيط للسجلات المؤرخة", "The median decade of dated records"],
  s: ["العقد اللي عنده نصف السجلات المؤرخة قبله ونصفها بعده.",
      "The decade that has half the dated records before it and half after."],
  ex: { what: ["بيرتب العقود ويجمع لحد ما يوصل نصف السجلات؛ العقد اللي عنده النص هو الوسيط.",
               "It sorts the decades and adds until half the records are reached; the decade where that happens is the median."],
        ana: ["زي ما تسأل عن العمر الوسيط في حفلة: مش متوسط الأعمار، لكن العمر اللي نص الناس أصغر منه ونصهم أكبر.",
              "Like asking the median age at a party: not the average age, but the age with half the people younger and half older."],
        why: ["الوسيط مش بيتأثر بالسجلات القديمة القليلة جداً، فبيوصف مركز المكتبة الزمني أدق من المتوسط.",
              "The median is not dragged by the very few old records, so it describes the catalogue's temporal centre better than a mean."] },
  run: function () {
    var total = decTotal(DEC), run = 0, med = null, cumBefore = 0;
    for (var i = 0; i < DEC.length; i++) {
      if (run + DEC[i].count >= total / 2) { med = DEC[i]; cumBefore = run; break; }
      run += DEC[i].count;
    }
    return {
      html: figs([[t("العقد الوسيط", "Median decade"), med.from + "–" + med.to, "", ""],
                  [t("قبله", "Before it"), nfmt(cumBefore), t("سجل", "records"), pct(share(cumBefore, total), 1)],
                  [t("النصف", "Half point"), nfmt(total / 2), t("سجل", "records"), ""]]),
      f: "half = " + nfmt(total) + " ÷ 2 = " + nfmt(total / 2) + "\nfirst decade where cumulative ≥ half: " + med.from + "–" + med.to + "\ncumulative before it = " + nfmt(cumBefore),
      as: t("الحساب على مستوى العقود مش السنين، فالعقد الوسيط تقريب بحد أقصى عشر سنوات. السجلات متعددة السنين محسوبة كما هي.",
            "The calculation is at decade level rather than year level, so the median decade is accurate to within ten years. Records carrying several years are counted as they are."),
      cn: t("نص السجلات المؤرخة قبل عقد " + med.from + " ونصها بعده. مركز المكتبة الزمني هو " + med.from + "s، وده متوافق مع هيمنة القرن العشرين.",
            "Half the dated records fall before the " + med.from + "s and half after. The catalogue's temporal centre is the " + med.from + "s, consistent with the twentieth-century dominance.")
    };
  }});

ana({ sec: "time", kw: "مدى span أقدم أحدث تغطية",
  t: ["المدى الزمني اللي تغطيه المكتبة", "The span the catalogue covers"],
  s: ["أقدم عقد وأحدث عقد في السلسلة، وعدد العقود بينهم.",
      "The earliest and latest decade in the series, and how many decades lie between."],
  ex: { what: ["بيقول أول عقد وآخر عقد في السلسلة الزمنية، وعدد العقود اللي بينهم.",
               "It reports the first and last decade in the series and how many decades lie between them."],
        ana: ["زي ما تقول إن أرشيف الصور عندك بيغطي من 1900 لـ2026: الرقم بيوصف المدى، مش كثافة التغطية جواه.",
              "Like saying your photo archive runs from 1900 to 2026: the figure describes the range, not how dense the coverage is inside it."],
        why: ["المدى الواسع مش معناه تغطية متساوية؛ البرنامج بيعرض الاتنين مع بعض عشان ماتتخدعش بالمدى وحده.",
              "A wide range does not mean even coverage; the app shows both so the range alone cannot mislead you."] },
  run: function () {
    var a = DEC[0], b = DEC[DEC.length - 1], n = DEC.length;
    var withData = DEC.filter(function (x) { return x.count > 0; }).length;
    return {
      html: figs([[t("أقدم عقد", "Earliest"), a.from + "–" + a.to, "", nfmt(a.count) + t(" سجل", " records")],
                  [t("أحدث عقد", "Latest"), b.from + "–" + b.to, "", nfmt(b.count) + t(" سجل (ناقص)", " records (partial)")],
                  [t("عدد العقود", "Decades"), String(n), "", ""],
                  [t("عقود فيها سجلات", "Decades with records"), String(withData), "", pct(share(withData, n), 1)]]),
      f: "span = " + a.from + " .. " + b.to + "\ndecades in series = " + n + "\ndecades with at least one record = " + withData,
      as: t("المدى محدد بما سحبته اللقطة (يبدأ 1400). أي مادة أقدم موجودة في Europeana لكنها مش في السلسلة دي، فالمدى هنا حد أدنى.",
            "The span is set by what this snapshot pulled (starting at 1400). Older material exists in Europeana but is not in this series, so this span is a floor."),
      cn: t("السلسلة بتغطي " + n + " عقداً من " + a.from + " لـ" + b.to + "، وفيها سجلات في " + withData + " عقداً منها. المدى واسع، لكن التغطية جواه غير متساوية.",
            "The series covers " + n + " decades from " + a.from + " to " + b.to + ", with records in " + withData + " of them. The range is wide, but coverage inside it is uneven.")
    };
  }});
