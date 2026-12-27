/* ============================================================================
   Section 11 — simulations and their reverses (92–98)
   Every one prints its formula, labels the measured base apart from the
   projection, and turns the question round where a target makes sense.
   ========================================================================== */
sec("sim2", "المحاكاة والعكس", "Simulation and reverse");

ana({ sec: "sim2", kw: "فيديو مفتوح هدف 30% simulation video open target",
  t: ["محاكاة: لو الفيديو المفتوح وصل 30%", "Simulation: if open video reached 30%"],
  s: ["السجلات اللي لازم تتفتح عشان الفيديو يوصل لنسبة مستهدفة، والعكس بالنسبة لقاعدة التصريح.",
      "The records that must open for video to reach a target share, and the reverse against the permission base."],
  ex: { what: ["بيحسب الفرق بين النسبة الحالية والمستهدفة، ويضربه في عدد سجلات الفيديو.",
               "It takes the gap between the current and target shares and multiplies it by video's record count."],
        ana: ["زي ما تقول: عايز نص البضاعة يبقى مكشوف، فكام قطعة لازم تتحرك؟",
              "Like saying you want half the stock on display: how many items must move?"],
        why: ["لأن الهدف كنسبة بيبان سهل، والرقم المطلق بيقول حجم العمل: عشرات آلاف السجلات، ومش قرار واحد.",
              "Because a target as a percentage looks easy, while the absolute number shows the work: tens of thousands of records, not one decision."] },
  run: function () {
    var n = typeCount(ENT[0], "VIDEO"), cur = typeOpenPct("VIDEO"), on = listOf(TD.VIDEO.reuse, "open");
    var target = 30, need = n * (target - cur) / 100;
    var permN = listOf(TD.VIDEO.reuse, "permission");
    return {
      html: figs([[t("مقاس: الفيديو كله", "Measured: all video"), nfmt(n), t("سجل", "records"), t("من المكتبة", "of the catalogue")],
                  [t("مقاس: مفتوح الآن", "Measured: open now"), pct(cur, 1), "", nfmt(on) + t(" سجل", " records")],
                  [t("متوقع: الهدف", "Projected: the target"), pct(target, 0), "", nfmt(n * target / 100) + t(" سجل مفتوح", " open records")],
                  [t("متوقع: سجلات لازم تتفتح", "Projected: records to open"), nfmt(need), t("سجل", "records"), pct(share(need, permN), 1) + t(" من سجلات التصريح", " of permission records")]]),
      f: "records_to_open = video × (target − current) ÷ 100\n                 = " + nfmt(n) + " × (" + target + " − " + fmt(cur, 2) + ") ÷ 100\n                 = " + nfmt(need) + " records\n\n" +
         "reverse: as a share of the permission base\n         = " + nfmt(need) + " ÷ " + nfmt(permN) + " = " + pct(share(need, permN), 2),
      as: t("الحساب بيفترض إن السجلات المفتوحة الجديدة هتخرج من قاعدة التصريح، لأنها القاعدة القابلة للتفاوض. لو خرجت من المقيد، الرقم مش هيتحقق.",
            "The calculation assumes the newly open records come from the permission base, the one open to negotiation. If they came from the restricted base the figure would not be reached."),
      cn: t("عشان الفيديو يوصل 30% مفتوح، لازم " + nfmt(need) + " سجل يتفتح، أي " + pct(share(need, permN), 1) + " من سجلات التصريح. " +
            "ده مش هدف حسابي، ده شغل تفاوض على " + nfmt(need) + " سجل مع مؤسسات مختلفة، والرقم بيقول إن الهدف ده كبير على أرض الواقع.",
            "For video to reach 30% open, " + nfmt(need) + " records must open, " + pct(share(need, permN), 1) + " of the permission base. " +
            "That is not an arithmetic target but negotiation over " + nfmt(need) + " records with different institutions, and the figure says the goal is large in practice.")
    };
  }});

