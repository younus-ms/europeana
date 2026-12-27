/* ============================================================================
   Section 8 — rights and files, deeper (70–77)
   ========================================================================== */
sec("rw2", "الحقوق والملفات بعمق", "Rights and files, deeper");

ana({ sec: "rw2", kw: "فيديو أقل نوع انفتاحاً permission video least open",
  t: ["الفيديو: أقل أنواع المكتبة انفتاحاً على الإطلاق", "Video: the least open type in the catalogue"],
  s: ["نسبة المفتوح في الفيديو مقابل الصوت والصور والنصوص، وأكبر حالة حقوق فيه.",
      "The open share in video against sound, images and texts, and its largest rights state."],
  ex: { what: ["بيحسب نسبة المفتوح في كل نوع من الخمسة، ويطلع أقلهم، ويعرض أكبر حالة حقوق داخل الفيديو.",
               "It computes the open share in each of the five types, finds the lowest, and shows the largest rights state inside video."],
        ana: ["زي ما تلاقي أفلام قديمة كلها محفوظة الحقوق رغم إنها قديمة: الحقوق في الصورة المتحركة أطول وأصعب.",
              "Like finding old films all still in copyright despite their age: rights in moving images run longer and are harder."],
        why: ["لأن المشاريع اللي بتعتمد على الفيديو بتلاقي نفسها أمام نوع حجمه صغير جداً ومفتوح منه أقل من 4%. الرقم ده بيغيّر الجدوى.",
              "Because video-based projects face a type that is small to begin with and under 4% open. That figure changes whether the project is viable."] },
  run: function () {
    var list = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) {
      return { ty: ty, o: typeOpenPct(ty), p: typePermPct(ty), r: typeRestrPct(ty), n: typeCount(ENT[0], ty), on: listOf(TD[ty] && TD[ty].reuse, "open") };
    }).sort(function (a, b) { return a.o - b.o; });
    var low = list[0], img = list[list.length - 1];
    return {
      html: figs([[t("أقل نوع انفتاحاً", "Least open type"), pct(low.o, 1), "", typeName(low.ty) + " · " + nfmt(low.on) + t(" سجل", " records")],
                  [t("أكثر نوع انفتاحاً", "Most open type"), pct(img.o, 1), "", typeName(img.ty) + " · " + nfmt(img.on) + t(" سجل", " records")],
                  [t("الفرق", "Gap"), fmt(img.o - low.o, 1), t("نقطة", "points"), t("بين الطرفين", "between the two ends")]]) +
        tbl([t("النوع", "Type"), t("سجلات", "Records"), t("سجلات مفتوحة", "Open records"), t("مفتوح", "Open"), t("محفوظ الحقوق", "Restricted"), t("تصريح", "Permission")],
        list.map(function (x) { return [typeName(x.ty), nfmt(x.n), nfmt(x.on), pct(x.o, 1), pct(x.r, 1), pct(x.p, 1)]; })),
      f: "open_share(type) = open ÷ type_records × 100\n" +
         list.map(function (x) { return x.ty + ": " + nfmt(x.on) + " ÷ " + nfmt(x.n) + " = " + pct(x.o, 2); }).join("\n"),
      as: t("الحساب على تصنيف إعادة الاستخدام كما تنشره Europeana في كل سجل. الفيديو حجمه صغير في المكتبة (" + nfmt(low.n) + " سجل)، فالنسبة محسوبة على قاعدة صغيرة.",
            "The calculation uses the reusability classification Europeana publishes on each record. Video is a small part of the catalogue (" + nfmt(low.n) + " records), so the share rests on a small base."),
      cn: t("أقل نوع انفتاحاً هو " + typeName(low.ty) + " بنسبة " + pct(low.o, 1) + "، وأكثره انفتاحاً " + typeName(img.ty) + " بنسبة " + pct(img.o, 1) +
            ". الفرق " + fmt(img.o - low.o, 1) + " نقطة. والفيديو مش بس أقل انفتاحاً، ده كذلك " + pct(low.p, 1) + " منه تصريح مطلوب، يعني الباب مفتوح للتفاوض أكتر من إنه مقفول، ومحدش فتحه.",
            "The least open type is " + typeName(low.ty) + " at " + pct(low.o, 1) + ", the most open " + typeName(img.ty) + " at " + pct(img.o, 1) +
            ", a gap of " + fmt(img.o - low.o, 1) + " points. Video is not only the least open: " + pct(low.p, 1) + " of it needs permission, which means the door is open to negotiation more than locked, and nobody has opened it.")
    };
  }});

