/* ============================================================================
   Section 1 — the catalogue as a whole (1–10)
   ========================================================================== */
sec("cat", "المكتبة ككل", "The catalogue as a whole");

ana({ sec: "cat", kw: "total records institutions average حجم سجلات مؤسسات متوسط",
  t: ["حجم المكتبة ونصيب المؤسسة الواحدة", "The size of the catalogue and what one institution holds"],
  s: ["إجمالي السجلات مقسوماً على عدد المؤسسات المعلن، لمعرفة متوسط ما تضيفه مؤسسة واحدة.",
      "Total records divided by the published number of institutions, to see what one institution contributes on average."],
  src: "إجمالي نتائج الاستعلام * ، وعدد المؤسسات كما تعلنه Europeana في وصف المجموعة.",
  ex: { what: ["بيحسب إجمالي السجلات في الفهرس، ويقسمه على عدد المؤسسات اللي بتضيف، عشان يطلع متوسط حجم مساهمة المؤسسة الواحدة.",
               "It takes the catalogue total and divides it by the number of contributing institutions, giving the average size of one institution's contribution."],
        ana: ["زي ما تقسم عدد سكان مدينة على عدد العمارات: الناتج متوسط، وعمارة واحدة ممكن تكون فيها ألف واحد وعمارة فيها عشرة.",
              "Like dividing a city's population by its buildings: the result is an average, and one building may hold a thousand people while another holds ten."],
        why: ["بيقول إن المكتبة مش بناها كام مؤسسة كبيرة، لكن آلاف مؤسسات بأحجام مختلفة جداً، وده بيأثر في أي خطة تعتمد عليها.",
              "It says the catalogue is not the work of a few big institutions but of thousands of very different sizes, which matters for any plan that relies on it."] },
  run: function () {
    var n = M.institutions_claimed, avg = TOTAL / n;
    return {
      html: figs([[t("إجمالي السجلات", "Records"), nfmt(TOTAL), "", "query * · " + M.snapshot_utc],
                  [t("المؤسسات المعلنة", "Institutions declared"), "4,000+", "", t("رقم Europeana نفسها", "Europeana's own figure")],
                  [t("المتوسط للمؤسسة", "Average per institution"), nfmt(avg), t("سجل", "records"), t("حساب", "computed")]]),
      f: "average = total ÷ institutions\n        = " + nfmt(TOTAL) + " ÷ " + nfmt(n) + "\n        = " + nfmt(avg) + " records per institution",
      as: t("الرقم 4 000 هو حد أدنى («أكثر من 4000») كما تعلنه Europeana، فالمتوسط الناتج حد أقصى وليس متوسطاً دقيقاً. التوزيع الحقيقي غير متماثل جداً.",
            "The 4,000 is a floor (“more than 4000”) as Europeana states it, so this average is an upper bound rather than an exact mean. The real distribution is very uneven."),
      cn: t("لو كل مؤسسة أضافت بالتساوي، كان نصيبها " + nfmt(avg) + " سجل. في الواقع أكبر مؤسسة واحدة وحدها عندها " + nfmt(DPROVS[0].count) +
            " سجل، أي " + fmt(DPROVS[0].count / avg, 1) + " ضعف المتوسط. المتوسط هنا بيخفي الفرق أكتر ما بيوصفه.",
            "If every institution contributed equally, each would hold " + nfmt(avg) + " records. In reality the single largest institution holds " + nfmt(DPROVS[0].count) +
            ", which is " + fmt(DPROVS[0].count / avg, 1) + " times that average. The average hides the spread more than it describes it.")
    };
  }});