ana({ sec: "sim2", kw: "تغطية الملفات 95% simulation media target",
  t: ["محاكاة: لو تغطية الملفات وصلت 95%", "Simulation: if file coverage reached 95%"],
  s: ["عدد الملفات المطلوبة للوصول لتغطية مستهدفة، والعكس: كام عقد لو التغطية بتزيد نقطة كل عقد.",
      "The number of files needed to reach a target coverage, and the reverse: how many decades at one point per decade."],
  ex: { what: ["بيحسب الفرق بين التغطية الحالية والمستهدفة، ويضربه في إجمالي المكتبة، ثم يحوّل الفرق لعقود بسرعة محددة.",
               "It takes the gap between current and target coverage, multiplies by the catalogue total, then converts the gap into decades at a chosen pace."],
        ana: ["زي ما تحسب كام كتاب محتاج تجليد لو عايز الرف يبقى 95% كامل: النسبة سهلة، والعدد هو المشروع.",
              "Like working out how many books need binding for the shelf to be 95% complete: the percentage is easy, the count is the project."],
        why: ["لأن الفرق بين 86% و95% مش تسع نقاط، هو ملايين ملفات، والرقم ده بيحدد إن المشروع ده شراكة مش مهمة.",
              "Because the gap between 86% and 95% is not nine points but millions of files, and that figure makes it a partnership rather than a task."] },
  run: function () {
    var cur = share(listOf(MEDIA, "true"), TOTAL), withFile = listOf(MEDIA, "true");
    var target = 95, need = TOTAL * (target - cur) / 100, pace = 1;
    var decades = (target - cur) / pace;
    return {
      html: figs([[t("مقاس: تغطية الآن", "Measured: coverage now"), pct(cur, 1), "", nfmt(withFile) + t(" سجل له ملف", " records with a file")],
                  [t("متوقع: الهدف", "Projected: target"), pct(target, 0), "", nfmt(TOTAL * target / 100) + t(" سجل", " records")],
                  [t("متوقع: ملفات مطلوبة", "Projected: files needed"), nfmt(need), t("ملف", "files"), t("فرق عن الواقع", "gap to close")],
                  [t("متوقع: عقود بسرعة نقطة/عقد", "Projected: decades at 1 pt/decade"), fmt(decades, 1), t("عقد", "decades"), t("افتراض السرعة", "assumed pace")]]),
      f: "files_needed = total × (target − current) ÷ 100\n             = " + nfmt(TOTAL) + " × (" + target + " − " + fmt(cur, 2) + ") ÷ 100\n             = " + nfmt(need) + "\n\n" +
         "reverse: decades = (target − current) ÷ pace\n         = (" + target + " − " + fmt(cur, 2) + ") ÷ " + pace + " = " + fmt(decades, 2),
      as: t("التغطية الحالية مقاسة من حقل MEDIA. السرعة (نقطة لكل عقد) افتراض بالكامل: مفيش في البيانات قياس لمعدل نمو التغطية، لأن الفهرس مش بيقول امتى اتضاف السجل.",
            "Current coverage is measured from the MEDIA field. The pace of one point per decade is a pure assumption: the data hold no measure of coverage growth, because the catalogue does not say when a record was added."),
      cn: t("الوصول لـ95% محتاج " + nfmt(need) + " ملف جديد، وده رقم أكبر من إجمالي سجلات أكبر بلد مانح. " +
            "وبسرعة نقطة كل عقد، الطريق " + fmt(decades, 1) + " عقد. الخلاصة: التغطية الكاملة مش هدف داخلي، هي مسألة مؤسسات مالكة.",
            "Reaching 95% needs " + nfmt(need) + " new files, a figure larger than the entire catalogue of the largest provider country. " +
            "At a point per decade the route takes " + fmt(decades, 1) + " decades. Full coverage is not an internal task; it is a matter for the holding institutions.")
    };
  }});

