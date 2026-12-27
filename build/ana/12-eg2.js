/* ============================================================================
   Section 12 — Egypt in depth (99–106)
   ========================================================================== */
sec("eg2", "مصر بعمق", "Egypt in depth");

ana({ sec: "eg2", kw: "مصر انفتاح أعلى من المكتبة egypt open premium",
  t: ["مادة مصر أكثر انفتاحاً من المكتبة بـ21 نقطة", "Egypt's material is 21 points more open than the catalogue"],
  s: ["نسبة المفتوح في سجلات مصر مقابل المكتبة كلها، والفرق بالنقاط وبالعدد.",
      "The open share in Egypt's records against the whole catalogue, as points and as records."],
  ex: { what: ["بيقارن نسبة المفتوح في سجلات بحث المكان بمصر بنسبة المكتبة كلها، ويطلع الفرق.",
               "It compares the open share of the Egypt place search with the whole catalogue's and reports the gap."],
        ana: ["زي ما تلاقي قسم في مكتبة كله مفتوح وسط مكتبة نصفها مقفول: القسم ده مش نسخة من المكتبة.",
              "Like a library section that is entirely open inside a half-closed library: the section is not a copy of the library."],
        why: ["لأن اللي بيشتغل على مادة مصرية هيلاقي ظروفاً أفضل بكتير من متوسط المكتبة، والقرار على المتوسط العام بيقلل الفرص.",
              "Because anyone working with Egyptian material meets far better conditions than the catalogue average, and deciding on the average understates the opportunity."] },
  run: function () {
    var eg = SUB.Egypt, eo = listOf(eg.reuse, "open"), co = listOf(REUSE, "open");
    var ep = share(eo, eg.total), cp = share(co, TOTAL);
    return {
      html: figs([[t("مصر: سجلات مفتوحة", "Egypt: open records"), nfmt(eo), "", pct(ep, 1) + t(" من سجلاتها", " of its records")],
                  [t("المكتبة: مفتوح", "Catalogue: open"), nfmt(co), "", pct(cp, 1) + t(" من المكتبة", " of the catalogue")],
                  [t("الفرق", "Gap"), fmt(ep - cp, 1), t("نقطة", "points"), t("لصالح مصر", "in Egypt's favour")],
                  [t("بالعدد", "In records"), nfmt(eo - eg.total * cp / 100), t("سجل", "records"), t("أكثر مما لو كانت بالمتوسط", "more than at the average")]]),
      f: "Egypt   = " + nfmt(eo) + " ÷ " + nfmt(eg.total) + " = " + pct(ep, 2) + "\ncatalogue = " + nfmt(co) + " ÷ " + nfmt(TOTAL) + " = " + pct(cp, 2) + "\ngap = " + fmt(ep - cp, 2) + " points",
      as: t("سجلات مصر هي نتائج بحث المكان (where:Egypt)، وهي مش عينة عشوائية من المكتبة: طبيعتها (صور، مؤسسات محددة) هي اللي بتفسر الفرق، ومش سياسة مصرية.",
            "Egypt's records are the results of the place search (where:Egypt), which is not a random sample of the catalogue: their nature (images, particular institutions) explains the gap, not an Egyptian policy."),
      cn: t("سجلات مصر مفتوحة بنسبة " + pct(ep, 1) + " مقابل " + pct(cp, 1) + " للمكتبة، بفرق " + fmt(ep - cp, 1) + " نقطة. " +
            "ده يعني إن الفرق مش في صالح مصر، بل العكس، واللي بيبني على مادة مصرية عنده هامش استخدام أكبر من اللي بيبني على متوسط المكتبة.",
            "Egypt's records are " + pct(ep, 1) + " open against " + pct(cp, 1) + " for the catalogue, a gap of " + fmt(ep - cp, 1) + " points. " +
            "The gap favours Egypt, and anyone building on Egyptian material has more room than the catalogue average suggests.")
    };
  }});

