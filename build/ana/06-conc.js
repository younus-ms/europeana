/* ============================================================================
   Section 6 — concentration and inequality (54–61)
   Who holds the catalogue, and how unevenly.
   ========================================================================== */
sec("conc", "التركيز والتفاوت", "Concentration and inequality");

ana({ sec: "conc", kw: "جيني gini تفاوت مؤسسات inequality مزودي البيانات",
  t: ["تفاوت أحجام المؤسسات (معامل جيني)", "How uneven institution sizes are (Gini)"],
  s: ["معامل جيني على الـ50 مؤسسة الأكبر: صفر يعني تساوي تام، وواحد يعني مؤسسة واحدة تملك كل شيء.",
      "The Gini coefficient over the 50 largest institutions: zero is perfect equality, one means one institution holds everything."],
  ex: { what: ["بيرتّب المؤسسات من الأصغر للأكبر، ويحسب مساحة الفرق بين التوزيع الحقيقي وخط التساوي.",
               "It sorts institutions smallest to largest and measures the area between the real distribution and the line of equality."],
        ana: ["زي ما تقيس إذا كانت الحصة في فصل بين الطلبة متساوية ولا واحد واخد نص الدرجات: رقم واحد يوصف الشكل.",
              "Like measuring whether marks in a class are evenly shared or one student took half: one number describes the shape."],
        why: ["عشان تعرف إن المكتبة مش مجرد مجموع كبير، لكن عدد قليل من المؤسسات بيحمل معظمها، والقرار معاهم مش معاك.",
              "So you know the catalogue is not just a big sum: a few institutions carry most of it, and the decision sits with them."] },
  run: function () {
    var v = DPROVS.map(function (x) { return x.count; });
    var g = giniOf(v), tot50 = sum(v), outside = TOTAL - tot50;
    var even = 1 / v.length;
    return {
      html: figs([[t("معامل جيني (الـ50 الأكبر)", "Gini (top 50)"), fmt(g, 3), "", t("0 = تساوٍ تام", "0 = perfect equality")],
                  [t("المؤسسة الأولى", "Largest institution"), pct(share(v[0], tot50), 1), "", nfmt(v[0]) + t(" سجل", " records")],
                  [t("المؤسسات الخمسين معاً", "The fifty together"), pct(share(tot50, TOTAL), 1), "", t("من المكتبة", "of the catalogue")],
                  [t("خارج القائمة", "Outside the list"), nfmt(outside), "", pct(share(outside, TOTAL), 1) + t(" من المكتبة", " of the catalogue")]]),
      f: "G = (2 × Σ i·x_i) ÷ (n × Σ x_i) − (n + 1) ÷ n\n  = " + fmt(g, 4) + "   (n = " + v.length + ", Σx = " + nfmt(tot50) + ")\n" +
         "share of largest = " + nfmt(v[0]) + " ÷ " + nfmt(tot50) + " = " + pct(share(v[0], tot50), 2),
      as: t("المعامل محسوب على الـ50 مؤسسة الأكبر فقط، وهي مش كل المؤسسات: " + pct(share(outside, TOTAL), 1) +
            " من المكتبة لمؤسسات خارج القائمة. فالقيمة دي حد أدنى للتفاوت الحقيقي، ومش قياس كامل.",
            "The coefficient covers only the 50 largest institutions, which are not all of them: " + pct(share(outside, TOTAL), 1) +
            " of the catalogue belongs to institutions outside the list. The value is therefore a floor for the real inequality, not a full measure."),
      cn: t("معامل جيني " + fmt(g, 2) + " على الـ50 الأكبر يعني تفاوتاً حاداً: المؤسسة الأولى وحدها بتحمل " + pct(share(v[0], tot50), 1) +
            " من سجلات القائمة. وبما إن " + pct(share(outside, TOTAL), 1) + " من المكتبة خارج القائمة أصلاً، فالتفاوت الحقيقي أعلى من الرقم المكتوب، ومش أقل.",
            "A Gini of " + fmt(g, 2) + " over the top 50 means sharp inequality: the largest institution alone carries " + pct(share(v[0], tot50), 1) +
            " of the listed records. Since a further " + pct(share(outside, TOTAL), 1) + " of the catalogue sits outside the list, real inequality is higher than the printed figure, not lower.")
    };
  }});

