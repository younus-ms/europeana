/* ============================================================================
   Section 10 — the shape of time (84–91)
   ========================================================================== */
sec("time2", "شكل الزمن", "The shape of time");

ana({ sec: "time2", kw: "قبل 1800 قديم pre-1800 share",
  t: ["سُدس المؤرخ يتكلم عن ما قبل 1800", "A sixth of the dated material predates 1800"],
  s: ["نصيب العقود قبل 1800 من السجلات المؤرخة، ومقارنته بالعقود الحديثة.",
      "The share of pre-1800 decades among dated records, against the modern decades."],
  ex: { what: ["بيجمع عقود ما قبل 1800 ويقسمها على السجلات المؤرخة، ويقارنها بفترة حديثة.",
               "It adds the pre-1800 decades, divides by the dated records, and compares the result with a modern period."],
        ana: ["زي ما تلاقي مكتبة فيها مخطوطات قديمة كتير جنب كتب جديدة: القديم مش هامش صغير.",
              "Like a library holding many old manuscripts beside new books: the old part is not a small margin."],
        why: ["لأن المكتبة مش أرشيف حديث، وأي مشروع بيفترض الحداثة هيلاقي نفسه بيتعامل مع مادة قديمة جداً ومعالجة مختلفة.",
              "Because the catalogue is not a modern archive, and any project assuming recency will find itself handling very old material with different needs."] },
  run: function () {
    var pre = sum(DEC.filter(function (x) { return x.to < 1800; }), function (x) { return x.count; });
    var mod = sum(DEC.filter(function (x) { return x.from >= 1900 && x.to < 2020; }), function (x) { return x.count; });
    var dated = M.dated;
    return {
      html: figs([[t("قبل 1800", "Before 1800"), nfmt(pre), t("سجل", "records"), pct(share(pre, dated), 1) + t(" من المؤرخة", " of dated")],
                  [t("1900–2019", "1900–2019"), nfmt(mod), t("سجل", "records"), pct(share(mod, dated), 1) + t(" من المؤرخة", " of dated")],
                  [t("النسبة بينهم", "Ratio"), fmt(mod / pre, 2), "", t("حديث لكل قديم", "modern per old")],
                  [t("المؤرخة كلها", "All dated"), nfmt(dated), "", t("من " + nfmt(TOTAL) + " في المكتبة", "of " + nfmt(TOTAL) + " in the catalogue")]]),
      f: "share(pre-1800) = " + nfmt(pre) + " ÷ " + nfmt(dated) + " × 100 = " + pct(share(pre, dated), 2) + "\n" +
         "share(1900–2019) = " + nfmt(mod) + " ÷ " + nfmt(dated) + " × 100 = " + pct(share(mod, dated), 2) + "\n" +
         "ratio = " + fmt(mod / pre, 3),
      as: t("الحساب على السجلات المؤرخة فقط، وهي " + pct(share(dated, TOTAL), 1) + " من المكتبة. العقود قبل 1400 مش في السلسلة أصلاً، فالنسبة دي حد أدنى للقديم.",
            "The calculation covers dated records only, which are " + pct(share(dated, TOTAL), 1) + " of the catalogue. Decades before 1400 are not in the series at all, so this share is a floor for the old material."),
      cn: t("ما قبل 1800 بيمثل " + pct(share(pre, dated), 1) + " من المؤرخ، أي أكثر من سُدس. المكتبة مش أرشيف حديث بجزء قديم صغير: " +
            "القديم فيها كتلة حقيقية، وأي خطة معالجة (تصوير، OCR، وصف) لازم تحسب إن " + nfmt(pre) + " سجل قبل 1800.",
            "Pre-1800 material is " + pct(share(pre, dated), 1) + " of the dated records, more than a sixth. The catalogue is not a modern archive with a small historical corner: " +
            "the old part is a real mass, and any processing plan (imaging, OCR, description) has to budget for " + nfmt(pre) + " pre-1800 records.")
    };
  }});