ana({ sec: "eg2", kw: "مصر نبات حديقة إدنبرة botanical egypt specimens",
  t: ["تلتين مادة مصر من ثلاث مؤسسات، وأولها حديقة نبات", "Two-thirds of Egypt's material comes from three institutions, the first a botanic garden"],
  s: ["أكبر المؤسسات المالكة لمادة مصر ونصيبها، وأولها حديقة نبات إدنبرة.",
      "The institutions holding the most Egyptian material and their shares, the first being the Royal Botanic Garden Edinburgh."],
  ex: { what: ["بيرتب المؤسسات اللي سجلاتها فيها مصر كمكان، ويطلع أكبرها ونصيبها، ويجمع الثلاثة الأولى.",
               "It ranks the institutions whose records name Egypt as a place, reports the largest and its share, and sums the top three."],
        ana: ["زي ما تبحث عن كتب تاريخ بلد وتلاقي أغلبها كتالوجات نبات: الوسم صح، والمحتوى مش اللي تتوقعه.",
              "Like searching for a country's history books and finding mostly botanical catalogues: the tag is right, the content is not what you expect."],
        why: ["لأن «سجلات عن مصر» مش معناها «تراث مصري». لو بنيت على الرقم ده كأنه تراث، هتبني على عينات نبات.",
              "Because records about Egypt does not mean Egyptian heritage. Building on that figure as heritage means building on plant specimens."] },
  run: function () {
    var eg = SUB.Egypt, dps = eg.dataProviders || [];
    var top3 = dps.slice(0, 3), s3 = sum(top3, function (x) { return x.count; });
    var rows = dps.slice(0, 6).map(function (x) { return [x.label, nfmt(x.count), pct(share(x.count, eg.total), 1)]; });
    return {
      html: tbl([t("المؤسسة", "Institution"), t("سجلات فيها مصر", "Records naming Egypt"), t("من سجلات مصر", "Of Egypt's records")], rows) +
        figs([[t("أكبر مؤسسة", "Largest institution"), pct(share(dps[0].count, eg.total), 1), "", dps[0].label],
              [t("الثلاثة الأولى", "Top three"), pct(share(s3, eg.total), 1), "", nfmt(s3) + t(" سجل", " records")],
              [t("عدد المؤسسات", "Institutions"), String(dps.length), "", t("في قائمة الـ50", "in the 50 list")]]),
      f: "share(institution) = records ÷ Egypt's records × 100\n" +
         dps[0].label + ": " + nfmt(dps[0].count) + " ÷ " + nfmt(eg.total) + " = " + pct(share(dps[0].count, eg.total), 2) + "\n" +
         "top three = " + nfmt(s3) + " (" + pct(share(s3, eg.total), 2) + ")",
      as: t("الحساب على نتائج بحث المكان (where:Egypt)، واللي بيطابق اسم المكان. سجل نبات مصري المصدر بيتطابق تماماً زي سجل آثار، والبحث مش بيفرّق.",
            "The calculation uses the place-field results (where:Egypt), which match the place name. A botanical specimen from Egypt matches exactly like an antiquities record, and the search does not tell them apart."),
      cn: t("أكبر مؤسسة في مادة مصر هي " + dps[0].label + " بنسبة " + pct(share(dps[0].count, eg.total), 1) + "، والثلاثة الأولى معاً " + pct(share(s3, eg.total), 1) +
            ". يعني أغلب «سجلات مصر» مش تراث مصري بالمعنى الثقافي، لكن عينات ومجموعات طبيعية ومتحفية من مؤسسات أوروبية. أي رقم عن مادة مصر لازم يتقرأ بالتحفظ ده.",
            "The largest holder of Egyptian material is " + dps[0].label + " at " + pct(share(dps[0].count, eg.total), 1) + ", and the top three together " + pct(share(s3, eg.total), 1) +
            ". Most “Egyptian records” are therefore not cultural heritage in the ordinary sense but specimens and museum collections held by European institutions. Every Egyptian figure must be read with that caveat.")
    };
  }});

