/* ============================================================================
   Section 7 — comparing all 47 countries (62–69)
   The first round could only cross-tab eight countries. This section uses the
   reusability and type facets for every one of the 47.
   ========================================================================== */
sec("xec", "مقارنة البلدان السبعة والأربعين", "Comparing all 47 countries");

ana({ sec: "xec", kw: "مدى الانفتاح فرق بلدان 11% 99% openness spread",
  t: ["الانفتاح بين البلدان: من 11% لـ99%", "Openness across countries: from 11% to 99%"],
  s: ["أدنى وأعلى نسبة سجلات مفتوحة بين البلدان الـ24 اللي عندها أكثر من 200 ألف سجل.",
      "The lowest and highest open share among the 24 countries holding more than 200,000 records."],
  ex: { what: ["بيحسب نسبة المفتوح في كل بلد، ويستبعد البلدان الصغيرة جداً عشان النسبة متتأثرش بعشرات السجلات، وبعدين يطلع الأدنى والأعلى والوسيط.",
               "It computes each country's open share, sets aside very small countries so a few dozen records do not swing the percentage, then reports the lowest, the highest and the median."],
        ana: ["زي ما تلاقي نفس نوع المحل في مدينتين، واحد بيبيع مفتوح والتاني مقفول: السياسة هي اللي بتحدد، مش المنتج.",
              "Like finding the same kind of shop in two cities, one open and one shut: policy decides, not the goods."],
        why: ["لأن قرار المشروع على «هل البيانات متاحة» مالوش إجابة واحدة؛ الإجابة بتتغير حسب البلد تماماً.",
              "Because the project question of whether the data are usable has no single answer: it changes completely by country."] },
  run: function () {
    var big = bigCountries(200000).map(function (c) {
      return { id: c.id, n: c.count, p: ctyOpenPct(c.id), o: ctyOpenN(c.id) };
    }).sort(function (a, b) { return b.p - a.p; });
    var lo = big[big.length - 1], hi = big[0];
    var med = medianOf(big.map(function (x) { return x.p; }));
    return {
      html: figs([[t("الأعلى: " + ctyName(hi.id), "Highest: " + hi.id), pct(hi.p, 1), "", nfmt(hi.o) + t(" سجل مفتوح", " open records")],
                  [t("الأدنى: " + ctyName(lo.id), "Lowest: " + lo.id), pct(lo.p, 1), "", nfmt(lo.o) + t(" سجل مفتوح", " open records")],
                  [t("الوسيط بين الـ" + big.length, "Median of the " + big.length), pct(med, 1), "", t("نصف البلدان أعلى ونصفها أدنى", "half above, half below")],
                  [t("الفرق بين الأعلى والأدنى", "Gap between them"), fmt(hi.p - lo.p, 1), t("نقطة", "points"), fmt(hi.p / lo.p, 1) + t(" ضعف", "× ratio")]]) +
        tbl([t("البلد", "Country"), t("سجلات", "Records"), t("مفتوح", "Open"), t("النسبة", "Share")],
          big.slice(0, 6).concat(big.slice(-3)).map(function (x) { return [ctyName(x.id), nfmt(x.n), nfmt(x.o), pct(x.p, 1)]; })),
      f: "open_share(country) = open ÷ records × 100\n" +
         "highest = " + ctyName(hi.id) + " " + nfmt(hi.o) + " ÷ " + nfmt(hi.n) + " = " + pct(hi.p, 2) + "\n" +
         "lowest  = " + ctyName(lo.id) + " " + nfmt(lo.o) + " ÷ " + nfmt(lo.n) + " = " + pct(lo.p, 2) + "\n" +
         "ratio   = " + fmt(hi.p / lo.p, 2),
      as: t("الحد 200 ألف سجل مستخدم عشان النسب في البلدان الصغيرة متتأثرش بعشرات السجلات. الحساب على تصنيف إعادة الاستخدام في Europeana نفسه، مش على تفسير للحقوق.",
            "The 200,000-record threshold keeps percentages in tiny countries from being swung by dozens of records. The calculation uses Europeana's own reusability classification, not an interpretation of the rights."),
      cn: t("المدى من " + pct(lo.p, 1) + " في " + ctyName(lo.id) + " لـ" + pct(hi.p, 1) + " في " + ctyName(hi.id) +
            " يعني فرق " + fmt(hi.p / lo.p, 1) + " ضعف. مفيش «المكتبة متاحة» كحقيقة واحدة: نفس الفهرس بيحتوي على بلد شبه مفتوح وبلد شبه مقفول، والقرار بيتوقف على البلد اللي هتشتغل فيه.",
            "The range runs from " + pct(lo.p, 1) + " in " + ctyName(lo.id) + " to " + pct(hi.p, 1) + " in " + ctyName(hi.id) +
            ", a factor of " + fmt(hi.p / lo.p, 1) + ". There is no single fact of the catalogue being available: the same index holds a nearly open country and a nearly closed one, and the decision depends on which country you work in.")
    };
  }});

