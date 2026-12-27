/* ============================================================================
   Section 4 — Egypt (34–45)
   ========================================================================== */
sec("egypt", "مصر", "Egypt");

ana({ sec: "egypt", kw: "مصر مكان where egypt تغطية",
  t: ["مصر كمكان في المكتبة", "Egypt as a place in the catalogue"],
  s: ["عدد السجلات اللي حقل المكان فيها بيطابق مصر، ونصيبها من المكتبة.",
      "Records whose place field matches Egypt, and their share of the catalogue."],
  src: "الاستعلام where:Egypt على واجهة Europeana البحثية، وبُعد TYPE على نفس الاستعلام.",
  ex: { what: ["بيعد السجلات اللي حقل المكان فيها بيذكر مصر، أياً كانت المؤسسة اللي أضافتها وأياً كان نوع المادة.",
               "It counts records whose place field names Egypt, whichever institution contributed them and whatever the material type."],
        ana: ["زي ما تدور في فهرس متاحف أوروبا على كل قطعة مكتوب عليها «مصر»: القطع هناك، والسجل هناك، والمؤسسة في أوروبا.",
              "Like searching European museum indexes for every piece labelled “Egypt”: the objects are there, the records are there, the institutions are in Europe."],
        why: ["ده الرقم الأساسي لتغطية مصر في المصدر، وكل تحليل بعده في القسم ده مبني عليه.",
              "This is the base figure for Egypt's coverage in the source, and every analysis after it in this section builds on it."] },
  run: function () {
    return {
      html: figs([[t("سجلات مصر كمكان", "Egypt place records"), nfmt(EG.where), "", pct(share(EG.where, TOTAL), 3)],
                  [t("المكتبة كلها", "Whole catalogue"), nfmt(TOTAL), "", ""],
                  [t("لكل 10 000 سجل", "Per 10,000 records"), fmt(EG.where / TOTAL * 10000, 1), "", t("حساب", "computed")]]),
      f: "share = " + nfmt(EG.where) + " ÷ " + nfmt(TOTAL) + " × 100 = " + pct(share(EG.where, TOTAL), 4) + "\nper_10k = " + nfmt(EG.where) + " ÷ " + nfmt(TOTAL) + " × 10,000 = " + fmt(EG.where / TOTAL * 10000, 2),
      as: t("حقل المكان حقل نصي: البحث بيطابق اسم «Egypt» كما هو مكتوب، وممكن يفوت سجلات بتسمية مختلفة (مثلاً «مصر» بالعربي أو اسم مدينة فقط). الرقم حد أدنى معقول وليس حصراً.",
            "The place field is text: the search matches the string “Egypt” as written and can miss records named differently (for example in Arabic, or with only a city). The figure is a reasonable floor, not an inventory."),
      cn: t("مصر موجودة كمكان في " + nfmt(EG.where) + " سجل، أي " + pct(share(EG.where, TOTAL), 2) + " من المكتبة. التغطية حقيقية لكنها صغيرة نسبياً، وكلها عبر مؤسسات أوروبية.",
            "Egypt appears as a place in " + nfmt(EG.where) + " records, " + pct(share(EG.where, TOTAL), 2) + " of the catalogue. The coverage is real but relatively small, and it comes entirely through European institutions.")
    };
  }});