ana({ sec: "rw2", kw: "ملفات الوسائط تغطية نوع media file coverage",
  t: ["الفيديو نصفه بلا ملف: تغطية الملفات حسب النوع", "Half of video has no file: file coverage by type"],
  s: ["نسبة السجلات اللي لها ملف وسائط فعلاً في كل نوع، وأقل نوع تغطية.",
      "The share of records that actually link to a media file in each type, and the least covered type."],
  ex: { what: ["لكل نوع، بيقسم السجلات اللي لها ملف على إجمالي النوع، ويطلع أقلهم تغطية.",
               "For each type it divides records with a file by the type total, then finds the least covered."],
        ana: ["زي ما تلاقي فهرس كتب كامل وفيه جزء بس اللي موجود على الرف: الفهرس مش دليل على الوجود.",
              "Like finding a complete book index where only part of the books are on the shelf: the index is no proof of presence."],
        why: ["عشان ماتحسبش الحجم من السجلات: السجل اللي بلا ملف مش قابل للاستخدام مهما كانت حقوقه.",
              "So you do not size the collection by records: a record with no file is unusable whatever its rights say."] },
  run: function () {
    var list = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) {
      return { ty: ty, n: typeCount(ENT[0], ty), m: typeMediaPct(ty), withFile: listOf(TD[ty] && TD[ty].media, "true") };
    }).sort(function (a, b) { return a.m - b.m; });
    var low = list[0];
    return {
      html: figs([[t("أقل تغطية", "Least covered"), pct(low.m, 1), "", typeName(low.ty)],
                  [t("أكثر تغطية", "Best covered"), pct(list[list.length - 1].m, 1), "", typeName(list[list.length - 1].ty)],
                  [t("سجلات بلا ملف", "Records without a file"), nfmt(low.n - low.withFile), "", t("في " + typeName(low.ty), "in " + typeName(low.ty))]]) +
        tbl([t("النوع", "Type"), t("سجلات", "Records"), t("لها ملف", "With a file"), t("التغطية", "Coverage"), t("بلا ملف", "Without")],
        list.map(function (x) { return [typeName(x.ty), nfmt(x.n), nfmt(x.withFile), pct(x.m, 1), nfmt(x.n - x.withFile)]; })),
      f: "coverage(type) = with_file ÷ type_records × 100\n" +
         list.map(function (x) { return x.ty + ": " + nfmt(x.withFile) + " ÷ " + nfmt(x.n) + " = " + pct(x.m, 2); }).join("\n"),
      as: t("حقل MEDIA في Europeana معناه إن السجل بيشير لملف، ومش معناه إن الملف متاح أو بجودة معينة. الحساب بيقيس الإشارة، مش الملف نفسه.",
            "Europeana's MEDIA field means the record points at a file; it does not mean the file is reachable or of any given quality. The calculation measures the pointer, not the file."),
      cn: t("أقل تغطية في " + typeName(low.ty) + " بنسبة " + pct(low.m, 1) + " فقط، مقابل " + pct(list[list.length - 1].m, 1) + " في " + typeName(list[list.length - 1].ty) +
            ". يعني " + nfmt(low.n - low.withFile) + " سجل فيديو في الفهرس بلا ملف، أي " + fmt((low.n - low.withFile) / typeCount(ENT[0], "3D"), 0) +
            " ضعف إجمالي سجلات المجسّمات ثلاثية الأبعاد كلها.",
            "Coverage is lowest in " + typeName(low.ty) + " at just " + pct(low.m, 1) + ", against " + pct(list[list.length - 1].m, 1) + " in " + typeName(list[list.length - 1].ty) +
            ". That means " + nfmt(low.n - low.withFile) + " video records in the catalogue with no file, " + fmt((low.n - low.withFile) / typeCount(ENT[0], "3D"), 0) +
            " times the entire record count of the 3D type.")
    };
  }});