ana({ sec: "xec", kw: "ارتباط الحجم بالانفتاح correlation size openness",
  t: ["الحجم مالوش علاقة بالانفتاح", "Size has nothing to do with openness"],
  s: ["معامل ارتباط بين عدد سجلات البلد ونسبة المفتوح، على الـ24 بلداً الكبيرة.",
      "The correlation between a country's record count and its open share, over the 24 large countries."],
  ex: { what: ["بيحسب معامل ارتباط بيرسون بين حجم البلد ونسبة المفتوح فيه، ويقارن الرقم بصفر.",
               "It computes Pearson's correlation between country size and open share, then compares the result with zero."],
        ana: ["زي ما تلاقي شركة كبيرة بسياسة مرنة وشركة صغيرة بسياسة متزمتة: الحجم مش هو السبب.",
              "Like finding a big company with a flexible policy and a small one that is rigid: size is not the cause."],
        why: ["لو الحجم مكانش السبب، فالتوقع إن المكتبة هتبقى أكثر انفتاحاً مع الوقت مش مبني على حاجة. الانفتاح بيتحقق بالسياسة.",
              "If size is not the cause, expecting the catalogue to open up over time has nothing behind it. Openness is achieved by policy."] },
  run: function () {
    var big = bigCountries(200000);
    var pairs = big.map(function (c) { return [c.count, ctyOpenPct(c.id)]; });
    var r = pearson(pairs);
    var rl = pearson(big.map(function (c) { return [Math.log10(c.count), ctyOpenPct(c.id)]; }));
    var bigTop = big.slice().sort(function (a, b) { return b.count - a.count; }).slice(0, 5);
    var bigOpen = big.slice().sort(function (a, b) { return ctyOpenPct(b.id) - ctyOpenPct(a.id); }).slice(0, 5);
    var overlap = bigTop.filter(function (c) { return bigOpen.indexOf(c) >= 0; }).length;
    return {
      html: figs([[t("الارتباط (حجم خطي)", "Correlation (linear size)"), fmt(r, 3), "", t("n = " + big.length, "n = " + big.length)],
                  [t("الارتباط (لوغاريتم الحجم)", "Correlation (log size)"), fmt(rl, 3), "", t("مقياس بديل", "alternative scale")],
                  [t("أكبر 5 بلدان بين أكثر 5 انفتاحاً", "Top 5 by size inside top 5 by openness"), String(overlap), t("من 5", "of 5"), t("تداخل", "overlap")]]) +
        tbl([t("أكبر خمسة بالحجم", "Top five by size"), t("مفتوح", "Open")],
          bigTop.map(function (c) { return [ctyName(c.id), pct(ctyOpenPct(c.id), 1)]; })) +
        tbl([t("أكثر خمسة انفتاحاً", "Top five by openness"), t("سجلات", "Records")],
          bigOpen.map(function (c) { return [ctyName(c.id), nfmt(c.count)]; })),
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² · Σ(y−ȳ)²)\n" +
         "r(size, open%)        = " + fmt(r, 4) + "\nr(log10 size, open%)  = " + fmt(rl, 4) + "\nn = " + big.length + " countries above 200,000 records",
      as: t("الارتباط بيقيس اتجاه العلاقة وقوتها، ومش بيثبت سبباً. ارتباط قريب من الصفر معناه إن معرفة حجم البلد مش بتساعدك تتوقع انفتاحه.",
            "A correlation measures the direction and strength of a relationship and proves no cause. A value near zero means knowing a country's size does not help you predict its openness."),
      cn: t("الارتباط " + fmt(r, 3) + " قريب من الصفر، واللوغاريتم " + fmt(rl, 3) + " برضه ضعيف. " + overlap + " بلد فقط من أكبر خمسة موجود في أكثر خمسة انفتاحاً. " +
            "الخلاصة العملية: ماتفترضش إن بلداً كبيراً أكثر انفتاحاً، ولا إن بلداً صغيراً أقل. لازم تفحص كل بلد على حدة، والرقم ده بيقول إن الفحص مش رفاهية.",
            "The correlation is " + fmt(r, 3) + ", close to zero, and on the log scale " + fmt(rl, 3) + ", still weak. Only " + overlap +
            " of the five largest countries is also among the five most open. In practice: do not assume a large country is more open, nor a small one less. Each country must be checked, and this figure shows the check is not optional.")
    };
  }});