ana({ sec: "sim2", kw: "صوت مفتوح 10% simulation sound open",
  t: ["محاكاة: لو الصوت المفتوح وصل 10%", "Simulation: if open sound reached 10%"],
  s: ["السجلات المطلوبة لرفع الصوت المفتوح لعشرة في المية، والعكس بالنسبة لقاعدة المقيد.",
      "The records needed to lift open sound to ten per cent, and the reverse against the restricted base."],
  ex: { what: ["بيحسب الفرق بين نسبة الصوت المفتوح الحالية والعشرة في المية، ويضربه في سجلات الصوت.",
               "It takes the gap between sound's current open share and ten per cent and multiplies it by sound's records."],
        ana: ["زي ما تحسب كام أغنية محتاج تصريحها يتغيّر عشان قسم الصوت يبقى قابل للاستخدام.",
              "Like working out how many tracks need a different permission for the sound section to become usable."],
        why: ["لأن قسم الصوت تقريباً كله مقفول، وأي مشروع صوتي محتاج يعرف هل الرقم المطلوب معقول ولا مستحيل.",
              "Because the sound section is almost entirely closed, and any sound project needs to know whether the required figure is plausible or impossible."] },
  run: function () {
    var n = typeCount(ENT[0], "SOUND"), cur = typeOpenPct("SOUND"), on = listOf(TD.SOUND.reuse, "open");
    var target = 10, need = n * (target - cur) / 100;
    var restr = listOf(TD.SOUND.reuse, "restricted");
    return {
      html: figs([[t("مقاس: الصوت كله", "Measured: all sound"), nfmt(n), t("سجل", "records"), t("من المكتبة", "of the catalogue")],
                  [t("مقاس: مفتوح الآن", "Measured: open now"), pct(cur, 1), "", nfmt(on) + t(" سجل", " records")],
                  [t("متوقع: الهدف", "Projected: target"), pct(target, 0), "", nfmt(n * target / 100) + t(" سجل", " records")],
                  [t("متوقع: سجلات مطلوبة", "Projected: records needed"), nfmt(need), t("سجل", "records"), pct(share(need, restr), 1) + t(" من المقيد", " of restricted")]]),
      f: "records_needed = sound × (target − current) ÷ 100\n                = " + nfmt(n) + " × (" + target + " − " + fmt(cur, 2) + ") ÷ 100\n                = " + nfmt(need) + "\n\n" +
         "reverse: share of the restricted base = " + nfmt(need) + " ÷ " + nfmt(restr) + " = " + pct(share(need, restr), 2),
      as: t("الصوت المقيد (" + pct(share(restr, n), 1) + ") عادةً مش قابل للتفاوض، فالأرقام دي بتقيس الحجم المطلوب ومش بتقول إنه ممكن.",
            "Restricted sound (" + pct(share(restr, n), 1) + ") is usually not negotiable, so these figures size the task without claiming it is possible."),
      cn: t("رفع الصوت لـ10% مفتوح محتاج " + nfmt(need) + " سجل، أي " + pct(share(need, restr), 1) + " من السجلات المقيدة. " +
            "الرقم ده معقول حسابياً، لكن المقيد مش باب تفاوض، فالمشكلة هنا مش في الحساب، هي في نوع الحقوق نفسه.",
            "Lifting sound to 10% open needs " + nfmt(need) + " records, " + pct(share(need, restr), 1) + " of the restricted base. " +
            "Arithmetically modest, but restricted is not a negotiating door: the obstacle is the kind of rights, not the arithmetic.")
    };
  }});

