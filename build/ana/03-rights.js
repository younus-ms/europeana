/* ============================================================================
   Section 3 — rights and reuse (21–33)
   ========================================================================== */
sec("rights", "الحقوق وإعادة الاستخدام", "Rights and reuse");

ana({ sec: "rights", kw: "مفتوح open reuse إعادة استخدام نسبة",
  t: ["نصيب المكتبة المفتوح للاستخدام", "The share of the catalogue open for reuse"],
  s: ["السجلات اللي Europeana بتصنفها مفتوحة، مقابل المقيّدة والمحتاجة تصريح.",
      "Records Europeana classifies as open, against restricted and permission-only."],
  src: "بُعد REUSABILITY على الاستعلام * (تصنيف Europeana نفسه).",
  ex: { what: ["بيحسب نسبة السجلات اللي يمكن إعادة استخدامها بلا إذن، من إجمالي المكتبة، حسب تصنيف Europeana.",
               "It computes the share of records reusable without asking permission, out of the catalogue, using Europeana's own classification."],
        ana: ["زي ما تنظر على مكتبة وتشوف كام كتاب تقدر تستعيره فوراً، وكام لازم تسأل أمين المكتبة، وكام للقراءة في المكان فقط.",
              "Like looking at a library and seeing how many books you can borrow at once, how many need the librarian's permission, and how many are reading-room only."],
        why: ["ده الرقم اللي بيحدد إذا كانت المكتبة مفيدة فعلاً لمشروع: الحجم الكبير مش نافع لو معظمه محتاج إذن.",
              "This is the number that decides whether the catalogue is actually useful for a project: size is not useful if most of it needs permission."] },
  run: function () {
    var o = reuseCount(ENT[0], "open"), r = reuseCount(ENT[0], "restricted"), p = reuseCount(ENT[0], "permission");
    return {
      html: figs([[t("مفتوح", "Open"), nfmt(o), "", pct(share(o, TOTAL), 2)],
                  [t("مقيّد", "Restricted"), nfmt(r), "", pct(share(r, TOTAL), 2)],
                  [t("بتصريح", "Permission"), nfmt(p), "", pct(share(p, TOTAL), 2)],
                  [t("المجموع", "Total"), nfmt(o + r + p), "", pct(share(o + r + p, TOTAL), 2)]]),
      f: "open_share = open ÷ total × 100\n           = " + nfmt(o) + " ÷ " + nfmt(TOTAL) + " × 100\n           = " + pct(share(o, TOTAL), 2),
      as: t("تصنيف Europeana لمستوى إعادة الاستخدام (open / restricted / permission) هو المصدر، مش تقدير البرنامج. التصنيف بيتحسب من بيان الحقوق في كل سجل.",
            "Europeana's reusability classification (open / restricted / permission) is the source, not this app's estimate. It is derived from each record's rights statement."),
      cn: t(pct(share(o, TOTAL), 1) + " من المكتبة مفتوح (" + nfmt(o) + " سجل)، و" + pct(share(r + p, TOTAL), 1) +
            " مقيّد أو محتاج تصريح. يعني نص المكتبة تقريباً قابل للاستخدام فوراً، والنص التاني محتاج تحقق من الحقوق قبل أي منتج.",
            pct(share(o, TOTAL), 1) + " of the catalogue is open (" + nfmt(o) + " records), and " + pct(share(r + p, TOTAL), 1) +
            " is restricted or needs permission. About half is usable immediately, and the other half needs a rights check before any product.")
    };
  }});

