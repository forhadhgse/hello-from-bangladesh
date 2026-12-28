// Video lessons (illustrated, narrated films) for Class 6 Science. Drawn by video.js.
// Each item: [prop, x, y, scale, appears at line no. (in its scene), motion, options]
window.VIDEOS = window.VIDEOS || {};
VIDEOS['6-science-1-1'] = {
  title: T('বিজ্ঞানী কীভাবে ভাবেন', 'How a scientist thinks'),
  scenes: [
    { bg: 'room', lines: [
        T('তানিয়া একদিন দেখল, টবের গাঁদা গাছটি জানালার দিকে হেলে আছে।', 'One day Tania noticed that the marigold in her pot was leaning towards the window.'),
        T('সে অবাক হয়ে ভাবল, গাছটি এমন হেলে আছে কেন?', 'Surprised, she wondered why the plant was leaning like that.')],
      items: [['rays', 300, 250, 1.3, 0, 'shine'], ['plant', 380, 380, 1.3, 0, 'sway', { lean: -22, flower: 1 }], ['girl', 760, 300, 1.6, 0, 'bob', { pose: 'point' }],
        ['think', 900, 90, 1, 1, 'pop', { t: T('কেন?', 'Why?'), fs: 44 }]] },
    { bg: 'plain', lines: [
        T('বিজ্ঞানীরা ঠিক এভাবেই শুরু করেন: একটি প্রশ্ন দিয়ে।', 'Scientists begin exactly like this: with a question.'),
        T('তানিয়ার প্রশ্ন: গাছ কি আলোর দিকে বাড়ে?', 'Tania\'s question: do plants grow towards light?')],
      items: [['label', 540, 30, 1, 0, 'pop', { t: T('ধাপ ১: প্রশ্ন', 'Step 1: a question'), w: 300, bg: '#F5A623', fg: '#13254F' }], ['question', 230, 220, 1.4, 0, 'pulse'],
        ['girl', 560, 300, 1.6, 0, 'bob', { pose: 'think' }], ['think', 760, 140, 1.25, 1, 'pop', { t: T('গাছ কি আলোর', 'Do plants grow'), t2: T('দিকে বাড়ে?', 'towards light?'), fs: 30 }]] },
    { bg: 'plain', lines: [
        T('এরপর সে বই পড়ে আর মাকে জিজ্ঞেস করে তথ্য জোগাড় করল।', 'Next she gathered information by reading and asking her mother.'),
        T('তারপর একটি সম্ভাব্য উত্তর লিখল: হয়তো গাছ আলোর দিকে বাড়ে। একে বলে অনুমান।', 'Then she wrote a likely answer: maybe plants grow towards light. This is called a hypothesis.')],
      items: [['label', 540, 30, 1, 0, 'pop', { t: T('ধাপ ২–৩: তথ্য ও অনুমান', 'Steps 2–3: information and hypothesis'), w: 460, bg: '#F5A623', fg: '#13254F' }],
        ['notebook', 180, 250, 1.3, 0, 'float'], ['girl', 520, 300, 1.6, 0, 'bob', { pose: 'write' }], ['bulb', 880, 170, 1.2, 1, 'pop'], ['label', 860, 420, 1, 1, 'pop', { t: T('অনুমান', 'Hypothesis'), bg: '#0E9F87' }]] },
    { bg: 'split', lines: [
        T('এবার পরীক্ষা। সে একই রকম দুটি চারা নিল।', 'Now the experiment. She took two similar seedlings.'),
        T('একটি রাখল জানালার পাশে আলোতে, অন্যটি ঘরের অন্ধকার কোণে।', 'She kept one by the window in the light, and the other in a dark corner of the room.'),
        T('পানি, মাটি আর টব একই রাখল; বদলাল শুধু আলো।', 'Water, soil and pot stayed the same; only the light was different.')],
      items: [['label', 540, 20, 1, 0, 'pop', { t: T('ধাপ ৪: পরীক্ষা', 'Step 4: experiment'), w: 300, bg: '#F5A623', fg: '#13254F' }],
        ['plant', 200, 360, 1.3, 1, 'pop', { h: .55 }], ['plant', 860, 360, 1.3, 1, 'pop', { h: .55 }],
        ['label', 160, 260, .9, 1, 'pop', { t: T('আলো', 'Light'), bg: '#F5A623', fg: '#13254F' }], ['label', 820, 260, .9, 1, 'pop', { t: T('অন্ধকার', 'Dark'), bg: '#13254F' }],
        ['label', 540, 600, 1, 2, 'pop', { t: T('বদলাল শুধু একটি জিনিস: আলো', 'Only one thing changed: light'), w: 520, bg: '#0E9F87' }]] },
    { bg: 'plain', lines: [
        T('এক সপ্তাহ ধরে প্রতিদিন সে চারা দুটি দেখল আর খাতায় লিখে রাখল। একে বলে পর্যবেক্ষণ।', 'For a week she looked at both seedlings every day and wrote it down. This is called observation.')],
      items: [['label', 540, 30, 1, 0, 'pop', { t: T('পর্যবেক্ষণ', 'Observation'), bg: '#F5A623', fg: '#13254F' }], ['calendar', 180, 230, 1.4, 0, 'pop', { t: T('৭ দিন', '7 days'), n: 7 }],
        ['girl', 560, 300, 1.6, 0, 'bob', { pose: 'write' }], ['notebook', 900, 240, 1.3, 0, 'float', { ticks: 4 }]] },
    { bg: 'split', lines: [
        T('সপ্তাহ শেষে দেখা গেল, আলোর চারাটি সবুজ আর আলোর দিকে হেলানো।', 'At the end of the week, the seedling in the light was green and leaning towards the light.'),
        T('আর অন্ধকারের চারাটি ফ্যাকাশে ও দুর্বল।', 'The one in the dark was pale and weak.')],
      items: [['plant', 200, 330, 1.45, 0, 'sway', { lean: -20, h: 1.1 }], ['plant', 860, 330, 1.45, 1, 'pop', { pale: 1, h: 1.15 }],
        ['magnifier', 520, 260, 1.1, 0, 'float'], ['check', 120, 120, .7, 0, 'pop'], ['label', 820, 230, .9, 1, 'pop', { t: T('ফ্যাকাশে', 'Pale'), bg: '#EF5B4B' }]] },
    { bg: 'plain', lines: [
        T('তানিয়া ফল মিলিয়ে দেখল: তার অনুমান ঠিক।', 'Tania compared the results: her hypothesis was right.'),
        T('সিদ্ধান্ত: গাছ আলোর দিকে বাড়ে। সে ক্লাসে সবাইকে ফলটি জানাল।', 'Conclusion: plants grow towards light. She shared the result with her class.')],
      items: [['label', 540, 30, 1, 0, 'pop', { t: T('ধাপ ৫–৬: বিশ্লেষণ ও সিদ্ধান্ত', 'Steps 5–6: analyse and conclude'), w: 480, bg: '#F5A623', fg: '#13254F' }],
        ['chart', 160, 230, 1.5, 0, 'pop', { a: 130, b: 45 }], ['girl', 560, 300, 1.6, 0, 'bob', { pose: 'point', mood: 'wow' }], ['check', 900, 200, 1, 0, 'pop'],
        ['bubble', 820, 400, 1.1, 1, 'pop', { t: T('গাছ আলোর দিকে', 'Plants grow'), t2: T('বাড়ে!', 'towards light!'), fs: 28 }]] },
    { bg: 'board', lines: [
        T('এই ধাপগুলোকেই বলে বৈজ্ঞানিক প্রক্রিয়া।', 'These steps are called the scientific process.'),
        T('প্রশ্ন, তথ্য সংগ্রহ, অনুমান, পরীক্ষা ও পর্যবেক্ষণ, ফল বিশ্লেষণ, তারপর সিদ্ধান্ত ও প্রকাশ।', 'Question, gathering information, hypothesis, experiment and observation, analysing the results, then concluding and sharing.')],
      items: [['label', 540, 60, 1.1, 0, 'pop', { t: T('বৈজ্ঞানিক প্রক্রিয়া', 'The scientific process'), w: 420, bg: '#F5A623', fg: '#13254F' }],
        ...[['১', '❓', T('প্রশ্ন', 'Question')], ['২', '📚', T('তথ্য সংগ্রহ', 'Information')], ['৩', '💡', T('অনুমান', 'Hypothesis')], ['৪', '🪴', T('পরীক্ষা', 'Experiment')], ['৫', '📊', T('বিশ্লেষণ', 'Analysis')], ['৬', '📢', T('সিদ্ধান্ত ও প্রকাশ', 'Conclude & share')]]
          .map(([n, ic, t], i) => ['step', 190 + (i % 3) * 330, 150 + Math.floor(i / 3) * 165, 1.2, 1, 'pop', { n, ic, t, d: i * .45, fs: 19 }])] },
    { bg: 'market', lines: [
        T('বিজ্ঞান শুধু গবেষণাগারে নয়। কোন দোকানের ডিম বেশি তাজা বা কোন কলম বেশি দিন চলে, তা অনুমান আর তুলনা করে বের করাও বিজ্ঞান।', 'Science is not only in a laboratory. Finding out which shop has fresher eggs, or which pen lasts longer, by guessing and comparing is science too.')],
      items: [['egg', 150, 380, 1.2, 0, 'pop'], ['pen', 980, 380, 1.1, 0, 'pop', { c: '#3B82F6' }], ['boy', 520, 310, 1.6, 0, 'bob', { pose: 'think' }],
        ['think', 700, 120, 1.1, 0, 'pop', { t: T('কোনটা ভালো?', 'Which is better?'), fs: 30 }]] },
    { bg: 'plain', lines: [
        T('মনে রাখো: পরীক্ষায় একবারে শুধু একটি জিনিস বদলাতে হয়, বাকি সব একই রাখতে হয়।', 'Remember: in an experiment, change only one thing at a time and keep everything else the same.')],
      items: [['label', 540, 60, 1.1, 0, 'pop', { t: T('মনে রাখো', 'Remember'), bg: '#EF5B4B' }], ['star', 160, 250, 1.2, 0, 'pulse'], ['star', 960, 250, 1.2, 0, 'pulse'],
        ['bubble', 430, 230, 1.75, 0, 'pop', { t: T('একবারে শুধু একটি', 'Change only one'), t2: T('জিনিস বদলাও', 'thing at a time'), fs: 28 }]] },
  ],
};

