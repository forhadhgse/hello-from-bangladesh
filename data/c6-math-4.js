(window.CHAPTERS['6-math'] = window.CHAPTERS['6-math'] || [])[3] = {
  title: T('বীজগণিতীয় রাশি', 'Algebraic Expressions', 'العبارات الجبرية'),
  why: T('যখন কোনো সংখ্যা জানা নেই বা বারবার বদলায়, তখন তাকে একটি অক্ষর দিয়ে লিখি। এতে একটা নিয়মে হাজারটা হিসাব হয়ে যায়। মোবাইল অ্যাপ আর কম্পিউটারও এভাবেই হিসাব করে।', 'When a number is unknown or keeps changing, we write it with a letter. Then one rule does a thousand calculations. Mobile apps and computers calculate this way too.', 'عندما يكون العدد مجهولًا أو متغيّرًا نكتبه بحرف. عندها تقوم قاعدة واحدة بألف حساب. وتطبيقات الهاتف والحواسيب تحسب بهذه الطريقة أيضًا.'),
  outcomes: [
    T('চলক কী বুঝে কথাকে বীজগণিতীয় রাশিতে লিখতে পারবে।', 'Understand variables and write words as algebraic expressions.', 'فهم المتغيّر وكتابة الكلام كعبارات جبرية.'),
    T('রাশির পদ, সহগ ও সূচক চিনতে পারবে।', 'Identify the terms, coefficients and exponents of an expression.', 'التعرّف على حدود العبارة ومعاملاتها وأُسسها.'),
    T('চলকের মান বসিয়ে রাশির মান বের করতে ও সদৃশ পদ যোগ-বিয়োগ করতে পারবে।', 'Find the value of an expression by substituting, and add and subtract like terms.', 'إيجاد قيمة العبارة بالتعويض، وجمع الحدود المتشابهة وطرحها.'),
  ],
  gloss: [
    ['বীজগণিত', 'algebra', 'الجَبْر', 'আল-জাবর'],
    ['চলক', 'variable', 'مُتَغَيِّر', 'মুতাগাইয়ির'],
    ['ধ্রুবক', 'constant', 'ثَابِت', 'সাবিত'],
    ['রাশি', 'expression', 'عِبَارَة', 'ইবারা'],
    ['পদ', 'term', 'حَدّ', 'হাদ্দ'],
    ['সহগ', 'coefficient', 'مُعَامِل', 'মুআমিল'],
    ['সূচক', 'exponent', 'أُسّ', 'উস'],
    ['সদৃশ পদ', 'like terms', 'حُدُودٌ مُتَشَابِهَة', 'হুদূদুন মুতাশাবিহা'],
  ],
  teacher: '"বীজগণিত" শব্দের আরবি মূল "আল-জাবর", যা মুহাম্মদ ইবনে মূসা আল-খাওয়ারিজমির বই থেকে এসেছে: শিক্ষার্থীদের ভাষা-শেখার সাথে এই গল্প যুক্ত করতে পারেন। ম্যাচবাক্স বা খাম দিয়ে "x" বোঝান; ভেতরে কাগজের টুকরো রেখে মান বদলান।',
  concepts: [
    {
      title: T('চলক: অজানা সংখ্যার নাম', 'Variables: names for unknown numbers', 'المتغيّر: اسم للعدد المجهول'),
      story: T('মামা একটা বন্ধ বাক্স আর পাশে 3টি আম রেখে বললেন, "বলো তো মোট কয়টি আম?" নাদিয়া বলল, "বাক্সে কয়টি আছে জানি না!" মামা বললেন, "তাহলে বাক্সের আমগুলোর নাম দাও x। মোট হলো x + 3।" বাক্স খুলে দেখা গেল 5টি, তাই মোট 8। পরের দিন বাক্সে ছিল 7টি, মোট 10। নিয়ম একটাই: x + 3।', 'Uncle placed a closed box and 3 mangoes beside it: "How many mangoes in total?" Nadia said, "I don\'t know how many are in the box!" Uncle said, "Then call the box\'s mangoes x. The total is x + 3." The box held 5, so the total was 8. Next day it held 7, total 10. One rule: x + 3.', 'وضع الخال صندوقًا مغلقًا و3 حبات مانجو بجانبه: "كم حبة مانجو إجمالًا؟" قالت نادية: "لا أعرف كم في الصندوق!" قال الخال: "إذن سمِّ مانجو الصندوق x. المجموع x + 3." كان في الصندوق 5، فالمجموع 8. وفي اليوم التالي 7، فالمجموع 10. القاعدة واحدة: x + 3.'),
      anim: 'algbox',
      apply: T('মোবাইল রিচার্জে প্রতি মিনিট 1 টাকা হলে m মিনিটে খরচ m টাকা। রিকশা ভাড়া "প্রথম কিলোমিটার 30 টাকা, পরের প্রতি কিলোমিটার 15 টাকা" = 30 + 15k। একই সূত্রে যেকোনো দূরত্বের ভাড়া!', 'If a call costs 1 taka per minute, m minutes cost m taka. A rickshaw fare "30 taka for the first km, 15 taka for each further km" = 30 + 15k. One formula gives the fare for any distance!', 'إذا كانت المكالمة بتاكا واحدة للدقيقة، فـ m دقيقة تكلّف m تاكا. أجرة الريكشا "30 تاكا لأول كيلومتر و15 لكل كيلومتر بعده" = 30 + 15k. صيغة واحدة تعطي الأجرة لأي مسافة!'),
      rule: T('যে অক্ষর প্রতীকের মান বদলাতে পারে তাকে চলক বলে (x, y, a, b…)। যে মান বদলায় না তা ধ্রুবক (3, 7…)।\nসংখ্যা, চলক ও চিহ্ন (+, −, ×, ÷) মিলে বীজগণিতীয় রাশি: x + 3, 4y − 2।\n3 × x লেখা হয় 3x।', 'A letter whose value can change is a variable (x, y, a, b…). A value that doesn\'t change is a constant (3, 7…).\nNumbers, variables and signs (+, −, ×, ÷) together make an algebraic expression: x + 3, 4y − 2.\n3 × x is written 3x.', 'الحرف الذي يمكن أن تتغيّر قيمته متغيّر (x، y، a، b…). والقيمة التي لا تتغيّر ثابت (3، 7…).\nالأعداد والمتغيّرات والإشارات (+، −، ×، ÷) معًا تكوّن عبارة جبرية: x + 3، 4y − 2.\n3 × x تُكتب 3x.'),
    },
    {
      title: T('পদ, সহগ ও সূচক', 'Terms, coefficients and exponents', 'الحدود والمعاملات والأُسس'),
      story: T('ট্রেনে যেমন আলাদা আলাদা বগি থাকে, রাশিতেও তেমন আলাদা অংশ থাকে, যাদের বলে পদ। + বা − চিহ্ন হলো বগির জোড়া। 5x² + 3y − 7 ট্রেনে তিনটি বগি। প্রথম বগি 5x²-এ 5 বলে "কতগুলো", x হলো চলক, আর মাথার ছোট্ট 2 বলে x-কে কতবার গুণ করতে হবে।', 'Just as a train has separate carriages, an expression has separate parts called terms. The + and − signs are the couplings. The train 5x² + 3y − 7 has three carriages. In the first carriage 5x², 5 says "how many", x is the variable, and the small 2 on top says how many times to multiply x.', 'كما يتكوّن القطار من عربات منفصلة، تتكوّن العبارة من أجزاء منفصلة تُسمّى الحدود. وإشارتا + و− هما الوصلات. القطار 5x² + 3y − 7 فيه ثلاث عربات. في العربة الأولى 5x² يقول 5 "كم مرة"، وx هو المتغيّر، و2 الصغير في الأعلى يقول كم مرة نضرب x في نفسه.'),
      anim: 'terms',
      apply: T('বর্গাকার জমির পাশ a মিটার হলে ক্ষেত্রফল a² বর্গমিটার; ঘনক বাক্সের আয়তন a³। সূচক দিয়ে বড় গুণফল ছোট করে লেখা যায়।', 'If a square plot has side a metres, its area is a² square metres; a cube box\'s volume is a³. Exponents write big products briefly.', 'إذا كان طول ضلع قطعة أرض مربعة a مترًا، فمساحتها a² مترًا مربعًا، وحجم صندوق مكعب a³. الأُسس تختصر كتابة الضرب الكبير.'),
      rule: T('+ বা − চিহ্ন দিয়ে আলাদা অংশগুলো পদ। 5x² + 3y − 7-এ পদ 3টি।\nপদের সংখ্যার অংশ সহগ (5x²-এ সহগ 5)। শুধু x লিখলে সহগ 1।\nx² = x × x, x³ = x × x × x। মাথার ছোট সংখ্যাটি সূচক বা ঘাত।', 'Parts separated by + or − are terms. 5x² + 3y − 7 has 3 terms.\nThe number part of a term is its coefficient (in 5x² it is 5). Plain x has coefficient 1.\nx² = x × x, x³ = x × x × x. The small raised number is the exponent or power.', 'الأجزاء المفصولة بـ + أو − هي الحدود. في 5x² + 3y − 7 ثلاثة حدود.\nالجزء العددي من الحد هو معامله (في 5x² المعامل 5). وx وحده معامله 1.\nx² = x × x، وx³ = x × x × x. العدد الصغير المرفوع هو الأُس أو القوة.'),
    },
    {
      title: T('সদৃশ পদের যোগ-বিয়োগ', 'Adding and subtracting like terms', 'جمع الحدود المتشابهة وطرحها'),
      story: T('বাজার থেকে ফিরে সুমন ঝুড়িতে রাখল 3টি আপেল আর 2টি কলা, পরে আরও 4টি আপেল, আর ছোট ভাই একটা কলা খেয়ে ফেলল। মা জিজ্ঞেস করলেন, "এখন কী আছে?" সুমন বলল, "আপেল 3 + 4 = 7টি, কলা 2 − 1 = 1টি।" আপেল আর কলা আলাদা গুনতে হয়, এদের যোগ করে "8টি আপেলকলা" বলা যায় না!', 'Back from the market, Sumon put 3 apples and 2 bananas in the basket, then 4 more apples, and his little brother ate a banana. Mother asked, "What is there now?" Sumon said, "Apples 3 + 4 = 7, bananas 2 − 1 = 1." Apples and bananas are counted separately; you can\'t add them into "8 apple-bananas"!', 'عاد سومن من السوق فوضع في السلة 3 تفاحات وموزتين، ثم 4 تفاحات أخرى، وأكل أخوه الصغير موزة. سألت الأم: "ماذا يوجد الآن؟" قال سومن: "التفاح 3 + 4 = 7، والموز 2 − 1 = 1." التفاح والموز يُعدّان منفصلين، ولا يمكن جمعهما في "8 تفاح-موز"!'),
      anim: 'like',
      apply: T('দোকানের হিসাবে চাল (c কেজি) আর ডাল (d কেজি) আলাদা যোগ হয়: 5c + 2d + 3c = 8c + 2d। দাম, ওজন, সংখ্যা: একই রকম জিনিসই শুধু একসাথে যোগ হয়।', 'In a shop\'s accounts rice (c kg) and lentils (d kg) are added separately: 5c + 2d + 3c = 8c + 2d. Prices, weights, counts: only things of the same kind add together.', 'في حسابات المتجر يُجمع الأرز (c كيلوغرام) والعدس (d كيلوغرام) منفصلين: 5c + 2d + 3c = 8c + 2d. الأسعار والأوزان والأعداد: فقط الأشياء من النوع نفسه تُجمع معًا.'),
      rule: T('যে পদগুলোর চলক ও সূচক হুবহু এক, তারা সদৃশ পদ (3a ও 4a; 2x² ও 5x²)।\nসদৃশ পদ যোগ-বিয়োগে শুধু সহগ যোগ-বিয়োগ হয়: 3a + 4a = 7a।\nঅসদৃশ পদ (a ও b) এক করা যায় না: উত্তর 7a + b।', 'Terms with exactly the same variables and exponents are like terms (3a and 4a; 2x² and 5x²).\nWhen adding or subtracting like terms only the coefficients change: 3a + 4a = 7a.\nUnlike terms (a and b) can\'t be combined: the answer is 7a + b.', 'الحدود التي لها المتغيّرات والأُسس نفسها تمامًا حدود متشابهة (3a و4a؛ 2x² و5x²).\nعند جمع الحدود المتشابهة أو طرحها تتغيّر المعاملات فقط: 3a + 4a = 7a.\nالحدود غير المتشابهة (a وb) لا تُدمج: الجواب 7a + b.'),
    },
  ],
  examples: [
    {
      q: T('কথাকে রাশিতে লেখো: "একটি সংখ্যার 3 গুণ থেকে 5 কম"।', 'Write as an expression: "5 less than 3 times a number".', 'اكتب كعبارة: "أقل من ثلاثة أمثال عدد بـ5".'),
      steps: [
        T('অজানা সংখ্যাটি ধরি x।', 'Let the unknown number be x.', 'لنفرض العدد المجهول x.'),
        T('3 গুণ: 3x। তার থেকে 5 কম: 3x − 5।', '3 times: 3x. 5 less than that: 3x − 5.', 'ثلاثة أمثاله: 3x. أقل منها بـ5: 3x − 5.'),
      ],
      ans: T('3x − 5', '3x − 5', '3x − 5'),
    },
    {
      q: T('x = 4 হলে 2x + 7-এর মান কত?', 'If x = 4, what is the value of 2x + 7?', 'إذا كان x = 4، فما قيمة 2x + 7؟'),
      steps: [
        T('2x মানে 2 × x = 2 × 4 = 8।', '2x means 2 × x = 2 × 4 = 8.', '2x تعني 2 × x = 2 × 4 = 8.'),
        T('8 + 7 = 15।', '8 + 7 = 15.', '8 + 7 = 15.'),
      ],
      ans: T('15', '15', '15'),
    },
    {
      q: T('সরল করো: 5a + 3b − 2a + b', 'Simplify: 5a + 3b − 2a + b', 'بسّط: 5a + 3b − 2a + b'),
      steps: [
        T('a-যুক্ত পদ একসাথে: 5a − 2a = 3a।', 'Group the a terms: 5a − 2a = 3a.', 'نجمع حدود a: 5a − 2a = 3a.'),
        T('b-যুক্ত পদ একসাথে: 3b + b = 3b + 1b = 4b।', 'Group the b terms: 3b + b = 3b + 1b = 4b.', 'نجمع حدود b: 3b + b = 3b + 1b = 4b.'),
      ],
      ans: T('3a + 4b', '3a + 4b', '3a + 4b'),
    },
  ],
  problems: [
    {
      q: T('রাশেদের বয়স x বছর। তার বাবার বয়স রাশেদের বয়সের 4 গুণের চেয়ে 2 বছর বেশি। বাবার বয়স রাশিতে লেখো।', 'Rashed is x years old. His father is 2 years more than 4 times Rashed\'s age. Write the father\'s age as an expression.', 'عمر راشد x سنة. عمر أبيه أكبر من أربعة أمثال عمر راشد بسنتين. اكتب عمر الأب كعبارة.'),
      a: { s: ['4x+2', '2+4x', '4*x+2'], ph: 'যেমন 3x+1' },
      steps: [
        { p: T('রাশেদের বয়সের 4 গুণ রাশিতে কী?', 'What is 4 times Rashed\'s age as an expression?', 'ما أربعة أمثال عمر راشد كعبارة؟'), a: { s: ['4x', '4*x', 'x4'], ph: 'যেমন 2y' },
          h: [T('4 × x কে সংক্ষেপে কীভাবে লিখি?', 'How do we write 4 × x briefly?', 'كيف نكتب 4 × x باختصار؟')], e: T('4 × x = 4x।', '4 × x = 4x.', '4 × x = 4x.') },
        { p: T('তার চেয়ে 2 বেশি: পুরো রাশিটি লেখো।', '2 more than that: write the whole expression.', 'أكبر منها بـ2: اكتب العبارة كاملة.'), a: { s: ['4x+2', '2+4x', '4*x+2'] },
          h: [T('"বেশি" মানে যোগ।', '"More" means add.', '"أكبر" تعني الجمع.')], e: T('4x + 2। যেমন রাশেদের বয়স 10 হলে বাবার 42।', '4x + 2. For example, if Rashed is 10, his father is 42.', '4x + 2. مثلًا إذا كان راشد في العاشرة، فأبوه في الثانية والأربعين.') },
      ],
    },
    {
      q: T('x = 3 হলে 5x − 4-এর মান কত?', 'If x = 3, what is the value of 5x − 4?', 'إذا كان x = 3، فما قيمة 5x − 4؟'),
      a: { n: 11 },
      steps: [
        { p: T('5x মানে 5 × x। x = 3 বসালে 5x = ?', '5x means 5 × x. With x = 3, 5x = ?', '5x تعني 5 × x. عند x = 3، 5x = ؟'), a: { n: 15 },
          h: [T('5 × 3।', '5 × 3.', '5 × 3.')], e: T('5 × 3 = 15।', '5 × 3 = 15.', '5 × 3 = 15.') },
        { p: T('15 − 4 = ?', '15 − 4 = ?', '15 − 4 = ؟'), a: { n: 11 },
          h: [T('15 থেকে 4 বাদ।', 'Take 4 from 15.', 'اطرح 4 من 15.')], e: T('15 − 4 = 11।', '15 − 4 = 11.', '15 − 4 = 11.') },
      ],
    },
    {
      q: T('রাশি: 6a³ − 2b + 9। 6a³ পদের সূচক কত?', 'Expression: 6a³ − 2b + 9. What is the exponent in the term 6a³?', 'العبارة: 6a³ − 2b + 9. ما الأُس في الحد 6a³؟'),
      a: { n: 3 },
      steps: [
        { p: T('রাশিতে মোট কয়টি পদ?', 'How many terms are in the expression?', 'كم حدًا في العبارة؟'), a: { n: 3 },
          h: [T('+ বা − চিহ্ন দিয়ে আলাদা অংশগুলো গোনো।', 'Count the parts separated by + or −.', 'عُدّ الأجزاء المفصولة بـ + أو −.')], e: T('6a³, −2b, 9: মোট 3টি পদ।', '6a³, −2b, 9: 3 terms in all.', '6a³، −2b، 9: ثلاثة حدود.') },
        { p: T('6a³ পদের সহগ কত?', 'What is the coefficient of 6a³?', 'ما معامل الحد 6a³؟'), a: { n: 6 },
          h: [T('চলকের আগের সংখ্যাটি।', 'The number in front of the variable.', 'العدد الذي قبل المتغيّر.')], e: T('সহগ 6।', 'The coefficient is 6.', 'المعامل 6.') },
        { p: T('6a³ পদের সূচক কত?', 'What is the exponent of 6a³?', 'ما أُس الحد 6a³؟'), a: { n: 3 },
          h: [T('a-এর মাথায় ছোট সংখ্যাটি।', 'The small number on top of a.', 'العدد الصغير فوق a.')], e: T('সূচক 3, অর্থাৎ a × a × a।', 'The exponent is 3, meaning a × a × a.', 'الأُس 3، أي a × a × a.') },
      ],
    },
    {
      q: T('সরল করো: 8m + 3n − 5m + 2n', 'Simplify: 8m + 3n − 5m + 2n', 'بسّط: 8m + 3n − 5m + 2n'),
      a: { s: ['3m+5n', '5n+3m'], ph: 'যেমন 2a+b' },
      steps: [
        { p: T('m-যুক্ত পদ: 8m − 5m = ?', 'The m terms: 8m − 5m = ?', 'حدود m: 8m − 5m = ؟'), a: { s: ['3m'], ph: 'যেমন 4m' },
          h: [T('শুধু সহগ বিয়োগ করো: 8 − 5।', 'Subtract only the coefficients: 8 − 5.', 'اطرح المعاملات فقط: 8 − 5.')], e: T('8 − 5 = 3, তাই 3m।', '8 − 5 = 3, so 3m.', '8 − 5 = 3، إذن 3m.') },
        { p: T('n-যুক্ত পদ: 3n + 2n = ?', 'The n terms: 3n + 2n = ?', 'حدود n: 3n + 2n = ؟'), a: { s: ['5n'], ph: 'যেমন 4n' },
          h: [T('3 + 2।', '3 + 2.', '3 + 2.')], e: T('3 + 2 = 5, তাই 5n।', '3 + 2 = 5, so 5n.', '3 + 2 = 5، إذن 5n.') },
        { p: T('এখন দুটো মিলিয়ে উত্তর লেখো।', 'Now write the answer combining both.', 'الآن اكتب الجواب بجمع الاثنين.'), a: { s: ['3m+5n', '5n+3m'] },
          h: [T('m আর n সদৃশ নয়, তাই + চিহ্ন দিয়ে পাশাপাশি লেখো।', 'm and n are unlike, so write them side by side with +.', 'm وn غير متشابهين، فاكتبهما متجاورين بإشارة +.')], e: T('3m + 5n।', '3m + 5n.', '3m + 5n.') },
      ],
    },
    {
      q: T('একটি কলমের দাম a টাকা, একটি খাতার দাম b টাকা। 3টি কলম ও 2টি খাতার মোট দাম কত? a = 10 এবং b = 25 হলে মান বের করো।', 'A pen costs a taka and a notebook b taka. What is the total cost of 3 pens and 2 notebooks? Find the value when a = 10 and b = 25.', 'ثمن القلم a تاكا وثمن الدفتر b تاكا. ما ثمن 3 أقلام ودفترين؟ أوجد القيمة عندما a = 10 وb = 25.'),
      a: { n: 80 },
      steps: [
        { p: T('3টি কলমের দাম রাশিতে কী?', 'What is the cost of 3 pens as an expression?', 'ما ثمن 3 أقلام كعبارة؟'), a: { s: ['3a', '3*a'], ph: 'যেমন 2x' },
          h: [T('একটির দাম a, তিনটির?', 'One costs a; three?', 'الواحد ثمنه a؛ والثلاثة؟')], e: T('3 × a = 3a।', '3 × a = 3a.', '3 × a = 3a.') },
        { p: T('মোট দাম রাশিতে লেখো।', 'Write the total cost as an expression.', 'اكتب الثمن الكلي كعبارة.'), a: { s: ['3a+2b', '2b+3a'] },
          h: [T('2টি খাতার দাম 2b। এবার যোগ করো।', '2 notebooks cost 2b. Now add.', 'ثمن دفترين 2b. الآن اجمع.')], e: T('3a + 2b।', '3a + 2b.', '3a + 2b.') },
        { p: T('a = 10, b = 25 বসালে মোট কত টাকা?', 'With a = 10 and b = 25, how many taka in total?', 'عند a = 10 وb = 25، كم تاكا إجمالًا؟'), a: { n: 80 },
          h: [T('3 × 10 = ? আর 2 × 25 = ?', '3 × 10 = ? and 2 × 25 = ?', '3 × 10 = ؟ و2 × 25 = ؟')], e: T('30 + 50 = 80 টাকা।', '30 + 50 = 80 taka.', '30 + 50 = 80 تاكا.') },
      ],
    },
  ],
};