ana({ sec: "xec", kw: "الصور والانفتاح image share openness correlation",
  t: ["البلدان اللي عندها صور أكتر مش أكثر انفتاحاً بالضرورة", "Countries with more images are not necessarily more open"],
  s: ["ارتباط بين نصيب الصور في البلد ونسبة المفتوح فيه.",
      "The correlation between the image share in a country and its open share."],
  ex: { what: ["بيحسب نصيب الصور في كل بلد، ويربطه بنسبة المفتوح، ويقارن الارتباط بصفر.",
               "It computes the image share in each country, ties it to the open share, and compares the correlation with zero."],
        ana: ["زي ما تفترض إن المحلات اللي بتبيع حلويات أكتر بتبيع أرخص، وتلاقي مفيش علاقة.",
              "Like assuming shops selling more sweets sell cheaper, and finding no relationship."],
        why: ["لأن «الصور أكثر انفتاحاً» على مستوى المكتبة مش معناه إن البلدان اللي صورها أكتر أكثر انفتاحاً. النتيجتان مش نفس الحاجة.",
              "Because images being more open across the catalogue does not mean image-heavy countries are more open. The two findings are not the same thing."] },
  run: function () {
    var big = bigCountries(200000);
    var r = pearson(big.map(function (c) { return [ctyTypePct(c.id, "IMAGE"), ctyOpenPct(c.id)]; }));
    var imgHeavy = big.slice().sort(function (a, b) { return ctyTypePct(b.id, "IMAGE") - ctyTypePct(a.id, "IMAGE"); }).slice(0, 5);
    var openTop = big.slice().sort(function (a, b) { return ctyOpenPct(b.id) - ctyOpenPct(a.id); }).slice(0, 5);
    return {
      html: figs([[t("الارتباط", "Correlation"), fmt(r, 3), "", t("صور مقابل انفتاح", "images against openness")],
                  [t("عدد البلدان", "Countries"), String(big.length), "", t("أكثر من 200 ألف سجل", "above 200,000 records")],
                  [t("أكثر بلد صوراً", "Most image-heavy"), pct(ctyTypePct(imgHeavy[0].id, "IMAGE"), 1), "", ctyName(imgHeavy[0].id)]]) +
        tbl([t("أكثر خمسة صوراً", "Top five by image share"), t("نصيب الصور", "Image share"), t("مفتوح", "Open")],
          imgHeavy.map(function (c) { return [ctyName(c.id), pct(ctyTypePct(c.id, "IMAGE"), 1), pct(ctyOpenPct(c.id), 1)]; })) +
        tbl([t("أكثر خمسة انفتاحاً", "Top five by openness"), t("مفتوح", "Open"), t("نصيب الصور", "Image share")],
          openTop.map(function (c) { return [ctyName(c.id), pct(ctyOpenPct(c.id), 1), pct(ctyTypePct(c.id, "IMAGE"), 1)]; })),
      f: "r(image_share, open_share) = " + fmt(r, 4) + "   (n = " + big.length + ")\nimage_share = IMAGE ÷ records × 100",
      as: t("الارتباط بين نسبتين محسوبتين من نفس المجموع، فمش مستقل تماماً. القيمة الضعيفة بتقول إن الاتجاه مش موجود، ومش بتقول إن فيه سبب.",
            "The correlation is between two shares computed from the same total, so they are not fully independent. The weak value says the relationship is absent; it does not say there is a cause."),
      cn: t("الارتباط " + fmt(r, 3) + " ضعيف. الصور مفتوحة أكتر على مستوى المكتبة (" + pct(typeOpenPct("IMAGE"), 1) + " مقابل " + pct(typeOpenPct("TEXT"), 1) + " للنصوص)، لكن ده مش بينتقل لمستوى البلدان: " +
            "أكثر خمسة صوراً وأكثر خمسة انفتاحاً قائمتان مختلفتان. يعني الخاصية بتاعة النوع مش بتحدد سلوك البلد.",
            "The correlation is " + fmt(r, 3) + ", weak. Images are more open across the catalogue (" + pct(typeOpenPct("IMAGE"), 1) + " against " + pct(typeOpenPct("TEXT"), 1) + " for texts), but that does not carry over to countries: " +
            "the five most image-heavy and the five most open are different lists. A property of the type does not determine a country's behaviour.")
    };
  }});

