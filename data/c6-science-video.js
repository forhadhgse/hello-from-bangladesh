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
      items: [['label', 540, 30, 1, 0, 'pop', { t: T('ধাপ ১: প্রশ্ন বা সমস্যা', 'Step 1: a question or problem'), w: 300, bg: '#F5A623', fg: '#13254F' }], ['question', 230, 220, 1.4, 0, 'pulse'],
        ['girl', 560, 300, 1.6, 0, 'bob', { pose: 'think' }], ['think', 760, 140, 1.25, 1, 'pop', { t: T('গাছ কি আলোর', 'Do plants grow'), t2: T('দিকে বাড়ে?', 'towards light?'), fs: 30 }]] },
    { bg: 'plain', lines: [
        T('এরপর সে বই পড়ে আর মাকে জিজ্ঞেস করে তথ্য জোগাড় করল।', 'Next she gathered information by reading and asking her mother.'),
        T('তারপর একটি সম্ভাব্য উত্তর লিখল: হয়তো গাছ আলোর দিকে বাড়ে। একে বলে অনুমান।', 'Then she wrote a likely answer: maybe plants grow towards light. This is called a hypothesis.')],
      items: [['label', 540, 30, 1, 0, 'pop', { t: T('ধাপ ২–৩: তথ্য সংগ্রহ ও অনুমান', 'Steps 2–3: information and hypothesis'), w: 460, bg: '#F5A623', fg: '#13254F' }],
        ['notebook', 180, 250, 1.3, 0, 'float'], ['girl', 520, 300, 1.6, 0, 'bob', { pose: 'write' }], ['bulb', 880, 170, 1.2, 1, 'pop'], ['label', 860, 420, 1, 1, 'pop', { t: T('অনুমান', 'Hypothesis'), bg: '#0E9F87' }]] },
    { bg: 'split', lines: [
        T('এবার পরীক্ষা। সে একই রকম দুটি চারা নিল।', 'Now the experiment. She took two similar seedlings.'),
        T('একটি রাখল জানালার পাশে আলোতে, অন্যটি ঘরের অন্ধকার কোণে।', 'She kept one by the window in the light, and the other in a dark corner of the room.'),
        T('পানি, মাটি আর টব একই রাখল; বদলাল শুধু আলো।', 'Water, soil and pot stayed the same; only the light was different.')],
      items: [['label', 540, 20, 1, 0, 'pop', { t: T('ধাপ ৪–৫: পরীক্ষণ ও পর্যবেক্ষণ', 'Steps 4–5: experiment and observation'), w: 480, bg: '#F5A623', fg: '#13254F' }],
        ['plant', 200, 360, 1.3, 1, 'pop', { h: .55 }], ['plant', 860, 360, 1.3, 1, 'pop', { h: .55 }],
        ['label', 160, 260, .9, 1, 'pop', { t: T('আলো', 'Light'), bg: '#F5A623', fg: '#13254F' }], ['label', 820, 260, .9, 1, 'pop', { t: T('অন্ধকার', 'Dark'), bg: '#13254F' }],
        ['label', 540, 130, 1, 2, 'pop', { t: T('বদলাল শুধু একটি জিনিস: আলো', 'Only one thing changed: light'), w: 520, bg: '#0E9F87' }]] },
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
      items: [['label', 540, 30, 1, 0, 'pop', { t: T('ধাপ ৬–৮: বিশ্লেষণ, সিদ্ধান্ত ও প্রকাশ', 'Steps 6–8: analyse, conclude and share'), w: 560, bg: '#F5A623', fg: '#13254F' }],
        ['chart', 160, 230, 1.5, 0, 'pop', { a: 130, b: 45 }], ['girl', 560, 300, 1.6, 0, 'bob', { pose: 'point', mood: 'wow' }], ['check', 900, 200, 1, 0, 'pop'],
        ['bubble', 820, 400, 1.1, 1, 'pop', { t: T('গাছ আলোর দিকে', 'Plants grow'), t2: T('বাড়ে!', 'towards light!'), fs: 28 }]] },
    { bg: 'board', lines: [
        T('এই আটটি ধাপকেই বলে বৈজ্ঞানিক প্রক্রিয়া।', 'These eight steps are called the scientific process.'),
        T('প্রশ্ন নির্বাচন, তথ্য সংগ্রহ, অনুমান, পরীক্ষার পরিকল্পনা, পর্যবেক্ষণ ও উপাত্ত সংগ্রহ, উপাত্ত বিশ্লেষণ, অনুমান গ্রহণ বা বর্জন, আর ফল প্রকাশ।', 'Choosing a question, gathering information, a hypothesis, planning the test, observing and collecting data, analysing the data, accepting or rejecting the hypothesis, and sharing the results.')],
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
        ['label', 250, 470, .9, 1, 'pop', { t: T('রাফির হাত', 'Rafi\'s hand'), bg: '#3B82F6' }], ['label', 800, 470, .9, 1, 'pop', { t: T('বাবার হাত', 'Father\'s hand'), bg: '#0E9F87' }]] },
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
VIDEOS['6-science-2-1'] = { for: T('পাঠ ১–২', 'Lessons 1–2', ''), title: T('জীব চেনার উপায়', 'How to recognise a living thing'), scenes: [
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
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...[['🍚', T('খাদ্য', 'Food')], ['🫁', T('শ্বসন', 'Breathing')], ['🌱', T('বৃদ্ধি', 'Growth')], ['🌼', T('সাড়া', 'Response')], ['🐣', T('প্রজনন', 'Young')], ['🚽', T('বর্জ্য', 'Waste')]].map(([e, t], i) => VE(e, 170 + (i % 3) * 330, 165 + Math.floor(i / 3) * 185, .75, 0, { t, tfs: 30, d: i * .35 })), VE('🚗', 1030, 245, .55, 1, { t: T('জড়', 'Non-living'), tfs: 34 })] },
] };
VIDEOS['6-science-2-2'] = { for: T('পাঠ ৩', 'Lesson 3', ''), title: T('শ্রেণিবিন্যাস: জীবকে দলে সাজানো', 'Classification: sorting living things'), scenes: [
  { bg: 'market', lines: [T('মাছের বাজারে ইলিশ, রুই, চিংড়ি আর কাঁকড়া। রাফি বলল, সবই মাছ!', 'At the fish market there were hilsa, rui, prawns and crabs. Rafi said, they are all fish!'),
      T('বাবা বললেন, ইলিশ আর রুইয়ের ভেতরে মেরুদণ্ড আছে। চিংড়ি আর কাঁকড়ার মেরুদণ্ড নেই, আছে শক্ত খোলস।', 'Father said, hilsa and rui have a backbone inside. Prawns and crabs have no backbone, only a hard shell.')],
    items: [VE('🐟', 140, 360, .8), VE('🐠', 330, 360, .8), VE('🦐', 720, 360, .8, 1), VE('🦀', 910, 360, .8, 1), ['boy', 520, 300, 1.4, 0, 'bob', { pose: 'point' }], ['man', 1100, 290, 1.1, 1, 'bob']] },
  { bg: 'plain', lines: [T('মিল আর অমিল দেখে জীবকে দলে সাজানোকে বলে শ্রেণিবিন্যাস।', 'Grouping living things by their similarities and differences is called classification.'),
      T('মেরুদণ্ড আছে এমন প্রাণী মেরুদণ্ডী: মাছ, ব্যাঙ, সাপ, পাখি, মানুষ।', 'Animals with a backbone are vertebrates: fish, frogs, snakes, birds and people.'),
      T('মেরুদণ্ড নেই এমন প্রাণী অমেরুদণ্ডী: চিংড়ি, শামুক, প্রজাপতি, কেঁচো।', 'Animals without a backbone are invertebrates: prawns, snails, butterflies and earthworms.')],
    items: [VH(T('শ্রেণিবিন্যাস', 'Classification')), VL(T('মেরুদণ্ডী', 'Vertebrates'), 220, 120, 1, { bg: '#1F3C88' }), VL(T('অমেরুদণ্ডী', 'Invertebrates'), 860, 120, 2, { bg: '#0E9F87' }),
      ...['🐟', '🐸', '🐍', '🐦', '🧒'].map((e, i) => VE(e, 60 + (i % 3) * 150, 248 + Math.floor(i / 3) * 170, .65, 1, { d: i * .3 })),
      ...['🦐', '🐌', '🦋', '🪱'].map((e, i) => VE(e, 720 + (i % 2) * 170, 248 + Math.floor(i / 2) * 170, .65, 2, { d: i * .3 }))] },
  { bg: 'garden', lines: [T('উদ্ভিদও দুই দলে ভাগ হয়: সপুষ্পক, যেমন আম আর ধান; আর অপুষ্পক, যেমন ফার্ন আর শৈবাল।', 'Plants form two groups too: flowering plants like mango and rice, and non-flowering plants like ferns and algae.'),
      T('আর কিছু জীব এত ছোট যে অণুবীক্ষণ যন্ত্র ছাড়া দেখা যায় না। এরা অণুজীব।', 'And some living things are so small that we cannot see them without a microscope. They are microorganisms.')],
    items: [VE('🥭', 120, 230, .8, 0, { t: T('সপুষ্পক', 'Flowering'), tfs: 24 }), VE('🌾', 340, 230, .8), VE('🌿', 620, 230, .8, 0, { t: T('অপুষ্পক', 'Non-flowering'), tfs: 24 }), VE('🔬', 880, 120, .8, 1), VE('🦠', 1060, 260, .7, 1, { t: T('অণুজীব', 'Microbes'), tfs: 24 })] },
  { bg: 'board', lines: [T('মনে রাখো: শ্রেণিবিন্যাস করলে অনেক জীবকে সহজে চেনা আর মনে রাখা যায়। তাই বিজ্ঞানে চিংড়ি মাছ নয়!', 'Remember: classification helps us know and remember many living things easily. That is why, in science, a prawn is not a fish!')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('🦐', 300, 200, 1.2), ['cross', 560, 250, .7, 0, 'pop', { d: 1.2 }], VE('🐟', 780, 200, 1.2)] },
] };