ana({ sec: "time2", kw: "أكبر قفزة عقود jump decade artifact",
  t: ["أكبر قفزة بين عقدين ومش معناها", "The largest jump between two decades, and what it does not mean"],
  s: ["أكبر نسبة زيادة بين عقدين متتاليين في السلسلة الكاملة، وتفسيرها كخاصية بيانات.",
      "The largest proportional rise between consecutive decades in the full series, and its reading as a property of the data."],
  ex: { what: ["بيقسّم كل عقد على العقد اللي قبله، ويطلع أكبر نسبة، ويشوف العقدين اللي حققوها.",
               "It divides each decade by the one before it, takes the largest ratio, and identifies the two decades involved."],
        ana: ["زي ما تلاقي القفزة الكبيرة في أول الطريق: الأرقام صغيرة، فنسبة صغيرة بتبان ضخمة.",
              "Like a big jump at the start of a road: the numbers are small, so a small absolute change looks huge."],
        why: ["لأن القفزة الكبيرة في البيانات مش دايماً حدثاً، وممكن تكون نتيجة قاعدة عدّ أو قاعدة فهرسة. الرقم لوحده مش قصة.",
              "Because a big jump in data is not always an event: it can follow a counting or cataloguing rule. The number alone is not a story."] },
  run: function () {
    var best = null;
    for (var i = 1; i < DEC.length; i++) {
      if (DEC[i].from > 2010) break;
      var a = DEC[i - 1], b = DEC[i];
      if (!a.count) continue;
      var r = b.count / a.count;
      if (!best || r > best.r) best = { r: r, a: a, b: b };
    }
    var recent = [];
    for (var j = 1; j < DEC.length; j++) {
      if (DEC[j].from < 1900 || DEC[j].from > 2010) continue;
      recent.push([decLabel(DEC[j]), nfmt(DEC[j].count), fmt(DEC[j].count / DEC[j - 1].count, 2)]);
    }
    return {
      html: figs([[t("العقد الأصغر", "Smaller decade"), nfmt(best.a.count), "", decLabel(best.a)],
                  [t("العقد الأكبر", "Larger decade"), nfmt(best.b.count), "", decLabel(best.b)],
                  [t("نسبة الزيادة", "Ratio"), fmt(best.r, 2) + "×", "", t("أكبر قفزة في السلسلة", "largest jump in the series")],
                  [t("الفرق المطلق", "Absolute difference"), nfmt(best.b.count - best.a.count), t("سجل", "records"), t("صغير جداً", "very small")]]) +
        tbl([t("العقد", "Decade"), t("سجلات", "Records"), t("مقارنة بالسابق", "Against previous")], recent),
      f: "ratio(d) = records(d) ÷ records(d−1)\nlargest = " + decLabel(best.b) + " ÷ " + decLabel(best.a) + " = " + nfmt(best.b.count) + " ÷ " + nfmt(best.a.count) + " = " + fmt(best.r, 2) + "×",
      as: t("السلسلة بتحسب كل سجل مرة لكل سنة يحملها، فالعقود القديمة قليلة العدد جداً، والقفزة فيها بتتأثر بعشرات السجلات. الفرق المطلق هنا " + nfmt(best.b.count - best.a.count) + " سجل فقط.",
            "The series counts a record once for each year it carries, so the early decades are tiny and a jump there is moved by dozens of records. The absolute difference here is only " + nfmt(best.b.count - best.a.count) + " records."),
      cn: t("أكبر قفزة هي " + fmt(best.r, 2) + "× بين " + decLabel(best.a) + " و" + decLabel(best.b) + "، والفرق المطلق " + nfmt(best.b.count - best.a.count) +
            " سجل. النسبة الكبيرة مش حدث تاريخي: هي أثر قاعدة عدّ على قاعدة صغيرة. القفزات اللي تستحق الانتباه هي اللي فرقها المطلق كبير، زي 1900s و2010s في الجدول.",
            "The largest jump is " + fmt(best.r, 2) + "× between " + decLabel(best.a) + " and " + decLabel(best.b) + ", an absolute difference of " + nfmt(best.b.count - best.a.count) +
            " records. The big ratio is not a historical event: it is a counting rule acting on a small base. The jumps worth attention are those with a large absolute difference, such as the 1900s and 2010s in the table.")
    };
  }});

