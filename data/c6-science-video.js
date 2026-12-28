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