ana({ sec: "eg2", kw: "مصر ملفات تغطية egypt media coverage",
  t: ["سجلات مصر شبه كلها لها ملف", "Nearly every Egyptian record has a file"],
  s: ["تغطية الملفات في سجلات مصر مقابل المكتبة، والفرق.",
      "File coverage in Egypt's records against the catalogue, and the difference."],
  ex: { what: ["بيقارن نسبة السجلات اللي لها ملف في سجلات مصر بنفس النسبة في المكتبة.",
               "It compares the share of records with a file in Egypt's records with the same share in the catalogue."],
        ana: ["زي ما تلاقي كل صورة في أرشيف مصور ومفيش واحدة ناقصة، وفي أرشيف تاني نصه فاضي.",
              "Like an archive where every photograph is imaged and another where half is empty."],
        why: ["لأن التغطية العالية بتخلي المادة قابلة للاستخدام فعلاً، ومش مجرد سجلات في فهرس.",
              "Because high coverage makes the material actually usable rather than records in an index."] },
  run: function () {
    var eg = SUB.Egypt, em = listOf(eg.media_where, "true"), cm = listOf(MEDIA, "true");
    var ep = share(em, eg.total), cp = share(cm, TOTAL);
    return {
      html: figs([[t("مصر: لها ملف", "Egypt: with a file"), pct(ep, 1), "", nfmt(em) + t(" سجل", " records")],
                  [t("المكتبة: لها ملف", "Catalogue: with a file"), pct(cp, 1), "", nfmt(cm) + t(" سجل", " records")],
                  [t("الفرق", "Gap"), fmt(ep - cp, 1), t("نقطة", "points"), t("لصالح مصر", "in Egypt's favour")],
                  [t("بلا ملف في مصر", "Without a file in Egypt"), nfmt(eg.total - em), t("سجل", "records"), pct(share(eg.total - em, eg.total), 1)]]),
      f: "Egypt     = " + nfmt(em) + " ÷ " + nfmt(eg.total) + " = " + pct(ep, 2) + "\ncatalogue = " + nfmt(cm) + " ÷ " + nfmt(TOTAL) + " = " + pct(cp, 2),
      as: t("حقل MEDIA معناه إن السجل بيشير لملف، ومش معناه إن الملف متاح أو بجودة عالية. التغطية العالية هنا بتخص الإشارة، ومش الملف نفسه.",
            "The MEDIA field means the record points at a file, not that the file is reachable or high quality. The high coverage describes the pointer, not the file."),
      cn: t("سجلات مصر لها ملف بنسبة " + pct(ep, 1) + " مقابل " + pct(cp, 1) + " للمكتبة. يعني المادة دي مش بس مسجلة، هي مرتبطة بملفات بنسبة شبه كاملة، " +
            "وده بيخليها قابلة للاستخدام مباشرة أكتر من متوسط المكتبة.",
            "Egypt's records carry a file at " + pct(ep, 1) + " against " + pct(cp, 1) + " for the catalogue. The material is not only described but linked to files almost completely, " +
            "which makes it more directly usable than the catalogue average.")
    };
  }});