ana({ sec: "conc", kw: "hhi طبقات تركيز aggregators countries مقارنة طبقات",
  t: ["أي طبقة أكثر تركيزاً: البلدان أم المجمّعات أم المؤسسات؟", "Which layer is more concentrated: countries, aggregators or institutions?"],
  s: ["مؤشر HHI محسوب على ثلاث طبقات في نفس الوقت، لمقارنة شكل التركيز في كل واحدة.",
      "HHI computed on three layers at once, to compare the shape of concentration in each."],
  ex: { what: ["بيحسب HHI للبلدان الـ47، وللمجمّعات الـ50، وللمؤسسات الـ50، ويحطهم جنب بعض على نفس المقياس.",
               "It computes HHI for the 47 countries, the 50 aggregators and the 50 institutions, then puts them on one scale."],
        ana: ["زي ما تسأل: التركيز في السوق عند المصنّع ولا عند الموزّع ولا عند المحل؟ كل طبقة ليها شكل مختلف.",
              "Like asking whether a market is concentrated at the manufacturer, the distributor or the shop: each layer has a different shape."],
        why: ["لو عايز تغيّر اللي في المكتبة، لازم تعرف مين اللي بيمسك الباب: البلد، ولا المجمّع، ولا المؤسسة.",
              "If you want to change what is in the catalogue, you need to know who holds the door: the country, the aggregator or the institution."] },
  run: function () {
    var hc = hhiOf(CTYS.map(function (c) { return c.count; }));
    var hp = hhiOf(PROVS.map(function (c) { return c.count; }));
    var hd = hhiOf(DPROVS.map(function (c) { return c.count; }));
    var layers = [
      { ar: "البلدان (47)", en: "Countries (47)", v: hc, n: CTYS.length },
      { ar: "المجمّعات (50)", en: "Aggregators (50)", v: hp, n: PROVS.length },
      { ar: "المؤسسات (50)", en: "Institutions (50)", v: hd, n: DPROVS.length }
    ].sort(function (a, b) { return b.v - a.v; });
    return {
      html: figs([[t("أعلى تركيز", "Most concentrated"), fmt(layers[0].v, 0), "", t(layers[0].ar, layers[0].en)],
                  [t("أقل تركيز", "Least concentrated"), fmt(layers[layers.length - 1].v, 0), "", t(layers[layers.length - 1].ar, layers[layers.length - 1].en)],
                  [t("النسبة بينهما", "Ratio between them"), fmt(layers[0].v / layers[layers.length - 1].v, 2), "×", t("HHI", "HHI")]]) +
        tbl([t("الطبقة", "Layer"), t("HHI", "HHI"), t("لو التوزيع متساوٍ", "If even"), t("العدد", "Count")],
        layers.map(function (x) { return [t(x.ar, x.en), fmt(x.v, 0), fmt(10000 / x.n, 0), String(x.n)]; })) +
        cap(t("HHI = مجموع مربعات الأنصبة × 10 000. كل طبقة محسوبة على أعضائها فقط، والمجمّعات والمؤسسات مقتطعة عند 50.",
              "HHI = sum of squared shares × 10,000. Each layer is computed over its own members only, and the aggregator and institution lists are cut at 50.")),
      f: "HHI(layer) = Σ (count_i ÷ Σcount_layer)² × 10,000\n" +
         "countries    = " + fmt(hc, 1) + "  (even = " + fmt(10000 / CTYS.length, 1) + ")\n" +
         "aggregators  = " + fmt(hp, 1) + "  (even = " + fmt(10000 / PROVS.length, 1) + ")\n" +
         "institutions = " + fmt(hd, 1) + "  (even = " + fmt(10000 / DPROVS.length, 1) + ")",
      as: t("الطبقات مش نفس الحجم، فالمقارنة بتصحّح بالعمود التالت. الاقتطاع عند 50 بيقلل HHI للمجمّعات والمؤسسات (الباقي موزّع على أطراف صغيرة)، فهو حد أدنى.",
            "The layers are not the same size, which the third column corrects for. Cutting at 50 lowers the aggregator and institution HHI (the remainder is spread over small members), so those are floors."),
      cn: t("أعلى تركيز في طبقة " + t(layers[0].ar, layers[0].en) + " (" + fmt(layers[0].v, 0) + ")، وأقلها في طبقة " +
            t(layers[layers.length - 1].ar, layers[layers.length - 1].en) + " (" + fmt(layers[layers.length - 1].v, 0) + "). " +
            "التركيز في الطبقة العليا معناه إن أي اتفاق مع عدد قليل من الجهات بيحرّك نص المكتبة، وأي اتفاق مع البلدان مش كافي لوحده.",
            "Concentration is highest in the " + t(layers[0].ar, layers[0].en).toLowerCase() + " layer (" + fmt(layers[0].v, 0) + ") and lowest among the " +
            t(layers[layers.length - 1].ar, layers[layers.length - 1].en).toLowerCase() + " (" + fmt(layers[layers.length - 1].v, 0) + "). " +
            "Concentration at the top layer means a deal with a few bodies moves half the catalogue, and a deal with countries alone is not enough.")
    };
  }});