ana({ sec: "sim2", kw: "3d إسقاط 2030 reverse 3d projection",
  t: ["إسقاط 3D لعقد 2030 من نموه المقاس", "Projecting 3D to the 2030s from its measured growth"],
  s: ["نمو 3D من عقد 2000 لعقد 2010 مقاس، ويُطبّق لعقدين، مع العكس: المعدل المطلوب لهدف.",
      "3D's growth from the 2000s to the 2010s, measured, applied over two decades, with the reverse: the rate a target needs."],
  ex: { what: ["بياخد نسبة نمو 3D بين عقدين مقاسين، ويطبّق نفس النسبة لعقدين قادمين، ثم يحسب المعدل المطلوب لهدف بديل.",
               "It takes 3D's measured growth between two decades, applies the same ratio for two more, then computes the rate an alternative target would need."],
        ana: ["زي ما تقول: لو القسم ده كبر سبع مرات في عشر سنين، هيكبر كام في عشرين؟ الحساب بسيط، والافتراض هو الخطر.",
              "Like asking: if this section grew sevenfold in ten years, how much in twenty? The arithmetic is simple, the assumption is the risk."],
        why: ["لأن الأنواع الجديدة بتنمو بمعدلات ضخمة مؤقتاً، ولو أخدت المعدل حرفياً هتوصل لأرقام غير واقعية.",
              "Because new types grow at huge rates temporarily, and taking the rate literally produces unrealistic numbers."] },
  run: function () {
    var dec = typeDec("3D"), base = decRange(dec, 2010, 2019)[0], prev = decRange(dec, 2000, 2009)[0];
    var ratio = prev.count ? base.count / prev.count : null;
    var proj = ratio ? base.count * Math.pow(ratio, 2) : null;
    var target = 5000, rate = base.count ? Math.pow(target / base.count, 1 / 2) - 1 : null;
    return {
      html: figs([[t("مقاس: عقد 2000", "Measured: 2000s"), nfmt(prev.count), "", t("3D بسنة", "3D with a year")],
                  [t("مقاس: عقد 2010", "Measured: 2010s"), nfmt(base.count), "", t("آخر عقد كامل", "last complete decade")],
                  [t("مقاس: النمو", "Measured: growth"), ratio ? fmt(ratio, 2) + "×" : "—", t("لكل عقد", "per decade"), t("بين العقدين", "between the two")],
                  [t("متوقع: عقد 2030", "Projected: 2030s"), proj ? nfmt(proj) : "—", t("سجل", "records"), t("إسقاط، مش قياس", "projection, not a measurement")]]) +
        figs([[t("العكس: هدف 5 000", "Reverse: target 5,000"), rate === null ? "—" : pct(rate * 100, 1), t("لكل عقد", "per decade"), t("المعدل المطلوب لعقدين", "rate needed over two decades")]]),
      f: "ratio  = " + nfmt(base.count) + " ÷ " + nfmt(prev.count) + " = " + (ratio ? fmt(ratio, 3) : "—") + "\n" +
         "proj   = " + nfmt(base.count) + " × " + (ratio ? fmt(ratio, 3) : "—") + "^2 = " + (proj ? nfmt(proj) : "—") + "  [projection]\n" +
         "rate   = (5000 ÷ " + nfmt(base.count) + ")^(1/2) − 1 = " + (rate === null ? "—" : pct(rate * 100, 2)),
      as: t("النمو المقاس بين عقدين فقط، والأنواع الجديدة بتتباطأ بعد مرحلة التبني. استمرار نفس النسبة لعقدين افتراض قوي، والرقم الناتج حد أعلى وليس تقديراً.",
            "Growth is measured between two decades only, and new types slow after adoption. Holding the same ratio for two decades is a strong assumption, so the result is an upper bound rather than an estimate."),
      cn: t("النمو المقاس " + (ratio ? fmt(ratio, 1) + "×" : "—") + " لكل عقد، ولو استمر لعقدين يوصل عقد 2030 لحوالي " + (proj ? nfmt(proj) : "—") +
            " سجل. الرقم ده أكبر من كل 3D المؤرخ اليوم بمرات، وده بالظبط اللي يخلي الإسقاط حداً أعلى ومش تقديراً.",
            "Measured growth is " + (ratio ? fmt(ratio, 1) + "×" : "—") + " per decade, and held for two decades it would put the 2030s at about " + (proj ? nfmt(proj) : "—") +
            " records. That is several times all dated 3D today, which is exactly why the projection is an upper bound rather than an estimate.")
    };
  }});