ana({ sec: "cat", kw: "أكبر بلد هولندا share top country بلد مانح",
  t: ["أكبر بلد مانح ونصيبه من المكتبة", "The largest provider country and its share"],
  s: ["حجم أكبر بلد مقارنة بإجمالي السجلات، وأكبر ثلاثة بلدان معاً.",
      "The largest country's size against the catalogue total, and the top three together."],
  ex: { what: ["بيحسب نسبة سجلات أكبر بلد مانح من إجمالي المكتبة، ثم أكبر ثلاثة بلدان معاً.",
               "It computes the largest provider country's share of the catalogue, then the top three together."],
        ana: ["زي ما تشوف في حفلة مين اللي جاب أكبر عدد ضيوف: مش معناه إنه أهم، لكنه بيحدد شكل الحفلة.",
              "Like noticing who brought the most guests to a party: not the most important person, but they shape the party."],
        why: ["عشان تعرف إذا كانت المكتبة متنوعة فعلاً ولا نتيجة برنامج رقمنة واحد كبير.",
              "So you know whether the catalogue is genuinely varied or the result of one large digitisation programme."] },
  run: function () {
    var a = CTYS[0], b = CTYS[1], c = CTYS[2], t3 = a.count + b.count + c.count;
    return {
      html: figs([[t("الأول: " + ctyName(a.id), "First: " + a.id), nfmt(a.count), t("سجل", "records"), pct(share(a.count, TOTAL), 1)],
                  [t("الثاني: " + ctyName(b.id), "Second: " + b.id), nfmt(b.count), t("سجل", "records"), pct(share(b.count, TOTAL), 1)],
                  [t("الثالث: " + ctyName(c.id), "Third: " + c.id), nfmt(c.count), t("سجل", "records"), pct(share(c.count, TOTAL), 1)],
                  [t("الثلاثة معاً", "Top three"), nfmt(t3), t("سجل", "records"), pct(share(t3, TOTAL), 1)]]),
      f: "share(country) = records(country) ÷ total × 100\n" +
         "share(" + a.id + ") = " + nfmt(a.count) + " ÷ " + nfmt(TOTAL) + " × 100 = " + pct(share(a.count, TOTAL), 2) + "\n" +
         "top3 = " + nfmt(a.count) + " + " + nfmt(b.count) + " + " + nfmt(c.count) + " = " + nfmt(t3) + " (" + pct(share(t3, TOTAL), 2) + ")",
      as: t("حقل البلد بيخص المؤسسة المانحة، وسجل واحد بيتحسب مرة واحدة. مجموع البلدان بيساوي إجمالي المكتبة بالضبط، فالعمود قابل للجمع.",
            "The country field belongs to the contributing institution and each record counts once. The country counts add up exactly to the catalogue total, so the column is additive."),
      cn: t("أكبر ثلاثة بلدان مع بعض بيمثلوا " + pct(share(t3, TOTAL), 1) + " من المكتبة، وأكبر بلد واحد " + pct(share(a.count, TOTAL), 1) +
            ". المكتبة أوروبية بالفعل، لكنها مش توزيع متساوٍ: هي أقرب لمجموع برامج رقمنة وطنية بأحجام مختلفة جداً.",
            "The top three countries together hold " + pct(share(t3, TOTAL), 1) + " of the catalogue, and the largest alone " + pct(share(a.count, TOTAL), 1) +
            ". The catalogue is genuinely European, but it is not an even spread: it is closer to a sum of national digitisation programmes of very different sizes.")
    };
  }});

