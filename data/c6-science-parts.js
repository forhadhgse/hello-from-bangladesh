// The parts of each chapter as the NCTB textbook orders them (lessons, activities, sample questions), each with a
// short summary of what to learn, written for Aalonova (a paraphrase, not the book's text). Shown on the chapter page.
window.BOOKPARTS = window.BOOKPARTS || {};
var BP = (no, tb, te, sb, se, go, ab, ae) => ({ no, t: T(tb, te), sum: T(sb, se), go: go || '', act: ab ? T(ab, ae) : null });
var BQ = () => { const q = BP('', 'নমুনা প্রশ্ন', 'Sample questions', 'অধ্যায়ের শেষে পাঠ্যবইয়ের নমুনা প্রশ্ন। আগে নিজে উত্তর লেখো, তারপর Aalonova-র "ভাবো" অংশের নমুনা উত্তরের সঙ্গে মিলিয়ে দেখো।', 'The textbook\'s sample questions at the end of the chapter. Write your own answers first, then compare with the model answers in Aalonova\'s "Think" part.', 'bloom'); q.t.ar = T('', '', 'نَمَاذِجُ أَسْئِلَةٍ').ar; q.sum.ar = T('', '', 'نَمَاذِجُ أَسْئِلَةِ الكِتَابِ المَدْرَسِيِّ فِي نِهَايَةِ الفَصْلِ. اُكْتُبْ إِجَابَتَكَ أَوَّلًا، ثُمَّ قَارِنْهَا بِالإِجَابَاتِ النَّمُوذَجِيَّةِ فِي قِسْمِ «فَكِّرْ» فِي آلُونُوفَا.').ar; return q; };