ana({ sec: "eg2", kw: "مصر حقول البحث spread title subject what",
  t: ["فين بتظهر كلمة مصر: المكان ولا العنوان؟", "Where the word Egypt appears: the place field or the title?"],
  s: ["توزيع سجلات مصر على الحقول: المكان، الموضوع، العنوان، وأي حقل، ونسبة كل واحد للمكان.",
      "Egypt's records across fields: place, subject, title, any field, and each one's ratio to the place count."],
  ex: { what: ["بياخد عدد نتائج كل حقل على حدة، ويقارن كل واحد بعدد حقل المكان.",
               "It takes each field's result count and compares it with the place field's."],
        ana: ["زي ما تدوّر على اسم مدينة في فهرس: ممكن يظهر كمكان نشر، أو كموضوع، أو في عنوان الكتاب.",
              "Like searching a city's name in an index: it may appear as a place of publication, a subject, or in a title."],
        why: ["لأن كل حقل معناه مختلف. الرقم الأكبر مش الأدق، والاختيار بينهم بيحدد نتيجة البحث.",
              "Because each field means something different. The bigger number is not the more precise one, and the choice decides the result."] },
  run: function () {
    var e = EG;
    var rows = [
      [t("المكان (where)", "Place (where)"), nfmt(e.where), pct(share(e.where, e.where), 1)],
      [t("الموضوع (subject)", "Subject (subject)"), nfmt(e.subject), pct(share(e.subject, e.where), 1)],
      [t("ماذا (what)", "What (what)"), nfmt(e.what), pct(share(e.what, e.where), 1)],
      [t("العنوان (title)", "Title (title)"), nfmt(e.title), pct(share(e.title, e.where), 1)],
      [t("أي حقل", "Any field"), nfmt(e.any), pct(share(e.any, e.where), 1)]
    ];
    return {
      html: tbl([t("الحقل", "Field"), t("سجلات", "Records"), t("نسبة لحقل المكان", "Ratio to place")], rows) +
        figs([[t("أي حقل ÷ المكان", "Any field ÷ place"), fmt(e.any / e.where, 2), "", t("سجلات إضافية بره حقل المكان", "extra records outside the place field")],
              [t("العنوان ÷ المكان", "Title ÷ place"), fmt(e.title / e.where, 2), "", t("مصر في العنوان", "Egypt in the title")]]),
      f: "ratio(any ÷ place) = " + nfmt(e.any) + " ÷ " + nfmt(e.where) + " = " + fmt(e.any / e.where, 3) + "\n" +
         "ratio(title ÷ place) = " + nfmt(e.title) + " ÷ " + nfmt(e.where) + " = " + fmt(e.title / e.where, 3),
      as: t("البحث في «أي حقل» بيلاقي الاسم في أي مكان في السجل، فممكن يكون اسم شخص أو شارع أو ناشر. الأرقام مش قابلة للجمع لأن السجل ممكن يظهر في أكتر من حقل.",
            "An any-field search finds the name anywhere in the record, so it may be a person, a street or a publisher. The numbers are not additive because a record can appear in more than one field."),
      cn: t("حقل المكان بيرجع " + nfmt(e.where) + " سجل، وأي حقل بيرجع " + nfmt(e.any) + " أي " + fmt(e.any / e.where, 2) + " ضعف. " +
            "الفرق ده مش سجلات مصر الضايعة، هو سجلات ذكرت الاسم في مكان تاني. الاعتماد على رقم «أي حقل» كأنه تغطية مصر بيضخم الصورة بأكتر من التلت.",
            "The place field returns " + nfmt(e.where) + " records and any-field " + nfmt(e.any) + ", " + fmt(e.any / e.where, 2) + " times as many. " +
            "The difference is not lost Egyptian records but records naming the word elsewhere. Treating the any-field figure as Egypt's coverage inflates the picture by more than a third.")
    };
  }});

ana({ sec: "eg2", kw: "مدن مصر القاهرة الإسكندرية النيل cities",
  t: ["القاهرة والإسكندرية والنيل: 13% من سجلات مصر", "Cairo, Alexandria and the Nile: 13% of Egypt's records"],
  s: ["أكبر ثلاثة أماكن مصرية داخل سجلات مصر ونصيبها المجمّع.",
      "The three largest Egyptian places inside Egypt's records and their combined share."],
  ex: { what: ["بياخد أعداد البحث عن القاهرة والإسكندرية والنيل، ويقارن مجموعهم بسجلات مصر.",
               "It takes the Cairo, Alexandria and Nile search counts and compares their sum with Egypt's records."],
        ana: ["زي ما تلاقي كل كتب بلد عن عاصمتها بس: البلد أوسع من مدنه المشهورة.",
              "Like finding a country's books are all about its capital: the country is wider than its famous cities."],
        why: ["لأن التغطية الحضرية بتحكي عن التركيز الجغرافي، وأي مشروع عن الريف أو الصعيد مش هيجده في الأرقام دي.",
              "Because urban coverage shows geographic concentration, and any project about rural or Upper Egypt will not find it in these numbers."] },
  run: function () {
    var c = EG.cairo, a = EG.alexandria, n = EG.nile, s3 = c + a + n;
    return {
      html: figs([[t("القاهرة", "Cairo"), nfmt(c), "", pct(share(c, EG.where), 1) + t(" من سجلات مصر", " of Egypt's records")],
                  [t("الإسكندرية", "Alexandria"), nfmt(a), "", pct(share(a, EG.where), 1)],
                  [t("النيل", "The Nile"), nfmt(n), "", pct(share(n, EG.where), 1)],
                  [t("الثلاثة معاً", "Together"), nfmt(s3), "", pct(share(s3, EG.where), 1)]]),
      f: "combined = " + nfmt(c) + " + " + nfmt(a) + " + " + nfmt(n) + " = " + nfmt(s3) + "\nshare = " + nfmt(s3) + " ÷ " + nfmt(EG.where) + " = " + pct(share(s3, EG.where), 2),
      as: t("البحث في حقل المكان بيطابق الاسم، فالنيل ممكن يطابق نهر في بلد تاني، والقاهرة ممكن تطابق اسم مدينة في الولايات المتحدة. الأرقام دي مؤشر على الحجم ومش إحصاء دقيق.",
            "The place-field search matches the name, so the Nile may match a river elsewhere and Cairo a city in another country. These figures indicate scale rather than an exact count."),
      cn: t("المدن الثلاثة معاً " + pct(share(s3, EG.where), 1) + " من سجلات مصر فقط. يعني " + pct(100 - share(s3, EG.where), 1) +
            " من السجلات بتذكر مصر بلا مدينة، أو بمدينة تانية. التغطية المصرية حضرية ومش مركزة، والقرار على مشروع جغرافي محتاج يعرف ده.",
            "The three cities together are only " + pct(share(s3, EG.where), 1) + " of Egypt's records. So " + pct(100 - share(s3, EG.where), 1) +
            " name Egypt without a city, or with another one. Egyptian coverage is urban but not concentrated, and a geographic project needs to know that.")
    };
  }});