ana({ sec: "cat", kw: "تركيز hhi concentration index مؤشر تركيز",
  t: ["مؤشر تركيز البلدان (HHI)", "Country concentration (HHI)"],
  s: ["مؤشر هيرفندال: مجموع مربعات أنصبة البلدان، لقياس التركيز في رقم واحد.",
      "The Herfindahl index: the sum of squared country shares, which puts concentration into one number."],
  ex: { what: ["بياخد نصيب كل بلد من المكتبة، يربّعه، ويجمع المربعات. لما التركيز يزيد الرقم يكبر، ولما التوزيع يتساوى الرقم يصغر.",
               "It takes each country's share, squares it and adds them up. The number grows with concentration and shrinks toward evenness."],
        ana: ["زي ما تقيس إذا كان الفصل كله بيتكلم مع طالب واحد ولا الكلام موزّع: مش محتاج تعرف كل اسم، محتاج رقم واحد يوصف الشكل.",
              "Like measuring whether a class all talks to one student or the conversation is spread: you do not need every name, one number describes the shape."],
        why: ["بيختصر 47 بلداً في رقم تقدر تقارنه بمكتبات تانية، بدل جدول طويل محدش بيقراه.",
              "It compresses 47 countries into one number you can compare with other catalogues, instead of a long table nobody reads."] },
  run: function () {
    var hhi = 0;
    CTYS.forEach(function (c) { var s = c.count / TOTAL; hhi += s * s; });
    var hhi10 = hhi * 10000;
    var even = 10000 / CTYS.length;
    return {
      html: figs([[t("HHI", "HHI"), fmt(hhi10, 0), "", t("مجموع مربعات الأنصبة × 10 000", "sum of squared shares × 10,000")],
                  [t("لو التوزيع متساوٍ", "If evenly spread"), fmt(even, 0), "", t("10 000 ÷ " + CTYS.length, "10,000 ÷ " + CTYS.length)],
                  [t("عدد البلدان", "Countries"), String(CTYS.length), "", t("في حقل البلد", "in the country field")]]),
      f: "HHI = Σ (records_i ÷ total)² × 10,000\n    = " + fmt(hhi10, 1),
      as: t("المؤشر بيستخدم حقل البلد كما هو، ومش بياخد في الاعتبار إن بلداً واحداً ممكن يضم مؤسسات بأحجام مختلفة جداً. الحد المتساوي " + fmt(even, 0) + " هو الحالة اللي كل بلد فيها نفس العدد.",
            "The index uses the country field as it stands and does not account for the very different institution sizes inside one country. The even value " + fmt(even, 0) + " is the case where every country holds the same number."),
      cn: t("الرقم " + fmt(hhi10, 0) + " أعلى من التوزيع المتساوي (" + fmt(even, 0) + ") بحوالي " + fmt(hhi10 / even, 1) + " مرة، أي أن التوزيع غير متساوٍ. لكنه في المدى المنخفض على المقياس المعتاد (أقل من 1500)، فالمكتبة متنوعة وليست محتكرة من بلد واحد.",
            "The value " + fmt(hhi10, 0) + " is about " + fmt(hhi10 / even, 1) + " times the even spread (" + fmt(even, 0) + "), so the distribution is uneven. It sits in the low range on the usual scale (below 1500), so the catalogue is varied rather than dominated by one country.")
    };
  }});

ana({ sec: "cat", kw: "نصف المكتبة تراكم cumulative half بلدان",
  t: ["كام بلد بيمثل نصف المكتبة؟", "How many countries make up half the catalogue?"],
  s: ["الترتيب التنازلي للبلدان لحد ما المجموع يعدّي 50% من السجلات.",
      "Countries in descending order until the running total passes 50% of records."],
  ex: { what: ["بيرتب البلدان من الأكبر للأصغر ويجمع لحد ما يوصل لنصف المكتبة، ويقول كام بلد احتاج.",
               "It sorts countries from largest to smallest, adds until half the catalogue is reached, and reports how many countries that took."],
        ana: ["زي ما تسأل كام عربية بتشيل نص ركاب المترو: الرقم بيوصف التركيز أكتر من وصفه لكل عربية.",
              "Like asking how many buses carry half the metro's passengers: the number describes concentration rather than any single bus."],
        why: ["عشان تعرف إذا كان الاعتماد على قائمة قصيرة من البلدان كافي لتغطية معظم المكتبة، ولا لازم تتعامل مع 47 بلداً.",
              "So you know whether a short list of countries covers most of the catalogue, or you have to deal with all 47."] },
  run: function () {
    var run = 0, k = 0, list = [];
    for (var i = 0; i < CTYS.length; i++) {
      run += CTYS[i].count; k++;
      list.push([ctyName(CTYS[i].id), nfmt(CTYS[i].count), pct(share(run, TOTAL), 1)]);
      if (run >= TOTAL / 2) break;
    }
    return {
      html: figs([[t("عدد البلدان", "Countries needed"), String(k), t("من " + CTYS.length, "of " + CTYS.length), t("لبلوغ 50%", "to reach 50%")],
                  [t("النصيب المتراكم", "Cumulative share"), pct(share(run, TOTAL), 1), "", nfmt(run) + t(" سجل", " records")]]) +
        tbl([t("البلد", "Country"), t("سجلات", "Records"), t("متراكم", "Cumulative")], list),
      f: "cumulative_k = Σ records_1..k\nfirst k where cumulative_k ≥ total ÷ 2 = " + nfmt(TOTAL / 2) + "\nk = " + k,
      as: t("الترتيب تنازلي، فاختيار البلدان مش عشوائي؛ ده أقل عدد ممكن من البلدان لتغطية النصف.",
            "The order is descending, so the set is not random; this is the smallest number of countries that covers half."),
      cn: t(k + " بلداً من " + CTYS.length + " بيمثلوا نصف المكتبة. باقي " + (CTYS.length - k) +
            " بلداً بيمثلوا النصف التاني، وفيهم بلدان بأقل من 100 سجل. تغطية المكتبة كلها بتحتاج التعامل مع الذيل الطويل، مش القمة بس.",
            k + " countries out of " + CTYS.length + " account for half the catalogue. The remaining " + (CTYS.length - k) +
            " hold the other half, some with fewer than 100 records. Covering the whole catalogue means dealing with the long tail, not just the top.")
    };
  }});