ana({ sec: "rights", kw: "تجاري commercial بند licence cc0 by",
  t: ["كام سجل يسمح بالاستخدام التجاري؟", "How many records allow commercial use?"],
  s: ["مجموع السجلات اللي بيان حقوقها يسمح بالاستخدام التجاري، ومقارنته بتصنيف Europeana للمفتوح.",
      "Records whose rights statement allows commercial use, compared with Europeana's open classification."],
  src: "بُعد RIGHTS على الاستعلام * (50 بيان حقوق)، مع تجميع العائلات (CC0، PDM، BY، BY-SA) وربطها ببُعد REUSABILITY.",
  ex: { what: ["بيصنّف كل بيان حقوق لعائلة، ويحدد العائلات اللي تسمح باستخدام تجاري (CC0، علامة الملكية العامة، CC BY، CC BY-SA)، ويجمعها.",
               "It groups every rights statement into a family, identifies the families that permit commercial use (CC0, Public Domain Mark, CC BY, CC BY-SA) and adds them up."],
        ana: ["زي ما تفرّق بين «تقدر تقرأ الكتاب» و«تقدر تبيعه»: الاتنين استخدام، لكن واحد منهم بس بيسمح بالكسب.",
              "Like telling “you may read the book” from “you may sell it”: both are uses, but only one allows earning."],
        why: ["لأن أي منتج تجاري على المكتبة لازم يعتمد على الرقم ده مش على رقم «المفتوح»، والفرق بينهم هو المساحة اللي ممكن تغلط فيها.",
              "Because any commercial product built on the catalogue must rely on this number rather than the “open” one; the gap between them is where mistakes happen."] },
  run: function () {
    var o = reuseCount(ENT[0], "open");
    var nc = RIGHTS_FAM.filter(function (f) { return !FAM[f.key].comm; });
    var ncc = sum(nc, function (f) { return f.count; });
    var topComm = RIGHTS_FAM.filter(function (f) { return FAM[f.key].comm; }).slice(0, 4);
    return {
      html: figs([[t("يسمح تجارياً", "Commercial allowed"), nfmt(COMMERCIAL), "", pct(share(COMMERCIAL, TOTAL), 2)],
                  [t("غير مسموح", "Not allowed"), nfmt(ncc), "", pct(share(ncc, TOTAL), 2)],
                  [t("تصنيف «مفتوح»", "“Open” classification"), nfmt(o), "", pct(share(o, TOTAL), 2)],
                  [t("الفرق", "Gap"), nfmt(o - COMMERCIAL), "", t("بين التصنيف والحقوق", "between classification and rights")]]) +
        tbl([t("عائلة الحقوق", "Rights family"), t("سجلات", "Records")],
          topComm.map(function (f) { return [t(FAM[f.key].ar, FAM[f.key].en), nfmt(f.count)]; })),
      f: "commercial = CC0 + PDM + CC BY + CC BY-SA families\n           = " + nfmt(COMMERCIAL) + " (" + pct(share(COMMERCIAL, TOTAL), 2) + ")\n" +
         "open (Europeana) = " + nfmt(o) + " (" + pct(share(o, TOTAL), 2) + ")\ngap = " + nfmt(o - COMMERCIAL) + " records",
      as: t("التجميع من روابط الحقوق نفسها: أي بيان فيه by-nc أو by-nd أو InC أو NoC أو CNE اتحسب غير تجاري. لو بيان حقوق ناقص في السجل، السجل مش داخل في أي من الرقمين.",
            "The grouping follows the rights URIs themselves: any statement with by-nc, by-nd, InC, NoC or CNE counts as non-commercial. If a record has no rights statement it is in neither figure."),
      cn: t(nfmt(COMMERCIAL) + " سجل بس بيسمح بالاستخدام التجاري (" + pct(share(COMMERCIAL, TOTAL), 1) + ")، بينما تصنيف «مفتوح» بيغطي " +
            nfmt(o) + " سجل. الفرق " + nfmt(o - COMMERCIAL) + " سجل هو سجلات مفتوحة للاستخدام لكن مش للاستخدام التجاري (مثل CC BY-NC).",
            "Only " + nfmt(COMMERCIAL) + " records allow commercial use (" + pct(share(COMMERCIAL, TOTAL), 1) + "), while the “open” classification covers " +
            nfmt(o) + ". The gap of " + nfmt(o - COMMERCIAL) + " records is material that is open for reuse but not for commercial reuse (such as CC BY-NC).")
    };
  }});

ana({ sec: "rights", kw: "محفوظ الحقوق in copyright inc",
  t: ["المحفوظ الحقوق", "Material still in copyright"],
  s: ["سجلات «محفوظ الحقوق» ونصيبها، وأكثر نوع فيها.",
      "Records marked In Copyright, their share, and the type holding most of them."],
  ex: { what: ["بيعد السجلات اللي بيان حقوقها «محفوظ الحقوق» (بما فيها المحفوظ لأغراض تعليمية والعمل اليتيم) ويقارنها بالمكتبة.",
               "It counts records whose rights statement is In Copyright (including educational-use and orphan-work variants) and compares them with the catalogue."],
        ana: ["زي ما تلاقي كتب في المكتبة لسه صاحبها عايش: موجودة على الرف، لكن مش مسموح تصورها وتنشرها.",
              "Like finding books in a library whose author is still alive: on the shelf, but you may not photograph and publish them."],
        why: ["النسبة دي هي الجزء اللي لازم تتفاوض عليه. لو مشروعك بيعتمد على صور القرن العشرين، ده الحاجز الأساسي.",
              "This is the part you would have to negotiate. If your project relies on twentieth-century images, this is the main barrier."] },
  run: function () {
    var incFam = RIGHTS_FAM.filter(function (f) { return /^inc/.test(f.key); });
    var c = sum(incFam, function (f) { return f.count; });
    var byType = TYPES.map(function (x) {
      var fam = (TD[x.label] && TD[x.label].rights) || [];
      var inc = sum(fam.filter(function (r) { return /^inc/.test(rfam(r.label)); }), function (r) { return r.count; });
      return { id: x.label, c: inc, share: share(inc, x.count) };
    }).sort(function (a, b) { return b.c - a.c; });
    return {
      html: figs([[t("محفوظ الحقوق", "In copyright"), nfmt(c), "", pct(share(c, TOTAL), 2)],
                  [t("منه تعليمي", "Educational use"), nfmt(RIGHTS_FAM.filter(function (f) { return f.key === "inc-edu"; }).reduce(function (a, f) { return a + f.count; }, 0)), "", ""],
                  [t("أكثر نوع", "Top type"), typeName(byType[0].id), "", pct(byType[0].share, 1) + t(" من نوعه", " of its type")]]),
      f: "in_copyright = InC + InC-EDU + InC-OW-EU\n             = " + nfmt(c) + " (" + pct(share(c, TOTAL), 2) + ")",
      as: t("«محفوظ الحقوق» بيان حقوق عام، ومش معناه إن كل السجلات دي ليها نفس المالك أو نفس مدة الحماية. التحقق من سجل بعينه لازم يكون في السجل نفسه.",
            "In Copyright is a general rights statement; it does not mean these records share an owner or a protection term. Checking a specific record has to happen on that record."),
      cn: t(nfmt(c) + " سجل محفوظ الحقوق (" + pct(share(c, TOTAL), 1) + "). أكثر نوع فيه هو " + typeName(byType[0].id) +
            " بنسبة " + pct(byType[0].share, 1) + " من نوعه. دي المادة اللي لازم تتفاوض عليها قبل أي استخدام تجاري.",
            nfmt(c) + " records are in copyright (" + pct(share(c, TOTAL), 1) + "). The type holding most is " + typeName(byType[0].id) +
            " at " + pct(byType[0].share, 1) + " of its own total. This is the material to negotiate before any commercial use.")
    };
  }});

