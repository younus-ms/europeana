/* ============================================================================
   Section 9 — language (78–83)
   ========================================================================== */
sec("lang", "اللغة", "Language");

ana({ sec: "lang", kw: "انجليزي لغة نصف المكتبة languages three",
  t: ["ثلاث لغات بتغطي نصف المكتبة", "Three languages cover half the catalogue"],
  s: ["ترتيب لغات الوصف تنازلياً لحد 50% من السجلات، ونصيب الإنجليزية.",
      "Description languages in descending order until 50% of records, and English's share."],
  ex: { what: ["بيرتب لغات الوصف حسب عدد السجلات ويجمع لحد ما يعدّي النصف، ويطلع اللغة الأولى ونصيبها.",
               "It sorts description languages by record count, adds until the total passes half, and reports the top language and its share."],
        ana: ["زي ما تلاقي مكتبة عالمية كل فهارسها بالإنجليزي: المحتوى متنوع، والوصف مش متنوع بنفس القدر.",
              "Like a world library whose whole card index is in English: the content is varied, the description is not equally so."],
        why: ["لأن البحث باللغة العربية أو غيرها هيرجع جزءاً أصغر بكتير من المكتبة، وده بيحدد تجربة أي مستخدم غير إنجليزي.",
              "Because searching in Arabic or another language returns a much smaller part of the catalogue, which shapes any non-English user's experience."] },
  run: function () {
    var run = 0, k = 0, rows = [];
    for (var i = 0; i < LANGS.length; i++) {
      run += LANGS[i].count; k++;
      if (k <= 8) rows.push([langName(LANGS[i].id), nfmt(LANGS[i].count), pct(share(LANGS[i].count, TOTAL), 1), pct(share(run, TOTAL), 1)]);
      if (run >= TOTAL / 2) break;
    }
    var en = LANGS[0];
    return {
      html: figs([[t("أكبر لغة", "Largest language"), pct(share(en.count, TOTAL), 1), "", langName(en.id) + " · " + nfmt(en.count)],
                  [t("لغات لبلوغ النصف", "Languages to reach half"), String(k), t("من " + LANGS.length, "of " + LANGS.length), pct(share(run, TOTAL), 1) + t(" متراكم", " cumulative")],
                  [t("عدد اللغات", "Languages"), String(LANGS.length), "", t("في حقل اللغة", "in the language field")]]) +
        tbl([t("اللغة", "Language"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue"), t("متراكم", "Cumulative")], rows),
      f: "cumulative_k = Σ records_1..k ≥ total ÷ 2 = " + nfmt(TOTAL / 2) + "\nk = " + k + " at " + pct(share(run, TOTAL), 2) + "\n" +
         "share(" + en.id + ") = " + nfmt(en.count) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(en.count, TOTAL), 2),
      as: t("حقل اللغة بيوصف لغة البيانات الوصفية، ومش لغة الشيء نفسه. سجل بالعربية موصوف بالإنجليزية بيتحسب إنجليزي هنا.",
            "The language field describes the metadata's language, not the object's. A record in Arabic described in English counts as English here."),
      cn: t("أكبر لغة هي " + langName(en.id) + " بنسبة " + pct(share(en.count, TOTAL), 1) + "، و" + k + " لغات فقط بتغطي " + pct(share(run, TOTAL), 1) +
            " من المكتبة. باقي " + (LANGS.length - k) + " لغة بتتقاسم الباقي. عملياً: البحث بلغة غير الإنجليزية بيشتغل على جزء صغير، والرقم ده مش عيب في المكتبة لكنه واقع لازم يُحسب في أي واجهة.",
            "The largest language is " + langName(en.id) + " at " + pct(share(en.count, TOTAL), 1) + ", and only " + k + " languages cover " + pct(share(run, TOTAL), 1) +
            " of the catalogue. The other " + (LANGS.length - k) + " share the rest. In practice: searching in a language other than English works on a small slice, which is not a defect of the catalogue but a fact any interface must budget for.")
    };
  }});

ana({ sec: "lang", kw: "تنوع اللغات انتروبيا diversity entropy",
  t: ["تنوع اللغات: 67% من أقصى تنوع ممكن", "Language variety: 67% of the maximum possible"],
  s: ["إنتروبيا توزيع اللغات مقابل الحد الأقصى لو كانت اللغات الـ39 متساوية.",
      "The entropy of the language distribution against the maximum if all 39 languages were equal."],
  ex: { what: ["بيحسب إنتروبيا شانون على توزيع اللغات، ويقارنها بـln(39) اللي هو أقصى قيمة ممكنة.",
               "It computes Shannon entropy over the language distribution and compares it with ln(39), the highest value possible."],
        ana: ["زي ما تقيس إذا كانت حفلة فيها 39 جنسية فعلاً ولا 39 اسم وجنسية واحدة مسيطرة.",
              "Like checking whether a party really has 39 nationalities or 39 names and one dominant one."],
        why: ["عشان ماتخلطش بين عدد اللغات الموجودة ومدى تنوعها. العدد لوحده مش تنوع.",
              "So you do not confuse how many languages exist with how varied they are. A count is not variety."] },
  run: function () {
    var v = LANGS.map(function (x) { return x.count; });
    var h = entOf(v), mx = entMax(v.length), ratio = h / mx;
    return {
      html: figs([[t("الإنتروبيا", "Entropy"), fmt(h, 3), "", t("بت (nat) طبيعية", "natural units")],
                  [t("الحد الأقصى", "Maximum"), fmt(mx, 3), "", "ln(" + v.length + ")"],
                  [t("النسبة من الأقصى", "Share of maximum"), pct(ratio * 100, 1), "", t("لو كل اللغات متساوية = 100%", "100% if every language were equal")],
                  [t("اللغات", "Languages"), String(v.length), "", t("بقيم مختلفة في الحقل", "distinct values in the field")]]),
      f: "H = −Σ p_i · ln(p_i) = " + fmt(h, 4) + "\nH_max = ln(" + v.length + ") = " + fmt(mx, 4) + "\nH ÷ H_max = " + fmt(ratio, 4),
      as: t("الإنتروبيا محسوبة على الحقل كما هو، وبتحسب كل قيمة على حدة، فالسجلات متعددة اللغات (mul) بتحسب كقيمة واحدة مش كمجموع لغاتها.",
            "Entropy is computed on the field as it stands, value by value, so multilingual records (mul) count as one value rather than as the sum of their languages."),
      cn: t("النسبة " + pct(ratio * 100, 1) + " من الحد الأقصى تعني تنوعاً حقيقياً لكن مش كاملاً: " + v.length + " لغة موجودة، والتوزيع بينها غير متساوٍ بدرجة كبيرة. " +
            "لو التوزيع كان متساوياً، كل لغة كانت هتاخد " + pct(100 / v.length, 1) + "، وأكبر لغة فعلياً بتاخد " + pct(share(v[0], TOTAL), 1) + ".",
            "At " + pct(ratio * 100, 1) + " of the maximum the variety is real but incomplete: " + v.length + " languages are present and their distribution is far from equal. " +
            "Under an even spread each language would hold " + pct(100 / v.length, 1) + "; the largest actually holds " + pct(share(v[0], TOTAL), 1) + ".")
    };
  }});

ana({ sec: "lang", kw: "متعدد اللغات mul multilingual records",
  t: ["سجل من كل ستة موصوف بأكثر من لغة", "One record in six is described in more than one language"],
  s: ["نصيب السجلات متعددة اللغات (mul) مقابل أكبر اللغات المفردة.",
      "The share of multilingual records (mul) against the largest single languages."],
  ex: { what: ["بيطلع قيمة mul من حقل اللغة ويقارنها بأكبر اللغات المفردة، ويوضح ترتيبها.",
               "It pulls the mul value from the language field, compares it with the largest single languages, and states its rank."],
        ana: ["زي ما تلاقي وصف لوحة مكتوب بأربع لغات مرة واحدة: مش لغة واحدة، وسجل واحد.",
              "Like a painting's label written in four languages at once: not one language, and still one record."],
        why: ["لأن mul مش لغة، ولازم تتعامل معاها كحالة مستقلة في أي بحث أو تصنيف لغوي.",
              "Because mul is not a language and must be handled as its own case in any search or language classification."] },
  run: function () {
    var mul = 0, rank = 0;
    LANGS.forEach(function (x, i) { if (x.id === "mul") { mul = x.count; rank = i + 1; } });
    var en = LANGS[0];
    var singles = LANGS.filter(function (x) { return x.id !== "mul"; });
    return {
      html: figs([[t("سجلات mul", "mul records"), nfmt(mul), "", pct(share(mul, TOTAL), 1) + t(" من المكتبة", " of the catalogue")],
                  [t("ترتيبها", "Its rank"), "#" + rank, t("من " + LANGS.length, "of " + LANGS.length), t("بين قيم الحقل", "among the field's values")],
                  [t("أكبر لغة مفردة", "Largest single language"), pct(share(en.count, TOTAL), 1), "", langName(en.id)],
                  [t("النسبة بينهم", "Ratio"), fmt(share(en.count, TOTAL) / share(mul, TOTAL), 2), "", t("أكبر مفردة ÷ mul", "largest single ÷ mul")]]),
      f: "share(mul) = " + nfmt(mul) + " ÷ " + nfmt(TOTAL) + " × 100 = " + pct(share(mul, TOTAL), 2) + "\n" +
         "single-language records = " + nfmt(TOTAL - mul) + "  (" + pct(share(TOTAL - mul, TOTAL), 2) + ")",
      as: t("mul قيمة واحدة في الحقل، ومش معروف منها أي لغات بالتحديد. الحساب بيعاملها كحالة مستقلة، ومش بيوزّعها على اللغات المفردة.",
            "mul is a single value in the field and does not say which languages it covers. The calculation treats it as its own case and does not spread it across the single languages."),
      cn: t("السجلات متعددة اللغات " + nfmt(mul) + " (" + pct(share(mul, TOTAL), 1) + ")، وهي أكبر من كل لغة مفردة بعد الإنجليزية والألمانية. " +
            "معنى ده إن نص المكتبة تقريباً موصوف بلغة واحدة، وسُدسها موصوف بأكثر من لغة، والتحليل اللغوي اللي بيفترض لغة واحدة لكل سجل بيغلط في السدس ده.",
            "Multilingual records number " + nfmt(mul) + " (" + pct(share(mul, TOTAL), 1) + "), larger than every single language except English and German. " +
            "So about half the catalogue is described in one language and a sixth in more than one, and any language analysis that assumes one language per record is wrong for that sixth.")
    };
  }});

ana({ sec: "lang", kw: "اللغات داخل الأنواع languages per type",
  t: ["الأنواع الموصوفة بأقل لغات: الصوت والمجسّمات", "The types described in the fewest languages: sound and 3D"],
  s: ["عدد اللغات المختلفة داخل كل نوع، ونصيب أكبر لغة في كل نوع.",
      "The number of distinct languages inside each type, and the largest language's share in each."],
  ex: { what: ["لكل نوع، بيعد اللغات المختلفة في حقل اللغة ويطلع أكتر لغة مسيطرة ونصيبها.",
               "For each type it counts the distinct languages in the language field and reports the dominant language and its share."],
        ana: ["زي ما تلاقي قسم الأغاني في مكتبة كل بطاقاته بلغة واحدة: القسم أصغر، ووصفه أضيق كمان.",
              "Like a music section whose cards are all in one language: the section is smaller and its description is narrower too."],
        why: ["لأن ضيق الوصف اللغوي في نوع معين بيخلي البحث به لغات تانية شبه مستحيل فيه، حتى لو المادة نفسها موجودة.",
              "Because narrow language coverage in a type makes searching it in other languages nearly impossible, even when the material is there."] },
  run: function () {
    var list = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) {
      var ls = (TD[ty] && TD[ty].languages) || [];
      var tot = sum(ls, function (x) { return x.count; });
      return { ty: ty, n: ls.length, top: ls[0] || { label: "—", count: 0 }, s: ls[0] ? share(ls[0].count, tot) : null };
    }).sort(function (a, b) { return a.n - b.n; });
    return {
      html: figs([[t("أقل نوع لغات", "Fewest languages"), String(list[0].n), "", typeName(list[0].ty)],
                  [t("أكثر نوع لغات", "Most languages"), String(list[list.length - 1].n), "", typeName(list[list.length - 1].ty)],
                  [t("الفرق", "Gap"), String(list[list.length - 1].n - list[0].n), t("لغة", "languages"), t("بين الطرفين", "between the two ends")]]) +
        tbl([t("النوع", "Type"), t("عدد اللغات", "Languages"), t("أكبر لغة", "Largest language"), t("نصيبها", "Its share")],
        list.map(function (x) { return [typeName(x.ty), String(x.n), langName(x.top.label), pct(x.s, 1)]; })),
      f: "languages(type) = distinct values of the language facet inside the type\n" +
         list.map(function (x) { return x.ty + ": " + x.n + " languages, largest " + x.top.label + " " + pct(x.s, 2); }).join("\n"),
      as: t("عدد اللغات هنا هو عدد القيم اللي رجعها facet اللغة، وهو مقتطع عند 50 قيمة كأقصى. الأنواع الكبيرة زي النصوص ممكن تكون فيها لغات أكتر مش ظاهرة.",
            "The count is the number of values the language facet returned, which is capped at 50 values. Large types such as texts may hold more languages than are visible."),
      cn: t("النوع الأقل لغات هو " + typeName(list[0].ty) + " بـ" + list[0].n + " لغة، والأكتر " + typeName(list[list.length - 1].ty) + " بـ" + list[list.length - 1].n +
            ". الفرق " + (list[list.length - 1].n - list[0].n) + " لغة. يعني البحث اللغوي مش بنفس القوة في كل الأنواع، والقرار على نوع معين لازم يحسب ده.",
            "The type with the fewest languages is " + typeName(list[0].ty) + " at " + list[0].n + ", the most is " + typeName(list[list.length - 1].ty) + " at " + list[list.length - 1].n +
            ", a difference of " + (list[list.length - 1].n - list[0].n) + ". Language search is therefore not equally strong in every type, and a decision about one type has to allow for that.")
    };
  }});