ana({ sec: "xec", kw: "تخصص البلدان تنوع entropy تشكيلة نوع واحد",
  t: ["التخصص: بلدان مكتبتها نوع واحد تقريباً", "Specialisation: countries that are almost one type"],
  s: ["إنتروبيا تشكيلة الأنواع في كل بلد: رقم صغير يعني بلد مركز في نوع، ورقم كبير يعني تشكيلة متنوعة.",
      "The entropy of each country's type mix: a small number means a country focused on one type, a large one means a varied mix."],
  ex: { what: ["بيحسب إنتروبيا شانون على أنصبة الأنواع الخمسة في كل بلد، ويقارنها بالحد الأقصى للتنوع.",
               "It computes Shannon entropy over the five type shares in each country and compares it with the maximum possible variety."],
        ana: ["زي ما تختبر محل بيبيع نوع واحد بس مقابل سوبر ماركت: الأول مش أصغر بالضرورة، لكنه أضيق.",
              "Like comparing a single-product shop with a supermarket: the first is not necessarily smaller, just narrower."],
        why: ["لأن بلداً مركز في نوع واحد بيختلف تماماً في القيمة عن بلد متنوع، حتى لو نفس عدد السجلات. الحجم لوحده مش كافي.",
              "Because a country focused on one type is a completely different asset from a varied one at the same size. Volume alone is not enough."] },
  run: function () {
    var big = bigCountries(200000).map(function (c) {
      return { id: c.id, n: c.count, e: ctyEnt(c.id), d: dominantType(c.id) };
    }).sort(function (a, b) { return a.e - b.e; });
    var mx = entMax(5);
    var narrow = big.filter(function (x) { return x.d.count / x.n >= 0.9; });
    return {
      html: figs([[t("الحد الأقصى للتنوع", "Maximum variety"), fmt(mx, 2), "", t("ln(5)", "ln(5)")],
                  [t("الأضيق", "Narrowest"), fmt(big[0].e, 2), "", ctyName(big[0].id) + " · " + typeName(big[0].d.label) + " " + pct(share(big[0].d.count, big[0].n), 1)],
                  [t("الأوسع", "Broadest"), fmt(big[big.length - 1].e, 2), "", ctyName(big[big.length - 1].id)],
                  [t("بلدان 90%+ نوع واحد", "Countries 90%+ one type"), String(narrow.length), t("من " + big.length, "of " + big.length), t("تخصص شبه كامل", "near-total focus")]]) +
        tbl([t("البلد", "Country"), t("إنتروبيا", "Entropy"), t("النوع الغالب", "Dominant type"), t("نصيبه", "Its share")],
          big.slice(0, 6).concat(big.slice(-3)).map(function (x) {
            return [ctyName(x.id), fmt(x.e, 2), typeName(x.d.label), pct(share(x.d.count, x.n), 1)];
          })),
      f: "H = −Σ (n_i ÷ N) · ln(n_i ÷ N)\nmax = ln(5) = " + fmt(mx, 4) + "\nnarrowest = " + ctyName(big[0].id) + " " + fmt(big[0].e, 3) + "\nbroadest  = " + ctyName(big[big.length - 1].id) + " " + fmt(big[big.length - 1].e, 3),
      as: t("الإنتروبيا بتقيس التوزيع مش الحجم، فبلد صغير جداً ممكن يطلع رقم عالي. عشان كده الحساب على البلدان اللي فوق 200 ألف سجل بس.",
            "Entropy measures distribution, not volume, so a very small country can score high. That is why the calculation covers only countries above 200,000 records."),
      cn: t("المدى من " + fmt(big[0].e, 2) + " في " + ctyName(big[0].id) + " لـ" + fmt(big[big.length - 1].e, 2) + " في " + ctyName(big[big.length - 1].id) +
            "، والحد الأقصى " + fmt(mx, 2) + ". " + narrow.length + " بلداً من " + big.length + " عندها 90% أو أكتر من نوع واحد. " +
            "يعني «المكتبة» مش مخزن متجانس: هي 24 مخزن مختلف، وبعضها مكتبة صور أو مكتبة نصوص بالكامل.",
            "The range runs from " + fmt(big[0].e, 2) + " in " + ctyName(big[0].id) + " to " + fmt(big[big.length - 1].e, 2) + " in " + ctyName(big[big.length - 1].id) +
            ", against a maximum of " + fmt(mx, 2) + ". " + narrow.length + " of the " + big.length + " countries are 90% or more a single type. " +
            "So the catalogue is not one homogeneous store: it is 24 different stores, some of them entirely a picture library or a text library.")
    };
  }});