ana({ sec: "rights", kw: "cc0 ملكية عامة public domain pdm",
  t: ["الملكية العامة: CC0 وعلامة الملكية العامة", "Public domain: CC0 and the Public Domain Mark"],
  s: ["السجلات اللي حقوقها متنازل عنها أو منتهية، ونصيبها.",
      "Records whose rights are waived or expired, and their share."],
  ex: { what: ["بيجمع عائلتين: CC0 (تنازل صريح عن الحقوق) وعلامة الملكية العامة (حقوق منتهية).",
               "It adds two families: CC0 (an explicit waiver) and the Public Domain Mark (expired rights)."],
        ana: ["زي ما تفرّق بين كتاب صاحبه قال «خده» وكتاب حقوقه انتهت بحكم الزمن: النتيجة واحدة عملياً، والطريق مختلف.",
              "Like telling a book whose owner said “take it” from one whose rights expired with time: the practical result is the same, the route is different."],
        why: ["دي أنقى مادة للمنتجات: استخدام تجاري بلا شرط نسبة ولا مشاركة بالمثل. الرقم بيقول كام منها متاح فعلاً.",
              "This is the cleanest material for products: commercial use with no attribution or share-alike condition. The figure says how much of it exists."] },
  run: function () {
    var cc0 = RIGHTS_FAM.filter(function (f) { return f.key === "cc0"; }).reduce(function (a, f) { return a + f.count; }, 0);
    var pdm = RIGHTS_FAM.filter(function (f) { return f.key === "pdm"; }).reduce(function (a, f) { return a + f.count; }, 0);
    return {
      html: figs([[t("CC0", "CC0"), nfmt(cc0), "", pct(share(cc0, TOTAL), 2)],
                  [t("علامة الملكية العامة", "Public Domain Mark"), nfmt(pdm), "", pct(share(pdm, TOTAL), 2)],
                  [t("المجموع", "Total"), nfmt(cc0 + pdm), "", pct(share(cc0 + pdm, TOTAL), 2)]]),
      f: "public_domain = CC0 + PDM = " + nfmt(cc0) + " + " + nfmt(pdm) + " = " + nfmt(cc0 + pdm) + " (" + pct(share(cc0 + pdm, TOTAL), 2) + ")",
      as: t("CC0 تنازل عن الحقوق، وعلامة الملكية العامة إقرار إن الحقوق منتهية. الاتنين بيسمحوا باستخدام تجاري، لكن مسؤولية التأكد من الحالة القانونية للشيء نفسه على المستخدم.",
            "CC0 is a waiver, the Public Domain Mark a statement that rights have expired. Both allow commercial use, but confirming the legal status of a specific object remains the user's responsibility."),
      cn: t(nfmt(cc0 + pdm) + " سجل في الملكية العامة (" + pct(share(cc0 + pdm, TOTAL), 1) + " من المكتبة). دي أفضل مادة لأي منتج تجاري، لأنها بلا شرط نسبة ولا مشاركة بالمثل.",
            nfmt(cc0 + pdm) + " records are in the public domain (" + pct(share(cc0 + pdm, TOTAL), 1) + " of the catalogue). This is the best material for a commercial product, free of attribution and share-alike conditions.")
    };
  }});

ana({ sec: "rights", kw: "غير تجاري nc non commercial by-nc",
  t: ["المادة غير التجارية", "Non-commercial material"],
  s: ["سجلات بترخيص يمنع الاستخدام التجاري (NC أو NoC-NC)، ونصيبها.",
      "Records under a licence that forbids commercial use (NC or NoC-NC), and their share."],
  ex: { what: ["بيجمع كل بيان حقوق فيه شرط «غير تجاري»، بما فيه الرخص الإبداعية NC والبيانات اللي بتسمح بالاستخدام غير التجاري فقط.",
               "It adds every rights statement carrying a non-commercial condition, including the NC Creative Commons licences and statements permitting non-commercial use only."],
        ana: ["زي ما تلاقي صور في كتاب مسموح تنقلها في بحث، لكن مش في إعلان: نفس الصورة، استخدامين مختلفين.",
              "Like images in a book you may reproduce in a paper but not in an advert: the same image, two different uses."],
        why: ["دي المادة اللي بتخدع الناس: مفتوحة ومتاحة، لكن مش للبيع. لو هتبني منتج، لازم تستبعدها أو تتفاوض.",
              "This is the material that misleads people: open and available, but not for sale. A product has to exclude it or negotiate."] },
  run: function () {
    var nc = RIGHTS_FAM.filter(function (f) { return /-nc/.test(f.key) || f.key === "noc-nc"; });
    var c = sum(nc, function (f) { return f.count; });
    return {
      html: figs([[t("غير تجاري", "Non-commercial"), nfmt(c), "", pct(share(c, TOTAL), 2)],
                  [t("منه NoC-NC", "of which NoC-NC"), nfmt(RIGHTS_FAM.filter(function (f) { return f.key === "noc-nc"; }).reduce(function (a, f) { return a + f.count; }, 0)), "", ""],
                  [t("منه رخص CC", "of which CC"), nfmt(c - RIGHTS_FAM.filter(function (f) { return f.key === "noc-nc"; }).reduce(function (a, f) { return a + f.count; }, 0)), "", ""]]) +
        tbl([t("العائلة", "Family"), t("سجلات", "Records")], nc.map(function (f) { return [t(FAM[f.key].ar, FAM[f.key].en), nfmt(f.count)]; })),
      f: "non_commercial = Σ (by-nc*, by-nd*, noc-nc)\n               = " + nfmt(c) + " (" + pct(share(c, TOTAL), 2) + ")",
      as: t("BY-ND (بدون تعديل) اتحسب هنا لأنه بيمنع التعديل، وده قيد على المنتج حتى لو الاستخدام نفسه غير تجاري. التصنيف ده للعرض وليس رأياً قانونياً.",
            "BY-ND (no derivatives) is counted here because it forbids modification, a constraint on any product even when the use itself is non-commercial. This grouping is for display, not legal advice."),
      cn: t(nfmt(c) + " سجل (" + pct(share(c, TOTAL), 1) + ") تحت شرط غير تجاري أو بدون تعديل. لو المشروع تجاري، الأرقام دي بتخرج من الحساب من الأول.",
            nfmt(c) + " records (" + pct(share(c, TOTAL), 1) + ") carry a non-commercial or no-derivatives condition. For a commercial project these come out of the count from the start.")
    };
  }});

