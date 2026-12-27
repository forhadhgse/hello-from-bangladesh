// Chapters narrated by a real teacher (recorded audio). The audiobook uses these before the phone's own voice.
// key: class-subject-chapter-language. t: second at which each line of the chapter script starts, in the order
// the audiobook shows them. If a lesson is edited so its line count changes, the phone's voice is used instead.
window.VOICES = {
'6-science-1-bn': { src: 'audio/6-science/bn/ch01.m4a?v=e237d69f', mb: 1.6, dur: 379.9, t: [0,6.26,8.06,20.01,31.27,45.11,54.46,59.19,66.94,72.54,80.97,88.22,94.7,101.76,113.79,118.97,125.58,129.79,131.73,139.39,149.5,156.18,162.99,165.42,177.01,185.02,186.24,205.76,210.72,216.03,218.72,221.36,223.72,232.0,238.65,240.25,244.52,248.74,253.65,258.7,261.17,268.61,278.05,282.52,283.75,293.39,296.25,298.33,301.93,303.53,304.92,315.42,321.46,326.99,331.58,341.65,347.86,353.49,359.89,364.45,373.48] },
};
// Readings of the textbook chapters themselves (not line-synced): key = class-subject-chapter-version
window.BOOKAUDIO = {
'6-science-6-en': { src: 'audio/6-science/en/book-ch06.m4a?v=c096ca1d', mb: 3.4, dur: 853, by: 'a student volunteer', byBn: 'একজন শিক্ষার্থী স্বেচ্ছাসেবী' },
};