ana({ sec: "cat", kw: "ذيل طويل صغير countries small tail أقل من",
  t: ["الذيل الطويل: بلدان بأقل من 0.1%", "The long tail: countries below 0.1%"],
  s: ["عدد البلدان الصغيرة جداً ونصيبها المجمّع من المكتبة.",
      "How many very small countries there are and what they hold together."],
  ex: { what: ["بيعد البلدان اللي نصيبها أقل من واحد من كل ألف سجل، ويجمع نصيبهم.",
               "It counts the countries whose share is below one record in a thousand and adds their shares."],
        ana: ["زي ما تلاحظ إن في الحفلة عشرين واحد كل واحد جاب ضيف واحد: وجودهم مهم، لكنه مش بيغيّر شكل الحفلة.",
              "Like noticing twenty guests who each brought one friend: their presence matters, but it does not change the shape of the party."],
        why: ["عشان ماتبنيش خطة تغطية على متوسطات مضللة، وتعرف إن أصغر المؤسسات محتاجة دعم مستقل لو عايزها موجودة.",
              "So you do not build coverage plans on misleading averages, and you know the smallest contributors need separate support to stay in."] },
  run: function () {
    var small = CTYS.filter(function (c) { return c.count / TOTAL < 0.001; });
    var sc = sum(small, function (c) { return c.count; });
    return {
      html: figs([[t("بلدان أقل من 0.1%", "Countries below 0.1%"), String(small.length), t("من " + CTYS.length, "of " + CTYS.length), ""],
                  [t("نصيبهم المجمّع", "Their combined share"), pct(share(sc, TOTAL), 2), "", nfmt(sc) + t(" سجل", " records")],
                  [t("أصغر بلد", "Smallest country"), nfmt(CTYS[CTYS.length - 1].count), t("سجل", "records"), ctyName(CTYS[CTYS.length - 1].id)]]) +
        tbl([t("البلد", "Country"), t("سجلات", "Records")], small.map(function (c) { return [ctyName(c.id), nfmt(c.count)]; })),
      f: "threshold = total × 0.1% = " + nfmt(TOTAL * 0.001) + " records\nsmall = {countries with records < threshold} = " + small.length + "\ncombined = " + nfmt(sc) + " (" + pct(share(sc, TOTAL), 2) + ")",
      as: t("حد 0.1% حد اختياري للعرض، مش تعريف رسمي. لو غيّرته يتغير عدد البلدان.",
            "The 0.1% cut is a display choice, not an official definition. Changing it changes the count."),
      cn: t(small.length + " بلداً تحت 0.1%، ومجموعهم " + pct(share(sc, TOTAL), 2) + " من المكتبة. أصغر بلد فيه " + nfmt(CTYS[CTYS.length - 1].count) +
            " سجل. القائمة بتقول إن الانضمام للمكتبة ممكن بعدد صغير جداً من السجلات، وإن المكتبة مش بتشترط حجماً أدنى.",
            small.length + " countries sit below 0.1%, holding " + pct(share(sc, TOTAL), 2) + " of the catalogue between them. The smallest has " + nfmt(CTYS[CTYS.length - 1].count) +
            " records. The list shows that joining the catalogue is possible with very few records, and that no minimum size is required.")
    };
  }});

