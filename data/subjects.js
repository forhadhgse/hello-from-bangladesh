// Shared helpers for content files
window.T = (bn, en, ar) => ({ bn, en, ar });
window.CHAPTERS = window.CHAPTERS || {};

// Classes and textbooks: the NCTB list of textbooks for the 2026 academic year (secondary level).
// Source: https://nctb.gov.bd/pages/static-pages/695b98afc4774958d7b7044c
// Each book: [id, icon, name (bn, en, ar), Drive file id of the Bangla version, Drive file id of the English version]
(() => {
  const B = (id, ic, bn, en, ar, fb, fe) => ({ id, ic, name: T(bn, en, ar), bv: fb, ev: fe || fb });
  const C6 = [
    B('charupath', '📖', 'চারুপাঠ', 'Charupath (Bangla reader)', 'تشاروباث (كتاب القراءة البنغالية)', '1jbIqeDMYPZMNIi0X54CLZ5DvJE_UChY9'),
    B('anandapath', '📗', 'আনন্দপাঠ', 'Anandapath (Bangla supplementary reader)', 'أناندا باث (قراءة بنغالية مساندة)', '1tflfTwzd2s8maa45Vw7xjpShlQxQ3S0O'),
    B('bangla2', '✍️', 'বাংলা ব্যাকরণ ও নির্মিতি', 'Bangla Grammar and Composition', 'قواعد اللغة البنغالية والإنشاء', '1rQ3XbgX7azu9CWBvyWNtI8uB9PDa-DYX'),
    B('english', '🔤', 'English For Today', 'English For Today', 'الإنجليزية لليوم', '1MsLUFdmZoZ8qKSVH74rpXm-wQCHEESiB'),
    B('english2', '📝', 'English Grammar and Composition', 'English Grammar and Composition', 'قواعد اللغة الإنجليزية والإنشاء', '1WhdraA55PFWAigg2UcN9_LpQcy1lEMfe'),
    B('math', '➗', 'গণিত', 'Mathematics', 'الرياضيات', '1oqu8SmpC5WmAOy4kT4ETViYJCq02Oojm', '1fj63KVxmVoaAOQ8IpbOCp8nJ2ewwkwi3'),
    B('ict', '💻', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'Information and Communication Technology', 'تكنولوجيا المعلومات والاتصالات', '1m95qutwK8KqlcvmJiAoiT2Bi1LYF3um-', '1nbu5OQxUUXQ3aqmrnu8bIxvH7soILyRz'),
    B('bgs', '🌏', 'বাংলাদেশ ও বিশ্বপরিচয়', 'Bangladesh and Global Studies', 'دراسات بنغلاديش والعالم', '1MwPARV0cDBIPEvIcyBLyI_ywLfrqOHNI', '1HRumSBLdYXxOYQTnoaFe5okVUCz1Nq8o'),
    B('science', '🔬', 'বিজ্ঞান', 'Science', 'العلوم', '10DVauOWIN6gPmKKjd-rxRPVLLyolBcJD', '1PNOAPkCFrhcmUrPe-5btT7W1fVzJnghv'),
    B('health', '⚽', 'শারীরিক শিক্ষা ও স্বাস্থ্য', 'Physical Education and Health', 'التربية البدنية والصحة', '1LtY-DN7dvz17bwnlablW8OMjDSAVzlON', '1LpdPp-hzhOOgYTuvOqM7qe4I9vHLMm1E'),
    B('work', '🛠️', 'কর্ম ও জীবনমুখী শিক্ষা', 'Work and Life Oriented Education', 'التعليم المهني والحياتي', '1A8dGvGV4jvuNN932k_ITsFkFk_MPQyXa', '1msxAg8yif_rYYfCEHmmP1lXIHRHTLvK9'),
    B('agri', '🌾', 'কৃষিশিক্ষা', 'Agriculture Studies', 'الدراسات الزراعية', '1ZuhRBfH9jkf88BtbOwn7PR14VIU2jttD', '1JkwvqcFXDAxHpQNOCdqK7N1c3B6P8-GB'),
    B('home', '🏠', 'গার্হস্থ্যবিজ্ঞান', 'Home Science', 'التدبير المنزلي', '1LPo9Myph0-bOXDQOjmR7wdMGmFHTenu3', '133GxFnlHd-eIheS4PvDtyEVSCwf2rRia'),
    B('arts', '🎨', 'চারু ও কারুকলা', 'Arts and Crafts', 'الفنون والحرف', '18yK5lW2VdxGXsuBaeBQDChlkJXcLDPfo', '1yXWgJHUGfCU7Nw1BGT1iMBl8zeEqelS_'),
    B('islam', '🕌', 'ইসলাম শিক্ষা', 'Islamic Studies', 'التربية الإسلامية', '1ZKj_ig4py_GvUxRtsBhCLgJMhmShcrGX', '1qQWF-tcdgXyO_F7N0kllv26S6On5aWxT'),
    B('hindu', '🪔', 'হিন্দুধর্ম শিক্ষা', 'Hindu Religion Studies', 'التربية الهندوسية', '1lyza8ziLMuotkD-jK18uhxVYbs7Bl3SW', '1ug5XK-LMw4oyxSUt6dB3E35NHcKZUUGt'),
    B('christian', '✝️', 'খ্রিস্টধর্ম শিক্ষা', 'Christian Religion Studies', 'التربية المسيحية', '14C5MLUg2HMm1w8nH7dyTeJ4J2BseCWSN', '1og72UENzPbSE5ripEnqAoifThp18WtUO'),
    B('buddhist', '☸️', 'বৌদ্ধধর্ম শিক্ষা', 'Buddhist Religion Studies', 'التربية البوذية', '13nH3rG-AWqTmjPBv83ohdRW1l3nDotvd', '1p51gqVQmeORUlxs1ZuwchkxYaHqZSs3H'),
    B('arabic', '🌙', 'সচিত্র আরবি পাঠ', 'Illustrated Arabic Reader', 'القراءة العربية المصوّرة', '12tfybndKT3EjyeYgofS8wHWQoSrUU0FE'),
    B('sanskrit', '📜', 'সংস্কৃত', 'Sanskrit', 'السنسكريتية', '1b3hRQyckERKpHfyG1CptWro-NbJf85x0'),
    B('pali', '📜', 'পালি', 'Pali', 'البالية', '1cs-JEcmvNSslABAxvrnIrZEpujtYWkHE'),
    B('music', '🎵', 'সংগীত', 'Music', 'الموسيقى', '1OowiYOekdylcl3G5b26JNdbgq1izy9PU'),
  ];
  const C7 = [
    B('saptabarna', '📖', 'সপ্তবর্ণা', 'Saptabarna (Bangla reader)', 'سابتابارنا (كتاب القراءة البنغالية)', '1ckEB1y0SGO10-pfmplYFbxEUlOAWZ6tx'),
    B('anandapath', '📗', 'আনন্দপাঠ', 'Anandapath (Bangla supplementary reader)', 'أناندا باث (قراءة بنغالية مساندة)', '1Lny99FCqRPj0B1OkNE6TmuBVmlyIdht0'),
    B('bangla2', '✍️', 'বাংলা ব্যাকরণ ও নির্মিতি', 'Bangla Grammar and Composition', 'قواعد اللغة البنغالية والإنشاء', '1sjIDgfX268s2YwuFzVN9xD1-59V8el_L'),
    B('english', '🔤', 'English For Today', 'English For Today', 'الإنجليزية لليوم', '1Wtqc-MSvKsZoXX_oag7tTZpQ_VB8z8DG'),
    B('english2', '📝', 'English Grammar and Composition', 'English Grammar and Composition', 'قواعد اللغة الإنجليزية والإنشاء', '1ZGVzHw8KHYDxWTU_2m5JEDrhhW_bkyNF'),
    B('math', '➗', 'গণিত', 'Mathematics', 'الرياضيات', '1kMlc6PdjKBo7zNw_8wFg7-zMpTe__JTQ', '1ApxmGjYUBOiXprHvEPaPnKMVIDTgnPWy'),
    B('ict', '💻', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'Information and Communication Technology', 'تكنولوجيا المعلومات والاتصالات', '1vCUjD8YODj5iaMFu3j-Br1xbbukUhfzj', '1apkdtwiTShAEUw8uyPQgXMNsnSZLSH-F'),
    B('bgs', '🌏', 'বাংলাদেশ ও বিশ্বপরিচয়', 'Bangladesh and Global Studies', 'دراسات بنغلاديش والعالم', '1-Bh4zciohlzPkTm_TZ_AMUgOCipWCIZp', '1dEMvAZFn1Oq3sB9noqRfJNrYcbis8okK'),
    B('science', '🔬', 'বিজ্ঞান', 'Science', 'العلوم', '1qBff8MLDQdilreUecN2cElXRoJnlQMW_', '1uCJ-MtviXJSAg3q6IZC8hPnhueT7gua_'),
    B('health', '⚽', 'শারীরিক শিক্ষা ও স্বাস্থ্য', 'Physical Education and Health', 'التربية البدنية والصحة', '1V6qpPzg5el7NpjDtMyeC_CweCHy3_o8g', '1e0LNnfMOQWaYmrfCiDI_YKtBma5yUrkT'),
    B('work', '🛠️', 'কর্ম ও জীবনমুখী শিক্ষা', 'Work and Life Oriented Education', 'التعليم المهني والحياتي', '1n3GnqJbtWEO4BygD8hAXZP_OS4YGu-yo', '1ZJsLuA-bBA4dp9vWlfWEbqP8Fsp95nSn'),
    B('agri', '🌾', 'কৃষিশিক্ষা', 'Agriculture Studies', 'الدراسات الزراعية', '1Owrh1Whx-dLdhL89UAApvk0xj1JalkTw', '1rZGm6M7owfxhKWPEkEDxc4LHlGBLIqxL'),
    B('home', '🏠', 'গার্হস্থ্যবিজ্ঞান', 'Home Science', 'التدبير المنزلي', '1WY2zUdc0i35ENeGj-FA5xJ9OrGW2TcoQ', '1gAzwalHxROhvRl2eHgKbN2vP5RV9OT1y'),
    B('arts', '🎨', 'চারু ও কারুকলা', 'Arts and Crafts', 'الفنون والحرف', '12R9o9C4PFG3xwJoiC8auzFVk5UnXa5Pa', '1CKNr0KWx4jkSNRz5UGVnggGUuZuhJq4z'),
    B('islam', '🕌', 'ইসলাম শিক্ষা', 'Islamic Studies', 'التربية الإسلامية', '1wEvmaJ_PNQE7KMNJcFukoWSYYqjnFjRS', '1lm8gWM5gJyd0N-EIdp09gFZaLYLzA32Q'),
    B('hindu', '🪔', 'হিন্দুধর্ম শিক্ষা', 'Hindu Religion Studies', 'التربية الهندوسية', '1vgNVMh8wqf9OU8LDZg57FPOF23O2qovO', '10n8qx5WmKVKkcXE3UGcdeWS3ExgmhvwZ'),
    B('christian', '✝️', 'খ্রিস্টধর্ম শিক্ষা', 'Christian Religion Studies', 'التربية المسيحية', '1mQBZRkdIM-AduCQ_LOJS-iy9by3kj8B0', '1aVLchP9ZqRNGknsO0jh6G5GkNCa2Ao9t'),
    B('buddhist', '☸️', 'বৌদ্ধধর্ম শিক্ষা', 'Buddhist Religion Studies', 'التربية البوذية', '1GQTSwACAiwUv0C7Bq81Px-TILdT7wL_I', '11zamhKq0p62KVdCzAs13I6dX0NBRpi8b'),
    B('arabic', '🌙', 'সহজ আরবি পাঠ', 'Easy Arabic Reader', 'القراءة العربية الميسّرة', '12cpR3_PtyNjDP8HxpP3tVvLSZHeWOx1s'),
    B('sanskrit', '📜', 'সংস্কৃত', 'Sanskrit', 'السنسكريتية', '1O7OxbpwIFNPXcMMjUYfiTnqkRmzBWDSD'),
    B('pali', '📜', 'পালি', 'Pali', 'البالية', '10Kp4LU4Aa1G0MI9GAA6xjfj27jmDk4p9'),
    B('music', '🎵', 'সংগীত', 'Music', 'الموسيقى', '14XOao56uUWXLatKlsYC34KYzPeb823O9'),
  ];
  const C8 = [
    B('sahityakanika', '📖', 'সাহিত্য-কণিকা', 'Sahitya-Kanika (Bangla reader)', 'ساهيتيا كانيكا (كتاب القراءة البنغالية)', '1CRDDFTH32XZoy78SrFQ3m8wUujbLeuFY'),
    B('anandapath', '📗', 'আনন্দপাঠ', 'Anandapath (Bangla supplementary reader)', 'أناندا باث (قراءة بنغالية مساندة)', '1g77qC2lEOdnFqMYxM8DpyYzhS3m0wgLK'),
    B('bangla2', '✍️', 'বাংলা ব্যাকরণ ও নির্মিতি', 'Bangla Grammar and Composition', 'قواعد اللغة البنغالية والإنشاء', '1O0aS5cJsRDqc47nIWY2uVLqldAEZGtk-'),
    B('english', '🔤', 'English For Today', 'English For Today', 'الإنجليزية لليوم', '1m7TlILofUr64YC61XBW96rhW0fvCI_dv'),
    B('english2', '📝', 'English Grammar and Composition', 'English Grammar and Composition', 'قواعد اللغة الإنجليزية والإنشاء', '1OfJd_F1uVMqE1KDaQHKhN3mQ-LcPm7rt'),
    B('math', '➗', 'গণিত', 'Mathematics', 'الرياضيات', '12ygatNBK0ilJdccpnpuoT1N2G4pcaCya', '1_1n5BHhXtccoSvh030AijjVwrJe9an6Z'),
    B('ict', '💻', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'Information and Communication Technology', 'تكنولوجيا المعلومات والاتصالات', '1Iiil02LWRp7cZDjOyRF3Lsw3ECkuMWfn', '1oEuI_Jz62F3PrBn3M1doKwG2Y_qvf7d5'),
    B('bgs', '🌏', 'বাংলাদেশ ও বিশ্বপরিচয়', 'Bangladesh and Global Studies', 'دراسات بنغلاديش والعالم', '1aY3sFRDEQsAGUlUg3SvKgh5TI3lKJ1RB', '1iS0uz1Ug1-J8NuJTnhXefVhGXNinltfc'),
    B('science', '🔬', 'বিজ্ঞান', 'Science', 'العلوم', '13Ms7Jse6GAssepHFewohlp_ioc-UuyjH', '1Nr_XVz0fHd9V6AwqStfVwjT6rgMdCNAM'),
    B('health', '⚽', 'শারীরিক শিক্ষা ও স্বাস্থ্য', 'Physical Education and Health', 'التربية البدنية والصحة', '1MdFW8NrS2VSJyP76cpPS2peedOjdVgxd', '1hJ9XpazoLHkA07xfbp9rgzeo4vqnbATy'),
    B('work', '🛠️', 'কর্ম ও জীবনমুখী শিক্ষা', 'Work and Life Oriented Education', 'التعليم المهني والحياتي', '1viLt9c64KAp3mC065pLOYCzcYFpF2536'),
    B('agri', '🌾', 'কৃষিশিক্ষা', 'Agriculture Studies', 'الدراسات الزراعية', '1v0X0Ue9aG0TQrS_8eljyyE7iux9jvfh1', '10gDAW7XrmSKxEoWnFTx7qQ7H3QcgOfou'),
    B('home', '🏠', 'গার্হস্থ্যবিজ্ঞান', 'Home Science', 'التدبير المنزلي', '1r0OGrM-rtV8HLRDy-fYBLh5rU9QSPwZd', '1Z91GGU1HWtJWbG80JrxbFjjAnrjyzL76'),
    B('arts', '🎨', 'চারু ও কারুকলা', 'Arts and Crafts', 'الفنون والحرف', '1KxVp12VkGQwbF7yPHOrs9a-6N6n138DG', '1HlOIb6uXfu4dDpOJoudgpYSi70VswVJW'),
    B('islam', '🕌', 'ইসলাম শিক্ষা', 'Islamic Studies', 'التربية الإسلامية', '1G9Rd8sUl_8yonygVz5-kBFTJVkiXR97T', '1WB9eMmy0dqoSwFKjKwkB7g0Vg4xKe25S'),
    B('hindu', '🪔', 'হিন্দুধর্ম শিক্ষা', 'Hindu Religion Studies', 'التربية الهندوسية', '1oBHy90td3J6cXppn9xEYXZMg8VMfVl0d', '1KGe13Q9yo_zXOocalZ4-2rlEfL8qCFEN'),
    B('christian', '✝️', 'খ্রিস্টধর্ম শিক্ষা', 'Christian Religion Studies', 'التربية المسيحية', '1OtKhYb1VrFsGhk1qLpKyhfKOYUDPLFA4', '1p824NCb1Q4POixJzhrx0Xf1tVWM_FL0E'),
    B('buddhist', '☸️', 'বৌদ্ধধর্ম শিক্ষা', 'Buddhist Religion Studies', 'التربية البوذية', '1_dHx8m40WRerQwE_jEFWVVdv0F6aCE48', '1zYiTU9mxTr0x38ESfyNo3ogo1HDSFZbc'),
    B('arabic', '🌙', 'সহজ আরবি পাঠ', 'Easy Arabic Reader', 'القراءة العربية الميسّرة', '1BlvWXeC5y3hP3HJKGgk1OToZyHsZ2Cjj'),
    B('sanskrit', '📜', 'সংস্কৃত', 'Sanskrit', 'السنسكريتية', '1W8w5VDRyBW-jjEAUvftRPQ3UrxoXmzUt'),
    B('pali', '📜', 'পালি', 'Pali', 'البالية', '12bk5JXQjh_PR70tYmjn9ANlQVJSkcThK'),
    B('music', '🎵', 'সংগীত', 'Music', 'الموسيقى', '1_ASqZJZq6TXOEVYd1qATbZcH25S2AtfT'),
  ];
  const C9 = [
    B('banglalit', '📖', 'বাংলা সাহিত্য', 'Bangla Literature', 'الأدب البنغالي', '1yjdxHcyFeQLBKLD8tykuqGABh_CaCXIn'),
    B('banglasaha', '📗', 'বাংলা সহপাঠ', 'Bangla Supplementary Reader', 'القراءة البنغالية المساندة', '1NqVcm3tt4olBGRPqi_tVksF__yknMNL8'),
    B('bangla2', '✍️', 'বাংলা ভাষার ব্যাকরণ ও নির্মিতি', 'Bangla Grammar and Composition', 'قواعد اللغة البنغالية والإنشاء', '1yqoG73PYj6F8xlB-WTNfGSUk9Yf1z_tR'),
    B('english', '🔤', 'English For Today', 'English For Today', 'الإنجليزية لليوم', '119HUFSrDZ9GrG_cLGAgVVzM4XMPkA_1g'),
    B('english2', '📝', 'English Grammar and Composition', 'English Grammar and Composition', 'قواعد اللغة الإنجليزية والإنشاء', '1bcIWidHEPsNpwx4Q9EXHdCbFA6HBQWbr'),
    B('math', '➗', 'গণিত', 'Mathematics', 'الرياضيات', '1-Dj-9Y1Q79AWN7fViMR8fj4jvzDVNYYl', '1QkznFQZy71k2xylde15XouVNxa-hVgKc'),
    B('ict', '💻', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'Information and Communication Technology', 'تكنولوجيا المعلومات والاتصالات', '1jgAhqSmR6zXZzcSr0fpkWbcw3_07pPGe', '1qMc0X8jBaazNGRdENW_4RQrNFsiO3NRt'),
    B('gscience', '🔬', 'বিজ্ঞান', 'General Science', 'العلوم العامة', '1AYg7uY_WjVYJmoskhb0-D58iFPvgwmpJ', '1TCyuezoQIAUCGYLUzDKJIb448kg0_7cQ'),
    B('physics', '⚛️', 'পদার্থবিজ্ঞান', 'Physics', 'الفيزياء', '13P5E08HcNbpALj8-aC-RUCy0d3iwodet', '1PCiSEy9n4euVypxciw2-HVyaJvuF4H9t'),
    B('chemistry', '⚗️', 'রসায়ন', 'Chemistry', 'الكيمياء', '1lbgge3uWpQmuHOBvlxJ4AuPP2Na1RYQ8', '1AEDinOTW1vjqL2cRJC8pZBST9ABqO5RB'),
    B('biology', '🧬', 'জীববিজ্ঞান', 'Biology', 'الأحياء', '11WRMSWpqi4KtgxClDCBXely2XdiAhoju', '1z4jj_JyB3rbWyPXfWEsfkozFnlIlVv-I'),
    B('hmath', '📐', 'উচ্চতর গণিত', 'Higher Mathematics', 'الرياضيات العليا', '18osCGwa0nHp-q3XgkjEFcoBqteORdiXE', '1-SER_5f6ePTJUSHUeyiU2-GkfRFFGtmJ'),
    B('geography', '🗺️', 'ভূগোল ও পরিবেশ', 'Geography and Environment', 'الجغرافيا والبيئة', '1IBxZA_tZ8Ayhcm0s7IAOXaju0iFt2Xsc', '19IEFm5j95N_KRAKDDKSun5REhDKts-HO'),
    B('economics', '💹', 'অর্থনীতি', 'Economics', 'الاقتصاد', '1pr8PKw5S_eBcmwzBMmIzmsuqfjTX0iTo', '10c4HmrEcHcAebfZRerjAU2NfkJszDlKf'),
    B('agri', '🌾', 'কৃষিশিক্ষা', 'Agriculture Studies', 'الدراسات الزراعية', '1vcbOBJYqqH9RrWM7q1FTSAWkFwhrhSwj', '1ACj_VNapZbjfhStSpuYNP60SYld2cZRj'),
    B('home', '🏠', 'গার্হস্থ্যবিজ্ঞান', 'Home Science', 'التدبير المنزلي', '1RaKjS79_GO6mP3nZ8fLTyqFa5s5fBdMm', '1gsAbMAsKErRxpP4gim9_6MWy8EerLUUJ'),
    B('civics', '🏛️', 'পৌরনীতি ও নাগরিকতা', 'Civics and Citizenship', 'التربية المدنية والمواطنة', '1h5OQIDlC4TuOQjbaqlTVXa7QKUhAAAla', '1xYHmmx3jC3MoFlwerj4AIskSSbnR92wP'),
    B('accounting', '📊', 'হিসাববিজ্ঞান', 'Accounting', 'المحاسبة', '1rdxqp5pbj4L_YOARjByJQm4YH8WhYm-D', '1tUK9KCFk1sOcYj2eXo6uUtmTDNJQOgle'),
    B('finance', '🏦', 'ফিন্যান্স ও ব্যাংকিং', 'Finance and Banking', 'المالية والمصارف', '1mTSzCxZWjbmGZQWaiwV6y0Y170pwrNDD', '1hBS2yCf8DcsVvmkTFBy6deo9iHggX-G-'),
    B('business', '💼', 'ব্যবসায় উদ্যোগ', 'Business Entrepreneurship', 'ريادة الأعمال', '1eR_R_nf_GGgeDvRPiSeZa35o1gOtSO-3', '1uW_mv260C02yvPaUsapyZN6WfudlneAk'),
    B('islam', '🕌', 'ইসলাম শিক্ষা', 'Islamic Studies', 'التربية الإسلامية', '1-2tcr1JJFEB56yOlVhqRpssKJOIaXNM6', '1JVQUQJZX1tt0OzzsVskD33dGVR82BIOs'),
    B('hindu', '🪔', 'হিন্দুধর্ম শিক্ষা', 'Hindu Religion Studies', 'التربية الهندوسية', '1hoqjWrhNdcWEcOmzX5x9-g9Zeav85RTl', '1sewXn9WEXs7IbyXS1xwg3q4IqUlqJR_R'),
    B('buddhist', '☸️', 'বৌদ্ধধর্ম শিক্ষা', 'Buddhist Religion Studies', 'التربية البوذية', '16414iujNW-t1KgfPQ-6DP_JD96jmMNFy', '1MLmMuLmZgbYHrtqEFdqVXftoT5AFODL1'),
    B('christian', '✝️', 'খ্রিস্টধর্ম শিক্ষা', 'Christian Religion Studies', 'التربية المسيحية', '1wOP30jDvxRi1OlerfLcOkLLLzfUXsjhl', '1ggNoHPa4IYdFa1WjaayWk0k6Qe38xoUs'),
    B('career', '🧭', 'ক্যারিয়ার শিক্ষা', 'Career Education', 'التربية المهنية', '1EuhyBut1DVTgv-gn0AdLxMtb8RWE4veB', '1pC4sSiUfFUAl47mcP-wvg8_AL3exYz8s'),
    B('bgs', '🌏', 'বাংলাদেশ ও বিশ্বপরিচয়', 'Bangladesh and Global Studies', 'دراسات بنغلاديش والعالم', '1y8nVlBXO8JA7yCVka_kaf2xFQZl5alS2', '1qT-5d2cuSiMoHyfPa6wN6r0ljaFH9oih'),
    B('arts', '🎨', 'চারু ও কারুকলা', 'Arts and Crafts', 'الفنون والحرف', '1vfgAb9Zu5LKTbv2PNN8ZzW-NU8Pdv0Ob', '1kkfoPs8oZkm1T58iYFr5HGH2AeZngHd_'),
    B('history', '🏺', 'বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা', 'History of Bangladesh and World Civilisation', 'تاريخ بنغلاديش والحضارة العالمية', '1fIva2037ZxRmu3kZRgRevoWt18yBo_22', '1wBq52vcGNEYirC1UlqyxoMXgJRx9TPoa'),
    B('health', '⚽', 'শারীরিক শিক্ষা, স্বাস্থ্যবিজ্ঞান ও খেলাধুলা', 'Physical Education, Health Science and Sports', 'التربية البدنية والعلوم الصحية والرياضة', '1AjugtP-ryP2EP1dFYvZpxePwoKRx_1g_', '14sWZ1nksPOXiuinfz5chpM5TGfHbxfjf'),
    B('arabic', '🌙', 'আরবি', 'Arabic', 'اللغة العربية', '1F6dVVhNwBnC7KUU90D2PvdjOaCp-SBcP'),
    B('sanskrit', '📜', 'সংস্কৃত', 'Sanskrit', 'السنسكريتية', '1cSuXq6Rb7jznSTKFfBz1itT5W_GHs0NZ'),
    B('pali', '📜', 'পালি', 'Pali', 'البالية', '1tCjLZUpzv3wKJPP8KCQlvgLOeKhJpcLQ'),
    B('music', '🎵', 'সংগীত', 'Music', 'الموسيقى', '1DUXoGjckESSMz-DDLhMX2H8x8pXv6cfj'),
  ];
  window.NCTB_LIST = 'https://nctb.gov.bd/pages/static-pages/695b98afc4774958d7b7044c';
  window.CLASSES = [
    { id: 6, name: T('ষষ্ঠ শ্রেণি', 'Class Six', 'الصف السادس'), subjects: C6, page: 'https://nctb.gov.bd/pages/static-pages/695b987ac4774958d7b7040b' },
    { id: 7, name: T('সপ্তম শ্রেণি', 'Class Seven', 'الصف السابع'), subjects: C7, page: 'https://nctb.gov.bd/pages/static-pages/695b9aeec4774958d7b70908' },
    { id: 8, name: T('অষ্টম শ্রেণি', 'Class Eight', 'الصف الثامن'), subjects: C8, page: 'https://nctb.gov.bd/pages/static-pages/695b9858c4774958d7b703d8' },
    { id: 9, name: T('নবম-দশম শ্রেণি', 'Classes Nine–Ten', 'الصفان التاسع والعاشر'), subjects: C9, page: 'https://nctb.gov.bd/pages/static-pages/695b99afc4774958d7b70612' },
  ];
  window.bookUrl = id => `https://drive.google.com/file/d/${id}/view`;
  window.subjectStatus = (cls, sid) => {
    if ((window.MANIFEST || {})[`${cls}-${sid}`]) return 'live';
    const ch = (window.CHAPTERS || {})[`${cls}-${sid}`];
    if (ch && ch.filter(Boolean).length) return 'live';
    if (sid === 'math') return 'lab';
    return 'soon';
  };
})();