ana({ sec: "sim2", kw: "فيديو إسقاط 2030 reverse video projection",
  t: ["إسقاط الفيديو لعقد 2030: الرقم يخرج عن المعقول", "Projecting video to the 2030s: the number leaves the plausible range"],
  s: ["نمو الفيديو المقاس من عقد 2000 لعقد 2010، مطبَّقاً لعقدين، مع العكس لهدف مليون.",
      "Video's measured growth from the 2000s to the 2010s applied over two decades, with the reverse for a million-record target."],
  ex: { what: ["بياخد نسبة نمو الفيديو بين عقدين مقاسين، ويطبّقها مرتين، ويحسب المعدل المطلوب لمليون سجل.",
               "It takes video's measured two-decade growth, applies it twice, and computes the rate a million records would need."],
        ana: ["زي ما تعمم سنة واحدة على عشر سنين: الأرقام هتطلع ضخمة، والافتراض هو اللي بيفشل.",
              "Like generalising one year across ten: the numbers come out huge and the assumption is what fails."],
        why: ["عشان تشوف إن نفس المنهج اللي بيطلع رقم معقول في نوع كبير بيطلع رقم غير معقول في نوع سريع النمو، والفرق في الأداة مش في البيانات.",
              "So you can see the same method that gives a sensible number for a large type gives an absurd one for a fast-growing type, and the difference is the tool, not the data."] },
  run: function () {
    var dec = typeDec("VIDEO"), base = decRange(dec, 2010, 2019)[0], prev = decRange(dec, 2000, 2009)[0];
    var ratio = prev.count ? base.count / prev.count : null;
    var proj = ratio ? base.count * Math.pow(ratio, 2) : null;
    var target = 1000000, rate = base.count ? Math.pow(target / base.count, 1 / 2) - 1 : null;
    return {
      html: figs([[t("مقاس: عقد 2000", "Measured: 2000s"), nfmt(prev.count), "", ""],
                  [t("مقاس: عقد 2010", "Measured: 2010s"), nfmt(base.count), "", t("آخر عقد كامل", "last complete decade")],
                  [t("مقاس: النمو", "Measured: growth"), ratio ? fmt(ratio, 2) + "×" : "—", t("لكل عقد", "per decade"), ""],
                  [t("متوقع: عقد 2030", "Projected: 2030s"), proj ? nfmt(proj) : "—", t("سجل", "records"), t("إسقاط، مش قياس", "projection, not a measurement")]]) +
        figs([[t("العكس: هدف مليون", "Reverse: one million"), rate === null ? "—" : pct(rate * 100, 1), t("لكل عقد", "per decade"), t("مقارنة بالمقاس", "against the measured")]]),
      f: "ratio = " + nfmt(base.count) + " ÷ " + nfmt(prev.count) + " = " + (ratio ? fmt(ratio, 3) : "—") + "\n" +
         "proj  = " + nfmt(base.count) + " × " + (ratio ? fmt(ratio, 3) : "—") + "^2 = " + (proj ? nfmt(proj) : "—") + "  [projection]\n" +
         "rate  = (1000000 ÷ " + nfmt(base.count) + ")^(1/2) − 1 = " + (rate === null ? "—" : pct(rate * 100, 2)),
      as: t("عقد 2010 في الفيديو شاذ لأن الدخول الجماعي للمؤسسات حصل فيه. تعميم النسبة دي على عقدين بيدي رقم أكبر من كل المكتبة الحالية تقريباً، وده علامة على أن الافتراض مش صالح.",
            "The 2010s are an outlier for video because institutions joined in bulk then. Extending that ratio over two decades gives a figure close to the whole current catalogue, which is a sign the assumption is not valid."),
      cn: t("الطريقة نفسها بتدي هنا " + (proj ? nfmt(proj) : "—") + " سجل، أي " + (proj ? fmt(proj / (typeCount(ENT[0], "SOUND") + typeCount(ENT[0], "VIDEO") + typeCount(ENT[0], "3D")), 1) : "—") +
            " ضعف سجلات الصوت والفيديو والمجسّمات اليوم كلها. الاستنتاج مش إن الفيديو هيكبر، الاستنتاج إن معدل نمو مقاس على عقد واحد شاذ ماينفعش يتعمم: الأداة بتغلط على النوع السريع، وده درس في استخدامها.",
            "The same method gives " + (proj ? nfmt(proj) : "—") + " records here, " + (proj ? fmt(proj / (typeCount(ENT[0], "SOUND") + typeCount(ENT[0], "VIDEO") + typeCount(ENT[0], "3D")), 1) : "—") +
            " times today's sound, video and 3D records combined. The conclusion is not that video will grow; it is that a growth rate measured over one exceptional decade cannot be generalised. The tool fails on a fast-moving type, and that is a lesson about using it.")
    };
  }});