ana({ sec: "egypt", kw: "مصر كل الحقول any what subject title فرق",
  t: ["أين تذكر مصر: المكان أم كل الحقول؟", "Where Egypt is mentioned: place or anywhere?"],
  s: ["مقارنة البحث في حقل المكان بالبحث في كل الحقول وحقل الموضوع.",
      "A comparison of searching the place field with searching every field and the subject field."],
  ex: { what: ["بيقارن أربعة أعداد: السجلات اللي مصر فيها مكان، واللي فيها موضوع، واللي في العنوان، واللي فيها في أي حقل.",
               "It compares four counts: records naming Egypt as a place, as a subject, in the title, and anywhere in the record."],
        ana: ["زي ما تفرّق بين كتاب عن مصر وكتاب ذكر مصر في هامش: الاتنين مهمين، ومعناهم مختلف.",
              "Like telling a book about Egypt from a book that mentions Egypt in a footnote: both matter, and they mean different things."],
        why: ["لأن اختيار الحقل بيغيّر الرقم كله. لو بتدور على مادة عن مصر، حقل المكان أدق؛ ولو بتدور على أي ذكر، كل الحقول أوسع.",
              "Because the field you choose changes the whole figure. For material about Egypt the place field is sharper; for any mention at all, every field is wider."] },
  run: function () {
    return {
      html: figs([[t("حقل المكان", "Place field"), nfmt(EG.where), "", pct(share(EG.where, TOTAL), 3) + t(" من المكتبة", " of the catalogue")],
                  [t("كل الحقول", "Any field"), nfmt(EG.any), "", pct(share(EG.any, TOTAL), 3) + t(" من المكتبة", " of the catalogue")],
                  [t("النسبة بينهما", "Ratio"), fmt(EG.any / EG.where, 2), "×", t("أي حقل ÷ المكان", "any field ÷ place")]]) +
        tbl([t("طريقة البحث", "Search"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue")], [
        [t("المكان (where:)", "Place (where:)"), nfmt(EG.where), pct(share(EG.where, TOTAL), 3)],
        [t("الموضوع (subject:)", "Subject (subject:)"), nfmt(EG.subject), pct(share(EG.subject, TOTAL), 3)],
        [t("العنوان (title:)", "Title (title:)"), nfmt(EG.title), pct(share(EG.title, TOTAL), 3)],
        [t("كل الحقول", "Any field"), nfmt(EG.any), pct(share(EG.any, TOTAL), 3)]
      ]),
      f: "any ÷ place = " + nfmt(EG.any) + " ÷ " + nfmt(EG.where) + " = " + fmt(EG.any / EG.where, 3) + "\nplace ÷ any = " + pct(share(EG.where, EG.any), 1) + " of all mentions are in the place field",
      as: t("الأعداد مش قابلة للجمع: السجل اللي فيه مصر في المكان والموضوع بيتحسب في الاتنين. الفرق بينها بيقول أين تظهر الإشارة، ومش بيقول أيها أهم.",
            "The counts are not additive: a record naming Egypt in both place and subject counts in both. The differences show where the mention appears, not which matters more."),
      cn: t("كل الحقول بتدي " + nfmt(EG.any) + " سجل، وهو " + fmt(EG.any / EG.where, 2) + " ضعف حقل المكان. يعني " +
            pct(100 - share(EG.where, EG.any), 1) + " من الإشارات لمصر مش في حقل المكان، وده بيوسّع التغطية لكنه بيقلل الدقة.",
            "Every field gives " + nfmt(EG.any) + " records, " + fmt(EG.any / EG.where, 2) + " times the place field. That means " +
            pct(100 - share(EG.where, EG.any), 1) + " of the Egypt mentions are not in the place field, which widens coverage but lowers precision.")
    };
  }});

ana({ sec: "egypt", kw: "مصر نوع image types صور نصوص",
  t: ["مصر بالأنواع: صور بالأساس", "Egypt by type: mostly images"],
  s: ["توزيع سجلات مصر على الأنواع الخمسة.",
      "How Egypt's records split across the five types."],
  ex: { what: ["بيحسب عدد سجلات مصر في كل نوع ونصيب كل نوع منها.",
               "It counts Egypt's records in each type and each type's share of Egypt's records."],
        ana: ["زي ما تلاقي ملف عن بلد فيه صور بس: الملف موجود، لكنه مش بيحكي القصة كلها.",
              "Like finding a file on a country that holds only photographs: the file exists, but it does not tell the whole story."],
        why: ["بيقول إيه نوع المادة اللي ممكن تلاقيها عن مصر، وإن النصوص (الكتب والخرائط والوثائق) قليلة جداً.",
              "It says what kind of material you will find about Egypt, and that texts (books, maps, documents) are very few."] },
  run: function () {
    var rows = TYPES.map(function (x) {
      var c = EG.by_type[x.label] || 0;
      return [typeName(x.label), nfmt(c), pct(share(c, EG.where), 2)];
    });
    var im = EG.by_type.IMAGE || 0, tx = EG.by_type.TEXT || 0;
    return {
      html: figs([[t("صور", "Images"), nfmt(im), "", pct(share(im, EG.where), 1) + t(" من سجلات مصر", " of Egypt's records")],
                  [t("نصوص", "Texts"), nfmt(tx), "", pct(share(tx, EG.where), 1)],
                  [t("الباقي", "The rest"), nfmt(EG.where - im - tx), "", pct(share(EG.where - im - tx, EG.where), 1)]]) +
        tbl([t("النوع", "Type"), t("سجلات", "Records"), t("من سجلات مصر", "Of Egypt records")], rows),
      f: "share(type|Egypt) = records(type) ÷ " + nfmt(EG.where) + " × 100\nimages = " + nfmt(im) + " = " + pct(share(im, EG.where), 2),
      as: t("سجلات مصر هي اللي حقل المكان فيها بيطابق «Egypt». النوع حقل واحد لكل سجل، فالمجموع بيساوي إجمالي سجلات مصر.",
            "Egypt records are those whose place field matches “Egypt”. Type is one field per record, so the rows add up to Egypt's total."),
      cn: t("الصور " + pct(share(im, EG.where), 1) + " من سجلات مصر، والنصوص " + pct(share(tx, EG.where), 1) +
            ". التغطية المصرية صورية أساساً، وده بيحدد نوع المشروع اللي ممكن يتبني عليها.",
            "Images are " + pct(share(im, EG.where), 1) + " of Egypt's records and texts " + pct(share(tx, EG.where), 1) +
            ". Egyptian coverage is essentially photographic, which sets what kind of project can be built on it.")
    };
  }});

ana({ sec: "egypt", kw: "مصر بلد مانح countries مؤسسات أوروبية",
  t: ["مين في أوروبا بيحتفظ بمادة مصر؟", "Which European countries hold Egyptian material?"],
  s: ["أكبر خمسة بلدان مانحة لسجلات مصر، ونصيب كل واحد.",
      "The five largest provider countries for Egypt's records, and each one's share."],
  ex: { what: ["بياخد توزيع سجلات مصر على بلد المؤسسة المانحة، ويعرض أكبر خمسة.",
               "It takes the split of Egypt's records by contributing institution's country and shows the top five."],
        ana: ["زي ما تعرف إن صور بلد معين محفوظة في أرشيفات تلات بلاد تانية: الأصل واحد، والحفظ موزّع.",
              "Like knowing a country's photographs sit in three other countries' archives: one origin, distributed custody."],
        why: ["عشان تعرف مع مين تتفاوض على حقوق المادة المصرية، ومين اللي عنده الحجم الأكبر.",
              "So you know whom to approach about rights in Egyptian material and who holds the largest volume."] },
  run: function () {
    var list = SUB.Egypt.countries.slice(0, 5);
    return {
      html: figs(list.map(function (c) { return [ctyName(c.label), nfmt(c.count), t("سجل", "records"), pct(share(c.count, EG.where), 1)]; })) +
        svgBars(SUB.Egypt.countries.slice(0, 8).map(function (c) { return { label: ctyName(c.label), v: c.count, color: COLORS[0] }; }),
          { aria: t("سجلات مصر حسب البلد المانح", "Egypt records by provider country"), ml: 150 }),
      f: "share(country|Egypt) = records(country) ÷ " + nfmt(EG.where) + " × 100\ntop country = " + SUB.Egypt.countries[0].label + " " + pct(share(SUB.Egypt.countries[0].count, EG.where), 2),
      as: t("حقل البلد بيخص المؤسسة المانحة، ومجموع البلدان في هذا الاستعلام بيساوي عدد سجلات مصر. أي سجل لمؤسسة مصرية غير موجود لأن مصر مش بلد مانح.",
            "The country field belongs to the contributing institution, and the country counts here add up to Egypt's total. No record comes from an Egyptian institution because Egypt is not a provider country."),
      cn: t("أكبر بلد مانح لمادة مصر هو " + ctyName(SUB.Egypt.countries[0].label) + " بـ " + nfmt(SUB.Egypt.countries[0].count) + " سجل (" +
            pct(share(SUB.Egypt.countries[0].count, EG.where), 1) + "). المادة المصرية في المكتبة محفوظة بأيدي مؤسسات أوروبية، والقرار في الحقوق عندها.",
            "The largest provider of Egyptian material is " + SUB.Egypt.countries[0].label + " with " + nfmt(SUB.Egypt.countries[0].count) + " records (" +
            pct(share(SUB.Egypt.countries[0].count, EG.where), 1) + "). Egyptian material in this catalogue is held by European institutions, and the rights decision sits with them.")
    };
  }});

ana({ sec: "egypt", kw: "مؤسسات مصر data provider متاحف مكتبات",
  t: ["المؤسسات التي تحتفظ بأكبر مادة مصرية", "The institutions holding the most Egyptian material"],
  s: ["أكبر عشر مؤسسات في سجلات مصر ونصيبها.",
      "The ten largest institutions inside Egypt's records and their shares."],
  ex: { what: ["بيرتب المؤسسات المانحة حسب عدد سجلات مصر عندها، ويعرض أكبر عشر.",
               "It ranks contributing institutions by how many Egypt records they hold and shows the top ten."],
        ana: ["زي ما تعرف أي مكتبة في المدينة عندها أكبر قسم عن بلد معين: الرقم بيقول فين تتعب، مش إيه الموجود.",
              "Like knowing which library in the city has the biggest section on one country: the figure says where to work, not what is there."],
        why: ["عشان تعرف الجهات اللي لازم تتكلم معاها لو عايز وصول أو حقوق أو تفاصيل عن المادة المصرية.",
              "So you know which organisations to approach for access, rights or detail on Egyptian material."] },
  run: function () {
    var list = SUB.Egypt.dataProviders.slice(0, 10);
    var s10 = sum(list, function (x) { return x.count; });
    return {
      html: figs([[t("أكبر مؤسسة", "Largest institution"), pct(share(list[0].count, EG.where), 1), "", list[0].label],
                  [t("العشرة الأولى", "Top ten"), pct(share(s10, EG.where), 1), "", nfmt(s10) + t(" سجل", " records")],
                  [t("سجلات مصر", "Egypt's records"), nfmt(EG.where), "", t("الإجمالي", "the whole")]]) +
        tbl([t("المؤسسة", "Institution"), t("سجلات مصر", "Egypt records"), t("من سجلات مصر", "Of Egypt records")],
        list.map(function (x) { return [x.label, nfmt(x.count), pct(share(x.count, EG.where), 1)]; })),
      f: "share(institution|Egypt) = records ÷ " + nfmt(EG.where) + " × 100\ntop = " + list[0].label + " " + nfmt(list[0].count) + " (" + pct(share(list[0].count, EG.where), 2) + ")",
      as: t("القائمة بترجع أكبر 50 مؤسسة فقط، ومجموعها أقل من إجمالي سجلات مصر. أسماء المؤسسات نصوص متطابقة، ومؤسسة واحدة ممكن تظهر بأكثر من اسم.",
            "The list returns only the top 50 institutions and their total is below Egypt's record count. Institution names are exact strings, and one institution can appear under more than one name."),
      cn: t("أكبر مؤسسة (" + list[0].label + ") عندها " + nfmt(list[0].count) + " سجل مصري، أي " + pct(share(list[0].count, EG.where), 1) +
            " من المادة المصرية. العشر الأوائل مع بعض بيغطوا الجزء الأكبر، والباقي موزّع على مؤسسات أصغر.",
            "The largest institution (" + list[0].label + ") holds " + nfmt(list[0].count) + " Egyptian records, " + pct(share(list[0].count, EG.where), 1) +
            " of the Egyptian material. The top ten cover most of it, and the rest is spread across smaller institutions.")
    };
  }});

ana({ sec: "egypt", kw: "مصر زمن decade أعلى عقد تاريخ",
  t: ["مصر عبر الزمن", "Egypt across time"],
  s: ["توزيع سجلات مصر على عقود سنة الإنشاء، وأعلى عقد.",
      "Egypt's records across creation decades, and the peak decade."],
  ex: { what: ["بيوزّع سجلات مصر على عقود سنة الإنشاء ويحدد أعلى عقد.",
               "It spreads Egypt's records across creation decades and finds the peak."],
        ana: ["زي ما ترتب صور رحلة على أيامها: بتشوف الأيام اللي اتصوّر فيها أكتر، ومش أيام الرحلة كلها.",
              "Like sorting a trip's photos by day: you see which days were photographed most, not the whole trip."],
        why: ["بيقول أي فترة من التاريخ المصري اتصوّرت أو توثقت أكتر في المؤسسات الأوروبية، وده مش بالضرورة أهم فترة.",
              "It says which period of Egyptian history European institutions photographed or documented most, which is not necessarily the most important one."] },
  run: function () {
    var dec = SUB.Egypt.decades, pk = decPeak(dec), dt = decTotal(dec);
    return {
      html: figs([[t("سجلات مؤرخة", "Dated records"), nfmt(dt), "", pct(share(dt, EG.where), 1) + t(" من سجلات مصر", " of Egypt records")],
                  [t("أعلى عقد", "Peak decade"), pk.from + "–" + pk.to, "", nfmt(pk.count) + t(" سجل", " records")],
                  [t("نصيب العقد", "Decade share"), pct(share(pk.count, dt), 1), "", t("من المؤرخة", "of dated")]]) +
        svgLine([{ label: t("سجلات مصر", "Egypt records"), color: COLORS[2], pts: dec.map(function (x) { return [x.from, x.count]; }) }],
          { x0: dec[0].from, x1: dec[dec.length - 1].from, aria: t("سجلات مصر لكل عقد", "Egypt records per decade") }),
      f: "dated_share = " + nfmt(dt) + " ÷ " + nfmt(EG.where) + " = " + pct(share(dt, EG.where), 2) + "\npeak = " + pk.from + "–" + pk.to + " with " + nfmt(pk.count),
      as: t("العقود من 1900 لـ2029 فقط في هذه اللقطة. السجلات المصرية القديمة (آثار، مخطوطات) ممكن تكون مؤرخة قبل 1900 لكنها مش في السلسلة المسحوبة.",
            "The decades run from 1900 to 2029 only in this snapshot. Older Egyptian material (antiquities, manuscripts) may be dated before 1900 but is not in the pulled series."),
      cn: t("أعلى عقد لسجلات مصر هو " + pk.from + "–" + pk.to + " بـ " + nfmt(pk.count) + " سجل. التوزيع بيقول إن المادة المصرية في المكتبة تركّز على فترة حديثة نسبياً، والسبب في ذلك هو التصوير الفوتوغرافي.",
            "Egypt's peak decade is " + pk.from + "–" + pk.to + " with " + nfmt(pk.count) + " records. The distribution shows Egyptian material in the catalogue clusters in a relatively recent period, driven by photography.")
    };
  }});

ana({ sec: "egypt", kw: "مصر القديمة ancient آثار فراعنة",
  t: ["مصر القديمة داخل سجلات مصر", "Ancient Egypt inside Egypt's records"],
  s: ["سجلات «Ancient Egypt» ونصيبها من سجلات مصر، ومقارنتها بحقل المكان.",
      "Records matching “Ancient Egypt”, their share of Egypt's records, and the place-field version."],
  ex: { what: ["بيدوّر على العبارة «Ancient Egypt» في كل الحقول وفي حقل المكان، ويقارنها بإجمالي سجلات مصر.",
               "It searches the phrase “Ancient Egypt” in all fields and in the place field, and compares with Egypt's total."],
        ana: ["زي ما تدور في مكتبة على قسم «التاريخ القديم» جوه قسم «مصر»: قسم صغير جوه قسم أكبر.",
              "Like looking for an “ancient history” shelf inside the “Egypt” section: a small shelf inside a larger one."],
        why: ["بيوضح إن المادة الأثرية المصرية موجودة لكنها جزء صغير من التغطية، والتغطية الأكبر حديثة.",
              "It shows Egyptian archaeological material exists but is a small part of the coverage, and most coverage is modern."] },
  run: function () {
    return {
      html: figs([[t("«Ancient Egypt» كل الحقول", "“Ancient Egypt” any field"), nfmt(EG.ancient), "", pct(share(EG.ancient, EG.where), 2) + t(" من سجلات مصر", " of Egypt records")],
                  [t("في حقل المكان", "In the place field"), nfmt(EG.ancient_where), "", pct(share(EG.ancient_where, EG.where), 2)],
                  [t("«egyptology»", "“egyptology”"), nfmt(EG.egyptology), "", ""],
                  [t("«pyramids»", "“pyramids”"), nfmt(EG.pyramids), "", ""]]),
      f: "share_ancient = " + nfmt(EG.ancient) + " ÷ " + nfmt(EG.where) + " = " + pct(share(EG.ancient, EG.where), 2) + "\nplace_only = " + nfmt(EG.ancient_where),
      as: t("البحث عن عبارة إنجليزية محددة: سجلات مكتوبة «مصر القديمة» بالعربية أو «Ägypten» بالألمانية مش هتظهر. الرقم حد أدنى.",
            "The search is for one English phrase: records written in Arabic or German will not match. The figure is a floor."),
      cn: t("«Ancient Egypt» بتظهر في " + nfmt(EG.ancient) + " سجل، أي " + pct(share(EG.ancient, EG.where), 2) +
            " من سجلات مصر. المادة الأثرية موجودة، لكن الغالبية العظمى من التغطية المصرية حديثة وليست فرعونية.",
            "“Ancient Egypt” appears in " + nfmt(EG.ancient) + " records, " + pct(share(EG.ancient, EG.where), 2) +
            " of Egypt's records. Archaeological material is there, but the overwhelming majority of Egyptian coverage is modern, not pharaonic.")
    };
  }});

ana({ sec: "egypt", kw: "القاهرة الإسكندرية النيل مدن cairo alexandria nile",
  t: ["المدن المصرية: القاهرة والإسكندرية والنيل", "Egyptian places: Cairo, Alexandria, the Nile"],
  s: ["عدد السجلات لكل مكان مصري على حدة.",
      "The number of records for each Egyptian place separately."],
  ex: { what: ["بيدوّر على كل مدينة في حقل المكان على حدة، ويقارن أحجامها.",
               "It searches each city in the place field separately and compares their sizes."],
        ana: ["زي ما تدور على صور مدينة معينة في أرشيف: القاهرة مش الإسكندرية، وكل واحدة ليها رصيد مختلف.",
              "Like searching an archive for one city's photographs: Cairo is not Alexandria, and each has a different holding."],
        why: ["بيوضح إن تغطية مصر مش موزعة بالتساوي، وإن العاصمة غالباً هي الأكثر توثيقاً.",
              "It shows Egyptian coverage is not evenly spread, and the capital is usually the best documented."] },
  run: function () {
    var items = [[t("القاهرة", "Cairo"), EG.cairo], [t("الإسكندرية", "Alexandria"), EG.alexandria], [t("النيل", "The Nile"), EG.nile]];
    return {
      html: figs(items.map(function (x) { return [x[0], nfmt(x[1]), t("سجل", "records"), pct(share(x[1], EG.where), 1) + t(" من سجلات مصر", " of Egypt records")]; })),
      f: "share(city) = records(city) ÷ " + nfmt(EG.where) + " × 100\ncairo = " + nfmt(EG.cairo) + " (" + pct(share(EG.cairo, EG.where), 2) + ")",
      as: t("الأرقام مش قابلة للجمع: سجل واحد ممكن يذكر القاهرة ومصر معاً. المدينة والنيل مش نفس نوع المكان، والنيل مش مدينة.",
            "The counts are not additive: one record can name both Cairo and Egypt. A city and a river are not the same kind of place, and the Nile is not a city."),
      cn: t("القاهرة " + nfmt(EG.cairo) + " سجل، الإسكندرية " + nfmt(EG.alexandria) + "، والنيل " + nfmt(EG.nile) +
            ". القاهرة أكبر من الإسكندرية بـ " + fmt(EG.cairo / EG.alexandria, 1) + " مرة، وده طبيعي في أرشيف أوروبي يوثّق العاصمة أكتر.",
            "Cairo has " + nfmt(EG.cairo) + " records, Alexandria " + nfmt(EG.alexandria) + ", the Nile " + nfmt(EG.nile) +
            ". Cairo is " + fmt(EG.cairo / EG.alexandria, 1) + " times Alexandria, which is expected in a European archive that documents capitals more.")
    };
  }});

ana({ sec: "egypt", kw: "مصر مقارنة جيران peers السعودية المغرب الأردن تركيا جنوب أفريقيا",
  t: ["مصر بين جيرانها", "Egypt among its neighbours"],
  s: ["ترتيب مصر بين ثمانية أماكن بنفس طريقة البحث.",
      "Egypt's rank among eight places searched the same way."],
  ex: { what: ["بيقارن عدد سجلات مصر بعدد سجلات سبعة أماكن أخرى بنفس البحث في حقل المكان.",
               "It compares Egypt's record count with seven other places using the same place-field search."],
        ana: ["زي ما تقارن عدد الصور عن كل بلد في أرشيف واحد: نفس الأرشيف، وتغطية مختلفة.",
              "Like comparing how many photographs an archive holds on each country: one archive, different coverage."],
        why: ["بيحط رقم مصر في سياق: التغطية صغيرة ولا كبيرة مقارنة بجيرانها في نفس المكتبة.",
              "It puts Egypt's figure in context: whether its coverage is small or large compared with its neighbours in the same catalogue."] },
  run: function () {
    var keys = Object.keys(SUB).sort(function (a, b) { return SUB[b].total - SUB[a].total; });
    var rank = keys.indexOf("Egypt") + 1;
    return {
      html: figs([[t("ترتيب مصر", "Egypt's rank"), "#" + rank, t("من " + keys.length, "of " + keys.length), t("بالحجم", "by volume")],
                  [t("سجلات مصر", "Egypt's records"), nfmt(SUB.Egypt.total), "", t("بحث المكان", "place search")],
                  [t("الأكبر", "Largest"), nfmt(SUB[keys[0]].total), "", placeName(keys[0])]]) +
        tbl([t("المكان", "Place"), t("سجلات", "Records")], keys.map(function (k) { return [placeName(k), nfmt(SUB[k].total)]; })),
      f: "rank(Egypt) = " + rank + " of " + keys.length + " places compared\nEgypt = " + nfmt(SUB.Egypt.total) + " records\ntop = " + keys[0] + " " + nfmt(SUB[keys[0]].total),
      as: t("المقارنة بأماكن اخترناها نحن (مصر وجيرانها)، وليست بكل الأماكن في المكتبة. اليونان مثلاً عضو في الاتحاد الأوروبي ومؤسساتها مانحة، وده بيفسّر رقمها الأعلى.",
            "The comparison covers places we selected (Egypt and its neighbours), not every place in the catalogue. Greece, for example, is an EU member with contributing institutions, which explains its higher figure."),
      cn: t("مصر في المرتبة " + rank + " من " + keys.length + " أماكن بـ " + nfmt(SUB.Egypt.total) + " سجل. " +
            (rank === 1 ? "وهي الأعلى في هذه المجموعة." : "الأعلى في المجموعة هي " + placeName(keys[0]) + " بـ " + nfmt(SUB[keys[0]].total) + ".") +
            " المقارنة بتقول إن التغطية المصرية ليست استثناءً صغيراً بين جيرانها.",
            "Egypt ranks " + rank + " of " + keys.length + " places with " + nfmt(SUB.Egypt.total) + " records. " +
            (rank === 1 ? "It is the highest in this group." : "The highest in the group is " + keys[0] + " with " + nfmt(SUB[keys[0]].total) + ".") +
            " The comparison says Egyptian coverage is not an unusually small exception among its neighbours.")
    };
  }});

ana({ sec: "egypt", kw: "مصر مفتوح حقوق open reuse نسبة",
  t: ["هل المادة المصرية أكثر انفتاحاً؟", "Is Egyptian material more open?"],
  s: ["نسبة المفتوح في سجلات مصر مقابل نسبة المكتبة كلها.",
      "The open share inside Egypt's records against the catalogue-wide share."],
  ex: { what: ["بيحسب نسبة السجلات المفتوحة داخل سجلات مصر، ويقارنها بنسبة المكتبة كلها.",
               "It computes the open share inside Egypt's records and compares it with the whole catalogue."],
        ana: ["زي ما تلاقي رف معين في المكتبة كل كتبه قديمة ومفتوحة: الرف مش أفضل، لكن محتواه أقدم.",
              "Like finding a shelf in the library where every book is old and open: the shelf is not better, its content is older."],
        why: ["لو نسبة المفتوح في المادة المصرية أعلى، فاستخدامها أسهل قانونياً، وده بيغيّر جدوى المشروع.",
              "If Egyptian material is more open, it is legally easier to use, which changes whether a project makes sense."] },
  run: function () {
    var o = 0;
    EG.reuse_where.forEach(function (r) { if (r.label === "open") o = r.count; });
    var cat = openShare(ENT[0]);
    return {
      html: figs([[t("مفتوح في مصر", "Open in Egypt"), nfmt(o), "", pct(share(o, EG.where), 2)],
                  [t("مفتوح في المكتبة", "Open in catalogue"), nfmt(reuseCount(ENT[0], "open")), "", pct(cat, 2)],
                  [t("الفرق", "Difference"), fmt(share(o, EG.where) - cat, 1) + " " + t("نقطة", "points"), "", t("مصر − المكتبة", "Egypt − catalogue")]]),
      f: "open(Egypt) = " + nfmt(o) + " ÷ " + nfmt(EG.where) + " = " + pct(share(o, EG.where), 2) + "\nopen(catalogue) = " + pct(cat, 2) + "\ndifference = " + fmt(share(o, EG.where) - cat, 2) + " points",
      as: t("التصنيف من بُعد REUSABILITY على استعلام where:Egypt. المقارنة بين مجموعتين مختلفتي الحجم جداً، فالفارق نقطة واحدة فيه معنى كبير في مصر وصغير في المكتبة.",
            "The classification comes from the REUSABILITY facet on where:Egypt. The two groups differ enormously in size, so one percentage point means a lot in Egypt and little in the catalogue."),
      cn: t("المادة المصرية مفتوحة بنسبة " + pct(share(o, EG.where), 1) + " مقابل " + pct(cat, 1) + " للمكتبة، أي فرق " +
            fmt(share(o, EG.where) - cat, 1) + " نقطة. السبب المحتمل هو أن معظمها صور قديمة، لكن الأرقام لا تثبت سبباً.",
            "Egyptian material is open at " + pct(share(o, EG.where), 1) + " against " + pct(cat, 1) + " for the catalogue, a difference of " +
            fmt(share(o, EG.where) - cat, 1) + " points. The likely reason is that most of it is old photography, but the figures prove no cause.")
    };
  }});

ana({ sec: "egypt", kw: "مصر ملفات media صورة متاحة",
  t: ["هل سجلات مصر ليها ملفات؟", "Do Egypt's records have files?"],
  s: ["نسبة سجلات مصر اللي ليها ملف وسائط.",
      "The share of Egypt's records that link to a media file."],
  ex: { what: ["بيحسب نسبة سجلات مصر اللي ليها ملف وسائط من إجمالي سجلات مصر.",
               "It computes the share of Egypt's records that link to a media file out of Egypt's total."],
        ana: ["زي ما تتأكد إن الصور اللي في الفهرس ليها نسخة فعلية قبل ما تخطط لمعرض.",
              "Like checking that indexed photographs have an actual copy before planning an exhibition."],
        why: ["لأن الرقم النهائي للمشروع هو عدد الملفات المتاحة، مش عدد السجلات.",
              "Because the project's real ceiling is the number of available files, not the number of records."] },
  run: function () {
    var y = 0, n = 0;
    EG.media_where.forEach(function (m) { if (m.label === "true") y = m.count; else n = m.count; });
    return {
      html: figs([[t("لها ملف", "With a file"), nfmt(y), "", pct(share(y, EG.where), 1)],
                  [t("بلا ملف", "No file"), nfmt(n), "", pct(share(n, EG.where), 1)],
                  [t("المكتبة للمقارنة", "Catalogue for comparison"), nfmt(mediaCount("true")), "", pct(share(mediaCount("true"), TOTAL), 1)]]),
      f: "media(Egypt) = " + nfmt(y) + " ÷ " + nfmt(EG.where) + " = " + pct(share(y, EG.where), 2),
      as: t("الحقل بيقول إن السجل بيشير لملف، ومش بيضمن إن الملف شغال أو مسموح تحميله.",
            "The field says the record points to a file; it does not guarantee the file works or may be downloaded."),
      cn: t(pct(share(y, EG.where), 1) + " من سجلات مصر ليها ملف وسائط، مقابل " + pct(share(mediaCount("true"), TOTAL), 1) +
            " للمكتبة. التغطية المصرية أعلى من المتوسط في توفر الملفات، وده مفيد لأي مشروع بصري.",
            pct(share(y, EG.where), 1) + " of Egypt's records link to a media file, against " + pct(share(mediaCount("true"), TOTAL), 1) +
            " for the catalogue. Egyptian coverage is above average in file availability, which helps any visual project.")
    };
  }});

ana({ sec: "egypt", kw: "مصر لغات language عربي لغة",
  t: ["بلغات أي لغة كُتبت سجلات مصر؟", "In which languages are Egypt's records described?"],
  s: ["أكبر خمس لغات في البيانات الوصفية لسجلات مصر.",
      "The five largest languages in the metadata of Egypt's records."],
  ex: { what: ["بيحصي لغات البيانات الوصفية في سجلات مصر، ويعرض أكبر خمس.",
               "It counts the metadata languages inside Egypt's records and shows the top five."],
        ana: ["زي ما تلاحظ إن كتالوج عن بلد مكتوب بلغة تانية: المحتوى عن البلد، والوصف بلغة المؤسسة.",
              "Like noticing a catalogue about one country written in another language: the content is about the country, the description is in the institution's language."],
        why: ["مهم لو بتدور بمصطلحات عربية: السجلات ممكن تكون موجودة لكن موصوفة بالألمانية أو الهولندية.",
              "It matters if you search in Arabic: the records may exist but be described in German or Dutch."] },
  run: function () {
    var list = SUB.Egypt.languages.slice(0, 5);
    var arCount = 0;
    SUB.Egypt.languages.forEach(function (l) { if (l.label === "ar") arCount = l.count; });
    return {
      html: tbl([t("اللغة", "Language"), t("سجلات", "Records"), t("من سجلات مصر", "Of Egypt records")],
        list.map(function (l) { return [langName(l.label) + " (" + l.label + ")", nfmt(l.count), pct(share(l.count, EG.where), 1)]; })) +
        figs([[t("سجلات بالعربية", "Records in Arabic"), nfmt(arCount), "", pct(share(arCount, EG.where), 2)]]),
      f: "share(language|Egypt) = records ÷ " + nfmt(EG.where) + " × 100\narabic = " + nfmt(arCount) + " (" + pct(share(arCount, EG.where), 2) + ")",
      as: t("حقل اللغة بيوصف لغة البيانات الوصفية كما تعلنها المؤسسة، وليس لغة الشيء نفسه ولا لغة أي نص داخله.",
            "The language field describes the metadata language as the institution declares it, not the language of the object or of any text inside it."),
      cn: t("أكبر لغة في سجلات مصر هي " + langName(list[0].label) + " بـ " + pct(share(list[0].count, EG.where), 1) +
            "، والعربية " + pct(share(arCount, EG.where), 2) + " فقط. البحث بالعربية هيضيّع معظم المادة، والوصف بلغة المؤسسة الأوروبية.",
            "The largest language in Egypt's records is " + langName(list[0].label) + " at " + pct(share(list[0].count, EG.where), 1) +
            ", and Arabic only " + pct(share(arCount, EG.where), 2) + ". Searching in Arabic will miss most of the material, which is described in the European institution's language.")
    };
  }});