ana({ sec: "time2", kw: "تنوع العقود انتروبيا entropy decades",
  t: ["توزيع العقود: 85% من أقصى تنوع", "The decade distribution: 85% of the maximum variety"],
  s: ["إنتروبيا توزيع السجلات على العقود، مقابل التوزيع المتساوي.",
      "The entropy of records across decades, against an even distribution."],
  ex: { what: ["بيحسب إنتروبيا على عدد السجلات في كل عقد من 63 عقداً، ويقارنها بالحد الأقصى.",
               "It computes entropy over the record count in each of 63 decades and compares it with the maximum."],
        ana: ["زي ما تقيس إذا كانت المكتبة بتغطي كل الفترات ولا مركزة في عشرين سنة.",
              "Like checking whether a library covers every period or concentrates on twenty years."],
        why: ["لأن التنوع الزمني بيقول إن المكتبة تغطية تاريخية مش مجموعة من نقطة واحدة، وده بيأثر في أي بحث تاريخي.",
              "Because temporal variety means historical coverage rather than one-point collecting, which matters for any historical search."] },
  run: function () {
    var v = DEC.map(function (x) { return x.count; });
    var h = entOf(v), mx = entMax(v.length), ratio = h / mx;
    var peak = decPeak(DEC);
    return {
      html: figs([[t("الإنتروبيا", "Entropy"), fmt(h, 3), "", t("على 63 عقداً", "over 63 decades")],
                  [t("الحد الأقصى", "Maximum"), fmt(mx, 3), "", "ln(" + v.length + ")"],
                  [t("النسبة", "Share of maximum"), pct(ratio * 100, 1), "", t("قريب من التوزيع المتساوي", "close to an even spread")],
                  [t("العقد الأعلى", "Peak decade"), decLabel(peak), "", pct(share(peak.count, sum(v)), 1) + t(" من المؤرخ", " of dated")]]),
      f: "H = −Σ p_i · ln(p_i) = " + fmt(h, 4) + "\nH_max = ln(" + v.length + ") = " + fmt(mx, 4) + "\nH ÷ H_max = " + fmt(ratio, 4) + "\npeak share = " + nfmt(peak.count) + " ÷ " + nfmt(sum(v)) + " = " + pct(share(peak.count, sum(v)), 2),
      as: t("الحساب بيستخدم العقود اللي في السلسلة (1400–2029)، وعقد 2020–2029 ناقص، وده بيقلل الإنتروبيا قليلاً. العقود قبل 1400 مش موجودة في السلسلة أصلاً.",
            "The calculation uses the decades present in the series (1400–2029), and the 2020–2029 decade is incomplete, which slightly lowers the entropy. Decades before 1400 are not in the series at all."),
      cn: t("الإنتروبيا " + pct(ratio * 100, 1) + " من الحد الأقصى، وأكبر عقد بياخد " + pct(share(peak.count, sum(v)), 1) +
            " فقط من المؤرخ. يعني التوزيع الزمني عريض ومش مركز في عقد واحد، والاستثناء هو العقود الأولى اللي أعدادها صغيرة جداً.",
            "Entropy is " + pct(ratio * 100, 1) + " of the maximum and the peak decade takes only " + pct(share(peak.count, sum(v)), 1) +
            " of the dated records. The temporal distribution is broad rather than concentrated on one decade, with the earliest decades as the exception at very low counts.")
    };
  }});