ana({ sec: "lang", kw: "لغات سجلات مصر egypt languages dutch",
  t: ["سجلات مصر موصوفة بـ21 لغة، والهولندية تالتة", "Egypt's records are described in 21 languages, with Dutch third"],
  s: ["توزيع لغات الوصف في سجلات مصر، ومقارنته بتوزيع المكتبة كلها.",
      "The language distribution of Egypt's records compared with the catalogue's."],
  ex: { what: ["بياخد لغات سجلات مصر من بحث المكان، ويرتبها، ويقارن نصيب أكبر لغة فيها بنصيبها في المكتبة.",
               "It takes the languages of Egypt's records from the place search, ranks them, and compares the top language's share with its share of the catalogue."],
        ana: ["زي ما تلاقي ملف عن بلد مكتوب بلغة المستعمر القديم أكتر من لغته: الوصف بيحكي عن اللي كتبه، مش عن اللي بيتكلم.",
              "Like a file about a country written mostly in a former colonial language: the description tells you about the writer, not the speaker."],
        why: ["لأن صاحب المادة هو اللي بيحدد لغتها، والسجلات دي محفوظة في مؤسسات أوروبية، فاللغة بتعكس المؤسسة مش الموضوع.",
              "Because the holder decides the language, and these records sit in European institutions, so the language reflects the institution, not the subject."] },
  run: function () {
    var eg = SUB.Egypt, ls = eg.languages || [];
    var tot = sum(ls, function (x) { return x.count; });
    var rows = ls.slice(0, 6).map(function (x) { return [langName(x.label), nfmt(x.count), pct(share(x.count, tot), 1), pct(share(x.count, TOTAL), 2)]; });
    var ar = listOf(ls, "ar");
    return {
      html: tbl([t("اللغة", "Language"), t("سجلات مصر", "Egypt's records"), t("من سجلات مصر", "Of Egypt's records"), t("من المكتبة", "Of the catalogue")], rows) +
        figs([[t("لغات سجلات مصر", "Languages in Egypt's records"), String(ls.length), "", t("من " + LANGS.length + " في المكتبة", "of " + LANGS.length + " in the catalogue")],
              [t("سجلات مصر بالعربية", "Egypt's records in Arabic"), nfmt(ar), "", pct(share(ar, eg.total), 2) + t(" من سجلاتها", " of its records")],
              [t("نصيب الهولندية", "Dutch share"), pct(share(listOf(ls, "nl"), eg.total), 1), "", t("أكبر من نصيب العربية", "larger than Arabic's")]]),
      f: "share(lang) = records_in_lang ÷ Egypt's records × 100\n" +
         "Egypt's records = " + nfmt(eg.total) + "\nArabic = " + nfmt(ar) + " (" + pct(share(ar, eg.total), 2) + ")\nDutch = " + nfmt(listOf(ls, "nl")) + " (" + pct(share(listOf(ls, "nl"), eg.total), 2) + ")",
      as: t("اللغات محسوبة على سجلات بحث المكان (where:Egypt)، وهي بتخص وصف السجل ومش لغة محتواه. غياب العربية مش معناه غياب المادة، بل غياب وصفها بالعربية.",
            "The languages are those of the place-search records (where:Egypt) and describe the record, not its content. The absence of Arabic does not mean the material is absent, only that its description is not in Arabic."),
      cn: t("سجلات مصر موصوفة بـ" + ls.length + " لغة، والهولندية فيها " + pct(share(listOf(ls, "nl"), eg.total), 1) + " مقابل " + pct(share(ar, eg.total), 2) +
            " للعربية. يعني اللي بيحتفظ بمادة مصر هو اللي بيكتب لغتها، ومصر مش صاحبة الوصف. الرقم ده يفسّر ليه البحث بالعربية في المكتبة بيرجع قليل، ومش لأن المادة مش موجودة.",
            "Egypt's records are described in " + ls.length + " languages, with Dutch at " + pct(share(listOf(ls, "nl"), eg.total), 1) + " against " + pct(share(ar, eg.total), 2) +
            " for Arabic. Whoever holds Egyptian material writes its language, and Egypt does not own the description. That explains why Arabic searches return little: not because the material is absent.")
    };
  }});