ana({ sec: "sim2", kw: "صور ونصوص نفس المعدل equal rate share",
  t: ["نفس المعدل بيحافظ على النسبة بين الصور والنصوص", "The same rate keeps the image-to-text ratio"],
  s: ["إسقاط الصور والنصوص لعقد 2030 بنفس المعدل، وماذا يحدث للنسبة بينهما.",
      "Projecting images and texts to the 2030s at the same rate, and what happens to the ratio between them."],
  ex: { what: ["بيطبّق نفس المعدل على نوعين مختلفين، ويقارن النسبة بينهما قبل وبعد.",
               "It applies the same rate to two different types and compares the ratio between them before and after."],
        ana: ["زي ما ترفع سعرين 10%: الفرق بينهم بيكبر، لكن نسبتهم زي ما هي.",
              "Like raising two prices by 10%: the gap grows, the ratio stays."],
        why: ["عشان تعرف إن المعدل الواحد مش بيعيد توزيع المكتبة. تغيير التركيب محتاج معدلات مختلفة، ومش معدل واحد للكل.",
              "So you know one rate does not redistribute the catalogue. Changing its mix needs different rates, not one rate for everything."] },
  run: function () {
    var i = decRange(typeDec("IMAGE"), 2010, 2019)[0], x = decRange(typeDec("TEXT"), 2010, 2019)[0];
    var r = 0.03, steps = 2;
    var ip = i.count * Math.pow(1 + r, steps), xp = x.count * Math.pow(1 + r, steps);
    var before = share(i.count, i.count + x.count), after = share(ip, ip + xp);
    return {
      html: figs([[t("مقاس: صور 2010", "Measured: images 2010s"), nfmt(i.count), "", pct(before, 2) + t(" من الاثنين", " of the two")],
                  [t("مقاس: نصوص 2010", "Measured: texts 2010s"), nfmt(x.count), "", pct(100 - before, 2) + t(" من الاثنين", " of the two")],
                  [t("متوقع: صور 2030", "Projected: images 2030s"), nfmt(ip), "", t("بمعدل 3%", "at 3%")],
                  [t("متوقع: نصوص 2030", "Projected: texts 2030s"), nfmt(xp), "", t("بعد النسبة", "share after")]]) +
        figs([[t("النسبة قبل", "Share before"), pct(before, 2), "", t("صور من الاثنين", "images of the two")],
              [t("النسبة بعد", "Share after"), pct(after, 2), "", t("نفس الرقم", "the same figure")],
              [t("الفرق", "Difference"), fmt(after - before, 4) + " " + t("نقطة", "points"), "", t("صفر تقريباً", "almost zero")]]),
      f: "projected = base × (1 + 0.03)^2\nimages: " + nfmt(i.count) + " → " + nfmt(ip) + "\ntexts:  " + nfmt(x.count) + " → " + nfmt(xp) + "\n" +
         "share before = " + pct(before, 3) + "  ·  after = " + pct(after, 3),
      as: t("المعدل واحد للاثنين بالافتراض، وعشان كده النسبة ثابتة رياضياً. النتيجة مش اكتشاف عن البيانات، هي خاصية في الأداة، والتحليل بيقولها صراحة.",
            "The rate is the same for both by assumption, which is why the share is mathematically fixed. The result is a property of the tool, not a finding about the data, and the analysis says so."),
      cn: t("النسبة قبل " + pct(before, 2) + " وبعد " + pct(after, 2) + "، الفرق صفر. " +
            "ده يوضح إن المحاكاة بمعدل واحد مش هتغيّر تركيب المكتبة أبداً، مهما كان المعدل. أي سؤال عن تغيّر التركيب محتاج معدلات مختلفة لكل نوع.",
            "The share is " + pct(before, 2) + " before and " + pct(after, 2) + " after, a difference of zero. " +
            "A single-rate simulation therefore never changes the catalogue's mix, whatever the rate. Any question about the mix changing needs different rates per type.")
    };
  }});