ana({ sec: "time2", kw: "3d حديث 2020s مجسمات",
  t: ["المجسّمات ثلاثية الأبعاد: نصفها في عقد 2020", "3D: half of it sits in the 2020s"],
  s: ["توزيع سجلات 3D على العقود، ونصيب العقد الأخير الناقص.",
      "The distribution of 3D records across decades, and the share in the final, incomplete decade."],
  ex: { what: ["بياخد سجلات 3D وحدها ويوزّعها على عقود سنة الإنشاء، ويطلع أكتر عقد.",
               "It takes the 3D records alone, spreads them across creation decades, and finds the largest."],
        ana: ["زي ما تلاقي قسم كامل في مكتبة كله من آخر عشر سنين: النوع جديد، ومش توزيع تاريخي.",
              "Like a whole library section made in the last ten years: the type is new, not historically spread."],
        why: ["لأن الأنواع الجديدة بتتأثر بالتقنية، والتغطية الزمنية فيها بتقول عن التقنية أكتر مما بتقول عن التراث.",
              "Because new types follow technology, and their temporal coverage says more about the technology than about heritage."] },
  run: function () {
    var dec = typeDec("3D"), tot = typeDecTotal("3D");
    var last = dec[dec.length - 1], prev = dec[dec.length - 2];
    var rows = dec.map(function (x) { return [decLabel(x) + (x.to >= 2026 ? t(" (ناقص)", " (partial)") : ""), nfmt(x.count), pct(share(x.count, tot), 1)]; });
    return {
      html: figs([[t("سجلات 3D بسنة", "3D records with a year"), nfmt(tot), "", t("من " + nfmt(typeCount(ENT[0], "3D")) + " في المكتبة", "of " + nfmt(typeCount(ENT[0], "3D")) + " in the catalogue")],
                  [t("عقد 2020 (ناقص)", "2020s (partial)"), pct(share(last.count, tot), 1), "", nfmt(last.count) + t(" سجل", " records")],
                  [t("عقد 2010", "2010s"), pct(share(prev.count, tot), 1), "", nfmt(prev.count) + t(" سجل", " records")],
                  [t("العقدين معاً", "Both decades"), pct(share(last.count + prev.count, tot), 1), "", nfmt(last.count + prev.count) + t(" سجل", " records")]]) +
        tbl([t("العقد", "Decade"), t("سجلات", "Records"), t("من 3D المؤرخ", "Of dated 3D")], rows),
      f: "share(2020s) = " + nfmt(last.count) + " ÷ " + nfmt(tot) + " = " + pct(share(last.count, tot), 2) + "\n" +
         "share(2010s + 2020s) = " + nfmt(last.count + prev.count) + " ÷ " + nfmt(tot) + " = " + pct(share(last.count + prev.count, tot), 2),
      as: t("عقد 2020 ناقص في اللقطة (ديسمبر 2026)، فنصيبه أقل من الحقيقي. الرقم ده حد أدنى لوزن العقد الأخير، ومش تقدير له.",
            "The 2020s decade is incomplete in the snapshot (December 2026), so its share is below the real one. The figure is a floor for the final decade's weight, not an estimate of it."),
      cn: t("نصف سجلات 3D (" + pct(share(last.count, tot), 1) + ") في عقد ناقص، و" + pct(share(last.count + prev.count, tot), 1) + " في آخر عقدين معاً. " +
            "يعني النوع ده مش تغطية تاريخية، هو إنتاج تقني حديث، وأي مقارنة زمنية بينه وبين الصور أو النصوص مش مقارنة زي زي.",
            "Half of the 3D records (" + pct(share(last.count, tot), 1) + ") sit in an incomplete decade and " + pct(share(last.count + prev.count, tot), 1) + " in the last two decades together. " +
            "The type is not historical coverage but recent technical output, and any time comparison between it and images or texts is not like for like.")
    };
  }});