ana({ sec: "rights", kw: "حقوق حسب النوع types rights table",
  t: ["الحقوق حسب نوع المادة", "Rights by type of material"],
  s: ["نسبة المفتوح والمقيّد والمحتاج تصريح في كل نوع من الخمسة.",
      "The open, restricted and permission shares inside each of the five types."],
  ex: { what: ["بيحسب لكل نوع نسبة السجلات المفتوحة والمقيّدة والمحتاجة تصريح، من إجمالي سجلات النوع.",
               "For each type it computes the share of open, restricted and permission-only records out of that type's total."],
        ana: ["زي ما تقارن حقوق الصور وحقوق الأغاني في نفس المكتبة: القاعدة واحدة، والنتيجة مختلفة تماماً.",
              "Like comparing the rights of photographs and of songs in the same library: one rule, very different outcomes."],
        why: ["لأن قرار «أستخدم صور بس» أو «أستخدم كل حاجة» بيتحدد بالجدول ده، مش بالنسبة العامة للمكتبة.",
              "Because the decision “images only” or “everything” is set by this table, not by the catalogue-wide share."] },
  run: function () {
    var rows = TYPES.map(function (x) {
      var d = TD[x.label] || { reuse: [] };
      var o = sum(d.reuse.filter(function (r) { return r.label === "open"; }), function (r) { return r.count; });
      var r = sum(d.reuse.filter(function (r) { return r.label === "restricted"; }), function (r) { return r.count; });
      var p = sum(d.reuse.filter(function (r) { return r.label === "permission"; }), function (r) { return r.count; });
      return [typeName(x.label), nfmt(x.count), pct(share(o, x.count), 1), pct(share(r, x.count), 1), pct(share(p, x.count), 1)];
    });
    var op = typeRankBy(typeOpenPct);
    return {
      html: figs([[t("أكثر نوع انفتاحاً", "Most open type"), pct(op[0].v, 1), "", typeName(op[0].ty)],
                  [t("أقل نوع انفتاحاً", "Least open type"), pct(op[op.length - 1].v, 1), "", typeName(op[op.length - 1].ty)],
                  [t("الفرق بينهما", "Gap between them"), fmt(op[0].v - op[op.length - 1].v, 1), t("نقطة", "points"), t("من النوع الأكبر", "of the largest type")]]) +
        tbl([t("النوع", "Type"), t("سجلات", "Records"), t("مفتوح", "Open"), t("مقيّد", "Restricted"), t("بتصريح", "Permission")], rows),
      f: "open_share(type) = open(type) ÷ records(type) × 100\n(each row computed separately; rows are not comparable in size)",
      as: t("كل نوع محسوب من إجماليه، والأنواع أحجامها مختلفة جداً (من 13 704 إلى 37 مليون)، فالنسبة وحدها مش كافية للمقارنة.",
            "Each type is computed from its own total, and the types differ enormously in size (13,704 to 37 million), so the percentage alone is not enough to compare them."),
      cn: t("الصور والنصوص هما النوعان الأكثر انفتاحاً، والصوت هو الأقل. اختيار نوع المادة بيحدد نسبة المفتوح قبل أي شيء تاني.",
            "Images and texts are the most open types, sound the least. Choosing a type of material decides the open share before anything else.")
    };
  }});

