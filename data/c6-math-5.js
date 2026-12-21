(window.CHAPTERS['6-math'] = window.CHAPTERS['6-math'] || [])[4] = {
  title: T('সরল সমীকরণ', 'Simple Equations', 'المعادلات البسيطة'),
  why: T('"কত টাকা নিয়ে বাজারে গিয়েছিলাম?" "সংখ্যাটা কত ছিল?" এমন ধাঁধা সমাধানের সবচেয়ে সহজ যন্ত্র সমীকরণ। অজানাকে x ধরে দাঁড়িপাল্লার মতো দুই পাশ সমান রেখে উত্তর খুঁজি।', '"How much money did I take to the market?" "What was the number?" Equations are the easiest tool for such puzzles. Call the unknown x and keep both sides balanced like a scale to find the answer.', '"كم من المال أخذت إلى السوق؟" "ما العدد؟" المعادلات أسهل أداة لحلّ مثل هذه الألغاز. نسمّي المجهول x ونُبقي الطرفين متوازنين كالميزان لنجد الجواب.'),
  outcomes: [
    T('সমীকরণ কী এবং এর দুই পক্ষ চিনতে পারবে।', 'Explain what an equation is and identify its two sides.', 'شرح ما المعادلة والتعرّف على طرفيها.'),
    T('যোগ, বিয়োগ, গুণ, ভাগের নিয়ম দিয়ে এক চলকের সরল সমীকরণ সমাধান করতে পারবে।', 'Solve one-variable simple equations using the rules of adding, subtracting, multiplying and dividing.', 'حلّ معادلات بسيطة بمتغيّر واحد باستعمال قواعد الجمع والطرح والضرب والقسمة.'),
    T('বাস্তব সমস্যা থেকে সমীকরণ গঠন করে সমাধান ও যাচাই করতে পারবে।', 'Form an equation from a real problem, solve it and check the answer.', 'تكوين معادلة من مسألة واقعية وحلّها والتحقّق من الجواب.'),
  ],
  gloss: [
    ['সমীকরণ', 'equation', 'مُعَادَلَة', 'মুআদালা'],
    ['সমাধান', 'solution', 'حَلّ', 'হাল্ল'],
    ['পক্ষ', 'side', 'طَرَف', 'তারাফ'],
    ['সমান', 'equals', 'يُسَاوِي', 'ইউসাউই'],
    ['অজ্ঞাত রাশি', 'unknown', 'مَجْهُول', 'মাজহূল'],
    ['যাচাই', 'check', 'تَحَقُّق', 'তাহাক্কুক'],
    ['দাঁড়িপাল্লা', 'balance scale', 'مِيزَان', 'মিযান'],
  ],
  teacher: 'সম্ভব হলে শ্রেণিতে একটি দাঁড়িপাল্লা বা হ্যাঙ্গার-স্কেল আনুন। প্রতিটি সমাধানের পর শিক্ষার্থীদের দিয়ে উত্তরটি মূল সমীকরণে বসিয়ে যাচাই করানো অভ্যাস করান।',
  concepts: [
    {
      title: T('সমীকরণ মানে সমান দাঁড়িপাল্লা', 'An equation is a balanced scale', 'المعادلة ميزان متوازن'),
      story: T('মুদি দোকানে দাঁড়িপাল্লার এক পাশে একটা মোড়ানো প্যাকেট আর 3টি এক কেজির বাটখারা, অন্য পাশে 8টি বাটখারা। পাল্লা একদম সমান। দোকানি জিজ্ঞেস করলেন, "বলো তো প্যাকেটের ওজন কত?" ইমন ভাবল, দুই পাশ থেকে 3টি করে বাটখারা সরালেও পাল্লা সমান থাকবে। তখন প্যাকেট একা আর অন্য পাশে 5টি। প্যাকেট 5 কেজি!', 'At the grocer\'s, one side of the scale holds a wrapped packet and three 1 kg weights; the other holds 8 weights. The scale is exactly level. The grocer asked, "What does the packet weigh?" Emon thought: if I take 3 weights off each side, it stays level. Then the packet is alone, against 5 weights. The packet is 5 kg!', 'في البقالة، على أحد طرفي الميزان علبة مغلّفة و3 أثقال كلٌّ منها كيلوغرام، وعلى الطرف الآخر 8 أثقال. الميزان متوازن تمامًا. سأل البقّال: "كم وزن العلبة؟" فكّر إيمون: إذا رفعت 3 أثقال من كل طرف يبقى متوازنًا. عندها تبقى العلبة وحدها مقابل 5 أثقال. وزن العلبة 5 كيلوغرامات!'),
      anim: 'balance1',
      apply: T('কোনো জিনিসের অজানা দাম, ওজন বা সংখ্যা বের করতে: "কিছু টাকা থেকে 45 টাকা খরচের পর 30 টাকা থাকল" → x − 45 = 30।', 'To find an unknown price, weight or number: "After spending 45 taka from some money, 30 taka was left" → x − 45 = 30.', 'لإيجاد ثمن أو وزن أو عدد مجهول: "بعد إنفاق 45 تاكا من مبلغ ما بقي 30 تاكا" ← x − 45 = 30.'),
      rule: T('চলক, চিহ্ন ও সমান চিহ্ন (=) যুক্ত গাণিতিক বাক্যকে সমীকরণ বলে। = চিহ্নের বামে বামপক্ষ, ডানে ডানপক্ষ।\nদুই পক্ষে একই সংখ্যা যোগ বা বিয়োগ করলে সমতা থাকে।\nচলকের সর্বোচ্চ সূচক 1 হলে তা সরল সমীকরণ।', 'A mathematical sentence with a variable, signs and an equals sign (=) is an equation. Left of = is the left side, right of it the right side.\nAdding or subtracting the same number on both sides keeps the balance.\nIf the variable\'s highest power is 1, it is a simple (linear) equation.', 'الجملة الرياضية التي فيها متغيّر وإشارات وعلامة يساوي (=) معادلة. ما على يسار = هو الطرف الأيسر، وما على يمينها الطرف الأيمن.\nجمع العدد نفسه أو طرحه من الطرفين يحافظ على التوازن.\nإذا كان أعلى أُس للمتغيّر 1 فهي معادلة بسيطة (خطية).'),
    },
    {
      title: T('গুণ ও ভাগের সমীকরণ', 'Equations with multiplying and dividing', 'معادلات الضرب والقسمة'),
      story: T('দুটি একই রকম খেলনা-গাড়ির বাক্সের মোট দাম 10 ডলার, পাল্লার এক পাশে দুই বাক্স (2x), অন্য পাশে 10। খালা দুবাই থেকে ফোনে জিজ্ঞেস করলেন, "একটার দাম কত?" শিফা বলল, "দুই পাশকেই অর্ধেক করি: এক বাক্স আর 5। একটার দাম 5 ডলার!"', 'Two identical toy-car boxes cost 10 dollars together: two boxes (2x) on one side of the scale, 10 on the other. Aunty phoned from Dubai: "How much is one?" Shifa said, "Halve both sides: one box and 5. One costs 5 dollars!"', 'صندوقان متماثلان من السيارات الصغيرة ثمنهما معًا 10 دولارات: صندوقان (2x) على طرف الميزان و10 على الطرف الآخر. اتصلت الخالة من دبي: "كم ثمن الواحد؟" قالت شيفا: "ننصّف الطرفين: صندوق واحد مقابل 5. ثمن الواحد 5 دولارات!"'),
      anim: 'balance2',
      apply: T('কয়েকটি সমান জিনিসের মোট দাম জানা থাকলে একটির দাম, কয়েকজনের মধ্যে সমান ভাগ, কোনো সংখ্যার অংশ জানা থাকলে পুরো সংখ্যা: এসব গুণ-ভাগের সমীকরণে বের হয়।', 'Finding the price of one item from the total for several, equal sharing among people, or a whole number from a known part: these come from equations with multiplying and dividing.', 'إيجاد ثمن قطعة واحدة من ثمن عدة قطع، والتقسيم المتساوي بين الناس، وإيجاد العدد كاملًا من جزء معلوم منه: كلها تأتي من معادلات الضرب والقسمة.'),
      rule: T('দুই পক্ষকে একই সংখ্যা (শূন্য নয়) দিয়ে গুণ বা ভাগ করলে সমতা থাকে।\n2x = 10 → দুই পক্ষকে 2 দিয়ে ভাগ → x = 5।\n{x/3} = 8 → দুই পক্ষকে 3 দিয়ে গুণ → x = 24।\nসবসময় যাচাই করো: উত্তর বসিয়ে দুই পক্ষ সমান হয় কি না।', 'Multiplying or dividing both sides by the same non-zero number keeps the balance.\n2x = 10 → divide both sides by 2 → x = 5.\n{x/3} = 8 → multiply both sides by 3 → x = 24.\nAlways check: substitute the answer and see if both sides are equal.', 'ضرب الطرفين أو قسمتهما على العدد نفسه (غير الصفر) يحافظ على التوازن.\n2x = 10 ← نقسم الطرفين على 2 ← x = 5.\n{x/3} = 8 ← نضرب الطرفين في 3 ← x = 24.\nتحقّق دائمًا: عوّض بالجواب وانظر هل يتساوى الطرفان.'),
    },
    {
      title: T('কথা থেকে সমীকরণ', 'From words to an equation', 'من الكلام إلى المعادلة'),
      story: T('দাদি একটা ধাঁধা দিলেন: "আমি একটা সংখ্যা ভাবলাম। তার সাথে 12 যোগ করলে হয় 30। সংখ্যাটা কত?" রাফি খাতায় লিখল: সংখ্যাটা x। x + 12 = 30। দুই পক্ষ থেকে 12 বিয়োগ: x = 18। যাচাই: 18 + 12 = 30 ✓। দাদি খুশি!', 'Grandma gave a riddle: "I thought of a number. Add 12 and you get 30. What is the number?" Rafi wrote: the number is x. x + 12 = 30. Subtract 12 from both sides: x = 18. Check: 18 + 12 = 30 ✓. Grandma was happy!', 'قدّمت الجدة لغزًا: "فكّرت في عدد. إذا أضفت إليه 12 صار 30. ما العدد؟" كتب رافي: العدد x. x + 12 = 30. نطرح 12 من الطرفين: x = 18. تحقّق: 18 + 12 = 30 ✓. فرحت الجدة!'),
      anim: 'algbox',
      apply: T('বয়সের ধাঁধা, বাজারের হিসাব, মোবাইল ডেটা কত বাকি, বিদেশে বেতন থেকে কত পাঠানো যাবে: কথাগুলোকে সমীকরণে লিখতে পারলে অর্ধেক সমাধান হয়ে যায়।', 'Age puzzles, market accounts, how much mobile data is left, how much of a salary abroad can be sent home: once the words become an equation, the problem is half solved.', 'ألغاز الأعمار، وحسابات السوق، وكم بقي من بيانات الهاتف، وكم يمكن إرساله من راتب في الخارج: عندما يتحوّل الكلام إلى معادلة يكون نصف الحل قد تمّ.'),
      rule: T('ধাপ ১: অজানা রাশিটিকে x ধরো।\nধাপ ২: প্রশ্নের শর্ত অনুযায়ী সমীকরণ লেখো ("যোগ/বেশি" → +, "বিয়োগ/কম" → −, "গুণ" → ×, "ভাগ/অংশ" → ÷)।\nধাপ ৩: সমাধান করো। ধাপ ৪: মূল কথায় বসিয়ে যাচাই করো।', 'Step 1: let the unknown be x.\nStep 2: write the equation from the conditions ("add/more" → +, "subtract/less" → −, "times" → ×, "divide/part" → ÷).\nStep 3: solve. Step 4: check in the original words.', 'الخطوة 1: لنفرض المجهول x.\nالخطوة 2: اكتب المعادلة من الشروط ("أضف/أكثر" ← +، "اطرح/أقل" ← −، "أمثال" ← ×، "اقسم/جزء" ← ÷).\nالخطوة 3: حلّ. الخطوة 4: تحقّق في الكلام الأصلي.'),
    },
  ],
  examples: [
    {
      q: T('সমাধান করো: x + 7 = 15', 'Solve: x + 7 = 15', 'حلّ: x + 7 = 15'),
      steps: [
        T('x-কে একা রাখতে দুই পক্ষ থেকে 7 বিয়োগ করি: x + 7 − 7 = 15 − 7।', 'To leave x alone, subtract 7 from both sides: x + 7 − 7 = 15 − 7.', 'لنُبقي x وحده نطرح 7 من الطرفين: x + 7 − 7 = 15 − 7.'),
        T('x = 8। যাচাই: 8 + 7 = 15 ✓', 'x = 8. Check: 8 + 7 = 15 ✓', 'x = 8. تحقّق: 8 + 7 = 15 ✓'),
      ],
      ans: T('x = 8', 'x = 8', 'x = 8'),
    },
    {
      q: T('সমাধান করো: 3x − 4 = 11', 'Solve: 3x − 4 = 11', 'حلّ: 3x − 4 = 11'),
      steps: [
        T('দুই পক্ষে 4 যোগ করি: 3x = 15।', 'Add 4 to both sides: 3x = 15.', 'نضيف 4 إلى الطرفين: 3x = 15.'),
        T('দুই পক্ষকে 3 দিয়ে ভাগ করি: x = 5।', 'Divide both sides by 3: x = 5.', 'نقسم الطرفين على 3: x = 5.'),
        T('যাচাই: 3 × 5 − 4 = 15 − 4 = 11 ✓', 'Check: 3 × 5 − 4 = 15 − 4 = 11 ✓', 'تحقّق: 3 × 5 − 4 = 15 − 4 = 11 ✓'),
      ],
      ans: T('x = 5', 'x = 5', 'x = 5'),
    },
    {
      q: T('একটি খাতা ও একটি কলমের দাম মিলে 55 টাকা। খাতার দাম কলমের দামের চেয়ে 25 টাকা বেশি। কলমের দাম কত?', 'A notebook and a pen cost 55 taka together. The notebook costs 25 taka more than the pen. How much is the pen?', 'ثمن دفتر وقلم معًا 55 تاكا. الدفتر أغلى من القلم بـ25 تاكا. كم ثمن القلم؟'),
      steps: [
        T('কলমের দাম x টাকা ধরি। খাতার দাম x + 25।', 'Let the pen cost x taka. The notebook costs x + 25.', 'لنفرض ثمن القلم x تاكا. ثمن الدفتر x + 25.'),
        T('সমীকরণ: x + (x + 25) = 55, অর্থাৎ 2x + 25 = 55।', 'Equation: x + (x + 25) = 55, that is 2x + 25 = 55.', 'المعادلة: x + (x + 25) = 55، أي 2x + 25 = 55.'),
        T('25 বিয়োগ: 2x = 30। 2 দিয়ে ভাগ: x = 15।', 'Subtract 25: 2x = 30. Divide by 2: x = 15.', 'نطرح 25: 2x = 30. نقسم على 2: x = 15.'),
        T('যাচাই: কলম 15, খাতা 40, মোট 55 ✓', 'Check: pen 15, notebook 40, total 55 ✓', 'تحقّق: القلم 15، والدفتر 40، والمجموع 55 ✓'),
      ],
      ans: T('কলমের দাম 15 টাকা', 'The pen costs 15 taka', 'ثمن القلم 15 تاكا'),
    },
  ],
  problems: [
    {
      q: T('সমাধান করো: x − 6 = 10', 'Solve: x − 6 = 10', 'حلّ: x − 6 = 10'),
      a: { n: 16, ph: 'x = ?' },
      steps: [
        { p: T('x-কে একা রাখতে দুই পক্ষে কত যোগ করবে?', 'To leave x alone, what do you add to both sides?', 'لتُبقي x وحده، ماذا تضيف إلى الطرفين؟'), a: { n: 6 },
          h: [T('x থেকে কী বিয়োগ হয়েছে? সেটাকে "বাতিল" করতে উল্টো কাজ লাগবে।', 'What was subtracted from x? Undo it with the opposite operation.', 'ماذا طُرح من x؟ ألغِه بالعملية المعاكسة.')], e: T('−6 বাতিল করতে +6। দুই পক্ষে 6 যোগ করি।', 'To undo −6, add 6. Add 6 to both sides.', 'لإلغاء −6 نضيف 6 إلى الطرفين.') },
        { p: T('x = 10 + 6 = ?', 'x = 10 + 6 = ?', 'x = 10 + 6 = ؟'), a: { n: 16 },
          h: [T('যোগ করো।', 'Add.', 'اجمع.')], e: T('x = 16। যাচাই: 16 − 6 = 10 ✓', 'x = 16. Check: 16 − 6 = 10 ✓', 'x = 16. تحقّق: 16 − 6 = 10 ✓') },
      ],
    },
    {
      q: T('4টি একই দামের ডিমের মোট দাম 48 টাকা। সমীকরণ 4x = 48 সমাধান করে একটি ডিমের দাম বের করো।', '4 eggs of the same price cost 48 taka. Solve 4x = 48 to find the price of one egg.', '4 بيضات بالثمن نفسه تكلّف 48 تاكا. حلّ 4x = 48 لتجد ثمن البيضة الواحدة.'),
      a: { n: 12 },
      steps: [
        { p: T('দুই পক্ষকে কত দিয়ে ভাগ করবে?', 'What do you divide both sides by?', 'على كم تقسم الطرفين؟'), a: { n: 4 },
          h: [T('x-এর সাথে কোন সংখ্যা গুণ আছে?', 'Which number is multiplying x?', 'ما العدد المضروب في x؟')], e: T('x-কে 4 দিয়ে গুণ করা হয়েছে, তাই 4 দিয়ে ভাগ করি।', 'x is multiplied by 4, so divide by 4.', 'x مضروب في 4، فنقسم على 4.') },
        { p: T('x = 48 ÷ 4 = ?', 'x = 48 ÷ 4 = ?', 'x = 48 ÷ 4 = ؟'), a: { n: 12 },
          h: [T('4 × 12 = ?', '4 × 12 = ?', '4 × 12 = ؟')], e: T('x = 12 টাকা। যাচাই: 4 × 12 = 48 ✓', 'x = 12 taka. Check: 4 × 12 = 48 ✓', 'x = 12 تاكا. تحقّق: 4 × 12 = 48 ✓') },
      ],
    },
    {
      q: T('সমাধান করো: 2x + 5 = 17', 'Solve: 2x + 5 = 17', 'حلّ: 2x + 5 = 17'),
      a: { n: 6, ph: 'x = ?' },
      steps: [
        { p: T('দুই পক্ষ থেকে 5 বিয়োগ করলে 2x = ?', 'Subtracting 5 from both sides gives 2x = ?', 'بطرح 5 من الطرفين: 2x = ؟'), a: { n: 12 },
          h: [T('17 − 5।', '17 − 5.', '17 − 5.')], e: T('2x = 17 − 5 = 12।', '2x = 17 − 5 = 12.', '2x = 17 − 5 = 12.') },
        { p: T('এখন x = ?', 'Now x = ?', 'الآن x = ؟'), a: { n: 6 },
          h: [T('দুই পক্ষকে 2 দিয়ে ভাগ করো।', 'Divide both sides by 2.', 'اقسم الطرفين على 2.')], e: T('x = 12 ÷ 2 = 6। যাচাই: 2 × 6 + 5 = 17 ✓', 'x = 12 ÷ 2 = 6. Check: 2 × 6 + 5 = 17 ✓', 'x = 12 ÷ 2 = 6. تحقّق: 2 × 6 + 5 = 17 ✓') },
      ],
    },
    {
      q: T('মিনা কিছু টাকা নিয়ে বাজারে গেল। 45 টাকা খরচ করার পর তার কাছে 30 টাকা থাকল। সে কত টাকা নিয়ে গিয়েছিল?', 'Mina went to the market with some money. After spending 45 taka she had 30 taka left. How much did she take?', 'ذهبت مينا إلى السوق ومعها مبلغ من المال. بعد إنفاق 45 تاكا بقي معها 30 تاكا. كم أخذت معها؟'),
      a: { n: 75 },
      steps: [
        { p: T('টাকার পরিমাণ x ধরলে কোন সমীকরণটি ঠিক?', 'If the money is x, which equation is right?', 'إذا كان المبلغ x، فأيّ معادلة صحيحة؟'), a: { c: ['x − 45 = 30', 'x + 45 = 30', '45 − x = 30'], k: 0 },
          h: [T('খরচ করলে টাকা কমে, তাই বিয়োগ।', 'Spending makes the money less, so subtract.', 'الإنفاق يُنقص المال، فنطرح.')], e: T('শুরুর টাকা x, তা থেকে 45 কমল, থাকল 30: x − 45 = 30।', 'Start with x, take away 45, leaving 30: x − 45 = 30.', 'البداية x، نقص منها 45، فبقي 30: x − 45 = 30.') },
        { p: T('x = ?', 'x = ?', 'x = ؟'), a: { n: 75 },
          h: [T('দুই পক্ষে 45 যোগ করো।', 'Add 45 to both sides.', 'أضف 45 إلى الطرفين.')], e: T('x = 30 + 45 = 75 টাকা। যাচাই: 75 − 45 = 30 ✓', 'x = 30 + 45 = 75 taka. Check: 75 − 45 = 30 ✓', 'x = 30 + 45 = 75 تاكا. تحقّق: 75 − 45 = 30 ✓') },
      ],
    },
    {
      q: T('একটি সংখ্যার তিন ভাগের এক ভাগ 8। সংখ্যাটি কত?', 'One third of a number is 8. What is the number?', 'ثلث عدد يساوي 8. ما العدد؟'),
      a: { n: 24 },
      steps: [
        { p: T('সমীকরণ {x/3} = 8। দুই পক্ষকে কত দিয়ে গুণ করবে?', 'The equation is {x/3} = 8. What do you multiply both sides by?', 'المعادلة {x/3} = 8. في كم تضرب الطرفين؟'), a: { n: 3 },
          h: [T('ভাগ বাতিল করতে উল্টো কাজ: গুণ।', 'To undo division, do the opposite: multiply.', 'لإلغاء القسمة نفعل العكس: الضرب.')], e: T('3 দিয়ে ভাগ বাতিল করতে 3 দিয়ে গুণ।', 'To undo dividing by 3, multiply by 3.', 'لإلغاء القسمة على 3 نضرب في 3.') },
        { p: T('x = 8 × 3 = ?', 'x = 8 × 3 = ?', 'x = 8 × 3 = ؟'), a: { n: 24 },
          h: [T('8-এর নামতায় 3।', '8 times 3.', '8 في 3.')], e: T('x = 24। যাচাই: 24 ÷ 3 = 8 ✓', 'x = 24. Check: 24 ÷ 3 = 8 ✓', 'x = 24. تحقّق: 24 ÷ 3 = 8 ✓') },
      ],
    },
  ],
};