// ===== Chapter 3: cells =====
VIDEOS['6-science-3-1'] = { for: T('পাঠ ১, ৯–১০', 'Lessons 1, 9–10', ''), title: T('কোষ: জীবনের ইট', 'The cell: the brick of life'), scenes: [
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
VIDEOS['6-science-3-2'] = { for: T('পাঠ ৩–৮', 'Lessons 3–8', ''), title: T('উদ্ভিদ কোষ বনাম প্রাণী কোষ', 'Plant cell versus animal cell'), scenes: [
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
VIDEOS['6-science-4-1'] = { for: T('পাঠ ১, ৭–৮', 'Lessons 1, 7–8', ''), title: T('গাছের অংশ ও কাজ', 'Plant parts and their jobs'), scenes: [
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
VIDEOS['6-science-4-2'] = { for: T('পাঠ ৩–৪', 'Lessons 3–4', ''), title: T('মূল ও পাতার রকমফের', 'Kinds of roots and leaves'), scenes: [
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
VIDEOS['6-science-5-1'] = { for: T('পাঠ ১–৬', 'Lessons 1–6', ''), title: T('পাতার রান্নাঘর', 'The leaf\'s kitchen'), scenes: [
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
VIDEOS['6-science-5-2'] = { for: T('পাঠ ৭', 'Lesson 7', ''), title: T('কেন সালোকসংশ্লেষণ এত জরুরি', 'Why photosynthesis matters'), scenes: [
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

// ===== Chapter 6: sense organs =====
VIDEOS['6-science-6-1'] = { for: T('পাঠ ১–৩, ৭–৮', 'Lessons 1–3, 7–8', ''), title: T('পাঁচ ইন্দ্রিয়, এক মস্তিষ্ক', 'Five senses, one brain'), scenes: [
  { bg: 'market', lines: [T('রিনা গেল পিঠা উৎসবে।', 'Rina went to a pitha festival.'),
      T('চোখে দেখল রঙিন পিঠা, নাকে পেল গুড়ের গন্ধ, কানে শুনল ভাজার ছ্যাঁৎ শব্দ।', 'Her eyes saw colourful cakes, her nose smelled jaggery, and her ears heard the sizzle of frying.'),
      T('হাতে ধরল গরম পুলি পিঠা, আর জিভে পেল মিষ্টি স্বাদ।', 'Her hands held a warm puli pitha, and her tongue tasted sweetness.')],
    items: [['girl', 540, 300, 1.5, 0, 'bob', { mood: 'wow' }], VE('👁️', 100, 120, .7, 1), VE('👃', 320, 80, .7, 1, { d: .6 }), VE('👂', 800, 80, .7, 1, { d: 1.2 }), VE('✋', 1000, 160, .7, 2), VE('👅', 200, 330, .7, 2, { d: .6 }), VE('🥟', 840, 340, .8, 1)] },
  { bg: 'plain', lines: [T('পাঁচটি ইন্দ্রিয় বার্তা পাঠাল মস্তিষ্কে, আর মস্তিষ্ক বলল: দারুণ!', 'Five sense organs sent messages to her brain, and the brain said: wonderful!')],
    items: [VE('🧠', 500, 200, 1.4), ...['👁️', '👂', '👃', '👅', '✋'].map((e, i) => VE(e, [120, 140, 900, 940, 520][i], [100, 360, 100, 360, 470][i], .55, 0, { d: i * .4 })), ['bubble', 800, 230, .9, 0, 'pop', { t: T('দারুণ!', 'Wonderful!'), fs: 36, d: 2.4 }]] },
  { bg: 'room', lines: [T('গরম কিছুতে হাত লাগলে ত্বক স্নায়ুর মাধ্যমে মস্তিষ্কে বার্তা পাঠায়।', 'When the hand touches something hot, the skin sends a message to the brain through nerves.'),
      T('মস্তিষ্ক সঙ্গে সঙ্গে আদেশ দেয়: হাত সরাও!', 'At once the brain gives an order: pull your hand away!')],
    items: [VE('🔥', 260, 300, .9), ['hand', 420, 260, .8, 0, 'pop'], ['dash', 560, 300, 1, 0, 'slide', { len: 220, dy: -120, c: '#F5A623' }], VE('🧠', 820, 100, 1), ['bubble', 840, 360, .9, 1, 'pop', { t: T('হাত সরাও!', 'Pull away!'), fs: 34 }]] },
  { bg: 'board', lines: [T('মনে রাখো: চোখে দেখি, কানে শুনি, নাকে গন্ধ পাই, জিভে স্বাদ নিই, আর ত্বকে স্পর্শ বুঝি।', 'Remember: eyes see, ears hear, the nose smells, the tongue tastes and the skin feels touch.'),
      T('ইন্দ্রিয় উদ্দীপনা গ্রহণ করে, স্নায়ু তা বহন করে, আর মস্তিষ্ক বুঝে সাড়া দেয়।', 'A sense organ receives the stimulus, nerves carry it, and the brain understands and responds.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...[['👁️', T('দেখা', 'Sight')], ['👂', T('শোনা', 'Hearing')], ['👃', T('গন্ধ', 'Smell')], ['👅', T('স্বাদ', 'Taste')], ['✋', T('স্পর্শ', 'Touch')]].map(([e, t], i) => VE(e, 110 + i * 200, 190, .7, 0, { t, tfs: 26, d: i * .4 })), VL(T('ইন্দ্রিয় → স্নায়ু → মস্তিষ্ক', 'Sense organ → nerve → brain'), 540, 380, 1, { w: 560, bg: '#FFFFFF', fg: '#13254F' })] },
] };
VIDEOS['6-science-6-2'] = { for: T('পাঠ ১–৬', 'Lessons 1–6', ''), title: T('আমরা কীভাবে দেখি ও শুনি', 'How we see and hear'), scenes: [
  { bg: 'plain', lines: [T('চোখ যেন একটা ক্যামেরা।', 'The eye is like a camera.'), T('আলো কর্নিয়া পেরিয়ে পিউপিল দিয়ে ঢোকে। লেন্স ছবিটাকে পেছনের রেটিনায় ফেলে।', 'Light passes the cornea and enters through the pupil. The lens focuses the picture onto the retina at the back.'),
      T('তারপর একটা স্নায়ু ছবির খবর মস্তিষ্কে পাঠায়।', 'Then a nerve sends the picture to the brain.')],
    items: [VE('📷', 120, 220, .9), ['eyed', 470, 180, 1.6, 1, 'pop'], VL(T('লেন্স', 'Lens'), 470, 70, 1, { bg: '#C99A1E', s: .8 }), VL(T('রেটিনা', 'Retina'), 820, 70, 1, { bg: '#EF5B4B', s: .8 }), VE('🧠', 1060, 230, .7, 2)] },
  { bg: 'room', lines: [T('আর কান? ঢোল বাজালে বাতাস কাঁপে। সেই কম্পন কানের পর্দায় লাগে, পর্দাও কাঁপে।', 'And the ear? Beating a drum makes the air vibrate. The vibration hits the eardrum, and the eardrum vibrates too.'),
      T('তারপর স্নায়ু সেই খবর মস্তিষ্কে পৌঁছে দেয়।', 'Then a nerve carries the message to the brain.')],
    items: [VE('🪘', 120, 280, 1), ['wave', 360, 280, 1.4, 0, 'shine', { c: '#3B82F6' }], VE('👂', 700, 270, 1), ['dash', 880, 300, .8, 1, 'slide', { len: 160, dy: -100, c: '#F5A623' }], VE('🧠', 1040, 130, .8, 1)] },
  { bg: 'board', lines: [T('মনে রাখো: চোখের অংশ কর্নিয়া, আইরিশ, পিউপিল, লেন্স ও রেটিনা।', 'Remember: the parts of the eye are the cornea, iris, pupil, lens and retina.'),
      T('যত্ন নাও: ভালো আলোয় পড়ো, চোখ ঘষো না, আর জোরে শব্দ এড়িয়ে চলো।', 'Take care: read in good light, do not rub your eyes, and avoid loud noise.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ['eyed', 330, 140, 1, 0, 'pop'], VE('💡', 160, 360, .6, 1, { t: T('ভালো আলো', 'Good light'), tfs: 22 }), VE('🙅', 540, 360, .6, 1, { t: T('চোখ ঘষো না', 'No rubbing'), tfs: 22, d: .6 }), VE('🔇', 920, 360, .6, 1, { t: T('কম শব্দ', 'Less noise'), tfs: 22, d: 1.2 })] },
] };

// ===== Chapter 7: matter =====
VIDEOS['6-science-7-1'] = { for: T('পাঠ ১–৩', 'Lessons 1–3', ''), title: T('পদার্থের তিন অবস্থা', 'Three states of matter'), scenes: [
  { bg: 'room', lines: [T('এক গ্লাস পানিতে বরফ দিলাম।', 'We put ice in a glass of water.'), T('বরফের নিজের আকার আছে: কঠিন। পানি পাত্রের আকার নেয়: তরল।', 'Ice has its own shape: it is a solid. Water takes the shape of its container: it is a liquid.'),
      T('ফুটন্ত পানির বাষ্প সারা ঘরে ছড়িয়ে পড়ে: বায়বীয়। একই পদার্থ, তিন রূপ!', 'Steam from boiling water spreads through the room: it is a gas. One substance, three forms!')],
    items: [VE('🧊', 140, 260, 1, 1, { t: T('কঠিন', 'Solid'), tfs: 26 }), VE('🥛', 520, 260, 1, 1, { t: T('তরল', 'Liquid'), tfs: 26, d: .8 }), VE('♨️', 900, 260, 1, 2, { t: T('বায়বীয়', 'Gas'), tfs: 26 })] },
  { bg: 'plain', lines: [T('পার্থক্য হলো কণাগুলো কত কাছাকাছি আর কতটা নড়ে।', 'The difference is how close the particles are and how much they move.'),
      T('কঠিনে কণা ঠাসাঠাসি; তরলে একটু দূরে, গড়িয়ে চলে; গ্যাসে অনেক দূরে, ছুটে বেড়ায়।', 'In a solid they are packed tight; in a liquid a little apart and sliding; in a gas far apart and rushing about.')],
    items: [VH(T('কণার সাজ', 'How particles sit')), ['particles', 120, 160, 1.3, 1, 'pop', { st: 'solid' }], ['particles', 500, 160, 1.3, 1, 'pop', { st: 'liquid', d: .8 }], ['particles', 880, 160, 1.3, 1, 'pop', { st: 'gas', d: 1.6 }],
      VL(T('কঠিন', 'Solid'), 250, 430, 1, { bg: '#1F3C88', s: .9 }), VL(T('তরল', 'Liquid'), 630, 430, 1, { bg: '#3B82F6', s: .9, d: .8 }), VL(T('বায়বীয়', 'Gas'), 1010, 430, 1, { bg: '#5B6478', s: .9, d: 1.6 })] },
  { bg: 'board', lines: [T('মনে রাখো: কঠিনের আকার ও আয়তন দুটোই নির্দিষ্ট।', 'Remember: a solid has a fixed shape and a fixed volume.'), T('তরলের আয়তন নির্দিষ্ট, আকার নয়। আর গ্যাসের কোনোটাই নির্দিষ্ট নয়।', 'A liquid has a fixed volume but no fixed shape. A gas has neither.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VL(T('কঠিন: আকার ✓ আয়তন ✓', 'Solid: shape ✓ volume ✓'), 540, 150, 0, { w: 560, bg: '#FFFFFF', fg: '#13254F' }), VL(T('তরল: আকার ✗ আয়তন ✓', 'Liquid: shape ✗ volume ✓'), 540, 270, 1, { w: 560, bg: '#FFFFFF', fg: '#13254F' }), VL(T('গ্যাস: আকার ✗ আয়তন ✗', 'Gas: shape ✗ volume ✗'), 540, 390, 1, { w: 560, bg: '#FFFFFF', fg: '#13254F', d: 1.6 })] },
] };
VIDEOS['6-science-7-2'] = { for: T('পাঠ ৯–১১', 'Lessons 9–11', ''), title: T('তাপের প্রভাব ও পরিবর্তন', 'Effects of heat and kinds of change'), scenes: [
  { bg: 'room', lines: [T('শীতের সকালে মা খেজুরের রস জ্বাল দিয়ে গুড় বানাচ্ছিলেন। রাফি দেখল, ঢাকনার নিচে পানির ফোঁটা জমছে।', 'On a winter morning Mother was boiling date juice into jaggery. Rafi saw drops of water forming under the lid.')],
    items: [VE('🍯', 400, 280, 1), VE('♨️', 420, 80, .7), ['boy', 800, 300, 1.5, 0, 'bob', { mood: 'wow' }]] },
  { bg: 'plain', lines: [T('তাপ দিলে কঠিন গলে তরল হয়: গলন।', 'Heat turns a solid into a liquid: melting.'), T('আরও তাপে তরল বাষ্প হয়: স্ফুটন বা বাষ্পীভবন।', 'More heat turns a liquid into vapour: boiling or evaporation.'),
      T('ঠান্ডা হলে বাষ্প আবার পানি হয়: ঘনীভবন। ঢাকনার ফোঁটাগুলো তাই।', 'When it cools, vapour turns back into water: condensation. That is what the drops on the lid were.')],
    items: [VE('🧊', 90, 220, .8), VA(260, 270, 0), VE('💧', 380, 220, .8, 0, { t: T('গলন', 'Melting'), tfs: 22 }), VA(560, 270, 1), VE('♨️', 680, 220, .8, 1, { t: T('বাষ্প', 'Vapour'), tfs: 22 }), VA(860, 270, 2), VE('💧', 980, 220, .8, 2, { t: T('ঘনীভবন', 'Condensation'), tfs: 22 })] },
  { bg: 'room', lines: [T('চুলার পাশে মোম গলে গেল, ঠান্ডা হলে আবার জমল: তখনও মোমই। এটা ভৌত পরিবর্তন।', 'Wax near the stove melted and set again when cool: still wax. This is a physical change.'),
      T('কিন্তু দেশলাইয়ের কাঠি পুড়ে ছাই হলো, আর ছাই কখনো কাঠি হয় না। এটা রাসায়নিক পরিবর্তন।', 'But a matchstick burned to ash, and ash can never become a matchstick again. This is a chemical change.')],
    items: [VE('🕯️', 140, 230, .9), VL(T('ভৌত', 'Physical'), 180, 400, 0, { bg: '#3B82F6' }), VE('🔥', 700, 230, .9, 1), VA(880, 280, 1), VE('⚫', 1000, 230, .7, 1, { t: T('ছাই', 'Ash'), tfs: 22 }), VL(T('রাসায়নিক', 'Chemical'), 860, 400, 1, { bg: '#EF5B4B' })] },
  { bg: 'board', lines: [T('মনে রাখো: ভৌত পরিবর্তনে নতুন পদার্থ হয় না, সাধারণত আগের অবস্থায় ফেরানো যায়।', 'Remember: a physical change makes no new substance and can usually be reversed.'),
      T('রাসায়নিক পরিবর্তনে নতুন পদার্থ তৈরি হয়, সহজে ফেরানো যায় না: যেমন পোড়া, মরিচা ধরা, রান্না।', 'A chemical change makes a new substance and is not easily reversed: burning, rusting, cooking.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('🧊', 180, 170, .7, 0, { t: T('ফেরানো যায়', 'Reversible'), tfs: 22 }), VE('🕯️', 380, 170, .7), VE('🔥', 640, 330, .7, 1, { t: T('নতুন পদার্থ', 'New substance'), tfs: 22 }), VE('🍳', 860, 330, .7, 1)] },
] };

// ===== Chapter 8: mixtures =====
VIDEOS['6-science-8-1'] = { for: T('পাঠ ১–৪', 'Lessons 1–4', ''), title: T('মিশ্রণ ও দ্রবণ', 'Mixtures and solutions'), scenes: [
  { bg: 'room', lines: [T('মা খিচুড়ির জন্য চাল আর ডাল মেশালেন।', 'Mother mixed rice and lentils for khichuri.'), T('চাল চালই থাকল, ডাল ডালই থাকল। চাইলে বেছে আলাদা করা যায়। একে বলে মিশ্রণ।', 'The rice stayed rice and the lentils stayed lentils; they could be picked apart. This is a mixture.')],
    items: [VE('🍚', 160, 260, .9), ['label', 360, 280, .8, 0, 'pop', { t: '+', w: 100, bg: '#13254F' }], VE('🫘', 540, 260, .9), VA(740, 310, 1), VE('🥘', 900, 250, 1, 1, { t: T('মিশ্রণ', 'Mixture'), tfs: 26 })] },
  { bg: 'plain', lines: [T('রাফি পানিতে চিনি আর লেবু গুলে শরবত বানাল। চিনি আর দেখা যায় না, কিন্তু মিষ্টি স্বাদে বোঝা যায়, সে আছে।', 'Rafi stirred sugar and lemon into water to make a drink. The sugar cannot be seen, but the sweet taste shows it is there.'),
      T('এমন সমানভাবে মেশা মিশ্রণকে বলে দ্রবণ। চিনি দ্রব, পানি দ্রাবক।', 'A mixture blended evenly like this is a solution. Sugar is the solute, water is the solvent.')],
    items: [['boy', 120, 300, 1.4, 0, 'bob'], VE('🥄', 460, 200, .7), VE('🍋', 460, 380, .6), VE('🧃', 760, 250, 1, 1, { t: T('দ্রবণ', 'Solution'), tfs: 26 }), VL(T('দ্রব + দ্রাবক', 'Solute + solvent'), 1000, 100, 1, { w: 340, bg: '#0E9F87', s: .85 })] },
  { bg: 'plain', lines: [T('কিন্তু বালি পানিতে গোলে না; কিছুক্ষণ পর নিচে জমা হয়।', 'But sand does not dissolve in water; after a while it settles at the bottom.')],
    items: [VE('🏖️', 260, 250, .9), VA(470, 300, 0), VE('🫙', 640, 250, 1, 0, { t: T('তলানি', 'Settles'), tfs: 26, d: 1 })] },
  { bg: 'board', lines: [T('মনে রাখো: মিশ্রণে প্রতিটি উপাদান নিজের ধর্ম ধরে রাখে, আর ভৌত উপায়ে আলাদা করা যায়।', 'Remember: in a mixture each part keeps its own properties and can be separated by physical means.'),
      T('দ্রবণ হলো দ্রব আর দ্রাবকের সমসত্ত্ব মিশ্রণ। সবচেয়ে বেশি ব্যবহৃত দ্রাবক পানি।', 'A solution is an even mixture of solute and solvent. The most common solvent is water.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('🥘', 300, 180, .9, 0, { t: T('মিশ্রণ', 'Mixture'), tfs: 24 }), VE('🧃', 720, 180, .9, 1, { t: T('দ্রবণ', 'Solution'), tfs: 24 }), VE('💧', 960, 360, .6, 1, { t: T('দ্রাবক', 'Solvent'), tfs: 22 })] },
] };
VIDEOS['6-science-8-2'] = { for: T('পাঠ ৮–৯', 'Lessons 8–9', ''), title: T('মিশ্রণ আলাদা করার কৌশল', 'Ways to separate mixtures'), scenes: [
  { bg: 'garden', lines: [T('বন্যার পর গ্রামের নলকূপ ভেঙে গেল, পুকুরের পানি ঘোলা। নানি কলসিতে পানি রেখে দিলেন, ময়লা নিচে জমল।', 'After the flood the village tube-well broke and the pond water was muddy. Grandma let the water stand in a pitcher, and the dirt settled.'),
      T('তারপর পরিষ্কার কাপড়ে ছাঁকলেন, শেষে ফুটিয়ে জীবাণু মারলেন।', 'Then she filtered it through clean cloth, and finally boiled it to kill germs.')],
    items: [VE('🫙', 140, 260, 1, 0, { t: T('থিতানো', 'Settling'), tfs: 24 }), VA(360, 310, 1), VE('🧻', 500, 260, .9, 1, { t: T('ছাঁকা', 'Filtering'), tfs: 24 }), VA(700, 310, 1), VE('♨️', 840, 260, .9, 1, { t: T('ফোটানো', 'Boiling'), tfs: 24, d: 1.4 })] },
  { bg: 'garden', lines: [T('লবণচাষিরা সমুদ্রের পানি রোদে শুকিয়ে লবণ পান। পানি উড়ে যায়, লবণ থেকে যায়। এটা বাষ্পীভবন।', 'Salt farmers dry seawater in the sun to get salt. The water goes off and the salt stays. This is evaporation.'),
      T('আর লোহার গুঁড়া আলাদা করতে চুম্বক ব্যবহার করি।', 'And we use a magnet to pull out iron filings.')],
    items: [['sun', 980, 30, .8, 0, 'pulse'], VE('🌊', 160, 260, .9), VA(380, 310, 0), VE('🧂', 520, 260, .8, 0, { t: T('লবণ', 'Salt'), tfs: 24, d: 1.2 }), VE('🧲', 860, 300, .9, 1)] },
  { bg: 'board', lines: [T('মনে রাখো: কোন কৌশল বাছবে, তা নির্ভর করে উপাদানগুলোর কোন ধর্মে পার্থক্য আছে তার ওপর।', 'Remember: choose the method by looking at which property of the parts is different.'),
      T('আকারে পার্থক্যে ছাঁকনি, ভারী-হালকায় থিতানো, দ্রবীভূত হলে বাষ্পীভবন, আর লোহা হলে চুম্বক।', 'Different sizes: sieve or filter. Heavy and light: settling. Dissolved: evaporation. Iron: a magnet.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...[['🧻', T('ছাঁকা', 'Filter')], ['🫙', T('থিতানো', 'Settle')], ['☀️', T('বাষ্পীভবন', 'Evaporate')], ['🧲', T('চুম্বক', 'Magnet')]].map(([e, t], i) => VE(e, 140 + i * 250, 230, .75, 1, { t, tfs: 24, d: i * .5 }))] },
] };

// ===== Chapter 9: light =====
VIDEOS['6-science-9-1'] = { for: T('পাঠ ১–২', 'Lessons 1–2', ''), title: T('আলো সোজা পথে চলে, তাই ছায়া হয়', 'Light travels straight, so shadows form'), scenes: [
  { bg: 'dark', lines: [T('বিদ্যুৎ চলে গেলে মিনা মোমবাতি জ্বালাল।', 'When the power went out, Mina lit a candle.'), T('দেয়ালে হাতের বিশাল ছায়া পড়ল। সে বানাল একটা খরগোশ!', 'A huge shadow of her hand fell on the wall. She made a rabbit!')],
    items: [VE('🕯️', 160, 300, .9, 0, { bg: '#4B4F6E' }), ['hand', 480, 250, .8, 1, 'pop'], ['wall', 900, 120, 2, 1, 'pop', { shadow: '🐰' }]] },
  { bg: 'plain', lines: [T('ভাই জিজ্ঞেস করল, ছায়া হয় কেন? মিনা বলল, আলো সবসময় সোজা পথে চলে।', 'Her brother asked, why do shadows form? Mina said, light always travels in straight lines.'),
      T('হাত আলো আটকে দিলে পেছনে আলো পৌঁছাতে পারে না। সেই অন্ধকার জায়গাটাই ছায়া।', 'When a hand blocks the light, light cannot reach behind it. That dark area is the shadow.')],
    items: [['torch', 120, 260, 1.3, 0, 'pop'], ['dash', 380, 230, 1, 0, 'slide', { len: 280, c: '#F5A623' }], ['hand', 640, 240, .7, 1, 'pop'], ['wall', 920, 180, 1.6, 1, 'pop', { shadow: '✋' }]] },
  { bg: 'plain', lines: [T('যা নিজে আলো দেয়, তা আলোর উৎস: সূর্য প্রাকৃতিক; টর্চ আর মোমবাতি কৃত্রিম।', 'Something that gives out its own light is a light source: the sun is natural; a torch and a candle are artificial.'),
      T('কাচে সব আলো যায়: স্বচ্ছ। তেলমাখা কাগজে কিছু যায়: ঈষৎ স্বচ্ছ। কাঠে কিছুই যায় না: অস্বচ্ছ।', 'All light passes through glass: transparent. Some passes through oiled paper: translucent. None passes through wood: opaque.')],
    items: [VE('☀️', 120, 120, .7), VE('🔦', 340, 120, .7), VE('🕯️', 560, 120, .7), VE('🪟', 160, 360, .7, 1, { t: T('স্বচ্ছ', 'Transparent'), tfs: 22 }), VE('📄', 520, 360, .7, 1, { t: T('ঈষৎ স্বচ্ছ', 'Translucent'), tfs: 22, d: .8 }), VE('🪵', 880, 360, .7, 1, { t: T('অস্বচ্ছ', 'Opaque'), tfs: 22, d: 1.6 })] },
  { bg: 'board', lines: [T('মনে রাখো: আলো সোজা পথে চলে; পথে অস্বচ্ছ বস্তু থাকলে তার পেছনে ছায়া পড়ে।', 'Remember: light travels in straight lines; an opaque object in its path casts a shadow behind it.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ['torch', 180, 220, 1, 0, 'pop'], ['dash', 380, 200, .8, 0, 'slide', { len: 220, c: '#F5A623' }], VE('🧱', 580, 220, .7), ['wall', 820, 170, 1.2, 0, 'pop', { shadow: '⬛' }]] },
] };
VIDEOS['6-science-9-2'] = { for: T('পাঠ ৮', 'Lesson 8', ''), title: T('প্রতিফলন ও প্রতিসরণ', 'Reflection and refraction'), scenes: [
  { bg: 'room', lines: [T('সকালে রাফি আয়নায় চুল আঁচড়াল। আলো মসৃণ আয়নায় লেগে ফিরে আসে, তাই সে নিজেকে দেখে। এটা প্রতিফলন।', 'In the morning Rafi combed his hair in a mirror. Light hits the smooth mirror and bounces back, so he sees himself. This is reflection.'),
      T('আয়নায় ডান-বাম উল্টে যায়।', 'In a mirror, left and right are swapped.')],
    items: [['boy', 200, 300, 1.5, 0, 'bob'], ['mirror', 560, 180, 1.6, 0, 'pop'], ['boy', 840, 300, 1.5, 1, 'bob', { shirt: '#93B8F5' }], VL(T('প্রতিফলন', 'Reflection'), 640, 60, 0, { bg: '#F5A623', fg: '#13254F' })] },
  { bg: 'garden', lines: [T('দুপুরে পুকুরে মাছ ধরতে গিয়ে রাফি দেখল, পানিতে ডোবানো বাঁশের কঞ্চি যেন পানির ওপরে ভেঙে গেছে!', 'At noon, fishing in the pond, Rafi saw that a bamboo stick dipped in the water looked broken at the surface!'),
      T('পানি থেকে বাতাসে যেতে আলো দিক বদলায়। এটা প্রতিসরণ।', 'Light changes direction when it goes from water into air. This is refraction.')],
    items: [['glasspencil', 380, 160, 1.7, 0, 'pop'], ['boy', 860, 310, 1.4, 0, 'bob', { mood: 'wow' }], VL(T('প্রতিসরণ', 'Refraction'), 490, 40, 1, { bg: '#3B82F6' })] },
  { bg: 'garden', lines: [T('বৃষ্টির ফোঁটায় আলোর প্রতিসরণে আকাশে রংধনু তৈরি হয়।', 'Refraction of light in raindrops makes a rainbow in the sky.')],
    items: [['rainbow', 380, 60, 2.6, 0, 'pop'], VE('🌦️', 100, 120, .8)] },
  { bg: 'board', lines: [T('মনে রাখো: প্রতিফলনে আলো কোনো তলে লেগে ফিরে আসে, যেমন আয়না বা স্থির পানি।', 'Remember: in reflection, light bounces back off a surface, like a mirror or still water.'),
      T('প্রতিসরণে আলো এক মাধ্যম থেকে আরেক মাধ্যমে যেতে দিক বদলায়, যেমন বাতাস আর পানি।', 'In refraction, light changes direction passing from one medium to another, like air and water.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ['mirror', 230, 160, 1.2, 0, 'pop'], VL(T('প্রতিফলন', 'Reflection'), 290, 420, 0, { s: .85 }), ['glasspencil', 700, 160, 1.2, 1, 'pop'], VL(T('প্রতিসরণ', 'Refraction'), 760, 420, 1, { s: .85 })] },
] };

// ===== Chapter 10: motion =====
VIDEOS['6-science-10-1'] = { for: T('পাঠ ১–৫', 'Lessons 1–5', ''), title: T('স্থিতি, গতি ও তার ধরন', 'Rest, motion and its kinds'), scenes: [
  { bg: 'garden', lines: [T('ট্রেনে বসে রিনা দেখল, গাছগুলো যেন পেছনে ছুটছে! মা পাশে চুপচাপ বসে আছেন।', 'On a train, Rina saw the trees seem to rush backwards! Her mother sat still beside her.'),
      T('রিনা ভাবল, মা কি স্থির? ট্রেনের তুলনায় হ্যাঁ। কিন্তু প্ল্যাটফর্মের লোকের কাছে মা ট্রেনের সঙ্গে চলছেন।', 'Rina wondered, is Mother at rest? Compared with the train, yes. But to someone on the platform, Mother is moving with the train.')],
    items: [VE('🌳', 60, 260, .7), VE('🌳', 240, 300, .6), ['emo', 420, 230, 1.5, 0, 'slide', { e: '🚆', plain: 1, fs: 150 }], ['think', 900, 70, .9, 1, 'pop', { t: T('মা কি স্থির?', 'Is Mother still?'), fs: 30 }], VE('🧍', 1020, 320, .7, 1)] },
  { bg: 'plain', lines: [T('তাই গতি আর স্থিতি আপেক্ষিক: কার সাপেক্ষে দেখছি, তার ওপর নির্ভর করে।', 'So motion and rest are relative: they depend on what we compare with.'),
      T('সোজা রাস্তায় গাড়ি চলে সরলরেখায়: সরল গতি।', 'A car on a straight road moves in a straight line: straight-line motion.'),
      T('নাগরদোলা আর পাখা ঘোরে: ঘূর্ণন গতি। দোলক একই সময় পরপর দোলে: পর্যাবৃত্ত গতি।', 'A Ferris wheel and a fan turn round: rotation. A pendulum swings again and again in equal times: periodic motion.')],
    items: [VH(T('গতির ধরন', 'Kinds of motion')), ['emo', 80, 230, 1, 1, 'slide', { e: '🚗', t: T('সরল', 'Straight'), tfs: 24 }], VA(290, 290, 1), VE('🎡', 470, 230, 1, 2, { t: T('ঘূর্ণন', 'Rotation'), tfs: 24 }), ['pendulum', 850, 170, 1.4, 2, 'pop'], VL(T('পর্যাবৃত্ত', 'Periodic'), 900, 430, 2, { s: .85 })] },
  { bg: 'board', lines: [T('মনে রাখো: সাপেক্ষ বস্তুর তুলনায় অবস্থান বদলালে গতি, না বদলালে স্থিতি।', 'Remember: if the position changes compared with a reference object, it is motion; if not, it is rest.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('🚆', 250, 200, .9), VE('🧍', 520, 200, .9), VE('🌳', 790, 200, .9)] },
] };
VIDEOS['6-science-10-2'] = { for: T('পাঠ ১০', 'Lesson 10', ''), title: T('দ্রুতি: কত তাড়াতাড়ি', 'Speed: how fast'), scenes: [
  { bg: 'garden', lines: [T('স্কুলের দৌড়ে তানিয়া ১০০ মিটার দৌড়াল ২০ সেকেন্ডে, আর মিনা ২৫ সেকেন্ডে। কে বেশি দ্রুত?', 'In the school race Tania ran 100 metres in 20 seconds, and Mina in 25 seconds. Who is faster?')],
    items: [['girl', 160, 300, 1.4, 0, 'bob'], ['girl', 520, 300, 1.4, 0, 'bob', { shirt: '#6A5AE0' }], ['stopwatch', 900, 230, 1.1, 0, 'pop'], VL(T('১০০ মিটার', '100 metres'), 420, 120, 0, { bg: '#13254F' })] },
  { bg: 'board', lines: [T('প্রতি সেকেন্ডে তানিয়া গেল ১০০ ভাগ ২০, মানে ৫ মিটার।', 'Each second Tania covered 100 divided by 20, that is 5 metres.'), T('আর মিনা গেল ১০০ ভাগ ২৫, মানে ৪ মিটার। তাই তানিয়ার দ্রুতি বেশি।', 'Mina covered 100 divided by 25, that is 4 metres. So Tania\'s speed is greater.')],
    items: [VL(T('তানিয়া: ১০০ ÷ ২০ = ৫ মিটার/সেকেন্ড', 'Tania: 100 ÷ 20 = 5 m/s'), 540, 150, 0, { w: 760, bg: '#F5A623', fg: '#13254F' }), VL(T('মিনা: ১০০ ÷ ২৫ = ৪ মিটার/সেকেন্ড', 'Mina: 100 ÷ 25 = 4 m/s'), 540, 290, 1, { w: 760, bg: '#FFFFFF', fg: '#13254F' }), VE('🏆', 1010, 120, .6, 1)] },
  { bg: 'board', lines: [T('মনে রাখো: দ্রুতি সমান অতিক্রান্ত দূরত্ব ভাগ সময়।', 'Remember: speed equals distance covered divided by time.'), T('একক মিটার প্রতি সেকেন্ড, অথবা কিলোমিটার প্রতি ঘণ্টা।', 'Its units are metres per second, or kilometres per hour.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VL(T('দ্রুতি = দূরত্ব ÷ সময়', 'Speed = distance ÷ time'), 540, 180, 0, { w: 620, bg: '#FFFFFF', fg: '#13254F', fs: 38 }), VL(T('একক: m/s, km/h', 'Units: m/s, km/h'), 540, 320, 1, { w: 420, bg: '#B9E07A', fg: '#13254F' })] },
] };

// ===== Chapter 11: force and simple machines =====
VIDEOS['6-science-11-1'] = { for: T('পাঠ ১–২', 'Lessons 1–2', ''), title: T('বল: ধাক্কা বা টান', 'Force: a push or a pull'), scenes: [
  { bg: 'garden', lines: [T('মাঠে রাফি থেমে থাকা বলে লাথি দিল, বল ছুটে গেল।', 'On the field Rafi kicked a still ball and it shot off.'), T('গোলকিপার হাত দিয়ে থামাল, আর মিনা মাথা দিয়ে বলের দিক বদলে দিল।', 'The goalkeeper stopped it with his hands, and Mina headed it in a new direction.')],
    items: [['boy', 120, 310, 1.4, 0, 'bob', { pose: 'point' }], ['emo', 420, 360, .7, 0, 'slide', { e: '⚽' }], VE('🧤', 760, 280, .8, 1), ['girl', 960, 310, 1.4, 1, 'bob']] },
  { bg: 'plain', lines: [T('কাদার দলা চাপ দিলে চ্যাপ্টা হয়: আকার বদলায়।', 'A lump of clay goes flat when pressed: its shape changes.'), T('এসবের পেছনে আছে বল: একটা ধাক্কা বা টান।', 'Behind all of these is force: a push or a pull.')],
    items: [VE('🟤', 260, 240, .9), VA(470, 290, 0), VE('🥞', 620, 240, .9, 0, { d: 1 }), VL(T('বল = ধাক্কা বা টান', 'Force = a push or a pull'), 540, 430, 1, { w: 520, bg: '#F5A623', fg: '#13254F' })] },
  { bg: 'garden', lines: [T('পৃথিবী সবকিছুকে নিচের দিকে টানে। একে বলে মহাকর্ষ, তাই আপেল নিচে পড়ে।', 'The Earth pulls everything downwards. This is gravity; that is why an apple falls down.'),
      T('দুটি তল ঘষা খেলে চলায় বাধা দেয়: ঘর্ষণ। সাইকেলের ব্রেক এভাবেই কাজ করে।', 'When two surfaces rub, they resist motion: friction. A bicycle\'s brakes work this way.')],
    items: [VE('🌳', 100, 120, 1.2), ['emo', 330, 160, .55, 0, 'pop', { e: '🍎' }], ['arrow', 330, 300, .6, 0, 'slide', { c: '#EF5B4B' }], VE('🌍', 300, 420, .5), VE('🚲', 800, 250, 1, 1), VL(T('ঘর্ষণ', 'Friction'), 860, 400, 1, { bg: '#EF5B4B', s: .85 })] },
  { bg: 'board', lines: [T('মনে রাখো: বল বস্তুকে চলতে শুরু করায় বা থামায়, দ্রুতি বা দিক বদলায়, আর আকার বদলাতে পারে।', 'Remember: a force can start or stop motion, change speed or direction, and change shape.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...[['⚽', T('চলা', 'Start')], ['🧤', T('থামা', 'Stop')], ['↪️', T('দিক বদল', 'Turn')], ['🥞', T('আকার বদল', 'Shape')]].map(([e, t], i) => VE(e, 140 + i * 250, 220, .75, 0, { t, tfs: 24, d: i * .5 }))] },
] };
VIDEOS['6-science-11-2'] = { for: T('পাঠ ৩–৭', 'Lessons 3–7', ''), title: T('সরল যন্ত্র: কম বলে বেশি কাজ', 'Simple machines: more work with less force'), scenes: [
  { bg: 'garden', lines: [T('ভারী পাথর সরাতে দাদু একটা লম্বা বাঁশ পাথরের নিচে দিলেন, মাঝে একটা ইট।', 'To move a heavy stone, Grandpa put a long bamboo under it, with a brick in the middle.'),
      T('তারপর অন্য মাথায় চাপ দিতেই পাথরটা সহজে উঠে গেল! এটাই লিভার।', 'Then he pressed the far end, and the stone lifted easily! That is a lever.')],
    items: [['lever', 360, 260, 1.8, 0, 'pop', { tilt: 0 }], ['man', 920, 290, 1.2, 1, 'bob', { pose: 'point' }], VL(T('লিভার', 'Lever'), 560, 100, 1, { bg: '#F5A623', fg: '#13254F' })] },
  { bg: 'plain', lines: [T('কাঁচি, চিমটা আর হ্যান্ড পাম্পও লিভার।', 'Scissors, tongs and a hand pump are levers too.'), T('কপিকলে নিচে টেনে কুয়া থেকে পানি তুলি। আর ঢালু তক্তায় ঠেলে ভ্যানে চালের বস্তা তুলি: হেলানো তল।', 'With a pulley we pull down to lift water up from a well. And on a sloping plank we push sacks of rice onto a van: an inclined plane.')],
    items: [VE('✂️', 100, 120, .7), VE('🔧', 100, 340, .7), ['pulley', 420, 160, 1.6, 1, 'pop'], VL(T('কপিকল', 'Pulley'), 520, 420, 1, { s: .8 }), ['ramp', 820, 220, 1.5, 1, 'pop'], VL(T('হেলানো তল', 'Inclined plane'), 970, 420, 1, { s: .8 })] },
  { bg: 'board', lines: [T('মনে রাখো: সরল যন্ত্র হলো লিভার, কপিকল, হেলানো তল, চাকা ও অক্ষদণ্ড, স্ক্রু আর কীলক।', 'Remember: simple machines are the lever, pulley, inclined plane, wheel and axle, screw and wedge.'),
      T('লিভারে আলম্ব থেকে যত দূরে চাপ দেবে, তত কম বল লাগবে।', 'On a lever, the farther from the pivot you push, the less force you need.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ['lever', 380, 160, 1.4, 0, 'pop'], VL(T('দূরে চাপ = কম বল', 'Push far = less force'), 540, 430, 1, { w: 480, bg: '#FFFFFF', fg: '#13254F' })] },
] };

// ===== Chapter 12: the Earth =====
VIDEOS['6-science-12-1'] = { for: T('পাঠ ৩–৪', 'Lessons 3–4', ''), title: T('পৃথিবী কীভাবে হলো', 'How the Earth formed'), scenes: [
  { bg: 'dark', lines: [T('বিজ্ঞানীদের ধারণা, প্রায় ৪৬০ কোটি বছর আগে মহাশূন্যে গ্যাস আর ধূলিকণার বিশাল এক মেঘ ঘুরছিল।', 'Scientists think that about 4.6 billion years ago, a huge cloud of gas and dust was spinning in space.')],
    items: [['swirl', 440, 140, 2, 0, 'pop'], VE('✨', 120, 100, .5, 0, { plain: 1 }), VE('✨', 1000, 380, .5, 0, { plain: 1 })] },
  { bg: 'dark', lines: [T('মাঝখানটা জমাট বেঁধে হলো সূর্য, আর চারপাশের ধূলি-পাথর জুড়ে হলো গ্রহগুলো, পৃথিবীও।', 'The centre clumped into the Sun, and the dust and rock around it stuck together to form the planets, including Earth.'),
      T('পৃথিবী সূর্য থেকে তৃতীয় গ্রহ।', 'Earth is the third planet from the Sun.')],
    items: [['planets', 240, -20, 3.6, 0, 'pop'], VL(T('পৃথিবী', 'Earth'), 780, 350, 1, { bg: '#3B82F6' })] },
  { bg: 'plain', lines: [T('শুরুতে পৃথিবী ছিল জ্বলন্ত গলিত গোলা। ধীরে ধীরে বাইরেটা ঠান্ডা হয়ে শক্ত ভূত্বক হলো।', 'At first Earth was a burning molten ball. Slowly the outside cooled and hardened into a crust.'),
      T('বাষ্প ঘনীভূত হয়ে সাগর হলো, পরে এলো প্রাণ।', 'Vapour condensed into oceans, and later life appeared.')],
    items: [VE('🔥', 120, 240, .9), VA(330, 290, 0), VE('🌍', 480, 240, .9, 0, { d: 1 }), VA(690, 290, 1), VE('🌊', 840, 160, .7, 1), VE('🌱', 840, 370, .7, 1, { d: .8 })] },
  { bg: 'board', lines: [T('মনে রাখো: সৌরজগৎ তৈরি হয়েছে গ্যাস আর ধূলির মেঘ থেকে, প্রায় ৪৬০ কোটি বছর আগে।', 'Remember: the solar system formed from a cloud of gas and dust about 4.6 billion years ago.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ['swirl', 200, 180, 1, 0, 'pop'], VA(450, 260, 0), ['planets', 600, 180, 1.8, 0, 'pop', { d: 1 }]] },
] };
VIDEOS['6-science-12-2'] = { for: T('পাঠ ৭', 'Lesson 7', ''), title: T('পৃথিবীর ভেতরের স্তর', 'Layers inside the Earth'), scenes: [
  { bg: 'room', lines: [T('মা সেদ্ধ ডিম দুই ভাগ করলেন। রিনা দেখল: পাতলা খোসা, তারপর মোটা সাদা অংশ, মাঝে হলুদ কুসুম।', 'Mother cut a boiled egg in half. Rina saw a thin shell, then thick white, and a yellow yolk in the middle.'),
      T('শিক্ষক বললেন, পৃথিবীও এমন স্তরে স্তরে সাজানো।', 'Her teacher said the Earth is built in layers like this too.')],
    items: [VE('🥚', 340, 260, 1), VA(560, 310, 1), ['layers', 700, 220, 1.4, 1, 'pop'], ['girl', 1040, 300, 1.3, 0, 'bob']] },
  { bg: 'plain', lines: [T('ওপরে শক্ত স্তর শিলামণ্ডল; এর ওপরের অংশ ভূত্বক: মাটি, পাথর, সাগরতল। আমরা এর ওপরেই থাকি।', 'On top is the hard lithosphere; its upper part is the crust: soil, rock and the ocean floor. We live on it.'),
      T('তার নিচে পুরু গরম স্তর গুরুমণ্ডল, বেশির ভাগ কঠিন, কিছু অংশ আধা-গলিত।', 'Below it is the thick hot mantle, mostly solid but partly half-molten.'),
      T('আর মাঝখানে কেন্দ্রমণ্ডল, সবচেয়ে গরম: ভেতরের অংশ কঠিন, বাইরের অংশ গলিত।', 'And in the middle is the core, the hottest part: solid inside, molten outside.')],
    items: [['layers', 140, 150, 1.9, 0, 'pop'], VL(T('শিলামণ্ডল', 'Lithosphere'), 780, 120, 0, { bg: '#7A5236' }), VL(T('গুরুমণ্ডল', 'Mantle'), 780, 250, 1, { bg: '#F08A3C' }), VL(T('কেন্দ্রমণ্ডল', 'Core'), 780, 380, 2, { bg: '#E5402E' })] },
  { bg: 'board', lines: [T('মনে রাখো: পৃথিবীর ভেতরের তিন ভাগ শিলামণ্ডল, গুরুমণ্ডল আর কেন্দ্রমণ্ডল।', 'Remember: the Earth\'s inside has three parts: the lithosphere, the mantle and the core.'), T('যত গভীরে যাবে, তাপ আর চাপ তত বাড়বে।', 'The deeper you go, the higher the temperature and pressure.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ['layers', 300, 150, 1.4, 0, 'pop'], VE('🌡️', 760, 200, .8, 1, { t: T('গভীরে বেশি তাপ', 'Hotter deeper'), tfs: 22 })] },
] };

// ===== Chapter 13: food and nutrition =====
VIDEOS['6-science-13-1'] = { for: T('পাঠ ২', 'Lesson 2', ''), title: T('খাদ্যের ছয় উপাদান', 'The six nutrients in food'), scenes: [
  { bg: 'room', lines: [T('রাফির দুপুরের থালায় ভাত, ডাল, মাছ, লালশাক, এক টুকরো পেয়ারা আর এক গ্লাস পানি।', 'Rafi\'s lunch plate had rice, lentils, fish, red amaranth, a piece of guava and a glass of water.'),
      T('শিক্ষক বললেন, তোমার থালা একটা দল!', 'The teacher said, your plate is a team!')],
    items: [['plate', 440, 200, 1.5, 0, 'pop'], ['boy', 120, 310, 1.4, 0, 'bob'], ['teacher', 1000, 300, 1.3, 1, 'bob']] },
  { bg: 'plain', lines: [T('ভাত, রুটি আর আলুতে আছে শর্করা: শক্তি দেয়।', 'Rice, bread and potatoes have carbohydrates: they give energy.'), T('মাছ, ডিম আর ডালে আছে আমিষ: দেহ গঠন ও ক্ষয়পূরণ করে।', 'Fish, eggs and lentils have proteins: they build and repair the body.'),
      T('তেল, ঘি আর বাদামে আছে স্নেহ: শক্তি আর তাপ দেয়।', 'Oil, ghee and nuts have fats: they give energy and warmth.'), T('শাকসবজি আর ফলে ভিটামিন ও খনিজ: রোগ প্রতিরোধ করে। আর পানি দেহের সব কাজে লাগে।', 'Greens and fruit give vitamins and minerals, which fight illness. And water is needed for every process in the body.')],
    items: [VE('🍚', 100, 180, .8, 0, { t: T('শর্করা', 'Carbs'), tfs: 24 }), VE('🐟', 380, 180, .8, 1, { t: T('আমিষ', 'Proteins'), tfs: 24 }), VE('🥜', 660, 180, .8, 2, { t: T('স্নেহ', 'Fats'), tfs: 24 }), VE('🥬', 940, 180, .8, 3, { t: T('ভিটামিন, খনিজ', 'Vitamins'), tfs: 22 }), VE('💧', 520, 420, .55, 3)] },
  { bg: 'board', lines: [T('মনে রাখো: খাদ্যের ছয় উপাদান হলো শর্করা, আমিষ, স্নেহ, ভিটামিন, খনিজ লবণ আর পানি।', 'Remember: the six nutrients are carbohydrates, proteins, fats, vitamins, minerals and water.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...['🍚', '🐟', '🥜', '🍊', '🧂', '💧'].map((e, i) => VE(e, 150 + (i % 3) * 330, 172 + Math.floor(i / 3) * 190, .7, 0, { d: i * .35 }))] },
] };
VIDEOS['6-science-13-2'] = { for: T('পাঠ ৮', 'Lesson 8', ''), title: T('সুষম খাদ্য', 'A balanced diet'), scenes: [
  { bg: 'room', lines: [T('মিনার ভাই প্রতিদিন শুধু চিপস আর কোমল পানীয় খেতে চায়।', 'Mina\'s brother wants only crisps and soft drinks every day.'), T('মা বললেন, এতে পেট ভরে, কিন্তু শরীর যা দরকার, তা পায় না।', 'Mother said, they fill you up, but your body does not get what it needs.')],
    items: [['boy', 200, 320, 1.3, 0, 'bob'], VE('🍟', 460, 250, .8), VE('🥤', 680, 250, .8), ['cross', 600, 80, .5, 1, 'pop'], ['man', 980, 290, 1.1, 1, 'bob', { shirt: '#EF5B4B' }]] },
  { bg: 'plain', lines: [T('সুষম খাদ্য মানে সব উপাদান সঠিক অনুপাতে।', 'A balanced diet means all nutrients in the right proportions.'), T('থালার অর্ধেক শাকসবজি আর ফল, এক চতুর্থাংশ ভাত বা রুটি, আর এক চতুর্থাংশ মাছ, ডাল বা ডিম।', 'Half the plate vegetables and fruit, a quarter rice or bread, and a quarter fish, lentils or eggs.')],
    items: [VH(T('সুষম থালা', 'A balanced plate')), ['plate', 420, 140, 1.9, 0, 'pop'], VL(T('অর্ধেক সবজি ও ফল', 'Half: veg & fruit'), 1000, 160, 1, { w: 330, bg: '#2E7D32', s: .8 }), VL(T('¼ ভাত', '¼ rice'), 140, 330, 1, { bg: '#C99A1E', s: .8 }), VL(T('¼ মাছ, ডাল', '¼ fish, lentils'), 140, 160, 1, { w: 260, bg: '#D9683B', s: .8 })] },
  { bg: 'board', lines: [T('মনে রাখো: চিনি, তেল আর লবণ পরিমিত খাও; নানা রকম দেশি খাবার খাও।', 'Remember: eat sugar, oil and salt in moderation; eat a variety of local food.'), T('খাওয়ার আগে হাত ধোও, আর নিরাপদ পানি পান করো।', 'Wash your hands before eating, and drink safe water.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), VE('🍬', 180, 180, .7, 0, { t: T('পরিমিত', 'Moderate'), tfs: 22 }), VE('🥗', 520, 180, .7, 0, { t: T('নানা রকম', 'Variety'), tfs: 22, d: .6 }), VE('🧼', 300, 380, .6, 1, { t: T('হাত ধোও', 'Wash hands'), tfs: 22 }), VE('💧', 760, 380, .6, 1, { t: T('নিরাপদ পানি', 'Safe water'), tfs: 22, d: .6 })] },
] };

// ===== Chapter 14: environment =====
VIDEOS['6-science-14-1'] = { for: T('পাঠ ৭–৮', 'Lessons 7–8', ''), title: T('পরিবেশ ও খাদ্যশৃঙ্খল', 'The environment and food chains'), scenes: [
  { bg: 'garden', lines: [T('গ্রামের পুকুরে শৈবাল সূর্যের আলোয় খাবার তৈরি করে।', 'In the village pond, algae make food in sunlight.'), T('ছোট পোকা খায় শৈবাল, পুঁটি মাছ খায় পোকা, আর বক ধরে মাছ।', 'Tiny insects eat the algae, puti fish eat the insects, and herons catch the fish.')],
    items: [['sun', 1060, 30, .7, 0, 'pulse'], VE('🌿', 80, 260, .8, 0, { t: T('শৈবাল', 'Algae'), tfs: 24 }), VA(270, 310, 1), VE('🦗', 380, 260, .8, 1), VA(570, 310, 1), VE('🐟', 680, 260, .8, 1, { d: .8 }), VA(870, 310, 1), VE('🦢', 980, 260, .8, 1, { d: 1.6 })] },
  { bg: 'garden', lines: [T('বক মারা গেলে ব্যাকটেরিয়া আর ছত্রাক তাকে পচিয়ে খনিজ মাটি আর পানিতে ফিরিয়ে দেয়, যা শৈবাল আবার কাজে লাগায়।', 'When a heron dies, bacteria and fungi decompose it and return minerals to the soil and water, which the algae use again.'),
      T('একটাই চক্র, সবাই সবার সঙ্গে যুক্ত!', 'One cycle, and everyone is connected!')],
    items: [VE('🍄', 200, 250, .9, 0, { t: T('বিয়োজক', 'Decomposers'), tfs: 22 }), VE('🦠', 420, 250, .7), VE('♻️', 720, 230, 1.1, 1)] },
  { bg: 'board', lines: [T('মনে রাখো: পরিবেশ মানে জীব, অর্থাৎ উৎপাদক, খাদক ও বিয়োজক, আর জড় অংশ: পানি, বাতাস, মাটি ও আলো।', 'Remember: the environment is living things, that is producers, consumers and decomposers, plus non-living parts: water, air, soil and light.'),
      T('খাদ্যশৃঙ্খল সবসময় উৎপাদক দিয়ে শুরু; এক কড়ি ক্ষতি হলে পুরো শৃঙ্খলে প্রভাব পড়ে।', 'A food chain always starts with a producer; harming one link affects the whole chain.')],
    items: [VH(T('মনে রাখো', 'Remember'), 260), ...['💧', '🌬️', '🪨', '☀️'].map((e, i) => VE(e, 150 + i * 250, 180, .55, 0, { d: i * .3 })), ['chain', 370, 262, 1.8, 1, 'pop', { items: ['🌿', '🦗', '🐟', '🦢'] }]] },
] };
VIDEOS['6-science-14-2'] = { for: T('পাঠ ৯–১০', 'Lessons 9–10', ''), title: T('দূষণ ও আমাদের দায়িত্ব', 'Pollution and our responsibility'), scenes: [
  { bg: 'market', lines: [T('রিনার পাড়ার লোকেরা খালে পলিথিন আর ময়লা ফেলত।', 'People in Rina\'s neighbourhood dumped polythene and rubbish in the canal.'), T('বর্ষায় খাল আটকে রাস্তায় পানি উঠল, মশা বাড়ল, দুর্গন্ধ ছড়াল।', 'In the rains the canal blocked, water flooded the road, mosquitoes multiplied and it stank.')],
    items: [VE('🛍️', 140, 280, .8), VE('🗑️', 360, 280, .8), VE('🌊', 620, 280, .8, 1), VE('🦟', 860, 200, .7, 1), ['girl', 1040, 310, 1.3, 1, 'bob', { mood: 'wow' }]] },
  { bg: 'plain', lines: [T('কলকারখানা, ইটভাটা আর গাড়ির ধোঁয়ায় বায়ুদূষণ।', 'Smoke from factories, brick kilns and vehicles causes air pollution.'), T('নদী-খালে পলিথিন, ময়লা আর রাসায়নিকে পানিদূষণ। আর অকারণ হর্ন ও জোরে শব্দে শব্দদূষণ।', 'Polythene, rubbish and chemicals in rivers cause water pollution. And needless horns and loud sound cause noise pollution.')],
    items: [VH(T('দূষণ', 'Pollution')), VE('🏭', 120, 220, .9, 0, { t: T('বায়ু', 'Air'), tfs: 26 }), VE('🌊', 520, 220, .9, 1, { t: T('পানি', 'Water'), tfs: 26 }), VE('📢', 920, 220, .9, 1, { t: T('শব্দ', 'Noise'), tfs: 26, d: 1.4 })] },
  { bg: 'garden', lines: [T('রিনার ক্লাস শুরু করল খাল বাঁচাও অভিযান: পলিথিনের বদলে কাপড়ের ব্যাগ, ময়লা নির্দিষ্ট জায়গায়, আর পাড়ে গাছ লাগানো।', 'Rina\'s class started a Save the Canal campaign: cloth bags instead of polythene, rubbish in the right place, and trees along the banks.')],
    items: [['girl', 120, 310, 1.3, 0, 'bob', { pose: 'point' }], VE('👜', 420, 240, .8), VE('🗑️', 640, 240, .8, 0, { d: .7 }), VE('🌳', 880, 200, 1, 0, { d: 1.4 })] },
  { bg: 'board', lines: [T('মনে রাখো তিনটি আর: কম ব্যবহার, পুনর্ব্যবহার আর পুনঃপ্রক্রিয়াজাত করা।', 'Remember the three Rs: reduce, reuse and recycle.')],
    items: [VH(T('মনে রাখো: ৩R', 'Remember: 3R'), 320), VE('📉', 160, 220, .8, 0, { t: T('কম ব্যবহার', 'Reduce'), tfs: 22 }), VE('🔁', 500, 220, .8, 0, { t: T('পুনর্ব্যবহার', 'Reuse'), tfs: 22, d: .6 }), VE('♻️', 840, 220, .8, 0, { t: T('পুনঃপ্রক্রিয়া', 'Recycle'), tfs: 22, d: 1.2 })] },
] };

// ---- Chapter 1 video lectures: about one minute each, one or more textbook lessons per film (shown on the part pages) ----
// centre-based placement (items are drawn in a 200×200 box scaled from its top-left corner)
var VC = (p, cx, cy, sc, at, mo, o) => [p, cx - 100 * sc, cy - 100 * sc, sc, at || 0, mo || 'pop', o || {}];
var VEc = (e, cx, cy, sc, at, o) => VC('emo', cx, cy, sc, at, 'pop', { e, ...(o || {}) });
var VLc = (t, cx, cy, at, o) => { const sc = (o && o.s) || 1; return ['label', cx - 100 * sc, cy - 95 * sc, sc, at || 0, 'pop', { t, ...(o || {}) }]; };
var VAc = (cx, cy, at, o) => { const sc = (o && o.s) || .7; return ['arrow', cx - 85 * sc, cy - 100 * sc, sc, at || 0, 'slide', o || {}]; };
var VB = t => VLc(t, 640, 100, 0, { w: 600, s: 1.2, bg: '#F5A623', fg: '#13254F' });
var VR = (t, at) => VLc(t, 640, 100, at || 0, { w: 300, s: 1.15, bg: '#F5A623', fg: '#13254F' });
VIDEOS['6-science-1-3'] = {
  title: T('বইয়ের পাঠ ১ · বিজ্ঞান ও বৈজ্ঞানিক প্রক্রিয়া', 'Book lesson 1 · Science and the scientific process'), for: T('বইয়ের পাঠ ১', 'Book lesson 1'),
  scenes: [
    { bg: 'room', lines: [
        T('আমাদের চারপাশে কত প্রশ্ন: বৃষ্টি কেন হয়, গাছ কীভাবে বড় হয়?', 'There are so many questions around us: why does it rain, how does a plant grow?'),
        T('এসব প্রশ্নের উত্তর খোঁজার পথই বিজ্ঞান।', 'Science is the way we look for the answers.'),
        T('কোন দোকানের ডিম বেশি তাজা, তা দেখে আর তুলনা করে বের করাও বিজ্ঞান।', 'Finding out which shop has fresher eggs by looking and comparing is science too.')],
      items: [['plant', 330, 360, 1.3, 0, 'sway', { flower: 1 }], ['girl', 760, 300, 1.6, 0, 'bob', { pose: 'point' }], ['think', 900, 90, 1, 0, 'pop', { t: T('কেন?', 'Why?'), fs: 44 }]] },
    { bg: 'plain', lines: [
        T('দেখে আর পরীক্ষা করে প্রকৃতি সম্পর্কে যে জ্ঞান পাই, তা-ই বিজ্ঞান।', 'Knowledge about nature that we get by observing and testing is science.'),
        T('আর এভাবে জানার পদ্ধতিটাও বিজ্ঞান।', 'And this way of finding out is science too.')],
      items: [VB(T('বিজ্ঞান কী?', 'What is science?')), VEc('👀', 300, 300, .9, 0, { t: T('পর্যবেক্ষণ', 'Observing'), tfs: 30 }), VAc(470, 300, 0, { d: .8 }), VEc('🧪', 640, 300, .9, 0, { t: T('পরীক্ষণ', 'Testing'), tfs: 30, d: 1 }), VAc(810, 300, 0, { d: 1.8 }), VEc('📚', 980, 300, .9, 0, { t: T('জ্ঞান', 'Knowledge'), tfs: 30, d: 2 })] },
    { bg: 'plain', lines: [
        T('যুক্তি দিয়ে ভাবা, অন্যের মত শোনা আর নিজের ভুল মেনে নেওয়া: এটাই বিজ্ঞানমনস্কতা।', 'Thinking logically, listening to others and accepting your own mistakes: this is a scientific attitude.'),
        T('প্রমাণ পেলে বিজ্ঞানী নিজের মত বদলাতেও রাজি থাকেন।', 'When there is evidence, a scientist is ready to change their mind.')],
      items: [VB(T('বিজ্ঞানমনস্ক হও', 'Think like a scientist')), VEc('🤔', 300, 310, .9, 0, { t: T('যুক্তি দিয়ে ভাবো', 'Think logically'), tfs: 28 }), VEc('👂', 640, 310, .9, 0, { t: T('অন্যের মত শোনো', 'Listen to others'), tfs: 28, d: 1.5 }), VEc('✅', 980, 310, .9, 0, { t: T('ভুল মেনে নাও', 'Accept mistakes'), tfs: 28, d: 3 })] },
    { bg: 'plain', lines: [
        T('বিজ্ঞানীরা ধাপে ধাপে কাজ করেন: প্রশ্ন, তথ্য সংগ্রহ, অনুমান আর পরীক্ষার পরিকল্পনা।', 'Scientists work step by step: a question, gathering information, a hypothesis and planning the test.'),
        T('তারপর পর্যবেক্ষণ, উপাত্ত বিশ্লেষণ, সিদ্ধান্ত, আর শেষে ফল প্রকাশ।', 'Then observing, analysing the data, concluding, and finally sharing the result.')],
      items: [VB(T('বৈজ্ঞানিক প্রক্রিয়ার ৮ ধাপ', '8 steps of the scientific process')), ...[['❓', T('১ প্রশ্ন', '1 Question')], ['📖', T('২ তথ্য', '2 Information')], ['💡', T('৩ অনুমান', '3 Hypothesis')], ['📝', T('৪ পরিকল্পনা', '4 Plan')]].map(([e, t], i) => VEc(e, 220 + i * 280, 240, .7, 0, { t, tfs: 30, d: i * .9 })), ...[['🔍', T('৫ পর্যবেক্ষণ', '5 Observe')], ['📊', T('৬ বিশ্লেষণ', '6 Analyse')], ['⚖️', T('৭ সিদ্ধান্ত', '7 Conclude')], ['📢', T('৮ প্রকাশ', '8 Share')]].map(([e, t], i) => VEc(e, 220 + i * 280, 430, .7, 1, { t, tfs: 30, d: i * .9 }))] },
    { bg: 'board', lines: [
        T('মনে রাখো: প্রশ্ন দিয়েই বিজ্ঞানের শুরু।', 'Remember: science begins with a question.'),
        T('আর উত্তর মেলে দেখে, পরীক্ষা করে আর যুক্তি দিয়ে ভেবে।', 'And the answer comes from observing, testing and thinking it through.')],
      items: [VR(T('মনে রাখো', 'Remember')), VC('question', 640, 320, 1.2, 0, 'pulse'), VLc(T('দেখো · পরীক্ষা করো · ভাবো', 'Observe · test · think'), 640, 480, 1, { w: 520, bg: '#FFFFFF', fg: '#13254F' })] },
  ],
};
VIDEOS['6-science-1-4'] = {
  title: T('বইয়ের পাঠ ২–৩ · পরীক্ষণ', 'Book lessons 2–3 · Experiment'), for: T('বইয়ের পাঠ ২–৩', 'Book lessons 2–3'),
  scenes: [
    { bg: 'garden', lines: [
        T('রনি ভাবল, সার দিলে কি গাছ তাড়াতাড়ি বাড়ে?', 'Roni wondered: does a plant grow faster with fertiliser?'),
        T('এটা তার অনুমান। এবার পরীক্ষা করে দেখার পালা।', 'That is his hypothesis. Now it is time to test it.')],
      items: [['boy', 760, 300, 1.6, 0, 'bob', { pose: 'point' }], ['plant', 330, 380, 1.2, 0, 'sway', { h: .55 }], ['think', 900, 90, 1, 0, 'pop', { t: T('সার?', 'Fertiliser?'), fs: 36 }]] },
    { bg: 'plain', lines: [
        T('সে একই রকম দুটি চারা নিল: একটিতে সার দিল, অন্যটিতে দিল না।', 'He took two similar seedlings: one got fertiliser, the other did not.'),
        T('পানি, আলো আর মাটি দুটোতেই একই রাখল।', 'Water, light and soil stayed the same for both.')],
      items: [VC('plant', 320, 400, 1.6, 0, 'pop', { h: .55 }), VC('plant', 960, 400, 1.6, 0, 'pop', { h: .55 }), VLc(T('সার দেওয়া', 'With fertiliser'), 320, 170, 0, { bg: '#0E9F87' }), VLc(T('সার ছাড়া', 'Without'), 960, 170, 0, { bg: '#13254F' }), VEc('💧', 540, 330, .45, 1), VEc('☀️', 640, 330, .45, 1, { d: .5 }), VEc('🟫', 740, 330, .45, 1, { d: 1 }), VLc(T('দুটোতেই একই', 'Same for both'), 640, 440, 1, { bg: '#3B82F6', d: 1.3 })] },
    { bg: 'plain', lines: [
        T('পরীক্ষণের মূল নিয়ম: একবারে শুধু একটি বিষয় বদলাও, বাকি সব একই রাখো।', 'The key rule of an experiment: change only one thing at a time and keep everything else the same.'),
        T('তাহলে বোঝা যায়, ফলের পার্থক্য শুধু সারের জন্যই হয়েছে।', 'Then we know the difference in the result came only from the fertiliser.')],
      items: [VB(T('একবারে একটি বিষয় বদলাও', 'Change one thing at a time')), VEc('💧', 220, 300, .8, 0, { t: T('পানি: একই', 'Water: same'), tfs: 28 }), VEc('☀️', 500, 300, .8, 0, { t: T('আলো: একই', 'Light: same'), tfs: 28, d: .8 }), VEc('🟫', 780, 300, .8, 0, { t: T('মাটি: একই', 'Soil: same'), tfs: 28, d: 1.6 }), VEc('🌿', 1060, 300, .8, 0, { t: T('সার: বদলানো', 'Fertiliser: changed'), tfs: 28, d: 2.4, bg: '#FFF3CC' })] },
    { bg: 'garden', lines: [
        T('দুই সপ্তাহ ধরে প্রতিদিন সে চারা দুটোর উচ্চতা মেপে খাতায় লিখল।', 'For two weeks he measured both seedlings every day and wrote it down.'),
        T('সার দেওয়া চারাটি বেশি লম্বা হলো। তার অনুমান ঠিক প্রমাণ হলো।', 'The seedling with fertiliser grew taller. His hypothesis was right.')],
      items: [['calendar', 80, 120, .9, 0, 'pop'], ['notebook', 300, 120, .9, 0, 'pop', { d: .8 }], ['plant', 640, 300, 1.4, 1, 'pop', { h: 1, flower: 1 }], ['plant', 900, 360, 1.2, 1, 'pop', { h: .5 }],
        ['check', 1060, 90, .7, 1, 'pop', { d: 1.5 }]] },
    { bg: 'board', lines: [
        T('মনে রাখো: পরীক্ষণ দিয়ে যাচাই করা হয় অনুমান ঠিক না ভুল।', 'Remember: an experiment checks whether a hypothesis is right or wrong.'),
        T('অনুমান ভুল হলেও ক্ষতি নেই; তখন নতুন অনুমান করে আবার পরীক্ষা করা হয়।', 'A wrong hypothesis is fine too; then we make a new one and test again.')],
      items: [VR(T('মনে রাখো', 'Remember')), VEc('💡', 440, 320, .9, 0, { t: T('অনুমান', 'Hypothesis'), tfs: 30 }), VAc(640, 320, 0, { d: .8 }), VEc('🧪', 840, 320, .9, 0, { t: T('পরীক্ষণ', 'Experiment'), tfs: 30, d: 1 }), VLc(T('ঠিক না ভুল?', 'Right or wrong?'), 640, 500, 0, { bg: '#FFFFFF', fg: '#13254F', d: 2 })] },
  ],
};
VIDEOS['6-science-1-5'] = {
  title: T('বইয়ের পাঠ ৪–৬ · পরিমাপ, মৌলিক ও যৌগিক একক', 'Book lessons 4–6 · Measurement, fundamental and derived units'), for: T('বইয়ের পাঠ ৪–৬', 'Book lessons 4–6'),
  scenes: [
    { bg: 'market', lines: [
        T('দোকানে চাল মাপা, দর্জির জামার মাপ, ক্লাস শুরুর সময়: সবখানেই পরিমাপ লাগে।', 'Weighing rice in a shop, a tailor\'s measurements, the time class starts: we need measurement everywhere.'),
        T('কোনো কিছুর পরিমাণ নির্ণয় করাকেই বলে পরিমাপ।', 'Finding the amount of something is called measurement.')],
      items: [['sack', 90, 360, 1.2, 0, 'pop', { t: T('চাল', 'Rice') }], ['scale', 300, 340, 1.3, 0, 'sway'], ['tape', 580, 390, 1.1, 0, 'pop', { d: 1.5 }], ['clock', 850, 320, 1.2, 0, 'pop', { d: 3 }]] },
    { bg: 'plain', lines: [
        T('আন্দাজে বা হাতের বিঘতে মাপলে একেকজনের মাপ একেক রকম হয়।', 'Measuring by guessing or with hand spans gives different results for different people.'),
        T('তাই দরকার সবার জন্য একই মানের একক।', 'So everyone needs the same standard units.')],
      items: [['hand', 250, 290, 1.2, 0, 'pop'], ['hand', 760, 240, 1.45, 0, 'pop', { big: 1, c: '#C98B63' }], ['question', 540, 40, 1, 0, 'pulse'], VLc(T('একই একক চাই', 'Same units needed'), 640, 500, 1, { bg: '#0E9F87', s: 1.1 })] },
    { bg: 'plain', lines: [
        T('দৈর্ঘ্য, ভর, সময়, তাপমাত্রা, বিদ্যুৎ প্রবাহ, আলোক ঔজ্জ্বল্য আর পদার্থের পরিমাণ: এই সাতটি মৌলিক রাশি।', 'Length, mass, time, temperature, electric current, luminous intensity and amount of substance: these are the seven fundamental quantities.'),
        T('এদের এককগুলোকে বলে মৌলিক একক।', 'Their units are called fundamental units.')],
      items: [VB(T('সাতটি মৌলিক রাশি', 'Seven fundamental quantities')), ...[['📏', T('দৈর্ঘ্য', 'Length')], ['⚖️', T('ভর', 'Mass')], ['⏱️', T('সময়', 'Time')], ['🌡️', T('তাপমাত্রা', 'Temperature')]].map(([e, t], i) => VEc(e, 220 + i * 280, 240, .7, 0, { t, tfs: 30, d: i * .9 })), ...[['⚡', T('বিদ্যুৎ প্রবাহ', 'Current')], ['💡', T('আলোক ঔজ্জ্বল্য', 'Luminous intensity')], ['🧪', T('পদার্থের পরিমাণ', 'Amount of substance')]].map(([e, t], i) => VEc(e, 360 + i * 280, 430, .7, 0, { t, tfs: 30, d: 3.6 + i * .9 }))] },
    { bg: 'plain', lines: [
        T('মৌলিক একক মিলিয়ে যে একক তৈরি হয়, যেমন ক্ষেত্রফল বা বেগের একক, তাকে বলে যৌগিক একক।', 'Units made by combining fundamental units, such as the units of area or velocity, are called derived units.'),
        T('যেমন, বর্গমিটার তৈরি হয় মিটারকে মিটার দিয়ে গুণ করে।', 'For example, the square metre is made by multiplying a metre by a metre.')],
      items: [VB(T('যৌগিক একক', 'Derived units')), VLc(T('ক্ষেত্রফল: মিটার × মিটার = বর্গমিটার', 'Area: metre × metre = square metre'), 640, 270, 0, { w: 700, s: 1.1, bg: '#3B82F6' }), VLc(T('বেগ: মিটার ÷ সেকেন্ড', 'Velocity: metre ÷ second'), 640, 410, 0, { w: 700, s: 1.1, bg: '#0E9F87', d: 2.5 })] },
    { bg: 'board', lines: [
        T('মনে রাখো: মৌলিক একক সাতটি, বাকিগুলো যৌগিক।', 'Remember: there are seven fundamental units; the rest are derived.'),
        T('দৈর্ঘ্যের মৌলিক একক মিটার, ভরের কিলোগ্রাম আর সময়ের সেকেন্ড।', 'The fundamental unit of length is the metre, of mass the kilogram, and of time the second.')],
      items: [VR(T('মনে রাখো', 'Remember')), VLc(T('মৌলিক একক: ৭টি', 'Fundamental units: 7'), 640, 270, 0, { w: 480, s: 1.2, bg: '#FFFFFF', fg: '#13254F' }), VLc(T('বাকি সব: যৌগিক', 'All the rest: derived'), 640, 400, 0, { w: 480, s: 1.2, bg: '#FFFFFF', fg: '#13254F', d: 1.5 })] },
  ],
};
VIDEOS['6-science-1-6'] = {
  title: T('বইয়ের পাঠ ৭–৯ · ভর ও সময়ের একক, পরিমাপের যন্ত্র', 'Book lessons 7–9 · Units of mass and time, measuring tools'), for: T('বইয়ের পাঠ ৭–৯', 'Book lessons 7–9'),
  scenes: [
    { bg: 'board', lines: [
        { ...T('ভরের একক কিলোগ্রাম। এক কিলোগ্রাম সমান এক হাজার গ্রাম।', 'The unit of mass is the kilogram. One kilogram equals one thousand grams.') },
        T('একশো কিলোগ্রামে এক কুইন্টাল, আর দশ কুইন্টালে এক মেট্রিক টন।', 'One hundred kilograms make a quintal, and ten quintals make a metric ton.')],
      items: [VLc(T('১ কিলোগ্রাম = ১০০০ গ্রাম', '1 kilogram = 1000 grams'), 640, 170, 0, { w: 600, s: 1.2, bg: '#F5A623', fg: '#13254F' }), VLc(T('১ কুইন্টাল = ১০০ কিলোগ্রাম', '1 quintal = 100 kilograms'), 640, 300, 1, { w: 600, s: 1.2, bg: '#FFFFFF', fg: '#13254F' }), VLc(T('১ মেট্রিক টন = ১০ কুইন্টাল', '1 metric ton = 10 quintals'), 640, 430, 1, { w: 600, s: 1.2, bg: '#FFFFFF', fg: '#13254F', d: 2.5 })] },
    { bg: 'board', lines: [
        T('সময়ের একক সেকেন্ড। ষাট সেকেন্ডে এক মিনিট, ষাট মিনিটে এক ঘণ্টা।', 'The unit of time is the second. Sixty seconds make a minute, and sixty minutes make an hour.'),
        T('দৌড় প্রতিযোগিতায় সময় মাপা হয় সেকেন্ডে।', 'In a race, time is measured in seconds.')],
      items: [VLc(T('১ মিনিট = ৬০ সেকেন্ড', '1 minute = 60 seconds'), 500, 230, 0, { w: 500, s: 1.2, bg: '#F5A623', fg: '#13254F' }), VLc(T('১ ঘণ্টা = ৬০ মিনিট', '1 hour = 60 minutes'), 500, 370, 0, { w: 500, s: 1.2, bg: '#FFFFFF', fg: '#13254F', d: 2.5 }), VC('clock', 980, 300, 1.1, 0, 'pop')] },
    { bg: 'plain', lines: [
        T('দৈর্ঘ্য মাপি স্কেল দিয়ে, ভর মাপি নিক্তি বা দাঁড়িপাল্লায়, আর সময় মাপি ঘড়ি বা থামা-ঘড়িতে।', 'We measure length with a ruler, mass with a balance, and time with a clock or stopwatch.'),
        T('দোকানি নিক্তি বা দাঁড়িপাল্লার এক দিকে বাটখারা রেখে অন্য দিকে চাল মাপেন।', 'A shopkeeper puts a weight on one side of the balance and rice on the other.')],
      items: [['ruler', 80, 230, 1.5, 0, 'slide'], VL(T('দৈর্ঘ্য', 'Length'), 180, 420, 0, { bg: '#3B82F6' }), ['scale', 440, 200, 1.3, 0, 'sway', { d: 1.5 }], VL(T('ভর', 'Mass'), 540, 420, 0, { bg: '#0E9F87', d: 1.5 }),
        ['stopwatch', 800, 190, 1.2, 0, 'pop', { d: 3 }], VL(T('সময়', 'Time'), 910, 420, 0, { bg: '#EF5B4B', d: 3 })] },
    { bg: 'plain', lines: [
        T('স্কেলে মাপ পড়ার সময় চোখ রাখো দাগের ঠিক সোজাসুজি; বাঁকা করে দেখলে মাপ ভুল হয়।', 'When reading a ruler, keep your eye straight in line with the mark; looking from a slant gives a wrong reading.')],
      items: [['ruler', 640, 300, 2.4, 0, ''], ['eye', 180, 230, .9, 0, 'pop'], ['dash', 350, 220, 1, 0, 'slide', { len: 420 }], ['check', 290, 100, .55, 0, 'pop'],
        ['eye', 180, 420, .9, 0, 'pop', { d: 2.5 }], ['dash', 350, 420, 1, 0, 'slide', { len: 420, dy: -160, d: 2.5 }], ['cross', 470, 450, .55, 0, 'pop', { d: 3 }]] },
    { bg: 'plain', lines: [
        T('মুদ্রার মতো খুব পাতলা জিনিসের পুরুত্ব মাপতে অনেকগুলো একসঙ্গে মাপো, তারপর মোট মাপকে সংখ্যা দিয়ে ভাগ করো।', 'To measure something very thin like a coin, measure a stack together, then divide the total by the number of coins.'),
        T('যেমন দশটি মুদ্রার উচ্চতা দুই সেন্টিমিটার হলে, একটির পুরুত্ব দুই মিলিমিটার।', 'For example, if ten coins are two centimetres high, one coin is two millimetres thick.')],
      items: [VB(T('নিজে করে দেখো', 'Try it yourself')), ...[0, 1, 2, 3, 4].map(i => VEc('🪙', 360, 470 - i * 48, .5, 0, { plain: 1, d: i * .4 })), VC('ruler', 640, 330, 1.2, 0, 'slide', { d: 2.2 }), VLc(T('মোট ÷ সংখ্যা', 'Total ÷ number'), 960, 330, 0, { bg: '#0E9F87', s: 1.1, d: 3.5 })] },
  ],
};
VIDEOS['6-science-1-7'] = {
  title: T('বইয়ের পাঠ ১০–১১ · ক্ষেত্রফল ও আয়তন', 'Book lessons 10–11 · Area and volume'), for: T('বইয়ের পাঠ ১০–১১', 'Book lessons 10–11'),
  scenes: [
    { bg: 'room', lines: [
        T('টেবিলের উপরের অংশটা কতখানি জায়গা জুড়ে আছে, তা-ই এর ক্ষেত্রফল।', 'How much space the top of a table covers is its area.'),
        T('খাতার পাতা, ঘরের মেঝে বা খেলার মাঠ: সবারই ক্ষেত্রফল আছে।', 'A page of a notebook, the floor of a room, a playground: they all have an area.')],
      items: [['table', 360, 82, 2.9, 0, ''], ['boy', 150, 330, 1.5, 0, 'bob', { pose: 'point' }], VLc(T('ক্ষেত্রফল', 'Area'), 700, 300, 0, { bg: '#3B82F6', s: 1.1, d: 1.5 })] },
    { bg: 'plain', lines: [
        T('আয়তাকার জিনিসের ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ।', 'The area of a rectangle = length × breadth.'),
        T('দুই মিটার লম্বা আর এক মিটার চওড়া টেবিলের ক্ষেত্রফল দুই বর্গমিটার।', 'A table 2 metres long and 1 metre wide has an area of 2 square metres.')],
      items: [VB(T('ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ', 'Area = length × breadth')), ['table', 420, 80, 2.2, 1, ''], VLc(T('দৈর্ঘ্য ২ মিটার', 'Length 2 m'), 640, 280, 1, { bg: '#3B82F6' }), VLc(T('প্রস্থ ১ মিটার', 'Breadth 1 m'), 240, 410, 1, { bg: '#3B82F6', d: 1 }), VLc(T('২ × ১ = ২ বর্গমিটার', '2 × 1 = 2 square metres'), 1040, 410, 1, { bg: '#0E9F87', s: 1.05, d: 2.5, w: 380 })] },
    { bg: 'plain', lines: [
        T('কোনো বস্তু কতখানি জায়গা দখল করে, তা হলো তার আয়তন।', 'How much space an object takes up is its volume.'),
        T('বাক্সের আয়তন = দৈর্ঘ্য × প্রস্থ × উচ্চতা; একক ঘনমিটার বা ঘনসেন্টিমিটার।', 'Volume of a box = length × breadth × height; the unit is the cubic metre or cubic centimetre.')],
      items: [VB(T('আয়তন', 'Volume')), VEc('📦', 300, 320, 1.2, 0, { plain: 1 }), VLc(T('দৈর্ঘ্য × প্রস্থ × উচ্চতা', 'length × breadth × height'), 840, 270, 1, { w: 520, s: 1.1, bg: '#3B82F6' }), VLc(T('একক: ঘনসেন্টিমিটার', 'Unit: cubic centimetre'), 840, 410, 1, { w: 520, s: 1.1, bg: '#0E9F87', d: 2 })] },
    { bg: 'lab', lines: [
        T('পাথরের মতো অসমান বস্তুর আয়তন মাপতে সেটি কিছুটা পানিভরা মাপচোঙে ডোবাও।', 'To find the volume of an irregular object like a stone, dip it in a measuring cylinder partly filled with water.'),
        T('পানি যতটা উপরে ওঠে, সেটাই বস্তুর আয়তন।', 'The amount the water rises is the volume of the object.')],
      items: [VEc('🪨', 250, 300, .9, 0, { t: T('পাথর', 'Stone'), tfs: 30 }), VAc(440, 300, 0, { d: 1 }), VEc('🧪', 640, 300, 1, 0, { t: T('মাপচোঙ', 'Measuring cylinder'), tfs: 26, d: 1.5 }), VLc(T('পানি যতটা ওঠে = আয়তন', 'Water rise = volume'), 1030, 300, 1, { bg: '#0E9F87', w: 380 })] },
    { bg: 'board', lines: [
        T('মনে রাখো: ক্ষেত্রফলের একক বর্গ, আয়তনের একক ঘন।', 'Remember: area is measured in square units, volume in cubic units.'),
        T('ক্ষেত্রফলে দুটি মাপ গুণ করি, আয়তনে তিনটি।', 'For area we multiply two measurements; for volume, three.')],
      items: [VR(T('মনে রাখো', 'Remember')), VLc(T('ক্ষেত্রফল: বর্গমিটার', 'Area: square metre'), 640, 270, 0, { w: 480, s: 1.2, bg: '#FFFFFF', fg: '#13254F' }), VLc(T('আয়তন: ঘনমিটার', 'Volume: cubic metre'), 640, 400, 0, { w: 480, s: 1.2, bg: '#FFFFFF', fg: '#13254F', d: 1.5 })] },
  ],
};
VIDEOS['6-science-1-8'] = {
  title: T('বইয়ের পাঠ ১২ · তরলের আয়তন ও তাপমাত্রা', 'Book lesson 12 · Volume of liquids and temperature'), for: T('বইয়ের পাঠ ১২', 'Book lesson 12'),
  scenes: [
    { bg: 'market', lines: [
        T('দুধ, পানি বা তেলের মতো তরল মাপা হয় লিটার আর মিলিলিটারে।', 'Liquids like milk, water or oil are measured in litres and millilitres.'),
        T('এক লিটার সমান এক হাজার মিলিলিটার।', 'One litre equals one thousand millilitres.')],
      items: [VLc(T('১ লিটার = ১০০০ মিলিলিটার', '1 litre = 1000 millilitres'), 640, 120, 1, { w: 600, s: 1.15, bg: '#F5A623', fg: '#13254F' }), VEc('🥛', 330, 380, .9, 0, { t: T('দুধ', 'Milk'), tfs: 30 }), VEc('💧', 640, 380, .9, 0, { t: T('পানি', 'Water'), tfs: 30, d: .8 }), VEc('🫗', 950, 380, .9, 0, { t: T('তেল', 'Oil'), tfs: 30, d: 1.6 })] },
    { bg: 'lab', lines: [
        T('তরলের আয়তন মাপতে গায়ে দাগ কাটা মাপচোঙ ব্যবহার করি।', 'To measure the volume of a liquid we use a measuring cylinder with marks on its side.'),
        T('চোঙটি সমান জায়গায় রাখো, আর চোখ তরলের তলের সোজাসুজি রেখে মাপ পড়ো।', 'Stand the cylinder on a flat surface and read with your eye level with the liquid.')],
      items: [VEc('🧪', 480, 300, 1.2, 0, { t: T('মাপচোঙ', 'Measuring cylinder'), tfs: 26 }), VLc(T('দাগ দেখে পড়ো', 'Read the marks'), 900, 300, 0, { bg: '#3B82F6', s: 1.1, d: 2 })] },
    { bg: 'plain', lines: [
        T('কোনো কিছু কতটা গরম বা ঠান্ডা, তা হলো তার তাপমাত্রা।', 'How hot or cold something is, is its temperature.'),
        T('তাপমাত্রার SI একক কেলভিন, তবে দৈনন্দিন জীবনে আমরা ডিগ্রি সেলসিয়াস ব্যবহার করি।', 'The SI unit of temperature is the kelvin, but in daily life we use degrees Celsius.')],
      items: [VB(T('তাপমাত্রা', 'Temperature')), VC('thermo', 200, 350, 1.4, 0, 'pop', { lv: 70 }), VEc('🔥', 470, 270, .65, 0, { t: T('গরম', 'Hot'), tfs: 30 }), VEc('🧊', 470, 450, .65, 0, { t: T('ঠান্ডা', 'Cold'), tfs: 30, d: 1 }), VLc(T('SI একক: কেলভিন', 'SI unit: kelvin'), 920, 280, 1, { bg: '#3B82F6', s: 1.1 }), VLc(T('দৈনন্দিন: ডিগ্রি সেলসিয়াস', 'Daily life: degrees Celsius'), 920, 420, 1, { bg: '#0E9F87', s: 1.05, d: 2.5, w: 440 })] },
    { bg: 'room', lines: [
        T('শিক্ষকের সাহায্যে ডাক্তারি থার্মোমিটার দিয়ে শরীরের তাপমাত্রা মেপে দেখো।', 'With your teacher\'s help, measure body temperature with a clinical thermometer.'),
        T('ব্যবহারের পর থার্মোমিটার পরিষ্কার করে রাখো।', 'Clean the thermometer after using it.')],
      items: [['girl', 300, 300, 1.6, 0, 'bob', { pose: 'point' }], ['teacher', 760, 260, 1.4, 0, 'bob'], ['thermo', 560, 150, 1.1, 0, 'pop', { lv: 60, d: 1 }]] },
    { bg: 'board', lines: [
        T('মনে রাখো: তরল মাপি লিটারে, তাপমাত্রা মাপি থার্মোমিটারে।', 'Remember: we measure liquids in litres and temperature with a thermometer.')],
      items: [VR(T('মনে রাখো', 'Remember')), VEc('🧪', 480, 330, .9, 0, { t: T('তরল: লিটার', 'Liquid: litre'), tfs: 28 }), VC('thermo', 800, 300, 1.1, 0, 'pop', { lv: 60, d: 1 }), VLc(T('তাপমাত্রা: থার্মোমিটার', 'Temperature: thermometer'), 800, 520, 0, { bg: '#FFFFFF', fg: '#13254F', w: 420, d: 1.2 })] },
  ],
};