ana({ sec: "time2", kw: "فيديو 2010s half video decade",
  t: ["الفيديو: نصفه في عقد 2010", "Video: half of it in the 2010s"],
  s: ["أكبر عقد في الفيديو ونصيبه، ومقارنته بالصور في نفس العقد.",
      "Video's largest decade and its share, compared with images in the same decade."],
  ex: { what: ["بيطلع أكبر عقد في سجلات الفيديو، ويقارن نصيبه بنصيب نفس العقد في الصور.",
               "It finds video's largest decade and compares its share with the same decade's share in images."],
        ana: ["زي ما تلاقي أرشيف فيديو كله من التسعينات والتسعينات في قسم تاني: كل نوع وليه عصره.",
              "Like a video archive concentrated in one decade while another section sits in a different era: each type has its own period."],
        why: ["لأن الطلب على نوع معين مرتبط بفترة معينة، والتغطية الزمنية للنوع بتحدد صلاحيته لمشروع تاريخي.",
              "Because demand for a type is tied to a period, and a type's temporal coverage decides whether it serves a historical project."] },
  run: function () {
    var dec = typeDec("VIDEO"), tot = typeDecTotal("VIDEO");
    var peak = decPeak(dec);
    var imgSame = typeDecN("IMAGE", peak.from), imgTot = typeDecTotal("IMAGE");
    var rows = dec.map(function (x) { return [decLabel(x) + (x.to >= 2026 ? t(" (ناقص)", " (partial)") : ""), nfmt(x.count), pct(share(x.count, tot), 1)]; });
    return {
      html: figs([[t("عقد الفيديو الأعلى", "Video's peak decade"), decLabel(peak), "", nfmt(peak.count) + t(" سجل", " records")],
                  [t("نصيبه من الفيديو", "Its share of video"), pct(share(peak.count, tot), 1), "", t("من " + nfmt(tot) + " مؤرخ", "of " + nfmt(tot) + " dated")],
                  [t("نفس العقد في الصور", "Same decade in images"), pct(share(imgSame, imgTot), 1), "", t("فرق كبير", "a wide gap")],
                  [t("النسبة بينهما", "Ratio between them"), fmt(share(peak.count, tot) / share(imgSame, imgTot), 1), "×", t("فيديو ÷ صور", "video ÷ images")]]) +
        tbl([t("العقد", "Decade"), t("فيديو", "Video"), t("من الفيديو المؤرخ", "Of dated video")], rows),
      f: "share(video, decade) = records ÷ video_dated × 100\n" + decLabel(peak) + ": " + nfmt(peak.count) + " ÷ " + nfmt(tot) + " = " + pct(share(peak.count, tot), 2) + "\n" +
         "images in the same decade: " + nfmt(imgSame) + " ÷ " + nfmt(imgTot) + " = " + pct(share(imgSame, imgTot), 2),
      as: t("الحساب على سجلات الفيديو المؤرخة فقط (" + nfmt(tot) + " من " + nfmt(typeCount(ENT[0], "VIDEO")) + ")، فالنسب بتمثل الجزء المؤرخ. عقد 2020 ناقص ومش داخل في المقارنة كعقد كامل.",
            "The calculation covers dated video records only (" + nfmt(tot) + " of " + nfmt(typeCount(ENT[0], "VIDEO")) + "), so the shares describe the dated part. The 2020s decade is incomplete and is not treated as a full decade."),
      cn: t("عقد " + decLabel(peak) + " بياخد " + pct(share(peak.count, tot), 1) + " من الفيديو المؤرخ، مقابل " + pct(share(imgSame, imgTot), 1) +
            " في الصور لنفس العقد. يعني الفيديو نوع مرتبط بفترة واحدة، والصور موزعة تاريخياً. البحث عن فيديو تاريخي قديم هيرجع قليل جداً، ومش لأن التصنيف ناقص.",
            "The " + decLabel(peak) + " decade takes " + pct(share(peak.count, tot), 1) + " of dated video, against " + pct(share(imgSame, imgTot), 1) +
            " of images in the same decade. Video is a type tied to one period while images are spread across history. A search for old historical video will return very little, and not because the cataloguing is incomplete.")
    };
  }});