ana({ sec: "sim2", kw: "نسبة مفتوحة 70% reverse open share target",
  t: ["محاكاة: لو نصف المكتبة المفتوح زاد لعشر نقاط", "Simulation: ten points more openness for the catalogue"],
  s: ["السجلات اللي لازم تتفتح عشان نسبة المكتبة توصل 70%، والعكس بسرعة تحسّن محددة.",
      "The records that must open for the catalogue to reach 70% open, and the reverse at a chosen rate of improvement."],
  ex: { what: ["بيحسب الفرق بين نسبة الانفتاح الحالية و70%، ويضربه في إجمالي المكتبة، ثم يحوّله لعقود بسرعة محددة.",
               "It takes the gap between the current open share and 70%, multiplies by the catalogue total, then converts it into decades at a chosen pace."],
        ana: ["زي ما تحسب كام سجل ملكية لازم يتغيّر عشان نصف المدينة يبقى موثّق: الرقم بيقول حجم الإصلاح.",
              "Like working out how many property records must change for half the city to be documented: the number sizes the reform."],
        why: ["لأن كل نقطة مئوية على مكتبة بهذا الحجم = 636 ألف سجل، والرقم ده بيحدد إن السياسة هي الأداة الوحيدة.",
              "Because each percentage point on a catalogue this size is 636,000 records, and that makes policy the only tool."] },
  run: function () {
    var cur = share(listOf(REUSE, "open"), TOTAL), on = listOf(REUSE, "open");
    var target = 70, need = TOTAL * (target - cur) / 100, pace = 1;
    var decades = (target - cur) / pace;
    var perPoint = TOTAL / 100;
    return {
      html: figs([[t("مقاس: مفتوح الآن", "Measured: open now"), pct(cur, 1), "", nfmt(on) + t(" سجل", " records")],
                  [t("متوقع: 70%", "Projected: 70%"), pct(target, 0), "", nfmt(TOTAL * target / 100) + t(" سجل", " records")],
                  [t("متوقع: سجلات مطلوبة", "Projected: records needed"), nfmt(need), t("سجل", "records"), t("فرق عن الواقع", "gap to close")],
                  [t("سجل لكل نقطة مئوية", "Records per percentage point"), nfmt(perPoint), "", t("على هذه المكتبة", "on this catalogue")]]) +
        figs([[t("العكس: عقود بسرعة نقطة/عقد", "Reverse: decades at 1 pt/decade"), fmt(decades, 1), t("عقد", "decades"), t("افتراض السرعة", "assumed pace")]]),
      f: "records_needed = total × (target − current) ÷ 100\n               = " + nfmt(TOTAL) + " × (" + target + " − " + fmt(cur, 2) + ") ÷ 100\n               = " + nfmt(need) + "\n\n" +
         "reverse: decades = (" + target + " − " + fmt(cur, 2) + ") ÷ " + pace + " = " + fmt(decades, 2),
      as: t("الحساب بيفترض إن السجلات الجديدة بتتفتح من الحالات المقيدة أو المحتاجة تصريح. السرعة افتراض، ومفيش في البيانات معدل تحسّن مقاس عبر الزمن.",
            "The calculation assumes new open records come from the restricted or permission states. The pace is an assumption; the data hold no measured rate of improvement over time."),
      cn: t("عشر نقاط مئوية على هذه المكتبة معناها " + nfmt(need) + " سجل لازم يتفتح، وهو رقم أكبر من مكتبة كاملة. " +
            "عشان كده نسبة الانفتاح بتتحرك بالسياسة ومش بالمجهود: كل نقطة = " + nfmt(perPoint) + " سجل.",
            "Ten percentage points on this catalogue means " + nfmt(need) + " records must open, a figure larger than a whole catalogue. " +
            "That is why the open share moves by policy rather than effort: each point is " + nfmt(perPoint) + " records.")
    };
  }});
