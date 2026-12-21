(window.CHAPTERS['6-math'] = window.CHAPTERS['6-math'] || [])[6] = {
  title: T('ব্যবহারিক জ্যামিতি', 'Practical Geometry', 'الهندسة العملية'),
  why: T('দর্জি কাপড় কাটে, কাঠমিস্ত্রি টেবিল বানায়, স্থপতি নকশা আঁকে: সবাই মাপ নিয়ে নিখুঁতভাবে আঁকে। এই অধ্যায়ে জ্যামিতি বক্সের যন্ত্র দিয়ে ঠিক মাপের রেখা ও কোণ আঁকা শিখব।', 'Tailors cut cloth, carpenters build tables, architects draw plans: all measure and draw precisely. In this chapter we learn to draw exact lines and angles with the geometry box.', 'الخيّاط يقصّ القماش، والنجّار يصنع الطاولات، والمعماري يرسم المخططات: كلهم يقيسون ويرسمون بدقة. في هذا الفصل نتعلّم رسم مستقيمات وزوايا دقيقة بأدوات علبة الهندسة.'),
  outcomes: [
    T('জ্যামিতি বক্সের যন্ত্রের নাম ও ব্যবহার বলতে পারবে।', 'Name the tools of the geometry box and say what each is for.', 'تسمية أدوات علبة الهندسة وبيان استعمال كلٍّ منها.'),
    T('নির্দিষ্ট দৈর্ঘ্যের এবং প্রদত্ত রেখাংশের সমান রেখাংশ আঁকতে পারবে।', 'Draw a segment of a given length and one equal to a given segment.', 'رسم قطعة بطول معطى وقطعة مساوية لقطعة معطاة.'),
    T('রেখাংশ সমদ্বিখণ্ডিত করতে ও চাঁদা দিয়ে নির্দিষ্ট মাপের কোণ আঁকতে পারবে।', 'Bisect a segment and draw an angle of a given size with a protractor.', 'تنصيف قطعة ورسم زاوية بقياس معطى بالمنقلة.'),
  ],
  gloss: [
    ['কম্পাস', 'compass', 'فِرْجَار', 'ফিরজার'],
    ['চাঁদা', 'protractor', 'مِنْقَلَة', 'মিনকালা'],
    ['রুলার', 'ruler', 'مِسْطَرَة', 'মিসতারা'],
    ['সেট স্কয়ার', 'set square', 'مُثَلَّثُ الرَّسْم', 'মুসাল্লাসুর রাসম'],
    ['বৃত্তচাপ', 'arc', 'قَوْس', 'কাওস'],
    ['সমদ্বিখণ্ডক', 'bisector', 'مُنَصِّف', 'মুনাসসিফ'],
    ['লম্ব', 'perpendicular', 'عَمُودِيّ', 'আমুদি'],
    ['অঙ্কন', 'construction (drawing)', 'رَسْم', 'রাসম'],
  ],
  teacher: 'এই অধ্যায় হাতে-কলমে করার: প্রতিটি শিক্ষার্থীর কাছে কম্পাস, রুলার ও চাঁদা আছে কি না নিশ্চিত করুন। অ্যানিমেশন একবার দেখিয়ে থামিয়ে শিক্ষার্থীদের খাতায় একই ধাপ করতে দিন, তারপর পরের দৃশ্য চালান। অনুশীলনের অঙ্কগুলো খাতায় এঁকে জমা দিতে বলুন।',
  concepts: [
    {
      title: T('যন্ত্র চিনি, সমান রেখাংশ আঁকি', 'Know the tools, draw equal segments', 'نتعرّف على الأدوات ونرسم قطعًا متساوية'),
      story: T('আনিকার নতুন জ্যামিতি বক্স: রুলার (সোজা রেখা আর মাপ), কম্পাস (বৃত্ত আর চাপ আঁকা, মাপ এক জায়গা থেকে আরেক জায়গায় নেওয়া), চাঁদা (কোণ মাপা) আর দুটি সেট স্কয়ার। শিক্ষক বোর্ডে একটা রেখাংশ এঁকে বললেন, "রুলারে না মেপে এর সমান রেখাংশ আঁকো তো!" আনিকা কম্পাসে মাপ নিয়ে খাতায় বসিয়ে দিল। একদম সমান!', 'Anika\'s new geometry box: a ruler (straight lines and measuring), a compass (circles and arcs, and carrying a length from one place to another), a protractor (measuring angles) and two set squares. The teacher drew a segment on the board: "Draw one equal to it without measuring with a ruler!" Anika took the length with her compass and set it on her notebook. Exactly equal!', 'علبة هندسة أنيكا الجديدة: مسطرة (للخطوط المستقيمة والقياس)، وفرجار (للدوائر والأقواس ونقل الطول من مكان إلى آخر)، ومنقلة (لقياس الزوايا)، ومثلثا رسم. رسم المعلّم قطعة على السبورة: "ارسموا قطعة مساوية لها دون القياس بالمسطرة!" أخذت أنيكا الطول بفرجارها ونقلته إلى دفترها. متساويتان تمامًا!'),
      anim: 'copyseg',
      apply: T('দর্জি একটি জামার মাপ আরেক কাপড়ে নেয়, মিস্ত্রি এক দেয়ালের মাপ আরেক দেয়ালে বসায়: কম্পাস দিয়ে মাপ স্থানান্তরের এটাই বাস্তব রূপ।', 'A tailor copies one garment\'s measurement onto another cloth, a builder transfers one wall\'s length to another: this is the real-life form of carrying a length with a compass.', 'ينقل الخيّاط قياس ثوب إلى قماش آخر، وينقل البنّاء طول جدار إلى جدار آخر: هذه هي الصورة الواقعية لنقل الطول بالفرجار.'),
      rule: T('নির্দিষ্ট দৈর্ঘ্যের রেখাংশ: রুলারের 0 দাগে একটি বিন্দু, প্রয়োজনীয় দাগে আরেকটি বিন্দু দিয়ে যোগ করো।\nAB-এর সমান রেখাংশ: কম্পাসে AB-এর মাপ নাও → নতুন রেখায় C বিন্দু নাও → C কেন্দ্র করে চাপ আঁকো → চাপ রেখাকে D-তে কাটলে CD = AB।', 'A segment of given length: mark a point at the ruler\'s 0, another at the required mark, and join them.\nA segment equal to AB: open the compass to AB → mark point C on a new line → draw an arc with centre C → where it cuts the line is D, and CD = AB.', 'قطعة بطول معطى: نضع نقطة عند صفر المسطرة وأخرى عند العلامة المطلوبة ونصل بينهما.\nقطعة مساوية لـ AB: نفتح الفرجار بطول AB ← نعيّن نقطة C على مستقيم جديد ← نرسم قوسًا مركزه C ← حيث يقطع المستقيم تكون D، فيكون CD = AB.'),
    },
    {
      title: T('রেখাংশকে সমান দুই ভাগ করা', 'Bisecting a line segment', 'تنصيف القطعة المستقيمة'),
      story: T('বাগানের দুই খুঁটির ঠিক মাঝখানে আম্মু একটা গোলাপ গাছ লাগাতে চান, আর সেখান থেকে খুঁটি দুটির সাথে সমকোণে একটা পথ বানাতে চান। ফিতা নেই! মাহির খাতায় দেখাল: দুই খুঁটিকে A আর B ধরো। দুটি থেকে একই মাপে চাপ আঁকো। চাপ যেখানে কাটে, সেই দুই বিন্দু যোগ করলেই ঠিক মাঝখান, আর লাইনটা সোজা লম্ব।', 'Mother wants to plant a rose exactly midway between two garden posts, and make a path from there at right angles to the posts. No tape measure! Mahir showed in his notebook: call the posts A and B. Draw arcs of the same size from both. Join the two points where the arcs cross: that gives the exact middle, and the line is perfectly perpendicular.', 'تريد الأم زراعة وردة في المنتصف تمامًا بين عمودين في الحديقة، وأن تصنع ممرًا من هناك عموديًا على خط العمودين. لا يوجد شريط قياس! أراها ماهر في دفتره: سمِّ العمودين A وB. ارسم قوسين بالقياس نفسه من كليهما. صِل النقطتين اللتين يتقاطع فيهما القوسان: فتحصل على المنتصف تمامًا، ويكون الخط عموديًا تمامًا.'),
      anim: 'bisect',
      apply: T('দেয়ালের ঠিক মাঝখানে ছবি টাঙানো, মাঠের মাঝরেখা টানা, কাপড় বা কাগজ সমান দুই ভাগে কাটা: সমদ্বিখণ্ডক দিয়ে মাপ ছাড়াই নিখুঁত মাঝখান পাওয়া যায়।', 'Hanging a picture in the exact middle of a wall, marking a field\'s halfway line, cutting cloth or paper into two equal halves: a bisector finds the exact middle without measuring.', 'تعليق صورة في منتصف الجدار تمامًا، ورسم خط منتصف الملعب، وقصّ القماش أو الورق إلى نصفين متساويين: المنصِّف يجد المنتصف بدقة دون قياس.'),
      rule: T('কম্পাসে AB-এর অর্ধেকের বেশি মাপ নাও।\nA কেন্দ্র করে AB-এর দুই পাশে চাপ আঁকো; একই মাপে B কেন্দ্র করে আবার চাপ আঁকো।\nচাপগুলো P ও Q-তে ছেদ করে। PQ যোগ করলে তা AB-কে M বিন্দুতে কাটে: AM = MB এবং PQ ⟂ AB।\nআবার প্রতি অর্ধেককে সমদ্বিখণ্ডিত করলে সমান 4 ভাগ।', 'Open the compass to more than half of AB.\nWith centre A draw arcs on both sides of AB; with the same opening and centre B draw arcs again.\nThe arcs cross at P and Q. Joining PQ cuts AB at M: AM = MB and PQ ⟂ AB.\nBisecting each half again gives 4 equal parts.', 'نفتح الفرجار أكثر من نصف AB.\nمن المركز A نرسم قوسين على جانبي AB؛ وبالفتحة نفسها من المركز B نرسم قوسين مرة أخرى.\nيتقاطع القوسان في P وQ. وصل PQ يقطع AB في M: AM = MB وPQ ⟂ AB.\nتنصيف كل نصف مرة أخرى يعطي 4 أجزاء متساوية.'),
    },
    {
      title: T('চাঁদা দিয়ে কোণ আঁকা', 'Drawing angles with a protractor', 'رسم الزوايا بالمنقلة'),
      story: T('ঘুড়ির কাঠি জোড়া দিতে নানা বললেন, "ঠিক 60° কোণে বাঁধতে হবে, নইলে ঘুড়ি ঘুরপাক খাবে।" রাহা চাঁদা বের করল। কেন্দ্র রাখল কোণার বিন্দুতে, শূন্য দাগ রাখল একটা কাঠি বরাবর, তারপর 60 দাগে একটা ফোঁটা দিয়ে দ্বিতীয় কাঠি সেই দিকে বসাল। ঘুড়ি উড়ল সোজা!', 'To join the kite sticks, Grandpa said, "Tie them at exactly 60°, or the kite will spin." Raha took out her protractor. She put its centre on the corner point and its zero line along one stick, marked a dot at 60, and set the second stick that way. The kite flew straight!', 'لربط أعواد الطائرة الورقية قال الجد: "اربطيها بزاوية 60° تمامًا، وإلا دارت الطائرة." أخرجت رها منقلتها. وضعت مركزها على نقطة الزاوية وخط الصفر على امتداد عود، وعلّمت نقطة عند 60، ثم وضعت العود الثاني في ذلك الاتجاه. طارت الطائرة مستقيمة!'),
      anim: 'protractor',
      apply: T('র‍্যাম্প বা সিঁড়ির ঢাল ঠিক করা, সোলার প্যানেল সূর্যের দিকে কাত করা, ছবি আঁকা ও নকশা করা: নির্দিষ্ট কোণ আঁকতে চাঁদা লাগে।', 'Setting the slope of a ramp or stairs, tilting a solar panel towards the sun, drawing and design: drawing exact angles needs a protractor.', 'ضبط ميل منحدر أو درج، وإمالة لوح شمسي نحو الشمس، والرسم والتصميم: رسم زوايا دقيقة يحتاج إلى منقلة.'),
      rule: T('একটি রশ্মি OA আঁকো।\nচাঁদার কেন্দ্রবিন্দু O-তে আর শূন্য দাগ OA বরাবর রাখো।\nযে সারিতে OA-র দিকে 0 আছে, সেই সারিতে গুনে প্রয়োজনীয় দাগে বিন্দু দাও।\nচাঁদা সরিয়ে O থেকে ওই বিন্দু দিয়ে রশ্মি OB আঁকো: ∠AOB তৈরি।', 'Draw a ray OA.\nPut the protractor\'s centre on O and its zero line along OA.\nCount on the scale that starts at 0 on the OA side, and mark a point at the required degree.\nRemove the protractor and draw ray OB from O through the point: ∠AOB is made.', 'ارسم شعاعًا OA.\nضع مركز المنقلة على O وخط الصفر على امتداد OA.\nعُدّ على التدريج الذي يبدأ بـ 0 من جهة OA، وضع نقطة عند الدرجة المطلوبة.\nأبعد المنقلة وارسم الشعاع OB من O مرورًا بالنقطة: تكوّنت ∠AOB.'),
    },
  ],
  examples: [
    {
      q: T('6 সেমি দৈর্ঘ্যের একটি রেখাংশ আঁকো।', 'Draw a segment 6 cm long.', 'ارسم قطعة مستقيمة طولها 6 سم.'),
      steps: [
        T('খাতায় রুলার রেখে পেন্সিল দিয়ে রুলারের 0 দাগে একটি বিন্দু A দাও।', 'Lay the ruler on the notebook and mark point A at the ruler\'s 0.', 'ضع المسطرة على الدفتر وعلّم النقطة A عند صفر المسطرة.'),
        T('রুলারের 6 দাগে আরেকটি বিন্দু B দাও।', 'Mark another point B at the ruler\'s 6.', 'علّم نقطة أخرى B عند العلامة 6.'),
        T('রুলার বরাবর A ও B যোগ করো।', 'Join A and B along the ruler.', 'صِل A وB على امتداد المسطرة.'),
      ],
      ans: T('AB = 6 সেমি রেখাংশ আঁকা হলো।', 'Segment AB = 6 cm is drawn.', 'رُسمت القطعة AB = 6 سم.'),
    },
    {
      q: T('8 সেমি দৈর্ঘ্যের রেখাংশ PQ-কে সমান 4 ভাগ করলে প্রতিটি ভাগ কত লম্বা হবে? কীভাবে আঁকবে?', 'If segment PQ of 8 cm is divided into 4 equal parts, how long is each part? How do you draw it?', 'إذا قُسّمت القطعة PQ التي طولها 8 سم إلى 4 أجزاء متساوية، فكم طول كل جزء؟ وكيف ترسمها؟'),
      steps: [
        T('প্রথমে PQ-কে সমদ্বিখণ্ডিত করি। মধ্যবিন্দু M, PM = MQ = 4 সেমি।', 'First bisect PQ. The midpoint is M, PM = MQ = 4 cm.', 'أولًا ننصّف PQ. المنتصف M، وPM = MQ = 4 سم.'),
        T('এবার PM ও MQ প্রতিটিকে আবার সমদ্বিখণ্ডিত করি।', 'Now bisect PM and MQ each again.', 'الآن ننصّف كلًّا من PM وMQ مرة أخرى.'),
        T('প্রতি ভাগ = 8 ÷ 4 = 2 সেমি।', 'Each part = 8 ÷ 4 = 2 cm.', 'كل جزء = 8 ÷ 4 = 2 سم.'),
      ],
      ans: T('প্রতিটি ভাগ 2 সেমি', 'Each part is 2 cm', 'كل جزء 2 سم'),
    },
    {
      q: T('চাঁদা ব্যবহার করে 75° কোণ আঁকো।', 'Draw a 75° angle with a protractor.', 'ارسم زاوية 75° بالمنقلة.'),
      steps: [
        T('OA রশ্মি আঁকো।', 'Draw ray OA.', 'ارسم الشعاع OA.'),
        T('চাঁদার কেন্দ্র O-তে, শূন্য দাগ OA বরাবর রাখো।', 'Put the protractor\'s centre on O, zero line along OA.', 'ضع مركز المنقلة على O وخط الصفر على امتداد OA.'),
        T('OA-র দিকের 0 থেকে গুনে 75 দাগে বিন্দু B দাও (70-এর পরের 5টি ছোট দাগ)।', 'Counting from the 0 on the OA side, mark point B at 75 (5 small marks after 70).', 'عُدّ من صفر جهة OA وعلّم النقطة B عند 75 (5 علامات صغيرة بعد 70).'),
        T('O ও B যোগ করো।', 'Join O and B.', 'صِل O وB.'),
      ],
      ans: T('∠AOB = 75° (সূক্ষ্মকোণ)', '∠AOB = 75° (an acute angle)', '∠AOB = 75° (زاوية حادة)'),
    },
  ],
  problems: [
    {
      q: T('10 সেমি দৈর্ঘ্যের একটি রেখাংশকে সমদ্বিখণ্ডিত করলে প্রতিটি অংশ কত সেমি? (খাতায় এঁকেও দেখো।)', 'If a 10 cm segment is bisected, how long is each part in cm? (Draw it in your notebook too.)', 'إذا نُصّفت قطعة طولها 10 سم، فكم طول كل جزء بالسنتيمتر؟ (ارسمها في دفترك أيضًا.)'),
      a: { n: 5 },
      steps: [
        { p: T('সমদ্বিখণ্ডিত মানে কয়টি সমান ভাগ?', 'Bisected means how many equal parts?', 'التنصيف يعني كم جزءًا متساويًا؟'), a: { n: 2 },
          h: [T('"দ্বি" মানে দুই।', '"Bi" means two.', '"تنصيف" من النصف.')], e: T('সমান 2 ভাগ।', '2 equal parts.', 'جزءان متساويان.') },
        { p: T('10 ÷ 2 = ?', '10 ÷ 2 = ?', '10 ÷ 2 = ؟'), a: { n: 5 },
          h: [T('অর্ধেক করো।', 'Halve it.', 'خذ النصف.')], e: T('প্রতিটি অংশ 5 সেমি।', 'Each part is 5 cm.', 'كل جزء 5 سم.') },
      ],
    },
    {
      q: T('12 সেমি রেখাংশকে সমদ্বিখণ্ডকের সাহায্যে সমান 4 ভাগ করলে প্রতিটি ভাগ কত সেমি?', 'Using bisectors, a 12 cm segment is divided into 4 equal parts. How long is each part in cm?', 'باستعمال المنصِّفات تُقسَّم قطعة طولها 12 سم إلى 4 أجزاء متساوية. كم طول كل جزء؟'),
      a: { n: 3 },
      steps: [
        { p: T('প্রথমবার সমদ্বিখণ্ডিত করলে প্রতিটি অর্ধেক কত?', 'After bisecting once, how long is each half?', 'بعد التنصيف الأول، كم طول كل نصف؟'), a: { n: 6 },
          h: [T('12-এর অর্ধেক।', 'Half of 12.', 'نصف 12.')], e: T('12 ÷ 2 = 6 সেমি।', '12 ÷ 2 = 6 cm.', '12 ÷ 2 = 6 سم.') },
        { p: T('প্রতি অর্ধেককে আবার সমদ্বিখণ্ডিত করলে?', 'Bisecting each half again gives?', 'بتنصيف كل نصف مرة أخرى؟'), a: { n: 3 },
          h: [T('6-এর অর্ধেক।', 'Half of 6.', 'نصف 6.')], e: T('6 ÷ 2 = 3 সেমি। যাচাই: 4 × 3 = 12 ✓', '6 ÷ 2 = 3 cm. Check: 4 × 3 = 12 ✓', '6 ÷ 2 = 3 سم. تحقّق: 4 × 3 = 12 ✓') },
      ],
    },
    {
      q: T('রেখাংশ AB-এর সমদ্বিখণ্ডক আঁকতে কম্পাসে কত মাপ নেবে?', 'To draw the bisector of segment AB, what opening do you take on the compass?', 'لرسم منصِّف القطعة AB، ما الفتحة التي تأخذها بالفرجار؟'),
      a: { c: [T('AB-এর অর্ধেকের কম', 'less than half of AB', 'أقل من نصف AB'), T('AB-এর অর্ধেকের বেশি', 'more than half of AB', 'أكثر من نصف AB'), T('ঠিক অর্ধেক', 'exactly half', 'النصف تمامًا')], k: 1 },
      steps: [
        { p: T('অর্ধেকের কম মাপ নিলে A ও B থেকে আঁকা চাপগুলো কি একে অপরকে কাটবে?', 'If the opening is less than half, will the arcs from A and B cross?', 'إذا كانت الفتحة أقل من النصف، فهل يتقاطع القوسان المرسومان من A وB؟'), a: { c: [T('কাটবে', 'they will cross', 'سيتقاطعان'), T('কাটবে না', 'they won\'t cross', 'لن يتقاطعا')], k: 1 },
          h: [T('খাতায় চেষ্টা করে দেখো: ছোট মাপে দুই চাপ মাঝখানে পৌঁছায় কি?', 'Try in your notebook: with a small opening, do the two arcs reach the middle?', 'جرّب في دفترك: بفتحة صغيرة، هل يصل القوسان إلى المنتصف؟')], e: T('না। দুই চাপের মাঝে ফাঁক থেকে যায়, তাই P ও Q বিন্দু পাওয়া যায় না।', 'No. A gap stays between the arcs, so we can\'t get points P and Q.', 'لا. تبقى فجوة بين القوسين، فلا نحصل على النقطتين P وQ.') },
        { p: T('তাহলে কোন মাপ নিতে হবে?', 'So which opening must you take?', 'إذن أيّ فتحة يجب أن تأخذ؟'), a: { c: [T('AB-এর অর্ধেকের কম', 'less than half of AB', 'أقل من نصف AB'), T('AB-এর অর্ধেকের বেশি', 'more than half of AB', 'أكثر من نصف AB'), T('ঠিক অর্ধেক', 'exactly half', 'النصف تمامًا')], k: 1 },
          h: [T('ঠিক অর্ধেক নিলে চাপ শুধু AB-এর ওপরেই একটি বিন্দুতে ছোঁয়, ওপরে-নিচে কাটে না।', 'With exactly half, the arcs only touch at one point on AB; they don\'t cross above and below.', 'بالنصف تمامًا يتماسّ القوسان في نقطة واحدة على AB فقط، ولا يتقاطعان فوقها وتحتها.')], e: T('অর্ধেকের বেশি। তাহলে চাপগুলো AB-এর ওপরে ও নিচে দুই জায়গায় কাটে।', 'More than half. Then the arcs cross in two places, above and below AB.', 'أكثر من النصف. عندها يتقاطع القوسان في موضعين فوق AB وتحتها.') },
      ],
    },
    {
      q: T('চাঁদা দিয়ে ∠AOB = 110° আঁকা হবে। এটি কোন ধরনের কোণ?', '∠AOB = 110° is to be drawn with a protractor. What type of angle is it?', 'ستُرسم ∠AOB = 110° بالمنقلة. ما نوع هذه الزاوية؟'),
      a: { c: [T('সূক্ষ্মকোণ', 'acute', 'حادة'), T('স্থূলকোণ', 'obtuse', 'منفرجة'), T('সমকোণ', 'right', 'قائمة')], k: 1 },
      steps: [
        { p: T('চাঁদার কেন্দ্রবিন্দু কোথায় বসাবে?', 'Where do you place the protractor\'s centre?', 'أين تضع مركز المنقلة؟'), a: { c: [T('O বিন্দুতে', 'on point O', 'على النقطة O'), T('A বিন্দুতে', 'on point A', 'على النقطة A'), T('যেকোনো জায়গায়', 'anywhere', 'في أي مكان')], k: 0 },
          h: [T('কোণের শীর্ষবিন্দু কোনটি? ∠AOB-এর মাঝের অক্ষর।', 'Which is the vertex? The middle letter of ∠AOB.', 'ما الرأس؟ الحرف الأوسط في ∠AOB.')], e: T('শীর্ষবিন্দু O-তে।', 'On the vertex O.', 'على الرأس O.') },
        { p: T('শূন্য দাগ কোন বাহু বরাবর রাখবে?', 'Along which arm do you put the zero line?', 'على امتداد أيّ ضلع تضع خط الصفر؟'), a: { c: ['OA', 'OB'], k: 0 },
          h: [T('কোন বাহুটি আগে আঁকা আছে?', 'Which arm is already drawn?', 'أيّ ضلع مرسوم مسبقًا؟')], e: T('আগে আঁকা বাহু OA বরাবর।', 'Along OA, the arm already drawn.', 'على امتداد OA، الضلع المرسوم مسبقًا.') },
        { p: T('110° কোন ধরনের কোণ?', 'What type of angle is 110°?', 'ما نوع الزاوية 110°؟'), a: { c: [T('সূক্ষ্মকোণ', 'acute', 'حادة'), T('স্থূলকোণ', 'obtuse', 'منفرجة'), T('সমকোণ', 'right', 'قائمة')], k: 1 },
          h: [T('90° আর 180°-এর সাথে তুলনা করো।', 'Compare with 90° and 180°.', 'قارن بـ 90° و180°.')], e: T('90° < 110° < 180°, তাই স্থূলকোণ।', '90° < 110° < 180°, so obtuse.', '90° < 110° < 180°، إذن منفرجة.') },
      ],
    },
    {
      q: T('AB = 5 সেমি দেওয়া আছে। কম্পাস দিয়ে CD = AB আঁকা হলো। CD কত সেমি?', 'AB = 5 cm is given. CD = AB is drawn with a compass. How long is CD in cm?', 'معطى AB = 5 سم. رُسمت CD = AB بالفرجار. كم طول CD بالسنتيمتر؟'),
      a: { n: 5 },
      steps: [
        { p: T('মাপ এক জায়গা থেকে আরেক জায়গায় নিতে কোন যন্ত্র?', 'Which tool carries a length from one place to another?', 'ما الأداة التي تنقل الطول من مكان إلى آخر؟'), a: { c: [T('কম্পাস', 'compass', 'فرجار'), T('চাঁদা', 'protractor', 'منقلة'), T('সেট স্কয়ার', 'set square', 'مثلث رسم')], k: 0 },
          h: [T('যে যন্ত্রের দুই পা খোলা যায়।', 'The tool whose two legs open.', 'الأداة التي ينفتح ساقاها.')], e: T('কম্পাস।', 'The compass.', 'الفرجار.') },
        { p: T('CD-এর দৈর্ঘ্য কত সেমি?', 'What is the length of CD in cm?', 'كم طول CD بالسنتيمتر؟'), a: { n: 5 },
          h: [T('CD আর AB সমান।', 'CD and AB are equal.', 'CD وAB متساويتان.')], e: T('CD = AB = 5 সেমি।', 'CD = AB = 5 cm.', 'CD = AB = 5 سم.') },
      ],
    },
  ],
};