ana({ sec: "conc", kw: "openup مجمّع واحد خمس المكتبة aggregator share",
  t: ["مجمّع واحد بيضيف خمس المكتبة", "One aggregator adds a fifth of the catalogue"],
  s: ["أكبر مجمّع مقابل المكتبة كلها، وأكبر ثلاثة مجمّعات معاً.",
      "The largest aggregator against the whole catalogue, and the top three together."],
  ex: { what: ["بياخد نصيب أكبر مجمّع من المكتبة، ويجمع أكبر ثلاثة، ويقارنهم بعدد البلدان المانحة.",
               "It takes the largest aggregator's share, adds the top three, and compares them with the number of provider countries."],
        ana: ["زي ما تعرف إن نص بضاعة السوق داخلة من مستورد واحد: المحل كتير، المصدر واحد.",
              "Like finding that half a market's goods enter through one importer: many shops, one source."],
        why: ["عشان تعرف إن تعطّل مجمّع واحد بيوقف جزء كبير من المكتبة، وده خطر تشغيلي مش رقم للعرض.",
              "So you know one aggregator stalling halts a large part of the catalogue: an operational risk, not a display number."] },
  run: function () {
    var a = PROVS[0], b = PROVS[1], c = PROVS[2];
    var t3 = a.count + b.count + c.count;
    var bigger = CTYS.filter(function (x) { return x.count < a.count; }).length;
    return {
      html: figs([[t("أكبر مجمّع", "Largest aggregator"), pct(share(a.count, TOTAL), 1), "", a.label + " · " + nfmt(a.count) + t(" سجل", " records")],
                  [t("أكبر ثلاثة معاً", "Top three together"), pct(share(t3, TOTAL), 1), "", nfmt(t3) + t(" سجل", " records")],
                  [t("بلدان أصغر من هذا المجمّع", "Countries smaller than it"), String(bigger), t("من " + CTYS.length, "of " + CTYS.length), t("مقارنة حجم", "size comparison")]]),
      f: "share(aggregator) = " + nfmt(a.count) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(a.count, TOTAL), 2) + "\n" +
         "top3 = " + nfmt(a.count) + " + " + nfmt(b.count) + " + " + nfmt(c.count) + " = " + nfmt(t3) + " (" + pct(share(t3, TOTAL), 2) + ")",
      as: t("المجمّع هو الجهة اللي بتورّد السجلات لEuropeana، ومش بالضرورة مالك الشيء. قائمة المجمّعات في اللقطة مقتطعة عند 50، فالنصيب الحقيقي لأكبر مجمّع ممكن يكون أعلى.",
            "An aggregator supplies records to Europeana and does not necessarily own the object. The aggregator list is cut at 50, so the largest one's real share may be higher."),
      cn: t("المجمّع " + a.label + " لوحده بيضيف " + pct(share(a.count, TOTAL), 1) + " من المكتبة، وأكبر " + bigger + " بلداً من " + CTYS.length +
            " أصغر منه. النتيجة العملية: المكتبة متعددة البلدان في الشكل، ومركزة في المسار، وده اللي بيحدد نقطة الفشل الواحدة.",
            "The aggregator " + a.label + " alone adds " + pct(share(a.count, TOTAL), 1) + " of the catalogue, and " + bigger + " of the " + CTYS.length +
            " countries are smaller than it. The practical result: the catalogue is multi-country in appearance and concentrated in its route, which is what defines the single point of failure.")
    };
  }});