VIDEOS['6-science-1-2'] = {
  title: T('পরিমাপ ও একক', 'Measurement and units'),
  scenes: [
    { bg: 'room', lines: [
        T('রাফি হাতের বিঘত দিয়ে টেবিলটা মাপল: ছয় বিঘত।', 'Rafi measured the table with his hand span: six spans.'),
        T('তারপর বাবা মাপলেন: মাত্র চার বিঘত!', 'Then his father measured it: only four spans!')],
      items: [['table', 360, 82, 2.9, 0, ''], ['boy', 150, 330, 1.5, 0, 'bob', { pose: 'point' }],
        ...[0, 1, 2, 3, 4, 5].map(i => ['hand', 400 + i * 88, 340, .42, 0, 'pop', { d: i * .35 }]),
        ['label', 560, 170, 1, 0, 'pop', { t: T('৬ বিঘত', '6 spans'), bg: '#3B82F6', d: 2.2 }],
        ['man', 1020, 300, 1.3, 1, 'bob', { pose: 'point' }], ['label', 960, 80, 1, 1, 'pop', { t: T('৪ বিঘত', '4 spans'), bg: '#0E9F87' }]] },
    { bg: 'plain', lines: [
        T('একই টেবিল, অথচ দুই রকম মাপ। কেন এমন হলো?', 'The same table, yet two different measurements. Why?'),
        T('কারণ সবার হাত সমান নয়। বাবার হাত বড়, রাফির হাত ছোট।', 'Because hands are not all the same size. Father\'s hand is big; Rafi\'s is small.')],
      items: [['question', 540, 40, 1.1, 0, 'pulse'], ['hand', 250, 300, 1.2, 1, 'pop'], ['hand', 760, 250, 1.45, 1, 'pop', { big: 1, c: '#C98B63' }],
        ['label', 250, 540, .9, 1, 'pop', { t: T('রাফির হাত', 'Rafi\'s hand'), bg: '#3B82F6' }], ['label', 800, 540, .9, 1, 'pop', { t: T('বাবার হাত', 'Father\'s hand'), bg: '#0E9F87' }]] },
    { bg: 'plain', lines: [
        T('তাই পৃথিবীর সবাই মিলে ঠিক করেছে একই মাপের একক।', 'So people all over the world agreed on the same units.'),
        { ...T('দৈর্ঘ্যের একক মিটার, ভরের একক কিলোগ্রাম, আর সময়ের একক সেকেন্ড। এদের বলে SI একক।', 'The unit of length is the metre, of mass the kilogram, and of time the second. These are called SI units.'), bnSay: 'দৈর্ঘ্যের একক মিটার, ভরের একক কিলোগ্রাম, আর সময়ের একক সেকেন্ড। এদের বলে এস আই একক।' }],
      items: [['label', 540, 30, 1.1, 0, 'pop', { t: T('সবার জন্য একই একক', 'The same units for everyone'), w: 470, bg: '#F5A623', fg: '#13254F' }],
        ['step', 110, 230, 1.45, 1, 'pop', { n: '১', ic: '📏', t: T('দৈর্ঘ্য: মিটার (m)', 'Length: metre (m)'), d: 0, fs: 18 }],
        ['step', 470, 230, 1.45, 1, 'pop', { n: '২', ic: '⚖️', t: T('ভর: কিলোগ্রাম (kg)', 'Mass: kilogram (kg)'), d: 1.4, fs: 18 }],
        ['step', 830, 230, 1.45, 1, 'pop', { n: '৩', ic: '⏱️', t: T('সময়: সেকেন্ড (s)', 'Time: second (s)'), d: 2.8, fs: 18 }]] },
    { bg: 'room', lines: [
        { ...T('এবার স্কেল দিয়ে মাপা হলো। রাফি আর বাবা, দুজনেই পেল ১.২ মিটার।', 'Now they used a measuring scale. Rafi and his father both got 1.2 metres.'), bnSay: 'এবার স্কেল দিয়ে মাপা হলো। রাফি আর বাবা, দুজনেই পেলো এক দশমিক দুই মিটার।', enSay: 'Now they used a measuring scale. Rafi and his father both got one point two metres.' },
        T('একই একক ব্যবহার করলে সবার মাপ মিলে যায়।', 'When everyone uses the same unit, the measurements agree.')],
      items: [['table', 360, 82, 2.9, 0, ''], ['ruler', 380, 94, 2.8, 0, 'slide'], ['boy', 150, 330, 1.5, 0, 'bob', { mood: 'wow' }], ['man', 1020, 300, 1.3, 0, 'bob'],
        ['label', 560, 120, 1.1, 0, 'pop', { t: T('১.২ মিটার', '1.2 metres'), bg: '#0E9F87', d: 1.2 }], ['check', 1030, 60, .8, 1, 'pop']] },
    { bg: 'board', lines: [
        T('মনে রাখো: এক মিটারে একশো সেন্টিমিটার,', 'Remember: one metre is one hundred centimetres,'),
        T('এক কিলোগ্রামে এক হাজার গ্রাম, আর এক মিনিটে ষাট সেকেন্ড।', 'one kilogram is one thousand grams, and one minute is sixty seconds.')],
      items: [['label', 540, 50, 1.3, 0, 'pop', { t: T('১ মিটার = ১০০ সেন্টিমিটার', '1 metre = 100 centimetres'), w: 520, bg: '#F5A623', fg: '#13254F' }],
        ['label', 540, 190, 1.3, 1, 'pop', { t: T('১ কিলোগ্রাম = ১০০০ গ্রাম', '1 kilogram = 1000 grams'), w: 520, bg: '#FFFFFF', fg: '#13254F' }],
        ['label', 540, 330, 1.3, 1, 'pop', { t: T('১ মিনিট = ৬০ সেকেন্ড', '1 minute = 60 seconds'), w: 520, bg: '#FFFFFF', fg: '#13254F', d: 2.4 }]] },
    { bg: 'market', lines: [
        T('দৈনন্দিন জীবনে আমরা সবসময় মাপি। দোকানি কিলোগ্রামে চাল মাপেন,', 'In daily life we measure all the time. A shopkeeper weighs rice in kilograms,'),
        T('দর্জি ফিতা দিয়ে গায়ের মাপ নেন, আর দৌড় প্রতিযোগিতায় সময় মাপা হয় সেকেন্ডে।', 'a tailor measures the body with a tape, and races are timed in seconds.'),
        T('আর জ্বর মাপতে লাগে থার্মোমিটার।', 'And a thermometer measures a fever.')],
      items: [['sack', 90, 360, 1.2, 0, 'pop', { t: T('চাল', 'Rice') }], ['scale', 300, 340, 1.3, 0, 'sway'], ['weight', 284, 388, .55, 0, 'pop', { t: T('১ kg', '1 kg') }],
        ['tape', 560, 390, 1.1, 1, 'pop'], ['stopwatch', 790, 330, 1.2, 1, 'pop', { d: 1.5 }], ['thermo', 1040, 330, 1.25, 2, 'pop', { lv: 95 }]] },
    { bg: 'plain', lines: [
        T('মাপার সময় চোখ রাখতে হয় দাগের ঠিক সোজাসুজি।', 'When reading a scale, keep your eye straight in line with the mark.'),
        T('বাঁকা করে দেখলে মাপ ভুল হয়।', 'Looking from a slant gives a wrong reading.')],
      items: [['label', 540, 30, 1.1, 0, 'pop', { t: T('মনে রাখো', 'Remember'), bg: '#EF5B4B' }], ['ruler', 640, 330, 2.4, 0, ''],
        ['eye', 180, 260, .9, 0, 'pop'], ['dash', 350, 250, 1, 0, 'slide', { len: 420 }], ['check', 290, 130, .55, 0, 'pop'],
        ['eye', 180, 470, .9, 1, 'pop'], ['dash', 350, 470, 1, 1, 'slide', { len: 420, dy: -160 }], ['cross', 290, 560, .55, 1, 'pop']] },
  ],
};