ana({ sec: "rights", kw: "صوت sound أغاني تسجيلات openness",
  t: ["الصوت والفيديو: أقل أنواع المكتبة انفتاحاً", "Sound and video: the least open types"],
  s: ["نسبة المفتوح في الصوت والفيديو مقابل الصور والنصوص، والفرق بينهم.",
      "The open share for sound and video against images and texts, and the gap between them."],
  ex: { what: ["بيقارن نسبة السجلات المفتوحة في الصوت والفيديو بنسبتها في الصور والنصوص.",
               "It compares the open share of sound and video records with that of images and texts."],
        ana: ["زي ما تلاقي كتب قديمة مفتوحة وأغاني قديمة محفوظة: الحقوق في التسجيلات أطول وأعقد.",
              "Like finding old books open and old recordings locked: rights in sound run longer and are more tangled."],
        why: ["لو مشروعك بيحتاج صوت، الحجم المتاح فعلاً صغير جداً، والقرار بيتغير تماماً.",
              "If your project needs sound, the genuinely available volume is tiny, and the decision changes completely."] },
  run: function () {
    var s = typeCount(ENT[0], "SOUND"), so = sum(TD.SOUND.reuse.filter(function (r) { return r.label === "open"; }), function (r) { return r.count; });
    var i = typeCount(ENT[0], "IMAGE"), io = sum(TD.IMAGE.reuse.filter(function (r) { return r.label === "open"; }), function (r) { return r.count; });
    var x = typeCount(ENT[0], "TEXT"), xo = sum(TD.TEXT.reuse.filter(function (r) { return r.label === "open"; }), function (r) { return r.count; });
    var v = typeCount(ENT[0], "VIDEO"), vo = sum(TD.VIDEO.reuse.filter(function (r) { return r.label === "open"; }), function (r) { return r.count; });
    var low = share(vo, v) < share(so, s) ? { n: t("الفيديو", "video"), v: share(vo, v) } : { n: t("الصوت", "sound"), v: share(so, s) };
    return {
      html: figs([[t("صوت مفتوح", "Open sound"), nfmt(so), "", pct(share(so, s), 1) + t(" من الصوت", " of sound")],
                  [t("فيديو مفتوح", "Open video"), nfmt(vo), "", pct(share(vo, v), 1) + t(" من الفيديو", " of video")],
                  [t("صور مفتوحة", "Open images"), nfmt(io), "", pct(share(io, i), 1) + t(" من الصور", " of images")],
                  [t("نصوص مفتوحة", "Open texts"), nfmt(xo), "", pct(share(xo, x), 1) + t(" من النصوص", " of texts")],
                  [t("الفرق مع الصور", "Gap to images"), fmt(share(io, i) - low.v, 1) + " " + t("نقطة", "points"), "", t("من أقل نوع", "from the lowest type")]]),
      f: "open_share(sound) = " + nfmt(so) + " ÷ " + nfmt(s) + " = " + pct(share(so, s), 2) + "\n" +
         "open_share(video) = " + nfmt(vo) + " ÷ " + nfmt(v) + " = " + pct(share(vo, v), 2) + "\n" +
         "open_share(image) = " + nfmt(io) + " ÷ " + nfmt(i) + " = " + pct(share(io, i), 2) + "\n" +
         "lowest = " + low.n + " at " + pct(low.v, 2) + "\ngap to images = " + fmt(share(io, i) - low.v, 2) + " percentage points",
      as: t("الحساب على تصنيف إعادة الاستخدام في Europeana. الصوت في المكتبة حجمه صغير أصلاً (" + nfmt(s) + " سجل)، فالنسبة محسوبة على قاعدة صغيرة.",
            "The calculation uses Europeana's reusability classification. Sound is a small part of the catalogue to begin with (" + nfmt(s) + " records), so the share rests on a small base."),
      cn: t("الصوت مفتوح بنسبة " + pct(share(so, s), 1) + " والفيديو " + pct(share(vo, v), 1) + " فقط، مقابل " + pct(share(io, i), 1) + " للصور و" + pct(share(xo, x), 1) +
            " للنصوص. أقل نوع فعلياً هو " + low.n + "، والفرق مع الصور " + fmt(share(io, i) - low.v, 1) + " نقطة. لو محتاج صوت أو فيديو، المتاح فعلاً " + nfmt(so + vo) +
            " سجل، وده رقم صغير جداً لمشروع.",
            "Sound is open at " + pct(share(so, s), 1) + " and video at " + pct(share(vo, v), 1) + ", against " + pct(share(io, i), 1) + " for images and " + pct(share(xo, x), 1) +
            " for texts. The lowest type is actually " + low.n + ", " + fmt(share(io, i) - low.v, 1) + " points below images. If you need sound or video, " + nfmt(so + vo) +
            " records are actually open, a very small number for a project.")
    };
  }});

ana({ sec: "rights", kw: "انفتاح البلدان countries open best worst",
  t: ["أكثر وأقل بلد انفتاحاً", "The most and least open country"],
  s: ["نسبة المفتوح في البلدان الثمانية الكبيرة، وأعلاها وأدناها.",
      "The open share in the eight large countries, highest and lowest."],
  ex: { what: ["بيحسب نسبة المفتوح في كل بلد من البلدان الثمانية ويرتبهم.",
               "It computes the open share for each of the eight countries and ranks them."],
        ana: ["زي ما تلاقي فرعين لنفس السلسلة بسياسة مختلفة: نفس المنتج، وقاعدة مختلفة.",
              "Like finding two branches of the same chain with different policies: the same goods, a different rule."],
        why: ["عشان تعرف إن نسبة الانفتاح قرار مؤسسي وطني، مش خاصية ثابتة في المكتبة.",
              "So you know the open share is a national and institutional decision, not a fixed property of the catalogue."] },
  run: function () {
    var list = Object.keys(CTYX).map(function (c) {
      var e = ent("C:" + c);
      return { c: c, s: openShare(e), n: e.total, o: reuseCount(e, "open") };
    }).sort(function (a, b) { return b.s - a.s; });
    return {
      html: figs([[t("الأعلى: " + ctyName(list[0].c), "Highest: " + list[0].c), pct(list[0].s, 1), "", nfmt(list[0].o) + t(" سجل مفتوح", " open records")],
                  [t("الأدنى: " + ctyName(list[list.length - 1].c), "Lowest: " + list[list.length - 1].c), pct(list[list.length - 1].s, 1), "", nfmt(list[list.length - 1].o) + t(" سجل مفتوح", " open records")],
                  [t("المدى", "Range"), fmt(list[0].s - list[list.length - 1].s, 1), t("نقطة", "points"), t("بين الثمانية", "across the eight")]]) +
        tbl([t("البلد", "Country"), t("مفتوح", "Open"), t("من سجلاته", "Of its records"), t("سجلاته", "Records")],
        list.map(function (x) { return [ctyName(x.c), nfmt(x.o), pct(x.s, 1), nfmt(x.n)]; })),
      f: "open_share(country) = open ÷ records × 100\nhighest = " + list[0].c + " " + pct(list[0].s, 2) + "\nlowest  = " + list[list.length - 1].c + " " + pct(list[list.length - 1].s, 2) + "\nrange   = " + fmt(list[0].s - list[list.length - 1].s, 2) + " points",
      as: t("الثمانية هم أكبر البلدان المانحة فقط، وليسوا كل الـ47. بلدان صغيرة كتير ممكن تكون أعلى أو أدنى، لكنها مش في اللقطة دي.",
            "The eight are only the largest provider countries, not all 47. Many small countries may sit higher or lower but are not in this snapshot."),
      cn: t("المدى بين أعلى وأقل بلد " + fmt(list[0].s - list[list.length - 1].s, 1) + " نقطة مئوية. الفرق ده مش عشوائي: هو انعكاس لسياسات مؤسسات وطنية مختلفة، ومش خاصية في البيانات نفسها.",
            "The range between the highest and lowest country is " + fmt(list[0].s - list[list.length - 1].s, 1) + " percentage points. That gap is not random: it reflects different national institutional policies, not a property of the data itself.")
    };
  }});

