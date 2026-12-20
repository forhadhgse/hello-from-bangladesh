// Shared helpers for content files
window.T = (bn, en, ar) => ({ bn, en, ar });
window.CHAPTERS = window.CHAPTERS || {};

// Subjects per class, following the NCTB book list (2012 curriculum, in use for 2026).
// status: 'live' = full lessons here, 'lab' = maths lab (lab.html), 'soon' = coming soon
(() => {
  const S = (id, ic, bn, en, ar) => ({ id, ic, name: T(bn, en, ar) });
  const junior = [
    S('bangla', '📖', 'বাংলা', 'Bangla', 'اللغة البنغالية'),
    S('bangla2', '✍️', 'বাংলা ব্যাকরণ ও নির্মিতি', 'Bangla Grammar and Composition', 'قواعد اللغة البنغالية والإنشاء'),
    S('english', '🔤', 'English For Today', 'English For Today', 'الإنجليزية لليوم'),
    S('english2', '📝', 'English Grammar and Composition', 'English Grammar and Composition', 'قواعد اللغة الإنجليزية والإنشاء'),
    S('math', '➗', 'গণিত', 'Mathematics', 'الرياضيات'),
    S('science', '🔬', 'বিজ্ঞান', 'Science', 'العلوم'),
    S('bgs', '🌏', 'বাংলাদেশ ও বিশ্বপরিচয়', 'Bangladesh and Global Studies', 'دراسات بنغلاديش والعالم'),
    S('ict', '💻', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'Information and Communication Technology', 'تكنولوجيا المعلومات والاتصالات'),
    S('religion', '🕌', 'ধর্ম ও নৈতিক শিক্ষা', 'Religion and Moral Education', 'التربية الدينية والأخلاقية'),
    S('health', '⚽', 'শারীরিক শিক্ষা ও স্বাস্থ্য', 'Physical Education and Health', 'التربية البدنية والصحة'),
    S('work', '🛠️', 'কর্ম ও জীবনমুখী শিক্ষা', 'Work and Life-oriented Education', 'التعليم المهني والحياتي'),
    S('agri', '🌾', 'কৃষিশিক্ষা / গার্হস্থ্যবিজ্ঞান', 'Agriculture Studies / Home Science', 'الدراسات الزراعية / التدبير المنزلي'),
    S('arts', '🎨', 'চারু ও কারুকলা', 'Arts and Crafts', 'الفنون والحرف'),
    S('arabic', '🌙', 'আরবি', 'Arabic', 'اللغة العربية'),
  ];
  const senior = [
    S('bangla', '📖', 'বাংলা সাহিত্য', 'Bangla Literature', 'الأدب البنغالي'),
    S('bangla2', '✍️', 'বাংলা ব্যাকরণ ও নির্মিতি', 'Bangla Grammar and Composition', 'قواعد اللغة البنغالية والإنشاء'),
    S('english', '🔤', 'English For Today', 'English For Today', 'الإنجليزية لليوم'),
    S('english2', '📝', 'English Grammar and Composition', 'English Grammar and Composition', 'قواعد اللغة الإنجليزية والإنشاء'),
    S('math', '➗', 'গণিত', 'Mathematics', 'الرياضيات'),
    S('hmath', '📐', 'উচ্চতর গণিত', 'Higher Mathematics', 'الرياضيات العليا'),
    S('physics', '⚛️', 'পদার্থবিজ্ঞান', 'Physics', 'الفيزياء'),
    S('chemistry', '⚗️', 'রসায়ন', 'Chemistry', 'الكيمياء'),
    S('biology', '🧬', 'জীববিজ্ঞান', 'Biology', 'الأحياء'),
    S('gscience', '🔬', 'বিজ্ঞান', 'General Science', 'العلوم العامة'),
    S('bgs', '🌏', 'বাংলাদেশ ও বিশ্বপরিচয়', 'Bangladesh and Global Studies', 'دراسات بنغلاديش والعالم'),
    S('ict', '💻', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'Information and Communication Technology', 'تكنولوجيا المعلومات والاتصالات'),
    S('religion', '🕌', 'ধর্ম ও নৈতিক শিক্ষা', 'Religion and Moral Education', 'التربية الدينية والأخلاقية'),
    S('accounting', '📊', 'হিসাববিজ্ঞান', 'Accounting', 'المحاسبة'),
    S('business', '💼', 'ব্যবসায় উদ্যোগ', 'Business Entrepreneurship', 'ريادة الأعمال'),
    S('geography', '🗺️', 'ভূগোল ও পরিবেশ', 'Geography and Environment', 'الجغرافيا والبيئة'),
  ];
  window.CLASSES = [
    { id: 6, name: T('ষষ্ঠ শ্রেণি', 'Class Six', 'الصف السادس'), subjects: junior },
    { id: 7, name: T('সপ্তম শ্রেণি', 'Class Seven', 'الصف السابع'), subjects: junior },
    { id: 8, name: T('অষ্টম শ্রেণি', 'Class Eight', 'الصف الثامن'), subjects: junior },
    { id: 9, name: T('নবম-দশম শ্রেণি', 'Classes Nine–Ten', 'الصفان التاسع والعاشر'), subjects: senior },
  ];
  window.subjectStatus = (cls, sid) => {
    if (cls === 6 && sid === 'math') return 'live';
    if (sid === 'math') return 'lab';
    return 'soon';
  };
})();