ana({ sec: "xec", kw: "النوع الغالب لكل بلد dominant type map خريطة",
  t: ["النوع الغالب في كل بلد: الصور أم النصوص", "The dominant type in each country: images or texts"],
  s: ["عدد البلدان اللي نوعها الغالب صور، وعدد اللي نوعها الغالب نصوص، والباقي.",
      "How many countries are dominated by images, how many by texts, and the rest."],
  ex: { what: ["لكل بلد، بيحدد النوع اللي له أكبر عدد سجلات، ويعد البلدان حسب النوع الغالب.",
               "For each country it finds the type with the most records, then counts countries by that dominant type."],
        ana: ["زي ما تقسّم مكتبات مدينة لنوعين: مكتبات صور ومكتبات أوراق، والتصنيف بيقول لك إيه اللي متاح فعلاً في كل مكان.",
              "Like sorting a city's libraries into two kinds, picture libraries and paper libraries: the split tells you what is actually available where."],
        why: ["لأن احتياجك من المكتبة بيحدد البلدان المفيدة لك، ومش كل البلدان مفيدة لنفس النوع.",
              "Because what you need from the catalogue decides which countries are useful to you, and not every country is useful for the same type."] },
  run: function () {
    var all = CTYS.map(function (c) { return { id: c.id, n: c.count, d: dominantType(c.id) }; });
    var counts = {};
    all.forEach(function (x) { counts[x.d.label] = (counts[x.d.label] || 0) + 1; });
    var order = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    var imgC = all.filter(function (x) { return x.d.label === "IMAGE"; });
    var txtC = all.filter(function (x) { return x.d.label === "TEXT"; });
    var other = all.filter(function (x) { return x.d.label !== "IMAGE" && x.d.label !== "TEXT"; });
    return {
      html: figs([[t("بلدان غالبة الصور", "Image-dominated countries"), String(imgC.length), t("من " + all.length, "of " + all.length), t("أكبر نصيب صور", "largest image share")],
                  [t("بلدان غالبة النصوص", "Text-dominated countries"), String(txtC.length), t("من " + all.length, "of " + all.length), t("أكبر نصيب نصوص", "largest text share")],
                  [t("أنواع أخرى غالبة", "Other dominant types"), String(other.length), "", other.length ? typeName(other[0].d.label) : "—"],
                  [t("حجم البلدان الغالبة صوراً", "Records in image countries"), pct(share(sum(imgC, function (x) { return x.n; }), TOTAL), 1), "", nfmt(sum(imgC, function (x) { return x.n; })) + t(" سجل", " records")]]) +
        tbl([t("النوع الغالب", "Dominant type"), t("عدد البلدان", "Countries"), t("سجلاتها", "Their records")],
          order.map(function (ty) {
            var l = all.filter(function (x) { return x.d.label === ty; });
            return [typeName(ty), String(l.length), nfmt(sum(l, function (x) { return x.n; }))];
          })),
      f: "dominant(country) = argmax over the five types\n" +
         "image countries = " + imgC.length + " (" + pct(share(sum(imgC, function (x) { return x.n; }), TOTAL), 1) + " of records)\n" +
         "text countries  = " + txtC.length + " (" + pct(share(sum(txtC, function (x) { return x.n; }), TOTAL), 1) + " of records)",
      as: t("الحساب بيستخدم كل الـ47 بلداً، بما فيها الصغيرة. النوع الغالب في بلد صغير جداً ممكن يكون نتيجة عشرات السجلات، فالعدد بيوصف الشكل ومش بيقيس الأهمية.",
            "The calculation uses all 47 countries, small ones included. The dominant type in a very small country can rest on dozens of records, so the count describes shape rather than importance."),
      cn: t(imgC.length + " بلداً غالبة الصور و" + txtC.length + " غالبة النصوص من " + all.length + ". البلدان الغالبة صوراً بتحمل " +
            pct(share(sum(imgC, function (x) { return x.n; }), TOTAL), 1) + " من المكتبة، والغالبة نصوصاً " + pct(share(sum(txtC, function (x) { return x.n; }), TOTAL), 1) +
            ". يعني نص المكتبة في شكله الرقمي مش زي نصها التاني، وأي معالجة واحدة للاتنين هتكون غلط على واحد منهم.",
            imgC.length + " countries are image-dominated and " + txtC.length + " text-dominated out of " + all.length + ". The image countries hold " +
            pct(share(sum(imgC, function (x) { return x.n; }), TOTAL), 1) + " of the catalogue and the text countries " + pct(share(sum(txtC, function (x) { return x.n; }), TOTAL), 1) +
            ". Half the catalogue is digitally unlike the other half, and one processing approach for both will be wrong for one of them.")
    };
  }});

