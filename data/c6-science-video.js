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