ana({ sec: "time2", kw: "الصوت الخمسينات sound 1950s recordings",
  t: ["الصوت يتركز في الخمسينات", "Sound concentrates in the 1950s"],
  s: ["أكبر عقد في سجلات الصوت ونصيبه، ومكانته مقابل الأنواع التانية في نفس العقد.",
      "Sound's largest decade and share, and where it stands against the other types in that decade."],
  ex: { what: ["بيطلع أكبر عقد في الصوت، ويقارن نصيبه من الصوت بنصيب نفس العقد في المكتبة كلها.",
               "It finds sound's largest decade and compares its share of sound with that decade's share of the whole catalogue."],
        ana: ["زي ما تلاقي أرشيف تسجيلات كله من زمن الأسطوانات: النوع بيحكي عن تقنية التسجيل مش عن التاريخ كله.",
              "Like a recordings archive concentrated in the era of discs: the type tells you about recording technology, not all of history."],
        why: ["لأن الطلب على صوت قديم معين (موسيقى، خطب، تسجيلات ميدانية) بيتحدد بالعقد ده تحديداً، ومش بأي فترة.",
              "Because demand for particular old sound (music, speeches, field recordings) is decided by that decade specifically, not any period."] },
  run: function () {
    var dec = typeDec("SOUND"), tot = typeDecTotal("SOUND");
    var peak = decPeak(dec);
    var globalSame = 0;
    DEC.forEach(function (x) { if (x.from === peak.from) globalSame = x.count; });
    var rows = dec.slice().sort(function (a, b) { return b.count - a.count; }).slice(0, 5).map(function (x) {
      return [decLabel(x), nfmt(x.count), pct(share(x.count, tot), 1)];
    });
    return {
      html: figs([[t("العقد الأعلى للصوت", "Sound's peak decade"), decLabel(peak), "", nfmt(peak.count) + t(" سجل", " records")],
                  [t("نصيبه من الصوت", "Its share of sound"), pct(share(peak.count, tot), 1), "", t("من " + nfmt(tot) + " مؤرخ", "of " + nfmt(tot) + " dated")],
                  [t("نفس العقد في المكتبة", "Same decade in the catalogue"), pct(share(globalSame, M.dated), 1), "", t("من المؤرخ كله", "of all dated")],
                  [t("النسبة بينهما", "Ratio between them"), fmt(share(peak.count, tot) / share(globalSame, M.dated), 1), "×", t("تركيز الصوت", "sound's concentration")]]) +
        tbl([t("العقد", "Decade"), t("سجلات صوت", "Sound records"), t("من الصوت المؤرخ", "Of dated sound")], rows),
      f: "share(sound, " + decLabel(peak) + ") = " + nfmt(peak.count) + " ÷ " + nfmt(tot) + " = " + pct(share(peak.count, tot), 2) + "\n" +
         "share(catalogue, " + decLabel(peak) + ") = " + nfmt(globalSame) + " ÷ " + nfmt(M.dated) + " = " + pct(share(globalSame, M.dated), 2) + "\n" +
         "ratio = " + fmt(share(peak.count, tot) / share(globalSame, M.dated), 2),
      as: t("الحساب على سجلات الصوت المؤرخة (" + nfmt(tot) + " من " + nfmt(typeCount(ENT[0], "SOUND")) + "). عقد 2020 ناقص ومش داخل في الترتيب كعقد كامل.",
            "The calculation covers dated sound records (" + nfmt(tot) + " of " + nfmt(typeCount(ENT[0], "SOUND")) + "). The 2020s decade is incomplete and not ranked as a full decade."),
      cn: t("الصوت مركز في " + decLabel(peak) + " بنسبة " + pct(share(peak.count, tot), 1) + "، أي " + fmt(share(peak.count, tot) / share(globalSame, M.dated), 1) +
            " ضعف وزن نفس العقد في المكتبة. ده يقول إن الصوت في المكتبة أرشيف تسجيلات من فترة تقنية معينة، ومش توزيع تاريخي عريض زي الصور.",
            "Sound concentrates in the " + decLabel(peak) + " at " + pct(share(peak.count, tot), 1) + ", " + fmt(share(peak.count, tot) / share(globalSame, M.dated), 1) +
            " times that decade's weight in the catalogue. Sound in this catalogue is a recordings archive from one technical period, not a broad historical spread like images.")
    };
  }});