ana({ sec: "conc", kw: "مؤسسة أكبر من بلد naturalis countries smaller",
  t: ["مؤسسة واحدة أكبر من 42 بلداً", "One institution is larger than 42 countries"],
  s: ["حجم أكبر مؤسسة مقارنة بعدد البلدان الأصغر منها، وأكبر بلد بالمقارنة.",
      "The largest institution's size against the number of countries smaller than it, and the largest country for comparison."],
  ex: { what: ["بيقارن سجلات أكبر مؤسسة بسجلات كل بلد من الـ47، ويعد البلدان الأصغر منها.",
               "It compares the largest institution's records with each of the 47 countries and counts the countries smaller than it."],
        ana: ["زي ما تلاقي مكتبة واحدة فيها كتب أكتر من مكتبات مدينة كاملة: الحجم مش موزّع على البلدان بالتساوي.",
              "Like finding one library holding more books than a whole city's libraries: size is not spread evenly across countries."],
        why: ["عشان تعرف إن أي خطة بتتعامل مع بلدان كوحدات هتغلط في تقدير مين اللي بيملك المادة فعلاً.",
              "So you know any plan that treats countries as the units will misjudge who actually holds the material."] },
  run: function () {
    var top = DPROVS[0];
    var smaller = CTYS.filter(function (x) { return x.count < top.count; });
    var list = smaller.slice(0, 8);
    return {
      html: figs([[t("أكبر مؤسسة", "Largest institution"), nfmt(top.count), t("سجل", "records"), top.label],
                  [t("بلدان أصغر منها", "Countries smaller"), String(smaller.length), t("من " + CTYS.length, "of " + CTYS.length), t("بنفس الحقل", "same field")],
                  [t("نصيبها من المكتبة", "Its share of the catalogue"), pct(share(top.count, TOTAL), 2), "", t("مؤسسة واحدة", "one institution")]]) +
        tbl([t("بلد أصغر منها", "Country smaller"), t("سجلاته", "Its records")],
          list.map(function (x) { return [ctyName(x.id), nfmt(x.count)]; })) +
        cap(t("الجدول يعرض أول 8 فقط من " + smaller.length + " بلداً.", "The table shows only the first 8 of " + smaller.length + " countries.")),
      f: "institution = " + nfmt(top.count) + " records (" + pct(share(top.count, TOTAL), 2) + ")\n" +
         "countries with fewer = " + smaller.length + " of " + CTYS.length + "\nsmallest country = " + ctyName(CTYS[CTYS.length - 1].id) + " · " + nfmt(CTYS[CTYS.length - 1].count),
      as: t("المقارنة بين وحدتين مختلفتين في المعنى: البلد حقل إداري في السجل، والمؤسسة جهة مالكة. الاتنين بيتقاسوا بنفس الوحدة (عدد السجلات) وده اللي بيسمح بالمقارنة.",
            "The comparison is between two different kinds of unit: a country is an administrative field on the record, an institution is a holder. Both are measured in the same unit, records, which is what makes the comparison possible."),
      cn: t("أكبر مؤسسة وحدها أكبر من " + smaller.length + " بلداً من " + CTYS.length + ". يعني لو رتّبت المكتبة بالبلدان، هتخفي إن نص الكتلة الحقيقية عند عدد قليل من المؤسسات، ومش عند بلدان كاملة.",
            "The largest institution alone is bigger than " + smaller.length + " of the " + CTYS.length + " countries. Sorting the catalogue by country hides that much of the real mass sits with a handful of institutions, not with whole countries.")
    };
  }});