ana({ sec: "eg2", kw: "مصر القديمة ancient egypt share",
  t: ["مصر القديمة 1% من سجلات مصر", "Ancient Egypt is 1% of Egypt's records"],
  s: ["سجلات «مصر القديمة» مقابل سجلات مصر كلها، في حقل المكان وأي حقل.",
      "The “Ancient Egypt” records against all Egypt's records, in the place field and any field."],
  ex: { what: ["بياخد نتيجة البحث عن مصر القديمة ويقارنها بسجلات مصر، مرة في المكان ومرة في أي حقل.",
               "It takes the Ancient Egypt search result and compares it with Egypt's records, once in the place field and once anywhere."],
        ana: ["زي ما تفتكر إن أغلب مادة بلد عن تاريخه القديم، وتلاقي أغلبها عن شيء تاني تماماً.",
              "Like assuming most of a country's material is about its ancient history and finding most of it is about something else entirely."],
        why: ["لأن التوقع الشائع (مصر = آثار) مش مدعوم بالرقم، واللي بيبني على التوقع ده هيصطدم بالبيانات.",
              "Because the common expectation (Egypt means antiquities) is not supported by the figure, and building on that expectation collides with the data."] },
  run: function () {
    var aw = EG.ancient_where, aa = EG.ancient, w = EG.where, any = EG.any;
    return {
      html: figs([[t("مصر القديمة (مكان)", "Ancient Egypt (place)"), nfmt(aw), "", pct(share(aw, w), 2) + t(" من سجلات مصر", " of Egypt's records")],
                  [t("مصر القديمة (أي حقل)", "Ancient Egypt (any field)"), nfmt(aa), "", pct(share(aa, any), 2) + t(" من أي حقل", " of any-field")],
                  [t("سجلات مصر", "Egypt's records"), nfmt(w), "", t("حقل المكان", "place field")],
                  [t("الباقي", "The rest"), nfmt(w - aw), "", pct(share(w - aw, w), 1) + t(" بلا «مصر القديمة»", " without the phrase")]]),
      f: "share(place) = " + nfmt(aw) + " ÷ " + nfmt(w) + " = " + pct(share(aw, w), 3) + "\nshare(any)   = " + nfmt(aa) + " ÷ " + nfmt(any) + " = " + pct(share(aa, any), 3),
      as: t("«مصر القديمة» عبارة محددة في السجل، ومش تصنيف موضوعي كامل. سجلات كتير عن الآثار مش مكتوب فيها العبارة دي، فالنسبة دي حد أدنى.",
            "“Ancient Egypt” is a specific phrase in the record, not a complete subject classification. Many antiquities records do not carry the phrase, so this share is a floor."),
      cn: t("«مصر القديمة» " + pct(share(aw, w), 1) + " فقط من سجلات مصر في حقل المكان. " +
            "يعني صورة مصر في المكتبة مش صورة آثار: أغلبها مجموعات طبيعية ومتحفية من القرن التسعتاشر والعشرين، واللي بيدوّر على الآثار لازم يستخدم بحثاً مختلفاً تماماً.",
            "“Ancient Egypt” is only " + pct(share(aw, w), 1) + " of Egypt's records in the place field. " +
            "Egypt's image in the catalogue is not an antiquities image: most of it is natural and museum collections from the 19th and 20th centuries, and anyone looking for antiquities needs a completely different search.")
    };
  }});

