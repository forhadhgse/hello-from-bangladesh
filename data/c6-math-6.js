(window.CHAPTERS['6-math'] = window.CHAPTERS['6-math'] || [])[5] = {
  title: T('জ্যামিতির মৌলিক ধারণা', 'Basic Ideas of Geometry', 'المفاهيم الأساسية في الهندسة'),
  why: T('ঘর বানানো, জমি মাপা, ঘুড়ি বানানো, রাস্তার মোড়, ঘড়ির কাঁটা: আমাদের চারপাশে বিন্দু, রেখা, কোণ আর আকৃতি। জ্যামিতি এদের ভাষা।', 'Building houses, measuring land, making kites, road junctions, clock hands: around us are points, lines, angles and shapes. Geometry is their language.', 'بناء البيوت، وقياس الأراضي، وصنع الطائرات الورقية، وتقاطعات الطرق، وعقارب الساعة: حولنا نقاط ومستقيمات وزوايا وأشكال. والهندسة لغتها.'),
  outcomes: [
    T('বিন্দু, রেখা, রেখাংশ ও রশ্মির পার্থক্য বলতে পারবে।', 'Tell the difference between a point, a line, a line segment and a ray.', 'التمييز بين النقطة والمستقيم والقطعة المستقيمة والشعاع.'),
    T('কোণ চিনে সূক্ষ্ম, সম, স্থূল ও সরলকোণে ভাগ করতে পারবে।', 'Recognise angles and classify them as acute, right, obtuse or straight.', 'التعرّف على الزوايا وتصنيفها إلى حادة وقائمة ومنفرجة ومستقيمة.'),
    T('ত্রিভুজ, চতুর্ভুজ ও বৃত্তের অংশগুলো চিনতে পারবে।', 'Identify the parts of triangles, quadrilaterals and circles.', 'التعرّف على أجزاء المثلث والشكل الرباعي والدائرة.'),
  ],
  gloss: [
    ['জ্যামিতি', 'geometry', 'الهَنْدَسَة', 'আল-হানদাসা'],
    ['বিন্দু', 'point', 'نُقْطَة', 'নুকতা'],
    ['রেখা', 'line', 'مُسْتَقِيم', 'মুসতাকীম'],
    ['রেখাংশ', 'line segment', 'قِطْعَةٌ مُسْتَقِيمَة', 'কিতআতুন মুসতাকীমা'],
    ['রশ্মি', 'ray', 'شُعَاع', 'শুআ'],
    ['কোণ', 'angle', 'زَاوِيَة', 'যাবিয়া'],
    ['সমকোণ', 'right angle', 'زَاوِيَةٌ قَائِمَة', 'যাবিয়াতুন কাইমা'],
    ['ত্রিভুজ', 'triangle', 'مُثَلَّث', 'মুসাল্লাস'],
    ['বৃত্ত', 'circle', 'دَائِرَة', 'দাইরা'],
    ['ব্যাসার্ধ', 'radius', 'نِصْفُ القُطْر', 'নিসফুল কুতর'],
  ],
  teacher: 'শ্রেণিকক্ষে জিনিস দেখিয়ে খেলা করান: "দরজার কোণা কোন কোণ?" "টর্চের আলো কী?" দুটি পেন্সিল বা কাঠি দিয়ে কোণ খোলা-বন্ধ করে প্রকারভেদ দেখান। কাগজের ত্রিভুজের তিন কোণ ছিঁড়ে পাশাপাশি রাখলে সরলরেখা হয়, এটি হাতে-কলমে দেখান।',
  concepts: [
    {
      title: T('বিন্দু, রেখাংশ, রশ্মি ও রেখা', 'Point, segment, ray and line', 'النقطة والقطعة والشعاع والمستقيم'),
      story: T('রাতে লোডশেডিং। তাহমিদ টর্চ জ্বালাল। আলো টর্চ থেকে শুরু হয়ে অনেক দূর চলে গেল, শেষ নেই। আপু বললেন, "এটাই রশ্মি: শুরু আছে, শেষ নেই।" পেন্সিলের দুই মাথা আছে, এটা রেখাংশ। আর যদি দুই দিকেই শেষ না থাকে? সেটা রেখা। আর খাতায় পেন্সিলের ছোট্ট ফোঁটা হলো বিন্দু।', 'Load-shedding at night. Tahmid switched on a torch. The light started at the torch and went far away, never ending. His sister said, "That is a ray: it has a start but no end." A pencil has two ends: that is a line segment. And if neither direction ends? That is a line. A tiny dot of pencil in the notebook is a point.', 'انقطاع الكهرباء ليلًا. أضاء تحميد مصباحًا. بدأ الضوء من المصباح وامتدّ بعيدًا بلا نهاية. قالت أخته: "هذا شعاع: له بداية وليس له نهاية." للقلم طرفان: هذه قطعة مستقيمة. وإذا لم يكن لأي اتجاه نهاية؟ فهذا مستقيم. والنقطة الصغيرة من القلم في الدفتر هي نقطة.'),
      anim: 'lines',
      apply: T('মানচিত্রে শহর বিন্দু, দুই শহরের সোজা দূরত্ব রেখাংশ, বাতিঘর বা সূর্যের আলো রশ্মি, রেললাইন আর রাস্তা রেখার মতো।', 'On a map a city is a point, the straight distance between two cities a segment, light from a lighthouse or the sun a ray, railway lines and roads like lines.', 'على الخريطة المدينة نقطة، والمسافة المستقيمة بين مدينتين قطعة، وضوء المنارة أو الشمس شعاع، وخطوط السكك والطرق تشبه المستقيمات.'),
      rule: T('বিন্দু: শুধু অবস্থান, দৈর্ঘ্য-প্রস্থ নেই।\nরেখাংশ AB: দুটি প্রান্তবিন্দু, নির্দিষ্ট দৈর্ঘ্য, মাপা যায়।\nরশ্মি AB: একটি প্রান্তবিন্দু A, অন্য দিকে অসীম।\nরেখা AB: দুই দিকে অসীম, কোনো প্রান্তবিন্দু নেই, মাপা যায় না।', 'Point: only position, no length or width.\nSegment AB: two end points, a fixed length, can be measured.\nRay AB: one end point A, endless the other way.\nLine AB: endless both ways, no end points, cannot be measured.', 'النقطة: موضع فقط، بلا طول أو عرض.\nالقطعة AB: لها طرفان وطول محدّد ويمكن قياسها.\nالشعاع AB: له طرف واحد A، ولا نهاية له من الجهة الأخرى.\nالمستقيم AB: بلا نهاية من الجهتين، بلا أطراف، ولا يمكن قياسه.'),
    },
    {
      title: T('কোণ ও তার প্রকারভেদ', 'Angles and their types', 'الزوايا وأنواعها'),
      story: T('দেয়ালঘড়িতে 3টা বাজে। মিনিটের কাঁটা 12-তে, ঘণ্টার কাঁটা 3-এ। দুই কাঁটার মাঝে একটা কোণ, খাতার কোণার মতো ঠিক সোজা: সমকোণ, 90°। 6টায় দুই কাঁটা এক সোজা লাইনে: সরলকোণ, 180°। 1টায় কাঁটা দুটি কাছাকাছি, ছোট কোণ: সূক্ষ্মকোণ।', 'The wall clock says 3 o\'clock. The minute hand is on 12, the hour hand on 3. Between them is an angle, exactly like a notebook corner: a right angle, 90°. At 6 the hands make one straight line: a straight angle, 180°. At 1 the hands are close, a small angle: an acute angle.', 'الساعة الجدارية تشير إلى الثالثة. عقرب الدقائق على 12 وعقرب الساعات على 3. بينهما زاوية مثل زاوية الدفتر تمامًا: زاوية قائمة، 90°. في السادسة يكوّن العقربان خطًا مستقيمًا: زاوية مستقيمة، 180°. وفي الواحدة يكون العقربان متقاربين، زاوية صغيرة: زاوية حادة.'),
      anim: 'angle',
      apply: T('দরজা কত খোলা, সিঁড়ির ঢাল, ক্রিকেটে বল কোন কোণে মারা হলো, ঘুড়ির সুতার কোণ: সবখানে কোণ। প্রকৌশলী আর রাজমিস্ত্রি সমকোণ মেপে দেয়াল সোজা রাখেন।', 'How far a door is open, the slope of stairs, the angle of a cricket shot, the angle of a kite string: angles are everywhere. Engineers and masons measure right angles to keep walls straight.', 'مدى انفتاح الباب، وميل الدرج، وزاوية ضربة الكريكيت، وزاوية خيط الطائرة الورقية: الزوايا في كل مكان. يقيس المهندسون والبنّاؤون الزوايا القائمة لتبقى الجدران مستقيمة.'),
      rule: T('একই বিন্দু থেকে বের হওয়া দুটি রশ্মি কোণ তৈরি করে। বিন্দুটি শীর্ষবিন্দু, রশ্মি দুটি বাহু। কোণ মাপা হয় ডিগ্রিতে (°)।\nসূক্ষ্মকোণ < 90°; সমকোণ = 90°; স্থূলকোণ 90° থেকে বড়, 180° থেকে ছোট; সরলকোণ = 180°; পূর্ণ ঘূর্ণন = 360°।', 'Two rays from the same point make an angle. The point is the vertex, the rays are the arms. Angles are measured in degrees (°).\nAcute < 90°; right = 90°; obtuse between 90° and 180°; straight = 180°; a full turn = 360°.', 'شعاعان يخرجان من النقطة نفسها يكوّنان زاوية. النقطة هي الرأس والشعاعان ضلعاها. تُقاس الزوايا بالدرجات (°).\nالحادة < 90°؛ القائمة = 90°؛ المنفرجة بين 90° و180°؛ المستقيمة = 180°؛ الدورة الكاملة = 360°.'),
    },
    {
      title: T('ত্রিভুজ, চতুর্ভুজ ও বৃত্ত', 'Triangles, quadrilaterals and circles', 'المثلثات والأشكال الرباعية والدوائر'),
      story: T('আকাশে ঘুড়ির মেলা। কারো ঘুড়ি চতুর্ভুজ, চারটা বাহু। ছোট ভাইয়ের পতাকা-ঘুড়ি ত্রিভুজ, তিনটা বাহু। নাটাইয়ের গোল চাকা বৃত্ত। আব্বু বললেন, "বৃত্তের মাঝখান থেকে কিনারার যেকোনো জায়গা সমান দূরে। এজন্যই চাকা গোল, যাতে গাড়ি সমানভাবে চলে।"', 'A kite festival in the sky. Some kites are quadrilaterals, with four sides. Little brother\'s flag-kite is a triangle, with three sides. The round reel is a circle. Father said, "From the middle of a circle, every point on the edge is the same distance away. That is why wheels are round, so vehicles move smoothly."', 'مهرجان طائرات ورقية في السماء. بعضها أشكال رباعية لها أربعة أضلاع. وطائرة الأخ الصغير مثلث له ثلاثة أضلاع. والبكرة المستديرة دائرة. قال الأب: "من منتصف الدائرة كل نقطة على حافتها على البعد نفسه. لذلك العجلات مستديرة لتسير المركبات بسلاسة."'),
      anim: 'shapes',
      apply: T('ঘরের চালার ত্রিভুজ কাঠামো মজবুত, জানালা-দরজা আয়তাকার, চাকা আর ঘড়ি বৃত্তাকার। বাড়ি বানাতে, সেলাই করতে, নকশা আঁকতে এই আকৃতিগুলো চেনা দরকার।', 'Triangular roof frames are strong, windows and doors are rectangles, wheels and clocks are circles. Building, sewing and designing all need these shapes.', 'إطارات الأسقف المثلثة متينة، والنوافذ والأبواب مستطيلة، والعجلات والساعات دائرية. البناء والخياطة والتصميم كلها تحتاج إلى معرفة هذه الأشكال.'),
      rule: T('ত্রিভুজ: 3টি বাহু, 3টি কোণ; তিন কোণের সমষ্টি 180°।\nচতুর্ভুজ: 4টি বাহু, 4টি কোণ; চার কোণের সমষ্টি 360°। আয়ত ও বর্গের প্রতিটি কোণ 90°।\nবৃত্ত: কেন্দ্র থেকে পরিধির দূরত্ব ব্যাসার্ধ; ব্যাস = 2 × ব্যাসার্ধ।', 'Triangle: 3 sides, 3 angles; the three angles add up to 180°.\nQuadrilateral: 4 sides, 4 angles; the four angles add up to 360°. Every angle of a rectangle or square is 90°.\nCircle: the distance from the centre to the edge is the radius; diameter = 2 × radius.', 'المثلث: 3 أضلاع و3 زوايا؛ مجموع الزوايا الثلاث 180°.\nالشكل الرباعي: 4 أضلاع و4 زوايا؛ مجموع الزوايا الأربع 360°. كل زاوية في المستطيل والمربع 90°.\nالدائرة: البعد من المركز إلى الحافة نصف القطر؛ القطر = 2 × نصف القطر.'),
    },
  ],
  examples: [
    {
      q: T('সূর্য থেকে আসা আলো কিসের উদাহরণ: রেখাংশ, রশ্মি না রেখা?', 'Light coming from the sun is an example of what: a segment, a ray or a line?', 'الضوء القادم من الشمس مثال على ماذا: قطعة أم شعاع أم مستقيم؟'),
      steps: [
        T('আলো সূর্য থেকে শুরু হয়, তাই একটি প্রান্তবিন্দু আছে।', 'The light starts at the sun, so it has one end point.', 'يبدأ الضوء من الشمس، فله طرف واحد.'),
        T('অন্য দিকে চলতেই থাকে, শেষ নেই।', 'It keeps going the other way, with no end.', 'ويستمر في الاتجاه الآخر بلا نهاية.'),
      ],
      ans: T('রশ্মি', 'A ray', 'شعاع'),
    },
    {
      q: T('একটি ত্রিভুজের দুটি কোণ 50° ও 60°। তৃতীয় কোণ কত?', 'Two angles of a triangle are 50° and 60°. What is the third angle?', 'زاويتان في مثلث 50° و60°. ما الزاوية الثالثة؟'),
      steps: [
        T('তিন কোণের সমষ্টি 180°।', 'The three angles add up to 180°.', 'مجموع الزوايا الثلاث 180°.'),
        T('দুটি কোণের যোগফল 50° + 60° = 110°।', 'The two angles add to 50° + 60° = 110°.', 'مجموع الزاويتين 50° + 60° = 110°.'),
        T('তৃতীয় কোণ = 180° − 110° = 70°।', 'Third angle = 180° − 110° = 70°.', 'الزاوية الثالثة = 180° − 110° = 70°.'),
      ],
      ans: T('70° (একটি সূক্ষ্মকোণ)', '70° (an acute angle)', '70° (زاوية حادة)'),
    },
    {
      q: T('ঘড়িতে 3টা বাজলে দুই কাঁটার মধ্যে কোণ কত? কোন ধরনের কোণ?', 'At 3 o\'clock, what is the angle between the hands? What type is it?', 'في الساعة الثالثة، كم الزاوية بين العقربين؟ وما نوعها؟'),
      steps: [
        T('পুরো ঘড়ি 360°, 12টি ঘর। প্রতি ঘর 360 ÷ 12 = 30°।', 'The whole clock is 360° with 12 spaces. Each space is 360 ÷ 12 = 30°.', 'الساعة كلها 360° وفيها 12 جزءًا. كل جزء 360 ÷ 12 = 30°.'),
        T('3টায় কাঁটা দুটির মাঝে 3 ঘর: 3 × 30° = 90°।', 'At 3 there are 3 spaces between the hands: 3 × 30° = 90°.', 'في الثالثة بين العقربين 3 أجزاء: 3 × 30° = 90°.'),
      ],
      ans: T('90°, সমকোণ', '90°, a right angle', '90°، زاوية قائمة'),
    },
  ],
  problems: [
    {
      q: T('ঘড়িতে 6টা বাজলে দুই কাঁটার মধ্যে কোণ কত ডিগ্রি?', 'At 6 o\'clock, how many degrees is the angle between the hands?', 'في الساعة السادسة، كم درجة الزاوية بين العقربين؟'),
      a: { n: 180, ph: 'ডিগ্রি' },
      steps: [
        { p: T('পুরো ঘড়ি 360°, 12টি ঘর। প্রতি ঘর কত ডিগ্রি?', 'The whole clock is 360° with 12 spaces. How many degrees per space?', 'الساعة كلها 360° وفيها 12 جزءًا. كم درجة للجزء الواحد؟'), a: { n: 30 },
          h: [T('360-কে 12 দিয়ে ভাগ করো।', 'Divide 360 by 12.', 'اقسم 360 على 12.')], e: T('360 ÷ 12 = 30°।', '360 ÷ 12 = 30°.', '360 ÷ 12 = 30°.') },
        { p: T('6টায় কাঁটা দুটির মাঝে কয়টি ঘর?', 'At 6, how many spaces are between the hands?', 'في السادسة، كم جزءًا بين العقربين؟'), a: { n: 6 },
          h: [T('মিনিটের কাঁটা 12-তে, ঘণ্টার কাঁটা 6-এ। 12 থেকে 6 পর্যন্ত গোনো।', 'The minute hand is on 12, the hour hand on 6. Count from 12 to 6.', 'عقرب الدقائق على 12 وعقرب الساعات على 6. عُدّ من 12 إلى 6.')], e: T('1, 2, 3, 4, 5, 6: মোট 6 ঘর।', '1, 2, 3, 4, 5, 6: 6 spaces.', '1، 2، 3، 4، 5، 6: ستة أجزاء.') },
        { p: T('কোণ = 6 × 30 = ?', 'Angle = 6 × 30 = ?', 'الزاوية = 6 × 30 = ؟'), a: { n: 180 },
          h: [T('6 × 3 = 18, তারপর একটা শূন্য।', '6 × 3 = 18, then add a zero.', '6 × 3 = 18، ثم أضف صفرًا.')], e: T('180°, সরলকোণ: দুই কাঁটা এক সরলরেখায়।', '180°, a straight angle: the hands form one straight line.', '180°، زاوية مستقيمة: العقربان على خط مستقيم واحد.') },
      ],
    },
    {
      q: T('কোনটি স্থূলকোণ?', 'Which is an obtuse angle?', 'أيّها زاوية منفرجة؟'),
      a: { c: ['45°', '90°', '120°', '180°'], k: 2 },
      steps: [
        { p: T('স্থূলকোণ কোন মাপের চেয়ে বড়?', 'An obtuse angle is bigger than what?', 'الزاوية المنفرجة أكبر من كم؟'), a: { c: ['90°', '180°'], k: 0 },
          h: [T('সমকোণের চেয়ে বড় খোলা কোণ।', 'An angle opened wider than a right angle.', 'زاوية أوسع من القائمة.')], e: T('স্থূলকোণ 90°-এর চেয়ে বড়।', 'An obtuse angle is bigger than 90°.', 'الزاوية المنفرجة أكبر من 90°.') },
        { p: T('আর কোন মাপের চেয়ে ছোট?', 'And smaller than what?', 'وأصغر من كم؟'), a: { c: ['90°', '180°'], k: 1 },
          h: [T('সরলকোণ হলে আর স্থূলকোণ থাকে না।', 'At a straight angle it is no longer obtuse.', 'عند الزاوية المستقيمة لا تعود منفرجة.')], e: T('180°-এর চেয়ে ছোট।', 'Smaller than 180°.', 'أصغر من 180°.') },
        { p: T('তাহলে কোনটি স্থূলকোণ?', 'So which is obtuse?', 'إذن أيّها منفرجة؟'), a: { c: ['45°', '90°', '120°', '180°'], k: 2 },
          h: [T('90 থেকে বড় আর 180 থেকে ছোট কোনটি?', 'Which is more than 90 and less than 180?', 'أيّها أكبر من 90 وأصغر من 180؟')], e: T('120°, কারণ 90 < 120 < 180।', '120°, because 90 < 120 < 180.', '120°، لأن 90 < 120 < 180.') },
      ],
    },
    {
      q: T('একটি ত্রিভুজের দুটি কোণ 35° ও 85°। তৃতীয় কোণ কত?', 'Two angles of a triangle are 35° and 85°. What is the third angle?', 'زاويتان في مثلث 35° و85°. ما الزاوية الثالثة؟'),
      a: { n: 60, ph: 'ডিগ্রি' },
      steps: [
        { p: T('ত্রিভুজের তিন কোণের সমষ্টি কত ডিগ্রি?', 'How many degrees do a triangle\'s three angles add up to?', 'كم درجة مجموع زوايا المثلث الثلاث؟'), a: { n: 180 },
          h: [T('কাগজের ত্রিভুজের তিন কোণ ছিঁড়ে পাশাপাশি রাখলে সরলরেখা হয়।', 'Tear off the three corners of a paper triangle and put them together: they make a straight line.', 'اقطع زوايا مثلث ورقي الثلاث وضعها متجاورة: تكوّن خطًا مستقيمًا.')], e: T('সরলকোণের সমান, 180°।', 'Equal to a straight angle, 180°.', 'تساوي الزاوية المستقيمة، 180°.') },
        { p: T('দুটি কোণের যোগফল 35 + 85 = ?', 'The two angles add to 35 + 85 = ?', 'مجموع الزاويتين 35 + 85 = ؟'), a: { n: 120 },
          h: [T('35 + 85: আগে 30 + 80, তারপর 5 + 5।', '35 + 85: first 30 + 80, then 5 + 5.', '35 + 85: أولًا 30 + 80، ثم 5 + 5.')], e: T('110 + 10 = 120°।', '110 + 10 = 120°.', '110 + 10 = 120°.') },
        { p: T('তৃতীয় কোণ = 180 − 120 = ?', 'Third angle = 180 − 120 = ?', 'الزاوية الثالثة = 180 − 120 = ؟'), a: { n: 60 },
          h: [T('বিয়োগ করো।', 'Subtract.', 'اطرح.')], e: T('60°।', '60°.', '60°.') },
      ],
    },
    {
      q: T('একটি সাইকেলের চাকার ব্যাসার্ধ 7 সেমি হলে ব্যাস কত সেমি?', 'If a cycle wheel\'s radius is 7 cm, what is its diameter in cm?', 'إذا كان نصف قطر عجلة دراجة 7 سم، فكم قطرها بالسنتيمتر؟'),
      a: { n: 14 },
      steps: [
        { p: T('ব্যাস = ব্যাসার্ধের কত গুণ?', 'The diameter is how many times the radius?', 'القطر كم ضعفًا لنصف القطر؟'), a: { n: 2 },
          h: [T('ব্যাস কেন্দ্রের এক পাশ থেকে অন্য পাশ পর্যন্ত যায়।', 'The diameter goes from one side through the centre to the other.', 'القطر يمتد من جهة إلى الأخرى مرورًا بالمركز.')], e: T('ব্যাস = 2 × ব্যাসার্ধ।', 'Diameter = 2 × radius.', 'القطر = 2 × نصف القطر.') },
        { p: T('2 × 7 = ?', '2 × 7 = ?', '2 × 7 = ؟'), a: { n: 14 },
          h: [T('7 + 7।', '7 + 7.', '7 + 7.')], e: T('14 সেমি।', '14 cm.', '14 سم.') },
      ],
    },
    {
      q: T('টর্চের আলো কিসের মতো?', 'What is the light from a torch like?', 'بماذا يشبه ضوء المصباح اليدوي؟'),
      a: { c: [T('রেখাংশ', 'line segment', 'قطعة مستقيمة'), T('রশ্মি', 'ray', 'شعاع'), T('রেখা', 'line', 'مستقيم')], k: 1 },
      steps: [
        { p: T('টর্চের আলোর কি শুরুর বিন্দু আছে?', 'Does torch light have a starting point?', 'هل لضوء المصباح نقطة بداية؟'), a: { c: [T('হ্যাঁ', 'yes', 'نعم'), T('না', 'no', 'لا')], k: 0 },
          h: [T('আলো কোথা থেকে বের হয়?', 'Where does the light come out from?', 'من أين يخرج الضوء؟')], e: T('হ্যাঁ, টর্চের মুখ থেকে শুরু।', 'Yes, it starts at the torch.', 'نعم، يبدأ من المصباح.') },
        { p: T('আলোর কি শেষ বিন্দু আছে?', 'Does the light have an end point?', 'هل للضوء نقطة نهاية؟'), a: { c: [T('হ্যাঁ', 'yes', 'نعم'), T('না', 'no', 'لا')], k: 1 },
          h: [T('কিছুতে না আটকালে আলো কত দূর যায়?', 'If nothing blocks it, how far does light go?', 'إذا لم يعترضه شيء، فإلى أي مدى يذهب الضوء؟')], e: T('না, আলো সোজা চলতেই থাকে।', 'No, light keeps going straight.', 'لا، يستمر الضوء في السير مستقيمًا.') },
        { p: T('এক মাথা আছে, অন্য মাথা নেই। তাহলে এটি কী?', 'One end but no other end. So what is it?', 'له طرف واحد وليس له طرف آخر. إذن ما هو؟'), a: { c: [T('রেখাংশ', 'line segment', 'قطعة مستقيمة'), T('রশ্মি', 'ray', 'شعاع'), T('রেখা', 'line', 'مستقيم')], k: 1 },
          h: [T('রেখাংশের দুই মাথা, রেখার কোনো মাথা নেই।', 'A segment has two ends, a line has none.', 'للقطعة طرفان، وليس للمستقيم أطراف.')], e: T('রশ্মি।', 'A ray.', 'شعاع.') },
      ],
    },
  ],
};