ana({ sec: "conc", kw: "نصف المكتبة مؤسسات كم مؤسسة 50%",
  t: ["كام مؤسسة تحمل نصف المكتبة؟", "How many institutions carry half the catalogue?"],
  s: ["المؤسسات بالترتيب التنازلي لحد ما المجموع المتراكم يعدّي 50%.",
      "Institutions in descending order until the running total passes 50%."],
  ex: { what: ["بيرتب المؤسسات من الأكبر للأصغر ويجمع لحد نصف المكتبة، ويقول كام مؤسسة احتاج.",
               "It sorts institutions largest to smallest, adds until half the catalogue, and reports how many it took."],
        ana: ["زي ما تسأل كام سلسلة بتغطي نص السوق: الرقم بيقول لك فين السلطة الفعلية.",
              "Like asking how many chains cover half a market: the number says where the actual power sits."],
        why: ["عشان تعرف حجم القائمة اللي لازم تتعامل معاها لو عايز تغطية كبيرة بأقل عدد اتفاقات.",
              "So you know the size of the list you must deal with for large coverage with the fewest agreements."] },
  run: function () {
    var run = 0, k = 0, rows = [];
    for (var i = 0; i < DPROVS.length; i++) {
      run += DPROVS[i].count; k++;
      if (k <= 6) rows.push([String(k), DPROVS[i].label, nfmt(DPROVS[i].count), pct(share(run, TOTAL), 1)]);
      if (run >= TOTAL / 2) break;
    }
    return {
      html: figs([[t("مؤسسات لبلوغ النصف", "Institutions to reach half"), String(k), t("من قائمة الـ" + DPROVS.length, "of the list of " + DPROVS.length), t("ترتيب تنازلي", "descending order")],
                  [t("المجموع المتراكم", "Running total"), pct(share(run, TOTAL), 1), "", nfmt(run) + t(" سجل", " records")]]) +
        tbl([t("الترتيب", "Rank"), t("المؤسسة", "Institution"), t("سجلات", "Records"), t("متراكم", "Cumulative")], rows),
      f: "cumulative_k = Σ x_1..x_k  ≥  total ÷ 2 = " + nfmt(TOTAL / 2) + "\nk = " + k,
      as: t("القائمة نفسها مقتطعة عند 50 مؤسسة، ومجموعها " + pct(share(sum(DPROVS, function (x) { return x.count; }), TOTAL), 1) +
            " من المكتبة. لو الـ50 كلهم مش كفاية للنصف، الحساب بيستخدم المتاح بس ويقول ذلك.",
            "The list itself is cut at 50 institutions holding " + pct(share(sum(DPROVS, function (x) { return x.count; }), TOTAL), 1) +
            " of the catalogue. If all 50 did not reach half, the calculation uses what is available and says so."),
      cn: t(k + " مؤسسة من قائمة الـ" + DPROVS.length + " بتحمل نصف المكتبة. القائمة كلها بتحمل " +
            pct(share(sum(DPROVS, function (x) { return x.count; }), TOTAL), 1) + " فقط، فالباقي موزّع على مؤسسات صغيرة كتير، ومش على قمة تانية.",
            k + " institutions from the list of " + DPROVS.length + " carry half the catalogue. The whole list carries only " +
            pct(share(sum(DPROVS, function (x) { return x.count; }), TOTAL), 1) + ", so the rest is spread over many small institutions rather than a second peak.")
    };
  }});