ana({ sec: "time2", kw: "وسيط العقد لكل نوع median decade type",
  t: ["العقد الوسيط لكل نوع: النصوص أقدم من الصور بـ30 سنة", "The median decade by type: texts are 30 years older than images"],
  s: ["العقد اللي عنده نصف سجلات كل نوع، ومقارنة الأنواع ببعض.",
      "The decade holding half of each type's records, and a comparison across types."],
  ex: { what: ["لكل نوع، بيمشي على العقود لحد ما يوصل لنصف سجلات النوع، ويطلع العقد اللي عنده النص.",
               "For each type it walks the decades until half the type's records are passed, and reports that decade."],
        ana: ["زي ما تسأل عن العمر الوسيط لسكان مدينة: رقم واحد بيوصف المركز، ومش بيوصف الأطراف.",
              "Like asking the median age of a city: one number describes the centre, not the edges."],
        why: ["لأن وسيط النوع بيقول عن أي فترة بيتكلم النوع فعلاً، وده اللي يحدد صلاحيته لمشروع تاريخي.",
              "Because a type's median says which period it actually speaks about, which decides whether it serves a historical project."] },
  run: function () {
    var list = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) {
      var m = decMedianOf(typeDec(ty));
      return { ty: ty, d: m, n: typeDecTotal(ty) };
    }).sort(function (a, b) { return a.d.from - b.d.from; });
    var oldest = list[0], newest = list[list.length - 1];
    return {
      html: figs([[t("الأقدم: " + typeName(oldest.ty), "Oldest: " + typeName(oldest.ty)), decLabel(oldest.d), "", t("العقد الوسيط", "median decade")],
                  [t("الأحدث: " + typeName(newest.ty), "Newest: " + typeName(newest.ty)), decLabel(newest.d), "", t("العقد الوسيط", "median decade")],
                  [t("الفارق الزمني", "Time span"), String(newest.d.from - oldest.d.from), t("سنة", "years"), t("بين الطرفين", "between the two ends")]]) +
        tbl([t("النوع", "Type"), t("العقد الوسيط", "Median decade"), t("سجلات مؤرخة", "Dated records")],
        list.map(function (x) { return [typeName(x.ty), decLabel(x.d), nfmt(x.n)]; })),
      f: "median decade = first decade where cumulative ≥ 50% of the type's dated records\n" +
         list.map(function (x) { return x.ty + ": " + decLabel(x.d); }).join("\n") +
         "\nspan = " + (newest.d.from - oldest.d.from) + " years",
      as: t("الوسيط محسوب على سجلات النوع المؤرخة فقط، والعقود تبدأ من 1900 في تفصيل الأنواع. أي سجل بنوع قبل 1900 مش في الحساب.",
            "The median uses each type's dated records only, and the type breakdown starts at 1900. Any record of a type dated before 1900 is not in the calculation."),
      cn: t("أقدم نوع هو " + typeName(oldest.ty) + " (عقد " + oldest.d.from + ") وأحدث " + typeName(newest.ty) + " (عقد " + newest.d.from + ")، بفرق " +
            (newest.d.from - oldest.d.from) + " سنة. يعني الأنواع مش نفس الفترة التاريخية، والمقارنة بينها في «الحداثة» بتقارن تقنيات ومسارات رقمنة مختلفة.",
            "The oldest type is " + typeName(oldest.ty) + " (the " + oldest.d.from + "s) and the newest " + typeName(newest.ty) + " (the " + newest.d.from + "s), a gap of " +
            (newest.d.from - oldest.d.from) + " years. The types do not cover the same period, so comparing their modernity compares technologies and digitisation routes.")
    };
  }});