ana({ sec: "lang", kw: "لغات البلدان لغة واحدة country language concentration",
  t: ["بلد موصوف بلغتين وبلد بثلاث: تركيز اللغات في البلدان", "One country in two languages, another in three"],
  s: ["عدد اللغات داخل كل بلد من البلدان الثمانية الكبيرة، ونصيب اللغة الأولى.",
      "The number of languages inside each of the eight large countries, and the top language's share."],
  ex: { what: ["لكل بلد من الثمانية، بيعد قيم اللغة في سجلاته ويطلع أكتر لغة مسيطرة.",
               "For each of the eight countries it counts the language values in its records and reports the dominant one."],
        ana: ["زي ما تلاقي مكتبة وطنية كل بطاقاتها بلغتها، ومكتبة تانية بثلاث لغات: الفهرسة مش بنفس الطريقة.",
              "Like a national library with all cards in its own language and another with three: the cataloguing is not done the same way."],
        why: ["لأن البلد اللي سجلاته بلغة واحدة أسهل في البحث والتحليل، والبلد متعدد اللغات بيحتاج معالجة مختلفة تماماً.",
              "Because a country with one language is easier to search and analyse, while a multilingual one needs a completely different treatment."] },
  run: function () {
    var list = Object.keys(CTYX).map(function (c) {
      var ls = CTYX[c].languages || [], tot = sum(ls, function (x) { return x.count; });
      return { c: c, n: ls.length, top: ls[0] || { label: "—", count: 0 }, s: ls[0] ? share(ls[0].count, tot) : null };
    }).sort(function (a, b) { return a.n - b.n; });
    return {
      html: figs([[t("أقل بلد لغات", "Fewest languages"), String(list[0].n), "", ctyName(list[0].c)],
                  [t("أكثر بلد لغات", "Most languages"), String(list[list.length - 1].n), "", ctyName(list[list.length - 1].c)],
                  [t("أعلى تركيز", "Highest concentration"), pct(list[0].s, 1), "", ctyName(list[0].c) + " · " + langName(list[0].top.label)]]) +
        tbl([t("البلد", "Country"), t("لغات", "Languages"), t("اللغة الأولى", "Top language"), t("نصيبها", "Its share")],
        list.map(function (x) { return [ctyName(x.c), String(x.n), langName(x.top.label), pct(x.s, 1)]; })),
      f: "languages(country) = distinct language values inside the country facet\n" +
         "fewest = " + list[0].c + " (" + list[0].n + ")\nmost   = " + list[list.length - 1].c + " (" + list[list.length - 1].n + ")",
      as: t("العد على الثمانية الكبار فقط، لأنهم الوحيدين اللي لهم تفصيل لغات في اللقطة. القيمة مقتطعة عند 50 لغة كأقصى، وده مش مؤثر هنا.",
            "The count covers only the eight large countries, the only ones with a language breakdown in the snapshot. Values are capped at 50 languages, which does not bite here."),
      cn: t("من " + list[0].n + " لغة في " + ctyName(list[0].c) + " لـ" + list[list.length - 1].n + " في " + ctyName(list[list.length - 1].c) +
            ". الفرق بيقول إن المكتبة نفسها مش موحدة في طريقة الفهرسة، فمقارنة البلدان لغوياً بتقارن ممارسات مؤسسية ومش خصائص موضوعية.",
            "From " + list[0].n + " language in " + ctyName(list[0].c) + " to " + list[list.length - 1].n + " in " + ctyName(list[list.length - 1].c) +
            ". The difference shows the catalogue is not uniform in how it is catalogued, so a language comparison of countries compares institutional practice, not a property of the material.")
    };
  }});