// ---- helpers for the scripts below ----
var VE = (e, x, y, s, at, o) => ['emo', x, y, s || 1, at || 0, 'pop', { e, ...(o || {}) }];
var VL = (t, x, y, at, o) => ['label', x, y, (o && o.s) || 1, at || 0, 'pop', { t, ...(o || {}) }];
var VH = (t, w) => ['label', 540, 26, 1.1, 0, 'pop', { t, w: w || 420, bg: '#F5A623', fg: '#13254F' }];
var VA = (x, y, at, o) => ['arrow', x, y, (o && o.s) || .7, at || 0, 'slide', o || {}];

// ===== Chapter 2: the living world =====
VIDEOS['6-science-2-1'] = { title: T('জীব চেনার উপায়', 'How to recognise a living thing'), scenes: [
  { bg: 'room', lines: [T('মিনা ছোট ভাইকে জিজ্ঞেস করল, খেলনা গাড়ি আর বিড়ালছানার মধ্যে কোনটা জীব?', 'Mina asked her little brother: a toy car and a kitten, which one is alive?'),
      T('ভাই বলল, দুটোই তো নড়ে! মিনা হেসে বলল, নড়লেই জীব হয় না।', 'He said, both of them move! Mina laughed: moving alone does not make something alive.')],
    items: [['girl', 160, 300, 1.5, 0, 'bob', { pose: 'point' }], VE('🚗', 520, 300, .9), VE('🐱', 820, 290, 1), ['boy', 1020, 330, 1.3, 1, 'bob', { mood: 'wow' }], ['think', 840, 60, .9, 0, 'pop', { t: T('কোনটা জীব?', 'Which is alive?'), fs: 30 }]] },
  { bg: 'plain', lines: [T('জীব খাবার খায় আর শ্বাস নেয়।', 'Living things eat food and breathe.'), T('জীব বড় হয়: ছোট চারা থেকে বড় গাছ।', 'Living things grow: a small seedling becomes a big tree.')],
    items: [VH(T('জীবের বৈশিষ্ট্য', 'Features of living things')), VE('🐱', 140, 180, 1), VE('🍚', 380, 180, .8), VE('🌱', 640, 340, .7, 1), VA(780, 330, 1), VE('🌳', 920, 260, 1.2, 1)] },
  { bg: 'garden', lines: [T('জীব নিজের মতো বাচ্চা জন্ম দেয়: মুরগির ডিম থেকে ছানা হয়। একে বলে প্রজনন।', 'Living things produce young of their own kind: a hen\'s egg hatches into a chick. This is reproduction.'),
      T('জীব সাড়া দেয়: লজ্জাবতীর পাতা ছুঁলে বুজে যায়।', 'Living things respond: touch-me-not leaves fold when touched.')],
    items: [VE('🐔', 120, 230, 1), VA(330, 290, 0), VE('🥚', 470, 250, .8), VA(640, 290, 0), VE('🐣', 780, 230, 1), VE('🌿', 380, 40, .8, 1, { t: T('লজ্জাবতী', 'Touch-me-not'), tfs: 22 }), ['hand', 600, 60, .6, 1, 'pop']] },
  { bg: 'board', lines: [T('মনে রাখো: খাদ্য গ্রহণ, শ্বসন, বৃদ্ধি, চলন বা সাড়া, প্রজনন আর বর্জ্য ত্যাগ জীবের বৈশিষ্ট্য।', 'Remember: feeding, breathing, growth, movement or response, reproduction and getting rid of waste are features of living things.'),
      T('জড় বস্তুর এসব বৈশিষ্ট্য থাকে না।', 'Non-living things do not have these features.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...[['🍚', T('খাদ্য', 'Food')], ['🫁', T('শ্বসন', 'Breathing')], ['🌱', T('বৃদ্ধি', 'Growth')], ['🌼', T('সাড়া', 'Response')], ['🐣', T('প্রজনন', 'Young')], ['🚽', T('বর্জ্য', 'Waste')]].map(([e, t], i) => VE(e, 170 + (i % 3) * 330, 150 + Math.floor(i / 3) * 190, .75, 0, { t, tfs: 24, d: i * .35 })), VE('🚗', 1050, 470, .55, 1, { t: T('জড়', 'Non-living'), tfs: 26 })] },
] };
VIDEOS['6-science-2-2'] = { title: T('শ্রেণিবিন্যাস: জীবকে দলে সাজানো', 'Classification: sorting living things'), scenes: [
  { bg: 'market', lines: [T('মাছের বাজারে ইলিশ, রুই, চিংড়ি আর কাঁকড়া। রাফি বলল, সবই মাছ!', 'At the fish market there were hilsa, rui, prawns and crabs. Rafi said, they are all fish!'),
      T('বাবা বললেন, ইলিশ আর রুইয়ের ভেতরে মেরুদণ্ড আছে। চিংড়ি আর কাঁকড়ার মেরুদণ্ড নেই, আছে শক্ত খোলস।', 'Father said, hilsa and rui have a backbone inside. Prawns and crabs have no backbone, only a hard shell.')],
    items: [VE('🐟', 140, 360, .8), VE('🐠', 330, 360, .8), VE('🦐', 720, 360, .8, 1), VE('🦀', 910, 360, .8, 1), ['boy', 520, 300, 1.4, 0, 'bob', { pose: 'point' }], ['man', 1100, 290, 1.1, 1, 'bob']] },
  { bg: 'plain', lines: [T('মিল আর অমিল দেখে জীবকে দলে সাজানোকে বলে শ্রেণিবিন্যাস।', 'Grouping living things by their similarities and differences is called classification.'),
      T('মেরুদণ্ড আছে এমন প্রাণী মেরুদণ্ডী: মাছ, ব্যাঙ, সাপ, পাখি, মানুষ।', 'Animals with a backbone are vertebrates: fish, frogs, snakes, birds and people.'),
      T('মেরুদণ্ড নেই এমন প্রাণী অমেরুদণ্ডী: চিংড়ি, শামুক, প্রজাপতি, কেঁচো।', 'Animals without a backbone are invertebrates: prawns, snails, butterflies and earthworms.')],
    items: [VH(T('শ্রেণিবিন্যাস', 'Classification')), VL(T('মেরুদণ্ডী', 'Vertebrates'), 220, 120, 1, { bg: '#1F3C88' }), VL(T('অমেরুদণ্ডী', 'Invertebrates'), 860, 120, 2, { bg: '#0E9F87' }),
      ...['🐟', '🐸', '🐍', '🐦', '🧒'].map((e, i) => VE(e, 60 + (i % 3) * 150, 230 + Math.floor(i / 3) * 170, .65, 1, { d: i * .3 })),
      ...['🦐', '🐌', '🦋', '🪱'].map((e, i) => VE(e, 720 + (i % 2) * 170, 230 + Math.floor(i / 2) * 170, .65, 2, { d: i * .3 }))] },
  { bg: 'garden', lines: [T('উদ্ভিদও দুই দলে ভাগ হয়: সপুষ্পক, যেমন আম আর ধান; আর অপুষ্পক, যেমন ফার্ন আর শৈবাল।', 'Plants form two groups too: flowering plants like mango and rice, and non-flowering plants like ferns and algae.'),
      T('আর কিছু জীব এত ছোট যে অণুবীক্ষণ যন্ত্র ছাড়া দেখা যায় না। এরা অণুজীব।', 'And some living things are so small that we cannot see them without a microscope. They are microorganisms.')],
    items: [VE('🥭', 120, 230, .8, 0, { t: T('সপুষ্পক', 'Flowering'), tfs: 24 }), VE('🌾', 340, 230, .8), VE('🌿', 620, 230, .8, 0, { t: T('অপুষ্পক', 'Non-flowering'), tfs: 24 }), VE('🔬', 880, 120, .8, 1), VE('🦠', 1060, 260, .7, 1, { t: T('অণুজীব', 'Microbes'), tfs: 24 })] },
  { bg: 'board', lines: [T('মনে রাখো: শ্রেণিবিন্যাস করলে অনেক জীবকে সহজে চেনা আর মনে রাখা যায়। তাই বিজ্ঞানে চিংড়ি মাছ নয়!', 'Remember: classification helps us know and remember many living things easily. That is why, in science, a prawn is not a fish!')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('🦐', 300, 200, 1.2), ['cross', 560, 250, .7, 0, 'pop', { d: 1.2 }], VE('🐟', 780, 200, 1.2)] },
] };

// ===== Chapter 3: cells =====
VIDEOS['6-science-3-1'] = { title: T('কোষ: জীবনের ইট', 'The cell: the brick of life'), scenes: [
  { bg: 'room', lines: [T('রিনা দেখল, মা পেঁয়াজ কাটছেন। পেঁয়াজের পাতলা স্বচ্ছ খোসাটা সে স্কুলে নিয়ে গেল।', 'Rina saw her mother cutting onions. She took the thin, clear onion skin to school.')],
    items: [VE('🧅', 560, 300, 1), ['girl', 860, 300, 1.5, 0, 'bob', { pose: 'point' }]] },
  { bg: 'lab', lines: [T('অণুবীক্ষণ যন্ত্রে দেখে সে অবাক! সারি সারি ছোট্ট ইটের মতো ঘর।', 'Under the microscope she was amazed: rows of tiny brick-like rooms!'),
      T('শিক্ষক বললেন, এগুলো কোষ। তোমার শরীরেও আছে লক্ষ কোটি কোষ।', 'The teacher said, these are cells. Your body has trillions of them too.')],
    items: [VE('🔬', 140, 260, 1.1), ['magnifier', 420, 220, 1, 0, 'float'], ['bricks', 640, 210, 1.6, 0, 'pop'], ['teacher', 1020, 300, 1.4, 1, 'bob']] },
  { bg: 'plain', lines: [T('কোষ হলো জীবদেহের গঠন ও কাজের একক।', 'The cell is the unit of structure and function of living bodies.'),
      T('একই রকম কোষ মিলে টিস্যু, টিস্যু মিলে অঙ্গ, অঙ্গ মিলে তন্ত্র, আর সব মিলে পুরো দেহ।', 'Similar cells make a tissue, tissues make an organ, organs make a system, and together they make the whole body.')],
    items: [VH(T('কোষ থেকে দেহ', 'From cell to body')), ['cell', 60, 260, .8, 1, 'pop'], VA(230, 280, 1), ['bricks', 340, 250, .8, 1, 'pop', { d: .8 }], VA(530, 280, 1), VE('🫀', 650, 250, .8, 1, { t: T('অঙ্গ', 'Organ'), tfs: 22, d: 1.6 }), VA(830, 280, 1), VE('🧍', 950, 250, .8, 1, { t: T('দেহ', 'Body'), tfs: 22, d: 2.4 })] },
  { bg: 'board', lines: [T('মনে রাখো: বেশির ভাগ কোষ খালি চোখে দেখা যায় না, দেখতে লাগে অণুবীক্ষণ যন্ত্র।', 'Remember: most cells cannot be seen with the naked eye; we need a microscope.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('👁️', 300, 200, 1), ['cross', 330, 380, .5, 0, 'pop'], VE('🔬', 740, 200, 1), ['check', 770, 380, .5, 0, 'pop']] },
] };
VIDEOS['6-science-3-2'] = { title: T('উদ্ভিদ কোষ বনাম প্রাণী কোষ', 'Plant cell versus animal cell'), scenes: [
  { bg: 'plain', lines: [T('কোষকে একটা কারখানা ভাবো।', 'Think of a cell as a factory.'), T('নিউক্লিয়াস হলো ম্যানেজারের অফিস; সেখান থেকে সব কাজের নির্দেশ আসে।', 'The nucleus is the manager\'s office: all the instructions come from there.'),
      T('সাইটোপ্লাজম কারখানার মেঝে, যেখানে কাজ হয়। আর কোষঝিল্লি দারোয়ান: কী ঢুকবে আর কী বের হবে, তা ঠিক করে।', 'The cytoplasm is the factory floor, where the work happens. The membrane is the gatekeeper: it decides what goes in and out.')],
    items: [VE('🏭', 120, 240, 1), ['cell', 480, 200, 1.6, 0, 'pop'], VL(T('নিউক্লিয়াস', 'Nucleus'), 860, 130, 1, { bg: '#6A5AE0' }), VL(T('কোষঝিল্লি', 'Membrane'), 860, 300, 2, { bg: '#D9826B' })] },
  { bg: 'plain', lines: [T('উদ্ভিদ কোষে আরও আছে শক্ত কোষপ্রাচীর আর সবুজ ক্লোরোপ্লাস্ট, যেখানে খাবার তৈরি হয়।', 'Plant cells also have a strong cell wall and green chloroplasts, where food is made.'),
      T('প্রাণী কোষ সাধারণত গোলাকার; এতে কোষপ্রাচীর বা ক্লোরোপ্লাস্ট নেই।', 'Animal cells are usually round; they have no cell wall and no chloroplasts.')],
    items: [VL(T('উদ্ভিদ কোষ', 'Plant cell'), 220, 60, 0, { bg: '#2E7D32' }), ['cell', 150, 200, 1.5, 0, 'pop', { kind: 'plant' }], VL(T('প্রাণী কোষ', 'Animal cell'), 860, 60, 1, { bg: '#D9683B' }), ['cell', 780, 200, 1.5, 1, 'pop']] },
  { bg: 'board', lines: [T('মনে রাখো: দুই কোষেই আছে কোষঝিল্লি, সাইটোপ্লাজম আর নিউক্লিয়াস।', 'Remember: both cells have a membrane, cytoplasm and a nucleus.'),
      T('শুধু উদ্ভিদ কোষে আছে কোষপ্রাচীর, ক্লোরোপ্লাস্ট আর বড় কোষগহ্বর।', 'Only plant cells have a cell wall, chloroplasts and a large vacuole.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VL(T('দুটোতেই: ঝিল্লি · সাইটোপ্লাজম · নিউক্লিয়াস', 'Both: membrane · cytoplasm · nucleus'), 540, 170, 0, { w: 820, bg: '#FFFFFF', fg: '#13254F', fs: 28 }), VL(T('শুধু উদ্ভিদে: কোষপ্রাচীর · ক্লোরোপ্লাস্ট · বড় কোষগহ্বর', 'Plant only: wall · chloroplasts · large vacuole'), 540, 320, 1, { w: 900, bg: '#B9E07A', fg: '#13254F', fs: 28 })] },
] };

// ===== Chapter 4: the outside of a plant =====
VIDEOS['6-science-4-1'] = { title: T('গাছের অংশ ও কাজ', 'Plant parts and their jobs'), scenes: [
  { bg: 'garden', lines: [T('ঝড়ে পেঁপে গাছটা হেলে পড়ল, কিন্তু ভাঙল না। দাদু বললেন, মাটির নিচে মূল গাছটাকে শক্ত করে ধরে রাখে।', 'In the storm the papaya tree leaned but did not fall. Grandpa said, the roots hold it firmly under the ground.'),
      T('রাফি জিজ্ঞেস করল, পানি পাতায় না দিয়ে গোড়ায় দিলেন কেন? দাদু হাসলেন: মূল পানি টানে, কাণ্ড সেটা পাতায় পৌঁছে দেয়।', 'Rafi asked, why water the base and not the leaves? Grandpa smiled: roots draw up water and the stem carries it to the leaves.')],
    items: [['plant', 420, 160, 2, 0, 'sway', { lean: 10, h: 1.2 }], ['man', 860, 290, 1.2, 0, 'bob', { pose: 'point' }], ['boy', 120, 330, 1.4, 1, 'bob', { pose: 'think' }], VE('💧', 470, 420, .5, 1)] },
  { bg: 'plain', lines: [T('মূল গাছকে মাটিতে আটকে রাখে আর পানি ও খনিজ শোষণ করে।', 'The root anchors the plant and absorbs water and minerals.'), T('কাণ্ড ডালপালা ধরে রাখে আর পানি ও খাবার বহন করে।', 'The stem holds up the branches and leaves and carries water and food.'),
      T('পাতা সূর্যের আলো দিয়ে খাবার তৈরি করে।', 'The leaf makes food using sunlight.')],
    items: [VH(T('গাছের অংশ', 'Parts of a plant')), ['roots', 120, 250, 1.3, 0, 'pop'], VL(T('মূল', 'Root'), 130, 450, 0, { s: .8 }), VE('🪵', 520, 250, .9, 1, { t: T('কাণ্ড', 'Stem'), tfs: 26 }), VE('🍃', 880, 250, .9, 2, { t: T('পাতা', 'Leaf'), tfs: 26 }), ['sun', 1060, 90, .6, 2, 'pulse']] },
  { bg: 'garden', lines: [T('ফুল হলো প্রজনন অঙ্গ। ফুল থেকে ফল হয়, ফলের ভেতরে বীজ।', 'The flower is the reproductive organ. Flowers become fruits, with seeds inside.'), T('বীজ থেকে আবার নতুন গাছ জন্মায়।', 'From a seed, a new plant grows again.')],
    items: [VE('🌸', 100, 250, .8), VA(280, 300, 0), VE('🥭', 400, 250, .8, 0, { d: .8 }), VA(580, 300, 0), VE('🌰', 700, 250, .8, 0, { d: 1.6 }), VA(880, 300, 1), VE('🌱', 1000, 250, .8, 1)] },
  { bg: 'board', lines: [T('মনে রাখো: মূল আটকায় ও শোষে, কাণ্ড ধরে রাখে ও বহন করে, পাতা খাবার বানায়, আর ফুল থেকে হয় ফল ও বীজ।', 'Remember: roots anchor and absorb, stems support and carry, leaves make food, and flowers give fruits and seeds.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...[['🌱', T('মূল', 'Root')], ['🪵', T('কাণ্ড', 'Stem')], ['🍃', T('পাতা', 'Leaf')], ['🌸', T('ফুল', 'Flower')]].map(([e, t], i) => VE(e, 150 + i * 250, 230, .8, 0, { t, tfs: 26, d: i * .5 }))] },
] };
VIDEOS['6-science-4-2'] = { title: T('মূল ও পাতার রকমফের', 'Kinds of roots and leaves'), scenes: [
  { bg: 'garden', lines: [T('মিনা একটা সরিষার চারা আর এক গোছা দূর্বা ঘাস তুলল।', 'Mina pulled up a mustard seedling and some durba grass.'),
      T('সরিষার একটা মোটা মূল সোজা নিচে গেছে, পাশে সরু শাখা। একে বলে প্রধান মূল।', 'The mustard had one thick root going straight down, with thin side branches. This is a tap root.'),
      T('ঘাসের অনেকগুলো সমান সরু মূল গুচ্ছ হয়ে আছে। একে বলে গুচ্ছমূল।', 'The grass had many equal thin roots in a bunch. These are fibrous roots.')],
    items: [['girl', 560, 300, 1.4, 0, 'bob'], ['roots', 120, 170, 1.4, 1, 'pop'], VL(T('প্রধান মূল', 'Tap root'), 160, 440, 1, { bg: '#8A5A2C' }), ['roots', 860, 170, 1.4, 2, 'pop', { kind: 'fibrous' }], VL(T('গুচ্ছমূল', 'Fibrous roots'), 900, 440, 2, { bg: '#8A5A2C' })] },
  { bg: 'plain', lines: [T('পাতাও আলাদা। আমপাতার শিরা জালের মতো ছড়ানো: জালিকা শিরাবিন্যাস।', 'Leaves differ too. Mango leaves have veins spread like a net: net venation.'),
      T('ধান আর ঘাসের পাতার শিরা পাশাপাশি সমান্তরাল: সমান্তরাল শিরাবিন্যাস।', 'Rice and grass leaves have veins running side by side: parallel venation.')],
    items: [['leafv', 200, 70, 1.5, 0, 'sway'], VL(T('জালিকা', 'Net veins'), 260, 400, 0, { bg: '#2E7D32' }), ['leafv', 820, 70, 1.5, 1, 'sway', { kind: 'parallel' }], VL(T('সমান্তরাল', 'Parallel veins'), 880, 400, 1, { bg: '#2E7D32' })] },
  { bg: 'board', lines: [T('মনে রাখো: সাধারণত প্রধান মূলের গাছে জালিকা শিরার পাতা,', 'Remember: usually, plants with a tap root have net-veined leaves,'), T('আর গুচ্ছমূলের গাছে সমান্তরাল শিরার পাতা থাকে।', 'and plants with fibrous roots have parallel-veined leaves.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ['roots', 150, 170, .9, 0, 'pop'], VA(380, 230, 0), ['leafv', 520, 150, .9, 0, 'pop'], ['roots', 150, 380, .9, 1, 'pop', { kind: 'fibrous' }], VA(380, 440, 1), ['leafv', 520, 360, .9, 1, 'pop', { kind: 'parallel' }]] },
] };

// ===== Chapter 5: photosynthesis =====
VIDEOS['6-science-5-1'] = { title: T('পাতার রান্নাঘর', 'The leaf\'s kitchen'), scenes: [
  { bg: 'room', lines: [T('মা চুলায় চাল আর পানি দিয়ে ভাত রাঁধেন। গাছও রান্না করে!', 'Mother cooks rice on a stove with rice and water. Plants cook too!')],
    items: [VE('🍳', 380, 280, 1), VE('🍚', 620, 280, .8), ['plant', 900, 300, 1.4, 0, 'sway', { flower: 1 }]] },
  { bg: 'garden', lines: [T('গাছের চুলা হলো সূর্যের আলো। পাতার সবুজ ক্লোরোফিল সেই আলো শোষণ করে।', 'The plant\'s stove is sunlight. The green chlorophyll in the leaf absorbs that light.'),
      T('মূল দিয়ে মাটি থেকে আসে পানি।', 'Water comes up from the soil through the roots.'),
      T('আর পাতার ছোট্ট ছিদ্র দিয়ে বাতাস থেকে ঢোকে কার্বন ডাই-অক্সাইড।', 'And carbon dioxide enters from the air through tiny pores in the leaf.')],
    items: [['sun', 60, 40, .9, 0, 'pulse'], ['rays', 240, 120, 1, 0, 'shine'], VE('🍃', 520, 200, 1.2, 0), VE('💧', 560, 450, .5, 1), ['arrow', 600, 380, .5, 1, 'slide'], VL(T('CO₂', 'CO₂'), 940, 160, 2, { bg: '#5B6478' }), VA(820, 260, 2, { c: '#5B6478' })] },
  { bg: 'plain', lines: [T('রান্না শেষে তৈরি হয় চিনি, মানে খাবার। আর ধোঁয়ার বদলে বের হয় অক্সিজেন, যা আমরা শ্বাসে নিই।', 'The meal is sugar, which is food. And instead of smoke, out comes oxygen, which we breathe.'),
      T('একে বলে সালোকসংশ্লেষণ।', 'This is called photosynthesis.')],
    items: [VE('🍃', 460, 200, 1.1), VE('🍬', 140, 220, .8, 0, { t: T('চিনি', 'Sugar'), tfs: 26 }), VL(T('O₂', 'O₂'), 900, 160, 0, { bg: '#0E9F87' }), VE('🧒', 1000, 300, .8), VL(T('সালোকসংশ্লেষণ', 'Photosynthesis'), 540, 380, 1, { w: 420, bg: '#F5A623', fg: '#13254F' })] },
  { bg: 'board', lines: [T('মনে রাখো: পানি আর কার্বন ডাই-অক্সাইড, সূর্যালোক আর ক্লোরোফিলের সাহায্যে, হয়ে যায় চিনি আর অক্সিজেন।', 'Remember: water and carbon dioxide, with sunlight and chlorophyll, become sugar and oxygen.'),
      T('এটা দিনের আলোয়, প্রধানত পাতায় ঘটে।', 'This happens in daylight, mainly in the leaves.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VL(T('পানি + CO₂', 'Water + CO₂'), 250, 200, 0, { w: 300, bg: '#FFFFFF', fg: '#13254F' }), ['arrow', 430, 210, .7, 0, 'slide'], VE('☀️', 515, 250, .4, 0, { plain: 1 }), VL(T('চিনি + O₂', 'Sugar + O₂'), 830, 200, 0, { w: 300, bg: '#B9E07A', fg: '#13254F', d: 1 }), VE('🍃', 470, 340, .7, 1)] },
] };
VIDEOS['6-science-5-2'] = { title: T('কেন সালোকসংশ্লেষণ এত জরুরি', 'Why photosynthesis matters'), scenes: [
  { bg: 'garden', lines: [T('গরু ঘাস খায়, আর আমরা খাই গরুর দুধ। কিন্তু ঘাস খাবার পেল কোথা থেকে?', 'Cows eat grass and we drink their milk. But where did the grass get its food?'),
      T('সূর্যের আলো থেকে, সালোকসংশ্লেষণে! তাই সবুজ উদ্ভিদকে বলে উৎপাদক।', 'From sunlight, through photosynthesis! So green plants are called producers.')],
    items: [['sun', 1040, 40, .8, 0, 'pulse'], VE('🌿', 160, 300, .8), VA(340, 340, 0), VE('🐄', 470, 290, 1), VA(690, 340, 0), VE('🥛', 800, 300, .8), ['think', 880, 100, .8, 0, 'pop', { t: '?', fs: 50 }], VL(T('উৎপাদক', 'Producer'), 200, 180, 1, { bg: '#2E7D32' })] },
  { bg: 'plain', lines: [T('খাদ্যশৃঙ্খল সবসময় সবুজ উদ্ভিদ দিয়ে শুরু: ঘাস, তারপর গরু, তারপর মানুষ।', 'A food chain always starts with green plants: grass, then a cow, then a person.')],
    items: [VH(T('খাদ্যশৃঙ্খল', 'Food chain')), VE('🌿', 140, 240, .9), VA(350, 300, 0), VE('🐄', 500, 240, .9, 0, { d: .8 }), VA(710, 300, 0), VE('🧒', 860, 240, .9, 0, { d: 1.6 })] },
  { bg: 'garden', lines: [T('গাছ যে অক্সিজেন ছাড়ে, আমরা তা শ্বাসে নিই।', 'We breathe in the oxygen that trees give out.'), T('বন কাটলে বাতাসে কার্বন ডাই-অক্সাইড বাড়ে আর অক্সিজেন কমে।', 'Cutting down forests raises carbon dioxide in the air and lowers oxygen.')],
    items: [VE('🌳', 160, 230, 1.2), VL(T('O₂', 'O₂'), 420, 200, 0, { bg: '#0E9F87' }), ['girl', 560, 300, 1.4, 0, 'bob'], VE('🪓', 900, 230, .9, 1), ['cross', 960, 90, .5, 1, 'pop'], VL(T('CO₂ বাড়ে', 'More CO₂'), 920, 460, 1, { bg: '#EF5B4B' })] },
  { bg: 'board', lines: [T('মনে রাখো: সবুজ উদ্ভিদ উৎপাদক; সব প্রাণী সরাসরি বা পরোক্ষভাবে উদ্ভিদের খাবারের ওপর নির্ভর করে।', 'Remember: green plants are producers; all animals depend on plant food directly or indirectly.'),
      T('সালোকসংশ্লেষণ বাতাসে অক্সিজেন আর কার্বন ডাই-অক্সাইডের ভারসাম্য রাখে। তাই গাছ লাগাও।', 'Photosynthesis keeps oxygen and carbon dioxide balanced in the air. So plant trees.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('🌳', 220, 200, 1), VE('⚖️', 540, 200, 1, 1), VE('🌱', 860, 200, 1, 1, { t: T('গাছ লাগাও', 'Plant trees'), tfs: 24 })] },
] };