ana({ sec: "cat", kw: "أنواع image text sound video 3d تركيب mix",
  t: ["تركيب المكتبة بالنوع", "What the catalogue is made of"],
  s: ["نصيب كل نوع من الأنواع الخمسة: صورة، نص، صوت، فيديو، مجسّم ثلاثي الأبعاد.",
      "The share of each of the five types: image, text, sound, video, 3D."],
  ex: { what: ["بيحسب عدد السجلات في كل نوع ونصيبه من المكتبة. النوع حقل واحد لكل سجل، فالمجموع بيساوي إجمالي المكتبة.",
               "It counts records per type and their share. Type is a single field per record, so the total equals the catalogue total."],
        ana: ["زي ما تبص على رف سوبر ماركت وتشوف إيه اللي بياخد مساحة: مش الأهم، لكنه بيقول إيه اللي بيتشترى أكتر.",
              "Like looking at a supermarket shelf to see what takes the space: not what matters most, but what moves most."],
        why: ["عشان تعرف إن المكتبة أساساً صور ونصوص، وإن الصوت والفيديو والمجسّمات نسبة صغيرة جداً، وده بيحدد نوع الاستخدام الممكن.",
              "So you know the catalogue is mainly images and texts, with sound, video and 3D a very small share, which sets what kind of reuse is possible."] },
  run: function () {
    var rows = TYPES.map(function (x) { return [typeName(x.label), nfmt(x.count), pct(share(x.count, TOTAL), 2)]; });
    var im = typeCount(ENT[0], "IMAGE"), tx = typeCount(ENT[0], "TEXT");
    return {
      html: figs([[t("صور", "Images"), pct(share(im, TOTAL), 1), "", nfmt(im) + t(" سجل", " records")],
                  [t("نصوص", "Texts"), pct(share(tx, TOTAL), 1), "", nfmt(tx) + t(" سجل", " records")],
                  [t("صوت وفيديو ومجسّمات", "Sound, video and 3D"), pct(share(TOTAL - im - tx, TOTAL), 1), "", nfmt(TOTAL - im - tx) + t(" سجل", " records")]]) +
        tbl([t("النوع", "Type"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue")], rows),
      f: "share(type) = records(type) ÷ total × 100\n" +
         "image = " + nfmt(im) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(im, TOTAL), 2) + "\n" +
         "text  = " + nfmt(tx) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(tx, TOTAL), 2),
      as: t("النوع حقل واحد لكل سجل كما تصنفه Europeana. السجل اللي فيه صورة ونص بيتصنف نوعاً واحداً، فالتصنيف مش وصف كامل للمحتوى.",
            "Type is one field per record as Europeana classifies it. A record holding both an image and a text gets one type, so the classification is not a full description of the content."),
      cn: t("الصور والنصوص مع بعض بيمثلوا " + pct(share(im + tx, TOTAL), 1) + " من المكتبة. الصوت والفيديو والمجسّمات مع بعض أقل من " +
            pct(share(TOTAL - im - tx, TOTAL), 1) + ". المكتبة الرقمية الأوروبية هي أساساً مكتبة صور ونصوص ممسوحة.",
            "Images and texts together are " + pct(share(im + tx, TOTAL), 1) + " of the catalogue. Sound, video and 3D together are under " +
            pct(share(TOTAL - im - tx, TOTAL), 1) + ". The European digital library is mainly a library of images and scanned texts.")
    };
  }});

ana({ sec: "cat", kw: "صورة نص نسبة ratio image text",
  t: ["نسبة الصور إلى النصوص", "The ratio of images to texts"],
  s: ["كام صورة مقابل كل نص في الفهرس.",
      "How many images there are for every text."],
  ex: { what: ["بيحسب عدد سجلات الصور مقسوماً على عدد سجلات النصوص.",
               "It divides the number of image records by the number of text records."],
        ana: ["زي ما تقول في كل صفحة نص في المكتبة فيه صفحة ونص صورة: الرقم بيوصف الشكل العام بسرعة.",
              "Like saying that for every page of text there is a page and a half of pictures: the ratio describes the overall shape quickly."],
        why: ["عشان تعرف إن المكتبة بتميل للصور، وده معناه إن حقوق الصور هي أهم ملف لو هتستخدم المكتبة في منتج.",
              "So you know the catalogue leans toward images, which makes image rights the most important file if you build a product on it."] },
  run: function () {
    var im = typeCount(ENT[0], "IMAGE"), tx = typeCount(ENT[0], "TEXT"), r = im / tx;
    return {
      html: figs([[t("صور", "Images"), nfmt(im), "", ""], [t("نصوص", "Texts"), nfmt(tx), "", ""],
                  [t("لكل نص", "Per text"), fmt(r, 2), t("صورة", "images"), t("حساب", "computed")]]),
      f: "ratio = images ÷ texts = " + nfmt(im) + " ÷ " + nfmt(tx) + " = " + fmt(r, 4),
      as: t("النسبة بين عدد السجلات، وليست بين عدد الصفحات أو الملفات: سجل نصي واحد ممكن يكون كتاباً من 400 صفحة.",
            "The ratio is between record counts, not pages or files: one text record can be a 400-page book."),
      cn: t("في المكتبة " + fmt(r, 2) + " سجل صورة مقابل كل سجل نص. النسبة مش ضخمة، لكن مع حجم النصوص الكبير (كتب وصحف) معناها إن الصور هي المادة الأساسية للاستخدام البصري.",
            "There are " + fmt(r, 2) + " image records for every text record. The ratio is not extreme, but with texts being large books and newspapers, it means images are the main material for visual reuse.")
    };
  }});

ana({ sec: "cat", kw: "مجمّعات aggregators openup تركيز",
  t: ["تركيز المجمّعات (من يضيف فعلاً)", "Aggregator concentration (who actually adds)"],
  s: ["أكبر خمسة مجمّعات ونصيبهم، وأكبر مجمّع واحد.",
      "The five largest aggregators, their combined share, and the single largest."],
  ex: { what: ["المجمّع هو الجهة الوسيطة اللي بتضم سجلات مؤسسات كتير وتبعتهم لEuropeana. التحليل بيقيس تركيز المكتبة في عدد قليل من المجمّعات.",
               "An aggregator is the intermediary that collects many institutions' records and sends them to Europeana. The analysis measures how far the catalogue depends on a few aggregators."],
        ana: ["زي ما تشوف إن نص بضاعة السوق جاية من تلات تجار جملة: السوق متنوع في المحلات، لكنه مركّز في اللي بيغذيه.",
              "Like seeing that half a market's goods come from three wholesalers: the market is varied at the stall level but concentrated at the supply level."],
        why: ["عشان تعرف إن جودة المكتبة وسياساتها بتتحدد فعلياً في عدد صغير من المجمّعات، ولو واحد منهم اتأخر المكتبة كلها تتأثر.",
              "So you know the catalogue's quality and policies are effectively set by a small number of aggregators, and if one falls behind the whole catalogue is affected."] },
  run: function () {
    var top5 = PROVS.slice(0, 5), c5 = sum(top5, function (x) { return x.count; });
    var top = PROVS[0];
    return {
      html: figs([[t("أكبر مجمّع", "Largest aggregator"), pct(share(top.count, TOTAL), 1), "", esc(top.label) + " · " + nfmt(top.count)],
                  [t("أكبر خمسة", "Top five"), pct(share(c5, TOTAL), 1), "", nfmt(c5) + t(" سجل", " records")],
                  [t("عدد المجمّعات المعروضة", "Aggregators shown"), String(PROVS.length), "", t("أكبر 50 فقط", "top 50 only")]]) +
        tbl([t("المجمّع", "Aggregator"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue")],
          top5.map(function (x) { return [x.label, nfmt(x.count), pct(share(x.count, TOTAL), 1)]; })),
      f: "share(aggregator) = records ÷ total × 100\ntop5 = " + nfmt(c5) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(c5, TOTAL), 2),
      as: t("الواجهة بترجع أكبر 50 مجمّعاً فقط، فمجموعهم (" + nfmt(sum(PROVS, function (x) { return x.count; })) + ") أقل من إجمالي المكتبة بـ " + nfmt(TOTAL - sum(PROVS, function (x) { return x.count; })) + " سجل موجودة في مجمّعات أصغر. النسب هنا لا تُجمع لتساوي المكتبة.",
            "The API returns only the top 50 aggregators, so their total (" + nfmt(sum(PROVS, function (x) { return x.count; })) + ") is short of the catalogue by " + nfmt(TOTAL - sum(PROVS, function (x) { return x.count; })) + " records held by smaller aggregators. These shares do not add up to the catalogue."),
      cn: t("أكبر مجمّع واحد (" + top.label + ") بيضيف " + pct(share(top.count, TOTAL), 1) + " من المكتبة، وأكبر خمسة " + pct(share(c5, TOTAL), 1) +
            ". القائمة فيها " + PROVS.length + " مجمّعاً فقط، وباقي المكتبة موزّع على مجمّعات أصغر كتير مش ظاهرة في اللقطة.",
            "The single largest aggregator (" + top.label + ") adds " + pct(share(top.count, TOTAL), 1) + " of the catalogue, and the top five " + pct(share(c5, TOTAL), 1) +
            ". The list holds only " + PROVS.length + " aggregators, and the rest of the catalogue sits with many smaller ones that are not in this snapshot.")
    };
  }});

ana({ sec: "cat", kw: "مؤسسة واحدة naturalis data provider أكبر مؤسسة",
  t: ["مؤسسة واحدة تملك نصيباً أكبر من بلد كامل", "One institution holds more than a whole country"],
  s: ["مقارنة أكبر مؤسسة مانحة بأكبر بلد مانح وبإجمالي المكتبة.",
      "The largest contributing institution against the largest country and the whole catalogue."],
  ex: { what: ["بياخد أكبر مؤسسة في قائمة المؤسسات المانحة، ويقارن حجمها بإجمالي المكتبة وبأكبر بلد.",
               "It takes the largest institution in the data-provider list and compares it with the catalogue total and with the largest country."],
        ana: ["زي ما تلاقي مكتبة واحدة في بلد فيها كتب أكتر من كل مكتبات بلد تاني: التركيز هنا على مستوى المؤسسة، مش البلد.",
              "Like finding one library in a country holding more books than every library in another country: the concentration is at institution level, not country level."],
        why: ["عشان أي قرار عن تغطية المكتبة لازم يبدأ من المؤسسات الكبيرة، لأنها بتحدد النوع والحقوق والحجم معاً.",
              "So any decision about coverage has to start with the large institutions, because they set type, rights and volume together."] },
  run: function () {
    var d = DPROVS[0], c1 = CTYS[0];
    return {
      html: figs([[t("أكبر مؤسسة", "Largest institution"), nfmt(d.count), t("سجل", "records"), esc(d.label)],
                  [t("من المكتبة", "Of catalogue"), pct(share(d.count, TOTAL), 2), "", ""],
                  [t("أكبر بلد", "Largest country"), nfmt(c1.count), t("سجل", "records"), ctyName(c1.id)],
                  [t("المؤسسة ÷ البلد", "Institution ÷ country"), pct(share(d.count, c1.count), 1), "", t("نسبة حجم", "size ratio")]]),
      f: "share_institution = " + nfmt(d.count) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(d.count, TOTAL), 2) + "\n" +
         "institution ÷ largest country = " + nfmt(d.count) + " ÷ " + nfmt(c1.count) + " = " + pct(share(d.count, c1.count), 2),
      as: t("قائمة المؤسسات بترجع أكبر 50 مؤسسة فقط، ومجموعهم (" + nfmt(sum(DPROVS, function (x) { return x.count; })) + ") أقل من نصف المكتبة. أسماء المؤسسات متطابقة نصياً، ومؤسسة واحدة ممكن تظهر بأكثر من اسم.",
            "The institution list returns only the top 50, and their total (" + nfmt(sum(DPROVS, function (x) { return x.count; })) + ") is less than half the catalogue. Institution names are exact strings, and one institution can appear under more than one name."),
      cn: t("مؤسسة واحدة (" + d.label + ") عندها " + pct(share(d.count, TOTAL), 2) + " من المكتبة، أي " + pct(share(d.count, c1.count), 1) +
            " من حجم أكبر بلد مانح. المكتبة مش بس مركزة جغرافياً، هي مركزة في مؤسسات محددة.",
            "A single institution (" + d.label + ") holds " + pct(share(d.count, TOTAL), 2) + " of the catalogue, which is " + pct(share(d.count, c1.count), 1) +
            " of the largest provider country's size. The catalogue is not only geographically concentrated; it is concentrated in specific institutions.")
    };
  }});

ana({ sec: "cat", kw: "أكبر عشر مؤسسات top institutions ten",
  t: ["أكبر عشر مؤسسات ونصيبها المجمّع", "The ten largest institutions together"],
  s: ["مجموع سجلات أكبر عشر مؤسسات كنسبة من المكتبة، ومتوسطها.",
      "The combined records of the ten largest institutions as a share of the catalogue, and their average."],
  ex: { what: ["بيجمع أكبر عشر مؤسسات ويقارن مجموعها بالمكتبة كلها، ويطلع متوسط المؤسسة في القائمة.",
               "It adds the ten largest institutions, compares them with the whole catalogue, and gives their average size."],
        ana: ["زي ما تعرف إن عشر محلات في مدينة بتبيع نص بضاعتها: الباقي موجود، لكنه مش هو اللي بيحدد السوق.",
              "Like knowing that ten shops in a city sell half its goods: the rest exists, but it is not what sets the market."],
        why: ["عشان تعرف مع مين تتفاوض لو عايز تغطية أوسع أو حقوق أوضح: القرار عند قائمة قصيرة.",
              "So you know whom to talk to for wider coverage or clearer rights: the decision sits with a short list."] },
  run: function () {
    var top = DPROVS.slice(0, 10), c = sum(top, function (x) { return x.count; });
    return {
      html: figs([[t("مجموع العشرة", "Top ten"), nfmt(c), t("سجل", "records"), pct(share(c, TOTAL), 1)],
                  [t("المتوسط", "Average"), nfmt(c / 10), t("سجل", "records"), ""],
                  [t("أصغرهم في القائمة", "Smallest of the ten"), nfmt(top[9].count), t("سجل", "records"), esc(top[9].label)]]) +
        tbl([t("المؤسسة", "Institution"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue")],
          top.map(function (x) { return [x.label, nfmt(x.count), pct(share(x.count, TOTAL), 2)]; })),
      f: "top10 = Σ records of the ten largest = " + nfmt(c) + "\nshare = " + nfmt(c) + " ÷ " + nfmt(TOTAL) + " = " + pct(share(c, TOTAL), 2) + "\naverage = " + nfmt(c) + " ÷ 10 = " + nfmt(c / 10),
      as: t("القائمة بأكبر 50 مؤسسة كما ترجعها الواجهة. الترتيب بيتغير مع أي إضافة كبيرة، فالأرقام مرتبطة بتاريخ اللقطة.",
            "The list is the top 50 institutions as the API returns them. The order changes with any large addition, so the figures belong to the snapshot date."),
      cn: t("أكبر عشر مؤسسات مع بعض عندها " + pct(share(c, TOTAL), 1) + " من المكتبة. يعني قرارات عشر جهات بتحدد نص المكتبة تقريباً، وده أهم من أي تحليل للبلدان.",
            "The ten largest institutions together hold " + pct(share(c, TOTAL), 1) + " of the catalogue. Ten organisations' decisions shape about half of it, which matters more than any country breakdown.")
    };
  }});