ana({ sec: "rights", kw: "ارتباط correlation حجم بلد انفتاح pearson",
  t: ["هل البلد الأكبر أكثر انفتاحاً؟", "Is the bigger country the more open one?"],
  s: ["معامل ارتباط بين حجم البلد ونسبة المفتوح في الثمانية.",
      "The correlation between country size and open share across the eight."],
  ex: { what: ["بيحسب معامل ارتباط بيرسون بين عدد سجلات البلد ونسبة المفتوح فيه.",
               "It computes Pearson's correlation between a country's record count and its open share."],
        ana: ["زي ما تسأل: هل المحلات الكبيرة بتبيع بالتقسيط أكتر؟ ممكن، لكن الرقم لوحده مش دليل على سبب.",
              "Like asking whether bigger shops sell on credit more often: possibly, but the number alone is not evidence of a cause."],
        why: ["بيوضح الفرق بين ارتباط وسبب. الرقم ده وصفي، ومش بيقول إن الحجم بيعمل انفتاح أو العكس.",
              "It shows the difference between correlation and cause. This figure is descriptive and does not say size produces openness or the reverse."] },
  run: function () {
    var pairs = Object.keys(CTYX).map(function (c) { var e = ent("C:" + c); return [e.total, openShare(e)]; });
    var r = pearson(pairs);
    return {
      html: figs([[t("عدد النقاط", "Points"), String(pairs.length), "", t("ثمانية بلدان", "eight countries")],
                  [t("معامل بيرسون", "Pearson r"), fmt(r, 3), "", t("من −1 إلى +1", "from −1 to +1")],
                  [t("مربع المعامل", "r²"), fmt(r * r, 3), "", t("نسبة التباين المفسَّر", "share of variance explained")]]),
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² · Σ(y−ȳ)²)\n  = " + fmt(r, 4) + "   (n = " + pairs.length + ")",
      as: t("ثماني نقاط فقط، فالمعامل حساس جداً لأي بلد واحد، ومش صالح للتعميم على 47 بلداً. الارتباط محسوب على الحجم ونسبة المفتوح، وليس على قيم أخرى.",
            "With only eight points the coefficient is very sensitive to any single country and cannot be generalised to all 47. It relates size to open share, nothing else."),
      cn: t("المعامل " + fmt(r, 3) + "، ومربعه " + fmt(r * r, 2) + ". " +
            (Math.abs(r) < 0.3 ? "العلاقة ضعيفة في هذه العينة، فلا يوجد دليل على أن البلد الأكبر أكثر انفتاحاً." :
             "العلاقة ملحوظة في هذه العينة، لكنها لا تثبت سبباً، وثماني نقاط لا تكفي للتعميم."),
            "The coefficient is " + fmt(r, 3) + ", squared " + fmt(r * r, 2) + ". " +
            (Math.abs(r) < 0.3 ? "The relation is weak in this sample, so there is no evidence that the larger country is the more open one." :
             "The relation is noticeable in this sample, but it proves no cause, and eight points cannot be generalised."))
    };
  }});