ana({ sec: "xec", kw: "طريقتان للإغلاق restricted permission ممنوع تصريح",
  t: ["فيه طريقتين للإغلاق: محفوظ الحقوق وتصريح مطلوب", "There are two ways to be closed: in copyright and permission required"],
  s: ["البلدان اللي أغلب سجلاتها محفوظة الحقوق مقابل اللي أغلبها محتاجة تصريح، والفرق بينهم عملياً.",
      "Countries mostly in copyright against countries mostly needing permission, and the practical difference between them."],
  ex: { what: ["بيقسم البلدان لثلاث مجموعات حسب أكبر حالة إعادة استخدام فيها: مفتوح، محفوظ الحقوق، أو تصريح مطلوب.",
               "It splits countries into three groups by their largest reusability state: open, in copyright, or permission required."],
        ana: ["زي ما تفرّق بين محل مقفول لأن البضاعة ممنوعة ومحل مقفول لأن البضاعة تحتاج إذن: الاتنين مقفولين، والطريق مختلف.",
              "Like telling a shop shut because the goods are forbidden from one shut because the goods need permission: both are shut, the route differs."],
        why: ["لأن «محتاج تصريح» باب مفتوح للتفاوض، و«محفوظ الحقوق» باب مختلف. التعامل مع الاتنين كأنهم حاجة واحدة بيضيع فرص.",
              "Because permission required is a door open to negotiation while in copyright is a different door. Treating them as one thing loses opportunities."] },
  run: function () {
    var big = bigCountries(200000).map(function (c) {
      var o = ctyOpenPct(c.id), r = ctyRestrPct(c.id), p = ctyPermPct(c.id);
      var top = o >= r && o >= p ? "open" : (r >= p ? "restricted" : "permission");
      return { id: c.id, n: c.count, o: o, r: r, p: p, top: top };
    });
    var grp = { open: [], restricted: [], permission: [] };
    big.forEach(function (x) { grp[x.top].push(x); });
    var permTop = big.slice().sort(function (a, b) { return b.p - a.p; }).slice(0, 6);
    return {
      html: figs([[t("بلدان غالبة الانفتاح", "Mostly open"), String(grp.open.length), t("من " + big.length, "of " + big.length), t("أغلب سجلاتها مفتوحة", "most records open")],
                  [t("بلدان غالبة محفوظ الحقوق", "Mostly in copyright"), String(grp.restricted.length), t("من " + big.length, "of " + big.length), t("أغلب سجلاتها مقيدة", "most records restricted")],
                  [t("بلدان غالبة التصريح", "Mostly permission"), String(grp.permission.length), t("من " + big.length, "of " + big.length), t("باب للتفاوض", "a door to negotiate")]]) +
        tbl([t("البلد", "Country"), t("مفتوح", "Open"), t("محفوظ الحقوق", "Restricted"), t("تصريح", "Permission")],
          permTop.map(function (x) { return [ctyName(x.id), pct(x.o, 1), pct(x.r, 1), pct(x.p, 1)]; })),
      f: "for each country: open% + restricted% + permission% = 100\nlargest of the three sets the group\n" +
         "open-majority = " + grp.open.length + ", restricted-majority = " + grp.restricted.length + ", permission-majority = " + grp.permission.length,
      as: t("التصنيف بيعتمد على أكبر نسبة من التلاتة في كل بلد، ومش على متوسط المكتبة. بلد ممكن يكون فيه نسبة تصريح 45% وساعتها مش في المجموعة دي.",
            "The grouping takes each country's largest of the three shares, not the catalogue average. A country with 45% permission is therefore not in that group."),
      cn: t("من " + big.length + " بلداً كبيراً، " + grp.open.length + " أغلبها مفتوح، " + grp.restricted.length + " أغلبها محفوظ الحقوق، و" + grp.permission.length +
            " أغلبها محتاج تصريح. الفرق مهم: البلدان في المجموعة التالتة عندها مادة يمكن فتحها بمكالمة، والمجموعة التانية محتاجة طريق مختلف تماماً.",
            "Of the " + big.length + " large countries, " + grp.open.length + " are mostly open, " + grp.restricted.length + " mostly in copyright and " + grp.permission.length +
            " mostly permission-only. The difference matters: the third group holds material that a phone call can open, the second needs an entirely different route.")
    };
  }});