ana({ sec: "time2", kw: "هبوط الأربعينات 1940s trough war",
  t: ["الأربعينات: هبوط مشترك في معظم الأنواع", "The 1940s: a dip shared by most types"],
  s: ["نصيب عقد الأربعينات في كل نوع مقابل العقد اللي قبله، وهل الهبوط مشترك.",
      "The 1940s share in each type against the decade before it, and whether the dip is shared."],
  ex: { what: ["بيحسب نصيب عقد 1940 في كل نوع، ويقارنه بعقد 1930، ويشوف إذا كان الهبوط في كل الأنواع.",
               "It computes the 1940s share in each type, compares it with the 1930s, and checks whether the fall appears in every type."],
        ana: ["زي ما تلاقي كل أقسام مكتبة قل فيها الشراء في نفس عشر سنين: السبب خارج المكتبة.",
              "Like every section of a library buying less in the same ten years: the cause sits outside the library."],
        why: ["لأن الهبوط المشترك في كل الأنواع مؤشر على سبب عام (حرب، أو تعطّل رقمنة)، ومش على اختيار مؤسسة واحدة.",
              "Because a dip shared by every type points to a general cause (war, or a stalled digitisation), not one institution's choice."] },
  run: function () {
    var rows = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) {
      var tot = typeDecTotal(ty), a = typeDecN(ty, 1930), b = typeDecN(ty, 1940);
      return { ty: ty, a: share(a, tot), b: share(b, tot), drop: share(a, tot) - share(b, tot) };
    });
    var allDrop = rows.filter(function (x) { return x.drop > 0; }).length;
    return {
      html: tbl([t("النوع", "Type"), t("1930s", "1930s"), t("1940s", "1940s"), t("التغير", "Change")],
        rows.map(function (x) { return [typeName(x.ty), pct(x.a, 1), pct(x.b, 1), (x.drop > 0 ? "−" : "+") + fmt(Math.abs(x.drop), 1) + t(" نقطة", " points")]; })) +
        figs([[t("أنواع هبطت", "Types that fell"), String(allDrop), t("من 5", "of 5"), t("الباقي ارتفع", "the rest rose")]]),
      f: "share(type, decade) = records ÷ type_dated × 100\ndrop = share(1930s) − share(1940s)\n" +
         rows.map(function (x) { return x.ty + ": " + pct(x.a, 2) + " → " + pct(x.b, 2); }).join("\n"),
      as: t("الحساب على السجلات المؤرخة في كل نوع. الهبوط المشترك مؤشر على سبب عام، والبيانات مش بتقول السبب: ممكن حرب، وممكن تعطّل رقمنة، وممكن تغيّر في طريقة التأريخ.",
            "The calculation uses each type's dated records. A shared dip points to a general cause, and the data do not name it: it could be war, a stalled digitisation, or a change in dating practice."),
      cn: t("الهبوط في عقد الأربعينات ظاهر في " + allDrop + " من 5 أنواع، فأغلب الظن سببه عام ومش اختيار مؤسسة. " +
            "البيانات بتقول «حصل»، ومش بتقول «ليه»، والفرق بين الاتنين هو اللي بيمنع تحليل زي ده من إنه يبقى قصة.",
            "The 1940s dip appears in " + allDrop + " of the 5 types, which points to a general cause rather than one institution's choice. " +
            "The data say that it happened, not why, and that difference is what keeps an analysis like this from turning into a story.")
    };
  }});