ana({ sec: "rights", kw: "ملف وسائط media تحميل ملف",
  t: ["كم سجل له ملف وسائط فعلاً؟", "How many records actually link to a media file?"],
  s: ["السجلات اللي ليها ملف (صورة أو صوت أو فيديو أو PDF) مقابل اللي مفيش.",
      "Records with a media file (image, audio, video or PDF) against those without."],
  ex: { what: ["بيعد السجلات اللي فيها ملف وسائط قابل للوصول، مقابل السجلات الوصفية بس.",
               "It counts records that link to an accessible media file, against records that are description only."],
        ana: ["زي بطاقة في فهرس مكتبة بتقول إن الكتاب موجود، لكنه مش على الرف: البطاقة مفيدة، والكتاب مش متاح.",
              "Like an index card saying a book exists but it is not on the shelf: the card is useful, the book is not available."],
        why: ["ده الفرق بين «سجل» و«ملف»: أي مشروع بيحتاج صور أو أصوات لازم يبدأ من الرقم ده مش من إجمالي المكتبة.",
              "This is the difference between a record and a file: any project needing images or audio must start from this figure, not the catalogue total."] },
  run: function () {
    var yes = 0, no = 0;
    MEDIA.forEach(function (m) { if (m.label === "true") yes = m.count; else no = m.count; });
    return {
      html: figs([[t("له ملف", "Has a file"), nfmt(yes), "", pct(share(yes, TOTAL), 2)],
                  [t("بلا ملف", "No file"), nfmt(no), "", pct(share(no, TOTAL), 2)],
                  [t("المجموع", "Total"), nfmt(yes + no), "", pct(share(yes + no, TOTAL), 2)]]),
      f: "with_media = " + nfmt(yes) + " (" + pct(share(yes, TOTAL), 2) + ")\nwithout_media = " + nfmt(no) + " (" + pct(share(no, TOTAL), 2) + ")",
      as: t("الحقل بيقول إن السجل بيشير لملف وسائط، ومش بيضمن إن الملف شغال أو بجودة عالية أو مسموح تحميله. الرقم عن الإشارة مش عن الملف نفسه.",
            "The field says the record points to a media file; it does not guarantee the file works, is high quality or may be downloaded. The figure is about the reference, not the file."),
      cn: t(nfmt(yes) + " سجل (" + pct(share(yes, TOTAL), 1) + ") بيشير لملف وسائط، و" + nfmt(no) +
            " سجل وصفي فقط. لو مشروعك بيحتاج صور، سقفك العملي هو الرقم الأول مش إجمالي المكتبة.",
            nfmt(yes) + " records (" + pct(share(yes, TOTAL), 1) + ") point to a media file, and " + nfmt(no) +
            " are description only. If your project needs images, your practical ceiling is the first number, not the catalogue total.")
    };
  }});

ana({ sec: "rights", kw: "ملف حسب النوع media type نسبة",
  t: ["أي نوع أقل تغطية بالملفات؟", "Which type is least covered by files?"],
  s: ["نسبة السجلات اللي ليها ملف في كل نوع.",
      "The share of records with a media file, by type."],
  ex: { what: ["بيحسب لكل نوع نسبة السجلات اللي ليها ملف وسائط.",
               "For each type it computes the share of records that link to a media file."],
        ana: ["زي ما تلاقي كتب في الفهرس من غير نسخة ممسوحة: البطاقة موجودة، والنسخة لأ.",
              "Like finding books in the index with no scanned copy: the card exists, the copy does not."],
        why: ["بيقول أي نوع ممكن تشتغل عليه فعلاً وأي نوع هتلاقي فيه سجلات بلا مادة.",
              "It says which type you can actually work with and which one will hand you records with no material."] },
  run: function () {
    var rows = TYPES.map(function (x) {
      var d = TD[x.label] || { media: [] };
      var y = sum(d.media.filter(function (m) { return m.label === "true"; }), function (m) { return m.count; });
      return { id: x.label, n: x.count, y: y, s: share(y, x.count) };
    }).sort(function (a, b) { return b.s - a.s; });
    return {
      html: figs([[t("أعلى تغطية: " + typeName(rows[0].id), "Best covered: " + typeName(rows[0].id)), pct(rows[0].s, 1), "", nfmt(rows[0].y) + t(" سجل", " records")],
                  [t("أقل تغطية: " + typeName(rows[rows.length - 1].id), "Least covered: " + typeName(rows[rows.length - 1].id)), pct(rows[rows.length - 1].s, 1), "", nfmt(rows[rows.length - 1].y) + t(" سجل", " records")],
                  [t("الفرق", "Gap"), fmt(rows[0].s - rows[rows.length - 1].s, 1), t("نقطة", "points"), ""]]) +
        tbl([t("النوع", "Type"), t("سجلات", "Records"), t("لها ملف", "With a file"), t("النسبة", "Share")],
        rows.map(function (r) { return [typeName(r.id), nfmt(r.n), nfmt(r.y), pct(r.s, 1)]; })),
      f: "media_share(type) = with_media ÷ records × 100\nhighest = " + rows[0].id + " " + pct(rows[0].s, 2) + "\nlowest  = " + rows[rows.length - 1].id + " " + pct(rows[rows.length - 1].s, 2),
      as: t("الحقل بيقول إن السجل بيشير لملف، ومش بيضمن إن الملف متاح فعلاً. النسب محسوبة من إجمالي كل نوع.",
            "The field says the record points to a file; it does not guarantee the file is reachable. Each share is computed from that type's own total."),
      cn: t("أعلى تغطية في " + typeName(rows[0].id) + " (" + pct(rows[0].s, 1) + ") وأقلها في " + typeName(rows[rows.length - 1].id) +
            " (" + pct(rows[rows.length - 1].s, 1) + "). النوع الأقل تغطية هو اللي فيه أكبر نسبة سجلات وصفية بلا مادة.",
            "The highest coverage is " + typeName(rows[0].id) + " (" + pct(rows[0].s, 1) + ") and the lowest " + typeName(rows[rows.length - 1].id) +
            " (" + pct(rows[rows.length - 1].s, 1) + "). The least covered type holds the largest share of description-only records.")
    };
  }});