ana({ sec: "xec", kw: "أكبر عشرة بالحجم ترتيب الانفتاح rank inversion",
  t: ["أكبر عشرة بلدان: فين ترتيبهم في الانفتاح؟", "The ten largest countries: where do they rank on openness?"],
  s: ["ترتيب كل بلد من العشرة الكبار في الحجم مقابل ترتيبه في نسبة الانفتاح بين الـ24.",
      "Each of the ten largest countries ranked by size against its rank on open share among the 24."],
  ex: { what: ["بيرتب البلدان الكبيرة بالحجم مرة، وبالانفتاح مرة، ويقارن الترتيبين لكل بلد من العشرة الكبار.",
               "It ranks the large countries once by size and once by openness, then compares the two ranks for the ten biggest."],
        ana: ["زي ما تشوف أول عشرة في المدرسة مش أول عشرة في الحضور: القائمتين مختلفتين والفرق بيقول حاجة.",
              "Like seeing the top ten in a class are not the top ten in attendance: the lists differ and the gap says something."],
        why: ["عشان ماتستخدمش قائمة واحدة للاتنين: البلد اللي بيوفر الحجم مش هو اللي بيوفر الحرية.",
              "So you do not use one list for both: the country that provides volume is not the one that provides freedom."] },
  run: function () {
    var big = bigCountries(200000);
    var bySize = big.slice().sort(function (a, b) { return b.count - a.count; });
    var byOpen = big.slice().sort(function (a, b) { return ctyOpenPct(b.id) - ctyOpenPct(a.id); });
    var rows = bySize.slice(0, 10).map(function (c) {
      var rSize = bySize.indexOf(c) + 1, rOpen = byOpen.indexOf(c) + 1;
      return [ctyName(c.id), String(rSize), String(rOpen), (rOpen - rSize > 0 ? "+" : "") + String(rOpen - rSize)];
    });
    var gaps = bySize.slice(0, 10).map(function (c) { return byOpen.indexOf(c) + 1 - (bySize.indexOf(c) + 1); });
    var worst = bySize.slice(0, 10)[gaps.indexOf(Math.max.apply(null, gaps))];
    var best = bySize.slice(0, 10)[gaps.indexOf(Math.min.apply(null, gaps))];
    return {
      html: figs([[t("أكبر هبوط", "Biggest fall"), ctyName(worst.id), "", String(Math.max.apply(null, gaps)) + t(" مرتبة", " places")],
                  [t("أكبر صعود", "Biggest rise"), ctyName(best.id), "", String(Math.min.apply(null, gaps)) + t(" مرتبة", " places")],
                  [t("تداخل القائمتين", "Overlap of the two lists"), String(bySize.slice(0, 10).filter(function (c) { return byOpen.slice(0, 10).indexOf(c) >= 0; }).length), t("من 10", "of 10"), t("في القائمتين", "in both lists")]]) +
        tbl([t("البلد", "Country"), t("ترتيب الحجم", "Size rank"), t("ترتيب الانفتاح", "Openness rank"), t("الفرق", "Difference")], rows) +
        cap(t("الفرق الموجب معناه البلد أفضل في الانفتاح من موقعه في الحجم، والسالب معناه العكس.",
              "A positive difference means the country ranks better on openness than on size; a negative one means the opposite.")),
      f: "difference = rank_openness − rank_size\nlargest fall   = " + ctyName(worst.id) + " (" + Math.max.apply(null, gaps) + ")\n" +
         "largest rise   = " + ctyName(best.id) + " (" + Math.min.apply(null, gaps) + ")",
      as: t("الترتيب على 24 بلداً فقط، وهم اللي فوق 200 ألف سجل. بلد صغير جداً ممكن يكون أعلى في الانفتاح لكنه مش في المقارنة.",
            "The ranking covers only the 24 countries above 200,000 records. A very small country may be more open but is not in the comparison."),
      cn: t("أكبر عشرة بلدان في الحجم فيهم " + gaps.filter(function (g) { return g > 0; }).length + " بلداً أفضل في الانفتاح من ترتيب حجمه، و" +
            gaps.filter(function (g) { return g < 0; }).length + " أسوأ. أكبر هبوط لـ" + ctyName(worst.id) + " وأكبر صعود لـ" + ctyName(best.id) +
            ". يعني ترتيب الحجم مش مؤشر على ترتيب الحرية، والاختيار بين الاتنين لازم يكون واعياً.",
            "Among the ten largest countries, " + gaps.filter(function (g) { return g > 0; }).length + " rank better on openness than on size and " +
            gaps.filter(function (g) { return g < 0; }).length + " rank worse. The biggest fall is " + ctyName(worst.id) + " and the biggest rise " + ctyName(best.id) +
            ". Size rank is therefore no guide to freedom rank, and choosing between them has to be deliberate.")
    };
  }});