BOOKPARTS['6-science-1'] = [
  BP('পাঠ ১', 'বিজ্ঞান কী?', 'What is science?', 'বিজ্ঞান হলো প্রকৃতি ও প্রাকৃতিক ঘটনা সম্পর্কে এমন জ্ঞান, যা পর্যবেক্ষণ বা পরীক্ষণ থেকে পাওয়া অথবা পরীক্ষণ দিয়ে সমর্থিত। জ্ঞান অর্জনের প্রক্রিয়াটিও বিজ্ঞান। যুক্তি দিয়ে ভাবা, অন্যের মত শোনা আর নিজের ভুল মেনে নেওয়াই বিজ্ঞানমনস্ক দৃষ্টিভঙ্গি।', 'Science is knowledge about nature and natural events that comes from observation or experiment, or is supported by experiment. The process of gaining that knowledge is science too. Thinking logically, listening to others and admitting your own mistakes make up a scientific attitude.', 'learn/1'),
  BP('', 'বৈজ্ঞানিক প্রক্রিয়ার ধাপ', 'Steps of the scientific process', 'প্রশ্ন বা সমস্যা নির্বাচন → তথ্য সংগ্রহ → সম্ভাব্য ফলাফল অনুমান → পরীক্ষণ ও পর্যবেক্ষণের পরিকল্পনা → পর্যবেক্ষণ ও উপাত্ত সংগ্রহ → উপাত্ত বিশ্লেষণ → অনুমান গ্রহণ বা বর্জন → ফল প্রকাশ।', 'Choose a question → collect information → guess a likely result (hypothesis) → plan the experiment and observation → observe and collect data → analyse the data → accept or reject the hypothesis → share the findings.', 'learn/1'),
  BP('পাঠ ২–৩', 'পরীক্ষণ', 'Experiment', 'পরীক্ষণে বিজ্ঞানী আগে একটি অনুমান করেন, তারপর পরীক্ষা করে দেখেন অনুমানটি ঠিক কি না। পরীক্ষণের মূল কথা: একবারে শুধু একটি বিষয় বদলানো, বাকি সব একই রাখা।', 'In an experiment a scientist first makes a hypothesis, then tests whether it is right. The key idea: change only one thing at a time and keep everything else the same.', 'learn/1', 'একই রকম দুটি চারাগাছের একটিতে নিয়মিত পানি দাও, অন্যটিতে দিয়ো না; কয়েক দিন পর্যবেক্ষণ করে লিখে রাখো।', 'Water one of two similar seedlings regularly and not the other; observe for a few days and record what happens.'),
  BP('পাঠ ৪–৫', 'পরিমাপের প্রয়োজনীয়তা ও একক', 'Why we measure, and units', 'চাল-ডাল কেনা, জামা বানানো, সময়মতো ক্লাস শুরু: সবখানে সঠিক পরিমাপ দরকার। অনুমানে মাপলে মাপ মানুষভেদে আলাদা হয়, তাই সবার জন্য একই মানের একক লাগে।', 'Buying rice, making clothes, starting class on time: we need accurate measurement everywhere. Guesses differ from person to person, so everyone needs the same standard units.', 'learn/2', 'নিজের পা দিয়ে শ্রেণিকক্ষের দৈর্ঘ্য মাপো, তারপর বন্ধুদের মাপের সঙ্গে তুলনা করো। মাপ মেলে কি?', 'Measure the classroom with your own feet and compare with your friends\' results. Do they match?'),
  BP('পাঠ ৬', 'মৌলিক ও যৌগিক একক', 'Fundamental and derived units', 'দৈর্ঘ্য, ভর, সময়, তাপমাত্রা, বিদ্যুৎ প্রবাহ, আলোক ঔজ্জ্বল্য ও পদার্থের পরিমাণ: এই সাতটির একক মৌলিক একক। ক্ষেত্রফল, আয়তন বা বেগর মতো যেসব একক মৌলিক একক মিলিয়ে তৈরি, সেগুলো যৌগিক একক।', 'Length, mass, time, temperature, electric current, luminous intensity and amount of substance have fundamental units. Units built from them, like those of area, volume or velocity, are derived units.', 'learn/2'),
  BP('পাঠ ৭', 'ভর ও সময়ের একক', 'Units of mass and time', 'আন্তর্জাতিক পদ্ধতিতে ভরের একক কিলোগ্রাম (kg)। ১ কিলোগ্রাম = ১০০০ গ্রাম, ১ কুইন্টাল = ১০০ কিলোগ্রাম, ১ মেট্রিক টন = ১০ কুইন্টাল। সময়ের একক সেকেন্ড; ১ মিনিট = ৬০ সেকেন্ড, ১ ঘণ্টা = ৬০ মিনিট।', 'In the international system the unit of mass is the kilogram (kg). 1 kg = 1000 g, 1 quintal = 100 kg, 1 metric ton = 10 quintals. The unit of time is the second; 1 minute = 60 seconds, 1 hour = 60 minutes.', 'learn/2'),
  BP('পাঠ ৮–৯', 'দৈর্ঘ্য, ভর ও সময়ের পরিমাপ', 'Measuring length, mass and time', 'দৈর্ঘ্য মাপতে স্কেল, ভর মাপতে নিক্তি বা দাঁড়িপাল্লা আর সময় মাপতে ঘড়ি বা থামা-ঘড়ি লাগে। স্কেল পড়ার সময় চোখ রাখতে হয় দাগের ঠিক সোজাসুজি।', 'We measure length with a scale, mass with a balance, and time with a clock or stopwatch. When reading a scale, keep your eye straight in line with the mark.', 'learn/2', 'কয়েকটি একই রকম মুদ্রা একটির উপর আরেকটি সাজিয়ে মোট উচ্চতা মাপো, তারপর ভাগ করে একটি মুদ্রার পুরুত্ব বের করো।', 'Stack several identical coins, measure the total height, then divide to find the thickness of one coin.'),
  BP('পাঠ ১০', 'ক্ষেত্রফল ও তার পরিমাপ', 'Area and its measurement', 'কোনো তল কতখানি জায়গা জুড়ে আছে, তা-ই ক্ষেত্রফল। আয়তাকার তলের ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ; একক বর্গমিটার বা বর্গসেন্টিমিটার।', 'Area is how much space a surface covers. Area of a rectangle = length × breadth; the unit is the square metre or square centimetre.', 'ex/1'),
  BP('পাঠ ১১', 'আয়তন ও তার পরিমাপ', 'Volume and its measurement', 'কোনো বস্তু যতখানি জায়গা দখল করে, তা তার আয়তন। আয়তাকার বস্তুর আয়তন = দৈর্ঘ্য × প্রস্থ × উচ্চতা; একক ঘনমিটার বা ঘনসেন্টিমিটার। অসমান বস্তুর আয়তন মাপা যায় পানিতে ডুবিয়ে, বেড়ে যাওয়া পানির আয়তন দেখে।', 'Volume is the space an object takes up. Volume of a box shape = length × breadth × height; the unit is the cubic metre or cubic centimetre. An irregular object\'s volume can be found by dipping it in water and measuring how much the water rises.', 'ex/1'),
  BP('পাঠ ১২', 'তরলের আয়তন ও তাপমাত্রা পরিমাপ', 'Volume of liquids and temperature', 'তরলের আয়তন মাপা হয় দাগকাটা মাপচোঙে, একক লিটার ও মিলিলিটার। তাপমাত্রার একক কেলভিন; দৈনন্দিন জীবনে সেলসিয়াস ও ফারেনহাইট ব্যবহার হয়। জ্বর মাপা হয় ডাক্তারি থার্মোমিটারে।', 'Liquid volume is measured in a marked measuring cylinder, in litres and millilitres. The unit of temperature is the kelvin; in daily life we use Celsius and Fahrenheit. Fever is measured with a clinical thermometer.', 'practice', 'শিক্ষকের সাহায্যে ডাক্তারি থার্মোমিটার দিয়ে নিজের শরীরের তাপমাত্রা মাপো।', 'With your teacher\'s help, measure your body temperature with a clinical thermometer.'),
  BQ(),
];
BOOKPARTS['6-science-2'] = [
  BP('পাঠ ১', 'জীব কী?', 'What is a living being?', 'যার জীবন আছে, সে-ই জীব: গাছপালা, গরু, মাছ, পোকা, মাশরুম, ব্যাকটেরিয়া। জীবন এক কথায় বোঝানো যায় না; কয়েকটি বৈশিষ্ট্য দেখে জীব চেনা যায়।', 'Anything that has life is a living being: plants, cows, fish, insects, mushrooms, bacteria. Life cannot be explained in one word; we recognise living things by several features.', 'learn/1'),
  BP('পাঠ ২', 'জীবের প্রধান বৈশিষ্ট্য', 'Main features of living beings', 'জীব পুষ্টি গ্রহণ করে, বৃদ্ধি পায়, শ্বসন করে, উদ্দীপনায় সাড়া দেয়, চলাফেরা করে, প্রজনন করে আর বর্জ্য ত্যাগ করে। কেউ নিজের খাবার নিজে তৈরি করে (স্বভোজী), কেউ অন্য জীব খেয়ে বাঁচে (পরভোজী)।', 'Living beings take in nutrition, grow, respire, respond to stimuli, move, reproduce and get rid of waste. Some make their own food (autotrophs); others live by eating other organisms (heterotrophs).', 'learn/1', 'দলে মিলে চারপাশ থেকে একটি উদ্ভিদ সংগ্রহ করো এবং এতে জীবের কোন কোন বৈশিষ্ট্য দেখা যায়, তার তালিকা করো।', 'In a group, collect a plant from around you and list which features of living beings you can see in it.'),
  BP('পাঠ ৩', 'জীবের শ্রেণিবিন্যাস', 'Classification of living beings', 'পৃথিবীতে প্রায় ৮৭ লাখ প্রজাতির জীব আছে। সহজে চেনার জন্য বিজ্ঞানীরা বৈশিষ্ট্য অনুযায়ী জীবকে দলে ভাগ করেছেন। আধুনিক পদ্ধতিতে জীবজগৎ পাঁচটি রাজ্যে ভাগ: মনেরা, প্রোটিস্টা, ছত্রাক, উদ্ভিদ ও প্রাণী।', 'There are about 8.7 million species on Earth. To know them easily, scientists group living things by their features. The modern system divides life into five kingdoms: Monera, Protista, Fungi, Plants and Animals.', 'learn/2'),
  BP('', 'উদ্ভিদ ও প্রাণীর দল', 'Groups of plants and animals', 'উদ্ভিদ: সপুষ্পক (আম, ধান) ও অপুষ্পক (ফার্ন, শৈবাল)। প্রাণী: মেরুদণ্ডী (মাছ, উভচর, সরীসৃপ, পাখি, স্তন্যপায়ী) ও অমেরুদণ্ডী (চিংড়ি, শামুক, প্রজাপতি, কেঁচো)।', 'Plants: flowering (mango, rice) and non-flowering (ferns, algae). Animals: vertebrates (fish, amphibians, reptiles, birds, mammals) and invertebrates (prawns, snails, butterflies, earthworms).', 'learn/2', 'দলে ভাগ হয়ে চারপাশের উদ্ভিদ ও প্রাণী দেখো এবং কোনটি কোন দলের, তা খাতায় তালিকা করো।', 'In groups, look at the plants and animals around you and list which group each belongs to.'),
  BQ(),
];
BOOKPARTS['6-science-3'] = [
  BP('পাঠ ১', 'কোষ', 'Cells', 'কোষ জীবদেহের গঠন ও কাজের একক। ব্যাকটেরিয়ার মতো কিছু জীব একটিমাত্র কোষে তৈরি; মানুষ, উদ্ভিদ ও পাখির দেহ অসংখ্য কোষে গড়া, যেমন ইট দিয়ে দালান।', 'The cell is the unit of structure and function of living things. Some organisms, like bacteria, are a single cell; people, plants and birds are made of countless cells, like a building made of bricks.', 'learn/1', 'শিক্ষকের সাহায্যে অণুবীক্ষণ যন্ত্রের বিভিন্ন অংশ চিনে নাও।', 'With your teacher\'s help, identify the parts of a microscope.'),
  BP('পাঠ ২', 'কোষের প্রকারভেদ', 'Types of cells', 'নিউক্লিয়াস সুগঠিত কি না, তা দেখে কোষ দুই রকম: আদিকোষ (প্রোক্যারিওটিক, যেমন ব্যাকটেরিয়া), যার নিউক্লিয়াসের আবরণ নেই; আর প্রকৃত কোষ (ইউক্যারিওটিক), যার নিউক্লিয়াস ঝিল্লিতে ঘেরা।', 'By whether the nucleus is well formed, cells are of two kinds: prokaryotic cells (like bacteria) with no nuclear membrane, and eukaryotic cells whose nucleus is wrapped in a membrane.', 'learn/1'),
  BP('পাঠ ৩–৬', 'কোষের গঠন', 'Structure of a cell', 'কোষপ্রাচীর (শুধু উদ্ভিদ কোষে), কোষঝিল্লি, সাইটোপ্লাজম, নিউক্লিয়াস, মাইটোকন্ড্রিয়া, প্লাস্টিড (উদ্ভিদে, যেমন সবুজ ক্লোরোপ্লাস্ট) আর কোষগহ্বর (উদ্ভিদে বড়)। প্রতিটি অংশের আলাদা কাজ আছে।', 'Cell wall (plant cells only), cell membrane, cytoplasm, nucleus, mitochondria, plastids (in plants, like green chloroplasts) and vacuoles (large in plants). Each part has its own job.', 'learn/2', 'মাটি দিয়ে কোষপ্রাচীর, ঝিল্লি, নিউক্লিয়াস ও কোষগহ্বরসহ একটি কোষের মডেল বানাও।', 'Make a clay model of a cell showing the wall, membrane, nucleus and vacuole.'),
  BP('পাঠ ৭–৮', 'নিউক্লিয়াস', 'The nucleus', 'নিউক্লিয়াস কোষের সব কাজ নিয়ন্ত্রণ করে। এর অংশ: নিউক্লিয়ার ঝিল্লি, নিউক্লিওপ্লাজম, ক্রোমোজোম ও নিউক্লিওলাস। ক্রোমোজোম বংশগত বৈশিষ্ট্য বহন করে।', 'The nucleus controls everything the cell does. Its parts: the nuclear membrane, nucleoplasm, chromosomes and nucleolus. Chromosomes carry inherited features.', 'learn/2', 'একটি উদ্ভিদ কোষ ও একটি প্রাণী কোষ এঁকে টেবিলে এদের পার্থক্য লেখো।', 'Draw a plant cell and an animal cell and write their differences in a table.'),
  BP('পাঠ ৯–১০', 'জীবদেহে কোষের ভূমিকা', 'The role of cells in organisms', 'একই রকম কোষ মিলে টিস্যু, টিস্যু মিলে অঙ্গ, অঙ্গ মিলে তন্ত্র, আর সব মিলে পূর্ণ দেহ। কোষ বিভাজনে জীব বড় হয়, আর ক্ষয়পূরণ ও প্রজনন হয়।', 'Similar cells form tissues, tissues form organs, organs form systems, and together they make a whole body. Cell division lets organisms grow, repair damage and reproduce.', 'learn/1'),
  BQ(),
];
BOOKPARTS['6-science-4'] = [
  BP('পাঠ ১', 'আদর্শ সপুষ্পক উদ্ভিদের বাহ্যিক গঠন', 'Outer structure of a flowering plant', 'আদর্শ সপুষ্পক উদ্ভিদের মূল, কাণ্ড, পাতা, ফুল, ফল ও বীজ থাকে। ধান, গম ও ঘাস একবীজপত্রী; আম, কাঁঠাল, সরিষা ও মরিচ দ্বিবীজপত্রী।', 'A typical flowering plant has roots, a stem, leaves, flowers, fruits and seeds. Rice, wheat and grass are monocots; mango, jackfruit, mustard and chilli are dicots.', 'learn/1', 'শিকড়সহ একটি ছোট গাছ তুলে এর বিভিন্ন অংশ চিহ্নিত করে ছবি আঁকো।', 'Pull up a small plant with its roots and draw a labelled diagram of its parts.'),
  BP('পাঠ ২', 'মূলের বিভিন্ন অংশ', 'Parts of a root', 'মূলের আগায় মূলত্র (রুট ক্যাপ) মূলকে রক্ষা করে; তার পেছনে বর্ধিষ্ণু অঞ্চলে বৃদ্ধি হয়; মূলরোম অঞ্চল পানি শোষণ করে; আর স্থায়ী অঞ্চল থেকে শাখামূল বের হয়।', 'The root cap at the tip protects the root; behind it the growth region lengthens the root; the root hair region absorbs water; and side roots grow from the permanent region.', 'learn/1'),
  BP('পাঠ ৩–৪', 'মূলের প্রকারভেদ ও কাজ', 'Kinds of roots and their jobs', 'আম বা মরিচের প্রধান মূল (স্থানিক মূল), ধান বা ঘাসের গুচ্ছমূল। প্রয়োজনে মূল রূপান্তরিত হয়: বটের ঠেস মূল, কেয়ার ঠেকনা মূল, পানের বায়বীয় মূল। মূল গাছকে আটকে রাখে, পানি ও খনিজ শোষণ করে, কখনো খাদ্য জমায়।', 'Mango or chilli have a tap root; rice or grass have fibrous roots. Roots change shape when needed: the banyan\'s prop roots, the screw pine\'s stilt roots, the betel plant\'s aerial roots. Roots anchor the plant, absorb water and minerals, and sometimes store food.', 'learn/2', 'মরিচ আর ধানের চারা তুলে এদের মূলের পার্থক্য দেখো ও লেখো।', 'Pull up chilli and rice seedlings, compare their roots and write down the differences.'),
  BP('পাঠ ৫', 'কাণ্ডের বিভিন্ন অংশ', 'Parts of a stem', 'কাণ্ডের যেখান থেকে পাতা বের হয় তা পর্ব, দুই পর্বের মাঝের অংশ পর্বমধ্য। আগায় থাকে শীর্ষমুকুল, পাতার কোণে কাক্ষিক মুকুল, যা থেকে শাখা হয়।', 'The node is where leaves grow from the stem; the part between two nodes is the internode. The tip has the apical bud, and buds in the leaf angles grow into branches.', 'learn/1', 'একটি গাছের ছোট শাখা নিয়ে এর পর্ব, পর্বমধ্য ও মুকুল খুঁজে বের করো।', 'Take a small branch and find its nodes, internodes and buds.'),
  BP('পাঠ ৬–৭', 'কাণ্ডের প্রকারভেদ', 'Kinds of stems', 'কাণ্ড প্রধানত দুই রকম: সবল কাণ্ড (আম, নারকেল, তাল), যা গাছকে খাড়া রাখে; আর দুর্বল কাণ্ড (লাউ, শিম, পুঁইশাক), যা লতিয়ে বা মাটিতে ছড়িয়ে বাড়ে।', 'Stems are mainly of two kinds: strong stems (mango, coconut, palm) that keep the plant upright, and weak stems (bottle gourd, bean, basella) that climb or spread along the ground.', 'learn/1', 'আশপাশের তাল, আম আর সুপারি গাছের কাণ্ড দেখে কোনটি কোন ধরনের, তালিকা করো।', 'Look at palm, mango and betel nut stems nearby and list which kind each is.'),
  BP('পাঠ ৮', 'পাতার বিভিন্ন অংশ', 'Parts of a leaf', 'আদর্শ পাতার তিন অংশ: পত্রমূল, বৃন্ত (বোঁটা) ও পত্রফলক। ফলকের মাঝের মধ্যশিরা থেকে শিরা-উপশিরা ছড়ায়, যা দিয়ে পানি ও খাদ্য চলাচল করে। শিরাবিন্যাস দুই রকম: জালিকা ও সমান্তরাল।', 'A typical leaf has three parts: the leaf base, the petiole (stalk) and the blade. Veins branch from the midrib and carry water and food. Venation is of two kinds: net and parallel.', 'learn/2', 'স্কুলের আশপাশ থেকে একটি পাতা সংগ্রহ করে এর অংশগুলো চিহ্নিত করে আঁকো।', 'Collect a leaf near school and draw it with its parts labelled.'),
  BP('পাঠ ৯', 'পাতার প্রকারভেদ', 'Kinds of leaves', 'পত্রফলক একটিমাত্র হলে সরল পাতা (আম, কাঁঠাল); একাধিক ছোট পত্রক থাকলে যৌগিক পাতা (তেঁতুল, গোলাপ)।', 'A leaf with a single blade is a simple leaf (mango, jackfruit); one with several small leaflets is a compound leaf (tamarind, rose).', 'learn/2'),
  BP('পাঠ ১০', 'মানুষের জীবনে মূল, কাণ্ড ও পাতা', 'Roots, stems and leaves in our lives', 'মূলা, গাজর মূল হিসেবে খাই; আলু, আদা, কচুর কাণ্ড খাই; শাকের পাতা খাই। গাছ থেকে আসে খাবার, কাপড়, ঘর বানানোর উপকরণ আর ওষুধ।', 'We eat radish and carrot roots; potato, ginger and arum stems; and the leaves of greens. Plants give us food, cloth, building materials and medicine.', 'learn/1'),
  BP('পাঠ ১১', 'উদ্ভিদ ও প্রাণীর প্রতি আচরণ', 'Caring for plants and animals', 'গাছ আমাদের জাতীয় সম্পদ এবং ঝড়, খরা ও জলোচ্ছ্বাস থেকে রক্ষা পেতে জরুরি। অকারণে গাছ কাটা বা ডাল ভাঙা ঠিক নয়; বেশি করে গাছ লাগাও, যত্ন নাও, প্রাণীর প্রতিও সদয় হও।', 'Trees are a national resource and protect us from storms, drought and tidal surges. Do not cut trees or break branches without reason; plant more trees, care for them, and be kind to animals too.', 'learn/1'),
  BQ(),
];
BOOKPARTS['6-science-5'] = [
  BP('পাঠ ১–২', 'উদ্ভিদ কীভাবে খাদ্য তৈরি করে', 'How plants make food', 'সব শক্তির উৎস সূর্য। উদ্ভিদের সবুজ অংশ সূর্যালোকের উপস্থিতিতে পানি ও কার্বন ডাই-অক্সাইড দিয়ে শর্করা জাতীয় খাদ্য তৈরি করে। এই প্রক্রিয়ার নাম সালোকসংশ্লেষণ।', 'The Sun is the source of all energy. The green parts of a plant use sunlight to make carbohydrate food from water and carbon dioxide. This process is called photosynthesis.', 'learn/1'),
  BP('পাঠ ৩–৬', 'সালোকসংশ্লেষণ প্রক্রিয়া', 'The process of photosynthesis', 'মূলরোম দিয়ে পানি আসে, পাতার পত্ররন্ধ্র দিয়ে ঢোকে কার্বন ডাই-অক্সাইড। ক্লোরোফিল সূর্যের আলোর শক্তি ধরে রাখে, তাতে তৈরি হয় গ্লুকোজ, আর বের হয় অক্সিজেন।', 'Water comes in through the root hairs and carbon dioxide enters through the leaf\'s stomata. Chlorophyll traps the Sun\'s energy, which is used to make glucose, and oxygen is given out.', 'learn/1', 'পানিতে রাখা জলজ উদ্ভিদ রোদে রেখে দেখো, বুদবুদ আকারে অক্সিজেন বের হয় কি না।', 'Put a water plant in water in the sun and watch for oxygen bubbles.'),
  BP('পাঠ ৭', 'প্রাণিজগতের জন্য সালোকসংশ্লেষণের গুরুত্ব', 'Why photosynthesis matters for animals', 'প্রাণিজগতের মূল খাদ্য শর্করা শুধু সালোকসংশ্লেষণেই তৈরি হয়; সব খাদ্যশৃঙ্খল শুরু হয় সবুজ উদ্ভিদ দিয়ে। এটি বাতাসে অক্সিজেন ও কার্বন ডাই-অক্সাইডের ভারসাম্য রাখে।', 'Carbohydrate, the basic food of the living world, is made only by photosynthesis; every food chain begins with green plants. It also keeps oxygen and carbon dioxide balanced in the air.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-6'] = [
  BP('পাঠ ১–৩', 'ইন্দ্রিয় ও চোখ', 'Sense organs and the eye', 'মস্তিষ্ক দেহের প্রধান পরিচালক। চোখ, কান, নাক, জিহ্বা ও ত্বক এই পাঁচ ইন্দ্রিয় উদ্দীপনা গ্রহণ করে, স্নায়ু তা মস্তিষ্কে পাঠায়। চোখের অংশ: কর্নিয়া, আইরিস, তারারন্ধ্র, লেন্স ও রেটিনা।', 'The brain is the body\'s chief commander. The five sense organs (eyes, ears, nose, tongue and skin) receive stimuli and nerves send them to the brain. Parts of the eye: cornea, iris, pupil, lens and retina.', 'learn/1', 'মডেল বা চার্টের সাহায্যে চোখের বিভিন্ন অংশ চিনে নাও।', 'Use a model or chart to identify the parts of the eye.'),
  BP('পাঠ ৪–৫', 'কান', 'The ear', 'কানের তিন অংশ: বহিঃকর্ণ (কর্ণছত্র, কর্ণকুহর, কানের পর্দা), মধ্যকর্ণ ও অন্তঃকর্ণ। কান শুনতে আর দেহের ভারসাম্য রাখতে সাহায্য করে।', 'The ear has three parts: the outer ear (pinna, ear canal, eardrum), the middle ear and the inner ear. Ears help us hear and keep our balance.', 'learn/2'),
  BP('পাঠ ৬', 'জিহ্বা', 'The tongue', 'জিহ্বার ওপরের স্বাদকোরক দিয়ে আমরা মিষ্টি, টক, নোনতা আর তেতো স্বাদ বুঝি। জিহ্বা খাবার নাড়াচাড়া করতে ও কথা বলতেও সাহায্য করে।', 'Taste buds on the tongue let us sense sweet, sour, salty and bitter. The tongue also helps us move food and speak.', 'learn/1', 'মডেল বা চার্টের সাহায্যে জিহ্বার বিভিন্ন অংশ চিনে নাও।', 'Use a model or chart to identify the parts of the tongue.'),
  BP('পাঠ ৭', 'নাক', 'The nose', 'নাক দিয়ে আমরা শ্বাস নিই ও গন্ধ পাই। এর দুই অংশ: নাসারন্ধ্র আর নাসাপথ। নাসাপথের লোম ও শ্লেষ্মা বাতাসের ধুলাবালি আটকায়।', 'We breathe and smell through the nose. It has two parts: the nostrils and the nasal passage. Hairs and mucus in the passage trap dust from the air.', 'learn/1'),
  BP('পাঠ ৮', 'ত্বক ও ত্বকের যত্ন', 'The skin and skin care', 'ত্বক দেহের আবরণ; এর দুই স্তর: বাইরের ত্বক ও অন্তঃত্বক। ত্বক দিয়ে গরম-ঠান্ডা, ব্যথা ও স্পর্শ বুঝি। নিয়মিত গোসল, পরিষ্কার কাপড় আর পরিচ্ছন্নতা ত্বক সুস্থ রাখে।', 'Skin covers the body and has two layers: the epidermis and the dermis. Through skin we feel heat, cold, pain and touch. Regular bathing, clean clothes and cleanliness keep skin healthy.', 'learn/1', 'মডেল বা চার্ট দেখে ত্বকের গঠন আঁকো।', 'Look at a model or chart and draw the structure of the skin.'),
  BQ(),
];
BOOKPARTS['6-science-7'] = [
  BP('পাঠ ১–৩', 'পদার্থের ধর্ম ও শ্রেণিবিভাগ', 'Properties and classes of matter', 'যার ভর আছে ও যা জায়গা দখল করে, তা-ই পদার্থ। পদার্থের তিন অবস্থা: কঠিন (আকার ও আয়তন নির্দিষ্ট), তরল (আয়তন নির্দিষ্ট, আকার নয়) আর গ্যাস (কোনোটিই নির্দিষ্ট নয়)।', 'Matter is anything that has mass and takes up space. It has three states: solid (fixed shape and volume), liquid (fixed volume, no fixed shape) and gas (neither).', 'learn/1', 'বাড়ি ও স্কুল থেকে কিছু জিনিস সংগ্রহ করে কোনটি কঠিন, তরল বা গ্যাস, তালিকা করো।', 'Collect some things from home and school and list which are solids, liquids or gases.'),
  BP('পাঠ ৪–৬', 'ধাতু ও অধাতুর ধর্ম', 'Properties of metals and non-metals', 'ধাতু চকচকে, পিটিয়ে পাত বা টেনে তার করা যায়, আঘাতে ঝনঝন শব্দ করে আর তাপ ভালো পরিবহন করে (লোহা, তামা, অ্যালুমিনিয়াম)। অধাতু সাধারণত এসব পারে না (কয়লা, সালফার)।', 'Metals are shiny, can be beaten into sheets or drawn into wires, ring when struck and conduct heat well (iron, copper, aluminium). Non-metals usually cannot (charcoal, sulphur).', 'learn/1', 'তামার তারের এক মাথা গরম করে দেখো তাপ কত তাড়াতাড়ি অন্য মাথায় পৌঁছায়।', 'Heat one end of a copper wire and see how quickly the heat reaches the other end.'),
  BP('পাঠ ৭–৮', 'ধাতু ও অধাতুর তড়িৎ পরিবাহিতা', 'Electrical conductivity', 'ধাতুর ভেতর দিয়ে বিদ্যুৎ সহজে চলে, তাই তার বানাতে তামা ব্যবহার হয়। প্লাস্টিক, রাবার, কাঠ বিদ্যুৎ পরিবহন করে না; এগুলো অপরিবাহী, তাই তারের ওপরে প্লাস্টিকের আবরণ দেওয়া হয়।', 'Electricity flows easily through metals, which is why wires are made of copper. Plastic, rubber and wood do not conduct electricity; they are insulators, so wires are coated in plastic.', 'learn/1'),
  BP('পাঠ ৯–১০', 'গলনাঙ্ক ও স্ফুটনাঙ্ক', 'Melting point and boiling point', 'যে তাপমাত্রায় কঠিন গলে তরল হয়, তা গলনাঙ্ক (বরফের ০°C); যে তাপমাত্রায় তরল ফুটে বাষ্প হয়, তা স্ফুটনাঙ্ক (পানির ১০০°C)। তাপ দিলে বা সরালে পদার্থের অবস্থা বদলায়।', 'The temperature at which a solid melts is its melting point (ice: 0°C); the temperature at which a liquid boils is its boiling point (water: 100°C). Adding or removing heat changes the state of matter.', 'learn/2', 'থার্মোমিটার দিয়ে পানির স্ফুটনাঙ্ক মাপো (শিক্ষকের উপস্থিতিতে, সাবধানে)।', 'Measure the boiling point of water with a thermometer (carefully, with your teacher present).'),
  BP('', 'ভৌত ও রাসায়নিক পরিবর্তন', 'Physical and chemical change', 'মোম গলা বা পানি জমে বরফ হওয়া ভৌত পরিবর্তন: নতুন পদার্থ হয় না। কাঠ পোড়া, লোহায় মরিচা বা রান্না রাসায়নিক পরিবর্তন: নতুন পদার্থ তৈরি হয়।', 'Wax melting or water freezing is a physical change: no new substance forms. Burning wood, rusting iron or cooking is a chemical change: a new substance forms.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-8'] = [
  BP('পাঠ ১–২', 'মিশ্রণ ও দ্রবণ', 'Mixtures and solutions', 'দুই বা ততোধিক পদার্থ যেকোনো অনুপাতে মিশলে মিশ্রণ হয়, আর প্রতিটি উপাদান নিজের ধর্ম ধরে রাখে। সব জায়গায় সমানভাবে মেশা মিশ্রণ সমসত্ত্ব (চিনির শরবত); অসমানভাবে মেশা মিশ্রণ অসমসত্ত্ব (বালি-পানি)।', 'Two or more substances mixed in any proportion make a mixture, and each part keeps its own properties. An evenly blended mixture is homogeneous (sugar water); an uneven one is heterogeneous (sand and water).', 'learn/1', 'পানিতে চিনি আর পানিতে বালি মিশিয়ে দুটির পার্থক্য দেখো।', 'Mix sugar in water and sand in water and compare the two.'),
  BP('পাঠ ৩–৪', 'দ্রব ও দ্রাবক', 'Solute and solvent', 'দ্রবণে যে পদার্থ গোলে তা দ্রব (চিনি, লবণ), আর যাতে গোলে তা দ্রাবক (পানি)। বেশি দ্রব থাকলে ঘন দ্রবণ, কম থাকলে লঘু দ্রবণ।', 'In a solution, the substance that dissolves is the solute (sugar, salt) and the one it dissolves in is the solvent (water). Much solute makes a concentrated solution; little makes a dilute one.', 'learn/1', 'একই পরিমাণ পানিতে আলাদা পরিমাণ চিনি গুলে ঘন ও লঘু দ্রবণ বানাও এবং স্বাদে পার্থক্য বোঝো।', 'Dissolve different amounts of sugar in the same amount of water to make concentrated and dilute solutions, and taste the difference.'),
  BP('পাঠ ৫–৭', 'সম্পৃক্ত ও অসম্পৃক্ত দ্রবণ', 'Saturated and unsaturated solutions', 'নির্দিষ্ট তাপমাত্রায় দ্রাবক যতটুকু দ্রব গলাতে পারে, ততটুকু গোলানো থাকলে দ্রবণটি সম্পৃক্ত; আরও গলানো গেলে অসম্পৃক্ত। তাপমাত্রা বাড়লে সাধারণত বেশি দ্রব গলে।', 'A solution holding as much solute as it can at that temperature is saturated; if more can dissolve, it is unsaturated. Usually more solute dissolves when the temperature rises.', 'learn/1', 'পানিতে লবণ গুলতে থাকো যতক্ষণ না আর গলে; তারপর পানি একটু গরম করে দেখো।', 'Keep dissolving salt in water until no more dissolves; then warm the water slightly and see what happens.'),
  BP('পাঠ ৮–৯', 'সার্বজনীন দ্রাবক', 'The universal solvent', 'পানি অসংখ্য পদার্থ গলাতে পারে, তাই একে সার্বজনীন দ্রাবক বলে। রান্না, পরিষ্কার করা, এমনকি আমাদের দেহে খাবার ও খনিজ বহন করা: সবখানে পানি দ্রাবকের কাজ করে।', 'Water can dissolve a huge number of substances, so it is called the universal solvent. It works as a solvent in cooking, cleaning, and even carrying food and minerals in our bodies.', 'learn/1'),
  BP('পাঠ ১০–১২', 'লবণাক্ত পানি থেকে লবণের দানা', 'Salt crystals from salty water', 'অপরিষ্কার লবণ পানিতে গুলে ছাঁকলে ময়লা আলাদা হয়; তারপর বাষ্পীভবনে পানি উড়ে গেলে বিশুদ্ধ লবণের দানা থাকে। পাতন করে লোনা পানি থেকে বিশুদ্ধ পানিও পাওয়া যায়।', 'Dissolving impure salt in water and filtering it removes the dirt; then evaporating the water leaves pure salt crystals. Distillation can also give pure water from salty water.', 'learn/2', 'অপরিষ্কার লবণ পানিতে গুলে ফিল্টার কাগজে ছাঁকো, তারপর শিক্ষকের সাহায্যে গরম করে লবণের দানা বানাও।', 'Dissolve impure salt in water, filter it through filter paper, then with your teacher\'s help heat it to get salt crystals.'),
  BP('', 'মিশ্রণ আলাদা করার কৌশল', 'Separating mixtures', 'উপাদানগুলোর ধর্মের পার্থক্য দেখে কৌশল বাছতে হয়: থিতানো, ছাঁকা, বাষ্পীভবন, পাতন, আর লোহা আলাদা করতে চুম্বক।', 'Choose the method by the difference in the parts\' properties: settling, filtering, evaporation, distillation, and a magnet to remove iron.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-9'] = [
  BP('পাঠ ১–২', 'আলো কীভাবে চলে', 'How light travels', 'আলো সবসময় সরলরেখায় চলে। তাই একই সারিতে রাখা ছিদ্রওয়ালা কাগজ দিয়ে আলো দেখা যায়, কিন্তু একটি সরালেই আর দেখা যায় না। আলোর পথে অস্বচ্ছ বস্তু থাকলে পেছনে ছায়া পড়ে।', 'Light always travels in straight lines. That is why you can see a light through holes in cards lined up in a row, but not when one card is moved. An opaque object in its path casts a shadow behind it.', 'learn/1', 'একই মাপের তিনটি কাগজে একই জায়গায় ছিদ্র করে সারিতে রাখো এবং মোমবাতির আলো দেখো; তারপর একটি কাগজ সরিয়ে দেখো।', 'Make holes in the same place in three equal cards, line them up and look at a candle; then move one card and look again.'),
  BP('পাঠ ৩', 'আমরা কীভাবে দেখি', 'How we see', 'কোনো বস্তু থেকে আলো এসে চোখে পড়লে আমরা বস্তুটি দেখি। যে বস্তু নিজে আলো দেয় তা আলোর উৎস (সূর্য, মোমবাতি); বাকি বস্তু আলো ফিরিয়ে দেয় বলেই দেখা যায়।', 'We see an object when light from it reaches our eyes. Things that give out their own light are light sources (the Sun, a candle); other objects are seen because they send light back to us.', 'learn/1'),
  BP('পাঠ ৪–৫', 'আলোর প্রতিফলন ও শোষণ', 'Reflection and absorption of light', 'মসৃণ ও উজ্জ্বল তল আলো বেশি ফিরিয়ে দেয় (প্রতিফলন); কালো ও অমসৃণ তল আলো বেশি শুষে নেয় (শোষণ)। তাই রোদে কালো জামা বেশি গরম হয়।', 'Smooth, shiny surfaces send back most light (reflection); dark, rough surfaces take in most light (absorption). That is why dark clothes get hotter in the sun.', 'learn/2'),
  BP('পাঠ ৬–৭', 'দর্পণে আলোর প্রতিফলনের সূত্র', 'Laws of reflection by a mirror', 'দর্পণে আলো যে কোণে পড়ে, ঠিক সেই কোণেই ফিরে যায়: আপতন কোণ = প্রতিফলন কোণ।', 'Light leaves a mirror at the same angle at which it hits it: the angle of incidence equals the angle of reflection.', 'learn/2', 'টর্চের আলো আয়নায় ফেলে দেখো, আলো কোন দিকে ফিরে যায়; কোণ দুটি মেপে তুলনা করো।', 'Shine a torch on a mirror, see where the light goes, then measure and compare the two angles.'),
  BP('পাঠ ৮', 'দর্পণে প্রতিবিম্ব গঠন', 'Images in a mirror', 'সমতল দর্পণে প্রতিবিম্ব দর্পণের পেছনে ঠিক ততটা দূরে মনে হয়, যতটা দূরে বস্তুটি সামনে আছে। প্রতিবিম্বের আকার বস্তুর সমান, তবে ডান-বাম উল্টে যায়।', 'In a plane mirror the image seems to be as far behind the mirror as the object is in front of it. The image is the same size, but left and right are swapped.', 'learn/2'),
  BP('পাঠ ৯–১০', 'কয়েকটি আলোকীয় ঘটনা', 'Some effects of light', 'আলো পানি থেকে বাতাসে বা বাতাস থেকে পানিতে গেলে দিক বদলায় (প্রতিসরণ), তাই পানিতে ডোবানো লাঠি বাঁকা দেখায়। বৃষ্টির ফোঁটায় আলোর প্রতিসরণে রংধনু তৈরি হয়।', 'Light changes direction going between water and air (refraction), so a stick in water looks bent. Refraction of sunlight in raindrops makes a rainbow.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-10'] = [
  BP('পাঠ ১', 'স্থিতি ও গতি', 'Rest and motion', 'সময়ের সঙ্গে চারপাশের তুলনায় কোনো বস্তুর অবস্থান না বদলালে তা স্থির, বদলালে গতিশীল।', 'If an object\'s position does not change with time compared with its surroundings, it is at rest; if it changes, it is in motion.', 'learn/1', 'হাতে একটি কলম ধরে রাখো, তারপর নাড়াও; দুই অবস্থায় টেবিলের তুলনায় কলমের অবস্থান বদলায় কি না দেখো।', 'Hold a pen still, then move it; check whether its position changes compared with the table.'),
  BP('পাঠ ২', 'স্থিতি ও গতি আপেক্ষিক', 'Rest and motion are relative', 'চলন্ত বাসের যাত্রী বাসের সাপেক্ষে স্থির, কিন্তু রাস্তার মানুষের সাপেক্ষে গতিশীল। কার সাপেক্ষে দেখছি, তার ওপর স্থিতি বা গতি নির্ভর করে।', 'A passenger in a moving bus is at rest compared with the bus but moving compared with people on the road. Whether something is at rest or moving depends on what we compare it with.', 'learn/1'),
  BP('পাঠ ৩–৪', 'গতির প্রকারভেদ: সরল গতি', 'Kinds of motion: straight-line motion', 'সোজা পথে চলা গতি সরল গতি, যেমন সোজা রাস্তায় গাড়ি বা উঁচু থেকে পড়া ইট।', 'Motion along a straight path is linear motion, like a car on a straight road or a brick falling from a height.', 'learn/1'),
  BP('পাঠ ৫', 'ঘূর্ণন গতি', 'Rotational motion', 'কোনো বস্তু একটি অক্ষের চারদিকে ঘুরলে তা ঘূর্ণন গতি, যেমন পাখা, নাগরদোলা বা লাটিম।', 'When an object turns around an axis it is rotating, like a fan, a Ferris wheel or a spinning top.', 'learn/1'),
  BP('পাঠ ৬', 'চলন-ঘূর্ণন বা জটিল গতি', 'Combined motion', 'একসাথে সামনে চলা আর ঘোরা হলে জটিল গতি, যেমন সাইকেলের চাকা।', 'Moving forward and turning at the same time is combined motion, like a bicycle wheel.', 'learn/1'),
  BP('পাঠ ৭–৮', 'পর্যাবৃত্ত ও স্পন্দন গতি', 'Periodic and oscillating motion', 'নির্দিষ্ট সময় পরপর একই পথে ফিরে এলে পর্যাবৃত্ত গতি (ঘড়ির কাঁটা)। একটি বিন্দুর দুই পাশে এদিক-ওদিক দুললে স্পন্দন গতি (দোলক, দোলনা)।', 'Repeating the same path in equal times is periodic motion (clock hands). Swinging back and forth about a point is oscillating motion (a pendulum, a swing).', 'learn/1'),
  BP('পাঠ ৯', 'দূরত্ব ও সরণ', 'Distance and displacement', 'বস্তু মোট যতটা পথ চলে তা দূরত্ব; শুরু থেকে শেষ বিন্দুর সোজা দূরত্ব, নির্দিষ্ট দিকে, তা সরণ।', 'The total path an object travels is distance; the straight-line gap from start to finish, in a given direction, is displacement.', 'learn/2', 'শ্রেণিকক্ষের এক প্রান্ত থেকে হেঁটে অন্য প্রান্তে গিয়ে আবার ফিরে এসো; মোট দূরত্ব আর সরণ কত হলো?', 'Walk from one end of the classroom to the other and back; what are the total distance and the displacement?'),
  BP('পাঠ ১০', 'দ্রুতি ও বেগ', 'Speed and velocity', 'দ্রুতি = দূরত্ব ÷ সময়, একক মিটার/সেকেন্ড। নির্দিষ্ট দিকে দ্রুতিকে বেগ বলে।', 'Speed = distance ÷ time, in metres per second. Speed in a particular direction is velocity.', 'learn/2'),
  BP('পাঠ ১১', 'ত্বরণ', 'Acceleration', 'সময়ের সঙ্গে বেগ বাড়লে ত্বরণ হয়, যেমন স্টেশন ছেড়ে ট্রেনের গতি বাড়া।', 'When velocity increases with time there is acceleration, like a train speeding up as it leaves a station.', 'learn/2'),
  BP('পাঠ ১২', 'অতিরিক্ত গতি ও জীবন', 'Too much speed and safety', 'অতিরিক্ত গতিতে গাড়ি চালালে দুর্ঘটনা ঘটে, জীবন ঝুঁকিতে পড়ে। ট্রাফিক আইন মানা আর নিরাপদ গতিতে চলা জরুরি।', 'Driving too fast causes accidents and puts lives at risk. Obeying traffic rules and moving at a safe speed matters.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-11'] = [
  BP('পাঠ ১–২', 'বল কী?', 'What is force?', 'বল হলো ধাক্কা বা টান। বল বস্তুকে চলতে শুরু করায় বা থামায়, দ্রুতি ও দিক বদলায়, আর আকার বদলাতে পারে। মহাকর্ষ সবকিছুকে নিচে টানে; ঘর্ষণ চলায় বাধা দেয়।', 'Force is a push or a pull. It can start or stop motion, change speed or direction, and change shape. Gravity pulls everything down; friction resists motion.', 'learn/1'),
  BP('পাঠ ৩', 'সরল যন্ত্র', 'Simple machines', 'যে যন্ত্র কম বল প্রয়োগে বেশি কাজ করতে বা কাজ সহজ করতে সাহায্য করে, তা সরল যন্ত্র: লিভার, কপিকল, আনত তল, চাকা ও অক্ষদণ্ড, স্ক্রু ও কীলক।', 'A simple machine helps us do work with less force or more easily: the lever, pulley, inclined plane, wheel and axle, screw and wedge.', 'learn/2'),
  BP('পাঠ ৪', 'লিভার', 'The lever', 'লিভার একটি দণ্ড, যা একটি নির্দিষ্ট বিন্দু (আলম্ব) ঘিরে ঘোরে। আলম্ব থেকে যত দূরে বল দেওয়া হয়, ভারী বস্তু তুলতে তত কম বল লাগে।', 'A lever is a bar that turns around a fixed point (the fulcrum). The farther from the fulcrum you push, the less force you need to lift a heavy load.', 'learn/2'),
  BP('পাঠ ৫–৭', 'লিভারের শ্রেণিবিভাগ ও হাতুড়ি', 'Classes of levers; the hammer', 'আলম্ব, ভার আর বলের অবস্থান অনুযায়ী লিভার তিন শ্রেণির: কাঁচি ও ঢেঁকি (আলম্ব মাঝে), যাঁতি বা হাতগাড়ি (ভার মাঝে), চিমটা (বল মাঝে)। হাতুড়ি দিয়ে পেরেক তোলাও লিভারের কাজ।', 'By where the fulcrum, load and effort sit, levers are of three classes: scissors (fulcrum in the middle), a nutcracker or wheelbarrow (load in the middle), tongs (effort in the middle). Pulling a nail with a hammer is lever work too.', 'learn/2'),
  BP('পাঠ ৮–৯', 'আনত তল ও কপিকল', 'Inclined plane and pulley', 'ঢালু তক্তায় ঠেলে ভারী জিনিস ওপরে তোলা সহজ: আনত তল। কপিকলে দড়ি নিচে টেনে কুয়া থেকে পানি বা ভারী বস্তু ওপরে তোলা যায়।', 'Pushing a heavy load up a sloping plank is easier: an inclined plane. With a pulley, pulling the rope down lifts water or heavy loads up.', 'learn/2'),
  BP('পাঠ ১০–১১', 'চাকা ও অক্ষদণ্ড', 'Wheel and axle', 'বড় চাকা আর তার সঙ্গে লাগানো সরু দণ্ড একসাথে ঘোরে; চাকা ঘোরালে দণ্ডে বেশি বল পাওয়া যায়। যেমন: স্ক্রু ড্রাইভার, গাড়ির স্টিয়ারিং।', 'A large wheel and a thin rod turn together; turning the wheel gives a bigger force on the rod. Examples: a screwdriver, a car\'s steering wheel.', 'learn/2'),
  BP('পাঠ ১২', 'মানবদেহ ও সরল যন্ত্র', 'The human body and simple machines', 'আমাদের হাত, পা আর চোয়াল লিভারের মতো কাজ করে: হাড় দণ্ড, অস্থিসন্ধি আলম্ব, আর পেশি বল দেয়।', 'Our arms, legs and jaw work like levers: bones are the bars, joints are the fulcrums, and muscles provide the force.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-12'] = [
  BP('পাঠ ১–২', 'মহাবিশ্ব ও পৃথিবীর উৎপত্তি', 'Origin of the universe and the Earth', 'বিজ্ঞানীদের ধারণা, মহাবিশ্বের শুরু এক মহাবিস্ফোরণে। পরে প্রায় ৪৬০ কোটি বছর আগে গ্যাস আর ধূলির মেঘ থেকে সূর্য ও গ্রহগুলো তৈরি হয়।', 'Scientists think the universe began with a Big Bang. Later, about 4.6 billion years ago, the Sun and planets formed from a cloud of gas and dust.', 'learn/1'),
  BP('পাঠ ৩–৪', 'সূর্য, পৃথিবী ও চাঁদের পরিচয়', 'The Sun, the Earth and the Moon', 'সূর্য একটি নক্ষত্র, আলো ও তাপের উৎস। পৃথিবী সূর্যের তৃতীয় গ্রহ, নিজ অক্ষে ঘোরে (দিন-রাত) আর সূর্যকে ঘিরে ঘোরে (বছর)। চাঁদ পৃথিবীর উপগ্রহ, সূর্যের আলো প্রতিফলিত করে।', 'The Sun is a star, the source of light and heat. Earth is the third planet; it spins on its axis (day and night) and travels around the Sun (a year). The Moon is Earth\'s satellite and reflects sunlight.', 'learn/1'),
  BP('পাঠ ৫', 'আমাদের আবাসভূমি পৃথিবীর গঠন', 'How our Earth formed', 'শুরুতে পৃথিবী ছিল জ্বলন্ত গলিত গোলা। ধীরে ধীরে বাইরেটা ঠান্ডা হয়ে কঠিন ভূত্বক হয়, বাষ্প ঘনীভূত হয়ে সাগর তৈরি হয়, পরে প্রাণের সৃষ্টি হয়।', 'Earth was once a burning molten ball. Slowly the outside cooled into a solid crust, vapour condensed into oceans, and later life appeared.', 'learn/1'),
  BP('পাঠ ৬', 'ভূপৃষ্ঠ', 'The Earth\'s surface', 'ভূপৃষ্ঠের প্রায় তিন-চতুর্থাংশ পানি আর এক-চতুর্থাংশ স্থল। স্থলভাগে আছে পাহাড়-পর্বত, মালভূমি আর সমভূমি।', 'About three quarters of the Earth\'s surface is water and one quarter is land. The land has mountains, plateaus and plains.', 'learn/2'),
  BP('পাঠ ৭', 'পৃথিবীর অভ্যন্তরীণ গঠন', 'Inside the Earth', 'পৃথিবীর তিন স্তর: ওপরে পাতলা কঠিন ভূত্বক, তার নিচে পুরু গরম গুরুমণ্ডল, আর মাঝে লোহা-নিকেলের কেন্দ্রমণ্ডল। গভীরে গেলে তাপ ও চাপ বাড়ে।', 'The Earth has three layers: the thin solid crust on top, the thick hot mantle below, and the iron-nickel core in the middle. Heat and pressure rise with depth.', 'learn/2'),
  BP('পাঠ ৮', 'প্লেট টেকটোনিক, আগ্নেয়গিরি ও ভূমিকম্প', 'Plates, volcanoes and earthquakes', 'ভূত্বক কয়েকটি বড় প্লেটে ভাগ করা, যেগুলো ধীরে নড়ে। প্লেটের ধাক্কায় ভূমিকম্প হয়; ফাটল দিয়ে গলিত ম্যাগমা বেরিয়ে আগ্নেয়গিরি তৈরি হয়।', 'The crust is split into large plates that move slowly. Plates pushing on each other cause earthquakes; molten magma escaping through cracks forms volcanoes.', 'learn/2'),
  BP('পাঠ ৯–১০', 'ভূত্বক ও মাটি', 'The crust and soil', 'রোদ, বৃষ্টি, বাতাস আর জীবের প্রভাবে শিলা ক্ষয়ে মাটি তৈরি হয়। মাটি বেলে, এঁটেল ও দোআঁশ; দোআঁশ মাটি চাষের জন্য সবচেয়ে ভালো।', 'Sun, rain, wind and living things wear rock down into soil. Soil can be sandy, clay or loam; loam is best for farming.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-13'] = [
  BP('পাঠ ১', 'খাদ্য ও পুষ্টি', 'Food and nutrition', 'যা খেলে দেহ শক্তি পায়, বড় হয়, ক্ষয়পূরণ হয় আর রোগ প্রতিরোধ করতে পারে, তা-ই খাদ্য। খাবার থেকে দেহের এসব উপকার পাওয়ার প্রক্রিয়াই পুষ্টি।', 'Food is what gives the body energy, growth, repair and protection from illness. Getting these benefits from food is nutrition.', 'learn/1'),
  BP('পাঠ ২', 'খাদ্যের প্রকারভেদ ও শর্করা', 'Kinds of food; carbohydrates', 'খাদ্যের ছয় উপাদান: শর্করা, আমিষ, স্নেহ, ভিটামিন, খনিজ লবণ ও পানি। ভাত, রুটি, আলুর শর্করা দেহে শক্তি জোগায়।', 'The six nutrients are carbohydrates, proteins, fats, vitamins, minerals and water. Carbohydrates in rice, bread and potatoes give the body energy.', 'learn/1'),
  BP('পাঠ ৩', 'আমিষ', 'Protein', 'মাছ, মাংস, ডিম, দুধ আর ডালে আমিষ থাকে। আমিষ দেহ গঠন ও ক্ষয়পূরণ করে; শিশুদের বৃদ্ধির জন্য বিশেষ জরুরি।', 'Fish, meat, eggs, milk and lentils contain protein. Protein builds and repairs the body and is especially important for children\'s growth.', 'learn/1'),
  BP('পাঠ ৪–৫', 'স্নেহ বা তেল ও ক্যালরি', 'Fats, oils and calories', 'তেল, ঘি, মাখন ও বাদামে স্নেহ থাকে; এটি শক্তি ও তাপ দেয়। খাবারের শক্তি মাপা হয় ক্যালরিতে; বেশি স্নেহ খেলে ওজন বাড়ে।', 'Oil, ghee, butter and nuts contain fat, which gives energy and warmth. Food energy is measured in calories; too much fat leads to weight gain.', 'learn/2'),
  BP('পাঠ ৬', 'ভিটামিন', 'Vitamins', 'শাকসবজি ও ফলের ভিটামিন রোগ প্রতিরোধ করে। ভিটামিন A-র অভাবে রাতকানা, C-র অভাবে স্কার্ভি, D-র অভাবে রিকেটস হয়।', 'Vitamins in vegetables and fruit protect against illness. Lack of vitamin A causes night blindness, of C scurvy, and of D rickets.', 'learn/1'),
  BP('পাঠ ৭', 'খনিজ লবণ ও পানি', 'Minerals and water', 'ক্যালসিয়াম হাড় ও দাঁত মজবুত করে, লৌহ রক্ত তৈরিতে লাগে, আয়োডিনের অভাবে গলগণ্ড হয়। পানি দেহের প্রায় সব কাজে লাগে; প্রতিদিন যথেষ্ট নিরাপদ পানি পান করতে হয়।', 'Calcium strengthens bones and teeth, iron is needed for blood, and a lack of iodine causes goitre. Water is needed for almost every process in the body; drink enough safe water every day.', 'learn/1'),
  BP('পাঠ ৮', 'সুষম ও অসুষম খাদ্য', 'Balanced and unbalanced diets', 'সব উপাদান সঠিক অনুপাতে থাকলে সুষম খাদ্য। শুধু চিপস বা কোমল পানীয়ের মতো খাবারে অসুষম খাদ্য হয়, যা অপুষ্টি ও রোগের কারণ।', 'A balanced diet has all nutrients in the right proportions. Eating only things like crisps or soft drinks makes an unbalanced diet, which leads to malnutrition and illness.', 'learn/2'),
  BQ(),
];
BOOKPARTS['6-science-14'] = [
  BP('পাঠ ১', 'প্রাকৃতিক পরিবেশ', 'The natural environment', 'আমাদের চারপাশের সবকিছু, জীব ও জড়, মিলে পরিবেশ। গাছপালা, নদী, মাটি, বাতাস আর প্রাণী নিয়ে প্রাকৃতিক পরিবেশ।', 'Everything around us, living and non-living, makes up the environment. Plants, rivers, soil, air and animals form the natural environment.', 'learn/1'),
  BP('পাঠ ২', 'পরিবেশের উপাদান', 'Parts of the environment', 'পরিবেশের দুই ধরনের উপাদান: জীব উপাদান (উদ্ভিদ, প্রাণী, অণুজীব) আর জড় উপাদান (পানি, বাতাস, মাটি, আলো, তাপ)।', 'The environment has two kinds of parts: living (plants, animals, microbes) and non-living (water, air, soil, light, heat).', 'learn/1'),
  BP('পাঠ ৩–৪', 'জড় ও জীব উপাদান', 'Non-living and living parts', 'জীব উপাদান তিন রকম: উৎপাদক (সবুজ উদ্ভিদ), খাদক (প্রাণী) আর বিয়োজক (ব্যাকটেরিয়া, ছত্রাক), যারা মৃত দেহ পচিয়ে মাটিতে ফিরিয়ে দেয়।', 'Living parts are of three kinds: producers (green plants), consumers (animals) and decomposers (bacteria, fungi), which break down dead bodies and return them to the soil.', 'learn/1', 'শিক্ষকের সাহায্যে দল গঠন করো এবং বিদ্যালয়ের চারপাশ থেকে জীব ও জড় উপাদানের তালিকা করো।', 'Form groups with your teacher and list the living and non-living parts around your school.'),
  BP('পাঠ ৫–৬', 'পরিবেশের ভারসাম্য', 'Balance in the environment', 'খাদ্যশৃঙ্খলে উৎপাদক থেকে খাদকে শক্তি যায় (ঘাস → ফড়িং → ব্যাঙ → সাপ)। একটি কড়ি নষ্ট হলে পুরো শৃঙ্খলে প্রভাব পড়ে, পরিবেশের ভারসাম্য নষ্ট হয়।', 'In a food chain energy passes from producers to consumers (grass → grasshopper → frog → snake). Losing one link affects the whole chain and upsets the balance of the environment.', 'learn/1'),
  BP('পাঠ ৭–৮', 'পরিবেশের উপাদানের আন্তঃসম্পর্ক ও দূষণ', 'How the parts connect; pollution', 'পরিবেশের উপাদানগুলো একে অপরের ওপর নির্ভরশীল। কলকারখানার ধোঁয়া, পলিথিন, রাসায়নিক আর উচ্চ শব্দে বায়ু, পানি, মাটি ও শব্দদূষণ হয়।', 'The parts of the environment depend on one another. Factory smoke, polythene, chemicals and loud noise cause air, water, soil and noise pollution.', 'learn/2'),
  BP('পাঠ ৯–১০', 'পরিবেশ রক্ষার উপায়', 'Ways to protect the environment', 'গাছ লাগানো, পলিথিনের বদলে কাপড়ের ব্যাগ, ময়লা নির্দিষ্ট জায়গায় ফেলা, আর কম ব্যবহার, পুনর্ব্যবহার ও পুনঃপ্রক্রিয়াকরণ (৩R) পরিবেশ রক্ষা করে।', 'Planting trees, using cloth bags instead of polythene, putting rubbish in the right place, and the three Rs (reduce, reuse, recycle) protect the environment.', 'learn/2', 'শিক্ষকের সাহায্যে দল গঠন করে কাছের একটি দূষিত এলাকা দেখো এবং দূষণের কারণ ও প্রতিকারের উপায় লেখো।', 'Form groups with your teacher, visit a polluted area nearby and write down the causes and remedies.'),
  BQ(),
];

// Chapter pages built one textbook part at a time (porashona-style, plus a video clip and a quick check on each page).
// For each part, in the same order as BOOKPARTS: the film and its scenes [first, last] that show it, and 2 quick
// questions (the first option is the right one; the page shuffles them). Written for Aalonova, not copied from the book.
window.PARTX = window.PARTX || {};
var PQ = (qb, qe, ob, oe, eb, ee) => ({ q: T(qb, qe), o: ob.map((b, i) => T(b, oe[i])), e: T(eb, ee) });
PARTX['6-science-1'] = [
  { lec: '6-science-1-3', q: [
    PQ('বিজ্ঞান বলতে কী বোঝায়?', 'What is science?',
      ['পর্যবেক্ষণ ও পরীক্ষণ থেকে পাওয়া প্রকৃতি সম্পর্কে জ্ঞান', 'বইয়ে লেখা তথ্য মুখস্থ করা', 'শুধু গবেষণাগারে যন্ত্র চালানো', 'প্রমাণ ছাড়া যেকোনো কথা বলা'],
      ['Knowledge about nature from observation and experiment', 'Memorising facts written in books', 'Only using machines in a laboratory', 'Saying anything without proof'],
      'বিজ্ঞান হলো দেখে, পরীক্ষা করে আর যাচাই করে পাওয়া জ্ঞান; জানার এই পথটাও বিজ্ঞান।', 'Science is knowledge gained by observing, testing and checking; this way of finding out is science too.'),
    PQ('কোনটি বৈজ্ঞানিক মনোভাবের লক্ষণ?', 'Which shows a scientific attitude?',
      ['প্রমাণ পেলে নিজের ভুল মেনে নেওয়া', 'অন্যের মত একেবারে না শোনা', 'প্রমাণ ছাড়াই কথা বিশ্বাস করা', 'কখনো প্রশ্ন না করা'],
      ['Accepting your mistake when there is evidence', 'Never listening to others', 'Believing things without evidence', 'Never asking questions'],
      'যুক্তি দিয়ে ভাবা, অন্যের মত শোনা আর ভুল মেনে নেওয়াই বৈজ্ঞানিক মনোভাব।', 'Thinking logically, listening to others and admitting mistakes make a scientific attitude.')] },
  { lec: '6-science-1-3', q: [
    PQ('বৈজ্ঞানিক প্রক্রিয়ার প্রথম ধাপ কোনটি?', 'What is the first step of the scientific process?',
      ['প্রশ্ন বা সমস্যা নির্বাচন', 'ফল প্রকাশ', 'উপাত্ত বিশ্লেষণ', 'সিদ্ধান্ত নেওয়া'],
      ['Choosing a question or problem', 'Sharing the result', 'Analysing the data', 'Drawing a conclusion'],
      'তানিয়ার মতো সব বিজ্ঞানী শুরু করেন একটি প্রশ্ন দিয়ে।', 'Like Tania, every scientist begins with a question.'),
    PQ('পরীক্ষার আগে সম্ভাব্য উত্তরটি আন্দাজ করে লেখাকে কী বলে?', 'What do we call writing a likely answer before testing?',
      ['অনুমান বা অনুমিত সিদ্ধান্ত', 'পর্যবেক্ষণ', 'উপাত্ত', 'সিদ্ধান্ত'],
      ['A hypothesis', 'Observation', 'Data', 'Conclusion'],
      '"গাছ হয়তো আলোর দিকে বাড়ে": তানিয়ার এই আন্দাজই অনুমান, পরীক্ষা করে যা যাচাই করা হয়।', '"Maybe plants grow towards light": Tania\'s guess is a hypothesis, which an experiment then tests.')] },
  { lec: '6-science-1-4', q: [
    PQ('তানিয়া একটি চারা আলোতে, আরেকটি অন্ধকারে রাখল। পরীক্ষায় কোন বিষয়টি বদলানো হলো?', 'Tania kept one seedling in light and one in the dark. What was changed in the experiment?',
      ['আলো', 'পানি', 'মাটি', 'টব'], ['Light', 'Water', 'Soil', 'Pot'],
      'পানি, মাটি আর টব একই ছিল; শুধু আলো আলাদা। তাই ফলের পার্থক্যের কারণ আলো।', 'Water, soil and pot stayed the same; only light differed. So light caused the difference.'),
    PQ('একটি ভালো পরীক্ষণে একবারে কয়টি বিষয় বদলানো উচিত?', 'In a fair experiment, how many things should change at a time?',
      ['একটি', 'দুটি', 'সব কটি', 'কোনোটিই না'], ['One', 'Two', 'All of them', 'None'],
      'একবারে একটি বিষয় বদলালে বোঝা যায় ফলটা ঠিক কিসের জন্য হলো।', 'Changing one thing at a time shows exactly what caused the result.')] },
  { lec: '6-science-1-5', q: [
    PQ('রাফি আর তার বাবা বিঘত দিয়ে একই টেবিল মেপে আলাদা মাপ পেল কেন?', 'Why did Rafi and his father get different measurements of the same table with hand spans?',
      ['সবার হাত সমান নয়', 'টেবিলটা বদলে গিয়েছিল', 'তারা ভুল টেবিল মেপেছিল', 'বিঘত খুব নিখুঁত একক'],
      ['Hands are not all the same size', 'The table had changed', 'They measured the wrong table', 'A hand span is a very exact unit'],
      'বিঘত মানুষভেদে আলাদা, তাই মাপও আলাদা হয়।', 'Hand spans differ from person to person, so the measurements differ too.'),
    PQ('সবাই যেন একই মাপ পায়, সে জন্য কী দরকার?', 'What do we need so that everyone gets the same measurement?',
      ['সবার জন্য একই মানের একক', 'আরও বড় হাত', 'আন্দাজে মাপা', 'বারবার বিঘত দিয়ে মাপা'],
      ['A unit that is the same for everyone', 'Bigger hands', 'Measuring by guessing', 'Measuring with hand spans again and again'],
      'মিটারের মতো একই একক ব্যবহার করায় রাফি আর বাবা দুজনেই ১.২ মিটার পেল।', 'Using the same unit, the metre, both Rafi and his father got 1.2 metres.')] },
  { lec: '6-science-1-5', q: [
    PQ('নিচের কোনটি মৌলিক রাশি?', 'Which of these is a fundamental quantity?',
      ['দৈর্ঘ্য', 'ক্ষেত্রফল', 'আয়তন', 'বেগ'], ['Length', 'Area', 'Volume', 'Velocity'],
      'দৈর্ঘ্য সাতটি মৌলিক রাশির একটি; বাকিগুলো দৈর্ঘ্য বা সময় মিলিয়ে তৈরি।', 'Length is one of the seven fundamental quantities; the others are built from length or time.'),
    PQ('ক্ষেত্রফলের একক বর্গমিটার কোন ধরনের একক?', 'What kind of unit is the square metre, the unit of area?',
      ['যৌগিক একক', 'মৌলিক একক', 'সময়ের একক', 'ভরের একক'], ['A derived unit', 'A fundamental unit', 'A unit of time', 'A unit of mass'],
      'বর্গমিটার = মিটার × মিটার; মৌলিক একক মিলিয়ে তৈরি বলে এটি যৌগিক।', 'Square metre = metre × metre; it is built from a fundamental unit, so it is derived.')] },
  { lec: '6-science-1-6', q: [
    PQ('১ কিলোগ্রাম সমান কত গ্রাম?', 'One kilogram equals how many grams?',
      ['১০০০ গ্রাম', '১০০ গ্রাম', '১০ গ্রাম', '১০০০০ গ্রাম'], ['1000 grams', '100 grams', '10 grams', '10000 grams'],
      '"কিলো" মানে হাজার, তাই ১ কিলোগ্রাম = ১০০০ গ্রাম।', '"Kilo" means a thousand, so 1 kilogram = 1000 grams.'),
    PQ('আন্তর্জাতিক (SI) পদ্ধতিতে সময়ের একক কী?', 'What is the SI unit of time?',
      ['সেকেন্ড', 'মিনিট', 'ঘণ্টা', 'দিন'], ['Second', 'Minute', 'Hour', 'Day'],
      'সময়ের SI একক সেকেন্ড; মিনিট ও ঘণ্টা সেকেন্ড থেকেই হিসাব করা হয়।', 'The SI unit of time is the second; minutes and hours are counted from it.')] },
  { lec: '6-science-1-6', q: [
    PQ('কোনো বস্তুর ভর মাপা হয় কী দিয়ে?', 'What do we use to measure mass?',
      ['নিক্তি বা দাঁড়িপাল্লা', 'স্কেল', 'থার্মোমিটার', 'ঘড়ি'], ['A balance', 'A ruler', 'A thermometer', 'A clock'],
      'দোকানি নিক্তি বা দাঁড়িপাল্লায় চাল মাপেন; স্কেলে দৈর্ঘ্য, ঘড়িতে সময় মাপা হয়।', 'A shopkeeper weighs rice on a balance; a ruler measures length and a clock measures time.'),
    PQ('স্কেলে মাপ পড়ার সময় চোখ কোথায় রাখবে?', 'Where should your eye be when reading a ruler?',
      ['দাগের ঠিক সোজাসুজি', 'বাঁ দিক থেকে কোনাকুনি', 'ডান দিক থেকে কোনাকুনি', 'স্কেলের অনেক উপরে'],
      ['Straight in line with the mark', 'At a slant from the left', 'At a slant from the right', 'High above the ruler'],
      'কোনাকুনি দেখলে মাপ ভুল আসে; চোখ দাগের সোজাসুজি রাখতে হয়।', 'Looking at a slant gives a wrong reading; keep your eye straight in line with the mark.')] },
  { lec: '6-science-1-7', q: [
    PQ('একটি টেবিলের দৈর্ঘ্য ২ মিটার, প্রস্থ ১ মিটার। এর ক্ষেত্রফল কত?', 'A table is 2 metres long and 1 metre wide. What is its area?',
      ['২ বর্গমিটার', '৩ বর্গমিটার', '২ মিটার', '৩ মিটার'], ['2 square metres', '3 square metres', '2 metres', '3 metres'],
      'ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ = ২ × ১ = ২ বর্গমিটার। যোগ নয়, গুণ।', 'Area = length × breadth = 2 × 1 = 2 square metres. Multiply, do not add.'),
    PQ('কোনটি ক্ষেত্রফলের একক?', 'Which is a unit of area?',
      ['বর্গসেন্টিমিটার', 'সেন্টিমিটার', 'ঘনসেন্টিমিটার', 'কিলোগ্রাম'], ['Square centimetre', 'Centimetre', 'Cubic centimetre', 'Kilogram'],
      'ক্ষেত্রফল একটি তল, তাই এর একক "বর্গ": বর্গসেন্টিমিটার বা বর্গমিটার।', 'Area is a surface, so its unit is "square": square centimetre or square metre.')] },
  { lec: '6-science-1-7', q: [
    PQ('একটি বাক্সের দৈর্ঘ্য ৩ সেমি, প্রস্থ ২ সেমি, উচ্চতা ২ সেমি। এর আয়তন কত?', 'A box is 3 cm long, 2 cm wide and 2 cm high. What is its volume?',
      ['১২ ঘনসেন্টিমিটার', '৭ ঘনসেন্টিমিটার', '১২ বর্গসেন্টিমিটার', '৬ ঘনসেন্টিমিটার'], ['12 cubic centimetres', '7 cubic centimetres', '12 square centimetres', '6 cubic centimetres'],
      'আয়তন = দৈর্ঘ্য × প্রস্থ × উচ্চতা = ৩ × ২ × ২ = ১২ ঘনসেন্টিমিটার।', 'Volume = length × breadth × height = 3 × 2 × 2 = 12 cubic centimetres.'),
    PQ('একটি পাথরের মতো অসমান বস্তুর আয়তন কীভাবে মাপা যায়?', 'How can we find the volume of an irregular object like a stone?',
      ['কিছুটা পানিভরা মাপচোঙে ডুবিয়ে পানি কতটা ওঠে তা দেখে', 'স্কেল দিয়ে দৈর্ঘ্য মেপে', 'নিক্তি বা দাঁড়িপাল্লায় ওজন করে', 'থার্মোমিটার দিয়ে'],
      ['By dipping it in a measuring cylinder partly filled with water and seeing how much the water rises', 'By measuring its length with a ruler', 'By weighing it on a balance', 'With a thermometer'],
      'বস্তুটি যতটা জায়গা নেয়, পানি ঠিক ততটা উপরে ওঠে; ওই বাড়তি পানিই বস্তুর আয়তন।', 'The water rises by exactly the space the object takes up; that extra volume is the object\'s volume.')] },
  { lec: '6-science-1-8', q: [
    PQ('তরলের আয়তন মাপতে কী ব্যবহার করা হয়?', 'What do we use to measure the volume of a liquid?',
      ['দাগ কাটা মাপচোঙ', 'স্কেল', 'নিক্তি বা দাঁড়িপাল্লা', 'ঘড়ি'], ['A marked measuring cylinder', 'A ruler', 'A balance', 'A clock'],
      'মাপচোঙের গায়ের দাগ দেখে লিটার বা মিলিলিটারে তরল মাপা হয়।', 'The marks on a measuring cylinder show liquid in litres or millilitres.'),
    PQ('আন্তর্জাতিক (SI) পদ্ধতিতে তাপমাত্রার একক কী?', 'What is the SI unit of temperature?',
      ['কেলভিন', 'সেলসিয়াস', 'মিটার', 'লিটার'], ['Kelvin', 'Celsius', 'Metre', 'Litre'],
      'SI একক কেলভিন; দৈনন্দিন জীবনে আমরা বেশি ব্যবহার করি ডিগ্রি সেলসিয়াস।', 'The SI unit is the kelvin; in daily life we mostly use degrees Celsius.')] },
];

// Arabic for chapter 1's part pages (titles, key points, activities, quick checks), merged into BOOKPARTS and PARTX.
var A3 = s => T('', '', s);
var AQ = (q, o, e) => [A3(q), o.map(A3), A3(e)];
window.PARTAR = window.PARTAR || {};
PARTAR['6-science-1'] = [
  { t: A3('مَا العِلْمُ؟'), s: A3('العِلْمُ مَعْرِفَةٌ عَنِ الطَّبِيعَةِ وَظَوَاهِرِهَا، نَحْصُلُ عَلَيْهَا بِالمُلَاحَظَةِ أَوِ التَّجْرِبَةِ، أَوْ تُؤَيِّدُهَا التَّجْرِبَةُ. وَطَرِيقَةُ الوُصُولِ إِلَى هَذِهِ المَعْرِفَةِ عِلْمٌ أَيْضًا. التَّفْكِيرُ بِالمَنْطِقِ، وَالاِسْتِمَاعُ إِلَى الآخَرِينَ، وَالاِعْتِرَافُ بِالخَطَإِ: هَذِهِ هِيَ الرُّوحُ العِلْمِيَّةُ.'), q: [
    AQ('مَاذَا نَعْنِي بِالعِلْمِ؟', ['مَعْرِفَةٌ عَنِ الطَّبِيعَةِ مِنَ المُلَاحَظَةِ وَالتَّجْرِبَةِ', 'حِفْظُ المَعْلُومَاتِ المَكْتُوبَةِ فِي الكُتُبِ', 'تَشْغِيلُ الأَجْهِزَةِ فِي المُخْتَبَرِ فَقَطْ', 'قَوْلُ أَيِّ شَيْءٍ بِلَا دَلِيلٍ'],
      'العِلْمُ مَعْرِفَةٌ نَصِلُ إِلَيْهَا بِالمُلَاحَظَةِ وَالاِخْتِبَارِ وَالتَّحَقُّقِ؛ وَطَرِيقَةُ الوُصُولِ هَذِهِ عِلْمٌ أَيْضًا.'),
    AQ('أَيُّ هَذِهِ يَدُلُّ عَلَى رُوحٍ عِلْمِيَّةٍ؟', ['الاِعْتِرَافُ بِالخَطَإِ عِنْدَ وُجُودِ دَلِيلٍ', 'عَدَمُ الاِسْتِمَاعِ إِلَى الآخَرِينَ أَبَدًا', 'تَصْدِيقُ الأَشْيَاءِ بِلَا دَلِيلٍ', 'عَدَمُ طَرْحِ الأَسْئِلَةِ أَبَدًا'],
      'التَّفْكِيرُ بِالمَنْطِقِ وَالاِسْتِمَاعُ إِلَى الآخَرِينَ وَالاِعْتِرَافُ بِالخَطَإِ هِيَ الرُّوحُ العِلْمِيَّةُ.')] },
  { t: A3('خُطُوَاتُ الطَّرِيقَةِ العِلْمِيَّةِ'), s: A3('اِخْتِيَارُ سُؤَالٍ ← جَمْعُ المَعْلُومَاتِ ← تَوَقُّعُ نَتِيجَةٍ (فَرَضِيَّةٌ) ← تَخْطِيطُ التَّجْرِبَةِ وَالمُلَاحَظَةِ ← المُلَاحَظَةُ وَجَمْعُ البَيَانَاتِ ← تَحْلِيلُ البَيَانَاتِ ← قَبُولُ الفَرَضِيَّةِ أَوْ رَفْضُهَا ← نَشْرُ النَّتَائِجِ.'), q: [
    AQ('مَا الخُطْوَةُ الأُولَى فِي الطَّرِيقَةِ العِلْمِيَّةِ؟', ['اِخْتِيَارُ سُؤَالٍ أَوْ مُشْكِلَةٍ', 'نَشْرُ النَّتِيجَةِ', 'تَحْلِيلُ البَيَانَاتِ', 'الوُصُولُ إِلَى اسْتِنْتَاجٍ'],
      'مِثْلَ تَانِيَا، يَبْدَأُ كُلُّ عَالِمٍ بِسُؤَالٍ.'),
    AQ('مَاذَا نُسَمِّي كِتَابَةَ إِجَابَةٍ مُتَوَقَّعَةٍ قَبْلَ الاِخْتِبَارِ؟', ['فَرَضِيَّةٌ', 'مُلَاحَظَةٌ', 'بَيَانَاتٌ', 'اِسْتِنْتَاجٌ'],
      '«رُبَّمَا يَنْمُو النَّبَاتُ نَحْوَ الضَّوْءِ»: هَذَا التَّوَقُّعُ فَرَضِيَّةٌ تَخْتَبِرُهَا التَّجْرِبَةُ.')] },
  { t: A3('التَّجْرِبَةُ'), s: A3('فِي التَّجْرِبَةِ يَضَعُ العَالِمُ فَرَضِيَّةً أَوَّلًا، ثُمَّ يَخْتَبِرُ صِحَّتَهَا. الفِكْرَةُ الأَسَاسِيَّةُ: غَيِّرْ شَيْئًا وَاحِدًا فَقَطْ فِي كُلِّ مَرَّةٍ، وَأَبْقِ كُلَّ شَيْءٍ آخَرَ كَمَا هُوَ.'),
    a: A3('اِسْقِ إِحْدَى شَتْلَتَيْنِ مُتَشَابِهَتَيْنِ بِانْتِظَامٍ وَلَا تَسْقِ الأُخْرَى، ثُمَّ لَاحِظْهُمَا بِضْعَةَ أَيَّامٍ وَسَجِّلْ مَا يَحْدُثُ.'), q: [
    AQ('وَضَعَتْ تَانِيَا شَتْلَةً فِي الضَّوْءِ وَأُخْرَى فِي الظَّلَامِ. مَا الَّذِي تَغَيَّرَ فِي التَّجْرِبَةِ؟', ['الضَّوْءُ', 'المَاءُ', 'التُّرْبَةُ', 'الأَصِيصُ'],
      'بَقِيَ المَاءُ وَالتُّرْبَةُ وَالأَصِيصُ كَمَا هِيَ، وَتَغَيَّرَ الضَّوْءُ فَقَطْ؛ إِذَنِ الضَّوْءُ سَبَبُ الفَرْقِ.'),
    AQ('فِي التَّجْرِبَةِ العَادِلَةِ، كَمْ شَيْئًا يَتَغَيَّرُ فِي كُلِّ مَرَّةٍ؟', ['شَيْءٌ وَاحِدٌ', 'شَيْئَانِ', 'كُلُّ الأَشْيَاءِ', 'لَا شَيْءَ'],
      'تَغْيِيرُ شَيْءٍ وَاحِدٍ فِي كُلِّ مَرَّةٍ يُبَيِّنُ سَبَبَ النَّتِيجَةِ بِالضَّبْطِ.')] },
  { t: A3('لِمَاذَا نَقِيسُ؟ وَالوَحَدَاتُ'), s: A3('شِرَاءُ الأَرُزِّ، وَخِيَاطَةُ المَلَابِسِ، وَبَدْءُ الحِصَّةِ فِي وَقْتِهَا: نَحْتَاجُ إِلَى القِيَاسِ الدَّقِيقِ فِي كُلِّ مَكَانٍ. التَّقْدِيرُ يَخْتَلِفُ مِنْ شَخْصٍ لِآخَرَ، لِذَلِكَ نَحْتَاجُ جَمِيعًا إِلَى وَحَدَاتٍ مُوَحَّدَةٍ.'),
    a: A3('قِسْ طُولَ الفَصْلِ بِقَدَمَيْكَ، وَقَارِنْ نَتِيجَتَكَ بِنَتَائِجِ أَصْدِقَائِكَ. هَلْ تَتَطَابَقُ؟'), q: [
    AQ('لِمَاذَا حَصَلَ رَافِي وَأَبُوهُ عَلَى قِيَاسَيْنِ مُخْتَلِفَيْنِ لِلطَّاوِلَةِ نَفْسِهَا بِالشِّبْرِ؟', ['لِأَنَّ الأَيْدِيَ لَيْسَتْ مُتَسَاوِيَةً', 'لِأَنَّ الطَّاوِلَةَ تَغَيَّرَتْ', 'لِأَنَّهُمَا قَاسَا طَاوِلَةً أُخْرَى', 'لِأَنَّ الشِّبْرَ وَحْدَةٌ دَقِيقَةٌ جِدًّا'],
      'الشِّبْرُ يَخْتَلِفُ مِنْ شَخْصٍ لِآخَرَ، فَيَخْتَلِفُ القِيَاسُ أَيْضًا.'),
    AQ('مَاذَا نَحْتَاجُ لِيَحْصُلَ الجَمِيعُ عَلَى القِيَاسِ نَفْسِهِ؟', ['وَحْدَةٌ وَاحِدَةٌ لِلْجَمِيعِ', 'أَيْدٍ أَكْبَرُ', 'القِيَاسُ بِالتَّخْمِينِ', 'القِيَاسُ بِالشِّبْرِ مِرَارًا'],
      'بِاسْتِخْدَامِ المِتْرِ حَصَلَ رَافِي وَأَبُوهُ كِلَاهُمَا عَلَى 1.2 مِتْرٍ.')] },
  { t: A3('الوَحَدَاتُ الأَسَاسِيَّةُ وَالمُشْتَقَّةُ'), s: A3('لِلطُّولِ وَالكُتْلَةِ وَالزَّمَنِ وَدَرَجَةِ الحَرَارَةِ وَالتَّيَّارِ الكَهْرَبَائِيِّ وَشِدَّةِ الإِضَاءَةِ وَكَمِّيَّةِ المَادَّةِ وَحَدَاتٌ أَسَاسِيَّةٌ. وَالوَحَدَاتُ المَبْنِيَّةُ مِنْهَا، مِثْلُ وَحَدَاتِ المِسَاحَةِ وَالحَجْمِ وَالسُّرْعَةِ المُتَّجِهَةِ، وَحَدَاتٌ مُشْتَقَّةٌ.'), q: [
    AQ('أَيُّ هَذِهِ كَمِّيَّةٌ أَسَاسِيَّةٌ؟', ['الطُّولُ', 'المِسَاحَةُ', 'الحَجْمُ', 'السُّرْعَةُ المُتَّجِهَةُ'],
      'الطُّولُ إِحْدَى الكَمِّيَّاتِ الأَسَاسِيَّةِ السَّبْعِ؛ وَالبَاقِي مَبْنِيٌّ مِنَ الطُّولِ أَوِ الزَّمَنِ.'),
    AQ('مَا نَوْعُ المِتْرِ المُرَبَّعِ، وَحْدَةِ المِسَاحَةِ؟', ['وَحْدَةٌ مُشْتَقَّةٌ', 'وَحْدَةٌ أَسَاسِيَّةٌ', 'وَحْدَةُ زَمَنٍ', 'وَحْدَةُ كُتْلَةٍ'],
      'المِتْرُ المُرَبَّعُ = مِتْرٌ × مِتْرٍ؛ مَبْنِيٌّ مِنْ وَحْدَةٍ أَسَاسِيَّةٍ، فَهُوَ مُشْتَقٌّ.')] },
  { t: A3('وَحَدَاتُ الكُتْلَةِ وَالزَّمَنِ'), s: A3('فِي النِّظَامِ الدَّوْلِيِّ وَحْدَةُ الكُتْلَةِ هِيَ الكِيلُوغْرَامُ (kg). 1 kg = 1000 g، وَ1 قِنْطَارٌ = 100 kg، وَ1 طُنٌّ مِتْرِيٌّ = 10 قَنَاطِيرَ. وَوَحْدَةُ الزَّمَنِ هِيَ الثَّانِيَةُ؛ 1 دَقِيقَةٌ = 60 ثَانِيَةً، وَ1 سَاعَةٌ = 60 دَقِيقَةً.'), q: [
    AQ('الكِيلُوغْرَامُ الوَاحِدُ يُسَاوِي كَمْ غْرَامًا؟', ['1000 غْرَامٍ', '100 غْرَامٍ', '10 غْرَامَاتٍ', '10000 غْرَامٍ'],
      '«كِيلُو» تَعْنِي أَلْفًا، إِذَنْ 1 كِيلُوغْرَامٌ = 1000 غْرَامٍ.'),
    AQ('مَا وَحْدَةُ الزَّمَنِ فِي النِّظَامِ الدَّوْلِيِّ؟', ['الثَّانِيَةُ', 'الدَّقِيقَةُ', 'السَّاعَةُ', 'اليَوْمُ'],
      'وَحْدَةُ الزَّمَنِ الدَّوْلِيَّةُ هِيَ الثَّانِيَةُ؛ وَالدَّقِيقَةُ وَالسَّاعَةُ تُحْسَبَانِ مِنْهَا.')] },
  { t: A3('قِيَاسُ الطُّولِ وَالكُتْلَةِ وَالزَّمَنِ'), s: A3('نَقِيسُ الطُّولَ بِالمِسْطَرَةِ، وَالكُتْلَةَ بِالمِيزَانِ، وَالزَّمَنَ بِالسَّاعَةِ أَوْ سَاعَةِ الإِيقَافِ. عِنْدَ قِرَاءَةِ المِسْطَرَةِ اجْعَلْ عَيْنَكَ مُقَابِلَ العَلَامَةِ تَمَامًا.'),
    a: A3('ضَعْ عِدَّةَ قِطَعٍ نَقْدِيَّةٍ مُتَمَاثِلَةٍ فَوْقَ بَعْضِهَا، وَقِسِ الاِرْتِفَاعَ الكُلِّيَّ، ثُمَّ اقْسِمْهُ عَلَى عَدَدِهَا لِتَعْرِفَ سُمْكَ القِطْعَةِ الوَاحِدَةِ.'), q: [
    AQ('بِمَاذَا نَقِيسُ الكُتْلَةَ؟', ['المِيزَانُ', 'المِسْطَرَةُ', 'مِيزَانُ الحَرَارَةِ', 'السَّاعَةُ'],
      'يَزِنُ البَائِعُ الأَرُزَّ بِالمِيزَانِ؛ وَالمِسْطَرَةُ لِلطُّولِ، وَالسَّاعَةُ لِلزَّمَنِ.'),
    AQ('أَيْنَ تَضَعُ عَيْنَكَ عِنْدَ قِرَاءَةِ المِسْطَرَةِ؟', ['مُقَابِلَ العَلَامَةِ تَمَامًا', 'مَائِلَةً مِنَ اليَسَارِ', 'مَائِلَةً مِنَ اليَمِينِ', 'عَالِيًا فَوْقَ المِسْطَرَةِ'],
      'النَّظَرُ المَائِلُ يُعْطِي قِرَاءَةً خَاطِئَةً؛ اجْعَلْ عَيْنَكَ مُقَابِلَ العَلَامَةِ.')] },
  { t: A3('المِسَاحَةُ وَقِيَاسُهَا'), s: A3('المِسَاحَةُ هِيَ مِقْدَارُ مَا يُغَطِّيهِ السَّطْحُ. مِسَاحَةُ المُسْتَطِيلِ = الطُّولُ × العَرْضُ؛ وَوَحْدَتُهَا المِتْرُ المُرَبَّعُ أَوِ السَّنْتِيمِتْرُ المُرَبَّعُ.'), q: [
    AQ('طُولُ طَاوِلَةٍ 2 مِتْرٍ وَعَرْضُهَا 1 مِتْرٍ. مَا مِسَاحَتُهَا؟', ['مِتْرَانِ مُرَبَّعَانِ', 'ثَلَاثَةُ أَمْتَارٍ مُرَبَّعَةٍ', 'مِتْرَانِ', 'ثَلَاثَةُ أَمْتَارٍ'],
      'المِسَاحَةُ = الطُّولُ × العَرْضُ = 2 × 1 = مِتْرَانِ مُرَبَّعَانِ. نَضْرِبُ وَلَا نَجْمَعُ.'),
    AQ('أَيُّ هَذِهِ وَحْدَةُ مِسَاحَةٍ؟', ['السَّنْتِيمِتْرُ المُرَبَّعُ', 'السَّنْتِيمِتْرُ', 'السَّنْتِيمِتْرُ المُكَعَّبُ', 'الكِيلُوغْرَامُ'],
      'المِسَاحَةُ سَطْحٌ، فَوَحْدَتُهَا «مُرَبَّعَةٌ»: سَنْتِيمِتْرٌ مُرَبَّعٌ أَوْ مِتْرٌ مُرَبَّعٌ.')] },
  { t: A3('الحَجْمُ وَقِيَاسُهُ'), s: A3('الحَجْمُ هُوَ الحَيِّزُ الَّذِي يَشْغَلُهُ الجِسْمُ. حَجْمُ الصُّنْدُوقِ = الطُّولُ × العَرْضُ × الاِرْتِفَاعُ؛ وَوَحْدَتُهُ المِتْرُ المُكَعَّبُ أَوِ السَّنْتِيمِتْرُ المُكَعَّبُ. وَيُعْرَفُ حَجْمُ الجِسْمِ غَيْرِ المُنْتَظِمِ بِغَمْرِهِ فِي المَاءِ وَقِيَاسِ ارْتِفَاعِ المَاءِ.'), q: [
    AQ('صُنْدُوقٌ طُولُهُ 3 سَنْتِيمِتْرَاتٍ، وَعَرْضُهُ 2 سَنْتِيمِتْرٍ، وَارْتِفَاعُهُ 2 سَنْتِيمِتْرٍ. مَا حَجْمُهُ؟', ['12 سَنْتِيمِتْرًا مُكَعَّبًا', '7 سَنْتِيمِتْرَاتٍ مُكَعَّبَةٍ', '12 سَنْتِيمِتْرًا مُرَبَّعًا', '6 سَنْتِيمِتْرَاتٍ مُكَعَّبَةٍ'],
      'الحَجْمُ = الطُّولُ × العَرْضُ × الاِرْتِفَاعُ = 3 × 2 × 2 = 12 سَنْتِيمِتْرًا مُكَعَّبًا.'),
    AQ('كَيْفَ نَجِدُ حَجْمَ جِسْمٍ غَيْرِ مُنْتَظِمٍ مِثْلِ الحَجَرِ؟', ['بِغَمْرِهِ فِي مِخْبَارٍ فِيهِ مَاءٌ وَمُلَاحَظَةِ ارْتِفَاعِ المَاءِ', 'بِقِيَاسِ طُولِهِ بِالمِسْطَرَةِ', 'بِوَزْنِهِ بِالمِيزَانِ', 'بِمِيزَانِ الحَرَارَةِ'],
      'يَرْتَفِعُ المَاءُ بِمِقْدَارِ الحَيِّزِ الَّذِي يَشْغَلُهُ الجِسْمُ تَمَامًا؛ وَهَذِهِ الزِّيَادَةُ هِيَ حَجْمُهُ.')] },
  { t: A3('حَجْمُ السَّوَائِلِ وَدَرَجَةُ الحَرَارَةِ'), s: A3('يُقَاسُ حَجْمُ السَّائِلِ بِمِخْبَارٍ مُدَرَّجٍ، بِاللِّتْرِ وَالمِلِّيلِتْرِ. وَوَحْدَةُ دَرَجَةِ الحَرَارَةِ هِيَ الكِلْفِنُ؛ وَفِي الحَيَاةِ اليَوْمِيَّةِ نَسْتَخْدِمُ السِّلْسِيُوسَ وَالفَهْرَنْهَايْتَ. وَتُقَاسُ الحُمَّى بِمِيزَانِ الحَرَارَةِ الطِّبِّيِّ.'),
    a: A3('بِمُسَاعَدَةِ مُعَلِّمِكَ، قِسْ دَرَجَةَ حَرَارَةِ جِسْمِكَ بِمِيزَانِ الحَرَارَةِ الطِّبِّيِّ.'), q: [
    AQ('بِمَاذَا نَقِيسُ حَجْمَ السَّائِلِ؟', ['مِخْبَارٌ مُدَرَّجٌ', 'مِسْطَرَةٌ', 'مِيزَانٌ', 'سَاعَةٌ'],
      'تُبَيِّنُ عَلَامَاتُ المِخْبَارِ حَجْمَ السَّائِلِ بِاللِّتْرِ أَوِ المِلِّيلِتْرِ.'),
    AQ('مَا وَحْدَةُ دَرَجَةِ الحَرَارَةِ فِي النِّظَامِ الدَّوْلِيِّ؟', ['الكِلْفِنُ', 'السِّلْسِيُوسُ', 'المِتْرُ', 'اللِّتْرُ'],
      'الوَحْدَةُ الدَّوْلِيَّةُ هِيَ الكِلْفِنُ؛ وَفِي الحَيَاةِ اليَوْمِيَّةِ نَسْتَخْدِمُ دَرَجَةَ السِّلْسِيُوسِ غَالِبًا.')] },
];
(function () {
  for (const key of Object.keys(window.PARTAR)) {
    const B = BOOKPARTS[key], X = (window.PARTX || {})[key];
    PARTAR[key].forEach((a, i) => {
      const p = B && B[i]; if (!p) return;
      p.t.ar = a.t.ar; p.sum.ar = a.s.ar; if (a.a && p.act) p.act.ar = a.a.ar;
      const x = X && X[i]; if (!x) return;
      (a.q || []).forEach((qq, j) => { const Q = x.q[j]; if (!Q) return; Q.q.ar = qq[0].ar; qq[1].forEach((o, k) => { if (Q.o[k]) Q.o[k].ar = o.ar; }); Q.e.ar = qq[2].ar; });
    });
  }
})();

// Points from the NCTB Bangla textbook (2026) that the chapter 1 summaries were missing: appended (or replacing an activity), in all three languages.
window.PARTADD = window.PARTADD || {};
PARTADD['6-science-1'] = {
  2: { sum: T(' এই অনুমানকে অনুমিত সিদ্ধান্তও বলে। উপাত্ত দেখে অনুমান ভুল হলে নতুন অনুমান করে আবার পরীক্ষা করা হয়।', ' This guess is also called a tentative conclusion. If the data show it was wrong, a new one is made and tested again.', ' وَتُسَمَّى هَذِهِ الفَرَضِيَّةُ أَيْضًا اسْتِنْتَاجًا مَبْدَئِيًّا. وَإِذَا أَظْهَرَتِ البَيَانَاتُ خَطَأَهَا، تُوضَعُ فَرَضِيَّةٌ جَدِيدَةٌ وَتُخْتَبَرُ مِنْ جَدِيدٍ.') },
  3: { sum: T(' কোনো পরিমাপ প্রকাশ করতে একটি সংখ্যা ও একটি একক দুটোই লাগে, যেমন ১০ মিটার; শুধু ১০ বললে কোনো অর্থ হয় না।', ' A measurement needs both a number and a unit, such as 10 metres; just saying 10 means nothing.', ' وَيَحْتَاجُ كُلُّ قِيَاسٍ إِلَى عَدَدٍ وَوَحْدَةٍ مَعًا، مِثْلُ 10 أَمْتَارٍ؛ فَقَوْلُ 10 وَحْدَهُ لَا مَعْنَى لَهُ.') },
  4: { sum: T(' যৌগিক এককের আরেক নাম লব্ধ একক। এসআই পদ্ধতিতে সাতটি মৌলিক একক: মিটার, কিলোগ্রাম, সেকেন্ড, কেলভিন, অ্যাম্পিয়ার, ক্যান্ডেলা ও মোল। দৈর্ঘ্যের একক মিটার: ১ কিলোমিটার = ১০০০ মিটার, ১ মিটার = ১০০ সেন্টিমিটার, ১ সেন্টিমিটার = ১০ মিলিমিটার।', ' Derived units are also called compound units. The seven SI base units are the metre, kilogram, second, kelvin, ampere, candela and mole. For length: 1 kilometre = 1000 metres, 1 metre = 100 centimetres, 1 centimetre = 10 millimetres.', ' وَتُسَمَّى الوَحَدَاتُ المُشْتَقَّةُ أَيْضًا وَحَدَاتٍ مُرَكَّبَةً. وَالوَحَدَاتُ الأَسَاسِيَّةُ السَّبْعُ فِي النِّظَامِ الدَّوْلِيِّ: المِتْرُ، وَالكِيلُوغْرَامُ، وَالثَّانِيَةُ، وَالكِلْفِنُ، وَالأَمْبِيرُ، وَالكَانْدِيلَا، وَالمُولُ. وَلِلطُّولِ: 1 كِيلُومِتْرٌ = 1000 مِتْرٍ، وَ1 مِتْرٌ = 100 سَنْتِيمِتْرٍ، وَ1 سَنْتِيمِتْرٌ = 10 مِلِّيمِتْرَاتٍ.') },
  5: { sum: T(' এ ছাড়া ১ গ্রাম = ১০০০ মিলিগ্রাম, আর ১ দিন = ২৪ ঘণ্টা।', ' Also 1 gram = 1000 milligrams, and 1 day = 24 hours.', ' وَكَذَلِكَ 1 غْرَامٌ = 1000 مِلِّيغْرَامٍ، وَ1 يَوْمٌ = 24 سَاعَةً.') },
  6: { act: T(' নিক্তি বা দাঁড়িপাল্লার এক পাল্লায় ১০০ গ্রামের বাটখারা রেখে অন্য পাল্লায় মার্বেল দিয়ে একটি মার্বেলের ভর বের করো। রোদে একটি লাঠি খাড়া করে ছায়ার প্রান্তে প্রতি ঘণ্টায় দাগ দিয়ে একটি সূর্যঘড়ি বানাও।', ' Put a 100 g weight on one pan of a balance and marbles on the other to find the mass of one marble. Stand a stick in the sun and mark the tip of its shadow every hour to make a sundial.', ' ضَعْ ثِقْلًا مِقْدَارُهُ 100 غْرَامٍ فِي كَفَّةِ المِيزَانِ، وَضَعْ كُرَاتٍ زُجَاجِيَّةً فِي الكَفَّةِ الأُخْرَى لِتَعْرِفَ كُتْلَةَ الكُرَةِ الوَاحِدَةِ. وَاغْرِزْ عَصًا فِي الشَّمْسِ، وَضَعْ عَلَامَةً عِنْدَ طَرَفِ ظِلِّهَا كُلَّ سَاعَةٍ لِتَصْنَعَ سَاعَةً شَمْسِيَّةً.') },
  8: { sum: T(' আয়তন = ক্ষেত্রফল × উচ্চতা। সিজিএস পদ্ধতিতে আয়তনের একক ঘন সেন্টিমিটার, যাকে সংক্ষেপে সিসি বলে।', ' Volume = area × height. In the CGS system the unit is the cubic centimetre, called cc for short.', ' الحَجْمُ = المِسَاحَةُ × الاِرْتِفَاعُ. وَفِي النِّظَامِ السَّنْتِيمِتْرِيِّ وَحْدَتُهُ السَّنْتِيمِتْرُ المُكَعَّبُ، وَيُخْتَصَرُ cc.') },
  9: { sum: T(' ১ লিটার = ১০০০ সিসি = ১০০০ মিলিলিটার।', ' 1 litre = 1000 cc = 1000 millilitres.', ' 1 لِتْرٌ = 1000 cc = 1000 مِلِّيلِتْرٍ.'),
       actSet: T('শিক্ষকের সাহায্যে ডাক্তারি থার্মোমিটার হাতের নিচে বা জিহ্বার নিচে ১ মিনিট রেখে শরীরের তাপমাত্রা মাপো।', 'With your teacher\'s help, place a clinical thermometer under your arm or tongue for 1 minute and read your body temperature.', 'بِمُسَاعَدَةِ مُعَلِّمِكَ، ضَعْ مِيزَانَ الحَرَارَةِ الطِّبِّيَّ تَحْتَ الإِبْطِ أَوْ تَحْتَ اللِّسَانِ دَقِيقَةً وَاحِدَةً، ثُمَّ اقْرَأْ دَرَجَةَ حَرَارَةِ جِسْمِكَ.') },
};
(function () {
  for (const key of Object.keys(window.PARTADD)) {
    const B = BOOKPARTS[key]; if (!B) continue;
    for (const [i, a] of Object.entries(PARTADD[key])) {
      const p = B[+i]; if (!p) continue;
      const add = (o, t) => { for (const l of ['bn', 'en', 'ar']) if (t[l]) o[l] = (o[l] || '') + t[l]; };
      if (a.sum) add(p.sum, a.sum);
      if (a.act) { if (p.act) add(p.act, a.act); else p.act = T(a.act.bn.trim(), a.act.en.trim(), a.act.ar.trim()); }
      if (a.actSet) p.act = a.actSet;
    }
  }
})();

// Feedback for each wrong option of chapter 1's quick checks: the misconception behind it (options 2–4 in their written order).
var W3 = (bn, en, ar) => T(bn, en, ar);
window.PARTW = window.PARTW || {};
PARTW['6-science-1'] = [
  [[W3('মুখস্থ করা জানার একটি উপায়, কিন্তু বিজ্ঞান হলো দেখে ও পরীক্ষা করে পাওয়া জ্ঞান।', 'Memorising is one way to know things, but science is knowledge from observing and testing.', 'الحِفْظُ طَرِيقَةٌ لِلْمَعْرِفَةِ، لَكِنَّ العِلْمَ مَعْرِفَةٌ مِنَ المُلَاحَظَةِ وَالاِخْتِبَارِ.'),
    W3('বিজ্ঞান শুধু গবেষণাগারে নয়; ঘরে-বাইরে দেখে ও পরীক্ষা করেও বিজ্ঞান হয়।', 'Science is not only in a laboratory; observing and testing at home or outside is science too.', 'العِلْمُ لَيْسَ فِي المُخْتَبَرِ فَقَطْ؛ فَالمُلَاحَظَةُ وَالاِخْتِبَارُ فِي البَيْتِ أَوْ خَارِجَهُ عِلْمٌ أَيْضًا.'),
    W3('প্রমাণ ছাড়া মনগড়া ব্যাখ্যা বিজ্ঞান নয়; বিজ্ঞানের জ্ঞান পরীক্ষা বা পর্যবেক্ষণে সমর্থিত হতে হয়।', 'A made-up explanation without proof is not science; scientific knowledge must be backed by tests or observation.', 'التَّفْسِيرُ المُخْتَلَقُ بِلَا دَلِيلٍ لَيْسَ عِلْمًا؛ فَالمَعْرِفَةُ العِلْمِيَّةُ تُؤَيِّدُهَا التَّجْرِبَةُ أَوِ المُلَاحَظَةُ.')],
   [W3('বিজ্ঞানমনস্ক মানুষ অন্যের মতের মূল্য দেয়, মন দিয়ে শোনে।', 'A scientific person values other people\'s views and listens to them.', 'صَاحِبُ الرُّوحِ العِلْمِيَّةِ يَحْتَرِمُ آرَاءَ الآخَرِينَ وَيَسْتَمِعُ إِلَيْهَا.'),
    W3('বিজ্ঞানমনস্ক মানুষ প্রমাণ চায়; প্রমাণ ছাড়া বিশ্বাস করে না।', 'A scientific person asks for evidence and does not believe without it.', 'صَاحِبُ الرُّوحِ العِلْمِيَّةِ يَطْلُبُ الدَّلِيلَ وَلَا يُصَدِّقُ بِدُونِهِ.'),
    W3('প্রশ্ন করাই বিজ্ঞানের শুরু; প্রশ্ন না করলে নতুন কিছু জানা যায় না।', 'Asking questions is how science begins; without questions we learn nothing new.', 'طَرْحُ الأَسْئِلَةِ بِدَايَةُ العِلْمِ؛ وَبِدُونِهَا لَا نَعْرِفُ شَيْئًا جَدِيدًا.')]],
  [[W3('ফল প্রকাশ শেষ ধাপ, ৮ নম্বর; প্রথম নয়।', 'Sharing the result is the last step, number 8, not the first.', 'نَشْرُ النَّتِيجَةِ هُوَ الخُطْوَةُ الأَخِيرَةُ، الثَّامِنَةُ، لَا الأُولَى.'),
    W3('উপাত্ত বিশ্লেষণ আসে উপাত্ত সংগ্রহের পরে, ৬ নম্বর ধাপে।', 'Analysing data comes after collecting it, at step 6.', 'تَحْلِيلُ البَيَانَاتِ يَأْتِي بَعْدَ جَمْعِهَا، فِي الخُطْوَةِ السَّادِسَةِ.'),
    W3('সিদ্ধান্ত আসে বিশ্লেষণের পরে; শুরুতে ঠিক করতে হয় কী জানতে চাই।', 'A conclusion comes after analysis; first we decide what we want to find out.', 'الاِسْتِنْتَاجُ يَأْتِي بَعْدَ التَّحْلِيلِ؛ وَفِي البِدَايَةِ نُحَدِّدُ مَا نُرِيدُ مَعْرِفَتَهُ.')],
   [W3('পর্যবেক্ষণ হলো দেখে তথ্য নেওয়া; আগে থেকে উত্তর আন্দাজ করা নয়।', 'Observation is gathering information by looking, not guessing the answer in advance.', 'المُلَاحَظَةُ جَمْعُ المَعْلُومَاتِ بِالنَّظَرِ، لَا تَخْمِينُ الإِجَابَةِ مُسْبَقًا.'),
    W3('উপাত্ত হলো পরীক্ষায় পাওয়া তথ্য বা মাপ; আন্দাজ নয়।', 'Data are the facts or measurements from a test, not a guess.', 'البَيَانَاتُ هِيَ الحَقَائِقُ أَوِ القِيَاسَاتُ مِنَ التَّجْرِبَةِ، لَا التَّخْمِينُ.'),
    W3('সিদ্ধান্ত আসে পরীক্ষার পরে; পরীক্ষার আগের আন্দাজ হলো অনুমান।', 'A conclusion comes after the test; the guess before it is the hypothesis.', 'الاِسْتِنْتَاجُ يَأْتِي بَعْدَ التَّجْرِبَةِ؛ أَمَّا التَّخْمِينُ قَبْلَهَا فَهُوَ الفَرَضِيَّةُ.')]],
  [[W3('দুটি চারাতেই একই পরিমাণ পানি দেওয়া হয়েছিল।', 'Both seedlings got the same amount of water.', 'حَصَلَتِ الشَّتْلَتَانِ عَلَى القَدْرِ نَفْسِهِ مِنَ المَاءِ.'),
    W3('দুটি টবে একই মাটি ছিল।', 'Both pots had the same soil.', 'كَانَتْ فِي الأَصِيصَيْنِ التُّرْبَةُ نَفْسُهَا.'),
    W3('দুটি টবই একই রকম ছিল; জায়গা বদলে শুধু আলো আলাদা করা হয়েছিল।', 'The pots were the same; only the light was made different by moving one.', 'كَانَ الأَصِيصَانِ مُتَشَابِهَيْنِ؛ وَتَغَيَّرَ الضَّوْءُ فَقَطْ بِنَقْلِ أَحَدِهِمَا.')],
   [W3('দুটি বিষয় বদলালে বোঝা যাবে না কোনটির জন্য ফল বদলাল।', 'If two things change, we cannot tell which one changed the result.', 'إِذَا تَغَيَّرَ شَيْئَانِ لَا نَعْرِفُ أَيُّهُمَا غَيَّرَ النَّتِيجَةَ.'),
    W3('সব বদলালে ফলের কারণ খুঁজে পাওয়া অসম্ভব।', 'If everything changes, it is impossible to find the cause.', 'إِذَا تَغَيَّرَ كُلُّ شَيْءٍ يَسْتَحِيلُ مَعْرِفَةُ السَّبَبِ.'),
    W3('কিছু না বদলালে তুলনার কিছু থাকে না; একটি বিষয় বদলাতেই হয়।', 'If nothing changes, there is nothing to compare; one thing must change.', 'إِذَا لَمْ يَتَغَيَّرْ شَيْءٌ فَلَا شَيْءَ لِلْمُقَارَنَةِ؛ يَجِبُ أَنْ يَتَغَيَّرَ شَيْءٌ وَاحِدٌ.')]],
  [[W3('টেবিল একই ছিল; পার্থক্য ছিল মাপার হাতে।', 'The table was the same; the difference was in the hands used.', 'كَانَتِ الطَّاوِلَةُ نَفْسَهَا؛ وَكَانَ الفَرْقُ فِي اليَدَيْنِ.'),
    W3('দুজনেই একই টেবিল মেপেছিল।', 'Both measured the same table.', 'قَاسَ كِلَاهُمَا الطَّاوِلَةَ نَفْسَهَا.'),
    W3('উল্টো: বিঘত মানুষভেদে বদলায়, তাই এটি নিখুঁত একক নয়।', 'The opposite: a hand span changes from person to person, so it is not an exact unit.', 'بِالعَكْسِ: الشِّبْرُ يَخْتَلِفُ مِنْ شَخْصٍ لِآخَرَ، فَلَيْسَ وَحْدَةً دَقِيقَةً.')],
   [W3('হাত বড় হলেও সবার হাত সমান হবে না; দরকার সবার জন্য একই একক।', 'Even big hands are not all equal; we need one unit for everyone.', 'حَتَّى الأَيْدِي الكَبِيرَةُ لَيْسَتْ مُتَسَاوِيَةً؛ نَحْتَاجُ وَحْدَةً وَاحِدَةً لِلْجَمِيعِ.'),
    W3('আন্দাজ মানুষভেদে আলাদা হয়; এতে মাপ মেলে না।', 'Guesses differ from person to person, so measurements do not agree.', 'التَّخْمِينُ يَخْتَلِفُ مِنْ شَخْصٍ لِآخَرَ، فَلَا تَتَّفِقُ القِيَاسَاتُ.'),
    W3('বারবার মাপলেও প্রত্যেকের বিঘত আলাদাই থাকে।', 'Measuring again and again does not make everyone\'s span the same.', 'تَكْرَارُ القِيَاسِ لَا يَجْعَلُ أَشْبَارَ النَّاسِ مُتَسَاوِيَةً.')]],
  [[W3('ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ; দুটি দৈর্ঘ্য মিলিয়ে তৈরি, তাই যৌগিক।', 'Area = length × breadth; it is built from two lengths, so it is derived.', 'المِسَاحَةُ = الطُّولُ × العَرْضُ؛ مَبْنِيَّةٌ مِنْ طُولَيْنِ، فَهِيَ مُشْتَقَّةٌ.'),
    W3('আয়তন তিনটি দৈর্ঘ্যের গুণফল, তাই যৌগিক।', 'Volume is the product of three lengths, so it is derived.', 'الحَجْمُ حَاصِلُ ضَرْبِ ثَلَاثَةِ أَطْوَالٍ، فَهُوَ مُشْتَقٌّ.'),
    W3('বেগ = দৈর্ঘ্য ÷ সময়; দুটি মৌলিক রাশি থেকে তৈরি, তাই যৌগিক।', 'Velocity = length ÷ time; it is built from two fundamental quantities, so it is derived.', 'السُّرْعَةُ المُتَّجِهَةُ = الطُّولُ ÷ الزَّمَنِ؛ مَبْنِيَّةٌ مِنْ كَمِّيَّتَيْنِ أَسَاسِيَّتَيْنِ، فَهِيَ مُشْتَقَّةٌ.')],
   [W3('মৌলিক একক একটিমাত্র রাশির; বর্গমিটার দুটি মিটারের গুণফল।', 'A fundamental unit belongs to one quantity; the square metre is two metres multiplied.', 'الوَحْدَةُ الأَسَاسِيَّةُ لِكَمِّيَّةٍ وَاحِدَةٍ؛ وَالمِتْرُ المُرَبَّعُ حَاصِلُ ضَرْبِ مِتْرَيْنِ.'),
    W3('সময়ের একক সেকেন্ড; বর্গমিটারে সময় নেই।', 'The unit of time is the second; there is no time in a square metre.', 'وَحْدَةُ الزَّمَنِ الثَّانِيَةُ؛ وَلَا زَمَنَ فِي المِتْرِ المُرَبَّعِ.'),
    W3('ভরের একক কিলোগ্রাম; বর্গমিটার মাপে তলের জায়গা।', 'The unit of mass is the kilogram; a square metre measures the space a surface covers.', 'وَحْدَةُ الكُتْلَةِ الكِيلُوغْرَامُ؛ أَمَّا المِتْرُ المُرَبَّعُ فَيَقِيسُ مِسَاحَةَ السَّطْحِ.')]],
  [[W3('১০০ গ্রাম মাত্র এক কিলোগ্রামের দশ ভাগের এক ভাগ।', '100 grams is only one tenth of a kilogram.', '100 غْرَامٍ عُشْرُ الكِيلُوغْرَامِ فَقَطْ.'),
    W3('১০ গ্রাম খুবই কম; "কিলো" মানে হাজার।', '10 grams is far too little; "kilo" means a thousand.', '10 غْرَامَاتٍ قَلِيلَةٌ جِدًّا؛ «كِيلُو» تَعْنِي أَلْفًا.'),
    W3('১০০০০ গ্রাম হলো ১০ কিলোগ্রাম।', '10000 grams is 10 kilograms.', '10000 غْرَامٍ تُسَاوِي 10 كِيلُوغْرَامَاتٍ.')],
   [W3('মিনিট দৈনন্দিন একক; ১ মিনিট = ৬০ সেকেন্ড।', 'The minute is an everyday unit; 1 minute = 60 seconds.', 'الدَّقِيقَةُ وَحْدَةٌ يَوْمِيَّةٌ؛ 1 دَقِيقَةٌ = 60 ثَانِيَةً.'),
    W3('ঘণ্টা বড় একক; এসআই একক সেকেন্ড।', 'The hour is a larger unit; the SI unit is the second.', 'السَّاعَةُ وَحْدَةٌ أَكْبَرُ؛ وَالوَحْدَةُ الدَّوْلِيَّةُ الثَّانِيَةُ.'),
    W3('দিন আরও বড় একক; ১ দিন = ২৪ ঘণ্টা।', 'The day is larger still; 1 day = 24 hours.', 'اليَوْمُ وَحْدَةٌ أَكْبَرُ؛ 1 يَوْمٌ = 24 سَاعَةً.')]],
  [[W3('স্কেল দিয়ে দৈর্ঘ্য মাপি, ভর নয়।', 'A ruler measures length, not mass.', 'المِسْطَرَةُ تَقِيسُ الطُّولَ لَا الكُتْلَةَ.'),
    W3('থার্মোমিটার দিয়ে তাপমাত্রা মাপি।', 'A thermometer measures temperature.', 'مِيزَانُ الحَرَارَةِ يَقِيسُ دَرَجَةَ الحَرَارَةِ.'),
    W3('ঘড়ি দিয়ে সময় মাপি।', 'A clock measures time.', 'السَّاعَةُ تَقِيسُ الزَّمَنَ.')],
   [W3('কোনাকুনি দেখলে দাগ সরে গেছে মনে হয়, মাপ ভুল আসে।', 'Looking at a slant makes the mark seem to move, so the reading is wrong.', 'النَّظَرُ المَائِلُ يُظْهِرُ العَلَامَةَ فِي غَيْرِ مَكَانِهَا، فَتَخْطَأُ القِرَاءَةُ.'),
    W3('ডান দিক থেকেও কোনাকুনি দেখলে মাপ ভুল হয়।', 'A slant from the right gives a wrong reading too.', 'النَّظَرُ المَائِلُ مِنَ اليَمِينِ يُعْطِي قِرَاءَةً خَاطِئَةً أَيْضًا.'),
    W3('অনেক উপর থেকে দাগ স্পষ্ট বোঝা যায় না; চোখ দাগের সোজাসুজি রাখো।', 'From high above the mark is not clear; keep your eye level with it.', 'مِنْ أَعْلَى لَا تَظْهَرُ العَلَامَةُ بِوُضُوحٍ؛ اجْعَلْ عَيْنَكَ مُقَابِلَهَا.')]],
  [[W3('২ + ১ = ৩ যোগ করা হয়েছে; ক্ষেত্রফলে দৈর্ঘ্য ও প্রস্থ গুণ করতে হয়।', 'You added 2 + 1 = 3; for area, multiply length by breadth.', 'لَقَدْ جَمَعْتَ 2 + 1 = 3؛ وَلِلْمِسَاحَةِ نَضْرِبُ الطُّولَ فِي العَرْضِ.'),
    W3('সংখ্যা ঠিক, কিন্তু একক ভুল; ক্ষেত্রফলের একক বর্গমিটার।', 'The number is right but the unit is wrong; area is in square metres.', 'العَدَدُ صَحِيحٌ لَكِنَّ الوَحْدَةَ خَاطِئَةٌ؛ وَحْدَةُ المِسَاحَةِ المِتْرُ المُرَبَّعُ.'),
    W3('যোগ করা হয়েছে আর এককও ভুল; গুণ করো, একক হবে বর্গমিটার।', 'You added and the unit is wrong too; multiply, and the unit is square metres.', 'لَقَدْ جَمَعْتَ وَالوَحْدَةُ خَاطِئَةٌ أَيْضًا؛ اضْرِبْ، وَالوَحْدَةُ المِتْرُ المُرَبَّعُ.')],
   [W3('সেন্টিমিটার দৈর্ঘ্যের একক।', 'The centimetre is a unit of length.', 'السَّنْتِيمِتْرُ وَحْدَةُ طُولٍ.'),
    W3('ঘনসেন্টিমিটার আয়তনের একক।', 'The cubic centimetre is a unit of volume.', 'السَّنْتِيمِتْرُ المُكَعَّبُ وَحْدَةُ حَجْمٍ.'),
    W3('কিলোগ্রাম ভরের একক।', 'The kilogram is a unit of mass.', 'الكِيلُوغْرَامُ وَحْدَةُ كُتْلَةٍ.')]],
  [[W3('৩ + ২ + ২ = ৭ যোগ করা হয়েছে; আয়তনে তিনটি মাপ গুণ করতে হয়।', 'You added 3 + 2 + 2 = 7; for volume, multiply the three measurements.', 'لَقَدْ جَمَعْتَ 3 + 2 + 2 = 7؛ وَلِلْحَجْمِ نَضْرِبُ القِيَاسَاتِ الثَّلَاثَةَ.'),
    W3('সংখ্যা ঠিক, কিন্তু আয়তনের একক ঘন, বর্গ নয়।', 'The number is right, but volume is in cubic units, not square.', 'العَدَدُ صَحِيحٌ، لَكِنَّ وَحْدَةَ الحَجْمِ مُكَعَّبَةٌ لَا مُرَبَّعَةٌ.'),
    W3('শুধু দুটি মাপ গুণ করা হয়েছে (৩ × ২); উচ্চতা দিয়েও গুণ করো।', 'Only two measurements were multiplied (3 × 2); multiply by the height too.', 'ضُرِبَ قِيَاسَانِ فَقَطْ (3 × 2)؛ اضْرِبْ فِي الاِرْتِفَاعِ أَيْضًا.')],
   [W3('অসমান বস্তুর দৈর্ঘ্য, প্রস্থ, উচ্চতা ঠিকমতো মাপা যায় না।', 'An irregular object\'s length, breadth and height cannot be measured properly.', 'لَا يُمْكِنُ قِيَاسُ طُولِ الجِسْمِ غَيْرِ المُنْتَظِمِ وَعَرْضِهِ وَارْتِفَاعِهِ بِدِقَّةٍ.'),
    W3('এতে ভর জানা যায়, আয়তন নয়।', 'That gives the mass, not the volume.', 'هَذَا يُعْطِي الكُتْلَةَ لَا الحَجْمَ.'),
    W3('থার্মোমিটারে তাপমাত্রা মাপা হয়।', 'A thermometer measures temperature.', 'مِيزَانُ الحَرَارَةِ يَقِيسُ دَرَجَةَ الحَرَارَةِ.')]],
  [[W3('স্কেলে দৈর্ঘ্য মাপা হয়; তরল পাত্রের আকার নেয়।', 'A ruler measures length; a liquid takes the shape of its container.', 'المِسْطَرَةُ تَقِيسُ الطُّولَ؛ وَالسَّائِلُ يَأْخُذُ شَكْلَ إِنَائِهِ.'),
    W3('এতে ভর মাপা হয়, আয়তন নয়।', 'That measures mass, not volume.', 'هَذَا يَقِيسُ الكُتْلَةَ لَا الحَجْمَ.'),
    W3('ঘড়িতে সময় মাপা হয়।', 'A clock measures time.', 'السَّاعَةُ تَقِيسُ الزَّمَنَ.')],
   [W3('সেলসিয়াস দৈনন্দিন জীবনে বেশি ব্যবহৃত, তবে এসআই একক কেলভিন।', 'Celsius is used most in daily life, but the SI unit is the kelvin.', 'السِّلْسِيُوسُ الأَكْثَرُ اسْتِعْمَالًا فِي الحَيَاةِ اليَوْمِيَّةِ، لَكِنَّ الوَحْدَةَ الدَّوْلِيَّةَ الكِلْفِنُ.'),
    W3('মিটার দৈর্ঘ্যের একক।', 'The metre is a unit of length.', 'المِتْرُ وَحْدَةُ طُولٍ.'),
    W3('লিটার তরলের আয়তনের একক।', 'The litre is a unit of liquid volume.', 'اللِّتْرُ وَحْدَةُ حَجْمِ السَّوَائِلِ.')]],
];
(function () {
  for (const key of Object.keys(window.PARTW)) {
    const X = (window.PARTX || {})[key]; if (!X) continue;
    PARTW[key].forEach((qs, i) => qs.forEach((ws, j) => { const Q = X[i] && X[i].q[j]; if (Q) Q.w = [null, ...ws]; }));
  }
})();