ana({ sec: "rights", kw: "صيغة ملفات mime jpeg pdf png",
  t: ["صيغ الملفات: صيغة واحدة تهيمن", "File formats: one format dominates"],
  s: ["نصيب JPEG وPDF وباقي الصيغ من سجلات المكتبة.",
      "The share of JPEG, PDF and the other formats across the catalogue."],
  ex: { what: ["بيحسب نصيب كل صيغة ملف من إجمالي السجلات، ويحدد الصيغة الغالبة.",
               "It computes each file format's share of the catalogue and identifies the dominant one."],
        ana: ["زي ما تلاقي كل الصور في أرشيف بصيغة واحدة: أسهل في العرض، وأصعب في الحفظ طويل المدى.",
              "Like finding every photo in an archive in one format: easier to display, harder to preserve long term."],
        why: ["الصيغة الغالبة بتحدد جودة المادة وتكلفة استخدامها: JPEG مضغوط، وPDF مش صورة قابلة للاستخدام البصري.",
              "The dominant format sets the material's quality and the cost of using it: JPEG is compressed, and a PDF is not a usable image."] },
  run: function () {
    var jpg = 0, pdf = 0, png = 0;
    MIME.forEach(function (m) { if (m.label === "image/jpeg") jpg = m.count; if (m.label === "application/pdf") pdf = m.count; if (m.label === "image/png") png = m.count; });
    var top = MIME.slice(0, 6);
    return {
      html: figs([[t("JPEG", "JPEG"), nfmt(jpg), "", pct(share(jpg, TOTAL), 1)],
                  [t("PDF", "PDF"), nfmt(pdf), "", pct(share(pdf, TOTAL), 1)],
                  [t("PNG", "PNG"), nfmt(png), "", pct(share(png, TOTAL), 1)],
                  [t("صيغ أخرى", "Other formats"), nfmt(TOTAL - jpg - pdf - png), "", pct(share(TOTAL - jpg - pdf - png, TOTAL), 1)]]) +
        tbl([t("الصيغة", "Format"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue")],
          top.map(function (m) { return [m.label, nfmt(m.count), pct(share(m.count, TOTAL), 2)]; })),
      f: "share(jpeg) = " + nfmt(jpg) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(jpg, TOTAL), 2) + "\nshare(pdf)  = " + nfmt(pdf) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(pdf, TOTAL), 2),
      as: t("الصيغة حقل واحد لكل سجل، ومجموع الصيغ المعروضة أقل من إجمالي المكتبة لأن القائمة ترجع أكبر 50 صيغة فقط.",
            "Format is one field per record, and the listed formats add up to less than the catalogue because the list returns only the top 50."),
      cn: t("JPEG لوحده بيمثل " + pct(share(jpg, TOTAL), 1) + " من المكتبة، وPDF " + pct(share(pdf, TOTAL), 1) +
            ". أغلب المادة صور مضغوطة، والاستخدام البصري عالي الجودة محتاج الرجوع للمؤسسة الأصلية.",
            "JPEG alone is " + pct(share(jpg, TOTAL), 1) + " of the catalogue and PDF " + pct(share(pdf, TOTAL), 1) +
            ". Most material is compressed imagery, and high-quality visual reuse means going back to the holding institution.")
    };
  }});

ana({ sec: "rights", kw: "ثلاثي الأبعاد 3d مجسم",
  t: ["المجسّمات ثلاثية الأبعاد: أصغر نوع", "3D: the smallest type"],
  s: ["عدد سجلات 3D ونصيبها ونسبة المفتوح فيها.",
      "The number of 3D records, their share, and how open they are."],
  ex: { what: ["بيحسب سجلات النوع 3D ونصيبها من المكتبة ونسبة المفتوح فيها.",
               "It counts 3D records, their share of the catalogue, and their open share."],
        ana: ["زي ما تلاقي ركن صغير في متحف فيه منحوتات ممسوحة بالليزر: قليل، لكنه أغلى تقنياً.",
              "Like a small corner of a museum holding laser-scanned sculptures: few, but the most expensive technically."],
        why: ["النوع ده بيقول إن المكتبة بتجرب تقنيات جديدة، لكن حجمه صغير جداً، فمش مصدر عملي لمشروع الآن.",
              "This type shows the catalogue experimenting with new technology, but it is far too small to be a practical source for a project today."] },
  run: function () {
    var n = typeCount(ENT[0], "3D");
    var o = sum(TD["3D"].reuse.filter(function (r) { return r.label === "open"; }), function (r) { return r.count; });
    return {
      html: figs([[t("سجلات 3D", "3D records"), nfmt(n), "", pct(share(n, TOTAL), 3)],
                  [t("مفتوح", "Open"), nfmt(o), "", pct(share(o, n), 1) + t(" من النوع", " of the type")],
                  [t("مقارنة بالصور", "Against images"), nfmt(typeCount(ENT[0], "IMAGE") / n) + "×", "", t("الصور أكبر بهذا المضاعف", "images are this many times larger")]]),
      f: "share_3d = " + nfmt(n) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(n, TOTAL), 4) + "\nopen_3d = " + nfmt(o) + " ÷ " + nfmt(n) + " = " + pct(share(o, n), 2),
      as: t("العدد صغير جداً، فأي نسبة عليه حساسة لتغيرات فردية: إضافة مئة سجل تغيّر النسبة بوضوح.",
            "The base is very small, so any share on it is sensitive to individual changes: adding a hundred records moves the percentage visibly."),
      cn: t("المجسّمات ثلاثية الأبعاد " + nfmt(n) + " سجل فقط (" + pct(share(n, TOTAL), 3) + ")، منها " + nfmt(o) +
            " مفتوح. النوع ده مش مصدر عملي لمشروع الآن، لكنه مؤشر على اتجاه التقنية في المكتبة.",
            "There are only " + nfmt(n) + " 3D records (" + pct(share(n, TOTAL), 3) + "), of which " + nfmt(o) +
            " are open. This type is not a practical source for a project now, but it marks the catalogue's technical direction.")
    };
  }});