ana({ sec: "conc", kw: "اقتطاع truncation 50 مؤسسة نص المكتبة مفقود data problem",
  t: ["الـ42% اللي مش ظاهرة في قائمة المؤسسات", "The 42% that the institution list does not show"],
  s: ["الفرق بين إجمالي المكتبة ومجموع قائمة الـ50 مؤسسة، ومعناه لأي تحليل بيستخدم القائمة.",
      "The gap between the catalogue total and the sum of the top 50 institutions, and what it means for any analysis built on that list."],
  ex: { what: ["بيطرح مجموع قائمة المؤسسات من إجمالي المكتبة، ويقول الناتج كنسبة، ويشرح إنه مش خطأ بل اقتطاع.",
               "It subtracts the institution list's total from the catalogue total, reports the result as a share, and explains that it is a cut-off, not an error."],
        ana: ["زي ما تسأل عن أكبر عشرة تجار في سوق، وتلاقي مجموعهم نص السوق: النص التاني مش ناقص، هو بس مش في القائمة.",
              "Like asking for a market's ten biggest traders and finding they sum to half of it: the other half is not missing, it is simply not listed."],
        why: ["عشان أي استنتاج عن التركيز بيستخدم القائمة يفضل حد أدنى، وماتحسبهوش كأنه صورة كاملة.",
              "So any concentration conclusion drawn from the list stays a floor, and is not mistaken for the whole picture."] },
  run: function () {
    var inList = sum(DPROVS, function (x) { return x.count; });
    var out = TOTAL - inList;
    var inProv = sum(PROVS, function (x) { return x.count; });
    var outProv = TOTAL - inProv;
    return {
      html: figs([[t("مجموع الـ50 مؤسسة", "Top 50 institutions"), nfmt(inList), "", pct(share(inList, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("خارج القائمة", "Outside the list"), nfmt(out), "", pct(share(out, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("مجموع الـ50 مجمّع", "Top 50 aggregators"), nfmt(inProv), "", pct(share(inProv, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("خارج قائمة المجمّعات", "Outside the aggregator list"), nfmt(outProv), "", pct(share(outProv, TOTAL), 1) + t(" من المكتبة", " of the catalogue")]]),
      f: "outside = total − Σ list\n        = " + nfmt(TOTAL) + " − " + nfmt(inList) + " = " + nfmt(out) + "  (" + pct(share(out, TOTAL), 2) + ")\n" +
         "aggregators: " + nfmt(TOTAL) + " − " + nfmt(inProv) + " = " + nfmt(outProv) + "  (" + pct(share(outProv, TOTAL), 2) + ")",
      as: t("الفهرس بيرجع أول 50 قيمة في كل facet، مش كل القيم. الحساب بيفترض إن اللي بره القائمة موزّع على قيم تانية، ومش بيقدّر عدده.",
            "The API returns the first 50 values of each facet, not every value. The calculation assumes what lies outside the list is spread over other values and does not estimate how many."),
      cn: t("أكبر مشكلة في أي تحليل مؤسسي هنا: " + pct(share(out, TOTAL), 1) + " من المكتبة لمؤسسات مش في القائمة، و" + pct(share(outProv, TOTAL), 1) +
            " لمجمّعات مش في القائمة. أي رقم عن التركيز مبني على القوائم دي هو حد أدنى، والبرنامج بيقول ده صراحة بدل ما يسيب القارئ يفترض إن القائمة كاملة.",
            "The biggest limit on any institutional analysis here: " + pct(share(out, TOTAL), 1) + " of the catalogue belongs to institutions not in the list, and " + pct(share(outProv, TOTAL), 1) +
            " to aggregators not in the list. Any concentration figure built on those lists is a floor, and the app says so plainly rather than letting the reader assume the list is complete.")
    };
  }});

ana({ sec: "conc", kw: "مجمّع واحد داخل كل بلد aggregator country sweden",
  t: ["مجمّع واحد بيمسك أغلب بلد: من 53% لـ88%", "One aggregator holds most of a country: from 53% to 88%"],
  s: ["نصيب أكبر مجمّع داخل كل بلد من البلدان الثمانية الكبيرة.",
      "The largest aggregator's share inside each of the eight large countries."],
  ex: { what: ["لكل بلد من الثمانية، بيحسب نصيب أكبر مجمّع فيه من سجلات البلد، ويرتب البلدان.",
               "For each of the eight countries it computes the largest aggregator's share of that country's records, then ranks them."],
        ana: ["زي ما تعرف إن كل مدينة بتشتري من مستورد واحد مختلف: المسار واحد في كل بلد، والاسم بيتغير.",
              "Like finding each city buys from one different importer: the route is single everywhere, only the name changes."],
        why: ["عشان تفاوض أو تتكامل مع الجهة الصح في كل بلد، مش مع Europeana ككتلة واحدة.",
              "So you negotiate or integrate with the right body in each country, not with Europeana as one block."] },
  run: function () {
    var list = Object.keys(CTYP).map(function (c) {
      var top = CTYP[c][0] || { label: "—", count: 0 };
      var tot = byCountry(c);
      return { c: c, top: top.label, n: top.count, s: share(top.count, tot), tot: tot };
    }).sort(function (a, b) { return b.s - a.s; });
    var meanShare = sum(list, function (x) { return x.s; }) / list.length;
    return {
      html: figs([[t("الأعلى", "Highest"), pct(list[0].s, 1), "", ctyName(list[0].c) + " · " + list[0].top],
                  [t("الأدنى", "Lowest"), pct(list[list.length - 1].s, 1), "", ctyName(list[list.length - 1].c) + " · " + list[list.length - 1].top],
                  [t("المتوسط", "Average"), pct(meanShare, 1), "", t("على الثمانية", "across the eight")]]) +
        tbl([t("البلد", "Country"), t("أكبر مجمّع", "Largest aggregator"), t("سجلاته", "Its records"), t("من البلد", "Of the country")],
        list.map(function (x) { return [ctyName(x.c), x.top, nfmt(x.n), pct(x.s, 1)]; })),
      f: "share = largest_aggregator_records ÷ country_records × 100\n" +
         "highest = " + list[0].c + " " + pct(list[0].s, 2) + "\nlowest  = " + list[list.length - 1].c + " " + pct(list[list.length - 1].s, 2) + "\n" +
         "range   = " + fmt(list[0].s - list[list.length - 1].s, 1) + " points",
      as: t("الحساب على الثمانية الكبار فقط، لأنهم الوحيدين اللي لهم تفصيل مجمّعات في اللقطة. مجموع المجمّعات في كل بلد بيساوي سجلات البلد بالضبط، فالحقل قابل للجمع.",
            "The calculation covers the eight large countries only, because they are the only ones with an aggregator breakdown in the snapshot. The aggregators inside each country sum exactly to that country's records, so the field is additive."),
      cn: t("في كل بلد من الثمانية، مجمّع واحد بيمسك من " + pct(list[list.length - 1].s, 1) + " لـ" + pct(list[0].s, 1) +
            " من سجلاته. النمط مش استثناء في بلد واحد: هو القاعدة. يعني التكامل مع المكتبة عملياً تكامل مع ثمانية مسارات، مش مع 4 000 مؤسسة.",
            "In every one of the eight countries a single aggregator holds between " + pct(list[list.length - 1].s, 1) + " and " + pct(list[0].s, 1) +
            " of its records. The pattern is not one country's exception: it is the rule. Integrating with the catalogue is practically integrating with eight routes, not with 4,000 institutions.")
    };
  }});

ana({ sec: "conc", kw: "ملكية الأنواع صوت هولندا type ownership dominance",
  t: ["كل نوع له بلد واحد بيملكه: الصوت 69% لهولندا", "Each type has one owning country: 69% of sound is Dutch"],
  s: ["أكبر بلد داخل كل نوع من الأنواع الخمسة، ونصيبه من ذلك النوع.",
      "The largest country inside each of the five types, and its share of that type."],
  ex: { what: ["لكل نوع، بيجمع سجلات كل بلد جواه ويطلع أكبر بلد ونصيبه من النوع ده تحديداً.",
               "For each type it sums each country's records inside that type and reports the largest country and its share of that type."],
        ana: ["زي ما تلاقي نوع منتج معين كله بيتصنع في مكان واحد: التنوع في المكتبة مش زي التنوع في كل نوع.",
              "Like finding one product made in a single place: variety in the catalogue is not variety within each type."],
        why: ["لو مشروعك بيحتاج نوعاً واحداً، تعاملك مع المكتبة كلها مش هيفيدك؛ لازم تتعامل مع البلد اللي بيملك النوع ده.",
              "If your project needs one type, dealing with the whole catalogue will not help: you need the country that owns that type."] },
  run: function () {
    var rows = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) {
      var lst = TCY[ty] || [];
      var tot = sum(lst, function (x) { return x.count; });
      var top = lst[0] || { label: "—", count: 0 };
      var second = lst[1] || { label: "—", count: 0 };
      return { ty: ty, tot: tot, top: top, second: second, s: share(top.count, tot), s2: share(second.count, tot), n: lst.length };
    });
    var mx = rows.slice().sort(function (a, b) { return b.s - a.s; })[0];
    var mn = rows.slice().sort(function (a, b) { return a.s - b.s; })[0];
    return {
      html: figs([[t("أعلى تركيز", "Highest concentration"), pct(mx.s, 1), "", typeName(mx.ty) + " · " + ctyName(mx.top.label)],
                  [t("أقل تركيز", "Lowest concentration"), pct(mn.s, 1), "", typeName(mn.ty) + " · " + ctyName(mn.top.label)],
                  [t("سجلات النوع الأكبر", "Largest type's records"), nfmt(rows.slice().sort(function (a, b) { return b.tot - a.tot; })[0].tot), "", typeName(rows.slice().sort(function (a, b) { return b.tot - a.tot; })[0].ty)]]) +
        tbl([t("النوع", "Type"), t("سجلات النوع", "Type records"), t("البلد الأول", "Top country"), t("نصيبه", "Its share"), t("الثاني", "Second"), t("نصيبه", "Its share"), t("بلدان", "Countries")],
        rows.map(function (r) { return [typeName(r.ty), nfmt(r.tot), ctyName(r.top.label), pct(r.s, 1), ctyName(r.second.label), pct(r.s2, 1), String(r.n)]; })),
      f: "share(type, country) = records ÷ type_total × 100\n" +
         rows.map(function (r) { return r.ty + ": " + nfmt(r.top.count) + " ÷ " + nfmt(r.tot) + " = " + pct(r.s, 2); }).join("\n"),
      as: t("المجموع لكل نوع بيطلع من facet البلدان داخل النوع، وبيغطي البلدان اللي عندها سجلات من النوع ده بس. بلد مش موجود في صف النوع معناه صفر، ومش معناه بيانات ناقصة.",
            "Each type's total comes from the country facet inside that type and covers only countries with records of that type. A country absent from a type's row means zero, not missing data."),
      cn: t("أعلى تركيز في نوع " + typeName(mx.ty) + " حيث " + ctyName(mx.top.label) + " بتملك " + pct(mx.s, 1) + " من النوع. " +
            "معنى ده عملياً: نصيب البلدان في المكتبة الكلية مش بيوصف أي نوع بعينه، والقرار على نوع واحد لازم يبدأ من صاحب النوع ده، مش من أكبر بلد في المكتبة.",
            "Concentration is sharpest in " + typeName(mx.ty) + ", where " + ctyName(mx.top.label) + " holds " + pct(mx.s, 1) + " of the type. " +
            "In practice: a country's share of the whole catalogue does not describe any single type, and a decision about one type has to start with that type's owner, not with the catalogue's largest country.")
    };
  }});