ana({ sec: "xec", kw: "بلدان شبه مفتوحة نصية bulgaria romania text",
  t: ["البلد شبه المفتوح: 99.7% مفتوح ومصنوع من نصوص", "The nearly open country: 99.7% open and made of texts"],
  s: ["البلدان الثلاثة الأعلى انفتاحاً: مين هما وإيه اللي مصنوعين منه.",
      "The three most open countries: which they are and what they are made of."],
  ex: { what: ["بيرتب البلدان بالانفتاح وياخد الثلاثة الأولى، ويعرض تشكيلتهم وحجمهم عشان تعرف طبيعة البلد ده.",
               "It ranks countries by openness, takes the top three, and shows their type mix and size so you know what kind of country this is."],
        ana: ["زي ما تلاقي مكتبة صغيرة كل كتبها مفتوحة: الانفتاح سهل لما المجموعة حديثة وصاحبها واحد.",
              "Like finding a small library with every book open: openness is easy when the collection is recent and has one owner."],
        why: ["لأن أعلى نسبة انفتاح ممكن تيجي من بلد صغير بمجموعة واحدة، وماتعممهاش على المكتبة كلها.",
              "Because the highest open share may come from one small country with one collection, and must not be generalised to the whole catalogue."] },
  run: function () {
    var big = bigCountries(200000).slice().sort(function (a, b) { return ctyOpenPct(b.id) - ctyOpenPct(a.id); }).slice(0, 3);
    var rows = big.map(function (c) {
      return [ctyName(c.id), nfmt(c.count), pct(ctyOpenPct(c.id), 1), pct(ctyTypePct(c.id, "TEXT"), 1), pct(ctyTypePct(c.id, "IMAGE"), 1), pct(ctyTypePct(c.id, "SOUND"), 1)];
    });
    var top = big[0];
    return {
      html: figs([[t("الأعلى: " + ctyName(top.id), "Highest: " + top.id), pct(ctyOpenPct(top.id), 1), "", nfmt(top.count) + t(" سجل", " records")],
                  [t("نصيب النصوص فيه", "Its text share"), pct(ctyTypePct(top.id, "TEXT"), 1), "", t("من سجلاته", "of its records")],
                  [t("الثاني والثالث", "Second and third"), pct(ctyOpenPct(big[1].id), 1) + " · " + pct(ctyOpenPct(big[2].id), 1), "", ctyName(big[1].id) + " · " + ctyName(big[2].id)]]) +
        tbl([t("البلد", "Country"), t("سجلات", "Records"), t("مفتوح", "Open"), t("نصوص", "Texts"), t("صور", "Images"), t("صوت", "Sound")], rows),
      f: "open_share(" + ctyName(top.id) + ") = " + nfmt(ctyOpenN(top.id)) + " ÷ " + nfmt(top.count) + " = " + pct(ctyOpenPct(top.id), 2) + "\n" +
         "text share = " + pct(ctyTypePct(top.id, "TEXT"), 2) + "  ·  image share = " + pct(ctyTypePct(top.id, "IMAGE"), 2),
      as: t("الثلاثة مختارين من البلدان فوق 200 ألف سجل. بلدان أصغر ممكن تكون أعلى في النسبة لكن مش في المقارنة، والمقارنة مش تقييم لجودة المجموعة.",
            "The three are drawn from countries above 200,000 records. Smaller countries may score higher but are not compared, and the comparison is no judgement of collection quality."),
      cn: t("أعلى ثلاث بلدان انفتاحاً مصنوعة أساساً من نصوص: " + pct(ctyTypePct(top.id, "TEXT"), 1) + " من سجلات " + ctyName(top.id) +
            ". ده مش مصادفة: النصوص الحديثة والمجموعات المؤسسية الواحدة بتبقى مفتوحة أكتر، فالانفتاح العالي هنا نتيجة تشكيلة، ومش دليل على سياسة أفضل بالضرورة.",
            "The three most open countries are mostly made of texts: " + pct(ctyTypePct(top.id, "TEXT"), 1) + " of " + ctyName(top.id) +
            "'s records. That is not a coincidence: modern texts and single-institution collections tend to be more open, so the high share here follows from the mix rather than proving a better policy.")
    };
  }});