ana({ sec: "rw2", kw: "صورة مصغرة بلا ملف thumbnail media gap",
  t: ["3.4 مليون سجل له صورة مصغرة وبلا ملف", "3.4 million records have a thumbnail and no file"],
  s: ["السجلات اللي لها صورة مصغرة ناقص اللي لها ملف: مساحة بيعِد وعداً ومش بيسلّمه.",
      "Records with a thumbnail minus records with a file: the space that promises a preview and does not deliver it."],
  ex: { what: ["بيطرح عدد السجلات اللي لها ملف من عدد اللي لها صورة مصغرة، ويطلع الفرق كنسبة.",
               "It subtracts records with a file from records with a thumbnail and reports the difference as a share."],
        ana: ["زي ما تشوف صورة صغيرة على باب محل والمحل مقفول: الصورة موجودة، والبضاعة لأ.",
              "Like seeing a small picture on a shop door with the shop shut: the picture exists, the goods do not."],
        why: ["لأن أي واجهة بتبني على الصورة المصغرة هتعرض سجلات مالهاش ملف، والمستخدم هيدوس ويلاقي لا شيء.",
              "Because any interface built on thumbnails will show records with no file, and the user will click through to nothing."] },
  run: function () {
    var th = listOf(THUMB, "true"), md = listOf(MEDIA, "true");
    var gap = th - md;
    return {
      html: figs([[t("لها صورة مصغرة", "With a thumbnail"), nfmt(th), "", pct(share(th, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("لها ملف", "With a file"), nfmt(md), "", pct(share(md, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("الفرق", "Difference"), nfmt(gap), t("سجل", "records"), t("بلا ملف", "no file")],
                  [t("كنسبة من المكتبة", "As a share"), pct(share(gap, TOTAL), 2), "", t("وعد بلا تسليم", "promise without delivery")]]),
      f: "gap = with_thumbnail − with_file\n    = " + nfmt(th) + " − " + nfmt(md) + " = " + nfmt(gap) + "  (" + pct(share(gap, TOTAL), 2) + " of the catalogue)",
      as: t("الحقلان مستقلان في الفهرس، فممكن يكون فيه سجلات لها ملف وبلا صورة مصغرة كمان، والفرق ده مش تقاطع دقيق. الرقم بيقيس المسافة بين الحقلين، ومش عدد السجلات اللي لها صورة وبلا ملف بالضبط.",
            "The two fields are independent in the catalogue, so some records may have a file and no thumbnail as well, and the difference is not an exact intersection. The figure measures the distance between the two fields, not exactly how many records have one and not the other."),
      cn: t("الفرق " + nfmt(gap) + " سجل (" + pct(share(gap, TOTAL), 2) + ") هو مساحة خطر في أي واجهة: السجلات دي بتظهر بصورة مصغرة وبتوعد بمعاينة، ومفيش فيها ملف. " +
            "والفرق ده أكبر من سجلات الصوت والفيديو والمجسّمات مع بعض (" + nfmt(typeCount(ENT[0], "SOUND") + typeCount(ENT[0], "VIDEO") + typeCount(ENT[0], "3D")) + ")، فمش تفصيلة.",
            "The " + nfmt(gap) + "-record gap (" + pct(share(gap, TOTAL), 2) + ") is a risk area for any interface: those records show a thumbnail and promise a preview while holding no file. " +
            "The gap is larger than sound, video and 3D combined (" + nfmt(typeCount(ENT[0], "SOUND") + typeCount(ENT[0], "VIDEO") + typeCount(ENT[0], "3D")) + "), so it is not a detail.")
    };
  }});

ana({ sec: "rw2", kw: "عائلات الحقوق محفوظ الحقوق أكبر عائلة rights families",
  t: ["أكبر عائلة حقوق هي محفوظ الحقوق", "The largest rights family is in copyright"],
  s: ["توزيع المكتبة على عائلات الحقوق، وأكبر عائلة ونصيبها.",
      "The catalogue split across rights families, and the largest family's share."],
  ex: { what: ["بيجمع كل رابط حقوق في الفهرس تحت عائلة معنى واحدة، ويحسب نصيب كل عائلة.",
               "It groups every rights URI in the catalogue under one family of meaning and computes each family's share."],
        ana: ["زي ما تجمع كل أنواع التصاريح على باب محل في ثلاث لوحات: مفتوح، بإذن، ممنوع.",
              "Like grouping the many signs on a shop door into three boards: open, by permission, forbidden."],
        why: ["عشان تعرف إن تنوع روابط الحقوق في الفهرس مش تنوع في المعنى: أغلبها بترجع لثلاث حالات.",
              "So you know the many rights URIs in the catalogue are not many meanings: most reduce to three states."] },
  run: function () {
    var rows = RIGHTS_FAM.map(function (f) { return { k: f.key, n: f.count, s: share(f.count, TOTAL), uris: f.uris.length }; });
    var top = rows[0];
    var famSum = sum(rows, function (x) { return x.n; });
    var openFam = rows.filter(function (x) { return x.k === "cc0" || x.k === "pdm" || x.k === "by" || x.k === "by-sa"; });
    var openSum = sum(openFam, function (x) { return x.n; });
    return {
      html: figs([[t("أكبر عائلة", "Largest family"), pct(top.s, 1), "", t(FAM[top.k].ar, FAM[top.k].en)],
                  [t("عائلات مفتوحة معاً", "Open families together"), pct(share(openSum, TOTAL), 1), "", nfmt(openSum) + t(" سجل", " records")],
                  [t("النسبة بينهما", "Ratio between them"), fmt(top.s / share(openSum, TOTAL), 2), "×", t("أكبر عائلة ÷ المفتوح", "largest ÷ open")]]) +
        tbl([t("العائلة", "Family"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue"), t("روابط", "URIs")],
        rows.map(function (x) { return [t(FAM[x.k].ar, FAM[x.k].en), nfmt(x.n), pct(x.s, 2), String(x.uris)]; })) +
        cap(t("مجموع العائلات " + nfmt(famSum) + " سجل، أي أقل من المكتبة بـ " + nfmt(TOTAL - famSum) + " سجل مفيهاش بيان حقوق منشور.",
              "The families sum to " + nfmt(famSum) + " records, short of the catalogue by " + nfmt(TOTAL - famSum) + " records with no published rights statement.")),
      f: "share(family) = records ÷ total × 100\nlargest = " + t(FAM[top.k].en, FAM[top.k].en) + ": " + nfmt(top.n) + " ÷ " + nfmt(TOTAL) + " = " + pct(top.s, 2) + "\nfamilies = " + rows.length + " over " + sum(rows, function (x) { return x.uris; }) + " URIs",
      as: t("التجميع بيعتمد على رابط الحقوق نفسه، والروابط اللي مش معروفة بتتحط في عائلة «بيان آخر». مفيش هنا تفسير قانوني، ده تصنيف للروابط كما هي.",
            "The grouping follows the rights URI itself, and unknown URIs fall into an other-statement family. There is no legal interpretation here, only a classification of the URIs as published."),
      cn: t("أكبر عائلة هي " + t(FAM[top.k].ar, FAM[top.k].en) + " بـ" + pct(top.s, 1) + " من المكتبة، وهي أكبر من عائلة المفتوح كاملة. " +
            "يعني أكبر كتلة واحدة في المكتبة هي الكتلة اللي مش مسموح استخدامها، وده أهم رقم لأي منتج تجاري.",
            "The largest family is " + t(FAM[top.k].en, FAM[top.k].en) + " at " + pct(top.s, 1) + " of the catalogue, larger than the entire open family. " +
            "The single biggest block in the catalogue is the one that may not be reused, which is the most important figure for any commercial product.")
    };
  }});

ana({ sec: "rw2", kw: "استخدام تجاري مسموح نسبة commercial reuse allowed",
  t: ["كام سجل يسمح بالاستخدام التجاري فعلاً؟", "How many records actually allow commercial use?"],
  s: ["مجموع العائلات اللي بتسمح بالاستخدام التجاري، مقابل المكتبة كلها.",
      "The sum of the families that allow commercial use, against the whole catalogue."],
  ex: { what: ["بيجمع عائلات CC0 وعلامة الملكية العامة وCC BY وCC BY-SA، لأنها الوحيدة اللي بتسمح باستخدام تجاري، ويطلع نسبتها.",
               "It adds the CC0, Public Domain Mark, CC BY and CC BY-SA families, the only ones permitting commercial use, and reports their share."],
        ana: ["زي ما تفرّق بين «تقدر تقرا» و«تقدر تبيع»: المكتبة بتسمح بالأول أكتر بكتير من التاني.",
              "Like separating being allowed to read from being allowed to sell: the catalogue permits far more of the first than the second."],
        why: ["لأن أي مشروع بيدخل فلوس لازم يبدأ من الرقم ده، ومش من إجمالي المكتبة.",
              "Because any project that earns money must start from this number, not from the catalogue total."] },
  run: function () {
    var comm = sum(RIGHTS_FAM.filter(function (f) { return FAM[f.key].comm; }), function (f) { return f.count; });
    var non = sum(RIGHTS_FAM.filter(function (f) { return !FAM[f.key].comm; }), function (f) { return f.count; });
    var rows = RIGHTS_FAM.filter(function (f) { return FAM[f.key].comm; }).map(function (f) {
      return [t(FAM[f.key].ar, FAM[f.key].en), nfmt(f.count), pct(share(f.count, TOTAL), 2)];
    });
    return {
      html: figs([[t("يسمح تجارياً", "Commercial allowed"), nfmt(comm), t("سجل", "records"), pct(share(comm, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("غير مسموح تجارياً", "Not allowed"), nfmt(non), t("سجل", "records"), pct(share(non, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("النسبة بينهم", "Ratio"), fmt(non / comm, 2), "", t("غير مسموح لكل مسموح", "not allowed per allowed")]]) +
        tbl([t("العائلة", "Family"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue")], rows),
      f: "commercial = CC0 + PDM + BY + BY-SA\n           = " + nfmt(comm) + "  (" + pct(share(comm, TOTAL), 2) + ")\n" +
         "not allowed = " + nfmt(non) + "  (" + pct(share(non, TOTAL), 2) + ")",
      as: t("التصنيف بيستخدم معنى كل عائلة كما تنشره Europeana في رابط الحقوق. NC وND مش مسموح بيهم تجارياً، وده تفسير الرابط نفسه ومش اجتهاد مننا.",
            "The classification uses each family's meaning as Europeana publishes it in the rights URI. NC and ND do not permit commercial use, which is the URI's own meaning, not our judgement."),
      cn: t("المسموح تجارياً " + nfmt(comm) + " سجل، أي " + pct(share(comm, TOTAL), 1) + " من المكتبة، مقابل " + nfmt(non) + " غير مسموح. " +
            "يعني نص المكتبة تقريباً قابل للبناء عليه تجارياً، والنص التاني لأ. أي رقم عن «حجم المكتبة» لازم يتقسم على الرقمين دول قبل أي قرار.",
            "Commercial use is allowed for " + nfmt(comm) + " records, " + pct(share(comm, TOTAL), 1) + " of the catalogue, against " + nfmt(non) + " not allowed. " +
            "About half the catalogue can carry a commercial product and the other half cannot. Any figure about the catalogue's size must be split by these two numbers before a decision.")
    };
  }});

ana({ sec: "rw2", kw: "سجلات بلا بيان حقوق missing rights 269",
  t: ["سجلات بلا بيان حقوق منشور", "Records with no published rights statement"],
  s: ["الفرق بين إجمالي المكتبة ومجموع كل بيانات الحقوق، وما يعنيه عملياً.",
      "The gap between the catalogue total and the sum of all rights statements, and what it means in practice."],
  ex: { what: ["بيجمع كل قيم حقل الحقوق ويقارنها بإجمالي المكتبة، ويطلع الفرق.",
               "It sums every value of the rights field and compares the result with the catalogue total."],
        ana: ["زي ما تلاقي سجل ملكية فيه بيت واحد بلا صاحب مكتوب: مش مشكلة كبيرة في العدد، ومشكلة كبيرة في القرار.",
              "Like a property register with one house and no owner recorded: a small problem in count, a large one in decision."],
        why: ["لأن السجل اللي بلا حقوق مش «مفتوح» ولا «مقفول»، هو غير معروف، والتعامل معه كأنه مفتوح هو أخطر قرار ممكن.",
              "Because a record with no rights is neither open nor closed, it is unknown, and treating it as open is the riskiest choice available."] },
  run: function () {
    var withR = sum(RIGHTS, function (x) { return x.count; });
    var missing = TOTAL - withR;
    return {
      html: figs([[t("مجموع بيانات الحقوق", "Sum of rights statements"), nfmt(withR), "", pct(share(withR, TOTAL), 4) + t(" من المكتبة", " of the catalogue")],
                  [t("بلا بيان", "Without a statement"), nfmt(missing), t("سجل", "records"), pct(share(missing, TOTAL), 5)],
                  [t("نسبة من المكتبة", "Share of catalogue"), fmt(share(missing, TOTAL) * 100, 1) + t(" من المليون", " per million"), "", t("جزء صغير جداً", "a very small part")]]),
      f: "missing = total − Σ rights\n        = " + nfmt(TOTAL) + " − " + nfmt(withR) + " = " + nfmt(missing) + "\n" +
         "share = " + nfmt(missing) + " ÷ " + nfmt(TOTAL) + " × 100 = " + fmt(share(missing, TOTAL), 5) + "%",
      as: t("الحقل ممكن يكون فاضي أو فيه قيمة غير معروفة، والحساب مش بيفرّق بين الحالتين. الفرق صغير جداً بالنسبة للمكتبة، لكنه مش صفر.",
            "The field may be empty or carry an unrecognised value, and the calculation does not separate the two. The gap is tiny against the catalogue, but it is not zero."),
      cn: t("عدد السجلات بلا حقوق " + nfmt(missing) + " فقط، أي جزء من مية ألف. عملياً: المكتبة مغطاة بالحقوق تغطية شبه كاملة، والمشكلة الحقيقية مش الغياب، لكن إن أغلب الحقوق مش بتسمح بالاستخدام.",
            "Only " + nfmt(missing) + " records carry no rights statement, a fraction of a ten-thousandth. In practice the catalogue is almost fully covered by rights: the real problem is not absence but that most statements do not permit reuse.")
    };
  }});

ana({ sec: "rw2", kw: "الحجم الممنوع 46% غير قابل للاستخدام blocked volume",
  t: ["46% من المكتبة غير قابل للاستخدام بلا إذن", "46% of the catalogue is unusable without permission"],
  s: ["مجموع السجلات المقيدة والمحتاجة تصريح، بالأرقام وبالنسبة، مقابل المفتوح.",
      "The restricted plus permission-required records, in numbers and share, against the open ones."],
  ex: { what: ["بيجمع حالتي الإغلاق (مقيد ومحتاج تصريح) ويقارنهم بالمفتوح، ويطلع الفرق بالأرقام.",
               "It adds the two closed states (restricted and permission) and compares them with the open records, in absolute numbers."],
        ana: ["زي ما تحسب مساحة محل مقفول في مول كبير: النسبة ممكن تكون مقبولة، والمساحة بالأرقام ضخمة.",
              "Like working out the closed floor space in a big mall: the percentage may look acceptable, the absolute area is enormous."],
        why: ["لأن 46% من رقم كبير جداً هو رقم أكبر من مكتبات كاملة. النسبة بتطمّن، والعدد بيصحّي.",
              "Because 46% of a very large number is bigger than entire catalogues. The percentage reassures, the count wakes you up."] },
  run: function () {
    var open = listOf(REUSE, "open"), restr = listOf(REUSE, "restricted"), perm = listOf(REUSE, "permission");
    var closed = restr + perm;
    return {
      html: figs([[t("مفتوح", "Open"), nfmt(open), "", pct(share(open, TOTAL), 1)],
                  [t("محفوظ الحقوق", "Restricted"), nfmt(restr), "", pct(share(restr, TOTAL), 1)],
                  [t("تصريح مطلوب", "Permission needed"), nfmt(perm), "", pct(share(perm, TOTAL), 1)],
                  [t("مغلق معاً", "Closed together"), nfmt(closed), "", pct(share(closed, TOTAL), 1)]]) +
        cap(t("الرقم المغلق " + nfmt(closed) + " أكبر من إجمالي سجلات " + nfmt(CTYS[0].count) + " في أكبر بلد مانح، ومش نسبة صغيرة على مقياس المكتبة.",
              "The closed figure of " + nfmt(closed) + " is larger than the entire catalogue of " + nfmt(CTYS[0].count) + " in the largest provider country, and is not small on this catalogue's scale.")),
      f: "closed = restricted + permission\n       = " + nfmt(restr) + " + " + nfmt(perm) + " = " + nfmt(closed) + "\n" +
         "share = " + nfmt(closed) + " ÷ " + nfmt(TOTAL) + " × 100 = " + pct(share(closed, TOTAL), 2),
      as: t("الحالتان مختلفتان في المعنى: المقيد مش قابل للتفاوض عادة، والمحتاج تصريح قابل. جمعهما هنا بيقيس الحجم اللي مش متاح فوراً، ومش بيساوي بينهم.",
            "The two states differ in meaning: restricted is usually not negotiable, permission is. Adding them measures the volume not immediately available; it does not equate them."),
      cn: t("المغلق " + nfmt(closed) + " سجل (" + pct(share(closed, TOTAL), 1) + ")، وهو أكبر من كل سجلات " + ctyName(CTYS[0].id) +
            " وحدها. القرار العملي: لو محتاج تغطية واسعة بلا تفاوض، سقفك هو " + nfmt(open) + " سجل، ومش " + nfmt(TOTAL) + ".",
            "The closed block is " + nfmt(closed) + " records (" + pct(share(closed, TOTAL), 1) + "), larger than all of " + ctyName(CTYS[0].id) +
            "'s records on its own. In practice: if you need wide coverage without negotiation, your ceiling is " + nfmt(open) + " records, not " + nfmt(TOTAL) + ".")
    };
  }});

ana({ sec: "rw2", kw: "شكل الإغلاق نوع نوع restricted permission shape",
  t: ["شكل الإغلاق بيختلف بالنوع: صوت مقيد وفيديو بتصريح", "The shape of closure differs by type: sound restricted, video permission"],
  s: ["نصيب المحفوظ الحقوق مقابل التصريح داخل كل نوع، للتمييز بين نوعين من الإغلاق.",
      "The restricted share against the permission share inside each type, to separate two kinds of closure."],
  ex: { what: ["لكل نوع، بيقارن نسبة المحفوظ الحقوق بنسبة التصريح المطلوب، ويحدد أي حالة أغلب.",
               "For each type it compares the restricted share with the permission share and identifies the larger state."],
        ana: ["زي ما تلاقي نوع مادة مقفول لأنه محمي، ونوع تاني مقفول لأنه محتاج موافقة: الأول مسدود والتاني ممكن يتفتح.",
              "Like finding one kind of material locked because it is protected and another because it needs consent: the first is walled, the second can open."],
        why: ["لأن التصريح فرصة عمل: مادة كتير محتاجة تصريح معناها إن فيه طرف تتفاوض معاه، ومش جدار.",
              "Because permission is an opportunity: lots of permission-only material means a counterpart to negotiate with, not a wall."] },
  run: function () {
    var list = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) {
      var r = typeRestrPct(ty), p = typePermPct(ty);
      return { ty: ty, r: r, p: p, shape: p > r ? "permission" : "restricted", n: typeCount(ENT[0], ty), pn: listOf(TD[ty] && TD[ty].reuse, "permission") };
    });
    var perm = list.filter(function (x) { return x.shape === "permission"; });
    var mx = list.slice().sort(function (a, b) { return b.p - a.p; })[0];
    return {
      html: figs([[t("أنواع إغلاقها تصريح", "Types closed by permission"), String(perm.length), t("من 5", "of 5"), t("باب للتفاوض", "a door to negotiate")],
                  [t("أعلى تصريح", "Highest permission"), pct(mx.p, 1), "", typeName(mx.ty) + " · " + nfmt(mx.pn) + t(" سجل", " records")],
                  [t("أنواع إغلاقها تقييد", "Types closed by restriction"), String(5 - perm.length), t("من 5", "of 5"), t("جدار", "a wall")]]) +
        tbl([t("النوع", "Type"), t("محفوظ الحقوق", "Restricted"), t("تصريح", "Permission"), t("شكل الإغلاق", "Shape")],
        list.map(function (x) { return [typeName(x.ty), pct(x.r, 1), pct(x.p, 1), x.shape === "permission" ? t("تصريح", "permission") : t("مقيد", "restricted")]; })),
      f: "permission_share(type) = permission ÷ type_records × 100\n" +
         list.map(function (x) { return x.ty + ": " + pct(x.p, 2) + " permission vs " + pct(x.r, 2) + " restricted"; }).join("\n"),
      as: t("الحالتان من تصنيف إعادة الاستخدام في Europeana. النوع بحجم صغير جداً (3D) ممكن يتأثر بعشرات السجلات، فقراءته أضعف من الأنواع الكبيرة.",
            "Both states come from Europeana's reusability classification. The smallest type (3D) can be moved by dozens of records, so its reading is weaker than the large types'."),
      cn: t("في " + perm.length + " من 5 أنواع، الإغلاق شكله تصريح مش تقييد. أقصاها " + typeName(mx.ty) + " بنسبة " + pct(mx.p, 1) +
            " تصريح، أي " + nfmt(mx.pn) + " سجل. ده يعني إن المشكلة في الأنواع دي مش قانونية بحتة، لكنها مشكلة وصول: مين تكلم مين، وبأي شروط.",
            "In " + perm.length + " of the 5 types closure takes the form of permission rather than restriction. The strongest is " + typeName(mx.ty) + " at " + pct(mx.p, 1) +
            " permission, i.e. " + nfmt(mx.pn) + " records. The problem in those types is therefore not purely legal but one of access: who talks to whom, on what terms.")
    };
  }});