ana({ sec: "eg2", kw: "مصر بين جيرانها انفتاح neighbours ranking",
  t: ["مصر في نص الترتيب بين جيرانها في الانفتاح", "Egypt sits mid-table among its neighbours on openness"],
  s: ["ترتيب الأماكن الثمانية بنسبة المفتوح، ومكان مصر بينهم.",
      "The eight places ranked by open share, and where Egypt sits."],
  ex: { what: ["بيرتب الأماكن الثمانية بنسبة المفتوح ويحدد موقع مصر.",
               "It ranks the eight places by open share and locates Egypt."],
        ana: ["زي ما تقارن أقسام مكتبة بنفس المقياس: الترتيب بيقول مين أفضل، ومش بيقول ليه.",
              "Like comparing library sections on one measure: the ranking says who is ahead, not why."],
        why: ["لأن مقارنة مصر بجارتها بتقول إن الفرق مش في حجم المادة، هو في سياسة المؤسسات اللي بتحتفظ بيها.",
              "Because comparing Egypt with its neighbours shows the difference is not in the volume of material but in the policy of the institutions holding it."] },
  run: function () {
    var list = Object.keys(SUB).map(function (k) {
      var s = SUB[k];
      return { k: k, n: s.total, o: share(listOf(s.reuse, "open"), s.total) };
    }).sort(function (a, b) { return b.o - a.o; });
    var rank = 0;
    list.forEach(function (x, i) { if (x.k === "Egypt") rank = i + 1; });
    return {
      html: tbl([t("المكان", "Place"), t("سجلات", "Records"), t("مفتوح", "Open")],
        list.map(function (x) { return [placeName(x.k), nfmt(x.n), pct(x.o, 1)]; })) +
        figs([[t("ترتيب مصر", "Egypt's rank"), "#" + rank, t("من " + list.length, "of " + list.length), t("بالانفتاح", "by openness")],
              [t("أعلى مكان", "Most open"), pct(list[0].o, 1), "", placeName(list[0].k)],
              [t("أقل مكان", "Least open"), pct(list[list.length - 1].o, 1), "", placeName(list[list.length - 1].k)]]),
      f: "open_share(place) = open ÷ place_total × 100\nEgypt = " + pct(share(listOf(SUB.Egypt.reuse, "open"), SUB.Egypt.total), 2) + " → rank " + rank + " of " + list.length,
      as: t("الأماكن الثمانية مختارة يدوياً في اللقطة، ومش عينة عشوائية. ترتيبهم بيقارن سياسات مؤسسات مختلفة، ومش جودة المادة أو أهميتها.",
            "The eight places were chosen by hand in the snapshot and are not a random sample. Their ranking compares different institutions' policies, not the quality or importance of the material."),
      cn: t("مصر في المرتبة " + rank + " من " + list.length + " بنسبة " + pct(share(listOf(SUB.Egypt.reuse, "open"), SUB.Egypt.total), 1) + ". " +
            "الفرق مع أعلى مكان (" + placeName(list[0].k) + " " + pct(list[0].o, 1) + ") ومع أقل مكان (" + placeName(list[list.length - 1].k) + " " + pct(list[list.length - 1].o, 1) + ") كبير، " +
            "وده بيقول إن سياسة المؤسسات المالكة هي اللي بتحدد، مش حجم المادة.",
            "Egypt ranks " + rank + " of " + list.length + " at " + pct(share(listOf(SUB.Egypt.reuse, "open"), SUB.Egypt.total), 1) + ". " +
            "The distance to the most open (" + placeName(list[0].k) + " " + pct(list[0].o, 1) + ") and the least (" + placeName(list[list.length - 1].k) + " " + pct(list[list.length - 1].o, 1) + ") is wide, " +
            "which says the holding institutions' policy decides, not the volume of material.")
    };
  }});

ana({ sec: "eg2", kw: "مصر بلا سنة undated egypt data problem",
  t: ["95% من سجلات مصر بلا سنة: الإسقاط الزمني مش ممكن", "95% of Egypt's records carry no year: no time projection is possible"],
  s: ["نسبة سجلات مصر المؤرخة، ومقارنتها بالمكتبة، وما يمنعه ذلك.",
      "The share of Egypt's records that are dated, against the catalogue, and what that rules out."],
  ex: { what: ["بيقسم سجلات مصر المؤرخة (من سلسلة العقود) على إجمالي سجلاتها، ويقارن النسبة بالمكتبة.",
               "It divides Egypt's dated records (from the decade series) by its total and compares the share with the catalogue."],
        ana: ["زي ما تحاول تعرف توزيع أعمار مدينة من 5% من شهادات الميلاد: مش عينة، ومش كفاية.",
              "Like trying to get a city's age distribution from 5% of birth certificates: not a sample, and not enough."],
        why: ["لأن أي إسقاط زمني لمصر مبني على 6 آلاف سجل بس، ومش على 119 ألفاً. الفرق مش تفصيل منهجي، هو الفرق بين تحليل وتخمين.",
              "Because any Egyptian time projection rests on 6,000 records, not 119,000. That is the difference between an analysis and a guess, not a methodological detail."] },
  run: function () {
    var dated = sum(SUB.Egypt.decades, function (x) { return x.count; });
    var eg = SUB.Egypt.total, catDated = M.dated;
    var p1 = share(dated, eg), p2 = share(catDated, TOTAL);
    return {
      html: figs([[t("سجلات مصر المؤرخة", "Egypt's dated records"), nfmt(dated), t("سجل", "records"), pct(p1, 1) + t(" من سجلاتها", " of its records")],
                  [t("سجلات مصر كلها", "All Egypt's records"), nfmt(eg), "", t("حقل المكان", "place field")],
                  [t("المكتبة المؤرخة", "The catalogue's dated share"), pct(p2, 1), "", nfmt(catDated) + t(" سجل", " records")],
                  [t("الفرق", "Gap"), fmt(p1 - p2, 1), t("نقطة", "points"), t("مصر أقل بكتير", "Egypt far lower")]]),
      f: "Egypt dated share = " + nfmt(dated) + " ÷ " + nfmt(eg) + " = " + pct(p1, 2) + "\n" +
         "catalogue dated share = " + nfmt(catDated) + " ÷ " + nfmt(TOTAL) + " = " + pct(p2, 2) + "\n" +
         "undated in Egypt = " + nfmt(eg - dated) + " (" + pct(100 - p1, 2) + ")",
      as: t("المؤرخ هنا معناه إن للسجل سنة في سلسلة العقود 1900–2029. سجل بسنة قبل 1900 مش داخل في العد، فالنسبة دي حد أدنى للمؤرخ وحد أعلى لغير المؤرخ.",
            "Dated here means the record has a year in the 1900–2029 decade series. A record dated before 1900 is not counted, so this is a floor for dated and a ceiling for undated."),
      cn: t("سجلات مصر المؤرخة " + pct(p1, 1) + " فقط مقابل " + pct(p2, 1) + " للمكتبة. " +
            "أي إسقاط زمني لمصر مبني على " + nfmt(dated) + " سجل بس، والتحليلات الزمنية المصرية في البرنامج بتقول ده في افتراضها. الفرق بين رقم مبني على 5% ورقم مبني على الكل هو الفرق بين استنتاج وتخمين.",
            "Only " + pct(p1, 1) + " of Egypt's records are dated against " + pct(p2, 1) + " for the catalogue. " +
            "Any Egyptian time projection rests on " + nfmt(dated) + " records, and the Egyptian time analyses state that in their assumptions. The difference between a figure resting on 5% and one resting on the whole is the difference between an inference and a guess.")
    };
  }});
